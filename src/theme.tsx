import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadSyne } from "@remotion/google-fonts/Syne";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: FONT_DISPLAY } = loadSyne("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
export const { fontFamily: FONT_BODY } = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});
export const { fontFamily: FONT_MONO } = loadJetBrainsMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const COLORS = {
  bg: "#05060A",
  surface: "rgba(14, 17, 26, 0.82)",
  border: "rgba(255, 255, 255, 0.14)",
  cyan: "#00F0FF",
  indigo: "#6E56CF",
  amber: "#FFB800",
  magenta: "#FF2E93",
  emerald: "#00E599",
  white: "#F7F9FC",
  muted: "#94A3B8",
};

export const CyberGrid: React.FC<{ accent?: string }> = ({
  accent = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const offset = (frame * 1.4) % 80;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* Radial ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: -200,
          background: `radial-gradient(circle at 50% 45%, ${accent}22 0%, transparent 58%)`,
        }}
      />
      {/* Perspective animated grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          backgroundPosition: `0px ${offset}px`,
        }}
      />
    </AbsoluteFill>
  );
};

export const CameraHUD: React.FC<{ label: string; color?: string }> = ({
  label,
  color = COLORS.cyan,
}) => {
  const frame = useCurrentFrame();
  const blink = Math.sin(frame * 0.2) > 0 ? 1 : 0.3;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", padding: 48 }}>
      {/* Top-left REC badge */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 56,
          display: "flex",
          alignItems: "center",
          gap: 12,
          fontFamily: FONT_MONO,
          fontSize: 20,
          letterSpacing: 2,
          color: COLORS.white,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#FF3B30",
            opacity: blink,
            boxShadow: "0 0 12px #FF3B30",
          }}
        />
        <span>REC // {label}</span>
      </div>

      {/* Top-right telemetry */}
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 56,
          fontFamily: FONT_MONO,
          fontSize: 18,
          color,
          letterSpacing: 1.5,
        }}
      >
        35MM · f/1.8 · 4K 30FPS
      </div>

      {/* Corner brackets */}
      {[
        { top: 32, left: 32, borderTop: `2px solid ${color}`, borderLeft: `2px solid ${color}` },
        { top: 32, right: 32, borderTop: `2px solid ${color}`, borderRight: `2px solid ${color}` },
        { bottom: 32, left: 32, borderBottom: `2px solid ${color}`, borderLeft: `2px solid ${color}` },
        { bottom: 32, right: 32, borderBottom: `2px solid ${color}`, borderRight: `2px solid ${color}` },
      ].map((s, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            width: 28,
            height: 28,
            opacity: 0.65,
            ...s,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

export const KineticWord: React.FC<{
  text: string;
  delay?: number;
  fontSize?: number;
  color?: string;
  gradient?: string;
}> = ({
  text,
  delay = 0,
  fontSize = 104,
  color = COLORS.white,
  gradient,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });
  const y = interpolate(spr, [0, 1], [60, 0]);
  const scale = interpolate(spr, [0, 1], [0.85, 1]);
  const opacity = interpolate(spr, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-block",
        fontFamily: FONT_DISPLAY,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.02,
        letterSpacing: -2,
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        ...(gradient
          ? {
              backgroundImage: gradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }
          : { color }),
      }}
    >
      {text}
    </div>
  );
};

export const CaptionBar: React.FC<{
  text: string;
  audioDurationSec: number;
}> = ({ text, audioDurationSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const totalAudioFrames = Math.max(1, Math.round(audioDurationSec * fps));
  const activeIdx = Math.min(
    words.length - 1,
    Math.floor((frame / totalAudioFrames) * words.length)
  );

  // Show a rolling window of up to 8 words centered around activeIdx
  const chunkSize = 8;
  const chunkIndex = Math.floor(activeIdx / chunkSize);
  const visibleWords = words.slice(
    chunkIndex * chunkSize,
    (chunkIndex + 1) * chunkSize
  );
  const localActive = activeIdx - chunkIndex * chunkSize;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 64,
        left: 120,
        right: 120,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(5, 6, 10, 0.78)",
          border: "1px solid rgba(255,255,255,0.14)",
          backdropFilter: "blur(12px)",
          borderRadius: 18,
          padding: "16px 32px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 14px",
          boxShadow: "0 16px 40px rgba(0,0,0,0.55)",
        }}
      >
        {visibleWords.map((w, i) => {
          const isCurrent = i === localActive;
          const isPast = i < localActive;
          return (
            <span
              key={`${chunkIndex}-${i}`}
              style={{
                fontFamily: FONT_BODY,
                fontWeight: isCurrent ? 700 : 500,
                fontSize: 34,
                color: isCurrent
                  ? COLORS.cyan
                  : isPast
                  ? COLORS.white
                  : "rgba(255,255,255,0.52)",
                transform: isCurrent ? "scale(1.08)" : "scale(1)",
                textShadow: isCurrent ? `0 0 18px ${COLORS.cyan}88` : "none",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
