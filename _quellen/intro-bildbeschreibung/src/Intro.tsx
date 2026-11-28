import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { DetailScene } from "./DetailScene";
import { OutroScene } from "./OutroScene";

export const TRANSITION = 15;
export const DETAIL_LEN = 410;
export const OUTRO_LEN = 165;

export const Intro = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Wo ist das?" durationInFrames={DETAIL_LEN}>
      <DetailScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TRANSITION })}
    />
    <TransitionSeries.Sequence name="Abschluss" durationInFrames={OUTRO_LEN}>
      <OutroScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
