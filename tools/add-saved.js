// Adds characters from saved-characters.js to the game.
// node tools/add-saved.js index.html "Blob" "The Spot"     or "all", or "drop1", "drop2"
const fs = require("fs"), path = require("path"), saved = require(path.join(__dirname, "..", "saved-characters.js"));
const [file, ...ask] = process.argv.slice(2), J = JSON.stringify;
const names = Object.keys(saved).filter(n => ask.includes("all") || ask.includes("drop" + saved[n].drop) || ask.includes(n));
const unknown = ask.filter(a => a !== "all" && !/^drop\d$/.test(a) && !saved[a]);
if (!file || !names.length || unknown.length) { console.error("Not found: " + (unknown.join(", ") || "name at least one character") + "\nSaved: " + Object.keys(saved).join(", ")); process.exit(1); }
let s = fs.readFileSync(file, "utf8");
// Every anchor must be there exactly once, so a changed game stops the script instead of breaking quietly
const after = (mark, text, from = 0) => { const i = s.indexOf(mark, from); if (i < 0 || !from && s.indexOf(mark, i + 1) >= 0) throw Error("Can't find one exact match for: " + mark); s = s.slice(0, i + mark.length) + text + s.slice(i + mark.length); };
const before = (mark, text) => { if (s.split(mark).length !== 2) throw Error("Can't find one exact match for: " + mark); s = s.replace(mark, () => text + mark); };
const looks = o => Object.entries(o || {}), key = (n, k) => J(k === "mcu" ? n + "~mcu" : n);
for (const n of names) {
  const c = saved[n]; if (s.includes(`ART[${J(n)}] = `)) throw Error(n + " is already in the game");
  const end = s.indexOf("\n];", s.indexOf("const expandedHeroes")); if (end < 0) throw Error("Can't find the end of the roster");
  s = s.slice(0, end).replace(/,$/, "") + ",\n" + J(c.hero) + s.slice(end);
  after("const NEWCOMERS=new Set([", J(n) + ", "); if (c.mcu) after("const MCU=new Set([", J(n) + ", "); if (c.villain) after("const VILLAINS=new Set([", J(n) + ", ");
  c.teams.forEach(t => after(`\n${J(t)}:[`, J(n) + ", ")); c.rivals.forEach(r => after("const rivalries=[", J(r) + ", "));
  before("\n// ---- Moves: how every attack", `\nObject.assign(animConfig,${J({ [n]: c.anim })});`); after("const MOVE_OF=Object.fromEntries(`", `${n}|${c.move}\n`);
  before('  "Xialing": {suit:"#495057"', `  ${J(n)}: ${c.outfit},\n`);
  looks(c.hair).forEach(([k, v]) => after("const HAIR_STYLE = {\n", `  ${key(n, k)}: ${J(v)},\n`)); looks(c.faces).forEach(([k, v]) => after("const FACES = {\n", `  ${key(n, k)}: ${J(v)},\n`));
  looks(c.tints).forEach(([k, v]) => after("const TINTS = {\n", `  ${key(n, k)}: ${J(v)},\n`)); (c.sleek || []).forEach(k => after("const SLEEK = new Set([", key(n, k) + ", "));
  if (c.size) after("const SIZES={", `${J(n)}:${c.size},`);
  for (const [list, k] of [["const STANCE_LIST = {", c.stance], ["const FRAME_LIST = {", c.frame]]) if (k) after(`\n  ${k}: "`, n + "|", s.indexOf(list));
  after("|BEM:Legion", `|${c.skill}:${n}`); after(`\n${c.special[0]}:{`, `${J(n)}:${J(c.special[1])},`, s.indexOf("const HERO_SPECIALS={"));
  before("// War Machine: gunmetal armor with a shoulder cannon.", looks(c.art).map(([k, f]) => `ART[${key(n, k)}] = ${f.toString().replace(/\n      /g, "\n")};\n`).join(""));
}
fs.writeFileSync(file, s); console.log("Added " + names.join(", "));
