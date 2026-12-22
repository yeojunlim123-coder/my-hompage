/**
 * Academic Koine Greek transliteration helper (handles polytonic Unicode via NFD decomposition).
 */

const ROUGH_BREATHING = "\u0314";

const GREEK_MAP: Record<string, string> = {
  α: "a",
  β: "b",
  γ: "g",
  δ: "d",
  ε: "e",
  ζ: "z",
  η: "ē",
  θ: "th",
  ι: "i",
  κ: "k",
  λ: "l",
  μ: "m",
  ν: "n",
  ξ: "x",
  ο: "o",
  π: "p",
  ρ: "r",
  σ: "s",
  ς: "s",
  τ: "t",
  υ: "y",
  φ: "ph",
  χ: "ch",
  ψ: "ps",
  ω: "ō",
};

const COMBINING_DIACRITICS = /[\u0300-\u036f]/g;

export function transliterateGreek(greekText: string): string {
  if (!greekText) return "";

  return greekText
    .split(/(\s+)/)
    .map((segment) => {
      if (/^\s+$/.test(segment)) return segment;
      return transliterateGreekWord(segment);
    })
    .join("");
}

function transliterateGreekWord(word: string): string {
  const nfd = word.normalize("NFD");
  const chars = Array.from(nfd);

  // Group base letters with their combining marks
  const tokens: { base: string; marks: string }[] = [];
  for (const ch of chars) {
    if (/[\u0300-\u036f]/.test(ch)) {
      if (tokens.length > 0) {
        tokens[tokens.length - 1].marks += ch;
      }
    } else {
      tokens.push({ base: ch, marks: "" });
    }
  }

  let result = "";
  for (let i = 0; i < tokens.length; i++) {
    const curr = tokens[i];
    const next = tokens[i + 1];
    const lowerBase = curr.base.toLowerCase();
    const isUpper = curr.base !== lowerBase && curr.base.toUpperCase() === curr.base;
    const hasRough = curr.marks.includes(ROUGH_BREATHING);

    // Handle γ-nasals (γγ, γκ, γξ, γχ)
    if (lowerBase === "γ" && next) {
      const nextLower = next.base.toLowerCase();
      if (nextLower === "γ" || nextLower === "κ" || nextLower === "ξ" || nextLower === "χ") {
        result += isUpper ? "N" : "n";
        continue;
      }
    }

    // Handle diphthongs with υ (αυ, ευ, ου, ηυ) -> u
    if (
      (lowerBase === "α" || lowerBase === "ε" || lowerBase === "ο" || lowerBase === "η") &&
      next &&
      next.base.toLowerCase() === "υ" &&
      !next.marks.includes("\u0308") // not diaeresis
    ) {
      const first = GREEK_MAP[lowerBase] ?? lowerBase;
      const hasNextRough = next.marks.includes(ROUGH_BREATHING);
      let chunk = (hasRough || hasNextRough ? "h" : "") + first + "u";
      if (isUpper) chunk = chunk.charAt(0).toUpperCase() + chunk.slice(1);
      result += chunk;
      i++;
      continue;
    }

    // Handle Greek punctuation
    if (curr.base === "·") {
      result += ";";
      continue;
    }
    if (curr.base === ";") {
      result += "?";
      continue;
    }

    const mapped = GREEK_MAP[lowerBase];
    if (!mapped) {
      result += curr.base;
      continue;
    }

    let out = mapped;
    if (lowerBase === "ρ" && (hasRough || i === 0)) {
      out = hasRough ? "rh" : "r";
    } else if (hasRough) {
      out = "h" + out;
    }

    if (isUpper) {
      out = out.charAt(0).toUpperCase() + out.slice(1);
    }
    result += out;
  }

  return result;
}

export function stripGreekDiacritics(text: string): string {
  return text.normalize("NFD").replace(COMBINING_DIACRITICS, "").normalize("NFC");
}
