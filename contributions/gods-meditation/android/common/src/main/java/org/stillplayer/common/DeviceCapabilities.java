package org.stillplayer.common;

import android.media.MediaCodecInfo;
import android.media.MediaCodecList;
import android.view.Display;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

final class DeviceCapabilities {
    private final Set<String> codecs = new HashSet<>();
    private final Set<Integer> hdrTypes = new HashSet<>();
    private final Set<Integer> dolbyProfiles = new HashSet<>();

    DeviceCapabilities(Display display, boolean spatial) {
        for (MediaCodecInfo decoder : new MediaCodecList(MediaCodecList.REGULAR_CODECS).getCodecInfos()) {
            if (decoder.isEncoder()) continue;
            for (String type : decoder.getSupportedTypes()) {
                codecs.add(type);
                if ("video/dolby-vision".equals(type)) {
                    for (var profile : decoder.getCapabilitiesForType(type).profileLevels) {
                        dolbyProfiles.add(profile.profile);
                    }
                }
            }
        }
        if (!spatial && display != null && display.getHdrCapabilities() != null) {
            for (int type : display.getHdrCapabilities().getSupportedHdrTypes()) hdrTypes.add(type);
        }
    }

    JSONObject profile() throws JSONException {
        String video = "h264";
        if (codecs.contains("video/hevc")) video += ",hevc";
        if (codecs.contains("video/av01")) video += ",av1";
        if (codecs.contains("video/x-vnd.on2.vp9")) video += ",vp9";
        JSONObject direct = new JSONObject().put("Type", "Video").put("Container", "mp4,mkv,webm,mov")
                .put("VideoCodec", video).put("AudioCodec", "aac,opus,mp3,flac,vorbis");
        JSONObject hls = new JSONObject().put("Type", "Video").put("Context", "Streaming")
                .put("Protocol", "hls").put("Container", "ts").put("VideoCodec", "h264").put("AudioCodec", "aac");
        return new JSONObject().put("Name", "Still Player").put("DirectPlayProfiles", new JSONArray().put(direct))
                .put("TranscodingProfiles", new JSONArray().put(hls));
    }

    boolean canDisplay(JSONObject source) {
        JSONArray streams = source.optJSONArray("MediaStreams");
        if (streams == null) return false;
        for (int i = 0; i < streams.length(); i++) {
            JSONObject video = streams.optJSONObject(i);
            if (video == null || !"Video".equalsIgnoreCase(video.optString("Type"))) continue;
            String range = (video.optString("VideoRange") + " " + video.optString("ExtendedVideoType"))
                    .toLowerCase(Locale.ROOT);
            String subtype = video.optString("ExtendedVideoSubType", video.optString("ExtendedVideoSubtype"))
                    .toLowerCase(Locale.ROOT);
            String transfer = video.optString("ColorTransfer");
            if (range.contains("dolby") || subtype.contains("dovi")) {
                if (!hdrTypes.contains(Display.HdrCapabilities.HDR_TYPE_DOLBY_VISION)) return false;
                if (subtype.startsWith("doviprofile5")) {
                    return dolbyProfiles.contains(MediaCodecInfo.CodecProfileLevel.DolbyVisionProfileDvheStn);
                }
                if (subtype.startsWith("doviprofile8")) {
                    return dolbyProfiles.contains(MediaCodecInfo.CodecProfileLevel.DolbyVisionProfileDvheSt);
                }
                return false;
            }
            if (range.contains("hlg") || range.contains("hyperloggamma") || "arib-std-b67".equalsIgnoreCase(transfer)) {
                return hdrTypes.contains(Display.HdrCapabilities.HDR_TYPE_HLG);
            }
            if (range.contains("hdr") || "smpte2084".equalsIgnoreCase(transfer)) {
                return hdrTypes.contains(Display.HdrCapabilities.HDR_TYPE_HDR10)
                        || hdrTypes.contains(Display.HdrCapabilities.HDR_TYPE_HDR10_PLUS);
            }
            return true;
        }
        return false;
    }
}
