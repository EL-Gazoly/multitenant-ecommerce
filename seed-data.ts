// Shared demo catalog. `photo` is the Unsplash search used by seed-images.ts.
export interface DemoProduct {
  name: string;
  price: number;
  category: string;
  tags: string[];
  blurb: string;
  photo: string;
}
export interface DemoStore {
  name: string;
  slug: string;
  email: string;
  products: DemoProduct[];
}

export const stores: DemoStore[] = [
  {
    name: "Pixel Press",
    slug: "pixelpress",
    email: "pixelpress@demo.com",
    products: [
      { name: "Retro UI Kit", price: 29, category: "ui-ux", tags: ["design", "templates"], blurb: "120 chunky, hard-shadow components for Figma.", photo: "retro computer interface" },
      { name: "Icon Pack: 8-bit Office", price: 12, category: "graphic-design", tags: ["design", "icons"], blurb: "400 pixel-art icons in SVG and PNG.", photo: "retro video game" },
      { name: "Poster Template Bundle", price: 19, category: "graphic-design", tags: ["design", "templates"], blurb: "Ten print-ready poster layouts.", photo: "poster design" },
      { name: "Retro Font Collection", price: 14, category: "typography", tags: ["design", "fonts"], blurb: "Eight display typefaces inspired by 80s arcades and diners.", photo: "typography letters" },
      { name: "Pastel Gradient Pack", price: 8, category: "graphic-design", tags: ["design", "backgrounds"], blurb: "60 soft gradient backgrounds, ready for slides and social posts.", photo: "pastel gradient" },
      { name: "Desk Mockup Scene Creator", price: 24, category: "graphic-design", tags: ["design", "templates"], blurb: "Drop your work into 25 realistic workspace scenes.", photo: "workspace desk mockup" },
      { name: "Sticker Sheet Bundle", price: 10, category: "graphic-design", tags: ["design", "icons"], blurb: "200 hand-drawn stickers for journals and apps.", photo: "colorful stickers" },
    ],
  },
  {
    name: "Code Cassette",
    slug: "codecassette",
    email: "codecassette@demo.com",
    products: [
      { name: "Next.js SaaS Starter Guide", price: 49, category: "web-development", tags: ["coding", "guides"], blurb: "A step-by-step guide to shipping a SaaS on Next.js.", photo: "laptop coding" },
      { name: "TypeScript Cheatsheet Pack", price: 9, category: "programming-languages", tags: ["coding", "guides"], blurb: "Printable cheatsheets for everyday TypeScript.", photo: "programming code screen" },
      { name: "Tailwind Snippets Library", price: 15, category: "web-development", tags: ["coding", "templates"], blurb: "300 copy-paste Tailwind CSS snippets.", photo: "web design layout" },
      { name: "Git Workflow Handbook", price: 12, category: "devops", tags: ["coding", "guides"], blurb: "Branching, reviews and release flows that teams actually follow.", photo: "terminal command line" },
      { name: "REST API Design Guide", price: 19, category: "web-development", tags: ["coding", "guides"], blurb: "Naming, errors, pagination and versioning, with examples.", photo: "server data center" },
      { name: "Docker for Beginners", price: 17, category: "devops", tags: ["coding", "guides"], blurb: "From first container to a working compose setup in a weekend.", photo: "shipping containers" },
      { name: "React Patterns Cookbook", price: 29, category: "web-development", tags: ["coding", "guides"], blurb: "40 patterns for state, data fetching and forms.", photo: "developer monitor code" },
      { name: "Mobile App Launch Checklist", price: 7, category: "mobile-development", tags: ["coding", "templates"], blurb: "Everything to check before you submit to the stores.", photo: "smartphone app" },
    ],
  },
  {
    name: "Lo-Fi Lab",
    slug: "lofilab",
    email: "lofilab@demo.com",
    products: [
      { name: "Lo-Fi Beats Sample Pack", price: 25, category: "music-production", tags: ["music", "samples"], blurb: "200 dusty drums and tape-warm loops.", photo: "vinyl record turntable" },
      { name: "Synthwave Preset Bank", price: 18, category: "music-production", tags: ["music", "presets"], blurb: "64 synth presets for the neon-soaked sound.", photo: "synthesizer keyboard neon" },
      { name: "Home Studio Setup Guide", price: 5, category: "music-production", tags: ["music", "guides"], blurb: "Build a quiet, great-sounding studio on a budget.", photo: "home recording studio microphone" },
      { name: "Ambient Pad Loops", price: 16, category: "music-production", tags: ["music", "samples"], blurb: "50 evolving pads for film scores and focus playlists.", photo: "ambient sunset" },
      { name: "Mixing Masterclass Notes", price: 22, category: "music-production", tags: ["music", "guides"], blurb: "A practical guide to balance, EQ and compression.", photo: "mixing console" },
      { name: "Chord Progression Cheatsheet", price: 6, category: "music-theory", tags: ["music", "guides"], blurb: "100 progressions across genres, with a play-along key chart.", photo: "piano keys" },
      { name: "Guitar FX Preset Pack", price: 14, category: "music-production", tags: ["music", "presets"], blurb: "40 amp and pedal chains from clean to fuzz.", photo: "electric guitar pedals" },
    ],
  },
  {
    name: "Fit Forge",
    slug: "fitforge",
    email: "fitforge@demo.com",
    products: [
      { name: "30-Day Home Workout Plan", price: 15, category: "workout-plans", tags: ["fitness", "guides"], blurb: "No equipment, 25 minutes a day, with progress tracking.", photo: "home workout" },
      { name: "Weekly Meal Prep Planner", price: 9, category: "nutrition", tags: ["fitness", "templates"], blurb: "Printable planner and grocery lists for balanced meals.", photo: "meal prep" },
      { name: "Morning Yoga Flow", price: 18, category: "yoga", tags: ["fitness", "guides"], blurb: "Ten gentle sequences to start the day.", photo: "yoga morning" },
      { name: "Sleep and Recovery Guide", price: 8, category: "mental-health", tags: ["fitness", "guides"], blurb: "Habits that improve sleep and speed up recovery.", photo: "calm bedroom sleep" },
    ],
  },
  {
    name: "Lens Lab",
    slug: "lenslab",
    email: "lenslab@demo.com",
    products: [
      { name: "Lightroom Preset Pack", price: 20, category: "photography", tags: ["photography", "presets"], blurb: "30 presets for warm, film-style color.", photo: "photographer camera" },
      { name: "Street Photography Handbook", price: 17, category: "street-photography", tags: ["photography", "guides"], blurb: "Composition, timing and ethics for shooting in the city.", photo: "street photography city" },
      { name: "Portrait Lighting Guide", price: 21, category: "portrait", tags: ["photography", "guides"], blurb: "Eight lighting setups, with diagrams and settings.", photo: "portrait studio lighting" },
      { name: "Landscape Editing Workflow", price: 13, category: "landscape", tags: ["photography", "guides"], blurb: "A repeatable edit from raw file to final print.", photo: "mountain landscape" },
    ],
  },
];
