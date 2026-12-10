import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { Beat1Hook } from "./scenes/Beat1Hook";
import { Beat2Models } from "./scenes/Beat2Models";
import { Beat3Workflow } from "./scenes/Beat3Workflow";
import { Beat4DraftExtend } from "./scenes/Beat4DraftExtend";
import { Beat5Outputs } from "./scenes/Beat5Outputs";
import { Beat6Outro } from "./scenes/Beat6Outro";
import manifest from "./audio-manifest.json";

export const TRANSITION_FRAMES = 12;

export const TOTAL_DURATION_FRAMES =
  manifest.beat1.durationFrames +
  manifest.beat2.durationFrames +
  manifest.beat3.durationFrames +
  manifest.beat4.durationFrames +
  manifest.beat5.durationFrames +
  manifest.beat6.durationFrames -
  5 * TRANSITION_FRAMES;

export const HiggsfieldExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05060A" }}>
      {/* Subtle dark-cinema synth bed underneath voiceover */}
      <Audio
        src={staticFile("audio/sfx/ambient-bed.wav")}
        loop
        volume={0.18}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={manifest.beat1.durationFrames}>
          <Beat1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat2.durationFrames}>
          <Beat2Models />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat3.durationFrames}>
          <Beat3Workflow />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat4.durationFrames}>
          <Beat4DraftExtend />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat5.durationFrames}>
          <Beat5Outputs />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat6.durationFrames}>
          <Beat6Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
