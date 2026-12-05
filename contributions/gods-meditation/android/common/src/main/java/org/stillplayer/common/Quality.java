package org.stillplayer.common;

public enum Quality {
    ORIGINAL("原画优先", Playback.ORIGINAL),
    SIXTY("60 Mb/s", 60_000_000),
    THIRTY("30 Mb/s", 30_000_000),
    FIFTEEN("15 Mb/s", 15_000_000),
    EIGHT("8 Mb/s", 8_000_000),
    FOUR("4 Mb/s", 4_000_000);

    public final String label;
    public final int cap;

    Quality(String label, int cap) {
        this.label = label;
        this.cap = cap;
    }
}
