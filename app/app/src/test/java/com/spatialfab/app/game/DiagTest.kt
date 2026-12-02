package com.spatialfab.app.game
import org.junit.Test
class DiagTest {
    @Test fun diag() {
        var s = BreathGameState().start()
        var i = 0
        while (i < 60*60) {
            s = s.tick(1f/60f)
            if (i % 600 == 0) println("i=$i elapsed=${s.elapsed} secsLeft=${s.secondsLeft} phase=${s.phase}")
            i++
        }
        println("FINAL elapsed=${s.elapsed} secsLeft=${s.secondsLeft} phase=${s.phase}")
        println("ROUND-EPS=${BreathGameState.ROUND_SECONDS.toFloat() - 1e-4f} elapsed>=? ${s.elapsed >= BreathGameState.ROUND_SECONDS.toFloat() - 1e-4f}")
    }
}
