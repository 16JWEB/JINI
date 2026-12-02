(function(){
"use strict";
const root=document.getElementById("english-game-root"), section=document.getElementById("english-game-section");
if(!root||!section)return;
const KEY="jini-english-game-v1", DAY=86400000, levels=["초등","중등","고등"], ENGLISH_LOCALE="en-US";
const modes=[
["word","📘","단어 뜻 맞히기","영어 단어의 한국어 뜻 선택"],
["expression","💬","필수 표현 맞히기","필수 영어 표현 500개의 뜻과 예문 연습"],
["listen","🎧","듣고 단어 맞히기","미국식 발음을 듣고 선택"],
["spelling","🔤","철자 완성하기","한국어 뜻을 보고 철자 입력"],
["sentence","🧩","문장 완성하기","4개 보기에서 선택하거나 철자를 입력해요"],
["speaking","🎙️","발음·회화 챌린지","회화 선택과 직접 따라 말하기"],
["review","📝","오답 복습","틀린 문제를 다시 풀어 봐요"],
["remind","🔁","리마인드","전에 맞혔던 문제 다시 풀기 · 0 XP"]];
const dialogues=[
["초등","카페","What would you like to drink?","I'd like some water, please.","물 좀 주세요.","I'd like a sandwich.","I had coffee yesterday.","I usually eat breakfast at home."],
["초등","학교","Can I borrow your pencil?","Sure. Here you go.","물론이야. 여기 있어.","I left my notebook at home.","I finished my homework yesterday.","I need to sharpen my pencil."],
["초등","인사","How was your weekend?","It was great!","정말 좋았어!","I'm free next weekend.","We're meeting at five.","I usually work on Mondays."],
["초등","식당","Would you like anything else?","No, that's all. Thank you.","아니요, 이게 전부예요. 감사합니다.","The food was spicy.","I had lunch already.","We arrived around noon."],
["초등","길 찾기","Where is the station?","It's next to the bank.","은행 옆에 있어요.","I'm taking the train home.","The train leaves at six.","I bought a ticket yesterday."],
["중등","약속","I'm running a little late.","No problem. Take your time.","괜찮아요. 천천히 오세요.","I usually get up early.","The meeting starts at ten.","I finished my work yesterday."],
["중등","직장","Could you send it by Friday?","Sure, I'll send it by then.","금요일까지 보내 드릴게요.","I wrote the report yesterday.","I have a meeting at two.","The office closes early on Friday."],
["중등","호텔","Is breakfast included?","Yes, it's included in the rate.","네, 숙박 요금에 포함되어 있어요.","I checked in this morning.","My flight arrived on time.","The restaurant opens at seven."],
["중등","회의","Could you explain that again?","Of course. Let me clarify.","물론이죠. 다시 설명할게요.","We met last week.","I agree with the proposal.","The files are in the shared folder."],
["중등","상점","Do you have this in a smaller size?","Let me check for you.","확인해 드릴게요.","I bought these last month.","The blue one looks nice.","I'm looking for a jacket."],
["고등","회의","What do you think about the proposal?","It has potential, but we need more details.","가능성은 있지만 세부 사항을 보완해야 해요.","I read it yesterday.","I work with the design team.","The meeting starts at nine."],
["고등","업무","Could we reschedule the meeting?","Certainly. What time works for you?","물론이죠. 몇 시가 편하세요?","We talked about it last week.","I have another appointment today.","I'll send the agenda tomorrow."],
["고등","의견","I see your point, but I disagree.","I'd like to understand your reasoning.","그렇게 생각하시는 이유를 듣고 싶어요.","We met at the conference.","I'll check the schedule.","The presentation was helpful."],
["고등","문제 해결","We need a practical solution.","Let's prioritize the urgent issues.","긴급한 문제부터 해결해 봅시다.","I emailed the report.","We have a meeting tomorrow.","The deadline is Friday."],
["고등","전화","There seems to be a misunderstanding.","Let's go over the details together.","세부 사항을 함께 확인해 봅시다.","The call started late.","I spoke with the manager.","The report was sent yesterday."]];
const phrases=[
["초등","Can you help me?","도와주실 수 있나요?"],["초등","Thank you very much.","정말 감사합니다."],["초등","Where is the bathroom?","화장실이 어디예요?"],["초등","Have a nice day!","좋은 하루 보내세요!"],
["중등","Could you say that again?","다시 말씀해 주시겠어요?"],["중등","I'm looking forward to it.","기대하고 있어요."],["중등","Let me think about it.","생각해 볼게요."],["중등","I haven't decided yet.","아직 결정하지 않았어요."],
["고등","I'd appreciate your feedback.","의견을 주시면 감사하겠습니다."],["고등","Could you elaborate on that?","좀 더 자세히 설명해 주시겠어요?"],["고등","I understand your concerns.","걱정하시는 부분을 이해해요."],["고등","Let's consider another approach.","다른 방법을 고려해 봅시다."]];
const words=(window.WORDS||[]).filter(w=>w&&levels.includes(w.level)&&/^[a-z][a-z' -]*$/i.test(w.word||"")&&String(w.meaning||"").trim());
const vocabularyById=new Map(words.map(w=>[w.level+":"+w.word,w]));
const essentialExpressions=(window.JINI_ESSENTIAL_EXPRESSIONS||[]).filter(item=>
 item&&Number.isInteger(item.id)&&item.phrase&&item.meaning&&item.example&&item.translation);
let level="초등", count=10, game=null, active=false, status="", heard="", recognition=null, recorder=null, stream=null, audioUrl=null, recording=false;
let wordRepeatTimer=null, wordRepeatToken=0, recordingToken=0;
let memory={xp:0,tries:0,correct:0,items:{}};
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&saved.items)memory=Object.assign(memory,saved);}catch(e){}
function esc(x){return String(x==null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function btn(label,action,cls,attrs){return '<button type="button" class="eg-btn '+(cls||"")+'" data-eg="'+action+'" '+(attrs||"")+'>'+label+'</button>';}
function random(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function clean(t){return String(t||"").toLowerCase().trim().replace(/[\s.,!?'"’]/g,"");}
// Quiz-only safeguards: never change the vocabulary or stored question IDs.
function stripNotes(value){
 let plain=String(value||"");let previous;
 do{previous=plain;plain=plain.replace(/\([^()]*\)|（[^（）]*）/g," ");}while(plain!==previous);
 return plain.replace(/\s+/g," ").trim();
}
const meaningCache=new WeakMap();
function meaning(w){if(!meaningCache.has(w))meaningCache.set(w,stripNotes(w.meaning).split(/[,;]/)[0].trim()||String(w.meaning||"").trim());return meaningCache.get(w);}
function compactGloss(value){return String(value||"").normalize("NFC").toLowerCase().replace(/[^가-힣a-z0-9]/g,"");}
const glossCache=new WeakMap();
function glosses(w){
 if(glossCache.has(w))return glossCache.get(w);
 const raw=[w.meaning,...(w.otherSenses||[]).map(s=>s.meaning)];
 // Ignore prose comparing other English headwords; it is not a definition.
 const values=raw.flatMap(s=>stripNotes(s).split(/[,;·\/]/)).map(s=>s.trim()).filter(s=>s&&!/[a-z]{2,}/i.test(s));
 const keys=[...new Set([meaning(w),...values].map(compactGloss).filter(Boolean))];
 glossCache.set(w,keys);return keys;
}
const synonymGroups=[
 "big large huge enormous gigantic immense massive vast",
 "small little tiny miniature slight",
 "good nice fine excellent great superb wonderful outstanding",
 "bad poor terrible awful horrible dreadful",
 "happy glad pleased delighted joyful cheerful",
 "sad unhappy sorrowful miserable depressed",
 "fast quick rapid swift speedy",
 "slow sluggish",
 "easy simple effortless",
 "hard difficult tough challenging",
 "start begin commence initiate launch",
 "end finish complete conclude terminate",
 "buy purchase acquire",
 "sell vend",
 "see look watch view observe notice perceive",
 "hear listen",
 "say tell speak talk utter",
 "ask inquire request",
 "answer reply respond",
 "help assist aid support",
 "get obtain acquire gain receive",
 "accept receive take",
 "allow permit authorize enable",
 "forbid prohibit ban prevent",
 "choose select pick opt",
 "make create produce manufacture generate",
 "build construct establish",
 "fix repair mend restore",
 "change alter modify transform",
 "increase grow rise expand enlarge",
 "decrease decline diminish reduce lessen shrink",
 "keep retain preserve maintain",
 "leave depart exit quit",
 "arrive reach",
 "find discover detect locate",
 "understand comprehend grasp",
 "think consider ponder contemplate",
 "know realize recognize",
 "learn study",
 "teach instruct educate train",
 "show demonstrate display reveal illustrate",
 "explain clarify interpret",
 "describe depict portray",
 "important significant major crucial critical essential vital fundamental",
 "necessary essential required indispensable",
 "accurate precise exact correct",
 "effective efficient",
 "reliable dependable trustworthy credible",
 "valid legitimate sound",
 "possible feasible plausible probable likely",
 "common ordinary usual typical normal",
 "different distinct separate discrete",
 "similar alike analogous equivalent comparable",
 "true real genuine authentic",
 "false fake artificial",
 "modern current contemporary recent",
 "old ancient former previous",
 "quickly rapidly swiftly",
 "always constantly continually",
 "sometimes occasionally",
 "because since as",
 "therefore thus hence consequently",
 "however nevertheless nonetheless",
 "purpose aim goal objective target",
 "reason cause motive",
 "result outcome consequence effect",
 "problem issue difficulty obstacle barrier",
 "idea concept notion thought",
 "method way approach technique procedure",
 "chance opportunity possibility",
 "job work occupation profession career",
 "home house residence dwelling",
 "money cash funds",
 "cost expense expenditure",
 "refund reimbursement repayment",
 "earn gain make",
 "allow enable let",
 "return refund repay",
 "answer solution response",
 "consider regard deem",
 "determine decide resolve",
 "obtain procure secure",
 "doubt question suspect",
 "think believe suppose assume",
 "wish hope desire want",
 "tell inform notify",
 "use utilize employ apply",
 "save conserve preserve",
 "protect defend guard",
 "beautiful pretty lovely attractive",
 "angry mad furious",
 "scared afraid frightened fearful",
 "tired exhausted weary",
 "rich wealthy affluent",
 "cheap inexpensive affordable",
 "expensive costly",
 "empty vacant",
 "full complete",
 "close shut",
 "open unlock",
 "carry bring transport",
 "send deliver transmit",
 "travel journey trip",
 "talk conversation discussion",
 "noise sound",
 "mistake error fault",
 "danger risk hazard",
 "plan scheme strategy",
 "rule regulation policy",
 "choice option alternative",
 "advantage benefit merit",
 "drawback disadvantage limitation",
 "difference distinction contrast",
 "part portion section segment",
 "whole entire total",
 "often frequently",
 "rarely seldom",
 "nearly almost",
 "especially particularly",
 "just only merely",
 "perhaps maybe possibly",
 "fortunately luckily",
 "actually really indeed",
 "essential fundamental basic",
 "specific particular",
 "sufficient enough adequate",
 "various diverse different",
 "genuine authentic real",
 "adapt adjust accommodate",
 "predict forecast anticipate",
 "confirm verify validate",
 "deny reject refute",
 "exacerbate aggravate worsen",
 "proliferate multiply spread",
 "persuade convince",
 "invoke cite quote",
 "evoke elicit arouse",
 "evaluate assess appraise",
 "observe monitor watch",
 "replace supersede substitute",
 "represent symbolize stand",
 "perceive sense notice",
 "coherent logical consistent",
 "comprehensive extensive broad",
 "conclusive definitive decisive",
 "recurrent recurring repeated",
 "inherent intrinsic innate",
 "substantial considerable significant",
 "plausible credible believable",
 "overwhelmed overloaded",
 "suspect doubt",
 "evidence proof",
 "research study investigation",
 "data information",
 "measure assess evaluate estimate",
 "examine inspect scrutinize investigate",
 "improve enhance strengthen boost",
 "prevent inhibit impede hinder obstruct",
 "reduce mitigate alleviate ease",
 "support underpin uphold sustain",
 "undermine weaken",
 "continue persist perpetuate",
 "obvious apparent evident clear explicit",
 "implicit tacit",
 "ambiguous vague unclear obscure",
 "systematic methodical organized",
 "theoretical hypothetical conceptual"
];
synonymGroups.push("traffic congestion|traffic jam".split("|"));
const synonymIndex=new Map();
synonymGroups.forEach((group,i)=>(Array.isArray(group)?group:group.split(" ")).forEach(word=>{
 if(!synonymIndex.has(word))synonymIndex.set(word,new Set());
 synonymIndex.get(word).add(i);
}));
function relatedWords(a,b){
 const x=synonymIndex.get(a.word.toLowerCase()),y=synonymIndex.get(b.word.toLowerCase());
 return !!(x&&y&&[...x].some(i=>y.has(i)));
}
function overlappingGloss(a,b){
 return glosses(a).some(x=>glosses(b).some(y=>x===y||
  (Math.min(x.length,y.length)>=2&&(x.includes(y)||y.includes(x)))));
}
function semanticCollision(a,b){return relatedWords(a,b)||overlappingGloss(a,b);}
const ipaCache=new WeakMap();
function normalizedIpa(w){
 if(!ipaCache.has(w))ipaCache.set(w,String(w.ipa||"").normalize("NFC").replace(/[\/\[\]ˈˌ.\s]/g,"").replace(/ɡ/g,"g"));
 return ipaCache.get(w);
}
const soundGroups=["to too two","there their they're","hear here","see sea","right write rite","one won","no know","new knew","buy by bye","for four fore","be bee","weather whether","which witch","week weak","meet meat","peace piece","pair pear pare","flower flour","night knight","whole hole","son sun","dear deer","bare bear","brake break","blue blew","mail male","road rode","tail tale","wait weight","way weigh","wood would","hour our","plain plane","principal principle","stationary stationery","discrete discreet","allowed aloud","past passed","read red","read reed","lead led","close clothes","rose rows","sew so sow","sight site cite","serial cereal","steal steel","sale sail","soul sole","role roll","threw through","desert dessert"];
const soundIndex=new Map();
soundGroups.forEach((group,i)=>group.split(" ").forEach(word=>{
 if(!soundIndex.has(word))soundIndex.set(word,new Set());soundIndex.get(word).add(i);
}));
function audioCollision(a,b){
 const x=soundIndex.get(a.word.toLowerCase()),y=soundIndex.get(b.word.toLowerCase());
 const p=normalizedIpa(a),q=normalizedIpa(b);
 return (!!p&&p===q)||!!(x&&y&&[...x].some(i=>y.has(i)));
}
function distinctText(a,b){return compactGloss(a)!==compactGloss(b);}
function wordCount(s){return String(s||"").trim().split(/\s+/).length;}
function articleSound(w){
 const sound=normalizedIpa(w);
 if(sound)return /^[æɑɒɔɛɜəɪʊʌaeiouɚɝ]/.test(sound)?"an":"a";
 return null;
}
function phoneticSimilarity(a,b){
 const p=normalizedIpa(a),q=normalizedIpa(b);
 if(!p||!q)return 0;
 const pairs=new Set(Array.from({length:Math.max(0,p.length-1)},(_,i)=>p.slice(i,i+2)));
 let shared=0;for(let i=0;i<q.length-1;i++)if(pairs.has(q.slice(i,i+2)))shared++;
 return (p[0]===q[0]?2:0)+Math.min(3,shared);
}
function rankDistractors(w,group,mode,article){
 const answer=mode==="word"?meaning(w):w.word;
 const viable=group.filter(other=>compactGloss(other.word)!==compactGloss(w.word)&&distinctText(answer,mode==="word"?meaning(other):other.word)&&
   (mode==="listen"?!audioCollision(w,other):!semanticCollision(w,other))&&
   (mode!=="sentence"||(other.partOfSpeech===w.partOfSpeech&&(!article||articleSound(other)===article))));
 // Shuffle before stable sorting: same-quality candidates remain randomized.
 return random(viable).map(other=>{
  const candidate=mode==="word"?meaning(other):other.word;
  const samePos=w.partOfSpeech===other.partOfSpeech;
  const distance=Math.abs(wordCount(w.word)-wordCount(other.word));
  const length=Math.abs(answer.length-candidate.length);
  return {other,score:(samePos?(w.level==="초등"?4:12):0)+(distance===0?4:0)+Math.max(0,4-length/2)+(mode==="listen"?phoneticSimilarity(w,other)*(w.level==="고등"?2:1):0)};
 }).sort((a,b)=>b.score-a.score).map(x=>x.other);
}
function vocabularyOptions(w,group,mode,article){
 const answer=mode==="word"?meaning(w):w.word;
 const chosen=[];
 for(const other of rankDistractors(w,group,mode,article)){
  const value=mode==="word"?meaning(other):other.word;
  if(!value||chosen.some(x=>!distinctText(value,mode==="word"?meaning(x):x.word)))continue;
  // For meaning quizzes, don't include two equivalent distractor labels either.
  if(mode==="word"&&chosen.some(x=>semanticCollision(x,other)))continue;
  if(mode==="listen"&&chosen.some(x=>audioCollision(x,other)))continue;
  chosen.push(other);if(chosen.length===3)break;
 }
 return chosen.length===3?random([answer,...chosen.map(x=>mode==="word"?meaning(x):x.word)]):null;
}
function currentVocabularyQuestion(id,group){
 const parts=/^(word|listen|spelling|sentence):([^:]+):([^:]+)$/.exec(id||"");
 if(!parts)return undefined;
 const w=vocabularyById.get(parts[2]+":"+parts[3]);
 if(!w)return null;
 return parts[1]==="spelling"?spelling(w):parts[1]==="sentence"?sentence(w,group):wordQuestion(w,parts[1],group);
}
function takeQuestions(items,make,limit){
 const questions=[];
 for(const item of items){const q=make(item);if(q)questions.push(q);if(questions.length>=limit)break;}
 return questions;
}
const levelPools=new Map(levels.map(l=>[l,words.filter(w=>w.level===l)]));
function pool(){return levelPools.get(level)||[];}
function options(right,arr){const found=new Set([right]);const other=random(arr).filter(t=>{if(!t||found.has(t))return false;found.add(t);return true;}).slice(0,3);return other.length===3?random([right].concat(other)):null;}
function wordQuestion(w,mode,group){
 const answer=mode==="word"?meaning(w):w.word;
 const choices=vocabularyOptions(w,group,mode);
 if(!choices||choices.length!==4||new Set(choices.map(compactGloss)).size!==4||choices.filter(x=>x===answer).length!==1)return null;
 return {id:mode+":"+w.level+":"+w.word,mode,kind:"choice",title:mode==="word"?w.word:"🎧 영어 소리를 들어 보세요",prompt:mode==="word"?"이 단어의 대표 뜻으로 알맞은 것을 고르세요.":"소리를 듣고 올바른 영어 단어를 고르세요.",answer,options:choices,voice:w.word,explanation:w.word+" — "+w.meaning,example:w.exampleReviewed?w.example:"",exampleKo:w.exampleReviewed?w.exampleKo:"",ipa:w.ipa||""};
}
function expressionQuestion(item){
 const answer=compactGloss(item.meaning);
 const candidates=essentialExpressions.filter(entry=>{
  if(entry.id===item.id)return false;
  const candidate=compactGloss(entry.meaning);
  if(!candidate||candidate===answer||candidate.includes(answer)||answer.includes(candidate))return false;
  const a=new Set(String(item.meaning).match(/[가-힣]{2,}/g)||[]);
  const b=new Set(String(entry.meaning).match(/[가-힣]{2,}/g)||[]);
  const shared=[...a].filter(x=>b.has(x)).length;
  return !Math.min(a.size,b.size)||shared/Math.min(a.size,b.size)<.6;
 });
 const ranked=random(candidates).sort((a,b)=>Number(b.category===item.category)-Number(a.category===item.category));
 const chosen=[];
 for(const entry of ranked){
  const key=compactGloss(entry.meaning);
  if(chosen.some(other=>{const k=compactGloss(other.meaning);return k===key||k.includes(key)||key.includes(k);}))continue;
  chosen.push(entry);if(chosen.length===3)break;
 }
 const choices=chosen.length===3?random([item.meaning,...chosen.map(entry=>entry.meaning)]):null;
 if(!choices)return null;
 return {id:"expression:"+item.id,mode:"expression",kind:"choice",
  title:item.phrase,prompt:"["+item.category+"] 영어 표현의 뜻을 고르세요.",
  answer:item.meaning,options:choices,voice:item.phrase,
  explanation:item.phrase+" — "+item.meaning,
  example:item.example,exampleKo:item.translation};
}
function spellingSignature(word){return String(word).normalize("NFC").toLowerCase().split(/\s+/).map(part=>Array.from(part).sort().join("")).join(" ");}
const spellingBuckets=new Map();
for(const item of words){const key=spellingSignature(item.word);if(!spellingBuckets.has(key))spellingBuckets.set(key,[]);spellingBuckets.get(key).push(item);}
function spelling(w){const signature=spellingSignature(w.word);const ambiguous=(spellingBuckets.get(signature)||[]).some(other=>other.word!==w.word&&semanticCollision(w,other));if(ambiguous)return null;return {id:"spelling:"+w.level+":"+w.word,mode:"spelling",kind:"input",title:meaning(w),prompt:"한국어 뜻과 섞인 철자를 모두 만족하는 영어 단어를 입력하세요.",answer:w.word,voice:w.word,hint:w.word.split(/\s+/).map(part=>random(part.split("")).join(" · ")).join("  /  "),explanation:w.word+" — "+w.meaning,example:w.exampleReviewed?w.example:"",exampleKo:w.exampleReviewed?w.exampleKo:""};}
// Reviewed contrast items; exact surface form is graded but the ID stays the headword.
const contrastCloze=new Map([["go","Yesterday, we ______ to the library by bus and then walked home.","went",["came","drove","walked"],"어제 우리는 버스를 타고 도서관에 갔고 그 뒤 걸어서 집에 돌아왔다.","go의 과거형은 went이다. by bus는 이동 수단을 나타낸다."],["buy","At the market, I ______ three apples and paid two dollars.","bought",["sold","found","picked"],"시장에서 사과 세 개를 샀고 2달러를 지불했다.","buy의 과거형은 bought이다. paid가 구매 상황을 뒷받침한다."],["write","She ______ her name at the top of the page yesterday.","wrote",["read","said","heard"],"그녀는 어제 페이지 맨 위에 자신의 이름을 썼다.","write의 과거형은 wrote이다."],["see","From the hill, we ______ a rainbow in the distance.","saw",["heard","tasted","touched"],"언덕에서 우리는 멀리 무지개를 보았다.","see의 과거형은 saw이다. 여기서는 시각적 지각을 뜻한다."],["give","He ______ me his old bicycle as a gift last week.","gave",["lent","sold","showed"],"그는 지난주 낡은 자전거를 나에게 선물로 주었다.","give의 과거형은 gave이다. as a gift는 대가 없이 주었다는 단서이다."],["take","She ______ the medicine after breakfast yesterday.","took",["made","sold","found"],"그녀는 어제 아침 식사 후 약을 복용했다.","take의 과거형은 took이다. take medicine은 약을 복용하다라는 연어이다."],["run","He ______ five kilometers in the park yesterday morning, jogging the entire distance on foot.","ran",["drove","swam","flew"],"그는 어제 아침 공원에서 5킬로미터 전 구간을 가볍게 달렸다.","run의 과거형은 ran이다."],["study","Nora ______ for her final exam last night by reviewing her notes and memorizing key terms.","studied",["registered","waited","packed"],"노라는 어젯밤 필기를 복습하고 핵심 용어를 외우며 기말고사 공부를 했다.","study는 자음+y로 끝나므로 과거형은 studied이다."],["receive","We ______ the confirmation email this morning, but have not replied yet.","received",["sent","deleted","forwarded"],"우리는 오늘 아침 확인 이메일을 받았지만 아직 답장하지 않았다.","receive는 받는 행위이다. 과거형은 received이다."],["permit","Flash photography is strictly forbidden: the museum does not ______ it inside the gallery.","permit",["require","recommend","encourage"],"플래시 촬영은 엄격히 금지되어 있다. 박물관은 전시실 안에서 이를 허용하지 않는다.","permit은 목적어로 명사나 동명사를 취할 수 있다."],["accept","After reviewing the contract, she decided to ______ the job offer and agreed to start on Monday.","accept",["reject","withdraw","ignore"],"그녀는 계약서를 검토한 후 일자리 제안을 수락하고 월요일에 일을 시작하기로 했다.","accept an offer는 제안을 수락하다이다."],["allow","The pass will ______ visitors to enter the garden twice.","allow",["force","require","remind"],"그 입장권은 방문객이 정원에 두 번 들어갈 수 있도록 허용한다.","allow + 목적어 + to부정사 문형이다."],["affect","Lack of sleep can ______ concentration during an exam.","affect",["measure","describe","predict"],"수면 부족은 시험 중 집중력에 영향을 미칠 수 있다.","affect는 영향을 미치다라는 타동사이다. effect는 보통 명사로 쓰인다."],["effect","The new policy had a positive ______ on attendance.","effect",["restriction","decision","report"],"새 정책은 출석률에 긍정적인 영향을 미쳤다.","have an effect on은 ~에 영향을 미치다이다."],["efficient","The new machine is more ______ because it produces the same output using less energy.","efficient",["expensive","fragile","complex"],"새 기계는 같은 생산량을 더 적은 에너지로 만들어 내므로 더 효율적이다.","efficient는 시간·자원 절약을 강조한다. effective는 목표 달성에 초점이 있다."],["effective","The treatment was ______: it achieved the intended result, although it was costly.","effective",["temporary","controversial","preliminary"],"그 치료는 비용이 많이 들었지만 의도한 결과를 달성했으므로 효과적이었다.","effective는 목표 달성에 초점이 있으며 비용 효율성을 보장하지 않는다."],["accurate","The reading was ______ because it closely matched the known reference value.","accurate",["arbitrary","ambiguous","hypothetical"],"측정값은 알려진 기준값과 매우 가까워 정확했다.","accuracy는 실제값 또는 기준값과의 근접성이다."],["precise","The repeated readings were ______, clustering tightly together despite being far from the reference value.","precise",["accurate","random","inconsistent"],"반복 측정값은 기준값과는 멀었지만 서로 매우 가까워 정밀했다.","precision은 반복 측정값 사이의 일치 정도이다. 이 문맥에서 accurate는 맞지 않는다."],["reliable","The instrument gave nearly identical readings each time, making the measurements ______ but not necessarily valid.","reliable",["arbitrary","anomalous","subjective"],"그 기기는 매번 거의 동일한 값을 보여 측정의 신뢰도가 높았지만 반드시 타당한 것은 아니었다.","reliable은 측정의 일관성을, valid는 사용 목적에 대한 타당성을 뜻한다."],["valid","A deductive argument is ______ if its premises cannot all be true while its conclusion is false.","valid",["invalid","irrelevant","subjective"],"연역 논증은 전제가 모두 참인데 결론이 거짓일 수 없다면 타당하다.","논리적 타당성은 전제 자체가 실제로 참인지와 구별된다."],["discrete","The number of students is a ______ variable because it takes separate integer values.","discrete",["continuous","subjective","hypothetical"],"학생 수는 서로 구분되는 정수 값을 취하므로 이산 변수이다.","discrete는 이산적인, continuous는 연속적인이라는 뜻이다."],["prioritize","The team must ______ safety over speed when selecting the equipment.","prioritize",["measure","ignore","question"],"팀은 장비를 선정할 때 속도보다 안전을 우선시해야 한다.","prioritize A over B는 B보다 A를 우선시하다이다."],["suspect","Investigators ______ that the figures were altered, but they have no proof yet.","suspect",["prove","confirm","deny"],"조사관들은 수치가 조작되었다고 의심하지만 아직 증거는 없다.","suspect that은 사실이라고 추정하거나 의심한다는 뜻이며 입증을 의미하지 않는다."],["reimbursement","Employees can claim ______ for approved travel expenses they have already paid.","reimbursement",["permission","insurance","employment"],"직원은 이미 지불한 승인된 출장 경비의 상환을 청구할 수 있다.","reimbursement는 지출한 비용의 상환이다. claim reimbursement for가 자연스러운 결합이다."],["traffic congestion","Expanding public transport may help reduce ______, the long queues of vehicles blocking busy urban roads.","traffic congestion",["water pollution","housing costs","noise levels"],"대중교통을 확충하면 혼잡한 도시 도로를 막는 긴 차량 행렬, 즉 교통 정체를 줄이는 데 도움이 될 수 있다.","traffic congestion은 불가산 명사구로 교통 혼잡을 뜻한다."],["overwhelmed","She felt ______ by the amount of work she had to finish in one day and could hardly cope.","overwhelmed",["relieved","satisfied","amused"],"그녀는 하루 만에 끝내야 할 업무량에 압도되어 감당하기가 힘들었다.","feel overwhelmed by는 ~에 압도감을 느끼다이다. overwhelming은 압도하는 성질을 나타낸다."],["deductive","In ______ reasoning, a valid argument guarantees a true conclusion if its premises are true.","deductive",["inductive","descriptive","empirical"],"연역적 추론에서 타당한 논증은 전제가 참일 때 결론의 참을 보장한다.","deductive reasoning은 전제에서 필연적인 결론을 도출하는 추론이다."],["inductive","In ______ reasoning, the premises may support a conclusion without guaranteeing that it is true.","inductive",["deductive","definitive","conditional"],"귀납적 추론에서 전제는 결론이 참임을 보장하지 않으면서 그 결론을 뒷받침할 수 있다.","inductive reasoning은 관찰 등을 통해 결론을 뒷받침하지만 필연적으로 보장하지는 않는다."]].map(row=>[row[0],row]));
function sentenceSample(w){
 if(contrastCloze.has(w.word))return {curated:contrastCloze.get(w.word)};
 const re=new RegExp("(^|[^A-Za-z'-])("+w.word+")(?=$|[^A-Za-z'-])","gi");
 const candidates=[w,...(w.otherSenses||[])].filter(entry=>{
  const text=String(entry.example||"").trim();
  return entry.exampleReviewed===true&&String(entry.exampleKo||"").trim()&&text.length<=150&&
   !/^(?:can you (?:say|use)|use ['"]|try using|please write a sentence|the (?:article uses|writer chose)|we practiced the verb)/i.test(text)&&
   (text.match(re)||[]).length===1;
 });
 // Choose a useful amount of context at each existing level.
 const target=w.level==="초등"?10:w.level==="중등"?14:19;
 return candidates.sort((a,b)=>Math.abs(wordCount(a.example)-target)-Math.abs(wordCount(b.example)-target))[0];
}
function sentence(w,group){
 const sample=sentenceSample(w);
 if(!sample)return null;
 let blank,text,answer,opts,hint,explanation=w.word+" — "+w.meaning;
 if(sample.curated){
  const [,question,correct,wrong,ko,note]=sample.curated;
  blank=question;answer=correct;opts=random([correct,...wrong]);hint=ko;
  text=blank.replace("______",answer);explanation+="\n"+note;
 }else{
  const re=new RegExp("(^|[^A-Za-z'-])("+w.word+")(?=$|[^A-Za-z'-])","gi");
  text=String(sample.example).trim();
  blank=text.replace(re,(_,prefix)=>prefix+"______");answer=w.word;
  if(blank===text)return null;
  const article=(blank.match(/\b(an?)\s+______/i)||[])[1];
  opts=vocabularyOptions(w,group,"sentence",article&&article.toLowerCase());hint=sample.exampleKo;
 }
 if(!opts||opts.length!==4||new Set(opts.map(compactGloss)).size!==4||opts.filter(x=>x===answer).length!==1)return null;
 return {id:"sentence:"+w.level+":"+w.word,mode:"sentence",kind:"input",title:blank,
  prompt:"영어 문맥과 한국어 해석에 모두 맞는 단어를 고르세요. 필요한 형태로 직접 입력해도 돼요.",
  answer,options:opts,voice:text,hint,explanation,example:text,exampleKo:hint};
}
function dialogue(row){
 const opt=random([row[3],row[5],row[6],row[7]]);
 return {id:"dialog:"+row[0]+":"+row[2],mode:"speaking",kind:"choice",title:row[2],prompt:"["+row[1]+"] 가장 자연스러운 대답을 선택하세요.",answer:row[3],voice:row[2],options:opt,explanation:"",example:row[3],exampleKo:row[4]};
}
function speaking(row){
 return {id:"speak:"+row[0]+":"+row[1],mode:"speaking",kind:"speak",title:row[1],prompt:"영어 발음을 듣고 따라 말해 보세요.",answer:row[1],voice:row[1],explanation:"",example:row[1],exampleKo:row[2]};
}
// A previously earned XP credit keeps a question in Remind, even if retried incorrectly.
function hasEarnedXP(id){const p=memory.items[id];return !!(p&&(p.xpAwarded===true||(p.xpAwarded===undefined&&Number(p.streak)>0)));}
function inCurrentReviewScope(p){return p&&(p.level===level||p.level==="표현");}
function reviewAvailable(id){
 const parts=/^(word|listen|spelling|sentence):([^:]+):([^:]+)$/.exec(id||"");
 if(!parts)return true;
 const w=vocabularyById.get(parts[2]+":"+parts[3]);
 return !!w&&(parts[1]!=="sentence"||!!sentenceSample(w))&&(parts[1]!=="spelling"||!(spellingBuckets.get(spellingSignature(w.word))||[]).some(other=>other.word!==w.word&&semanticCollision(w,other)));
}
function wrongItems(){return Object.keys(memory.items).filter(id=>{const p=memory.items[id];return p&&p.snapshot&&inCurrentReviewScope(p)&&Number(p.wrong)>0&&Number(p.streak)===0&&reviewAvailable(id);});}
function reminderItems(){return Object.keys(memory.items).filter(id=>{const p=memory.items[id];return p&&p.snapshot&&inCurrentReviewScope(p)&&hasEarnedXP(id)&&reviewAvailable(id);});}
function build(mode){
 const eligible=random(pool());
 if(mode==="word")return takeQuestions(eligible.filter(w=>!hasEarnedXP("word:"+w.level+":"+w.word)),w=>wordQuestion(w,mode,eligible),count);
 if(mode==="expression")return takeQuestions(random(essentialExpressions).filter(item=>!hasEarnedXP("expression:"+item.id)),expressionQuestion,count);
 if(mode==="listen")return takeQuestions(eligible,w=>wordQuestion(w,mode,eligible),count);
 if(mode==="spelling")return takeQuestions(eligible,spelling,count);
 if(mode==="sentence")return takeQuestions(eligible,w=>sentence(w,eligible),count);
 if(mode==="speaking"){
  const d=random(dialogues.filter(r=>r[0]===level)).map(dialogue);
  const s=random(phrases.filter(r=>r[0]===level)).map(speaking);
  const fromExamples=eligible.filter(w=>w.exampleReviewed&&w.exampleKo&&w.example&&w.example.length<=100).slice(0,count).map(w=>speaking([level,w.example,w.exampleKo]));
  const a=d,b=s.concat(fromExamples),list=[];
  while(list.length<count&&(a.length||b.length)){if(a.length)list.push(a.shift());if(list.length<count&&b.length)list.push(b.shift());}
  return list;
 }
 if(mode==="review"||mode==="remind")return takeQuestions(random(mode==="review"?wrongItems():reminderItems()),id=>{
   // Keep the saved ID, XP, streak and wrong count; refresh content only.
   const current=currentVocabularyQuestion(id,eligible);
   if(current!==undefined)return current;
   if(id.startsWith("expression:")){
    const item=essentialExpressions.find(entry=>entry.id===Number(id.slice(11)));
    if(item)return expressionQuestion(item);
   }
   if(id.startsWith("dialog:")){
    const row=dialogues.find(r=>id==="dialog:"+r[0]+":"+r[2]);
    if(row)return dialogue(row);
   }
   const q=Object.assign({},memory.items[id].snapshot);
   if(q.kind==="choice"&&Array.isArray(q.options))q.options=random(q.options);
   return q;
 },count);
 return [];
}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(memory));if(window.JINI_CHARACTER)window.JINI_CHARACTER.refresh();window.dispatchEvent(new Event("jini-learning-progress-changed"));}catch(e){status="학습 기록을 저장할 수 없어요.";}}
function cancelWordRepeat(){
 wordRepeatToken++;
 if(wordRepeatTimer!==null){window.clearTimeout(wordRepeatTimer);wordRepeatTimer=null;}
}
function stop(){
 recordingToken++;
 cancelWordRepeat();
 if(window.speechSynthesis)window.speechSynthesis.cancel();
 if(recognition){const old=recognition;recognition=null;try{old.abort();}catch(e){}}
 if(recorder&&recorder.state!=="inactive"){try{recorder.stop();}catch(e){}}
 if(stream)stream.getTracks().forEach(t=>t.stop());
 stream=null;recorder=null;recording=false;
 if(audioUrl){URL.revokeObjectURL(audioUrl);audioUrl=null;}
 status="";heard="";
}
function gotoTop(){if(!section.hidden&&section.scrollIntoView)section.scrollIntoView({block:"start"});}
function home(){stop();active=false;game=null;dashboard();gotoTop();}
window.JINI_ENGLISH_GAME_BACK=function(){if(section.hidden||!active)return false;home();return true;};
function goHome(){if(window.history&&window.history.state&&window.history.state.jiniEnglishGame)window.history.back();else home();}
function dashboard(){
 root.innerHTML='<section class="eg-options" aria-labelledby="eg-level-title">'+
 '<div class="eg-level-heading"><h2 id="eg-level-title">난이도 선택</h2><span>현재 선택: <strong>'+level+'</strong></span></div>'+
 '<div class="eg-level-choices" role="group" aria-label="게임 난이도">'+levels.map(t=>'<button type="button" class="eg-level-choice'+(t===level?' selected':'')+'" data-eg="level" data-level="'+t+'" aria-pressed="'+(t===level)+'"><strong>'+t+'</strong>'+(t===level?'<span aria-hidden="true">✓</span>':'')+'</button>').join("")+'</div>'+
 '<label>문제 수 <select id="eg-count">'+[10,20,30].map(n=>'<option '+(n===count?"selected ":"")+'value="'+n+'">'+n+'문제</option>').join("")+'</select></label></section>'+
 '<div class="eg-stats"><div><small>영어 게임 XP</small><b>'+memory.xp+'</b></div><div><small>성공률 (자가평가 포함)</small><b>'+(memory.tries?Math.round(memory.correct/memory.tries*100):0)+'%</b></div><div><small>오답 복습</small><b>'+wrongItems().length+'</b></div></div>'+
 '<div class="eg-grid">'+modes.map(m=>'<button type="button" class="eg-mode" data-eg="start" data-mode="'+m[0]+'"><span class="eg-mode-icon" aria-hidden="true">'+m[1]+'</span><span class="eg-mode-text"><strong>'+m[2]+'</strong><small>'+(m[0]==="review"?"현재 틀린 문제 "+wrongItems().length+"개":m[0]==="remind"?"전에 맞힌 문제 "+reminderItems().length+"개 · 0 XP":m[0]==="expression"?"아직 맞히지 않은 표현 "+essentialExpressions.filter(item=>!hasEarnedXP("expression:"+item.id)).length+"개 · 전 난이도 공통":m[3])+'</small></span><span class="eg-mode-arrow" aria-hidden="true">›</span></button>').join("")+'</div>'+
 '<p class="eg-note">기존 JINI 영어 단어와 검수 예문, 필수 표현 500개를 사용해요. 단어 뜻 맞히기·필수 표현 맞히기에서 이미 맞힌 문제는 자동으로 제외되고 리마인드에서 다시 풀 수 있어요. 처음 맞힌 문제는 +10 XP, 리마인드에서는 +0 XP예요. 학습 기록은 이 브라우저에 저장됩니다. 영어 음성은 미국식으로 재생해요. 실제 목소리는 기기에 설치된 음성 엔진에 따라 달라질 수 있어요.</p>';
}
function needsWordTyping(q){return q&&q.kind==="choice"&&String(q.id||"").startsWith("word:");}
function spellingEqual(a,b){return String(a||"").trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ")===String(b||"").trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ");}
function focusWordTyping(){const input=document.getElementById("eg-word-typing");if(input)input.focus();}
function nav(bottom){
 const p=game.index,n=game.questions.length,typing=!!(game.questions[p]&&game.questions[p].wordTypingPending);
 return '<div class="eg-nav'+(bottom?' eg-nav-bottom':'')+'" role="navigation" aria-label="'+(bottom?'아래쪽':'위쪽')+' 게임 이동">'+
 btn("← 게임 목록","home","eg-outline")+'<div class="eg-nav-controls">'+
 btn("← 이전 문제","previous","eg-outline",p===0?"disabled":"")+
 (p<n?btn(p===n-1?"결과 보기 →":"다음 문제 →","next","eg-outline",typing?"disabled":""):"")+'</div></div>';
}
function exerciseExample(q){
 if(q.example&&q.exampleKo)return {en:String(q.example),ko:String(q.exampleKo)};
 // Older saved review questions do not always contain the new example fields.
 if(q.mode==="sentence"&&q.exampleKo&&/^[A-Za-z]/.test(q.explanation||""))
  return {en:String(q.explanation),ko:String(q.exampleKo)};
 if(q.mode==="speaking"&&q.kind==="speak"&&q.answer&&q.explanation)
  return {en:String(q.answer),ko:String(q.explanation)};
 if(q.mode==="speaking"&&q.kind==="choice"&&q.answer&&
    String(q.explanation||"").startsWith(q.answer+" — "))
  return {en:String(q.answer),ko:String(q.explanation).slice((q.answer+" — ").length)};
 const parts=/^(?:word|listen|spelling|sentence):([^:]+):([^:]+)$/.exec(q.id||"");
 if(parts){
  const w=words.find(item=>item.level===parts[1]&&item.word===parts[2]);
  if(w&&w.exampleReviewed&&w.example&&w.exampleKo)
   return {en:String(w.example),ko:String(w.exampleKo)};
 }
 return null;
}
function feedback(q){
 if(!q.done)return "";
 const sample=exerciseExample(q);
 const description=String(q.explanation||"").trim();
 const repeated=sample&&(description===sample.en||description===sample.ko||description===sample.en+" — "+sample.ko);
 let html='<div class="eg-feedback '+(q.good?"eg-ok":"eg-wrong")+'"><strong>'+
  (q.kind==="speak"
    ? (q.good ? (q.xpEarned ? "말하기 완료! +10 XP" : "말하기 완료! 이미 경험치를 받은 문제예요. +0 XP") : "오답 복습 대상으로 저장했어요.")
    : (q.good ? (q.xpEarned ? "정답이에요! +10 XP" : "정답이에요! 이미 경험치를 받은 문제예요. +0 XP") : "아쉬워요. 오답 복습에 추가했어요."))+
  '</strong>'+(q.kind==="speak"?"":'<p>정답: '+esc(q.answer)+'</p>');
 if(description&&!repeated)html+='<p>'+esc(description)+'</p>';
 if(sample){
  html+='<div class="eg-example"><div class="eg-example-label">영어 예문</div>'+
   '<p class="eg-example-en" lang="en">'+esc(sample.en)+'</p>'+
   btn(q.mode==="word"?"🔊 예문 2회 듣기":"🔊 예문 듣기","listen-example","eg-outline eg-example-listen")+
   '<div class="eg-example-label">한글 해석</div>'+
   '<p class="eg-example-ko" lang="ko">'+esc(sample.ko)+'</p></div>';
 }else{
  html+='<p class="eg-example-empty">검수된 예문이 아직 준비되지 않았어요.</p>';
 }
 return html+'</div>';
}
function questionIpa(q){
 if(q.mode!=="word")return "";
 // A saved review question can predate the IPA field; use the source vocabulary.
 if(q.ipa)return String(q.ipa);
 const word=words.find(item=>item.word===q.voice&&item.level===String(q.id||"").split(":")[1]);
 return word&&word.ipa?String(word.ipa):"";
}
function render(){
 if(!game){dashboard();return;}
 const q=game.questions[game.index];
 if(!q){if(!game.questions.length){
  const emptyTitle=game.mode==="review"?"현재 오답 복습할 문제가 없어요 🎉":game.mode==="remind"?"아직 리마인드할 문제가 없어요":game.mode==="word"?"아직 맞히지 않은 단어 시험 문제가 없어요 🎉":game.mode==="expression"?"필수 표현 500개를 모두 맞혔어요 🎉":"지금 풀 문제가 없어요";
  const emptyHint=game.mode==="review"?"틀린 문제가 생기면 여기에서 다시 풀 수 있어요.":game.mode==="remind"?"다른 게임에서 먼저 정답을 맞히면 리마인드에 추가돼요.":game.mode==="word"?"맞힌 단어는 리마인드에서 복습할 수 있어요. 다른 난이도도 선택해 보세요.":game.mode==="expression"?"완료한 표현은 리마인드에서 다시 풀 수 있어요.":"다른 난이도나 게임을 선택해 보세요.";
  root.innerHTML='<div class="eg-card">'+nav()+'<h2>'+emptyTitle+'</h2><p>'+emptyHint+'</p>'+nav(true)+'</div>';return;}summary();return;}
 const mode=modes.find(m=>m[0]===game.mode);
 let html=nav()+'<div class="eg-progress"><span>'+mode[1]+' '+mode[2]+'</span><span>'+(game.index+1)+' / '+game.questions.length+'</span></div>'+
 '<div class="eg-bar"><i style="width:'+(game.index/game.questions.length*100)+'%"></i></div>'+
 '<p class="eg-prompt">'+esc(q.prompt)+'</p><div class="eg-term'+(q.mode==="word"?" eg-term-word eg-word-audio-card":q.mode==="speaking"?" eg-word-audio-card eg-speaking-audio-card":q.mode==="expression"?" eg-word-audio-card eg-expression-audio-card":"")+'"'+
 (q.mode==="word"||q.mode==="speaking"||q.mode==="expression"?' data-eg="listen-word" role="button" tabindex="0" aria-label="'+(q.mode==="word"?"단어 카드":q.mode==="expression"?"필수 표현 카드":"문제 카드")+'를 눌러 영어 발음 세 번 듣기"':"")+'>'+
 (q.mode==="sentence"?
   esc(q.title).replace("______",'<span id="eg-cloze-word" class="eg-cloze-word'+(q.draft||q.response?" eg-cloze-filled":"")+'">'+(q.draft||q.response?esc(q.draft||q.response):"&#160;")+'</span>'):
   q.mode==="word"?
     '<span class="eg-term-text" lang="en">'+esc(q.title)+'</span>'+
     (questionIpa(q)?'<span class="eg-term-ipa" lang="en">'+esc(questionIpa(q))+'</span>':"")+
     '<button type="button" class="eg-word-card-play" data-eg="listen-word" aria-label="'+esc(q.title)+' 영어 발음 3회 듣기" title="단어 발음 3회 듣기">🔊</button>':
   (q.mode==="speaking"||q.mode==="expression")?
     '<span lang="en">'+esc(q.title)+'</span><button type="button" class="eg-word-card-play" data-eg="listen-word" aria-label="'+(q.mode==="expression"?"필수 표현":"문제")+' 영어 발음 3회 듣기" title="영어 발음 3회 듣기">🔊</button>':
   esc(q.title))+'</div>';
 if(q.mode==="listen")html+='<div class="eg-audio">'+btn("🔊 다시 듣기","listen","eg-main")+'</div>';
 else if(q.mode==="expression"||q.mode==="speaking"||(q.mode==="sentence"&&q.done))html+='<div class="eg-audio">'+btn(q.mode==="speaking"?"🔊 영어 3회 듣기":"🔊 영어 듣기","listen","eg-outline")+'</div>';
 if(q.kind==="choice"){
  html+='<div class="eg-choices">'+q.options.map((o,i)=>btn('<span class="eg-number">'+(i+1)+'</span>'+esc(o)+((q.done||q.wordTypingPending)&&o===q.answer?' ✓':""),"choose",
     (q.done||q.wordTypingPending)&&o===q.answer?"eg-option eg-true":q.done&&o===q.response?"eg-option eg-false":"eg-option",
     'data-index="'+i+'"'+(q.done||q.wordTypingPending?" disabled":""))).join("")+'</div>';
  if(q.wordTypingPending)html+='<div class="eg-word-typing"><strong>뜻을 맞혔어요! 이제 영어 단어를 직접 입력해 주세요.</strong>'+
   '<p>정확히 타이핑해야 다음 문제로 넘어갈 수 있어요. 잘못 입력해도 다시 시도할 수 있어요.</p>'+
   '<form id="eg-word-typing-form"><input id="eg-word-typing" type="text" aria-label="영어 단어 철자 입력" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="영어 단어 직접 입력" required>'+
   '<button type="submit" class="eg-btn eg-main">철자 확인</button></form></div>';
 }else if(q.kind==="input"){
  html+='<div class="eg-hint">'+(q.mode==="spelling"?"섞인 철자: ":"문장 해석: ")+esc(q.hint||"")+'</div>';
  if(q.mode==="sentence" && Array.isArray(q.options)){
   html+='<div class="eg-sentence-choices" role="group" aria-label="빈칸에 넣을 단어 선택">'+
     q.options.map((choice,i)=>btn('<span class="eg-number">'+(i+1)+'</span>'+esc(choice)+(q.done&&choice===q.answer?' ✓':""),
       "pick-sentence",
       "eg-sentence-option"+(q.draft===choice?" eg-sentence-picked":"")+
         (q.done&&choice===q.answer?" eg-true":q.done&&q.response===choice?" eg-false":""),
       'data-index="'+i+'"'+(q.done?" disabled":""))).join("")+'</div>';
   html+='<p class="eg-small-instruction">보기를 누르면 문장 빈칸에 들어가요. 아래에서 직접 입력하거나 수정할 수도 있어요.</p>';
  }
  html+='<form id="eg-answer-form"><input id="eg-answer" placeholder="영어 단어를 입력하세요" aria-label="영어 단어 정답 입력" value="'+esc(q.draft||q.response||"")+'" autocomplete="off" spellcheck="false" autocapitalize="none" '+(q.done?"disabled":"")+'>'+
    (q.done?"":'<button class="eg-btn eg-main" type="submit">정답 확인</button>')+'</form>';
 }else{
  html+='<div class="eg-speaking"><div class="eg-audio">'+btn("🗣️ 발음 확인","recognize","eg-main")+' '+btn("🎙 목소리 녹음","record","eg-outline")+'</div>'+
   '<div id="eg-speech-feedback" aria-live="polite"></div>'+
   '<p class="eg-note">‘발음 확인’은 지금 말한 영어를 글자로 인식해 비교해요. 녹음은 다시 듣기 전용이고, 발음 정확도 점수는 아니에요.</p>'+
   (q.done?"":'<div class="eg-audio">'+btn("😊 말하기 완료","grade","eg-main",'data-good="yes"')+
      btn("🔁 더 연습하기","grade","eg-outline",'data-good="no"')+'</div>')+'</div>';
 }
 html+=feedback(q);
 if(status&&q.kind!=="speak")html+='<p class="eg-status">'+esc(status)+'</p>';
 root.innerHTML='<div class="eg-card">'+html+nav(true)+'</div>';
 if(q.kind==="speak")speechStatus();
}
function summary(){
 const notDone=game.questions.filter(q=>!q.done).length;
 root.innerHTML='<div class="eg-card">'+nav()+'<div class="eg-finish"><div class="eg-trophy">🏆</div><h2>영어 연습 완료!</h2>'+
 '<p>정답 또는 말하기 완료: '+game.correct+' / '+game.tries+'</p>'+
 (notDone?'<p>건너뛴 문제 '+notDone+'개는 채점하지 않았어요.</p>':"")+
 '<p>오답 '+game.misses+'개 · 이번 획득 +'+game.earned+' XP</p>'+
 btn("같은 유형 다시 도전","restart","eg-main")+'</div>'+nav(true)+'</div>';
}
function begin(mode){
 if(!modes.some(m=>m[0]===mode))return;
 stop();
 if(!active){active=true;if(window.history&&window.history.pushState)window.history.pushState({jiniHome:true,jiniEnglishGame:true},"",window.location.href);}
 game={mode,questions:build(mode),index:0,correct:0,tries:0,misses:0,earned:0};
 render();gotoTop();
}
function move(diff){
 if(!game)return;const next=game.index+diff;
 if(next<0||next>game.questions.length||next===game.index)return;
 if(diff>0&&game.questions[game.index]&&game.questions[game.index].wordTypingPending){
  status="영어 단어를 정확히 입력해야 다음으로 넘어갈 수 있어요.";render();focusWordTyping();return;
 }
 stop();game.index=next;render();gotoTop();
}
function grade(q,good,response){
 if(q.done)return;
 const prev=memory.items[q.id]||{streak:0,wrong:0};
 // Old saved results don't have xpAwarded. A positive streak means they
 // have already earned XP; retain it even if subsequent attempts are wrong.
 const previouslyRewarded=prev.xpAwarded===true||
   (prev.xpAwarded===undefined&&Number(prev.streak)>0);
 const firstCorrect=good&&!previouslyRewarded&&game.mode!=="remind";
 q.done=true;q.good=good;q.response=response;q.xpEarned=firstCorrect;
 memory.tries++;game.tries++;
 if(good){
  memory.correct++;game.correct++;
  if(firstCorrect){memory.xp+=10;game.earned+=10;}
 }else game.misses++;
 prev.xpAwarded=previouslyRewarded||good;
 prev.streak=good?Math.min(5,(prev.streak||0)+1):0;
 if(!good)prev.wrong++;
 prev.level=q.mode==="expression"?"표현":level;prev.due=Date.now()+(good?[1,3,7,14,30][prev.streak-1]*DAY:0);
 const snapshot={};["id","mode","kind","title","prompt","answer","voice","options","explanation","example","exampleKo","hint","ipa"].forEach(k=>{if(q[k]!==undefined)snapshot[k]=q[k];});
 prev.snapshot=snapshot;memory.items[q.id]=prev;persist();
}
function answerChoice(i){
 if(!game)return;const q=game.questions[game.index];
 if(!q||q.kind!=="choice"||q.done||q.wordTypingPending||!Number.isInteger(i)||i<0||i>=q.options.length)return;
 if(q.mode==="word"||q.mode==="speaking"||q.mode==="expression"){
  cancelWordRepeat();
  if(window.speechSynthesis)window.speechSynthesis.cancel();
 }
 const chosen=q.options[i];
 if(needsWordTyping(q)&&chosen===q.answer){
  q.wordTypingPending=true;status="";render();focusWordTyping();
  speakWordAnswerPair(q);return;
 }
 const right=chosen===q.answer;
 grade(q,right,chosen);render();
 if(right&&q.mode==="expression")speakWordAnswerPair(q);
}
function answerTypedWord(){
 if(!game)return;
 const q=game.questions[game.index],input=document.getElementById("eg-word-typing");
 if(!q||!q.wordTypingPending||!input)return;
 if(!spellingEqual(input.value,q.voice||q.title)){
  status="철자가 달라요. 다시 입력해 주세요.";render();focusWordTyping();return;
 }
 q.wordTypingPending=false;status="";
 grade(q,true,q.answer);render();
 // Automatically read the reviewed English example twice when word typing passes.
 const sample=exerciseExample(q);
 if(sample&&sample.en)speakTextRepeated(sample.en,2);
}
function answerText(){
 if(!game)return;
 const q=game.questions[game.index],inp=document.getElementById("eg-answer");
 if(!q||q.kind!=="input"||q.done||!inp)return;
 const value=inp.value.trim();
 if(!value){status="단어를 선택하거나 입력해 주세요.";render();return;}
 q.draft=value;
 const right=spellingEqual(value,q.answer);
 grade(q,right,value);
 render();
 if(right){
  // In sentence completion, read the fully restored sentence three times.
  // Other typed-answer activities retain their original single example playback.
  if(q.mode==="sentence")speakTextThreeTimes(q.example||String(q.title).replace("______",q.answer));
  else speak(true);
 }
}
function pickSentence(i){
 if(!game)return;
 const q=game.questions[game.index];
 if(!q||q.mode!=="sentence"||q.done||!Array.isArray(q.options)||
   !Number.isInteger(i)||i<0||i>=q.options.length)return;
 q.draft=q.options[i];
 status="";
 render();
}
function updateSentenceDraft(input){
 if(!game||!input||input.id!=="eg-answer")return;
 const q=game.questions[game.index];
 if(!q||q.kind!=="input"||q.done)return;
 q.draft=String(input.value);
 if(q.mode!=="sentence")return;
 const blank=document.getElementById("eg-cloze-word");
 if(blank){
  blank.textContent=q.draft||"\u00a0";
  blank.classList.toggle("eg-cloze-filled",Boolean(q.draft));
 }
 root.querySelectorAll('[data-eg="pick-sentence"]').forEach(b=>{
  b.classList.toggle("eg-sentence-picked",
   Boolean(q.draft)&&q.options[Number(b.dataset.index)]===q.draft);
 });
}
// Play a correct word or expression and its Korean meaning in sequence.
function speakWordAnswerPair(q){
 if(!q||(!needsWordTyping(q)&&q.mode!=="expression")||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 const synth=window.speechSynthesis;
 const available=synth.getVoices?synth.getVoices():[];
 const chooseVoice=locale=>available.find(v=>v.lang&&v.lang.toLowerCase()===locale.toLowerCase())
   ||available.find(v=>v.lang&&v.lang.toLowerCase().startsWith(locale.slice(0,2).toLowerCase()));
 const word=String(q.voice||q.title||"").trim();
 const meaning=String(q.answer||"").trim();
 if(!word||!meaning)return;
 cancelWordRepeat();
 synth.cancel();
 try{
  const english=new window.SpeechSynthesisUtterance(word);
  english.lang=ENGLISH_LOCALE;english.rate=.86;
  english.voice=chooseVoice(ENGLISH_LOCALE)||null;
  const korean=new window.SpeechSynthesisUtterance(meaning);
  korean.lang="ko-KR";korean.rate=.92;
  korean.voice=chooseVoice("ko-KR")||null;
  // The speech queue plays sequentially; it is cancelled on question changes.
  synth.speak(english);
  synth.speak(korean);
 }catch(e){status="음성 재생을 지원하지 않는 기기일 수 있어요.";}
}
function speakTextRepeated(text,repeatCount){
 if(!game||section.hidden||!String(text||"").trim())return;
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
  status="브라우저에서 영어 음성을 재생할 수 없어요.";render();return;
 }
 cancelWordRepeat();
 const token=wordRepeatToken, gameRef=game, index=game.index;
 const synth=window.speechSynthesis;
 synth.cancel();
 const voices=typeof synth.getVoices==="function"?synth.getVoices():[];
 const voice=voices.find(v=>v.lang&&v.lang.toLowerCase()===ENGLISH_LOCALE.toLowerCase())||
   voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith("en"));
 const valid=()=>token===wordRepeatToken&&game===gameRef&&game.index===index&&!section.hidden;
 function play(reading){
  if(!valid())return;
  const u=new window.SpeechSynthesisUtterance(String(text).trim());
  u.lang=ENGLISH_LOCALE;u.rate=.88;
  if(voice)u.voice=voice;
  u.onend=()=>{
   if(!valid())return;
   if(reading<repeatCount){
    wordRepeatTimer=window.setTimeout(()=>{
     wordRepeatTimer=null;
     if(valid())play(reading+1);
    },2000);
   }
  };
  u.onerror=e=>{
   if(!valid()||e.error==="canceled"||e.error==="interrupted")return;
   cancelWordRepeat();
   status="영어 발음을 끝까지 들려주지 못했어요. 다시 눌러 주세요.";
   render();
  };
  synth.speak(u);
 }
 play(1);
}
function speakTextThreeTimes(text){
 speakTextRepeated(text,3);
}
function speakQuizWordThreeTimes(){
 if(!game||section.hidden)return;
 const q=game.questions[game.index];
 if(!q||(q.mode!=="word"&&q.mode!=="speaking"&&q.mode!=="expression"))return;
 speakTextThreeTimes(q.voice||q.title);
}
function speak(exampleOnly){
 if(!game)return;const q=game.questions[game.index];if(!q)return;
 const sample=exampleOnly?exerciseExample(q):null;
 const phrase=exampleOnly?(sample&&sample.en):(q.voice||q.answer);
 if(!phrase)return;
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){status="브라우저에서 영어 음성을 재생할 수 없어요.";render();return;}
 cancelWordRepeat();
 window.speechSynthesis.cancel();
 const u=new window.SpeechSynthesisUtterance(phrase);
 u.lang=ENGLISH_LOCALE;u.rate=.88;
 const voices=window.speechSynthesis.getVoices();
 const exact=voices.find(v=>v.lang&&v.lang.toLowerCase()===ENGLISH_LOCALE.toLowerCase());
 const general=voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith("en"));
 if(exact||general)u.voice=exact||general;
 if(!exact)status="기기에 미국식 영어 음성이 없어 다른 영어 음성으로 재생될 수 있어요.";
 window.speechSynthesis.speak(u);
}
function errorMessage(e){
 return ({"not-allowed":"마이크 권한이 거부됐어요. 사이트 권한에서 마이크를 허용해 주세요.",
 "service-not-allowed":"음성 인식 서비스가 제한됐어요. Chrome에서 열어 보세요.",
 "network":"음성 인식 네트워크 연결에 실패했어요.","audio-capture":"마이크를 사용할 수 없어요.",
 "no-speech":"말소리가 인식되지 않았어요.","language-not-supported":"영어 음성 인식을 지원하지 않아요."})[e]||"음성 인식 오류("+e+").";
}
function speechStatus(){
 const area=document.getElementById("eg-speech-feedback");if(!area||!game)return;
 const q=game.questions[game.index];if(!q||q.kind!=="speak")return;
 const spoken=q.heard||heard,match=spoken&&clean(spoken)===clean(q.answer);
 area.innerHTML=(status?'<p class="eg-status">'+esc(status)+'</p>':"")+
 (recording?'<p class="eg-status">🔴 녹음 중 '+btn("■ 녹음 끝내기","stop-record","eg-outline")+'</p>':"")+
 (audioUrl?'<p>내 목소리 듣기</p><audio id="eg-audio-player" controls></audio>':"")+
 (spoken?'<div class="eg-speech-result"><p>목표: '+esc(q.answer)+'</p><p>인식: '+esc(spoken)+'</p><strong>'+
 (match?"문구가 일치해요!":"다르게 인식됐어요. 다시 말해 보세요.")+'</strong>'+
 '<p class="eg-note">글자 일치 여부만 확인해요. 실제 발음 점수가 아니에요.</p></div>':"");
 if(audioUrl){const el=document.getElementById("eg-audio-player");if(el)el.src=audioUrl;}
}
function recognize(){
 if(!game)return;const q=game.questions[game.index];if(!q||q.kind!=="speak")return;
 if(recording){status="먼저 녹음을 끝내고 발음 확인을 눌러 주세요.";speechStatus();return;}
 const API=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!API){status="음성 인식을 지원하지 않는 브라우저예요. Android Chrome에서 다시 열어 보세요.";speechStatus();return;}
 cancelWordRepeat();
 if(window.speechSynthesis)window.speechSynthesis.cancel();
 if(recognition){try{recognition.abort();}catch(e){}recognition=null;}
 const rec=new API(),session=game,pos=game.index;
 recognition=rec;status="🎙 듣고 있어요. 영어로 말해 주세요.";heard="";q.heard="";
 rec.lang=ENGLISH_LOCALE;rec.interimResults=false;rec.continuous=false;
 const valid=()=>recognition===rec&&game===session&&game.index===pos&&!section.hidden;
 rec.onresult=e=>{if(!valid())return;heard=e.results&&e.results.length?String(e.results[0][0].transcript||"").trim():"";q.heard=heard;status=heard?"인식 완료. 아래 결과를 확인하세요.":"말소리를 인식하지 못했어요.";speechStatus();};
 rec.onerror=e=>{if(!valid()||e.error==="aborted")return;status=errorMessage(e.error);speechStatus();};
 rec.onend=()=>{if(!valid())return;if(!heard&&status.indexOf("듣고 있어요")!==-1)status="말소리가 인식되지 않았어요.";recognition=null;speechStatus();};
 try{rec.start();speechStatus();}catch(e){recognition=null;status="음성 인식 시작에 실패했어요.";speechStatus();}
}
async function record(){
 if(!game)return;const q=game.questions[game.index];if(!q||q.kind!=="speak")return;
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){status="이 환경에서는 녹음을 지원하지 않아요.";speechStatus();return;}
 stop();const gameRef=game,pos=game.index,token=recordingToken;
 const valid=()=>token===recordingToken&&gameRef===game&&game.index===pos&&!section.hidden;
 let acquired=null;
 try{
  status="마이크 권한을 확인하고 있어요.";speechStatus();
  acquired=await navigator.mediaDevices.getUserMedia({audio:true});
  if(!valid()){acquired.getTracks().forEach(t=>t.stop());return;}
  stream=acquired;
  const chunks=[],r=new window.MediaRecorder(acquired);recorder=r;
  r.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  r.onstop=()=>{
   acquired.getTracks().forEach(t=>t.stop());
   if(!valid()||recorder!==r)return;
   if(stream===acquired)stream=null;
   recorder=null;recording=false;
   if(chunks.length){if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||"audio/webm"}));}
   status=chunks.length?"녹음 완료. 다시 들어 보세요.":"녹음된 소리가 없어요.";speechStatus();
  };
  r.start();recording=true;status="녹음 중이에요.";speechStatus();
 }catch(e){
  if(acquired)acquired.getTracks().forEach(t=>t.stop());
  if(!valid())return;
  stop();status="마이크 녹음에 실패했어요. 권한을 확인해 주세요.";speechStatus();
 }
}

root.addEventListener("click",e=>{
 const b=e.target.closest("[data-eg]");if(!b||!root.contains(b))return;
 const a=b.dataset.eg;
 if(a==="home")goHome();
 else if(a==="level"&&levels.includes(b.dataset.level)){
  level=b.dataset.level;dashboard();
  const selected=root.querySelector('.eg-level-choice[aria-pressed="true"]');
  if(selected)selected.focus({preventScroll:true});
 }
 else if(a==="start")begin(b.dataset.mode);
 else if(a==="restart"&&game)begin(game.mode);
 else if(a==="previous")move(-1);
 else if(a==="next")move(1);
 else if(a==="choose")answerChoice(Number(b.dataset.index));
 else if(a==="pick-sentence")pickSentence(Number(b.dataset.index));
 else if(a==="listen-word")speakQuizWordThreeTimes();
 else if(a==="listen"){
  const q=game&&game.questions[game.index];
  if(q&&q.mode==="speaking")speakQuizWordThreeTimes();
  else speak();
 }
 else if(a==="listen-example"){
  const q=game&&game.questions[game.index];
  const sample=q&&exerciseExample(q);
  if(q&&q.mode==="word"&&sample&&sample.en)speakTextRepeated(sample.en,2);
  else speak(true);
 }
 else if(a==="recognize")recognize();
 else if(a==="record")record();
 else if(a==="stop-record"&&recorder&&recorder.state!=="inactive")recorder.stop();
 else if(a==="grade"&&game){const q=game.questions[game.index];if(q&&q.kind==="speak"&&!q.done){grade(q,b.dataset.good==="yes",b.dataset.good);move(1);}}
});
root.addEventListener("keydown",e=>{
 if((e.key!=="Enter"&&e.key!==" ")||!e.target||
    !e.target.matches||!e.target.matches(".eg-word-audio-card"))return;
 e.preventDefault();
 speakQuizWordThreeTimes();
});
root.addEventListener("submit",e=>{
 if(!e.target)return;
 if(e.target.id==="eg-answer-form"){e.preventDefault();answerText();}
 else if(e.target.id==="eg-word-typing-form"){e.preventDefault();answerTypedWord();}
});
root.addEventListener("input",e=>{if(e.target&&e.target.id==="eg-answer")updateSentenceDraft(e.target);});
root.addEventListener("change",e=>{const t=e.target;if(!t)return;
 if(t.id==="eg-count"&&[10,20,30].includes(Number(t.value))){count=Number(t.value);dashboard();}
});
// Keep cached quiz XP current after merging saved answers from another device.
window.addEventListener("jini-learning-progress-merged",()=>{
 try {
  const saved=JSON.parse(localStorage.getItem(KEY)||"null");
  if(saved&&saved.items){
   memory=Object.assign({xp:0,tries:0,correct:0,items:{}},saved);
   if(!game||section.hidden)dashboard();
  }
 }catch(e){}
});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&game){stop();if(!section.hidden)speechStatus();}});
window.addEventListener("pagehide",()=>{if(game)stop();});
new MutationObserver(()=>{if(section.hidden){stop();active=false;game=null;dashboard();}}).observe(section,{attributes:true,attributeFilter:["hidden"]});
window.JINI_START_ENGLISH_GAME=begin;
dashboard();
}());
