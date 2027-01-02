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

// The logo lies on X/Z. Trace the large lobe counterclockwise as seen from
// the hero, cross the centre, then finish in close-up on the small lobe.
export const infinityCameraTrack: readonly [CameraCue, ...CameraCue[]] = [
  { at: 0.036, pose: hero },
  { at: 0.081, pose: { position: [-4, 10, 7], lookAt: [-2.7, 0.85, 0.1], lift: 0.07, roll: 0.05 } },
  { at: 0.137, pose: { position: [-3, 5.7, 8], lookAt: [1.8, 0.85, 3.65], lift: 0.05, roll: 0.12 } },
  { at: 0.195, pose: { position: [0, 4.8, 8.1], lookAt: [4.8, 0.85, 4.2], lift: 0.05, roll: 0.2 } },
  { at: 0.26, pose: { position: [6, 5.6, 8], lookAt: [6.65, 0.85, 2], lift: 0.06, roll: 0.09 } },
  { at: 0.35, pose: { position: [10.3, 4.6, 2.6], lookAt: [6.7, 0.85, -1.6], lift: 0.05, roll: -0.14 } },
  { at: 0.41, pose: { position: [10, 5.3, -5], lookAt: [4.8, 0.85, -4.2], lift: 0.06, roll: -0.21 } },
  { at: 0.487, pose: { position: [6, 4.9, -7.9], lookAt: [1, 0.85, -3.2], lift: 0.06, roll: -0.17 } },
  { at: 0.55, pose: { position: [1, 6.2, -5.4], lookAt: [-2.9, 0.85, 0], lift: 0.07, roll: -0.04 } },
  { at: 0.606, pose: { position: [-0.9, 4.6, 4.1], lookAt: [-6.1, 0.85, 2.5], lift: 0.05, roll: 0.18 } },
  { at: 0.654, pose: { position: [-5, 5.2, 5.9], lookAt: [-7.55, 0.85, 0.8], lift: 0.06, roll: 0.13 } },
  { at: 0.724, pose: { position: [-11, 4.6, 2.4], lookAt: [-7, 0.85, -1.9], lift: 0.07, roll: -0.16 } },
  { at: 0.753, pose: { position: [-10, 7.1, -5.7], lookAt: [-3.7, 0.85, -1.5], lift: 0.09, roll: -0.08 } },
];

/**
 * Scroll distance (in svh) at which the journey reaches each progress value.
 * The facts and Location get extra distance, so they move more slowly than the loop.
 */
export const journeyTrack = [
  { distance: 0, progress: 0 },
  { distance: 513, progress: 0.828 },
  { distance: 663, progress: 0.868 },
  { distance: 743, progress: 0.947 },
  { distance: 823, progress: 0.958 },
  { distance: 903, progress: 1 },
] as const;

/** One resting point per project fact. */
export const overviewStops = [0.828, 0.8413, 0.8547, 0.868] as const;

/** Stills of the loop, shown while the 3D model loads and wherever it can't run. */
export const loopStills = [
  { id: "hero", at: 0 },
  { id: "space", at: 0.195 },
  { id: "earth", at: 0.35 },
  { id: "fire", at: 0.487 },
  { id: "water", at: 0.606 },
  { id: "air", at: 0.724 },
] as const;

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
    amenities: [
      { title: "Silent meditation pods", image: "/assets/amenities/space-placeholder.jpg" },
      { title: "Interactive star map", image: "/assets/amenities/space-placeholder.jpg" },
      { title: "Digital detox lockers", image: "/assets/amenities/space-placeholder.jpg" },
    ],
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
    amenities: [
      { title: "Rock climbing wall", image: "/assets/amenities/earth-placeholder.jpg" },
      { title: "Meditation & yoga decks", image: "/assets/amenities/earth-placeholder.jpg" },
      { title: "Aromatic garden", image: "/assets/amenities/earth-placeholder.jpg" },
    ],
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
    amenities: [
      { title: "Infrared sauna pods", image: "/assets/amenities/fire-placeholder.jpg" },
      { title: "HIIT / performance studio", image: "/assets/amenities/fire-placeholder.jpg" },
      { title: "Immersive cardio deck", image: "/assets/amenities/fire-placeholder.jpg" },
    ],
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
    amenities: [
      { title: "Hydrotherapy", image: "/assets/amenities/water-placeholder.jpg" },
      { title: "Hot-therapy pool", image: "/assets/amenities/water-placeholder.jpg" },
      { title: "Cold plunge pool", image: "/assets/amenities/water-placeholder.jpg" },
    ],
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
    amenities: [
      { title: "Swing lounges", image: "/assets/amenities/air-placeholder.jpg" },
      { title: "Wind deck", image: "/assets/amenities/air-placeholder.jpg" },
      { title: "Sound groove", image: "/assets/amenities/air-placeholder.jpg" },
    ],
    fadeIn: [0.67, 0.708],
    fadeOut: [0.746, 0.785],
    anchor: 0.724,
  },
] as const;
