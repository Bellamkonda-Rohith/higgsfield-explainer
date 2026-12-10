import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { Shot1Grid } from "./scenes30/Shot1Grid";
import { Shot2MindMap } from "./scenes30/Shot2MindMap";
import { Shot3Checklist } from "./scenes30/Shot3Checklist";
import { Shot4TimelineDemo } from "./scenes30/Shot4TimelineDemo";
import { Shot5Outro } from "./scenes30/Shot5Outro";
import manifest from "./audio-manifest-30s.json";

export const TRANSITION_30S = 10;

export const TOTAL_30S_FRAMES =
  manifest.beat1.durationFrames +
  manifest.beat2.durationFrames +
  manifest.beat3.durationFrames +
  manifest.beat4.durationFrames +
  manifest.beat5.durationFrames -
  4 * TRANSITION_30S;

export const Higgsfield30s: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A1E5E" }}>
      <Audio
        src={staticFile("audio/sfx/ambient-bed.wav")}
        loop
        volume={0.16}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={manifest.beat1.durationFrames}>
          <Shot1Grid />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_30S })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat2.durationFrames}>
          <Shot2MindMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_30S })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat3.durationFrames}>
          <Shot3Checklist />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_30S })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat4.durationFrames}>
          <Shot4TimelineDemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_30S })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat5.durationFrames}>
          <Shot5Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
