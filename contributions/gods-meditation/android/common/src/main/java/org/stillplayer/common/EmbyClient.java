package org.stillplayer.common;

import android.net.Uri;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

public final class EmbyClient {
    public record Title(String id, String name, boolean folder, long resumeMs) {}
    public record Page(List<Title> items, int nextOffset, boolean hasMore) {}
    public record Route(String itemId, String sourceId, String sessionId, URI uri, String method) {}

    private final URI base;
    private final String deviceId;
    private String token;
    private String userId;

    public EmbyClient(String address, boolean local, String deviceId) {
        URI candidate = URI.create(address.trim());
        String scheme = candidate.getScheme();
        if (candidate.getHost() == null || candidate.getUserInfo() != null
                || candidate.getQuery() != null || candidate.getFragment() != null) {
            throw new IllegalArgumentException("请输入服务器地址，可包含 /emby 路径。");
        }
        if (!"https".equalsIgnoreCase(scheme)
                && !(local && "http".equalsIgnoreCase(scheme) && privateHost(candidate.getHost()))) {
            throw new IllegalArgumentException("远程连接请使用 HTTPS。HTTP 仅允许局域网私有 IPv4。");
        }
        base = URI.create(candidate.toString().replaceFirst("/+$", "") + "/");
        this.deviceId = UUID.fromString(deviceId).toString();
    }

    public void signIn(String username, String password) throws Exception {
        JSONObject payload = new JSONObject().put("Username", username).put("Pw", password);
        JSONObject response = request(URI.create("Users/AuthenticateByName"), payload);
        userId = response.getJSONObject("User").getString("Id");
        token = response.getString("AccessToken");
        if (token.trim().isEmpty()) throw new IllegalStateException("服务器未返回有效登录凭证。");
    }

    public Page titles(String parentId, int offset) throws Exception {
        Uri.Builder path = new Uri.Builder().path("Users/" + userId + (parentId == null ? "/Views" : "/Items"));
        if (parentId != null) {
            path.appendQueryParameter("ParentId", parentId).appendQueryParameter("EnableUserData", "true")
                    .appendQueryParameter("StartIndex", Integer.toString(offset)).appendQueryParameter("Limit", "60");
        }
        JSONObject response = request(URI.create(path.toString()), null);
        JSONArray entries = response.getJSONArray("Items");
        List<Title> result = new ArrayList<>();
        for (int i = 0; i < entries.length(); i++) {
            JSONObject entry = entries.getJSONObject(i);
            JSONObject userData = entry.optJSONObject("UserData");
            if ("Audio".equals(entry.optString("MediaType"))) continue;
            result.add(new Title(entry.getString("Id"), entry.getString("Name"), entry.optBoolean("IsFolder"),
                    userData == null ? 0 : userData.optLong("PlaybackPositionTicks") / 10_000));
        }
        int next = offset + entries.length();
        int total = response.optInt("TotalRecordCount", -1);
        return new Page(result, next, parentId != null && entries.length() > 0
                && (total >= 0 ? next < total : entries.length() >= 60));
    }

    public Route negotiate(Title title, int cap, long startMs, DeviceCapabilities capabilities) throws Exception {
        JSONObject payload = new JSONObject().put("UserId", userId).put("MaxStreamingBitrate", cap)
                .put("StartTimeTicks", startMs * 10_000).put("IsPlayback", true)
                .put("EnableDirectPlay", true).put("EnableDirectStream", true).put("EnableTranscoding", true)
                .put("DeviceProfile", capabilities.profile().put("MaxStreamingBitrate", cap));
        JSONObject info = request(URI.create("Items/" + title.id + "/PlaybackInfo"), payload);
        JSONArray sources = info.optJSONArray("MediaSources");
        String session = info.optString("PlaySessionId");
        if (sources == null || session.isEmpty()) throw new IllegalStateException("服务器没有提供可用的播放会话。");
        for (int i = 0; i < sources.length(); i++) {
            JSONObject source = sources.getJSONObject(i);
            int bitrate = source.optInt("Bitrate", -1);
            if (source.optBoolean("SupportsDirectPlay") && bitrate > 0 && bitrate <= cap
                    && capabilities.canDisplay(source)) {
                String mediaSourceId = source.getString("Id");
                String container = source.optString("Container").split(",")[0];
                if (!container.matches("[A-Za-z0-9]{1,8}")) container = "mkv";
                Uri.Builder stream = new Uri.Builder().path("Videos/" + title.id + "/stream." + container)
                        .appendQueryParameter("Static", "true").appendQueryParameter("MediaSourceId", mediaSourceId)
                        .appendQueryParameter("PlaySessionId", session);
                return new Route(title.id, mediaSourceId, session, resolve(URI.create(stream.toString())), "DirectPlay");
            }
        }
        for (int i = 0; i < sources.length(); i++) {
            JSONObject source = sources.getJSONObject(i);
            String stream = source.optString("TranscodingUrl");
            if (!stream.trim().isEmpty() && capabilities.canDisplay(source)) {
                boolean copy = source.optBoolean("SupportsDirectStream")
                        && "copy".equalsIgnoreCase(Uri.parse(stream).getQueryParameter("VideoCodec"));
                return new Route(title.id, source.getString("Id"), session, resolve(URI.create(stream)),
                        copy ? "DirectStream" : "Transcode");
            }
        }
        payload.put("EnableDirectPlay", false).put("EnableDirectStream", false).put("AllowVideoStreamCopy", false);
        JSONObject fallback = request(URI.create("Items/" + title.id + "/PlaybackInfo"), payload);
        JSONArray converted = fallback.optJSONArray("MediaSources");
        String fallbackId = fallback.optString("PlaySessionId");
        if (converted != null && !fallbackId.isEmpty()) {
            for (int i = 0; i < converted.length(); i++) {
                JSONObject source = converted.getJSONObject(i);
                String stream = source.optString("TranscodingUrl");
                if (!stream.trim().isEmpty()) {
                    return new Route(title.id, source.getString("Id"), fallbackId, resolve(URI.create(stream)), "Transcode");
                }
            }
        }
        throw new IllegalStateException("未找到符合当前设备和码率的片源。");
    }

    public void report(String action, Route route, long position, boolean paused) throws Exception {
        JSONObject data = new JSONObject().put("ItemId", route.itemId).put("MediaSourceId", route.sourceId)
                .put("PlaySessionId", route.sessionId).put("PlayMethod", route.method)
                .put("PositionTicks", position * 10_000).put("IsPaused", paused).put("CanSeek", true);
        request(URI.create("Sessions/Playing" + (action.isEmpty() ? "" : "/" + action)), data);
    }

    public String authorization() {
        return "Emby Client=\"Still Player\", Device=\"Android\", DeviceId=\"" + deviceId
                + "\", Version=\"0.1.0\"" + (token == null ? "" : ", Token=\"" + token + "\"");
    }

    public boolean owns(URI target) {
        return base.getHost().equalsIgnoreCase(target.getHost()) && base.getScheme().equalsIgnoreCase(target.getScheme())
                && port(base) == port(target) && target.getUserInfo() == null;
    }

    private URI resolve(URI raw) {
        URI target = base.resolve(raw);
        if (!owns(target)) throw new IllegalArgumentException("服务器返回了不同站点的媒体地址。");
        return target;
    }

    private JSONObject request(URI path, JSONObject json) throws Exception {
        HttpURLConnection connection = (HttpURLConnection) resolve(path).toURL().openConnection();
        try {
            connection.setInstanceFollowRedirects(false);
            connection.setRequestProperty("X-Emby-Authorization", authorization());
            connection.setRequestProperty("Accept", "application/json");
            connection.setConnectTimeout(10_000);
            connection.setReadTimeout(15_000);
            if (json != null) {
                connection.setRequestMethod("POST");
                connection.setDoOutput(true);
                connection.setRequestProperty("Content-Type", "application/json");
                try (var output = connection.getOutputStream()) {
                    output.write(json.toString().getBytes(StandardCharsets.UTF_8));
                }
            }
            int code = connection.getResponseCode();
            if (code < 200 || code >= 300) throw new IllegalStateException("Emby 请求失败（HTTP " + code + "）。");
            if (code == 204) return new JSONObject();
            try (InputStream input = connection.getInputStream(); ByteArrayOutputStream output = new ByteArrayOutputStream()) {
                byte[] buffer = new byte[8192];
                int size;
                while ((size = input.read(buffer)) != -1) {
                    if (output.size() + size > 4 * 1024 * 1024) throw new IllegalStateException("服务器响应过大。");
                    output.write(buffer, 0, size);
                }
                String body = output.toString(StandardCharsets.UTF_8.name());
                return body.trim().isEmpty() ? new JSONObject() : new JSONObject(body);
            }
        } finally {
            connection.disconnect();
        }
    }

    private static int port(URI uri) {
        if (uri.getPort() != -1) return uri.getPort();
        return "https".equalsIgnoreCase(uri.getScheme()) ? 443 : 80;
    }

    private static boolean privateHost(String host) {
        if (!host.matches("\\d{1,3}(\\.\\d{1,3}){3}")) return false;
        String[] parts = host.split("\\.");
        for (String octet : parts) {
            if (Integer.parseInt(octet) > 255 || (octet.length() > 1 && octet.startsWith("0"))) return false;
        }
        int first = Integer.parseInt(parts[0]);
        int second = Integer.parseInt(parts[1]);
        return first == 10 || first == 127 || (first == 192 && second == 168)
                || (first == 172 && second >= 16 && second <= 31);
    }
}
