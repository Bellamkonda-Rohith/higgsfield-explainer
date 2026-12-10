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
  COLORS,
  CameraHUD,
  CaptionBar,
  CyberGrid,
  FONT_MONO,
  KineticWord,
} from "../theme";
import manifest from "../audio-manifest.json";

export const Beat6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat6;

  const ctaSpr = spring({
    frame: frame - 55,
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const fadeOut = interpolate(
    frame,
    [beat.durationFrames - 18, beat.durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <CyberGrid accent={COLORS.cyan} />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/sub-drop.wav")} volume={0.7} />
      </Sequence>
      <Sequence from={55}>
        <Audio src={staticFile("audio/sfx/chime.wav")} volume={0.7} />
      </Sequence>

      <CameraHUD label="DIRECT WITH HIGGSFIELD" color={COLORS.cyan} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 100px",
          textAlign: "center",
        }}
      >
        <div>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            <KineticWord text="STOP ROLLING." delay={4} fontSize={106} color={COLORS.muted} />
          </div>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap", marginTop: 10 }}>
            <KineticWord
              text="START DIRECTING."
              delay={22}
              fontSize={120}
              gradient={`linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.indigo}, ${COLORS.magenta})`}
            />
          </div>

          <div
            style={{
              marginTop: 48,
              display: "inline-flex",
              alignItems: "center",
              gap: 20,
              padding: "18px 40px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.06)",
              border: `1.5px solid ${COLORS.cyan}88`,
              transform: `scale(${ctaSpr})`,
              boxShadow: `0 0 48px ${COLORS.cyan}33`,
            }}
          >
            <Img
              src={staticFile("images/higgsfield-icon.png")}
              style={{ width: 42, height: 42, borderRadius: 10 }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.white,
                letterSpacing: 3,
              }}
            >
              higgsfield.ai
            </span>
          </div>
        </div>
      </AbsoluteFill>

      <CaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
