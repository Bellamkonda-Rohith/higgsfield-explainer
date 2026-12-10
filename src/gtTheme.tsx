import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: GT_SANS } = loadPlusJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});
export const { fontFamily: GT_MONO } = loadJetBrainsMono("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const GT = {
  orange: "#FF6B00",
  cyan: "#00E5FF",
  emerald: "#10B981",
  amber: "#FACC15",
  white: "#FFFFFF",
  dark: "#0B1120",
};

export const GTWatermark: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 56,
      left: 44,
      fontFamily: GT_SANS,
      fontWeight: 700,
      fontSize: 24,
      color: "rgba(255,255,255,0.68)",
      textShadow: "0 2px 8px rgba(0,0,0,0.65)",
      pointerEvents: "none",
    }}
  >
    @amaravati.3d
  </div>
);

export const GTHeroStat: React.FC<{
  topLabel: string;
  subLabel: string;
  delay?: number;
}> = ({ topLabel, subLabel, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const y = interpolate(spr, [0, 1], [-30, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: 130,
        left: 56,
        right: 56,
        textAlign: "center",
        transform: `translateY(${y}px) scale(${0.92 + 0.08 * spr})`,
        opacity: spr,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: GT_SANS,
          fontWeight: 800,
          fontSize: 64,
          lineHeight: 1.05,
          color: GT.white,
          letterSpacing: -1,
          WebkitTextStroke: "2px rgba(0,0,0,0.65)",
          textShadow: "0 6px 24px rgba(0,0,0,0.7)",
        }}
      >
        {topLabel}
      </div>
      <div
        style={{
          marginTop: 8,
          fontFamily: GT_MONO,
          fontWeight: 700,
          fontSize: 26,
          color: GT.amber,
          letterSpacing: 2,
          textShadow: "0 3px 12px rgba(0,0,0,0.85)",
        }}
      >
        {subLabel}
      </div>
    </div>
  );
};

export const GTPillCallout: React.FC<{
  label: string;
  x: number;
  y: number;
  dotX: number;
  dotY: number;
  delay?: number;
}> = ({ label, x, y, dotX, dotY, delay = 15 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <>
      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: spr }}
      >
        <line
          x1={x}
          y1={y}
          x2={dotX}
          y2={dotY}
          stroke={GT.white}
          strokeWidth="4"
          strokeDasharray="6 6"
        />
        <circle cx={dotX} cy={dotY} r={10} fill={GT.orange} stroke={GT.white} strokeWidth="3" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          transform: `translate(-50%, -50%) scale(${spr})`,
          backgroundColor: GT.white,
          color: GT.dark,
          fontFamily: GT_MONO,
          fontWeight: 700,
          fontSize: 24,
          padding: "10px 22px",
          borderRadius: 999,
          boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    </>
  );
};

export const GTShortCaptionBar: React.FC<{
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

  // 4 words per punchy Shorts caption chunk
  const chunkSize = 4;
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
        bottom: 220,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 14px",
          textAlign: "center",
        }}
      >
        {visibleWords.map((w, i) => {
          const isCurrent = i === localActive;
          return (
            <span
              key={`${chunkIndex}-${i}`}
              style={{
                fontFamily: GT_SANS,
                fontWeight: 800,
                fontSize: 52,
                color: isCurrent ? GT.orange : GT.white,
                transform: isCurrent ? "scale(1.1)" : "scale(1)",
                WebkitTextStroke: "2px rgba(0,0,0,0.75)",
                textShadow: "0 6px 18px rgba(0,0,0,0.85)",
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
