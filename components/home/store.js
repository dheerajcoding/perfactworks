// Shared mutable state read inside the render loop (no React re-renders).
export const scroll = {
  target: 0,   // story position from scroll: 0 = Signal … 5 = Launch
  current: 0,  // damped value the camera actually uses
  velocity: 0, // raw scroll speed (px per frame) from Lenis
  speed: 0,    // smoothed 0..1 speed for effects
  reduced: false,
};

// Scene keyframes. One per chapter: camera position, look target (where the lead core sits),
// sky gradient, fog, sun and `side`: where the core is framed on wide screens (1 = right, -1 = left), opposite the text panel.
export const KEYS = [
  { cam: [0, 22, 30], tgt: [0, 3, 0], top: '#010508', bottom: '#082a33', fog: '#06212a', ground: '#020b0e', sun: '#5eead4', sunI: 0.35, sunPos: [-20, 40, -60], amb: 0.22, side: 1 },
  { cam: [7, 6, -6], tgt: [0, 3, -30], top: '#0b2431', bottom: '#d9715c', fog: '#4b3440', ground: '#06141a', sun: '#ff9f7a', sunI: 1.0, sunPos: [60, 10, -120], amb: 0.35, side: 1 },
  { cam: [-8, 13, -46], tgt: [0, 4, -66], top: '#164f64', bottom: '#8fd6cc', fog: '#5ea7a4', ground: '#0a1d22', sun: '#fff1d6', sunI: 1.4, sunPos: [40, 60, -80], amb: 0.5, side: -1 },
  { cam: [5, 5.5, -79], tgt: [0, 4, -90], top: '#23799a', bottom: '#cdeee9', fog: '#93cbc6', ground: '#0d2228', sun: '#ffffff', sunI: 1.8, sunPos: [10, 90, -90], amb: 0.6, side: 1 },
  { cam: [34, 46, -92], tgt: [0, 6, -122], top: '#1e3a52', bottom: '#ffb04a', fog: '#a86f4f', ground: '#0a171c', sun: '#ffc27a', sunI: 1.7, sunPos: [-90, 18, -160], amb: 0.45, side: 0 },
  { cam: [0, 9, -132], tgt: [0, 34, -152], top: '#000206', bottom: '#0a2030', fog: '#061722', ground: '#020a0d', sun: '#5eead4', sunI: 0.3, sunPos: [0, 80, -200], amb: 0.2, side: 1 },
];
