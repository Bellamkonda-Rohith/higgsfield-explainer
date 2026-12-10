import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BP,
  BlueprintCanvas,
  BlueprintCaptionBar,
  EditorialHeadline,
  FONT_MONO,
  FONT_SANS,
} from "../blueprintTheme";
import manifest from "../audio-manifest-30s.json";

export const Shot5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat5;

  const pillSpr = spring({
    frame: frame - 35,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const fadeOut = interpolate(
    frame,
    [beat.durationFrames - 12, beat.durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <BlueprintCanvas />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/sub-drop.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={35}>
        <Audio src={staticFile("audio/sfx/chime.wav")} volume={0.65} />
      </Sequence>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 120px 60px",
          gap: 44,
        }}
      >
        <EditorialHeadline
          parts={[
            { text: "Stop" },
            { text: "rolling.", italic: true },
            { text: "Start" },
            { text: "directing.", italic: true },
          ]}
          delay={4}
          fontSize={94}
        />

        {/* Crisp White SaaS CTA Card with #1 Yellow Badge */}
        <div
          style={{
            backgroundColor: BP.white,
            borderRadius: 999,
            padding: "20px 44px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            boxShadow: "0 24px 64px rgba(4, 10, 36, 0.48)",
            transform: `scale(${pillSpr})`,
          }}
        >
          <Img
            src={staticFile("images/higgsfield-icon.png")}
            style={{ width: 48, height: 48, borderRadius: 12 }}
          />
          <span
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 800,
              fontSize: 36,
              color: BP.navy,
            }}
          >
            higgsfield.ai
          </span>
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: BP.amber,
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 20,
              color: BP.navy,
            }}
          >
            #1 DIRECTED AI
          </div>
        </div>
      </AbsoluteFill>

      <BlueprintCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
