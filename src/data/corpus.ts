import { ChapterData } from "@/types/bible";

/**
 * Built-in verified study corpus.
 * - KJV (1769): Public Domain
 * - LXX (Rahlfs/Swete Koine Greek) & Brenton English LXX (1851): Public Domain
 * - GNT (New Testament Koine Greek): Public Domain / SBLGNT-aligned reference
 * - 개역개정 (NKRV): Quoted study excerpts (© 대한성서공회). Full text can be imported by the user locally or via API.
 */
export const BUILTIN_CHAPTERS: ChapterData[] = [
  {
    bookId: "GEN",
    chapter: 1,
    lxxChapterNote: "LXX Γένεσις 1 (칠십인경 창세기 1장)",
    sourceAttribution: "개역개정: 대한성서공회 인용 샘플 · KJV & LXX: Public Domain",
    verses: [
      {
        verse: 1,
        nkrv: "태초에 하나님이 천지를 창조하시니라",
        kjv: "In the beginning God created the heaven and the earth.",
        lxx: "Ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν.",
        lxxBrenton: "In the beginning God made the heaven and the earth.",
      },
      {
        verse: 2,
        nkrv: "땅이 혼돈하고 공허하며 흑암이 깊음 위에 있고 하나님의 영은 수면 위에 운행하시니라",
        kjv: "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
        lxx: "ἡ δὲ γῆ ἦν ἀόρατος καὶ ἀκατασκεύαστος, καὶ σκότος ἐπάνω τῆς ἀβύσσου, καὶ πνεῦμα θεοῦ ἐπεφέρετο ἐπάνω τοῦ ὕδατος.",
        lxxBrenton:
          "But the earth was unsightly and unfurnished, and darkness was over the deep, and the Spirit of God moved over the water.",
      },
      {
        verse: 3,
        nkrv: "하나님이 이르시되 빛이 있으라 하시니 빛이 있었고",
        kjv: "And God said, Let there be light: and there was light.",
        lxx: "καὶ εἶπεν ὁ θεός Γενηθήτω φῶς. καὶ ἐγένετο φῶς.",
        lxxBrenton: "And God said, Let there be light, and there was light.",
      },
      {
        verse: 4,
        nkrv: "빛이 하나님이 보시기에 좋았더라 하나님이 빛과 어둠을 나누사",
        kjv: "And God saw the light, that it was good: and God divided the light from the darkness.",
        lxx: "καὶ εἶδεν ὁ θεὸς τὸ φῶς ὅτι καλόν. καὶ διεχώρισεν ὁ θεὸς ἀνὰ μέσον τοῦ φωτὸς καὶ ἀνὰ μέσον τοῦ σκότους.",
        lxxBrenton:
          "And God saw the light that it was good, and God divided between the light and the darkness.",
      },
      {
        verse: 5,
        nkrv: "하나님이 빛을 낮이라 부르시고 어둠을 밤이라 부르시니라 저녁이 되고 아침이 되니 이는 첫째 날이니라",
        kjv: "And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.",
        lxx: "καὶ ἐκάλεσεν ὁ θεὸς τὸ φῶς ἡμέραν καὶ τὸ σκότος ἐκάλεσεν νύκτα. καὶ ἐγένετο ἑσπέρα καὶ ἐγένετο πρωί, ἡμέρα μία.",
        lxxBrenton:
          "And God called the light Day, and the darkness he called Night, and there was evening and there was morning, the first day.",
      },
    ],
  },
  {
    bookId: "PSA",
    chapter: 1,
    lxxChapterNote: "LXX Ψαλμὸς 1 (칠십인경 시편 1편)",
    sourceAttribution: "개역개정: 대한성서공회 인용 샘플 · KJV & LXX: Public Domain",
    verses: [
      {
        verse: 1,
        nkrv: "복 있는 사람은 악인들의 꾀를 따르지 아니하며 죄인들의 길에 서지 아니하며 오만한 자들의 자리에 앉지 아니하고",
        kjv: "Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.",
        lxx: "Μακάριος ἀνήρ, ὃς οὐκ ἐπορεύθη ἐν βουλῇ ἀσεβῶν καὶ ἐν ὁδῷ ἁμαρτωλῶν οὐκ ἔστη καὶ ἐπὶ καθέδραν λοιμῶν οὐκ ἐκάθισεν,",
        lxxBrenton:
          "Blessed is the man who has not walked in the counsel of the ungodly, and has not stood in the way of sinners, and has not sat in the seat of evil men.",
      },
      {
        verse: 2,
        nkrv: "오직 여호와의 율법을 즐거워하여 그의 율법을 주야로 묵상하는도다",
        kjv: "But his delight is in the law of the LORD; and in his law doth he meditate day and night.",
        lxx: "ἀλλ’ ἢ ἐν τῷ νόμῳ κυρίου τὸ θέλημα αὐτοῦ, καὶ ἐν τῷ νόμῳ αὐτοῦ μελετήσει ἡμέρας καὶ νυκτός.",
        lxxBrenton:
          "But his pleasure is in the law of the Lord; and in his law will he meditate day and night.",
      },
      {
        verse: 3,
        nkrv: "그는 시냇가에 심은 나무가 철을 따라 열매를 맺으며 그 잎사귀가 마르지 아니함 같으니 그가 하는 모든 일이 다 형통하리로다",
        kjv: "And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.",
        lxx: "καὶ ἔσται ὡς τὸ ξύλον τὸ πεφυτευμένον παρὰ τὰς διεξόδους τῶν ὑδάτων, ὃ τὸν καρπὸν αὐτοῦ δώσει ἐν καιρῷ αὐτοῦ καὶ τὸ φύλλον αὐτοῦ οὐκ ἀπορρυήσεται· καὶ πάντα, ὅσα ἂν ποιῇ, κατευοδωθήσεται.",
        lxxBrenton:
          "And he shall be as a tree planted by the brooks of waters, which shall yield its fruit in its season, and its leaf shall not fall off; and whatsoever he shall do shall be prospered.",
      },
      {
        verse: 4,
        nkrv: "악인들은 그렇지 아니함이여 오직 바람에 나는 겨와 같도다",
        kjv: "The ungodly are not so: but are like the chaff which the wind driveth away.",
        lxx: "οὐχ οὕτως οἱ ἀσεβεῖς, οὐχ οὕτως, ἀλλ’ ἢ ὡς ὁ χνοῦς, ὃν ἐκρίπτει ὁ ἄνεμος ἀπὸ προσώπου τῆς γῆς.",
        lxxBrenton:
          "Not so the ungodly, not so: but rather as the chaff which the wind scatters away from the face of the earth.",
      },
      {
        verse: 5,
        nkrv: "그러므로 악인들은 심판을 견디지 못하며 죄인들이 의인들의 모임에 들지 못하리로다",
        kjv: "Therefore the ungodly shall not stand in the judgment, nor sinners in the congregation of the righteous.",
        lxx: "διὰ τοῦτο οὐκ ἀναστήσονται ἀσεβεῖς ἐν κρίσει οὐδὲ ἁμαρτωλοὶ ἐν βουλῇ δικαίων·",
        lxxBrenton:
          "Therefore the ungodly shall not rise in judgment, nor sinners in the counsel of the just.",
      },
      {
        verse: 6,
        nkrv: "무릇 의인들의 길은 여호와께서 인정하시나 악인들의 길은 망하리로다",
        kjv: "For the LORD knoweth the way of the righteous: but the way of the ungodly shall perish.",
        lxx: "ὅτι γινώσκει κύριος ὁδὸν δικαίων, καὶ ὁδὸς ἀσεβῶν ἀπολεῖται.",
        lxxBrenton:
          "For the Lord knoweth the way of the righteous; but the way of the ungodly shall perish.",
      },
    ],
  },
  {
    bookId: "PSA",
    chapter: 23,
    lxxChapterNote: "LXX Ψαλμὸς 22 (칠십인경에서는 22편으로 표기됨)",
    sourceAttribution: "개역개정: 대한성서공회 인용 샘플 · KJV & LXX: Public Domain",
    verses: [
      {
        verse: 1,
        nkrv: "여호와는 나의 목자시니 내게 부족함이 없으리로다",
        kjv: "The LORD is my shepherd; I shall not want.",
        lxx: "Κύριος ποιμαίνει με καὶ οὐδέν με ὑστερήσει.",
        lxxBrenton: "The Lord tends me as a shepherd, and I shall want nothing.",
        lxxNote: "LXX 22:1",
      },
      {
        verse: 2,
        nkrv: "그가 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하시는도다",
        kjv: "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
        lxx: "εἰς τόπον χλόης, ἐκεῖ με κατεσκήνωσεν, ἐπὶ ὕδατος ἀναπαύσεως ἐξέθρεψέν με,",
        lxxBrenton:
          "In a place of green grass, there he has made me dwell: he has nourished me by the water of rest.",
        lxxNote: "LXX 22:2",
      },
      {
        verse: 3,
        nkrv: "내 영혼을 소생시키시고 자기 이름을 위하여 의의 길로 인도하시는도다",
        kjv: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
        lxx: "τὴν ψυχήν μου ἐπέστρεψεν. ὡδήγησέν με ἐπὶ τρίβους δικαιοσύνης ἕνεκεν τοῦ ὀνόματος αὐτοῦ.",
        lxxBrenton:
          "He has restored my soul: he has guided me into the paths of righteousness, for his name's sake.",
        lxxNote: "LXX 22:3",
      },
      {
        verse: 4,
        nkrv: "내가 사망의 음침한 골짜기로 다닐지라도 해를 두려워하지 않을 것은 주께서 나와 함께 하심이라 주의 지팡이와 막대기가 나를 안위하시나이다",
        kjv: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
        lxx: "ἐὰν γὰρ καὶ πορευθῶ ἐν μέσῳ σκιᾶς θανάτου, οὐ φοβηθήσομαι κακά, ὅτι σὺ μετ’ ἐμοῦ εἶ· ἡ ῥάβδος σου καὶ ἡ βακτηρία σου, αὗταί με παρεκάλεσαν.",
        lxxBrenton:
          "Yea, even if I walk in the midst of the shadow of death, I will not fear evils: for thou art with me; thy rod and thy staff, these have comforted me.",
        lxxNote: "LXX 22:4",
      },
      {
        verse: 5,
        nkrv: "주께서 내 원수의 목전에서 내게 상을 차려 주시고 기름을 내 머리에 부으셨으니 내 잔이 넘치나이다",
        kjv: "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
        lxx: "ἡτοίμασας ἐνώπιόν μου τράπεζαν ἐξ ἐναντίας τῶν θλιβόντων με· ἐλίπανας ἐν ἐλαίῳ τὴν κεφαλήν μου, καὶ τὸ ποτήριόν σου μεθύσκον ὡς κράτιστον.",
        lxxBrenton:
          "Thou hast prepared a table before me in presence of them that afflict me: thou hast thoroughly anointed my head with oil; and thy cup cheers me like the best wine.",
        lxxNote: "LXX 22:5",
      },
      {
        verse: 6,
        nkrv: "내 평생에 선하심과 인자하심이 반드시 나를 따르리니 내가 여호와의 집에 영원히 살리로다",
        kjv: "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
        lxx: "καὶ τὸ ἔλεός σου καταδιώξεταί με πάσας τὰς ἡμέρας τῆς ζωῆς μου, καὶ τὸ κατοικεῖν με ἐν οἴκῳ κυρίου εἰς μακρότητα ἡμερῶν.",
        lxxBrenton:
          "Thy mercy also shall follow me all the days of my life: and my dwelling shall be in the house of the Lord for a very long time.",
        lxxNote: "LXX 22:6",
      },
    ],
  },
  {
    bookId: "ISA",
    chapter: 7,
    lxxChapterNote: "LXX Ἡσαΐας 7 (이사야 7장 핵심 구절)",
    sourceAttribution: "개역개정: 대한성서공회 인용 샘플 · KJV & LXX: Public Domain",
    verses: [
      {
        verse: 14,
        nkrv: "그러므로 주께서 친히 징조를 너희에게 주실 것이라 보라 처녀가 잉태하여 아들을 낳을 것이요 그의 이름을 임마누엘이라 하리라",
        kjv: "Therefore the Lord himself shall give you a sign; Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.",
        lxx: "διὰ τοῦτο δώσει κύριος αὐτὸς ὑμῖν σημεῖον· ἰδοὺ ἡ παρθένος ἐν γαστρὶ ἕξει καὶ τέξεται υἱόν, καὶ καλέσεις τὸ ὄνομα αὐτοῦ Ἐμμανουήλ.",
        lxxBrenton:
          "Therefore the Lord himself shall give you a sign; behold, a virgin shall conceive in the womb, and shall bring forth a son, and thou shalt call his name Emmanuel.",
        lxxNote: "παρθένος (처녀) — 마 1:23 인용",
      },
    ],
  },
  {
    bookId: "ISA",
    chapter: 53,
    lxxChapterNote: "LXX Ἡσαΐας 53 (고난받는 종의 노래)",
    sourceAttribution: "개역개정: 대한성서공회 인용 샘플 · KJV & LXX: Public Domain",
    verses: [
      {
        verse: 4,
        nkrv: "그는 실로 우리의 질고를 지고 우리의 슬픔을 당하였거늘 우리는 생각하기를 그는 징벌을 받아 하나님께 맞으며 고난을 당한다 하였노라",
        kjv: "Surely he hath borne our griefs, and carried our sorrows: yet we did esteem him stricken, smitten of God, and afflicted.",
        lxx: "οὗτος τὰς ἁμαρτίας ἡμῶν φέρει καὶ περὶ ἡμῶν ὀδυνᾶται, καὶ ἡμεῖς ἐλογισάμεθα αὐτὸν εἶναι ἐν πόνῳ καὶ ἐν πληγῇ καὶ ἐν κακώσει.",
        lxxBrenton:
          "He bears our sins, and is pained for us: yet we accounted him to be in trouble, and in suffering, and in affliction.",
      },
      {
        verse: 5,
        nkrv: "그가 찔림은 우리의 허물 때문이요 그가 상함은 우리의 죄악 때문이라 그가 징계를 받으므로 우리는 평화를 누리고 그가 채찍에 맞으므로 우리는 나음을 받았도다",
        kjv: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.",
        lxx: "αὐτὸς δὲ ἐτραυματίσθη διὰ τὰς ἀνομίας ἡμῶν καὶ μεμαλάκισται διὰ τὰς ἁμαρτίας ἡμῶν· παιδεία εἰρήνης ἡμῶν ἐπ’ αὐτόν, τῷ μώλωπι αὐτοῦ ἡμεῖς ἰάθημεν.",
        lxxBrenton:
          "But he was wounded on account of our sins, and was bruised because of our iniquities: the chastisement of our peace was upon him; and by his bruises we were healed.",
      },
      {
        verse: 6,
        nkrv: "우리는 다 양 같아서 그릇 행하여 각기 제 길로 갔거늘 여호와께서는 우리 모두의 죄악을 그에게 담당시키셨도다",
        kjv: "All we like sheep have gone astray; we have turned every one to his own way; and the LORD hath laid on him the iniquity of us all.",
        lxx: "πάντες ὡς πρόβατα ἐπλανήθημεν, ἄνθρωπος τῇ ὁδῷ αὐτοῦ ἐπλανήθη· καὶ κύριος παρέδωκεν αὐτὸν ταῖς ἁμαρτίαις ἡμῶν.",
        lxxBrenton:
          "All we as sheep have gone astray; every one has gone astray in his way; and the Lord gave him up for our sins.",
      },
    ],
  },
  {
    bookId: "JHN",
    chapter: 1,
    lxxChapterNote: "신약 성경 (칠십인경 LXX는 구약 전용이며, 원어 대조를 위해 헬라어 신약 GNT를 함께 표시할 수 있습니다)",
    sourceAttribution: "개역개정: 대한성서공회 인용 샘플 · KJV & GNT: Public Domain",
    verses: [
      {
        verse: 1,
        nkrv: "태초에 말씀이 계시니라 이 말씀이 하나님과 함께 계셨으니 이 말씀은 곧 하나님이시니라",
        kjv: "In the beginning was the Word, and the Word was with God, and the Word was God.",
        gnt: "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.",
      },
      {
        verse: 2,
        nkrv: "그가 태초에 하나님과 함께 계셨고",
        kjv: "The same was in the beginning with God.",
        gnt: "οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν.",
      },
      {
        verse: 3,
        nkrv: "만물이 그로 말미암아 지은 바 되었으니 지은 것이 하나도 그가 없이는 된 것이 없느니라",
        kjv: "All things were made by him; and without him was not any thing made that was made.",
        gnt: "πάντα δι’ αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν. ὃ γέγονεν",
      },
      {
        verse: 4,
        nkrv: "그 안에 생명이 있었으니 이 생명은 사람들의 빛이라",
        kjv: "In him was life; and the life was the light of men.",
        gnt: "ἐν αὐτῷ ζωὴ ἦν, καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων·",
      },
      {
        verse: 5,
        nkrv: "빛이 어둠에 비치되 어둠이 깨닫지 못하더라",
        kjv: "And the light shineth in darkness; and the darkness comprehended it not.",
        gnt: "καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει, καὶ ἡ σκοτία αὐτὸ οὐ κατέλαβεν.",
      },
    ],
  },
];

export function getBuiltinChapter(bookId: string, chapter: number): ChapterData | undefined {
  return BUILTIN_CHAPTERS.find((c) => c.bookId === bookId && c.chapter === chapter);
}

export function getBuiltinCoverageMap(): Record<string, number[]> {
  const map: Record<string, number[]> = {};
  for (const ch of BUILTIN_CHAPTERS) {
    if (!map[ch.bookId]) map[ch.bookId] = [];
    map[ch.bookId].push(ch.chapter);
  }
  return map;
}
