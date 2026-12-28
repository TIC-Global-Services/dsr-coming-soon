import type { LiquidGrainBackgroundProps } from "@/components/Reusable/LiquidGrainBackground";

type Point = readonly [x: number, y: number, z: number];

type CameraPose = {
  position: Point;
  lookAt: Point;
  /** Fraction of the viewport that the composition is shifted upward. */
  lift: number;
  /** Camera roll in radians. */
  roll: number;
};
type CameraCue = { at: number; pose: CameraPose };

const hero: CameraPose = { position: [0, 27, 11.8], lookAt: [0, 0.9, 0], lift: 0.15, roll: 0 };
const water: CameraPose = { position: [-1.2, 4.5, 1.15], lookAt: [2.55, 0.9, 4.2], lift: 0.07, roll: 0.20 };
const waterGlide: CameraPose = { position: [-1.65, 4.4, 1.65], lookAt: [2.7, 0.85, 4.2], lift: 0.07, roll: 0.21 };
const earth: CameraPose = { position: [-1.7, 4.4, 5.1], lookAt: [3.08, 0.9, 4], lift: 0.025, roll: 0.21 };
const earthGlide: CameraPose = { position: [-1.55, 4.55, 5.55], lookAt: [3.25, 0.85, 4], lift: 0.025, roll: 0.22 };
const bank: CameraPose = { position: [5.5, 8.7, 7], lookAt: [4.5, 0.9, 2.2], lift: 0.06, roll: -0.08 };
const fire: CameraPose = { position: [8.6, 4.5, -5.8], lookAt: [4.5, 0.85, -3.4], lift: 0.06, roll: -0.22 };
const fireGlide: CameraPose = { position: [7.3, 4.25, -7.3], lookAt: [4.45, 0.9, -3.4], lift: 0.045, roll: -0.16 };
const air: CameraPose = { position: [-7.3, 5.5, -6.3], lookAt: [-4.6, 0.85, 0.25], lift: 0.08, roll: 0.16 };
const airGlide: CameraPose = { position: [-9, 6.2, -6.4], lookAt: [-4.75, 0.85, 0.5], lift: 0.1, roll: 0.15 };
const space: CameraPose = { position: [0.5, 8.2, -7.4], lookAt: [-3.1, 0.8, -1.2], lift: 0.06, roll: -0.32 };
const spaceGlide: CameraPose = { position: [1.8, 7.1, -6.8], lookAt: [-3.4, 0.9, -0.9], lift: 0.06, roll: -0.2 };

const orbit: CameraPose = { position: [-12, 16, -1], lookAt: [-3, 0.9, -0.8], lift: 0.1, roll: -0.18 };
const earthApproach: CameraPose = { position: [-11, 14, -1], lookAt: [2, 0.9, 3], lift: 0.09, roll: 0.08 };
const waterApproach: CameraPose = { position: [4, 8, -0.2], lookAt: [3, 0.9, 3.6], lift: 0.06, roll: 0.06 };
const airApproach: CameraPose = { position: [-5, 7, -2.5], lookAt: [-3, 0.9, 1], lift: 0.08, roll: 0.12 };

export const infinityCameraTrack: readonly [CameraCue, ...CameraCue[]] = [
  { at: 0, pose: hero },
  { at: 0.036, pose: hero },
  { at: 0.078, pose: orbit },
  { at: 0.118, pose: space },
  { at: 0.231, pose: spaceGlide },
  { at: 0.268, pose: earthApproach },
  { at: 0.329, pose: earth },
  { at: 0.39, pose: earthGlide },
  { at: 0.418, pose: bank },
  { at: 0.464, pose: fire },
  { at: 0.507, pose: fireGlide },
  { at: 0.538, pose: waterApproach },
  { at: 0.583, pose: water },
  { at: 0.631, pose: waterGlide },
  { at: 0.657, pose: airApproach },
  { at: 0.704, pose: air },
  { at: 0.746, pose: airGlide },
];

export const infinityBackgroundTrack = [
  { at: 0, scene: "hero" },
  { at: 0.048, scene: "hero" },
  { at: 0.157, scene: "space" },
  { at: 0.231, scene: "space" },
  { at: 0.321, scene: "earth" },
  { at: 0.39, scene: "earth" },
  { at: 0.458, scene: "fire" },
  { at: 0.507, scene: "fire" },
  { at: 0.578, scene: "water" },
  { at: 0.631, scene: "water" },
  { at: 0.70, scene: "air" },
  { at: 0.743, scene: "air" },
  { at: 0.815, scene: "hero" },
] as const satisfies NonNullable<LiquidGrainBackgroundProps["scenes"]>;

export const elements = [
  {
    id: "space",
    number: "01",
    name: "Space",
    title: "Space expands you.",
    description: "Look beyond the ordinary, reconnect with yourself and discover a universe of possibilities beneath the stars.",
    amenities: ["Silent meditation pods", "Interactive star map", "Digital detox lockers"],
    fadeIn: [0.118, 0.176],
    fadeOut: [0.233, 0.268],
    anchor: 0.195,
  },
  {
    id: "earth",
    number: "02",
    name: "Earth",
    title: "The Earth grounds you.",
    description: "Reconnect with nature through calming green spaces that bring balance, serenity and a refreshing sense of belonging to everyday life.",
    amenities: ["Rock climbing wall", "Meditation & yoga decks", "Aromatic garden"],
    fadeIn: [0.278, 0.334],
    fadeOut: [0.39, 0.423],
    anchor: 0.35,
  },
  {
    id: "fire",
    number: "03",
    name: "Fire",
    title: "Fire transforms you.",
    description: "Ignite your inner strength with dynamic fitness and recovery experiences designed to energize your body, elevate performance and restore balance.",
    amenities: ["Infrared sauna pods", "HIIT / performance studio", "Immersive cardio deck"],
    fadeIn: [0.428, 0.47],
    fadeOut: [0.509, 0.546],
    anchor: 0.487,
  },
  {
    id: "water",
    number: "04",
    name: "Water",
    title: "Water restores you.",
    description: "Experience refreshing water escapes that restore balance, rejuvenate your senses and bring calm to everyday living.",
    amenities: ["Hydrotherapy", "Hot-therapy pool", "Cold plunge pool"],
    fadeIn: [0.551, 0.589],
    fadeOut: [0.632, 0.667],
    anchor: 0.606,
  },
  {
    id: "air",
    number: "05",
    name: "Air",
    title: "Air frees you.",
    description: "Embrace the freedom of open spaces, breathe deeply and rediscover a sense of calm above the everyday.",
    amenities: ["Swing lounges", "Wind deck", "Sound groove"],
    fadeIn: [0.67, 0.708],
    fadeOut: [0.746, 0.785],
    anchor: 0.724,
  },
] as const;
