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
  FONT_DISPLAY,
  FONT_MONO,
  KineticWord,
} from "../theme";
import manifest from "../audio-manifest.json";

export const Beat1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat1;

  // Phase 1 (0..135): "SLOT MACHINE?" glitch/shake
  // Phase 2 (135..end): "HIGGSFIELD AI -> DIRECTED CINEMA" with hero-cinema.jpg
  const switchFrame = 135;
  const isPhase2 = frame >= switchFrame;

  const bgScale = interpolate(frame, [switchFrame, beat.durationFrames], [1.18, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgOpacity = interpolate(frame, [switchFrame, switchFrame + 18], [0, 0.58], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glitchX =
    frame > 75 && frame < switchFrame
      ? Math.sin(frame * 2.7) * 8
      : 0;

  const badgeSpr = spring({
    frame: frame - switchFrame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  return (
    <AbsoluteFill>
      <CyberGrid accent={isPhase2 ? COLORS.cyan : COLORS.magenta} />

      {/* Voiceover + SFX */}
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx/sub-drop.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={switchFrame - 6}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.7} />
      </Sequence>
      <Sequence from={switchFrame + 8}>
        <Audio src={staticFile("audio/sfx/shutter.wav")} volume={0.65} />
      </Sequence>

      {/* Phase 2 Hero Background Image */}
      {isPhase2 && (
        <AbsoluteFill style={{ opacity: bgOpacity }}>
          <Img
            src={staticFile("images/hero-cinema.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${bgScale})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(5,6,10,0.65) 0%, rgba(5,6,10,0.35) 50%, rgba(5,6,10,0.92) 100%)",
            }}
          />
        </AbsoluteFill>
      )}

      <CameraHUD label={isPhase2 ? "DIRECTED CINEMA" : "RANDOM PROMPT"} color={isPhase2 ? COLORS.cyan : COLORS.magenta} />

      {/* Phase 1 Kinetic Typography */}
      {!isPhase2 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            transform: `translateX(${glitchX}px)`,
          }}
        >
          <div style={{ textAlign: "center", padding: "0 100px" }}>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 28,
                color: COLORS.magenta,
                letterSpacing: 6,
                marginBottom: 24,
              }}
            >
              MOST AI VIDEO TOOLS =
            </div>
            <div style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
              <KineticWord text="SLOT" delay={8} fontSize={140} color={COLORS.white} />
              <KineticWord
                text="MACHINE"
                delay={18}
                fontSize={140}
                gradient={`linear-gradient(90deg, ${COLORS.magenta}, ${COLORS.amber})`}
              />
            </div>
            <div
              style={{
                marginTop: 32,
                fontFamily: FONT_DISPLAY,
                fontSize: 44,
                color: COLORS.muted,
                opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateRight: "clamp" }),
              }}
            >
              Random Drift. Zero Camera Control.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2 Kinetic Reveal */}
      {isPhase2 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{ textAlign: "center", padding: "0 100px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 16,
                padding: "12px 28px",
                borderRadius: 999,
                backgroundColor: "rgba(0, 240, 255, 0.12)",
                border: `1px solid ${COLORS.cyan}66`,
                marginBottom: 28,
                transform: `scale(${badgeSpr})`,
              }}
            >
              <Img
                src={staticFile("images/higgsfield-icon.png")}
                style={{ width: 34, height: 34, borderRadius: 8 }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.cyan,
                  letterSpacing: 3,
                }}
              >
                HIGGSFIELD AI
              </span>
            </div>

            <div style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
              <KineticWord text="DIRECTED" delay={switchFrame + 6} fontSize={128} color={COLORS.white} />
              <KineticWord
                text="CINEMA"
                delay={switchFrame + 16}
                fontSize={128}
                gradient={`linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.indigo})`}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}

      <CaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
