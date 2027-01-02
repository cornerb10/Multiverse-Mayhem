// Finished characters that are NOT in the game yet: Mary Jane, J. Jonah Jameson, Hank Pym, Hellcat and Toxin.
// The game never loads this file. Each part says which list in index.html it belongs in.
// They were fully built and tested in commit 69e7593, so that commit shows every line in place.
const SAVED_CHARACTERS = {
  // heroes: icon, name, role, description, power
  heroes: [
    ["🎬","Mary Jane","Tactics","Actress, model and the toughest person in Spider-Man's life",34],
    ["📰","J. Jonah Jameson","Tactics","Loudest man in New York. Wants pictures of Spider-Man",18],
    ["🔬","Hank Pym","Tech","Scientist who discovered Pym Particles and was the first Ant-Man",68],
    ["🐈‍⬛","Hellcat","Agility","Patsy Walker, who fights with claws and can sense magic",58],
    ["🩸","Toxin","Power","Carnage's child, a symbiote stronger than its whole family",83]
  ],
  // All five go in NEWCOMERS. These four also go in MCU
  MCU: ["Mary Jane", "J. Jonah Jameson", "Hank Pym", "Hellcat"],
  alliances: { "Spider-Verse": ["Mary Jane"], "Avengers": ["Hank Pym", "Hellcat"], "Symbiotes": ["Toxin"] },
  rivalries: [["Spider-Man", "J. Jonah Jameson"], ["Hank Pym", "Ultron"], ["Carnage", "Toxin"]],
  animConfig: {
    "Mary Jane": { family: "agility", color: "#ff8a5a", effect: "burst", weapon: "tactics" },
    "J. Jonah Jameson": { family: "tech", color: "#ffd76a", effect: "burst", weapon: "tech" },
    "Hank Pym": { family: "tech", color: "#ff6a5a", effect: "burst", weapon: "tech" },
    "Hellcat": { family: "agility", color: "#ffcf4a", effect: "slash", weapon: "agility" },
    "Toxin": { family: "melee", color: "#ff5a6a", effect: "smash", weapon: "power" }
  },
  // MOVE_OF: name | attack | special
  moves: `Mary Jane|swing:mace:0:#ffb13c|volley:coin:9:#ffd36b
J. Jonah Jameson|volley:file:3:#ffe9a8|sonic:file:0:#ffd76a
Hank Pym|volley:disc:3:#e04a3a|grow:palm:0:#e04a3a
Hellcat|claw:claw:3:#ffcf4a|combo:paw:6:#ffcf4a
Toxin|claw:claw:4:#d8283a|tentacle:claw:7:#d8283a`,
  // The outfit table, next to Xialing
  outfits: {
    "Mary Jane": { suit: "#23252e", accent: "#ffd23f", hair: "#d4451f" },
    "J. Jonah Jameson": { suit: "#e9dcc6", accent: "#1f2128" },
    "Hank Pym": { suit: "#eef2f7", accent: "#c9252f" },
    "Hellcat": { suit: "#ffcb2e", accent: "#2c4fae", mask: true },
    "Toxin": { suit: "#cf2233", accent: "#1d2740", mask: true, bulk: 1.3 }
  },
  HAIR_STYLE: { "Mary Jane": "bangs wavy red", "Mary Jane~mcu": "middle curls", "J. Jonah Jameson~mcu": "balding gray", "Hellcat": "swept wavy red", "Hank Pym": "parted blonde", "Hank Pym~mcu": "swept gray" },
  STANCE_LIST: { hip: "Mary Jane", regal: "Hank Pym", crossed: "J. Jonah Jameson", prowl: "Hellcat", brute: "Toxin" },
  FRAME_LIST: { petite: "Mary Jane", thin: "J. Jonah Jameson|Hank Pym", lithe: "Hellcat", muscle: "Toxin" },
  SIZES: { "Toxin": { l: [-11, 6, 9, 18, 2], t: [-14, -13, 28, 21], a: [-22, -7, 8.5, 16, 13.5], h: [0, -25, 10] } },
  SLEEK: ["Toxin", "Hellcat~mcu"],
  FACES: {
    "Mary Jane": "soft,lash,smile,lips", "Mary Jane~mcu": "flat,lash,firm,lips", "J. Jonah Jameson": "angry,narrow,frown,cheeks", "J. Jonah Jameson~mcu": "angry,narrow,frown,old",
    "Hank Pym": "flat,firm", "Hank Pym~mcu": "flat,firm,old", "Hellcat~mcu": "flat,lash,firm"
  },
  skills: "CB:Mary Jane|BC:J. Jonah Jameson|BS:Hank Pym|KVM:Hellcat|SVK:Toxin",
  HERO_SPECIALS: { gamble: { "Mary Jane": "Hit the Jackpot" }, mark: { "J. Jonah Jameson": "Front Page Menace" }, break: { "Hank Pym": "Giant-Man Returns" }, flurry: { "Hellcat": "Nine Lives Up" }, drain: { "Toxin": "Worst of the Family" } }
};
// Hand, glove and boot colors. This needs the small TINT changes to rigArms, rigLegs, legs and arms from commit 69e7593,
// plus this helper beside d.overLine:  d.overShape = (...a) => { late.push(() => shape(...a)); };
const TINTS = {
  "Mary Jane": { hand: "#f6d3b4" }, "Mary Jane~mcu": { hand: "#c9905f" }, "J. Jonah Jameson": { hand: "#f0c8a0" }, "J. Jonah Jameson~mcu": { hand: "#f0c8a0" },
  "Hank Pym": { hand: "#f3cfae" }, "Hank Pym~mcu": { hand: "#f0c8a6" }, "Toxin": { hand: "#1d2740" }, "Hellcat": { glove: "#2c4fae", boot: "#2c4fae" }, "Hellcat~mcu": { hand: "#1a1d26" },
};

// ---- Drawings ----
const ART = {};
// Mary Jane: long red hair with bangs, black and yellow jacket, white tee and jeans.
ART["Mary Jane"] = d => {
  d.longHair("#d4451f", 11); d.legs("#4a6fa8"); d.torso("#f6f7fa"); d.spider("#d1202e", -3, 0.8); d.suit("#23252e", "vest"); d.line2("#ffd23f", 2.4, "M-5.4 -13Q-3 -4 -5.4 8"); d.line("#ffd43b", 0.9, "M-4 -13L0 -9L4 -13");
  d.belt("#6b4a2e", "#ffd43b"); d.arms("#23252e"); d.shape2("#ffd23f", "M-18 -5H-10V-1.6H-18Z"); d.collar("#ffd23f"); d.head("#f6d3b4"); d.hair("#d4451f", "bangs");
  d.face("#1a1a1a"); d.overOval("#3fa65a", -3.4, -24, 0.8); d.overOval("#3fa65a", 3.4, -24, 0.8);
};
// MJ in the movies: long dark curls, black buttoned top and the black dahlia necklace.
ART["Mary Jane~mcu"] = d => {
  d.longHair("#3b241a", 11); d.legs("#3d4c6b"); d.torso("#24262f"); d.shape("#c9905f", "M-6 -14H6L4 -8.6Q0 -7 -4 -8.6Z"); d.line("#8d98a5", 0.9, "M0 -6V4"); d.line("#c3ccd6", 1.5, "M0 -5h.01M0 -1.6h.01M0 1.8h.01"); d.line("#14161d", 0.9, "M-5 -14Q0 -7 5 -14"); d.shape("#14161d", "M0 -11.6L2 -9.6L0 -7.4L-2 -9.6Z");
  d.belt("#14161d", "#8d98a5"); d.arms("#5b6b4a"); d.suit("#5b6b4a", "vest"); d.head("#c9905f"); d.hair("#3b241a", "middle"); d.face("#1a1a1a");
};
// J. Jonah Jameson: flattop with gray temples, little mustache, loosened tie, cigar.
ART["J. Jonah Jameson"] = d => {
  d.legs("#2b2d36"); d.torso("#e9dcc6"); d.line2("#a33a2a", 2.2, "M-7.4 -13Q-6 -3 -6.4 4"); d.shape("#1f2128", "M-2 -12H2L1.4 -9L3 1L0 4.4L-3 1L-1.4 -9Z"); d.line("#8f9ab0", 0.8, "M-1.8 -6L2 -3.6M-2.4 -1.4L2.4 1.4");
  d.belt("#3a2a20", "#ffd43b"); d.arms("#e9dcc6");  d.shape("#8d98a5", "M10 4H18V6.4H10Z"); d.collar("#f6ecd8");
  d.head("#f0c8a0"); d.shape("#26282f", "M-10.4 -21.6L-10.9 -31Q-10.8 -35.4 -7.6 -36.6L-4 -37.6L0 -36.9L4 -38L8 -36.4Q11 -35 10.9 -31L10.4 -21.6L8.8 -27.4Q4 -30 0 -28.6Q-4 -30 -8.8 -27.4Z"); d.shape2("#b9c1cc", "M-10.6 -28.6L-8.8 -27.4L-8.6 -24.6L-10.2 -21.4Z"); d.line("rgba(255,255,255,0.25)", 0.9, "M-6 -35Q-5 -32.6 -6.4 -30.6M-1 -35.6Q-.4 -33 -1.4 -30.8M4 -35.6Q4.6 -33 4 -31");
  d.face("#1a1a1a"); d.overLine("#26282f", 2.1, "M-3.4 -19.5Q0 -20.9 3.4 -19.5"); 
};
// Jameson on TheDailyBugle.net: bald with a gray mustache, navy suit, open collar.
ART["J. Jonah Jameson~mcu"] = d => {
  d.legs("#26324a"); d.tux("#2f4060", "#cfdcf0"); d.shape("#f0c8a0", "M-3 -14H3L0 -8Z"); d.arms("#2f4060"); d.shape2("#cfdcf0", "M-17.4 4.6H-10.6V7H-17.4Z"); d.collar("#cfdcf0");
  d.head("#f0c8a0"); d.hair("#a89a88", "balding"); d.face("#1a1a1a"); d.overLine("#8a7560", 2.8, "M-4.2 -19Q-2 -21 0 -20.4Q2 -21 4.2 -19");
};
// Hank Pym: blond scientist, goggles pushed up, lab coat over the old red and black suit.
ART["Hank Pym"] = d => {
  d.coat("#eef2f7"); d.legs("#2b2f3b"); d.torso("#c9252f"); d.shape("#1f2228", "M-6 -13H6L2.6 -7.4Q5.4 -4 2.6 0L4 9H-4L-2.6 0Q-5.4 -4 -2.6 -7.4Z"); d.shape2("#eef2f7", "M-14 -14H-6.6L-5 9H-14Z"); d.line2("#aab4c2", 1, "M-6.8 -13L-9.4 -6.4L-6 -5L-5 8");
  d.belt("#1f2228", "#c3ccd6"); d.line("#3f7fc0", 1.3, "M8.6 -6V-9.4"); d.line("#c9252f", 1.3, "M10.6 -6V-9"); d.line("#aab4c2", 1, "M7.2 -5.6H12"); d.arms("#eef2f7");
  d.head("#f3cfae"); d.hair("#f0c850", "parted"); d.line("#3a2a20", 2, "M-10 -30Q0 -32.6 10 -30"); d.oval2("#5b6672", -4.2, -31.4, 3.3); d.oval2("#9be8ff", -4.2, -31.4, 2.1); d.oval2("#ffffff", -5, -32.2, 0.7); d.face("#1a1a1a");
};
// Hank Pym in the movies: silver hair and goatee, gray suit, glasses.
ART["Hank Pym~mcu"] = d => {
  d.legs("#4a4642"); d.tux("#6b625a", "#dfe6f0", "#3a4a6b"); d.line("rgba(255,255,255,0.22)", 0.7, "M-12 -9V7M-9.4 -4V8M12 -9V7M9.4 -4V8"); d.shape("#c9252f", "M5.6 -8L9.6 -8.6L8.4 -5H6.4Z"); d.arms("#6b625a");
  d.head("#f0c8a6"); d.hair("#d5d9e0", "swept"); d.line2("#a9b0bb", 1, "M-6 -34Q-1 -37 3 -34"); d.face("#1a1a1a"); d.overLine("#c3c8d0", 1.9, "M-3.8 -19.2Q0 -21 3.8 -19.2"); d.shape("#c3c8d0", "M-2.9 -16.6H2.9L1.8 -13.2Q0 -12.4 -1.8 -13.2Z");
  d.overLine("#3a3230", 0.9, "M-6.9 -25.9H-1.5V-21.9H-6.9ZM6.9 -25.9H1.5V-21.9H6.9ZM-1.5 -24.6H1.5M-6.9 -24.8H-9.6M6.9 -24.8H9.6");
};
// Hellcat: yellow suit, blue cat mask, gloves and boots, long red hair and a blue sash.
ART["Hellcat"] = d => {
  d.longHair("#e0522a", 12); d.shape("#2c4fae", "M-4 5Q-16 8 -20 20L-15 18L-14 24Q-8 14 2 8Z"); d.legs("#ffcb2e"); d.torso("#ffcb2e"); d.line2("rgba(160,100,0,0.45)", 1, "M-8 -12Q-4.6 -3 -7 4");
  d.shape("#2c4fae", "M-8 -14H8L0 -8.4Z"); d.belt("#2c4fae", "#dfe8ff"); d.arms("#ffcb2e"); d.shape2("#2c4fae", "M-18 1H-10V8H-18Z");
  d.head("#f6d3b4"); d.hair("#e0522a", "swept"); d.helmet("#2c4fae", "cowl"); d.horns("#2c4fae", "ears"); d.lenses("#ffffff", 3.2, 1.9, 0.4); d.mouth("#1a1a1a");
};
// Trish Walker's first vigilante outfit: navy beanie and jacket, mustard shirt, leopard scarf over the face.
ART["Hellcat~mcu"] = d => {
  d.longHair("#d9b264", 6); d.legs("#1f2536"); d.torso("#c99a24"); d.suit("#2a355c", "vest"); d.line2("#c9a24a", 0.9, "M-4.4 -13Q-1.8 -4 -4.4 9"); d.belt("#1a1f30"); d.arms("#2a355c"); d.shape2("#14161d", "M-18 4H-10V8H-18Z");
  d.head("#f3cfae"); d.face("#1a1a1a"); d.overLine("#14161d", 0.01, "M0 0"); d.shape("#2a355c", "M-10.8 -26Q-12 -38.6 0 -38.8Q12 -38.6 10.8 -26Q0 -29.4 -10.8 -26Z"); d.line("#4c5f99", 1, "M-10 -29Q0 -32 10 -29"); 
  d.overShape("#1d2c5c", "M-10.2 -21.8Q0 -19.6 10.2 -21.8L10.6 -13Q6 -8.6 0 -8.4Q-6 -8.6 -10.6 -13Z"); d.overLine("#5d83d6", 1.5, "M-7 -18.6h.01M-3.4 -16.8h.01M.4 -18h.01M4 -16.4h.01M7.4 -18.4h.01M-5.6 -14h.01M-1.4 -13h.01M2.4 -13.8h.01M6.4 -13.4h.01");
};
// Toxin: red symbiote over a blue-black lower body, black claws and whipping red tendrils.
ART["Toxin"] = d => {
  [[-9, -12, -20, -30, 0], [9, -12, 20, -30, 1.4], [-5, -30, -13, -41, 2.8], [5, -30, 12, -42, 4], [-12, -8, -27, -19, 5.2], [12, -8, 27, -19, 0.8]].forEach(([a, b, e, f, q]) => { const w = d.wob(2.6, q) * 3, r = 1 + d.hit * 0.07, p = `M${a} ${b}Q${(a + e) / 2 - w} ${f + 4} ${e * r + w} ${f * r}`; d.line("#4a0a12", 4, p); d.line("#d8283a", 2.4, p); });
  d.legs("#1d2740"); d.torso("#cf2233"); d.shape("#1d2740", "M-13 9V2L-9.6 4.4L-7 -1.4L-4 3.4L0 -3L4 3.4L7 -1.4L9.6 4.4L13 2V9Z"); d.line("#6a0d18", 1.3, "M-9 -12Q-3 -9 -7 -5Q-5 -2 -9 0M8 -12Q3 -9 7 -5Q5 -2 9 0M0 -13V-5");
  d.arms("#cf2233"); d.shape2("#1d2740", "M-18 9V1L-16 -2.6L-14.2 1.4L-12 -3L-10 1V9Z");
  d.head("#cf2233"); d.line("#6a0d18", 1.1, "M0 -34V-29M-5 -32.6Q-3 -30 -5.4 -28M5 -32.6Q3 -30 5.4 -28");
  d.shape("#2a0509", "M-8 -21Q0 -17.6 8 -21Q7.6 -12.8 0 -12.4Q-7.6 -12.8 -8 -21Z"); d.shape("#ffffff", "M-7.4 -20.4L-6 -16.6L-4.6 -19.4L-3 -15.6L-1.4 -18.6L0 -15.2L1.4 -18.6L3 -15.6L4.6 -19.4L6 -16.6L7.4 -20.4Q0 -17 -7.4 -20.4Z"); d.line("#7fd04a", 2.3, "M0 -14.6Q-3 -11 -.6 -8Q1 -5.4 -2 -4");
  d.lenses("#16203a", 4.4, 2.8, 0.55); d.lenses("#ffffff", 3.5, 2, 0.55);
};
