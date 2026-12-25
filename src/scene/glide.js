// The slow path a square window takes when nobody is pointing at the picture.
export const glide = (w, h, t) => [w * (0.5 + 0.29 * Math.sin(t * 0.42)), h * (0.47 + 0.27 * Math.sin(t * 0.63 + 1))];

// Moves a point part of the way to its goal: quickly behind a pointer, gently when it floats by itself.
export function follow(at, goal, dt, pointed) {
  const k = 1 - Math.exp(-dt * (pointed ? 11 : 2.6));
  return [at[0] + (goal[0] - at[0]) * k, at[1] + (goal[1] - at[1]) * k];
}
