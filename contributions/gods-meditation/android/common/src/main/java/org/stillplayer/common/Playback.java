package org.stillplayer.common;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Handler;
import android.os.Looper;
import android.view.Display;
import android.view.Surface;
import androidx.media3.common.C;
import androidx.media3.common.Format;
import androidx.media3.common.MediaItem;
import androidx.media3.common.PlaybackException;
import androidx.media3.common.Player;
import androidx.media3.common.audio.AudioProcessor;
import androidx.media3.datasource.ResolvingDataSource;
import androidx.media3.datasource.okhttp.OkHttpDataSource;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.exoplayer.DefaultRenderersFactory;
import androidx.media3.exoplayer.audio.AudioSink;
import androidx.media3.exoplayer.audio.DefaultAudioSink;
import androidx.media3.exoplayer.audio.TeeAudioProcessor;
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory;
import androidx.media3.ui.PlayerView;
import okhttp3.OkHttpClient;

import java.io.IOException;
import java.net.URI;
import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;

@androidx.annotation.OptIn(markerClass = androidx.media3.common.util.UnstableApi.class)
public final class Playback implements AutoCloseable {
    public static final int ORIGINAL = 200_000_000;
    private final ExoPlayer player;
    private final PlaybackLoudness loudness;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService network = Executors.newSingleThreadExecutor();
    private final DeviceCapabilities capabilities;
    private final String deviceId;
    private volatile EmbyClient client;
    private EmbyClient.Title title;
    private EmbyClient.Route route;
    private boolean started;
    private boolean closed;
    private boolean pending;
    private boolean playIntent;
    private Restart previous;
    private int generation;
    private int appliedCap;
    private float videoAspect = 16f / 9f;
    private int videoWidth;
    private int videoHeight;
    private String state = "连接 Emby 开始观看";
    private Runnable observer = () -> {};
    private final Runnable checkpoint = new Runnable() {
        @Override public void run() {
            checkIn("Progress");
            main.postDelayed(this, 10_000);
        }
    };

    public interface Result<T> {
        void success(T result);
        void fail(String message);
    }

    private record Restart(EmbyClient.Title title, int cap, long position) {}

    public Playback(Context context, Display display, boolean spatial) {
        SharedPreferences prefs = context.getSharedPreferences("still_settings", Context.MODE_PRIVATE);
        deviceId = prefs.getString("id", UUID.randomUUID().toString());
        prefs.edit().putString("id", deviceId).apply();
        capabilities = new DeviceCapabilities(display, spatial);
        OkHttpClient http = new OkHttpClient.Builder().followRedirects(false).followSslRedirects(false).build();
        var clientSource = new OkHttpDataSource.Factory(http);
        var safeSource = new ResolvingDataSource.Factory(clientSource, spec -> {
            EmbyClient session = client;
            if (session == null || !session.owns(URI.create(spec.uri.toString()))) {
                throw new IOException("媒体或 HLS 子资源不在已登录的服务器。");
            }
            return spec.withRequestHeaders(java.util.Collections.singletonMap("X-Emby-Authorization", session.authorization()));
        });
        loudness = spatial ? new PlaybackLoudness() : null;
        ExoPlayer.Builder builder = new ExoPlayer.Builder(context);
        if (loudness != null) {
            builder.setRenderersFactory(new DefaultRenderersFactory(context) {
                @Override protected AudioSink buildAudioSink(Context context, boolean enableFloatOutput,
                        boolean enableAudioOutputPlaybackParams) {
                    return new DefaultAudioSink.Builder(context)
                            .setEnableFloatOutput(enableFloatOutput)
                            .setEnableAudioOutputPlaybackParameters(enableAudioOutputPlaybackParams)
                            .setAudioProcessors(new AudioProcessor[]{new TeeAudioProcessor(loudness)})
                            .build();
                }
            });
        }
        player = builder
                .setMediaSourceFactory(new DefaultMediaSourceFactory(safeSource))
                .build();
        player.setAudioAttributes(androidx.media3.common.AudioAttributes.DEFAULT, true);
        player.addListener(new Player.Listener() {
            @Override public void onPlaybackStateChanged(int playbackState) {
                if (playbackState == Player.STATE_READY && route != null) {
                    previous = null;
                    state = route.method() + " · " + inputVideo();
                    if (!started) {
                        started = true;
                        checkIn("");
                    }
                } else if (playbackState == Player.STATE_BUFFERING) {
                    state = "正在缓冲";
                } else if (playbackState == Player.STATE_ENDED) {
                    stopReporting();
                    playIntent = false;
                    state = "播放结束";
                }
                observer.run();
            }
            @Override public void onIsPlayingChanged(boolean playing) {
                observer.run();
            }
            @Override public void onPlayWhenReadyChanged(boolean ready, int reason) {
                playIntent = ready;
                observer.run();
            }
            @Override public void onVideoSizeChanged(androidx.media3.common.VideoSize size) {
                videoWidth = size.width;
                videoHeight = size.height;
                if (size.width > 0 && size.height > 0) videoAspect = size.width * size.pixelWidthHeightRatio / size.height;
                observer.run();
            }
            @Override public void onPlayerError(PlaybackException error) {
                Restart recovery = previous;
                previous = null;
                stopReporting();
                if (recovery != null && route != null) {
                    requestRoute(recovery.title(), recovery.cap(), recovery.position(), playIntent, false);
                    state = "新画质播放失败，正在恢复";
                } else {
                    state = "播放失败 · " + error.getErrorCodeName();
                }
                observer.run();
            }
        });
        main.postDelayed(checkpoint, 10_000);
    }

    public void observe(Runnable observer) { this.observer = observer; }
    public void attach(PlayerView view) { view.setPlayer(player); }
    public void attach(Surface surface) { player.setVideoSurface(surface); }
    public void detach(Surface surface) { player.clearVideoSurface(surface); }
    public String status() { return state; }
    public float videoAspect() { return videoAspect; }
    public int videoWidth() { return videoWidth; }
    public int videoHeight() { return videoHeight; }
    public boolean playing() { return playIntent; }
    public long position() { return player.getCurrentPosition(); }
    public long duration() { return Math.max(0, player.getDuration()); }
    public void pause() {
        playIntent = false;
        player.pause();
        checkIn("Progress");
    }
    public void toggle() {
        if (playing()) pause();
        else if (route != null) {
            playIntent = true;
            if (player.getPlaybackState() == Player.STATE_ENDED) player.seekTo(0);
            player.play();
        }
    }
    public void seek(long ms) {
        player.seekTo(Math.max(0, Math.min(ms, duration())));
        checkIn("Progress");
    }

    public void connect(String address, boolean local, String username, String password, Result<Void> result) {
        int ticket = ++generation;
        network.execute(() -> {
            try {
                EmbyClient connection = new EmbyClient(address, local, deviceId);
                connection.signIn(username, password);
                main.post(() -> {
                    if (!active(ticket)) return;
                    stopReporting();
                    player.clearMediaItems();
                    title = null;
                    route = null;
                    previous = null;
                    playIntent = false;
                    pending = false;
                    client = connection;
                    result.success(null);
                });
            } catch (Exception error) {
                main.post(() -> { if (active(ticket)) result.fail(readable(error)); });
            }
        });
    }

    public void measureAudioLoudness(boolean enabled) {
        if (loudness != null) loudness.enabled = enabled;
    }

    public float audioLoudness() {
        return loudness == null || !player.isPlaying() ? 0f : loudness.level(player.getVolume());
    }

    public void list(String parent, int offset, Result<EmbyClient.Page> result) {
        EmbyClient connection = client;
        if (connection == null) return;
        int ticket = ++generation;
        network.execute(() -> {
            try {
                var titles = connection.titles(parent, offset);
                main.post(() -> { if (active(ticket)) result.success(titles); });
            } catch (Exception error) {
                main.post(() -> { if (active(ticket)) result.fail(readable(error)); });
            }
        });
    }

    public void play(EmbyClient.Title selected, int bitrate) {
        videoAspect = 16f / 9f;
        videoWidth = 0;
        videoHeight = 0;
        requestRoute(selected, bitrate, selected.resumeMs(), true, false);
    }

    public void changeQuality(int bitrate) {
        if (title != null) requestRoute(title, bitrate, position(), playing(), true);
    }

    private void requestRoute(EmbyClient.Title selected, int bitrate, long start, boolean autoplay, boolean recover) {
        EmbyClient connection = client;
        if (connection == null) return;
        int ticket = ++generation;
        playIntent = autoplay;
        pending = true;
        state = "正在协商片源";
        observer.run();
        network.execute(() -> {
            try {
                EmbyClient.Route candidate = connection.negotiate(selected, bitrate, start, capabilities);
                main.post(() -> {
                    if (!active(ticket)) return;
                    pending = false;
                    if (recover && selected.equals(title) && route != null) {
                        previous = new Restart(title, appliedCap, position());
                    }
                    stopReporting();
                    appliedCap = bitrate;
                    startRoute(selected, candidate, start, playIntent);
                });
            } catch (Exception error) {
                main.post(() -> {
                    if (!active(ticket)) return;
                    pending = false;
                    state = readable(error);
                    observer.run();
                });
            }
        });
    }

    private void startRoute(EmbyClient.Title selected, EmbyClient.Route candidate, long start, boolean autoplay) {
        title = selected;
        route = candidate;
        MediaItem.Builder item = new MediaItem.Builder().setUri(candidate.uri().toString());
        if (candidate.uri().getPath().endsWith(".m3u8")) item.setMimeType("application/x-mpegURL");
        player.setMediaItem(item.build(), start);
        player.prepare();
        player.setPlayWhenReady(autoplay);
    }

    public void leave() {
        if (pending) {
            generation++;
            pending = false;
        }
        stopReporting();
        player.clearMediaItems();
        title = null;
        route = null;
        previous = null;
        playIntent = false;
        state = "选择片源";
        observer.run();
    }

    private void stopReporting() {
        if (started) checkIn("Stopped");
        started = false;
    }

    private void checkIn(String action) {
        if (route == null || client == null || !started) return;
        EmbyClient connection = client;
        EmbyClient.Route current = route;
        long position = position();
        boolean paused = !playing();
        network.execute(() -> {
            try { connection.report(action, current, position, paused); }
            catch (Exception ignored) { /* The next progress report can recover a temporary network loss. */ }
        });
    }

    private boolean active(int ticket) { return !closed && ticket == generation; }

    private String inputVideo() {
        Format format = player.getVideoFormat();
        if (format == null) return "等待画面";
        String kind = format.colorInfo == null ? "视频" : switch (format.colorInfo.colorTransfer) {
            case C.COLOR_TRANSFER_ST2084 -> "PQ 输入";
            case C.COLOR_TRANSFER_HLG -> "HLG 输入";
            default -> "视频";
        };
        if ("video/dolby-vision".equals(format.sampleMimeType)) kind = "Dolby Vision 输入";
        return kind + " " + format.height + "p";
    }

    private static String readable(Exception error) {
        if (error instanceof IllegalArgumentException || error instanceof IllegalStateException) return error.getMessage();
        return "无法完成服务器请求，请检查连接与服务器状态。";
    }

    @Override public void close() {
        if (closed) return;
        closed = true;
        main.removeCallbacks(checkpoint);
        stopReporting();
        player.release();
        network.shutdown();
    }
}
