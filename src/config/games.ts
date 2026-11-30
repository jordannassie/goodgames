export type GameStatus = "available" | "coming_soon";

export type GameDefinition = {
  slug: string;
  title: string;
  category: string;
  status: GameStatus;
  version: string;
  tagline: string;
  description: string;
  overview: string[];
  devices: string[];
  developmentStatus: string;
  cover: string;
  still: string;
  accent: string;
  accentInk: string;
  instructions: string[];
  controls: string[];
};

export const games: GameDefinition[] = [
  {
    slug: "rocket",
    title: "LIFTOFF",
    category: "Flight",
    status: "available",
    version: "0.3.0",
    tagline: "A cinematic ascent. Launch, watch the multiplier climb, and choose when to return.",
    description:
      "LIFTOFF follows an original single-seat craft as it climbs away from Earth. The demonstration lets an evaluator launch with virtual credits, watch the ascent, and return early or ride until the flight ends.",
    overview: [
      "A launch commits a virtual stake. The ascent multiplier starts at 1.00× and climbs until the flight reaches its apex.",
      "Returning before the apex locks the displayed multiplier and returns virtual credits to the session balance. Reaching the apex ends the flight.",
      "The flight length is chosen on this device when the launch begins and is revealed when the flight ends. It is a local simulation, not a certified draw.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable 3D demonstration",
    cover: "/assets/covers/rocket-cover.jpg",
    still: "/assets/screenshots/rocket-still.jpg",
    accent: "#4cc9ff",
    accentInk: "#06231b",
    instructions: [
      "Choose a virtual stake and launch.",
      "Press Return to lock the current multiplier.",
      "If the flight reaches its apex first, the stake is not returned.",
    ],
    controls: ["Launch button", "Return button", "Stake presets"],
  },
  {
    slug: "mines",
    title: "GEM HUNTER",
    category: "Survey",
    status: "available",
    version: "0.1.0",
    tagline: "A survey drone, a crystal field, and a map that answers back.",
    description:
      "Mines sends a round survey drone across an emerald cavern. Tiles hide crystals or fractures. Each crystal raises the virtual return. A fracture ends the survey.",
    overview: [
      "Pick how many fractures sit in the 5×5 field, then commit a virtual stake.",
      "Open tiles one at a time. Crystals increase the current return. You may bank that return or keep surveying.",
      "The layout is shuffled on this device at the start of the survey and is not a certified random source.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/mines-cover.jpg",
    still: "/assets/screenshots/mines-still.jpg",
    accent: "#3ddc84",
    accentInk: "#062114",
    instructions: [
      "Choose a fracture count and a virtual stake.",
      "Open tiles to find crystals.",
      "Bank the return before you open a fracture.",
    ],
    controls: ["Tile grid", "Fracture selector", "Bank button"],
  },
  {
    slug: "nitro",
    title: "NITRO",
    category: "Race",
    status: "available",
    version: "0.1.0",
    tagline: "A hover-racer, a moving gate, and one clean boost.",
    description:
      "Nitro is a timing demonstration built around an original night-race hovercraft. A marker sweeps the lane. Locking the boost inside the gate sets the virtual multiplier.",
    overview: [
      "Commit a virtual stake, then watch the marker travel across the boost gate.",
      "Lock when the marker is closest to the center. A miss outside the gate returns nothing.",
      "The result is skill timing on this device. It does not connect to a remote game server.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/nitro-cover.jpg",
    still: "/assets/screenshots/nitro-still.jpg",
    accent: "#ff7a2f",
    accentInk: "#2a1206",
    instructions: [
      "Start the run with a virtual stake.",
      "Press Lock boost as the marker crosses the center gate.",
      "A late or early lock outside the gate ends the run.",
    ],
    controls: ["Lock boost button", "Space key", "Stake presets"],
  },
  {
    slug: "dice",
    title: "DICE",
    category: "Table",
    status: "available",
    version: "0.1.0",
    tagline: "Gemstone dice, a chosen line, and a single roll.",
    description:
      "Dice sets two jewel cubes on a dark marble table. Choose a line and whether the roll should land over or under it. The demonstration resolves one roll and settles virtual credits.",
    overview: [
      "A higher chance of success pays a smaller multiplier. A narrower line pays more.",
      "The roll is produced locally for evaluation and shown after a short reveal.",
      "Nothing in this demonstration is a wager, a deposit, or a cash prize.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/dice-cover.jpg",
    still: "/assets/screenshots/dice-still.jpg",
    accent: "#79a8ff",
    accentInk: "#071225",
    instructions: [
      "Set the line between 5 and 95.",
      "Choose over or under, then roll.",
      "A successful roll returns virtual credits at the shown multiplier.",
    ],
    controls: ["Line slider", "Over and under", "Roll button"],
  },
  {
    slug: "treasure",
    title: "TREASURE ISLAND",
    category: "Expedition",
    status: "available",
    version: "0.1.0",
    tagline: "Three relics in a drowned treasury. One of them answers.",
    description:
      "Treasure opens a submerged hall where a brass koi keeps watch. Three relics sit on the dais. One selection settles the virtual return.",
    overview: [
      "Each expedition shuffles three returns: a modest loss of stake value, a small gain, and a larger gain.",
      "The shuffle happens on this device when the expedition starts.",
      "The unchosen relics are revealed after the pick so the demonstration stays readable.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/treasure-cover.jpg",
    still: "/assets/screenshots/treasure-still.jpg",
    accent: "#e6b15a",
    accentInk: "#241806",
    instructions: [
      "Commit a virtual stake to open the hall.",
      "Choose one of the three relics.",
      "The return is added to the virtual balance.",
    ],
    controls: ["Three relic buttons", "Stake presets"],
  },
  {
    slug: "wheel",
    title: "FORTUNE WHEEL",
    category: "Wheel",
    status: "available",
    version: "0.1.0",
    tagline: "A stained-glass wheel, eight equal arcs, one stop.",
    description:
      "Wheel is an original celestial wheel of brass and colored glass. Eight arcs carry virtual multipliers. A spin chooses one arc with equal likelihood.",
    overview: [
      "Every arc has the same chance to stop under the pointer. The multipliers are printed on the live wheel.",
      "One arc returns nothing. The others return virtual credits at the printed multiplier.",
      "The spin is animated for evaluation. It is not connected to a certified random source.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/wheel-cover.jpg",
    still: "/assets/screenshots/wheel-still.jpg",
    accent: "#c084fc",
    accentInk: "#1a0b28",
    instructions: [
      "Choose a virtual stake and spin.",
      "Wait for the wheel to stop under the pointer.",
      "The landed arc sets the virtual return.",
    ],
    controls: ["Spin button", "Stake presets"],
  },
  {
    slug: "plinko",
    title: "PLINKO",
    category: "Drop",
    status: "available",
    version: "0.1.0",
    tagline: "A mint sphere, a field of glass pins, a row of bins.",
    description:
      "Plinko drops a luminous sphere through a violet pin field rendered with PixiJS. Each pin sends the sphere left or right until it settles in a bin.",
    overview: [
      "The path is a sequence of left and right turns, chosen on this device when the drop begins.",
      "Outer bins return more virtual credits. The center bins return less.",
      "The board is a 2D demonstration meant to be replaced with final pin art without changing the drop logic.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/plinko-cover.jpg",
    still: "/assets/screenshots/plinko-still.jpg",
    accent: "#34d399",
    accentInk: "#062117",
    instructions: [
      "Choose a virtual stake and drop the sphere.",
      "Watch it travel through the pins.",
      "The bin it lands in sets the return.",
    ],
    controls: ["Drop button", "Stake presets"],
  },
  {
    slug: "tower",
    title: "SKY TOWER",
    category: "Ascent",
    status: "available",
    version: "0.1.0",
    tagline: "A black-glass spire, three doors, and a storm that climbs with you.",
    description:
      "Tower asks a climber in a plain white suit to move upward through a lightning-struck spire. Each floor has three doors. One of them fails.",
    overview: [
      "Clearing a floor raises the virtual multiplier. You may bank the climb or continue.",
      "The failing door is chosen on this device as each floor opens.",
      "Eight floors complete the demonstration ascent.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/tower-cover.jpg",
    still: "/assets/screenshots/tower-still.jpg",
    accent: "#f5c16c",
    accentInk: "#241806",
    instructions: [
      "Begin the climb with a virtual stake.",
      "Pick a door on the current floor.",
      "Bank the climb, or continue toward the next floor.",
    ],
    controls: ["Three door buttons", "Bank button", "Arrow keys 1–3"],
  },
  {
    slug: "jungle-run",
    title: "JUNGLE RUN",
    category: "Runner",
    status: "available",
    version: "0.1.0",
    tagline: "Kiri sprints the canyon. The path does not wait.",
    description:
      "Jungle Run follows Kiri, an original runner with indigo markings and a teal scarf, across a moss bridge and into a waterfall canyon. Switch lanes, avoid the falls of stone, and bank the distance.",
    overview: [
      "A virtual stake starts the run. Distance raises the multiplier until Kiri hits an obstacle or you bank the run.",
      "The course is generated as the run proceeds. It is an arcade demonstration, not a certified competition.",
      "Kiri’s final character model is designed to drop into the same lane logic from a later GLB or sprite sheet.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/jungle-run-cover.jpg",
    still: "/assets/screenshots/jungle-still.jpg",
    accent: "#4ade80",
    accentInk: "#062114",
    instructions: [
      "Start the run with a virtual stake.",
      "Move left or right to change lanes.",
      "Bank the distance, or end the run on an obstacle.",
    ],
    controls: ["Arrow keys", "Lane buttons", "Bank button"],
  },
  {
    slug: "gold-rush",
    title: "GOLD RUSH",
    category: "Expedition",
    status: "available",
    version: "0.1.0",
    tagline: "Pell digs a sunset claim. Gold stays. A cave-in ends the shift.",
    description:
      "Gold Rush follows Pell, a brass prospector automaton, along a river of light in a red canyon. Dig the claim, keep the gold you uncover, and stop before a cave-in.",
    overview: [
      "The 4×4 claim hides gold, stone, and two cave-ins, shuffled when the shift starts.",
      "Each gold cell adds to the virtual return. A cave-in ends the shift and still pays the gold already found.",
      "You may end the shift early and take the gold collected so far.",
    ],
    devices: ["Desktop browsers", "Tablet browsers", "Mobile browsers"],
    developmentStatus: "Playable demonstration",
    cover: "/assets/covers/gold-rush-cover.jpg",
    still: "/assets/screenshots/gold-still.jpg",
    accent: "#f0b429",
    accentInk: "#241806",
    instructions: [
      "Open a shift with a virtual stake.",
      "Dig cells to uncover gold.",
      "End the shift to keep the gold, or stop on a cave-in.",
    ],
    controls: ["Dig grid", "End shift button"],
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}
