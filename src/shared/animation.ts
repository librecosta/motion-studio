import {Easing, interpolate} from 'remotion';

export const clampExtrapolation = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export function easeOutProgress(time: number, start: number, end: number) {
  return interpolate(time, [start, end], [0, 1], {...clampExtrapolation, easing: Easing.out(Easing.cubic)});
}
