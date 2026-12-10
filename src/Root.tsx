import { Composition } from "remotion";
import {
  HiggsfieldExplainer,
  TOTAL_DURATION_FRAMES,
} from "./HiggsfieldExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HiggsfieldExplainer"
        component={HiggsfieldExplainer}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
