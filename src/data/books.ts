import { BookMeta } from "@/types/bible";

export const BIBLE_BOOKS: BookMeta[] = [
  // 구약 성경 (Old Testament - 39 Books, LXX Covered)
  { id: "GEN", number: 1, testament: "OT", category: "모세오경", koName: "창세기", koAbbr: "창", enName: "Genesis", greekName: "Γένεσις", greekTranslit: "Genesis", chapters: 50 },
  { id: "EXO", number: 2, testament: "OT", category: "모세오경", koName: "출애굽기", koAbbr: "출", enName: "Exodus", greekName: "Ἔξοδος", greekTranslit: "Exodos", chapters: 40 },
  { id: "LEV", number: 3, testament: "OT", category: "모세오경", koName: "레위기", koAbbr: "레", enName: "Leviticus", greekName: "Λευϊτικόν", greekTranslit: "Leuitikon", chapters: 27 },
  { id: "NUM", number: 4, testament: "OT", category: "모세오경", koName: "민수기", koAbbr: "민", enName: "Numbers", greekName: "Ἀριθμοί", greekTranslit: "Arithmoi", chapters: 36 },
  { id: "DEU", number: 5, testament: "OT", category: "모세오경", koName: "신명기", koAbbr: "신", enName: "Deuteronomy", greekName: "Δευτερονόμιον", greekTranslit: "Deuteronomion", chapters: 34 },

  { id: "JOS", number: 6, testament: "OT", category: "역사서", koName: "여호수아", koAbbr: "수", enName: "Joshua", greekName: "Ἰησοῦς Ναυῆ", greekTranslit: "Iēsous Nauē", chapters: 24 },
  { id: "JDG", number: 7, testament: "OT", category: "역사서", koName: "사사기", koAbbr: "삿", enName: "Judges", greekName: "Κριταί", greekTranslit: "Kritai", chapters: 21 },
  { id: "RUT", number: 8, testament: "OT", category: "역사서", koName: "룻기", koAbbr: "룻", enName: "Ruth", greekName: "Ῥούθ", greekTranslit: "Rhouth", chapters: 4 },
  { id: "1SA", number: 9, testament: "OT", category: "역사서", koName: "사무엘상", koAbbr: "삼상", enName: "1 Samuel", greekName: "Βασιλειῶν Αʹ", greekTranslit: "Basileiōn A", chapters: 31 },
  { id: "2SA", number: 10, testament: "OT", category: "역사서", koName: "사무엘하", koAbbr: "삼하", enName: "2 Samuel", greekName: "Βασιλειῶν Βʹ", greekTranslit: "Basileiōn B", chapters: 24 },
  { id: "1KI", number: 11, testament: "OT", category: "역사서", koName: "열왕기상", koAbbr: "왕상", enName: "1 Kings", greekName: "Βασιλειῶν Γʹ", greekTranslit: "Basileiōn G", chapters: 22 },
  { id: "2KI", number: 12, testament: "OT", category: "역사서", koName: "열왕기하", koAbbr: "왕하", enName: "2 Kings", greekName: "Βασιλειῶν Δʹ", greekTranslit: "Basileiōn D", chapters: 25 },
  { id: "1CH", number: 13, testament: "OT", category: "역사서", koName: "역대상", koAbbr: "대상", enName: "1 Chronicles", greekName: "Παραλειπομένων Αʹ", greekTranslit: "Paraleipomenōn A", chapters: 29 },
  { id: "2CH", number: 14, testament: "OT", category: "역사서", koName: "역대하", koAbbr: "대하", enName: "2 Chronicles", greekName: "Παραλειπομένων Βʹ", greekTranslit: "Paraleipomenōn B", chapters: 36 },
  { id: "EZR", number: 15, testament: "OT", category: "역사서", koName: "에스라", koAbbr: "스", enName: "Ezra", greekName: "Ἔσδρας Βʹ", greekTranslit: "Esdras B", chapters: 10 },
  { id: "NEH", number: 16, testament: "OT", category: "역사서", koName: "느헤미야", koAbbr: "느", enName: "Nehemiah", greekName: "Νεεμίας", greekTranslit: "Neemias", chapters: 13 },
  { id: "EST", number: 17, testament: "OT", category: "역사서", koName: "에스더", koAbbr: "에", enName: "Esther", greekName: "Ἐσθήρ", greekTranslit: "Esthēr", chapters: 10 },

  { id: "JOB", number: 18, testament: "OT", category: "시가서", koName: "욥기", koAbbr: "욥", enName: "Job", greekName: "Ἰώβ", greekTranslit: "Iōb", chapters: 42 },
  { id: "PSA", number: 19, testament: "OT", category: "시가서", koName: "시편", koAbbr: "시", enName: "Psalms", greekName: "Ψαλμοί", greekTranslit: "Psalmoi", chapters: 150 },
  { id: "PRO", number: 20, testament: "OT", category: "시가서", koName: "잠언", koAbbr: "잠", enName: "Proverbs", greekName: "Παροιμίαι", greekTranslit: "Paroimiai", chapters: 31 },
  { id: "ECC", number: 21, testament: "OT", category: "시가서", koName: "전도서", koAbbr: "전", enName: "Ecclesiastes", greekName: "Ἐκκλησιαστής", greekTranslit: "Ekklēsiastēs", chapters: 12 },
  { id: "SNG", number: 22, testament: "OT", category: "시가서", koName: "아가", koAbbr: "아", enName: "Song of Solomon", greekName: "ᾎσμα Ἀσμάτων", greekTranslit: "Asma Asmatōn", chapters: 8 },

  { id: "ISA", number: 23, testament: "OT", category: "대선지서", koName: "이사야", koAbbr: "사", enName: "Isaiah", greekName: "Ἡσαΐας", greekTranslit: "Ēsaias", chapters: 66 },
  { id: "JER", number: 24, testament: "OT", category: "대선지서", koName: "예레미야", koAbbr: "렘", enName: "Jeremiah", greekName: "Ἱερεμίας", greekTranslit: "Hieremias", chapters: 52 },
  { id: "LAM", number: 25, testament: "OT", category: "대선지서", koName: "예레미야애가", koAbbr: "애", enName: "Lamentations", greekName: "Θρῆνοι", greekTranslit: "Thrēnoi", chapters: 5 },
  { id: "EZK", number: 26, testament: "OT", category: "대선지서", koName: "에스겔", koAbbr: "겔", enName: "Ezekiel", greekName: "Ἰεζεκιήλ", greekTranslit: "Iezekiēl", chapters: 48 },
  { id: "DAN", number: 27, testament: "OT", category: "대선지서", koName: "다니엘", koAbbr: "단", enName: "Daniel", greekName: "Δανιήλ", greekTranslit: "Daniēl", chapters: 12 },

  { id: "HOS", number: 28, testament: "OT", category: "소선지서", koName: "호세아", koAbbr: "호", enName: "Hosea", greekName: "Ὡσηέ", greekTranslit: "Hōsēe", chapters: 14 },
  { id: "JOL", number: 29, testament: "OT", category: "소선지서", koName: "요엘", koAbbr: "욜", enName: "Joel", greekName: "Ἰωήλ", greekTranslit: "Iōēl", chapters: 3 },
  { id: "AMO", number: 30, testament: "OT", category: "소선지서", koName: "아모스", koAbbr: "암", enName: "Amos", greekName: "Ἀμώς", greekTranslit: "Amōs", chapters: 9 },
  { id: "OBA", number: 31, testament: "OT", category: "소선지서", koName: "오바댜", koAbbr: "옵", enName: "Obadiah", greekName: "Ἀβδιού", greekTranslit: "Abdiou", chapters: 1 },
  { id: "JON", number: 32, testament: "OT", category: "소선지서", koName: "요나", koAbbr: "욘", enName: "Jonah", greekName: "Ἰωνᾶς", greekTranslit: "Iōnas", chapters: 4 },
  { id: "MIC", number: 33, testament: "OT", category: "소선지서", koName: "미가", koAbbr: "미", enName: "Micah", greekName: "Μιχαίας", greekTranslit: "Michaias", chapters: 7 },
  { id: "NAM", number: 34, testament: "OT", category: "소선지서", koName: "나훔", koAbbr: "나", enName: "Nahum", greekName: "Ναούμ", greekTranslit: "Naoum", chapters: 3 },
  { id: "HAB", number: 35, testament: "OT", category: "소선지서", koName: "하박국", koAbbr: "합", enName: "Habakkuk", greekName: "Ἀμβακούμ", greekTranslit: "Ambakoum", chapters: 3 },
  { id: "ZEP", number: 36, testament: "OT", category: "소선지서", koName: "스바냐", koAbbr: "습", enName: "Zephaniah", greekName: "Σοφονίας", greekTranslit: "Sophonias", chapters: 3 },
  { id: "HAG", number: 37, testament: "OT", category: "소선지서", koName: "학개", koAbbr: "학", enName: "Haggai", greekName: "Ἀγγαῖος", greekTranslit: "Angaios", chapters: 2 },
  { id: "ZEC", number: 38, testament: "OT", category: "소선지서", koName: "스가랴", koAbbr: "슥", enName: "Zechariah", greekName: "Ζαχαρίας", greekTranslit: "Zacharias", chapters: 14 },
  { id: "MAL", number: 39, testament: "OT", category: "소선지서", koName: "말라기", koAbbr: "말", enName: "Malachi", greekName: "Μαλαχίας", greekTranslit: "Malachias", chapters: 4 },

  // 신약 성경 (New Testament - 27 Books)
  { id: "MAT", number: 40, testament: "NT", category: "복음서", koName: "마태복음", koAbbr: "마", enName: "Matthew", greekName: "Κατὰ Ματθαῖον", greekTranslit: "Kata Matthaion", chapters: 28 },
  { id: "MRK", number: 41, testament: "NT", category: "복음서", koName: "마가복음", koAbbr: "막", enName: "Mark", greekName: "Κατὰ Μᾶρκον", greekTranslit: "Kata Markon", chapters: 16 },
  { id: "LUK", number: 42, testament: "NT", category: "복음서", koName: "누가복음", koAbbr: "눅", enName: "Luke", greekName: "Κατὰ Λουκᾶν", greekTranslit: "Kata Loukan", chapters: 24 },
  { id: "JHN", number: 43, testament: "NT", category: "복음서", koName: "요한복음", koAbbr: "요", enName: "John", greekName: "Κατὰ Ἰωάννην", greekTranslit: "Kata Iōannēn", chapters: 21 },
  { id: "ACT", number: 44, testament: "NT", category: "역사서(신약)", koName: "사도행전", koAbbr: "행", enName: "Acts", greekName: "Πράξεις Ἀποστόλων", greekTranslit: "Praxeis Apostolōn", chapters: 28 },

  { id: "ROM", number: 45, testament: "NT", category: "바울서신", koName: "로마서", koAbbr: "롬", enName: "Romans", greekName: "Πρὸς Ῥωμαίους", greekTranslit: "Pros Rhōmaious", chapters: 16 },
  { id: "1CO", number: 46, testament: "NT", category: "바울서신", koName: "고린도전서", koAbbr: "고전", enName: "1 Corinthians", greekName: "Πρὸς Κορινθίους Αʹ", greekTranslit: "Pros Korinthious A", chapters: 16 },
  { id: "2CO", number: 47, testament: "NT", category: "바울서신", koName: "고린도후서", koAbbr: "고후", enName: "2 Corinthians", greekName: "Πρὸς Κορινθίους Βʹ", greekTranslit: "Pros Korinthious B", chapters: 13 },
  { id: "GAL", number: 48, testament: "NT", category: "바울서신", koName: "갈라디아서", koAbbr: "갈", enName: "Galatians", greekName: "Πρὸς Γαλάτας", greekTranslit: "Pros Galatas", chapters: 6 },
  { id: "EPH", number: 49, testament: "NT", category: "바울서신", koName: "에베소서", koAbbr: "엡", enName: "Ephesians", greekName: "Πρὸς Ἐφεσίους", greekTranslit: "Pros Ephesious", chapters: 6 },
  { id: "PHP", number: 50, testament: "NT", category: "바울서신", koName: "빌립보서", koAbbr: "빌", enName: "Philippians", greekName: "Πρὸς Φιλιππησίους", greekTranslit: "Pros Philippēsious", chapters: 4 },
  { id: "COL", number: 51, testament: "NT", category: "바울서신", koName: "골로새서", koAbbr: "골", enName: "Colossians", greekName: "Πρὸς Κολοσσαεῖς", greekTranslit: "Pros Kolossaeis", chapters: 4 },
  { id: "1TH", number: 52, testament: "NT", category: "바울서신", koName: "데살로니가전서", koAbbr: "살전", enName: "1 Thessalonians", greekName: "Πρὸς Θεσσαλονικεῖς Αʹ", greekTranslit: "Pros Thessalonikeis A", chapters: 5 },
  { id: "2TH", number: 53, testament: "NT", category: "바울서신", koName: "데살로니가후서", koAbbr: "살후", enName: "2 Thessalonians", greekName: "Πρὸς Θεσσαλονικεῖς Βʹ", greekTranslit: "Pros Thessalonikeis B", chapters: 3 },
  { id: "1TI", number: 54, testament: "NT", category: "바울서신", koName: "디모데전서", koAbbr: "딤전", enName: "1 Timothy", greekName: "Πρὸς Τιμόθεον Αʹ", greekTranslit: "Pros Timotheon A", chapters: 6 },
  { id: "2TI", number: 55, testament: "NT", category: "바울서신", koName: "디모데후서", koAbbr: "딤후", enName: "2 Timothy", greekName: "Πρὸς Τιμόθεον Βʹ", greekTranslit: "Pros Timotheon B", chapters: 4 },
  { id: "TIT", number: 56, testament: "NT", category: "바울서신", koName: "디도서", koAbbr: "딛", enName: "Titus", greekName: "Πρὸς Τίτον", greekTranslit: "Pros Titon", chapters: 3 },
  { id: "PHM", number: 57, testament: "NT", category: "바울서신", koName: "빌레몬서", koAbbr: "몬", enName: "Philemon", greekName: "Πρὸς Φιλήμονα", greekTranslit: "Pros Philēmona", chapters: 1 },

  { id: "HEB", number: 58, testament: "NT", category: "일반서신", koName: "히브리서", koAbbr: "히", enName: "Hebrews", greekName: "Πρὸς Ἑβραίους", greekTranslit: "Pros Hebraious", chapters: 13 },
  { id: "JAS", number: 59, testament: "NT", category: "일반서신", koName: "야고보서", koAbbr: "약", enName: "James", greekName: "Ἰακώβου", greekTranslit: "Iakōbou", chapters: 5 },
  { id: "1PE", number: 60, testament: "NT", category: "일반서신", koName: "베드로전서", koAbbr: "벧전", enName: "1 Peter", greekName: "Πέτρου Αʹ", greekTranslit: "Petrou A", chapters: 5 },
  { id: "2PE", number: 61, testament: "NT", category: "일반서신", koName: "베드로후서", koAbbr: "벧후", enName: "2 Peter", greekName: "Πέτρου Βʹ", greekTranslit: "Petrou B", chapters: 3 },
  { id: "1JN", number: 62, testament: "NT", category: "일반서신", koName: "요한일서", koAbbr: "요일", enName: "1 John", greekName: "Ἰωάννου Αʹ", greekTranslit: "Iōannou A", chapters: 5 },
  { id: "2JN", number: 63, testament: "NT", category: "일반서신", koName: "요한이서", koAbbr: "요이", enName: "2 John", greekName: "Ἰωάννου Βʹ", greekTranslit: "Iōannou B", chapters: 1 },
  { id: "3JN", number: 64, testament: "NT", category: "일반서신", koName: "요한삼서", koAbbr: "요삼", enName: "3 John", greekName: "Ἰωάννου Γʹ", greekTranslit: "Iōannou G", chapters: 1 },
  { id: "JUD", number: 65, testament: "NT", category: "일반서신", koName: "유다서", koAbbr: "유", enName: "Jude", greekName: "Ἰούδα", greekTranslit: "Iouda", chapters: 1 },
  { id: "REV", number: 66, testament: "NT", category: "예언서(신약)", koName: "요한계시록", koAbbr: "계", enName: "Revelation", greekName: "Ἀποκάλυψις Ἰωάννου", greekTranslit: "Apokalypsis Iōannou", chapters: 22 },
];

export const BOOK_BY_ID: Record<string, BookMeta> = Object.fromEntries(
  BIBLE_BOOKS.map((book) => [book.id, book])
);

export function getBookById(bookId: string): BookMeta | undefined {
  return BOOK_BY_ID[bookId];
}

/**
 * Returns the Septuagint (LXX) Psalm number note when Masoretic/Korean numbering differs.
 */
export function getLxxPsalmNote(bookId: string, chapter: number): string | undefined {
  if (bookId !== "PSA") return undefined;
  if (chapter >= 1 && chapter <= 8) return `LXX Ψαλμὸς ${chapter} (마소라 본문과 장 번호 동일)`;
  if (chapter === 9) return `LXX Ψαλμὸς 9 (마소라 9–10편이 칠십인경에서는 제9편으로 합본)`;
  if (chapter === 10) return `LXX Ψαλμὸς 9:22–39 (마소라 10편은 칠십인경 9편 후반부)`;
  if (chapter >= 11 && chapter <= 113) return `LXX Ψαλμὸς ${chapter - 1} (칠십인경 번호: ${chapter - 1}편)`;
  if (chapter === 114 || chapter === 115) return `LXX Ψαλμὸς 113 (마소라 114–115편 합본)`;
  if (chapter === 116) return `LXX Ψαλμοὶ 114–115 (칠십인경에서 두 편으로 분본)`;
  if (chapter >= 117 && chapter <= 146) return `LXX Ψαλμὸς ${chapter - 1} (칠십인경 번호: ${chapter - 1}편)`;
  if (chapter === 147) return `LXX Ψαλμοὶ 146–147 (칠십인경에서 146·147편으로 분본)`;
  return `LXX Ψαλμὸς ${chapter}`;
}

/**
 * Resolve flexible Korean/English book names or abbreviations (e.g., "창", "창세기", "Genesis", "GEN") to bookId.
 */
export function resolveBookToken(token: string): string | undefined {
  const normalized = token.trim().toLowerCase();
  if (!normalized) return undefined;

  for (const book of BIBLE_BOOKS) {
    if (
      book.id.toLowerCase() === normalized ||
      book.koName.toLowerCase() === normalized ||
      book.koAbbr.toLowerCase() === normalized ||
      book.enName.toLowerCase() === normalized ||
      book.enName.replace(/\s+/g, "").toLowerCase() === normalized
    ) {
      return book.id;
    }
  }
  return undefined;
}
