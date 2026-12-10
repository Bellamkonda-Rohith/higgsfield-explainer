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

const STEPS = [
  { label: "Reference Image Uploaded", tag: "INPUT", delay: 22 },
  { label: "Soul ID Character Locked", tag: "CONSISTENCY", delay: 48 },
  { label: "35mm Dolly Push-In Set", tag: "CAMERA RIG", delay: 82 },
  { label: "Draft Mode Credit Check", tag: "PRO TIP", delay: 118 },
];

export const Shot3Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat3;

  const winSpr = spring({
    frame: frame - 8,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  return (
    <AbsoluteFill>
      <BlueprintCanvas />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={8}>
        <Audio src={staticFile("audio/sfx/shutter.wav")} volume={0.65} />
      </Sequence>
      {STEPS.map((s) => (
        <Sequence key={s.label} from={s.delay}>
          <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.55} />
        </Sequence>
      ))}

      {/* Top Headline */}
      <AbsoluteFill style={{ top: 58, alignItems: "center" }}>
        <EditorialHeadline
          parts={[
            { text: "How to" },
            { text: "direct", italic: true },
            { text: "every shot" },
          ]}
          delay={2}
          fontSize={74}
        />
      </AbsoluteFill>

      {/* Orthogonal Connector Lines */}
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path d="M 420 550 L 580 550" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeDasharray="8 8" />
        <path d="M 1340 550 L 1500 550" stroke="rgba(255,255,255,0.6)" strokeWidth="3" strokeDasharray="8 8" />
      </svg>

      {/* Left Floating Reference Card */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 390,
          width: 310,
          backgroundColor: BP.white,
          borderRadius: 22,
          padding: 14,
          boxShadow: "0 24px 60px rgba(4, 10, 36, 0.42)",
          transform: `scale(${winSpr})`,
        }}
      >
        <Img
          src={staticFile("images/hf-card-3.webp")}
          style={{ width: "100%", height: 220, borderRadius: 14, objectFit: "cover" }}
        />
        <div style={{ padding: "12px 6px 4px", fontFamily: FONT_MONO, fontSize: 16, color: BP.navy, fontWeight: 700 }}>
          SOUL_ID_REF.WEBP
        </div>
      </div>

      {/* Right Floating Camera Preview Card */}
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 390,
          width: 310,
          backgroundColor: BP.white,
          borderRadius: 22,
          padding: 14,
          boxShadow: "0 24px 60px rgba(4, 10, 36, 0.42)",
          transform: `scale(${winSpr})`,
        }}
      >
        <Img
          src={staticFile("images/hero-cinema.jpg")}
          style={{ width: "100%", height: 220, borderRadius: 14, objectFit: "cover" }}
        />
        <div style={{ padding: "12px 6px 4px", fontFamily: FONT_MONO, fontSize: 16, color: BP.blueMid, fontWeight: 700 }}>
          35MM · DOLLY PUSH-IN
        </div>
      </div>

      {/* Center macOS-style Studio Checklist Window */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 40 }}>
        <div
          style={{
            width: 760,
            backgroundColor: BP.white,
            borderRadius: 26,
            overflow: "hidden",
            boxShadow: "0 30px 80px rgba(4, 10, 36, 0.5)",
            transform: `scale(${0.9 + 0.1 * winSpr})`,
            opacity: winSpr,
          }}
        >
          {/* macOS Title Bar */}
          <div
            style={{
              height: 54,
              backgroundColor: "#F1F5F9",
              borderBottom: "1px solid #E2E8F0",
              padding: "0 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#EF4444" }} />
              <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
              <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#10B981" }} />
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: BP.slate, fontWeight: 700 }}>
              Cinema Studio — Shot Setup
            </div>
            <div style={{ width: 50 }} />
          </div>

          {/* Checklist Items */}
          <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 18 }}>
            {STEPS.map((s) => {
              const sSpr = spring({
                frame: frame - s.delay,
                fps,
                config: { damping: 14, stiffness: 180 },
              });
              const checked = frame >= s.delay + 8;
              return (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "16px 20px",
                    borderRadius: 16,
                    backgroundColor: checked ? "#ECFDF5" : "#F8FAFC",
                    border: `1.5px solid ${checked ? BP.emerald : "#E2E8F0"}`,
                    transform: `translateY(${interpolate(sSpr, [0, 1], [18, 0])}px)`,
                    opacity: sSpr,
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      backgroundColor: checked ? BP.emerald : "#CBD5E1",
                      color: BP.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_SANS,
                      fontWeight: 800,
                      fontSize: 20,
                    }}
                  >
                    ✓
                  </div>
                  <div style={{ flex: 1, fontFamily: FONT_SANS, fontWeight: 700, fontSize: 24, color: BP.navy }}>
                    {s.label}
                  </div>
                  <div
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: BP.white,
                      border: "1px solid #CBD5E1",
                      fontFamily: FONT_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: BP.blueMid,
                    }}
                  >
                    {s.tag}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>

      <BlueprintCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
