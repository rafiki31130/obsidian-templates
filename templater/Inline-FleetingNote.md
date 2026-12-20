<%*
// Note fugace : même nom et mêmes règles de titre que l'outil create_fleeting_note (serveur MCP, v1.21.0).
// Nom : fleeting/FLT-YYYY.MM.DDThh.mm.ss - <Titre>.md, heure de Paris ; titre vide : fleeting/FLT-<horodatage>.md.
// Aucun alias. Une note existante n'est jamais remplacée.
// Le bloc entre BEGIN et END reproduit gtd.fleeting_title ; le modifier seulement avec son test d'équivalence.
// BEGIN fleeting-name
const FLT_MAX_CHARS = 100;
const FLT_MAX_BYTES = 226;
const FLT_FORBIDDEN = new Set(Array.from('\\/:*?"<>|#^[]%'));
const FLT_BIDI = new Set(["\u202a", "\u202b", "\u202c", "\u202d", "\u202e", "\u2066", "\u2067", "\u2068", "\u2069"]);
const FLT_SOLIDUS = new Set(["\u2215", "\u2044", "\u29f8"]);
const FLT_PROBE = "fleeting/FLT-2026.12.31T00.30.00 - ";
const FLT_CONTROL = new Set([".git", ".obsidian", ".trash"]);

// Espaces au sens de str.isspace() de Python (et non de trim() de JavaScript).
function isSpace(ch) {
  const c = ch.codePointAt(0);
  return (c >= 0x09 && c <= 0x0d) || (c >= 0x1c && c <= 0x20) || c === 0x85 || c === 0xa0 || c === 0x1680
    || (c >= 0x2000 && c <= 0x200a) || c === 0x2028 || c === 0x2029 || c === 0x202f || c === 0x205f || c === 0x3000;
}
// Caractère qui ne doit jamais entrer dans un nom : il devient une espace (catégories Cc et Cs comprises).
function isUnsafe(ch) {
  const c = ch.codePointAt(0);
  return FLT_FORBIDDEN.has(ch) || FLT_BIDI.has(ch) || FLT_SOLIDUS.has(ch)
    || c <= 0x1f || (c >= 0x7f && c <= 0x9f) || (c >= 0xd800 && c <= 0xdfff);
}
function utf8Length(chars) {
  let n = 0;
  for (const ch of chars) { const c = ch.codePointAt(0); n += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4; }
  return n;
}
function stripBoth(chars, drop) {
  let i = 0, j = chars.length;
  while (i < j && drop(chars[i])) i++;
  while (j > i && drop(chars[j - 1])) j--;
  return chars.slice(i, j);
}
function stripEnd(chars, drop) {
  let j = chars.length;
  while (j > 0 && drop(chars[j - 1])) j--;
  return chars.slice(0, j);
}
// Une passe de nettoyage : NFKC, `.md` final, caractères interdits, espaces, plafonds.
function fleetingPass(raw) {
  let text = Array.from(raw.normalize("NFKC"));
  const stripped = stripEnd(text, isSpace);
  if (stripped.length >= 3 && stripped.slice(-3).join("").toLowerCase() === ".md") text = stripped.slice(0, -3);
  text = text.map((ch) => (isUnsafe(ch) ? " " : ch));
  const words = [];
  let word = [];
  for (const ch of text) {
    if (isSpace(ch)) { if (word.length) { words.push(word.join("")); word = []; } } else word.push(ch);
  }
  if (word.length) words.push(word.join(""));
  text = stripBoth(Array.from(words.join(" ")), (ch) => ch === " " || ch === ".");
  let truncated = false;
  if (text.length > FLT_MAX_CHARS || utf8Length(text) > FLT_MAX_BYTES) {
    truncated = true;
    let cut = text.slice(0, FLT_MAX_CHARS);
    while (utf8Length(cut) > FLT_MAX_BYTES) cut = cut.slice(0, -1);
    if (text[cut.length] !== " ") {
      const space = cut.lastIndexOf(" ");
      if (space > Math.floor(cut.length / 2)) cut = cut.slice(0, space);
    }
    text = stripEnd(cut, (ch) => " .-,".includes(ch));
  }
  return { text: text.join(""), truncated };
}
// Le chemin produit passe les gardes de lecture du serveur (bases.relative_path) : mêmes contrôles.
function pathIsCanonical(value) {
  if (!value || Array.from(value).length > 1024) return false;
  for (const part of value.split("/")) {
    if (part === "" || part === "." || part === ".." || FLT_CONTROL.has(part.toLowerCase())) return false;
    const chars = Array.from(part);
    if (stripBoth(chars, isSpace).length !== chars.length) return false;
  }
  for (const ch of value) { if (ch.codePointAt(0) < 32 || "\\%#\x7f".includes(ch)) return false; }
  return value.normalize("NFKC") === value;
}
function fleetingAccepted(text) {
  return pathIsCanonical(FLT_PROBE + text + ".md") && text.normalize("NFKC") === text
    && !Array.from(text).some(isUnsafe);
}
// Titre nettoyé : { title: chaîne | null, truncated }. Jamais de refus : réparation puis replis.
function fleetingTitle(raw) {
  let { text, truncated } = fleetingPass(raw);
  let accepted = false;
  for (let i = 0; i < 4; i++) {
    if (fleetingAccepted(text)) { accepted = true; break; }
    const next = fleetingPass(text);
    text = next.text;
    truncated = truncated || next.truncated;
  }
  if (!accepted) {
    const kept = Array.from(text).filter((ch) => ch.normalize("NFKC") === ch && !isUnsafe(ch)).join("");
    const next = fleetingPass(kept);
    text = next.text;
    truncated = truncated || next.truncated;
    if (!fleetingAccepted(text)) {
      text = stripBoth(Array.from(text).filter((ch) => /^[A-Za-z0-9 ]$/.test(ch)), isSpace).join("");
    }
  }
  return { title: text || null, truncated: truncated && Boolean(text) };
}
// Horodatage à la seconde, heure de Paris, quel que soit le fuseau de l'appareil.
function parisStamp(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris", hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(date);
  const v = {};
  for (const p of parts) v[p.type] = p.value;
  return `${v.year}.${v.month}.${v.day}T${v.hour}.${v.minute}.${v.second}`;
}
// Chemin complet de la note ; un titre vide ou fait d'espaces seules donne le nom sans titre.
function fleetingName(raw, date) {
  const chosen = Array.from(raw).some((ch) => !isSpace(ch)) ? raw : null;
  const { title, truncated } = chosen === null ? { title: null, truncated: false } : fleetingTitle(chosen);
  const stem = "FLT-" + parisStamp(date) + (title ? " - " + title : "");
  return { stem, path: "fleeting/" + stem + ".md", title, truncated };
}
// END fleeting-name

// Page d'origine de l'insertion : elle devient le parent de la fleeting.
const source = tp.config.target_file?.basename ?? tp.file.title;

// Echap annule ; un titre vide est accepté (nom réduit à l'horodatage).
const raw = await tp.system.prompt("Titre de la note (vide : horodatage seul)", "", false);
if (raw === null || raw === undefined) { return; }

const built = fleetingName(String(raw), new Date());
if (app.vault.getAbstractFileByPath(built.path) || await app.vault.adapter.exists(built.path)) {
  new Notice(`Aucune note créée : « ${built.path} » existe déjà (une note fugace n'est jamais remplacée). Réessaie dans une seconde ou change le titre.`);
  return;
}

const templateTFile = tp.file.find_tfile("r_templates/templater/Page-FleetingNote.md");
if (!templateTFile) { new Notice("Aucune note créée : modèle r_templates/templater/Page-FleetingNote.md introuvable."); return; }
let content = await app.vault.read(templateTFile);
if (source) content = content.replace(/^parent:\s*$/m, () => `parent: "[[${source}]]"`);

try {
  await app.vault.create(built.path, content);
} catch (error) {
  new Notice(`Aucune note créée : ${error?.message ?? error}`);
  return;
}
tR += `[[${built.stem}]]`;
-%>
