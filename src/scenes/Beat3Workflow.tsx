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
  FONT_BODY,
  FONT_DISPLAY,
  FONT_MONO,
  KineticWord,
} from "../theme";
import manifest from "../audio-manifest.json";

export const Beat3Workflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = manifest.beat3;

  const leftCardSpr = spring({
    frame: frame - 25,
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const rightCardSpr = spring({
    frame: frame - 150,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // Animated slider values for Camera Rig
  const focalMm = Math.round(
    interpolate(frame, [175, 250], [24, 50], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const dollyPct = Math.round(
    interpolate(frame, [210, 290], [10, 88], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill>
      <CyberGrid accent={COLORS.amber} />
      <Audio src={staticFile(beat.file)} volume={1} />
      <Sequence from={25}>
        <Audio src={staticFile("audio/sfx/ui-pop.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={150}>
        <Audio src={staticFile("audio/sfx/shutter.wav")} volume={0.7} />
      </Sequence>
      <Sequence from={220}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.5} />
      </Sequence>

      <CameraHUD label="WORKFLOW // SOUL ID & CAMERA RIG" color={COLORS.amber} />

      <AbsoluteFill
        style={{
          padding: "104px 100px 175px 100px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 22,
              color: COLORS.amber,
              letterSpacing: 4,
              marginBottom: 10,
            }}
          >
            02 // HOW TO USE IT
          </div>
          <div style={{ display: "flex", gap: 22 }}>
            <KineticWord text="LOCK CHARACTER." delay={4} fontSize={78} color={COLORS.white} />
            <KineticWord
              text="DIAL CAMERA."
              delay={14}
              fontSize={78}
              gradient={`linear-gradient(90deg, ${COLORS.amber}, ${COLORS.cyan})`}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            marginTop: 18,
            flex: 1,
          }}
        >
          {/* Step 1: Reference + Soul ID */}
          <div
            style={{
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.cyan}66`,
              borderRadius: 28,
              padding: 36,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(leftCardSpr, [0, 1], [60, 0])}px)`,
              opacity: leftCardSpr,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: COLORS.cyan }}>
                STEP 01 · REFERENCE + SOUL ID
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: `${COLORS.emerald}22`,
                  color: COLORS.emerald,
                  border: `1px solid ${COLORS.emerald}66`,
                }}
              >
                FACE LOCKED ✓
              </span>
            </div>

            <div
              style={{
                height: 290,
                borderRadius: 20,
                overflow: "hidden",
                position: "relative",
                margin: "18px 0",
                border: "1px solid rgba(255,255,255,0.14)",
              }}
            >
              <Img
                src={staticFile("images/hf-card-3.webp")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {/* Scanning reticle */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 3,
                  top: `${(frame * 3) % 100}%`,
                  background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, transparent)`,
                  boxShadow: `0 0 18px ${COLORS.cyan}`,
                }}
              />
            </div>

            <div style={{ fontFamily: FONT_BODY, fontSize: 26, color: COLORS.white }}>
              Drop a reference image → keep outfits, faces & props identical across every shot.
            </div>
          </div>

          {/* Step 2: Camera Rig Controls */}
          <div
            style={{
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.amber}66`,
              borderRadius: 28,
              padding: 36,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(rightCardSpr, [0, 1], [60, 0])}px)`,
              opacity: rightCardSpr,
            }}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: 22, color: COLORS.amber }}>
              STEP 02 · CINEMA CAMERA RIG
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 26, margin: "18px 0" }}>
              {/* Focal Length Slider */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 24, color: COLORS.white }}>
                    Focal Length
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 26, color: COLORS.amber, fontWeight: 700 }}>
                    {focalMm}mm ANAMORPHIC
                  </span>
                </div>
                <div style={{ height: 14, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${((focalMm - 16) / 40) * 100}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.cyan})`,
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>

              {/* Dolly Push-In Slider */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 24, color: COLORS.white }}>
                    Camera Motion
                  </span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 26, color: COLORS.cyan, fontWeight: 700 }}>
                    DOLLY PUSH-IN · {dollyPct}%
                  </span>
                </div>
                <div style={{ height: 14, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${dollyPct}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.indigo})`,
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>

              {/* Aspect Ratio Pills */}
              <div style={{ display: "flex", gap: 16 }}>
                {["16:9 CINEMA", "9:16 REELS", "CRANE UP"].map((pill, i) => (
                  <div
                    key={pill}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      padding: "14px 10px",
                      borderRadius: 14,
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      backgroundColor: i === 0 ? `${COLORS.amber}25` : "rgba(255,255,255,0.05)",
                      border: `1px solid ${i === 0 ? COLORS.amber : "rgba(255,255,255,0.15)"}`,
                      color: i === 0 ? COLORS.amber : COLORS.white,
                    }}
                  >
                    {pill}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 28, color: COLORS.muted }}>
              Exact focal length, push-ins & crane paths.
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <CaptionBar text={beat.text} audioDurationSec={beat.audioDurationSec} />
    </AbsoluteFill>
  );
};
