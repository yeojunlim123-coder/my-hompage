"use client";
import React, { useMemo, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/Icons";

type Item = { hebrew: string; meaning: string };
type Lesson = { number: number; title: string; items: Item[] };
const raw: [number,string,string][] = [
[13,"동사의 단순형, 완료, 와우 접속사, 종지형",`דָּוִד|다윗;מִרְיָם|미리암;מִלְחָמָה (f.)|전쟁;מִצְרַיִם|애굽;שְׁבִיעִי|일곱째;יְהוֹנָתָן|요나단;יִשְׂרָאֵל|이스라엘;בְּהֵמָה (f.)|소, 가축;מִצְרַיְמָה|애굽으로;צָעַק / זָעַק|부르짖다;מֹשֶׁה|모세;יְהוּדָה (f.)|유다;יַבָּשָׁה (f.)|마른 땅;אָדָם|사람;שָׁבַת|쉬다;סֵפֶר|책;רָאָה|보다;מָכַר|팔다;שָׁמַר|지키다;כָּתַב|기록하다;שָׁפַט|재판하다;מְעַט|조금;מָשַׁל|지배하다;הֵן / הִנֵּה|보라;מָחָה|파괴하다, 멸절시키다`],
[14,"비분리 전치사",`קָטָן, קָטֹן|작은;עֵץ|나무;גַּן|동산, 정원;אֲדָמָה (f.)|땅, 토지;חֲמוֹר|나귀;אֲרִי|사자;שְׁמוּעָה (f.)|소문;מָשַׁל (בְּ)|~을 다스리다;רָשָׁע|악한;מָקוֹם|장소;מְלָאכָה (f.)|일;דָּם|피;כָּתַב|기록하다;אָכַל|먹다;קָרָא (לְ)|~이라고 일컫다;קָרָא|부르다, 낭독하다;בָּרַח|도망하다;נָתַן|주다;שָׂרַף|불태우다;עַד|~까지;אֵשׁ (f.)|불;כִּי|for, because, that;הָיָה|되다, 이다`],
[16,"연계형, 격어미",`צָפוֹן (f.)|북쪽;יְאֹר|강, 나일;אֶבְיוֹן|가난한;רוּחַ (f.)|바람, 영;מַלְכָּה (f.)|여왕;יְשׁוּעָה (f.)|구원, 해방;נִשְׁבָּר|상한, 깨어진;עִיר (f.)|도시, 성;תּוֹרָה (f.)|율법, 가르침;מַתָּן|선물(집합명사);בָּשָׂר|살;בַּת (f.)|딸;חַיִל|용맹, 힘, 군대;אַרְבַּע|넷;יָרַד|내려가다;שְׁאוֹל (f.)|스올, 지하세계;נָטָה|펴다;הָלַךְ|걷다;בָּטַח (בְּ)|~을 믿다;מִצְוָה (f.)|명령;שָׁבַר|깨뜨리다`],
[17,"제1곡용, 케티브와 케레",`זָכָר|남성, 수컷;דָּבָר|말;קָצֵר|짧은;מָאוֹר (m., pl. מְאוֹרוֹת)|발광체;תָּמִים|완전한;שָׂפָה (f.)|입술, 물가;מָשָׁל|잠언;כָּבֵד|무거운;קָדוֹשׁ|거룩한;בְּרָכָה (f.)|복;נָבִיא|예언자;בָּרִיא|살찐;נְקָמָה (f.)|복수(復讐);נְבֵלָה (f.)|시체;שְׁנַיִם|둘;חוֹל|모래;אָסַף|모으다;נָשָׂא|들어올리다;יָם|바다;יִצְחָק|이삭;יַעֲקֹב|야곱;לָמָּה|왜?;שָׁם|거기에;עֵשָׂו|에서;עֵצָה (f.)|조언`],
[18,"대명접미사",`לוֹט|롯;שְׁמוּאֵל|사무엘;שְׁלֹמֹה|솔로몬;אֶפְרַיִם|에브라임;טוּב|좋은 것, 선;חוֹמָה (f.)|담;בֵּן (pl. בָּנִים)|아들;דֶּלֶת (f.)|문;סָגַר|닫다;פֶּתַח|열린 곳, 문;בְּרִית (f.)|계약;אֲרוֹן (הָאָרוֹן)|궤, 방주;זִכָּרוֹן|기념;חֶסֶד|자비, 인자;עוֹלָם|오랜 세월, 연대;מֵעוֹלָם|옛부터;תְּפִלָּה (f.)|기도;מִשְׁפָּט|재판, 판결, 정의;רָשָׁע|악한;תָּמִיד|계속해서;כָּרַת|자르다;כָּרַת בְּרִית|계약을 맺다;יָרֵא|두려워하다;שָׂמַח|기뻐하다;עַד־עוֹלָם|영원히;עַל|~(위)에, 옆에;מַלְאָךְ|사자(使者);אֵת (אֶת־)|함께`],
[19,"동사의 단순형 미완료",`פָּקַד|살피다, 조사하다;רָדַף|쫓아가다;שְׁמוּאֵל|사무엘;פָּקַד עַל|벌하다;שָׁכַח|잊다;יֵשׁ (יֶשׁ־)|있다;קָרָא|읽다, 낭독하다;עָמַד|서다;עָשַׁק|압제하다;סָמַךְ|기대다, 지지하다;דָּרַשׁ|찾다, 묻다;זָבַח|제물을 잡다;מִזְבֵּחַ|제단;כֹּפֶר|뇌물, 속전;שָׁכֵן|거(居)하다;חֶסֶד (pl. חֲסָדִים)|자비, 인애;שׁוֹר|황소;כֹּהֵן|제사장;הֵנָּה|여기(로);שְׁנַיִם (연계형 שְׁנֵי)|둘;מְאוּמָה|어느 것(부정어 뒤에서);עוֹד|아직, 또;פֹּה|여기;חֻקָּה|율례;אֵיךְ|어떻게?`],
[20,"명령법, 부정사, 분사",`שָׁפַט|재판하다;גָּנַב|훔치다;רָמַשׂ|기다;שֹׁפֵט (분사)|재판관;שָׁמַר|지키다;אִיזֶבֶל|이세벨;שָׁבַר|(곡물을) 사다;שֹׁמֵר (분사)|파수꾼;דְּבוֹרָה|드보라;חָלַם|꿈꾸다;מָצָא|발견하다;תָּמָר|종려나무;קָבַר|파묻다;אָכַל|먹다;קֶבֶר|무덤;אֲבִימֶלֶךְ|아비멜렉;אֹכֶל|음식;תָּמִים|완전한;חָדַל|중단하다;צָבָא (연계형 צְבָא)|군대, 병역, 천군;פָּעַל (운문체)|행하다;אֱמֶת (f.)|믿음, 진리;לָשׁוֹן|혀;מֵאָה (f.)|백;שֻׁלְחָן|상(床);גּוֹי|민족, 나라;עֵת (f.)|때;דֹּבֵר (분사)|말하는;קָבַץ|모으다;עַל|~때문에;כִּסֵּא|보좌;עַתָּה|지금;תַּחַת|~아래에;הַכַּרְמֶל|갈멜`],
[21,"행동사와 태동사",`קָדַשׁ|거룩하다;יָרֵא|두려워하다 / 두려워하는;קָדוֹשׁ|거룩한;יָכֹל|할 수 있다;קָטֹן|작다, 작은;מָתֹק|달콤하다;גָּדַל|크다, 커지다;זָקֵן|늙다;לָמַד|배우다;רָעֵב|굶주리다;חָפֵץ|기뻐하다;שָׁפֵל|낮다, 낮아진;צָדַק|의롭다;לֶחֶם|떡, 빵;מָלֵא|가득차다;קָרַב (대격을 취함)|다가가다;רִנָּה (f.)|외침;שׁוֹפָר|뿔, 나팔;זֵכֶר|기억;חָכְמָה|지혜;רָקֵב|썩다;חַיִּים (pl.)|삶, 생명;מַר|쓴;לְמַעַן|~하기 위해서`],
[22,"지시법, 청유법, 와우 연속법",`חָיָה|살다;תְּבוּאָה|소출, 소득;יָרַשׁ|소유하다, 물려받다;שָׂרַף|불사르다;אָמַר בִּלְבָבוֹ|속으로 말하다;שָׂרָה|사라;חַיִל|부(富), 힘, 군대;חָשַׁב|생각하다;חֵת|헷;שָׂבַע|만족하다;קָצַף|분노하다;בְּנֵי־חֵת|헷 족속;לָכַד|(포로로) 잡다;בְּכֹרָה|장자권;הֲלֹם|여기로;זָרַע|뿌리다;זֶרַע|씨;קֹדֶשׁ|거룩;שָׁלַח|보내다, (손을) 뻗다;עֹצֶם / גְּבוּרָה|힘;בּוֹר|구덩이, 웅덩이;מוֹאָב|모압;עֵד|증인;הֲ־|의문사;אִם|만약에;פֶּן|~하지 않도록;בֵּין|사이, between;מַעֲלָל|행위, 실행;כְּ־ ... כְּ־ (כֵּן)|~은 ~과 같다`],
[24,"단순 재귀 - 니팔",`מָלֵא|가득차다 / (Ni.) 채워지다;מָלַט|(Ni.) 도피하다;מֵת|죽은;יָצָא|나가다;שָׁעַן|(Ni.) 기대다;חָמָס|포학;בָּבֶל|바빌론;נוּס|달아나다;גָּרַשׁ|(Pi.) 쫓아내다;לָחַם|(Ni.) 싸우다;נָחַם|(Ni. נִחַם) 후회하다;סָתַר|(Ni.) 자신을 숨기다, 숨겨지다;שָׁחַת|(Ni. נִשְׁחַת) 부패되다;רִשְׁעָה|악함;שָׁקַל|(무게를) 달다;מָצָא|발견하다;זְרוֹעַ (f.)|팔;בִּינָה (f.)|지혜, 총명;פַּח|새그물, 올무`]
];
const lessons: Lesson[] = raw.map(([number,title,data])=>({number,title,items:data.split(";").map(x=>{const i=x.indexOf("|");return {hebrew:x.slice(0,i),meaning:x.slice(i+1)}})}));
const transliteration = (word: string) => {
 const source=word.replace(/\\([^)]*\\)/g,"").replace(/[־]/g," ").trim();
 const consonants:Record<string,string>={א:"",ב:"b",ג:"g",ד:"d",ה:"h",ו:"v",ז:"z",ח:"ch",ט:"t",י:"y",כ:"kh",ך:"kh",ל:"l",מ:"m",ם:"m",נ:"n",ן:"n",ס:"s",ע:"",פ:"p",ף:"p",צ:"ts",ץ:"ts",ק:"q",ר:"r",ש:"sh",ת:"t"};
 const vowels:Record<string,string>={"ַ":"a","ָ":"a","ֶ":"e","ֵ":"e","ִ":"i","ֹ":"o","ֻ":"u","ְ":"e","ֱ":"e","ֲ":"a","ֳ":"o"};
 let out="";
 for(let i=0;i<source.length;i++){
  const c=source[i];
  if(c===" "){out+=" ";continue;}
  if(c==="ׁ"){out=out.slice(0,-2)+"sh";continue;}
  if(c==="ׂ"){out=out.slice(0,-2)+"s";continue;}
  if(consonants[c]!==undefined){
   // Vav and yod can function as vowel letters after a vowel.
   if(c==="ו" && i>0 && /[ָֹֻ]/.test(source[i-1])) continue;
   if(c==="י" && i>0 && /[ִֵֶ]/.test(source[i-1])) continue;
   out+=consonants[c];continue;
  }
  if(vowels[c]!==undefined){out+=vowels[c];continue;}
  if(c==="ּ"||c==="ֿ"||c==="ׇ"||/[\\u0591-\\u05AF]/.test(c)) continue;
 }
 return out.replace(/(.)\\1+/g,"$1").trim();
};
const isNoun = (item:Item) => {
 const m=item.meaning;
 if(/^(~|for,|because|that|between)/.test(m)) return false;
 if(/^(작은|짧은|완전한|거룩한|악한|살찐|무거운|좋은|상한|깨어진|가난한|남성|달콤한|늙은|낮은|낮아진|쓴|두려워하는)/.test(m)) return false;
 if(/^(부르짖다|쉬다|보다|팔다|지키다|기록하다|재판하다|지배하다|파괴하다|먹다|다스리다|일컫다|부르다|도망하다|주다|불태우다|되다|이다|내려가다|펴다|걷다|믿다|깨뜨리다|모으다|들어올리다|닫다|자르다|맺다|두려워하다|기뻐하다|살피다|조사하다|쫓아가다|벌하다|잊다|읽다|낭독하다|서다|압제하다|기대다|지지하다|찾다|묻다|제물을 잡다|거하다|훔치다|기다|꿈꾸다|발견하다|파묻다|중단하다|행하다|말하다|거룩하다|할 수 있다|작다|커지다|배우다|굶주리다|기뻐하다|의롭다|가득차다|다가가다|썩다|살다|소유하다|물려받다|생각하다|만족하다|분노하다|잡다|뿌리다|보내다|뻗다|달아나다|쫓아내다|싸우다|후회하다|숨기다|숨겨지다|부패되다|달다)$/.test(m)) return false;
 if(/^(~까지|~(위)에|~때문에|~아래에|~하기 위해서|~하지 않도록|~이라고)/.test(m)) return false;
 return true;
};
export default function HebrewLessonLexicon({onClose}:{onClose:()=>void}) {
 const [query,setQuery]=useState("");
 const allItems=useMemo(()=>lessons.flatMap(l=>l.items).filter(isNoun),[]);
 const filtered=useMemo(()=>allItems.filter(i=>[i.hebrew,i.meaning,transliteration(i.hebrew)].join(" ").toLowerCase().includes(query.trim().toLowerCase())),[allItems,query]);
 const groups=[{category:"명사형 어휘",items:filtered}];
 const total=filtered.length;
 return <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="성서 히브리어 어휘사전"><div className="modal-panel greek-lexicon-panel" onClick={e=>e.stopPropagation()}>
 <div className="modal-header"><div><h2>부록 · 성서 히브리어 어휘사전</h2><p className="greek-lexicon-subtitle">명사형 어휘만 수록</p></div><button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기"><CloseIcon/></button></div>
 <div className="modal-body greek-lexicon-body"><div className="greek-lexicon-intro"><strong>읽기 안내</strong><p>히브리어 명사형 어휘를 중심으로 정리했습니다. 영어 알파벳으로 표기한 발음 음역과 한국어 뜻을 함께 표시합니다.</p></div>
 <label className="greek-lexicon-search"><SearchIcon size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="히브리어 · 영어 음역 · 뜻으로 검색"/></label>
 <div className="greek-lexicon-count">{total}개 어휘</div><div className="greek-lexicon-list">{groups.map(group=><section className="greek-lexicon-entry" key={group.category}><div className="greek-lexicon-entry-head"><div><h3>{group.category}</h3></div><span className="greek-lexicon-category">{group.items.length}개</span></div><div className="hebrew-vocab-grid">{group.items.map((item,i)=><div className="hebrew-vocab-row" key={group.category+"-"+i}><strong lang="he" dir="rtl">{item.hebrew}</strong><span><b>{transliteration(item.hebrew)}</b> · {item.meaning}</span></div>)}</div></section>)}</div></div></div></div>;
}
