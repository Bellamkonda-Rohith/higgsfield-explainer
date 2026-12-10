import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { fade } from "@remotion/transitions/fade";
import { AmaravatiBeat1 } from "./scenesAmaravati/AmaravatiBeat1";
import { AmaravatiBeat2 } from "./scenesAmaravati/AmaravatiBeat2";
import { AmaravatiBeat3 } from "./scenesAmaravati/AmaravatiBeat3";
import { AmaravatiBeat4 } from "./scenesAmaravati/AmaravatiBeat4";
import { AmaravatiBeat5 } from "./scenesAmaravati/AmaravatiBeat5";
import manifest from "./audio-manifest-amaravati.json";

export const AMARAVATI_TRANSITION = 8;

export const AMARAVATI_TOTAL_FRAMES =
  manifest.beat1.durationFrames +
  manifest.beat2.durationFrames +
  manifest.beat3.durationFrames +
  manifest.beat4.durationFrames +
  manifest.beat5.durationFrames -
  4 * AMARAVATI_TRANSITION;

export const AmaravatiShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1120" }}>
      <Audio
        src={staticFile("audio/sfx/ambient-bed.wav")}
        loop
        volume={0.14}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={manifest.beat1.durationFrames}>
          <AmaravatiBeat1 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: AMARAVATI_TRANSITION })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat2.durationFrames}>
          <AmaravatiBeat2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: AMARAVATI_TRANSITION })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat3.durationFrames}>
          <AmaravatiBeat3 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: AMARAVATI_TRANSITION })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat4.durationFrames}>
          <AmaravatiBeat4 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: AMARAVATI_TRANSITION })}
        />

        <TransitionSeries.Sequence durationInFrames={manifest.beat5.durationFrames}>
          <AmaravatiBeat5 />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
