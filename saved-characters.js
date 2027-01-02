// Finished characters waiting to go in the game. The game never loads this file.
// To add some:  node tools/add-saved.js index.html "Blob" "The Spot"
// That writes them into index.html. Then run the tests, and delete them from this file.
const d = 0, RIG = {}; // stand-ins. The drawings run inside the game, which has the real ones
module.exports = {
  "Blob": { drop: 1, hero: ["🧱", "Blob", "Power", "Mutant nobody can move once he plants his feet", 74], villain: true,
    teams: ["Brotherhood of Mutants"], rivals: [["Blob", "Colossus"]], skill: "S", special: ["guard", "Nothing Moves the Blob"],
    anim: { family: "melee", color: "#9fd0d8", effect: "smash", weapon: "power" }, move: "punch:palm:0:#f0c8a0|quake:boot:0:#9fb0b6",
    outfit: '{suit:"#b4c4c9", accent:"#4f7f86", bulk:1.55}', stance: "brute", sleek: ["comic"], size: '{"l":[-15,9,12.5,15,2.5],"t":[-19,-15,38,27],"a":[-27,-9,10,17,17],"h":[0,-22.6,9.4]}',
    faces: { comic: "angry thick,narrow,frown" },
    art: {
      // Blob: an immovable mountain of a mutant in a gray bodysuit.
      comic: d => {
        d.legs("#9fb0b6"); d.torso("#b4c4c9"); d.shape2("#4f7f86", "M-14 -4Q-9 1 -10.4 9H-14Z"); d.line("#7d9096", 1.1, "M-10 -6Q-5 -2.6 0 -5Q5 -2.6 10 -6M-8 6.6Q0 10 8 6.6"); d.line("rgba(255,255,255,0.45)", 1.4, "M-5 -1Q-7 3 -5 5.6"); d.shape("#5b6e76", "M-9 -13.4Q0 -9 9 -13.4L8 -10Q0 -6 -8 -10Z"); d.oval2("#c9252f", -7.4, -11.8, 1.2);
        d.arms("#b4c4c9"); d.shape2("#5b6e76", "M-18 1.6H-10V6H-18Z"); d.head("#f0c8a0"); d.shape("#e3b58a", "M-8.6 -18Q0 -14.4 8.6 -18Q7.4 -12.6 0 -12.4Q-7.4 -12.6 -8.6 -18Z"); d.line("#b98a64", 1, "M-7 -16.4Q0 -13 7 -16.4");
        d.shape("#7a4a26", "M-9.8 -26Q-10 -34 -3 -34.6L-5 -38L0 -36.4L2.4 -40L3.4 -36L8 -37L6.8 -33.6Q10 -31 9.8 -26Q7 -31.6 0 -31Q-7 -31.6 -9.8 -26Z"); d.face("#1a1a1a");
      }
    }
  },
  "Mister Negative": { drop: 1, hero: ["☯️", "Mister Negative", "Mystic", "Kind shelter owner Martin Li and the crime boss who shares his body", 76], villain: true,
    teams: ["Crime bosses"], rivals: [["Mister Negative", "Cloak"]], skill: "SME", special: ["weaken", "Inner Demons"],
    anim: { family: "magic", color: "#8fe4ff", effect: "rune", weapon: "mystic" }, move: "slash:sword:1:#8fe4ff|swarm:mask:12:#eaf6ff",
    outfit: '{suit:"#f4f7fb", accent:"#15171f", mask:true, gear:["katana"]}', hair: { comic: "swept" }, frame: "thin",
    art: {
      // Mister Negative: a photo negative of a man. Black skin, white hair, white suit, black shirt.
      comic: d => {
        d.legs("#e9eef6"); d.tux("#f4f7fb", "#15171f", "#eef4fb"); d.arms("#f4f7fb"); d.line2("#8fe4ff", 1, "M-17 -4L-14 -1.6L-16 1L-12.6 3.4"); d.head("#1b1e28"); d.hair("#f4f7fb", "swept"); d.line("#8fe4ff", 1, "M7.6 -24L12 -26.4L13.6 -23.4L17 -26");
        d.shape("#f4f7fb", "M-4.8 -18.4Q0 -16.4 5.2 -19.2Q4 -14.4 .2 -14.4Q-3.6 -14.6 -4.8 -18.4Z"); d.line("#1b1e28", 0.8, "M-2.6 -17.6V-15.4M-.2 -17.2V-14.6M2.4 -17.6V-15.2M-4.4 -17Q0 -15.4 4.4 -17"); d.lenses("#8fe4ff", 2.9, 1.5, 0.4); d.lenses("#ffffff", 1.7, 0.8, 0.4);
      }
    }
  },
  "The Spot": { drop: 1, hero: ["🕳️", "The Spot", "Tech", "Scientist covered in portals. Don't call him a villain of the week", 64], villain: true,
    teams: ["Sinister crew"], rivals: [["Miles Morales", "The Spot"]], skill: "BVK", special: ["pierce", "Hole in One"],
    anim: { family: "tech", color: "#c9d2ea", effect: "burst", weapon: "tech" }, move: "portal:fist:1:#f1f3f8|hole:fist:0:#c9d2ea",
    outfit: '{suit:"#f6f8fc", accent:"#14151c", mask:true}', stance: "cast", frame: "thin", sleek: ["comic"],
    art: {
      // The Spot: chalk white all over, covered in holes to somewhere else.
      comic: d => {
        const K = "#14151c", rim = "#9aa3b8", hole = (a, b, r, q = r) => { d.oval(rim, a, b, r + 0.5, q + 0.5); d.oval(K, a, b, r, q); }; 
        if (!RIG.still) [[-23, -30, 3.4, 0], [24, -24, 2.8, 2], [-27, 4, 2.4, 4], [26, 8, 3.2, 1]].forEach(([a, b, r, q]) => { const v = d.wob(1.8, q) * 2; d.oval(rim, a, b + v, r + 0.6 + d.hit * 2, r * 0.8 + 0.6 + d.hit * 2); d.oval(K, a, b + v, r + d.hit * 2, r * 0.8 + d.hit * 2); });
        d.legs("#f1f3f8"); d.oval(K, -5.4, 11, 2, 2.4); d.oval(K, 6, 16, 1.9, 2.1); d.torso("#f6f8fc"); hole(-6, -7, 3.3, 3); hole(5.6, -3, 2.5, 2.9); hole(-3, 4, 2.9, 2.5); hole(8, 5.4, 2); hole(2.4, -10.6, 1.7); d.arms("#f6f8fc"); d.shape("#14151c", "M-16 -4Q-12 -5 -12 -1Q-13 2 -16 1Q-17 -2 -16 -4Z"); d.shape("#14151c", "M12 2Q16 1 16 5Q14 7 12 6Q11 4 12 2Z");
        d.head("#f6f8fc"); d.oval(rim, 0, -23.4, 7, 8); d.oval(K, 0, -23.4, 6.4, 7.4); d.line("rgba(140,150,190,0.55)", 1, "M-3.6 -27.4Q0 -30.4 3.6 -27.4M-2.4 -20Q0 -18.4 2.4 -20"); d.oval("#14151c", -8.4, -30, 1.3);
      }
    }
  },
  "Mary Jane": { drop: 1, hero: ["🎬", "Mary Jane", "Tactics", "Actress, model and the toughest person in Spider-Man's life", 34], mcu: true,
    teams: ["Spider-Verse"], rivals: [], skill: "CB", special: ["gamble", "Hit the Jackpot"],
    anim: { family: "agility", color: "#ff8a5a", effect: "burst", weapon: "tactics" }, move: "swing:mace:0:#ffb13c|volley:coin:9:#ffd36b",
    outfit: '{suit:"#23252e", accent:"#ffd23f", hair:"#d4451f"}', hair: { comic: "bangs wavy red", mcu: "middle curls" }, stance: "hip", frame: "petite",
    faces: { comic: "soft,lash,smile,lips", mcu: "flat,lash,firm,lips" }, tints: { comic: { hand: "#f6d3b4" }, mcu: { hand: "#c9905f" } },
    art: {
      // Mary Jane: long red hair with bangs, black and yellow jacket, white tee and jeans.
      comic: d => {
        d.longHair("#d4451f", 11); d.legs("#4a6fa8"); d.torso("#f6f7fa"); d.spider("#d1202e", -3, 0.8); d.suit("#23252e", "vest"); d.line2("#ffd23f", 2.4, "M-5.4 -13Q-3 -4 -5.4 8"); d.line("#ffd43b", 0.9, "M-4 -13L0 -9L4 -13");
        d.belt("#6b4a2e", "#ffd43b"); d.arms("#23252e"); d.shape2("#ffd23f", "M-18 -5H-10V-1.6H-18Z"); d.collar("#ffd23f"); d.head("#f6d3b4"); d.hair("#d4451f", "bangs");
        d.face("#1a1a1a"); d.overOval("#3fa65a", -3.4, -24, 0.8); d.overOval("#3fa65a", 3.4, -24, 0.8);
      },
      // MJ in the movies: long dark curls, black buttoned top and the black dahlia necklace.
      mcu: d => {
        d.longHair("#3b241a", 11); d.legs("#3d4c6b"); d.torso("#24262f"); d.shape("#c9905f", "M-6 -14H6L4 -8.6Q0 -7 -4 -8.6Z"); d.line("#8d98a5", 0.9, "M0 -6V4"); d.line("#c3ccd6", 1.5, "M0 -5h.01M0 -1.6h.01M0 1.8h.01"); d.line("#14161d", 0.9, "M-5 -14Q0 -7 5 -14"); d.shape("#14161d", "M0 -11.6L2 -9.6L0 -7.4L-2 -9.6Z");
        d.belt("#14161d", "#8d98a5"); d.arms("#5b6b4a"); d.suit("#5b6b4a", "vest"); d.head("#c9905f"); d.hair("#3b241a", "middle"); d.face("#1a1a1a");
      }
    }
  },
  "J. Jonah Jameson": { drop: 1, hero: ["📰", "J. Jonah Jameson", "Tactics", "Loudest man in New York. Wants pictures of Spider-Man", 18], mcu: true,
    teams: [], rivals: [["Spider-Man", "J. Jonah Jameson"]], skill: "BC", special: ["mark", "Front Page Menace"],
    anim: { family: "tech", color: "#ffd76a", effect: "burst", weapon: "tech" }, move: "volley:file:3:#ffe9a8|sonic:file:0:#ffd76a",
    outfit: '{suit:"#e9dcc6", accent:"#1f2128"}', hair: { mcu: "balding gray" }, stance: "crossed", frame: "thin",
    faces: { comic: "angry,narrow,frown,cheeks", mcu: "angry,narrow,frown,old" }, tints: { comic: { hand: "#f0c8a0" }, mcu: { hand: "#f0c8a0" } },
    art: {
      // J. Jonah Jameson: flattop with gray temples, little mustache, loosened tie, cigar.
      comic: d => {
        d.legs("#2b2d36"); d.torso("#e9dcc6"); d.line2("#a33a2a", 2.2, "M-7.4 -13Q-6 -3 -6.4 4"); d.shape("#1f2128", "M-2 -12H2L1.4 -9L3 1L0 4.4L-3 1L-1.4 -9Z"); d.line("#8f9ab0", 0.8, "M-1.8 -6L2 -3.6M-2.4 -1.4L2.4 1.4");
        d.belt("#3a2a20", "#ffd43b"); d.arms("#e9dcc6");  d.shape("#8d98a5", "M10 4H18V6.4H10Z"); d.collar("#f6ecd8");
        d.head("#f0c8a0"); d.shape("#26282f", "M-10.4 -21.6L-10.9 -31Q-10.8 -35.4 -7.6 -36.6L-4 -37.6L0 -36.9L4 -38L8 -36.4Q11 -35 10.9 -31L10.4 -21.6L8.8 -27.4Q4 -30 0 -28.6Q-4 -30 -8.8 -27.4Z"); d.shape2("#b9c1cc", "M-10.6 -28.6L-8.8 -27.4L-8.6 -24.6L-10.2 -21.4Z"); d.line("rgba(255,255,255,0.25)", 0.9, "M-6 -35Q-5 -32.6 -6.4 -30.6M-1 -35.6Q-.4 -33 -1.4 -30.8M4 -35.6Q4.6 -33 4 -31");
        d.face("#1a1a1a"); d.overLine("#26282f", 2.1, "M-3.4 -19.5Q0 -20.9 3.4 -19.5"); 
      },
      // Jameson on TheDailyBugle.net: bald with a gray mustache, navy suit, open collar.
      mcu: d => {
        d.legs("#26324a"); d.tux("#2f4060", "#cfdcf0"); d.shape("#f0c8a0", "M-3 -14H3L0 -8Z"); d.arms("#2f4060"); d.shape2("#cfdcf0", "M-17.4 4.6H-10.6V7H-17.4Z"); d.collar("#cfdcf0");
        d.head("#f0c8a0"); d.hair("#a89a88", "balding"); d.face("#1a1a1a"); d.overLine("#8a7560", 2.8, "M-4.2 -19Q-2 -21 0 -20.4Q2 -21 4.2 -19");
      }
    }
  },
  "Madelyne Pryor": { drop: 2, hero: ["👑", "Madelyne Pryor", "Mystic", "Jean Grey's clone, who became the Goblin Queen of Limbo", 87], villain: true,
    teams: ["X-Men's enemies"], rivals: [["Jean Grey", "Madelyne Pryor"]], skill: "BME", special: ["burn", "Inferno"],
    anim: { family: "fire", color: "#ff4f6a", effect: "fire", weapon: "mystic" }, move: "pillar:fire:0:#ff4f6a|swarm:bat:14:#c4203a",
    outfit: '{suit:"#211d29", accent:"#f0b93a", cape:true, hair:"#d1242f"}', hair: { comic: "volume huge" }, stance: "conduct", frame: "lithe",
    faces: { comic: "angry,lash,smirk,lips" }, tints: { comic: { hand: "#f6d3b4" } },
    art: {
      // Madelyne Pryor: the Goblin Queen. Wild red hair, gold crown, black and gold gown, crimson cape.
      comic: d => {
        d.cape("#a3152f"); d.longHair("#d1242f", 11); d.legs("#17151c"); d.shape("#211d29", "M-9 3L-13 26Q-5 24 0 9Q5 24 13 26L9 3Z"); d.line2("#a3152f", 1.3, "M-1.4 9Q-6 22 -12 25"); d.torso("#211d29"); d.line2("#f0b93a", 1.3, "M-8 -13Q-5.6 -6 0 -6.6"); d.line("#5a4a6c", 0.9, "M0 -6V3M-5 -3L-4 3M5 -3L4 3"); d.belt("#f0b93a", "#d1242f");
        d.arms("#211d29"); d.shape2("#f0b93a", "M-9 -14L-20 -21L-18 -13L-21 -10L-14 -8L-9 -9Z"); d.line2("#f0b93a", 1.4, "M-18 1H-10"); d.head("#f6d3b4"); d.hair("#d1242f", "volume"); d.shape("#f0b93a", "M-9.6 -28.4L-11 -37L-6 -33.4L-4.6 -40L0 -34.4L4.6 -40L6 -33.4L11 -37L9.6 -28.4Q0 -32 -9.6 -28.4Z"); d.line("#8a5a10", 0.8, "M-9 -29.6Q0 -33.2 9 -29.6"); d.oval("#d1242f", 0, -33, 1.4);
        d.face("#1a1a1a"); d.overOval("#4fd06a", -3.4, -24, 0.9); d.overOval("#4fd06a", 3.4, -24, 0.9);
      }
    }
  },
  "Hank Pym": { drop: 2, hero: ["🔬", "Hank Pym", "Tech", "Scientist who discovered Pym Particles and was the first Ant-Man", 68], mcu: true,
    teams: ["Avengers"], rivals: [["Hank Pym", "Ultron"]], skill: "BS", special: ["break", "Giant-Man Returns"],
    anim: { family: "tech", color: "#ff6a5a", effect: "burst", weapon: "tech" }, move: "volley:disc:3:#e04a3a|grow:palm:0:#e04a3a",
    outfit: '{suit:"#eef2f7", accent:"#c9252f"}', hair: { comic: "parted blonde", mcu: "swept gray" }, stance: "regal", frame: "thin",
    faces: { comic: "flat,firm", mcu: "flat,firm,old" }, tints: { comic: { hand: "#f3cfae" }, mcu: { hand: "#f0c8a6" } },
    art: {
      // Hank Pym: blond scientist, goggles pushed up, lab coat over the old red and black suit.
      comic: d => {
        d.coat("#eef2f7"); d.legs("#2b2f3b"); d.torso("#c9252f"); d.shape("#1f2228", "M-6 -13H6L2.6 -7.4Q5.4 -4 2.6 0L4 9H-4L-2.6 0Q-5.4 -4 -2.6 -7.4Z"); d.shape2("#eef2f7", "M-14 -14H-6.6L-5 9H-14Z"); d.line2("#aab4c2", 1, "M-6.8 -13L-9.4 -6.4L-6 -5L-5 8");
        d.belt("#1f2228", "#c3ccd6"); d.line("#3f7fc0", 1.3, "M8.6 -6V-9.4"); d.line("#c9252f", 1.3, "M10.6 -6V-9"); d.line("#aab4c2", 1, "M7.2 -5.6H12"); d.arms("#eef2f7");
        d.head("#f3cfae"); d.hair("#f0c850", "parted"); d.line("#3a2a20", 2, "M-10 -30Q0 -32.6 10 -30"); d.oval2("#5b6672", -4.2, -31.4, 3.3); d.oval2("#9be8ff", -4.2, -31.4, 2.1); d.oval2("#ffffff", -5, -32.2, 0.7); d.face("#1a1a1a");
      },
      // Hank Pym in the movies: silver hair and goatee, gray suit, glasses.
      mcu: d => {
        d.legs("#4a4642"); d.tux("#6b625a", "#dfe6f0", "#3a4a6b"); d.line("rgba(255,255,255,0.22)", 0.7, "M-12 -9V7M-9.4 -4V8M12 -9V7M9.4 -4V8"); d.shape("#c9252f", "M5.6 -8L9.6 -8.6L8.4 -5H6.4Z"); d.arms("#6b625a");
        d.head("#f0c8a6"); d.hair("#d5d9e0", "swept"); d.line2("#a9b0bb", 1, "M-6 -34Q-1 -37 3 -34"); d.face("#1a1a1a"); d.overLine("#c3c8d0", 1.9, "M-3.8 -19.2Q0 -21 3.8 -19.2"); d.shape("#c3c8d0", "M-2.9 -16.6H2.9L1.8 -13.2Q0 -12.4 -1.8 -13.2Z");
        d.overLine("#3a3230", 0.9, "M-6.9 -25.9H-1.5V-21.9H-6.9ZM6.9 -25.9H1.5V-21.9H6.9ZM-1.5 -24.6H1.5M-6.9 -24.8H-9.6M6.9 -24.8H9.6");
      }
    }
  },
  "Hellcat": { drop: 2, hero: ["🐈‍⬛", "Hellcat", "Agility", "Patsy Walker, who fights with claws and can sense magic", 58], mcu: true,
    teams: ["Avengers"], rivals: [], skill: "KVM", special: ["flurry", "Nine Lives Up"],
    anim: { family: "agility", color: "#ffcf4a", effect: "slash", weapon: "agility" }, move: "claw:claw:3:#ffcf4a|combo:paw:6:#ffcf4a",
    outfit: '{suit:"#ffcb2e", accent:"#2c4fae", mask:true}', hair: { comic: "swept wavy red" }, stance: "prowl", frame: "lithe", sleek: ["mcu"],
    faces: { mcu: "flat,lash,firm" }, tints: { comic: { glove: "#2c4fae", boot: "#2c4fae" }, mcu: { hand: "#1a1d26" } },
    art: {
      // Hellcat: yellow suit, blue cat mask, gloves and boots, long red hair and a blue sash.
      comic: d => {
        d.longHair("#e0522a", 12); d.shape("#2c4fae", "M-4 5Q-16 8 -20 20L-15 18L-14 24Q-8 14 2 8Z"); d.legs("#ffcb2e"); d.torso("#ffcb2e"); d.line2("rgba(160,100,0,0.45)", 1, "M-8 -12Q-4.6 -3 -7 4");
        d.shape("#2c4fae", "M-8 -14H8L0 -8.4Z"); d.belt("#2c4fae", "#dfe8ff"); d.arms("#ffcb2e"); d.shape2("#2c4fae", "M-18 1H-10V8H-18Z");
        d.head("#f6d3b4"); d.hair("#e0522a", "swept"); d.helmet("#2c4fae", "cowl"); d.horns("#2c4fae", "ears"); d.lenses("#ffffff", 3.2, 1.9, 0.4); d.mouth("#1a1a1a");
      },
      // Trish Walker's first vigilante outfit: navy beanie and jacket, mustard shirt, leopard scarf over the face.
      mcu: d => {
        d.longHair("#d9b264", 6); d.legs("#1f2536"); d.torso("#c99a24"); d.suit("#2a355c", "vest"); d.line2("#c9a24a", 0.9, "M-4.4 -13Q-1.8 -4 -4.4 9"); d.belt("#1a1f30"); d.arms("#2a355c"); d.shape2("#14161d", "M-18 4H-10V8H-18Z");
        d.head("#f3cfae"); d.face("#1a1a1a"); d.overLine("#14161d", 0.01, "M0 0"); d.shape("#2a355c", "M-10.8 -26Q-12 -38.6 0 -38.8Q12 -38.6 10.8 -26Q0 -29.4 -10.8 -26Z"); d.line("#4c5f99", 1, "M-10 -29Q0 -32 10 -29"); 
        d.overShape("#1d2c5c", "M-10.2 -21.8Q0 -19.6 10.2 -21.8L10.6 -13Q6 -8.6 0 -8.4Q-6 -8.6 -10.6 -13Z"); d.overLine("#5d83d6", 1.5, "M-7 -18.6h.01M-3.4 -16.8h.01M.4 -18h.01M4 -16.4h.01M7.4 -18.4h.01M-5.6 -14h.01M-1.4 -13h.01M2.4 -13.8h.01M6.4 -13.4h.01");
      }
    }
  },
  "Toxin": { drop: 2, hero: ["🩸", "Toxin", "Power", "Carnage's child, a symbiote stronger than its whole family", 83],
    teams: ["Symbiotes"], rivals: [["Carnage", "Toxin"]], skill: "SVK", special: ["drain", "Worst of the Family"],
    anim: { family: "melee", color: "#ff5a6a", effect: "smash", weapon: "power" }, move: "claw:claw:4:#d8283a|tentacle:claw:7:#d8283a",
    outfit: '{suit:"#cf2233", accent:"#1d2740", mask:true, bulk:1.3}', stance: "brute", frame: "muscle", sleek: ["comic"], size: '{"l":[-11,6,9,18,2],"t":[-14,-13,28,21],"a":[-22,-7,8.5,16,13.5],"h":[0,-25,10]}',
    tints: { comic: { hand: "#1d2740" } },
    art: {
      // Toxin: red symbiote over a blue-black lower body, black claws and whipping red tendrils.
      comic: d => {
        [[-9, -12, -20, -30, 0], [9, -12, 20, -30, 1.4], [-5, -30, -13, -41, 2.8], [5, -30, 12, -42, 4], [-12, -8, -27, -19, 5.2], [12, -8, 27, -19, 0.8]].forEach(([a, b, e, f, q]) => { const w = d.wob(2.6, q) * 3, r = 1 + d.hit * 0.07, p = `M${a} ${b}Q${(a + e) / 2 - w} ${f + 4} ${e * r + w} ${f * r}`; d.line("#4a0a12", 4, p); d.line("#d8283a", 2.4, p); });
        d.legs("#1d2740"); d.torso("#cf2233"); d.shape("#1d2740", "M-13 9V2L-9.6 4.4L-7 -1.4L-4 3.4L0 -3L4 3.4L7 -1.4L9.6 4.4L13 2V9Z"); d.line("#6a0d18", 1.3, "M-9 -12Q-3 -9 -7 -5Q-5 -2 -9 0M8 -12Q3 -9 7 -5Q5 -2 9 0M0 -13V-5");
        d.arms("#cf2233"); d.shape2("#1d2740", "M-18 9V1L-16 -2.6L-14.2 1.4L-12 -3L-10 1V9Z");
        d.head("#cf2233"); d.line("#6a0d18", 1.1, "M0 -34V-29M-5 -32.6Q-3 -30 -5.4 -28M5 -32.6Q3 -30 5.4 -28");
        d.shape("#2a0509", "M-8 -21Q0 -17.6 8 -21Q7.6 -12.8 0 -12.4Q-7.6 -12.8 -8 -21Z"); d.shape("#ffffff", "M-7.4 -20.4L-6 -16.6L-4.6 -19.4L-3 -15.6L-1.4 -18.6L0 -15.2L1.4 -18.6L3 -15.6L4.6 -19.4L6 -16.6L7.4 -20.4Q0 -17 -7.4 -20.4Z"); d.line("#7fd04a", 2.3, "M0 -14.6Q-3 -11 -.6 -8Q1 -5.4 -2 -4");
        d.lenses("#16203a", 4.4, 2.8, 0.55); d.lenses("#ffffff", 3.5, 2, 0.55);
      }
    }
  },
  "Scarlet Scarab": { drop: 2, hero: ["🪲", "Scarlet Scarab", "Agility", "Layla El-Faouly, avatar of Taweret, with wings that stop bullets", 73], mcu: true,
    teams: ["Street heroes"], rivals: [["Scarlet Scarab", "Arthur Harrow"]], skill: "SFK", special: ["guard", "Wings of Taweret"],
    anim: { family: "agility", color: "#ffc94a", effect: "slash", weapon: "agility" }, move: "slash:sword:2:#e8b93a|swoop:feather:0:#e8b93a",
    outfit: '{suit:"#f4f1ea", accent:"#a82240", hair:"#26201f"}', hair: { comic: "curly shoulder", mcu: "curly shoulder" }, stance: "proud", frame: "lithe", size: '{"b":["drawWings","feather","#e8b93a"]}',
    faces: { comic: "flat,lash,firm,lips", mcu: "flat,lash,firm,lips" }, tints: { comic: { glove: "#a82240" }, mcu: { hand: "#d3a179" } },
    art: {
      // Scarlet Scarab: white and crimson suit, golden wings, black curls, a scarab at the collar.
      comic: d => {
        d.longHair("#26201f", 10); d.legs("#a82240"); d.torso("#f4f1ea"); d.suit("#a82240", "sides"); d.shape("#d9a63a", "M-9 2L0 5L9 2V9H-9Z"); d.line("#8a5a10", 0.9, "M0 5V9"); d.arms("#b07a50"); d.shape2("#d9a63a", "M-18 -3.4H-10V-.8H-18Z"); d.shape2("#a82240", "M-18 2H-10V8H-18Z"); d.shape("#e6e9ef", "M-12 -13.6Q0 -17 12 -13.6L8 -8Q0 -4.6 -8 -8Z"); d.line("#d9a63a", 1.1, "M-8 -8Q0 -4.6 8 -8"); d.oval("#d9a63a", 0, -9.6, 2.7); d.oval("#c9152f", 0, -9.6, 1.6, 2);
        d.head("#b07a50"); d.hair("#26201f", "volume"); d.face("#1a1a1a");
      },
      // Layla's suit in the show: bronze armor, white side panels and sash, dark curls.
      mcu: d => {
        d.longHair("#2a201c", 10); d.legs("#54402e"); d.shape("#ece4f2", "M1 6H7L8.4 22L3 20Z"); d.torso("#8f6a3c"); d.suit("#ece4f2", "sides"); d.line2("#5c4020", 1, "M-4.4 -7Q-2.4 -2 -4 3M0 -6V3"); d.belt("#5c4020", "#d9a63a"); d.arms("#d3a179"); d.shape2("#7a5a30", "M-18 -6H-10V-1H-18Z"); d.shape2("#8f6a3c", "M-18 1H-10V8H-18Z"); d.line2("#d9a63a", 0.9, "M-18 1.6H-10M-18 7H-10");
        d.shape("#6f5028", "M-12 -13.6Q0 -17 12 -13.6L8.6 -7.4Q0 -4 -8.6 -7.4Z"); d.line("#d9a63a", 1, "M-10 -10.6Q0 -7 10 -10.6"); d.oval("#d9a63a", 0, -9.6, 2.5); d.oval("#a3152f", 0, -9.6, 1.4, 1.8); d.head("#d3a179"); d.hair("#2a201c", "volume"); d.face("#1a1a1a");
      }
    }
  }
};
