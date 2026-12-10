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
  GT,
  GTHeroStat,
  GTShortCaptionBar,
  GTWatermark,
  GT_MONO,
  GT_SANS,
} from "../gtTheme";
import manifest from "../audio-manifest-amaravati.json";

export const AmaravatiBeat5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat5;

  const badgeSpr = spring({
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
    <AbsoluteFill style={{ backgroundColor: GT.dark, opacity: fadeOut }}>
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={0}>
        <Audio src={staticFile("audio/sfx-pro/impact.ogg")} volume={0.75} />
      </Sequence>
      <Sequence from={35}>
        <Audio src={staticFile("audio/sfx-pro/pop.ogg")} volume={0.7} />
      </Sequence>

      {/* Split Screen Top (Satellite) + Bottom (3D City) */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", overflow: "hidden" }}>
        <Img
          src={staticFile("images/amaravati-satellite.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", overflow: "hidden" }}>
        <Img
          src={staticFile("images/amaravati-city-3d.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Center Divider Line */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: GT.white,
          boxShadow: "0 0 24px rgba(0,0,0,0.6)",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,17,32,0.68) 0%, rgba(11,17,32,0.28) 50%, rgba(11,17,32,0.82) 100%)",
        }}
      />

      <GTWatermark />
      <GTHeroStat
        topLabel="AMARAVATI"
        subLabel="INDIA'S BIGGEST GREENFIELD CAPITAL"
        delay={4}
      />

      {/* Follow CTA Pill */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${badgeSpr})`,
          backgroundColor: GT.white,
          borderRadius: 999,
          padding: "20px 44px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.55)",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: GT.orange,
            fontFamily: GT_MONO,
            fontWeight: 700,
            fontSize: 22,
            color: GT.white,
          }}
        >
          3D EXPLAINER
        </div>
        <span
          style={{
            fontFamily: GT_SANS,
            fontWeight: 800,
            fontSize: 30,
            color: GT.dark,
          }}
        >
          Follow for more
        </span>
      </div>

      <GTShortCaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
