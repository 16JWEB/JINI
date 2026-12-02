/* Original JINI OPIc-style mock test. For learning, not official ACTFL content. */
(function () {
  "use strict";
  const root = document.getElementById("opic-mock-root");
  const section = document.getElementById("opic-mock-section");
  const sharedBank = window.JINI_OPIC_BANK;
  const baseQuestions = sharedBank ? sharedBank.legacyIds.map(id=>sharedBank.examById.get(id)) : window.JINI_OPIC_MOCK_QUESTIONS;
  if (!root || !section || !Array.isArray(baseQuestions) || baseQuestions.length !== 15) return;
  const packs = Array.isArray(window.JINI_OPIC_SURVEY_PACKS) ? window.JINI_OPIC_SURVEY_PACKS : [];
  const surprise = sharedBank ? sharedBank.examById.get("unexpected-weather") : window.JINI_OPIC_SURVEY_UNEXPECTED;
  const bank = sharedBank ? sharedBank.examById : new Map([...baseQuestions, ...packs.flatMap(p=>p.questions), ...(surprise?[surprise]:[])].map(q=>[q.id,q]));
  const byId = id => bank.get(id);
  function shuffled(items, random = Math.random) {
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function buildSharedExam(survey, random) {
    const noWork=survey.work==="일 경험 없음";
    const noExercise=survey.topics.includes("운동하지 않음");
    const compatible=id=>{
      const q=bank.get(id);
      if(!q)return false;
      if(noWork&&(q.category==="직장"||id==="rp-pool-2"))return false;
      if(noExercise&&(["운동","걷기","등산","운동·시설 이용"].includes(q.category)||/^rp-(gym|pool)-/.test(id)))return false;
      return true;
    };
    const selected = shuffled(sharedBank.surveyPacks.filter(p=>survey.topics.includes(p.topic)&&(!noExercise||p.topic!=="걷기")),random);
    const fallback = [
      {slots:[["home","basic-home"],["neighborhood","basic-neighborhood"],["weekend","basic-routine","basic-weekend"]]},
      {slots:[["hobby","basic-hobby"],["music","basic-music"],["memorable-weekend","basic-last-weekend"]]},
      {slots:[["travel","basic-travel"],["travel-change"],["travel-problem","basic-travel-problem"]]},
      {slots:[["basic-workplace"],["basic-work-break"],["basic-routine"]]},
      {slots:[["basic-favorite-food"],["basic-restaurant"],["basic-hobby"]]},
      {slots:[["basic-friend"],["basic-meet-friends"],["basic-last-weekend","basic-weekend"]]},
      {slots:[["walk-1"],["basic-exercise","walk-2"],["basic-exercise-memory","walk-3"]]}
    ];
    const used = new Set();
    const result = [];
    function add(id){if(!bank.has(id)||used.has(id))return false;used.add(id);result.push(id);return true;}
    add(survey.difficulty<=2 && random()<0.5?"basic-intro":"intro");
    for(const pack of [...selected,...shuffled(fallback,random)]){
      if(result.length>=10)break;
      const local = new Set(used), group=[];
      for(const slot of pack.slots){
        const candidates=shuffled(slot.filter(id=>compatible(id)&&!local.has(id)),random);
        if(!candidates.length)break;
        const id=candidates[0];group.push(id);local.add(id);
      }
      if(group.length===3)group.forEach(add);
    }
    const roleplaySets=(sharedBank.roleplaySets||[]).filter(set=>set.examIds.length===3&&set.examIds.every(id=>compatible(id)&&!used.has(id)));
    const related=roleplaySets.filter(set=>set.surveyTopics.some(topic=>survey.topics.includes(topic)));
    const pool=related.length&&random()<0.65?related:roleplaySets;
    const roleplay=pool[Math.floor(random()*pool.length)];
    (roleplay?roleplay.examIds:["roleplay-info","roleplay-change","roleplay-solution"]).forEach(add);
    // One comparison/deep item and one unexpected item from the shared bank.
    const comparisons=(sharedBank.comparisonIds||["comparison","travel-change"]).filter(id=>compatible(id)&&!used.has(id));
    const matches=comparisons.filter(id=>survey.topics.includes(bank.get(id).category));
    const cmpPool=matches.length&&random()<0.65?matches:comparisons;
    const cmp=cmpPool[Math.floor(random()*cmpPool.length)]||"comparison";
    const unexpectedPool=(sharedBank.unexpectedIds?.length?sharedBank.unexpectedIds:["unexpected","unexpected-weather"]).filter(id=>id!==cmp&&!used.has(id)&&bank.has(id));
    // At lower difficulty, favor concrete descriptions and everyday experiences, without excluding other types.
    const approachable=unexpectedPool.filter(id=>["묘사","일상","과거 경험","선호"].includes(bank.get(id).type));
    const surprisePool=survey.difficulty<=2&&approachable.length&&random()<0.65?approachable:unexpectedPool;
    const surpriseId=surprisePool[Math.floor(random()*surprisePool.length)];
    const ending=survey.difficulty<=2?[surpriseId,cmp]:[cmp,surpriseId];
    for(const id of [...ending,"comparison","unexpected","unexpected-weather"]){if(result.length===15)break;add(id);}
    return result;
  }
  function buildExam(survey, random = Math.random) {
    if(sharedBank)return buildSharedExam(survey,random);
    const chosen = shuffled(packs.filter(p=>survey.topics.includes(p.topic)),random);
    const general = [
      ["home","neighborhood","weekend"],
      ["hobby","music","memorable-weekend"],
      ["travel","travel-change","travel-problem"]
    ].map(ids=>({questions:ids.map(byId)}));
    const groups=chosen.concat(shuffled(general,random)).slice(0,3);
    const finalTwo = survey.difficulty<=2 ? ["unexpected","comparison"] : ["comparison","unexpected"];
    if(surprise && random()<0.5) finalTwo[1]=surprise.id;
    return [byId("intro"),...groups.flatMap(p=>p.questions),...["roleplay-info","roleplay-change","roleplay-solution",...finalTwo].map(byId)].map(q=>q.id);
  }
  function validExam(ids) {
    return Array.isArray(ids)&&ids.length===15&&new Set(ids).size===15&&ids.every(id=>bank.has(id));
  }
  let questions = baseQuestions;

  const KEY = "jini-admin-usagi-mock-v1";
  const BASIC_KEY = "jini-admin-usagi-basic-v1";
  const EXAM_MS = 40 * 60 * 1000;
  const escape = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const canSpeak = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
  const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && window.isSecureContext);
  const synth = window.speechSynthesis;
  let speechToken = 0;
  let stream = null;
  let recorder = null;
  let chunks = [];
  let recordingIndex = -1;
  let recordStarted = 0;
  let busy = false;
  let finishing = false;
  let transitioning = false;
  const recordings = new Map();
  let displayLevel = null;

  const MODES={learn:"학습 모드",practice:"연습 모드",real:"실전 모드"};
  const validMode=v=>Object.prototype.hasOwnProperty.call(MODES,v);
  const studyById=new Map((sharedBank?.studyQuestions||[]).map(q=>[q.id,q]));
  const LEVELS = ["il", "im", "ih"];
  const normalizeLevel = v => LEVELS.includes(v) ? v : v === "intermediate" ? "im" : "il";
  function goalFromBasic() {
    try {
      const saved = JSON.parse(localStorage.getItem(BASIC_KEY) || "null");
      return normalizeLevel(saved && saved.level);
    } catch (_) { return "il"; }
  }
  function emptyState() {
    return { phase: "setup", mode:"learn", level: goalFromBasic(), index: 0, startAt: null, endAt: null, pausedAt:null, elapsedMs:null,
      difficulty: null, finishAt: null, listens: Array(15).fill(0), answered: Array(15).fill(false),
      revealed: Array(15).fill(false), meanings:Array(15).fill(false), hints:Array(15).fill(false), notes: Array(15).fill(""), finishReason: "" };
  }
  function load() {
    const blank = emptyState();
    try {
      const old = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!old || !["setup", "active", "finished"].includes(old.phase)) return blank;
      blank.phase = old.phase;
      blank.mode=validMode(old.mode)?old.mode:(old.phase==="setup"?"learn":"practice");
      if(blank.mode==="learn")for(const name of ["revealed","meanings","hints"])blank[name].fill(true);
      blank.pausedAt=blank.mode!=="real"&&old.phase==="active"&&Number.isFinite(old.pausedAt)&&old.pausedAt>0&&old.pausedAt<=Date.now()&&old.pausedAt>=old.startAt&&old.pausedAt<old.endAt?old.pausedAt:null;
      blank.elapsedMs=Number.isFinite(old.elapsedMs)?Math.max(0,Math.min(EXAM_MS,old.elapsedMs)):null;
      if (old.survey && Array.isArray(old.survey.topics)) blank.survey = old.survey;
      if (validExam(old.questionIds)) blank.questionIds = old.questionIds.slice();
      else if (old.questionIds && old.phase !== "setup") {
        blank.questionIds = old.questionIds;
        blank.unavailableExam = true;
      }
      blank.level = normalizeLevel(old.level);
      blank.index = Math.max(0, Math.min(14, Number.isInteger(old.index) ? old.index : 0));
      blank.startAt = typeof old.startAt === "number" ? old.startAt : null;
      blank.endAt = typeof old.endAt === "number" ? old.endAt : null;
      blank.finishAt = typeof old.finishAt === "number" ? old.finishAt : null;
      blank.difficulty = ["easy", "same", "hard"].includes(old.difficulty) ? old.difficulty : null;
      ["listens", "answered", "revealed", "meanings", "hints", "notes"].forEach(name => {
        if (!Array.isArray(old[name])) return;
        blank[name] = blank[name].map((v, i) => {
          const item = old[name][i];
          if (name === "listens") return Math.max(0, Math.min(2, Number.isInteger(item) ? item : 0));
          if (name === "notes") return typeof item === "string" ? item.slice(0, 2000) : "";
          return item === true;
        });
      });
      blank.finishReason = typeof old.finishReason === "string" ? old.finishReason : "";
      if (blank.phase === "active" && (!blank.startAt || !blank.endAt)) return emptyState();
    } catch (_) { return blank; }
    return blank;
  }
  let state = load();
  let nextMode=state.mode;
  const assisted=()=>state.mode!=="real";
  const visible=(name,i=state.index)=>assisted()&&state[name][i];
  if (validExam(state.questionIds)) questions = state.questionIds.map(byId);
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (_) { setStatus("브라우저 저장을 사용할 수 없어 이 기기에서 진도를 복구하지 못할 수 있어요."); }
  }
  function setStatus(message) {
    const el = root.querySelector("#om-status");
    if (el) el.textContent = message;
  }
  let mouthTimer=0, pauseTimer=0;
  const mouthShapes=["M183 192 Q183 205 200 194 Q217 205 217 192","M183 192 Q200 201 217 192 Q200 220 183 192","M183 192 Q200 201 217 192 Q214 230 200 230 Q186 230 183 192","M183 192 Q200 201 217 192 Q200 212 183 192"];
  function mouth(frame){const el=root.querySelector("#usagi-mouth");if(el){el.setAttribute("d",mouthShapes[frame]);el.setAttribute("fill",frame?"#b96b78":"none");}}
  function quiet(){clearInterval(mouthTimer);clearTimeout(pauseTimer);mouth(0);}
  function talk(){clearInterval(mouthTimer);let i=0;mouth(1);mouthTimer=setInterval(()=>mouth([1,2,1,3,2,1][i++%6]),100);}
  function stopSpeech() {
    quiet();
    speechToken += 1;
    if (synth) synth.cancel();
  }
  function speak(text, limitQuestion) {
    if (!canSpeak) { setStatus("이 브라우저는 음성 재생을 지원하지 않아요. 화면의 영어 질문을 읽고 연습해 주세요."); return; }
    if (limitQuestion) {
      if (state.listens[state.index] >= 2) { setStatus("질문 듣기는 2회까지 연습할 수 있어요."); return; }
      state.listens[state.index] += 1;
      save();
      const el = root.querySelector("#om-replays");
      if (el) el.textContent = "질문 듣기 " + state.listens[state.index] + " / 2회";
      const button = root.querySelector('[data-mock="listen"]');
      if (button) {
        button.disabled = state.listens[state.index] >= 2;
        button.textContent = state.listens[state.index] >= 2 ? "질문 듣기 완료" : "🔊 질문 다시 듣기";
      }
    }
    stopSpeech();
    const token = speechToken;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 1.25;
    const voices = synth.getVoices();
    const voice = voices.find(v => /^en-US$/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (voice) utterance.voice = voice;
    utterance.onstart = () => { if (speechToken === token && limitQuestion) talk(); };
    utterance.onboundary = e => { if (speechToken !== token || !limitQuestion) return; clearTimeout(pauseTimer); talk(); const word=text.slice(e.charIndex).match(/^\S+/)?.[0]||""; pauseTimer=setTimeout(()=>{clearInterval(mouthTimer);mouth(0);},Math.max(100,word.length*48)); };
    utterance.onend = () => { if (speechToken === token) quiet(); if (speechToken === token) setStatus("영어 음성 재생을 마쳤어요."); };
    utterance.onerror = event => { if (speechToken === token) quiet(); if (speechToken === token) setStatus("음성 재생에 실패했어요. 기기의 영어 음성 설정을 확인해 주세요."); };
    try { synth.speak(utterance); setStatus("영어 음성을 재생하고 있어요."); }
    catch (_) { quiet(); setStatus("음성을 시작하지 못했어요."); }
  }
  function stopMediaTracks() {
    if (stream) stream.getTracks().forEach(t => t.stop());
    stream = null;
  }
  async function stopRecording() {
    if (!recorder || recorder.state === "inactive") { stopMediaTracks(); return; }
    const active = recorder;
    await new Promise(resolve => {
      active.addEventListener("stop", resolve, { once: true });
      try { active.stop(); } catch (_) { resolve(); }
    });
  }
  async function startRecording() {
    if (!canRecord) { setStatus("현재 브라우저에서 녹음 기능을 지원하지 않아요. Chrome 또는 다른 지원 브라우저에서 HTTPS로 열어 주세요."); return; }
    if (recorder && recorder.state === "recording") {
      await stopRecording();
      renderQuestion();
      return;
    }
    if (busy || state.pausedAt) {if(state.pausedAt)setStatus("타이머를 재개한 뒤 녹음해 주세요.");return;}
    busy = true;
    stopSpeech();
    try {
      const requestedIndex = state.index, owner=state;
      const acquired = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (section.hidden || finishing || state!==owner || state.pausedAt || state.phase !== "active" || state.index !== requestedIndex) {
        acquired.getTracks().forEach(t => t.stop()); return;
      }
      stream = acquired;
      chunks = [];
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find(t => MediaRecorder.isTypeSupported(t));
      recorder = mime ? new MediaRecorder(acquired, { mimeType: mime }) : new MediaRecorder(acquired);
      recordingIndex = requestedIndex;
      recorder.ondataavailable = event => { if (event.data && event.data.size > 0) chunks.push(event.data); };
      recorder.onstop = () => {
        const i = recordingIndex;
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (blob.size) {
          const prior = recordings.get(i);
          if (prior) URL.revokeObjectURL(prior);
          recordings.set(i, URL.createObjectURL(blob));
        }
        stopMediaTracks();
        recorder = null;
        recordingIndex = -1;
        if (!section.hidden && state.phase === "active" && state.index === i) renderQuestion();
      };
      recorder.onerror = () => setStatus("녹음 중 오류가 발생했어요. 다시 시도해 주세요.");
      recorder.start(200);
      recordStarted = Date.now();
      const recordButton = root.querySelector('[data-mock="record"]');
      if (recordButton) { recordButton.textContent = "■ 녹음 종료"; recordButton.classList.add("is-recording"); }
      const pause=root.querySelector('[data-mock="pause"]');if(pause)pause.disabled=true;
      setStatus("녹음 중이에요. 답변을 마친 후 녹음 종료를 눌러 주세요. 음성은 서버에 전송되지 않아요.");
    } catch (error) {
      stopMediaTracks();
      const denied = error && (error.name === "NotAllowedError" || error.name === "PermissionDeniedError");
      setStatus(denied ? "마이크 권한이 거부됐어요. 브라우저의 사이트 권한에서 마이크를 허용해 주세요." : "녹음을 시작하지 못했어요. 마이크와 브라우저 설정을 확인해 주세요.");
    } finally { busy = false; }
  }
  function timeLeft() { return state.endAt ? Math.max(0, Math.min(EXAM_MS,state.endAt - (state.pausedAt||Date.now()))) : EXAM_MS; }
  function togglePause(){if(!assisted()||busy||finishing||transitioning||recorder?.state==="recording"||timeLeft()<=0)return;if(state.pausedAt){state.endAt+=Math.max(0,Date.now()-state.pausedAt);state.pausedAt=null;}else state.pausedAt=Date.now();save();render();}
  function timeLabel() {
    const seconds = Math.ceil(timeLeft() / 1000);
    return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  }
  const easyPrompts = {
    "movie-1":["What movies do you like? Where do you watch them?","어떤 영화를 좋아하고 어디에서 보나요?"],
    "movie-2":["What do you do when you go to the movies?","영화를 보러 갈 때 무엇을 하나요?"],
    "movie-3":["Tell me about a surprising movie you saw.","놀라웠던 영화를 이야기하세요."],
    "cafe-1":["Tell me about your favorite café.","좋아하는 카페를 설명하세요."],
    "cafe-2":["What do you do at a café?","카페에서 무엇을 하나요?"],
    "cafe-3":["Tell me about a problem you had at a café.","카페에서 겪은 문제를 이야기하세요."],
    "music-new-1":["What music do you like?","어떤 음악을 좋아하나요?"],
    "music-new-2":["When and how do you listen to music?","언제 어떻게 음악을 듣나요?"],
    "music-new-3":["Tell me about a song you remember well.","기억에 남는 노래를 이야기하세요."],
    "cook-1":["What do you like to cook?","무엇을 요리하기 좋아하나요?"],
    "cook-2":["How do you make your favorite dish?","좋아하는 음식을 어떻게 만드나요?"],
    "cook-3":["Tell me about a cooking mistake.","요리하다 실수한 경험을 이야기하세요."],
    "walk-1":["Where do you like to walk?","어디에서 걷기 좋아하나요?"],
    "walk-2":["When and how often do you walk?","언제 얼마나 자주 걷나요?"],
    "walk-3":["Tell me about a walk you remember.","기억에 남는 산책을 이야기하세요."],
    "domestic-1":["Where do you like to travel in your country?","국내 어디로 여행하기 좋아하나요?"],
    "domestic-2":["How do you get ready for a trip?","여행을 어떻게 준비하나요?"],
    "domestic-3":["Tell me about a problem on a trip.","여행 중 문제를 이야기하세요."],
    "staycation-1":["What do you like to do on vacation at home?","집에서 휴가를 보낼 때 무엇을 하기 좋아하나요?"],
    "staycation-2":["What do you do on a day off at home?","집에서 쉬는 날 무엇을 하나요?"],
    "staycation-3":["Tell me about a vacation you spent at home.","집에서 보낸 휴가를 이야기하세요."],
    "unexpected-weather":["How does the weather affect your plans?","날씨가 계획에 어떤 영향을 주나요?"]
  };
  function effectiveDifficulty(index) {
    const initial = Number(state.survey && state.survey.difficulty) || 3;
    const delta = index>=7 ? (state.difficulty==="easy"?-1:state.difficulty==="hard"?1:0) : 0;
    return Math.max(1,Math.min(6,initial+delta));
  }
  function questionText(question,index=state.index) {
    if (!state.questionIds) return [question.prompt,question.meaning];
    const d=effectiveDifficulty(index);
    if(d<=2 && easyPrompts[question.id]) return easyPrompts[question.id];
    if(d>=5 && index>0) return [question.prompt+" Give specific details to support your answer.",question.meaning+" 구체적인 내용을 덧붙여 답변하세요."];
    return [question.prompt,question.meaning];
  }
  function promptFor(question) {
    if (state.questionIds) return questionText(question)[0];
    if (state.index < 7 || state.difficulty === "same") return question.prompt;
    if (state.difficulty === "easy") {
      const easier = {
        travel: "Tell me about a trip you liked. Where did you go and what did you do?",
        "travel-change": "Did you travel differently when you were younger? Tell me about it.",
        "travel-problem": "Tell me about a problem on a trip. What did you do?",
        "roleplay-info": "Call a museum and ask about opening hours, ticket prices, and reservations.",
        "roleplay-change": "Call the museum and ask to change your Saturday booking to Sunday.",
        "roleplay-solution": "Your museum reservation is missing. Explain the problem and ask for help.",
        comparison: "Do you like shopping online or in stores? Tell me why.",
        unexpected: "Do you like spending time alone or with friends? Why?"
      };
      return easier[question.id] || question.prompt;
    }
    return question.prompt + " Please include specific details and explain your reasons.";
  }
  function finishButton() {
    return '<button type="button" class="om-button om-end-button" data-mock="finish"><span aria-hidden="true">■</span> 여기서 시험 종료하기</button>';
  }
  function header() {
    return '<div class="om-header"><div><span class="eyebrow section-eyebrow">OPIc STYLE · UNOFFICIAL PRACTICE</span><h2>오픽 실전 연습</h2><p>15문제 · 40분 · 목표 ' + state.level.toUpperCase() + " · " + MODES[state.mode] + (state.survey && state.questionIds ? " · 난이도 " + effectiveDifficulty(state.index) : "") + '</p></div><div class="om-clock" role="timer" aria-live="off"><span>남은 시간</span><strong id="om-timer">' + timeLabel() + '</strong>'+(assisted()?'<button type="button" class="om-button om-pause" data-mock="pause"'+(recorder?.state==="recording"?' disabled':'')+'>'+(state.pausedAt?'▶ 타이머 재개':'Ⅱ 일시정지')+'</button>':'')+'</div></div>' +
      '<div class="om-progress-label"><span>문제 ' + (state.index + 1) + ' / 15</span><span>연습 완료 ' + state.answered.filter(Boolean).length + ' / 15</span></div><progress max="15" value="' + (state.index + 1) + '" aria-label="현재 문제"></progress>' + '<div class="om-end-top">' + finishButton() + '</div>';
  }

  const surveyGroups = [["여가 활동",2,["영화 보기","공연 보기","콘서트 보기","공원 가기","캠핑","해변 가기","카페 가기","쇼핑","TV 시청","게임","드라이브","박물관"]],["취미·관심사",1,["음악 감상","요리","독서","사진 촬영","악기 연주","글쓰기"]],["운동",1,["걷기","조깅","등산","자전거","수영","헬스","운동하지 않음"]],["휴가·출장",1,["국내 여행","해외 여행","집에서 보내는 휴가","국내 출장","해외 출장"]]];
  function surveyMarkup() {
    const radio = (name, label, items) => '<fieldset><legend>'+label+'</legend>'+items.map(v=>'<label class="om-survey-option"><input required type="radio" name="'+name+'" value="'+escape(v)+'"> '+escape(v)+'</label>').join("")+'</fieldset>';
    return '<form id="om-survey"><div id="om-survey-step"><p class="om-step-label">STEP 1 / 2</p><h3 tabindex="-1" id="om-survey-title">Background Survey · 사전 설문</h3>'+radio("work","1. 직업",["직장인","자영업","일 경험 없음","기타"])+radio("student","2. 학생 여부",["학생","학생 아님"])+radio("home","3. 거주 형태",["혼자 거주","가족과 거주","친구와 거주","기숙사","기타"])+surveyGroups.map((g,i)=>'<fieldset><legend>'+(i+4)+'. '+g[0]+' (최소 '+g[1]+'개)</legend><div class="om-survey-grid">'+g[2].map(v=>'<label class="om-survey-option"><input type="checkbox" name="topic'+i+'" value="'+escape(v)+'"> '+escape(v)+'</label>').join("")+'</div></fieldset>').join("")+'<p id="om-survey-count" role="status">선택 0 / 최소 12개</p><p class="om-note">이 설문은 JINI 연습용이며 실제 시험의 전체 선택지를 그대로 복제한 것은 아닙니다. 현재 맞춤 출제 지원 주제: 영화 보기, 카페 가기, 음악 감상, 요리, 걷기, 국내 여행, 집에서 보내는 휴가· 쇼핑. 그 외 선택지는 공통 문제로 보완해요.</p><button type="button" class="om-button om-primary om-step-button" data-mock="survey-next">다음 · 자기평가 →</button></div><div id="om-assessment-step" hidden><p class="om-step-label">STEP 2 / 2</p><h3 tabindex="-1" id="om-assessment-title">Self Assessment · 자기평가</h3><p class="om-note">현재 말하기 실력에 맞는 난이도를 선택하세요. 목표 등급과는 별개예요.</p><fieldset><legend>최초 난이도</legend><select id="om-difficulty-initial" aria-label="최초 난이도">'+[1,2,3,4,5,6].map(n=>'<option value="'+n+'" '+(n===3?'selected':'')+'>'+n+'단계 · '+["단어 중심","짧은 문장","일상 설명","경험 설명","상세한 비교","복잡한 의견"][n-1]+'</option>').join("")+'</select></fieldset><p id="om-survey-summary" class="om-note"></p></div></form>';
  }
  function readSurvey() {
    const form=root.querySelector("#om-survey");
    if(!form || !form.reportValidity()) return null;
    const data=new FormData(form);
    const topics=surveyGroups.map((g,i)=>data.getAll("topic"+i));
    if(topics.some((a,i)=>a.length<surveyGroups[i][1]) || topics.flat().length<12) {
      root.querySelector("#om-survey-count").textContent="각 분류 최소 선택 수와 전체 12개 이상을 충족해 주세요."; root.querySelector("#om-survey-count").scrollIntoView({block:"center"}); return null;
    }
    if(topics[2].includes("운동하지 않음") && topics[2].length>1) {
      root.querySelector("#om-survey-count").textContent="운동하지 않음과 다른 운동은 함께 선택할 수 없어요.";root.querySelector("#om-survey-count").scrollIntoView({block:"center"});return null;
    }
    return {work:data.get("work"),student:data.get("student"),home:data.get("home"),topics:topics.flat(),difficulty:Number(root.querySelector("#om-difficulty-initial").value)};
  }
  function modePicker(mode){
    const options=[["learn","해석·힌트·예시 답변 기본 표시"],["practice","직접 답변하고 필요할 때 도움말 확인"],["real","도움말 없이 진행, 종료 후 전체 복습"]];
    return '<div class="om-mode-picker"><strong>시험 모드 선택</strong><div class="om-mode-grid" role="group" aria-label="시험 모드">'+options.map(([v,d])=>'<button type="button" class="om-button om-mode-choice'+(v===mode?' is-selected':'')+'" data-mock="mode" data-value="'+v+'" aria-pressed="'+(v===mode)+'"><strong>'+MODES[v]+'</strong><small>'+d+'</small></button>').join("")+'</div></div>';
  }
  function hintPanel(q){
    const data=studyById.get(q.studyId);
    if(!data?.hint&&!data?.expressions?.length)return "";
    return '<div class="om-hint"><strong>답변 구성 가이드</strong><p>'+escape(data.hint)+'</p><strong>핵심 단어와 표현</strong><ul>'+ (data.expressions||[]).map(e=>'<li>'+escape(e)+'</li>').join("")+'</ul></div>';
  }
  function renderSetup() {
    root.innerHTML = '<div class="om-intro"><span class="eyebrow section-eyebrow">JINI MOCK INTERVIEW</span><h2>실제 오픽 흐름에 맞춘 15문제 연습</h2><p>사전 설문과 난이도를 선택하고 학습·연습·실전 모드로 진행하세요. 모드에 따라 한국어 해석, 힌트, 예시 답변을 확인할 수 있어요.</p><div class="om-features"><span>15문제</span><span>40분 제한</span><span>영어 질문 듣기 2회</span><span>음성 녹음(지원 기기)</span><span>끝난 뒤 전체 복습</span></div>' + surveyMarkup() + '<div id="om-assessment-actions" hidden><label class="om-goal-label" for="om-goal">목표 수준</label><select id="om-goal"><option value="il"' + (state.level === "il" ? " selected" : "") + '>IL 목표</option><option value="im"' + (state.level === "im" ? " selected" : "") + '>IM 목표</option><option value="ih"' + (state.level === "ih" ? " selected" : "") + '>IH 목표</option></select><p class="om-note">질문 7번을 마친 후 두 번째 세션의 연습 난이도를 선택할 수 있어요. 질문은 실제 시험 기출이 아닌 JINI 창작 문제예요.</p><p class="om-note">녹음 파일은 브라우저에만 임시로 보관되고 새로고침하면 사라져요. 문항 진행과 글로 적은 답변은 이 브라우저에 저장돼요. 공식 등급 채점은 제공하지 않아요.</p>' + modePicker(state.mode) + '<div class="om-controls"><button type="button" class="om-button" data-mock="survey-back">← 설문 수정</button><button type="button" class="om-button om-primary" data-mock="start">실전 모의시험 시작 →</button></div></div></div>';
    const previous = state.survey;
    if(previous && Array.isArray(previous.topics)){
      root.querySelectorAll("#om-survey input").forEach(input=>{
        input.checked=input.type==="checkbox"?previous.topics.includes(input.value):previous[input.name]===input.value;
      });
      const d=root.querySelector("#om-difficulty-initial");
      if(d && Number(previous.difficulty)>=1 && Number(previous.difficulty)<=6) d.value=String(previous.difficulty);
      root.querySelector("#om-survey-count").textContent="선택 "+root.querySelectorAll("#om-survey input[type=checkbox]:checked").length+" / 최소 12개";
    }
  }
  function showSetupStep(assessment) {
    root.querySelector("#om-survey-step").hidden=assessment;
    root.querySelector("#om-assessment-step").hidden=!assessment;
    root.querySelector("#om-assessment-actions").hidden=!assessment;
    const heading=root.querySelector(assessment?"#om-assessment-title":"#om-survey-title");
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:"start"});
  }
  function renderBreak() {
    root.innerHTML = header() + '<article class="om-panel om-break"><span class="om-pill">SESSION 2</span><h3>1차 세션을 마쳤어요</h3><p>실제 오픽처럼 두 번째 세션에 앞서 연습 난이도를 고를 수 있어요. 이 선택은 최초 난이도를 기준으로 한 단계 낮추거나 높여 두 번째 세션의 질문 표현에 반영해요. 공식 난이도 조정과 동일하지는 않아요.</p><div class="om-difficulty"><button type="button" data-mock="difficulty" data-value="easy">더 쉽게</button><button type="button" data-mock="difficulty" data-value="same">비슷하게</button><button type="button" data-mock="difficulty" data-value="hard">더 어렵게</button></div><p class="om-note" id="om-status" role="status">'+(state.pausedAt?"타이머가 일시정지되어 있어요.":"40분 타이머는 계속 진행돼요.")+'</p></article>';
  }
  function example(question, level) {
    const answer = question[level] || question.il;
    return '<div class="om-example"><div class="om-example-heading"><strong>' + level.toUpperCase() + ' 예시 답변</strong><button type="button" class="om-button om-small" data-mock="model-audio">🔊 예시 듣기</button></div><p lang="en" class="om-example-en">' + escape(answer.text) + '</p><p class="om-example-ko">' + escape(answer.ko) + '</p><p class="om-note">실제 점수나 등급을 보장하지 않는 학습용 답변이에요. 자신의 이야기로 바꿔 말해 보세요.</p><div class="om-level-options" role="group" aria-label="예시 답변 수준">' + LEVELS.map(v => '<button type="button" class="om-button om-level-choice' + (v===level?' is-selected':'') + '" data-mock="alternate" data-value="'+v+'" aria-pressed="'+(v===level)+'">'+v.toUpperCase()+(v==="il"?" 기본":v==="im"?" 중급":" 참고")+'</button>').join("") + '</div></div>';
  }
  function renderQuestion() {
    if (state.phase !== "active") return render();
    const q = questions[state.index], i = state.index;
    displayLevel = displayLevel || state.level;
    const answered=state.answered[i], revealed=visible("revealed",i), meaning=visible("meanings",i), hint=visible("hints",i), hasHint=!!hintPanel(q);
    const canRepeat = canSpeak && state.listens[i] < 2;
    root.innerHTML = header() +
      '<div class="usagi-stage"><svg viewBox="0 0 400 310" role="img" aria-label="우사기 면접관"><rect width="400" height="310" fill="#deddf4"/><g stroke="#39291e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#fff0ce"><path d="M150 110 Q112 12 151 9 Q183 6 193 100 Q207 6 239 9 Q278 12 246 110"/><path d="M145 24 Q132 28 157 94 M240 24 Q253 28 229 94" stroke="#f6b6c4" stroke-width="17"/><ellipse cx="200" cy="179" rx="133" ry="100"/><path d="M129 260 Q111 293 145 294 Q171 294 166 271 M271 260 Q289 293 255 294 Q229 294 234 271"/><path d="M110 147 Q125 121 153 123 M247 123 Q275 121 290 147" fill="none" stroke-width="5"/></g><g fill="#39291e"><circle cx="151" cy="170" r="14"/><circle cx="249" cy="170" r="14"/></g><g fill="white"><circle cx="148" cy="165" r="5"/><circle cx="246" cy="165" r="5"/></g><g fill="#f5aebc"><ellipse cx="112" cy="199" rx="24" ry="17"/><ellipse cx="288" cy="199" rx="24" ry="17"/></g><g stroke="#39291e" stroke-width="5" stroke-linecap="round"><path d="M100 204l5 -10m7 10l5 -10m7 10l5 -10m146 10l5 -10m7 10l5 -10m7 10l5 -10"/><path id="usagi-mouth" d="M183 192 Q183 205 200 194 Q217 205 217 192" fill="none"/></g><path d="M0 298H400" stroke="#aa8064" stroke-width="5"/></svg></div><article class="om-panel"><div class="om-panel-top"><span class="om-pill">' + (i < 7 ? "SESSION 1" : "SESSION 2") + (assisted()?' · '+escape(q.topic):'') + '</span><span id="om-replays" class="om-note">질문 듣기 ' + state.listens[i] + ' / 2회</span></div><h3>Question ' + (i + 1) + '</h3><p class="om-prompt" lang="en">' + escape(promptFor(q)) + '</p><div class="om-controls"><button type="button" class="om-button om-primary" data-mock="listen"' + (!canRepeat ? " disabled" : "") + '>' + (state.listens[i] >= 2 ? "질문 듣기 완료" : "🔊 질문 듣기") + '</button>' + (assisted()?'<button type="button" class="om-button" data-mock="meaning" aria-expanded="'+meaning+'">'+(meaning?"한국어 질문 숨기기":"한국어 질문 보기")+'</button>':'') + '</div>'+(meaning?'<p class="om-meaning" id="om-meaning">'+escape(questionText(q,i)[1])+'</p>':'')+'</article>' +
      (assisted()?'<div class="om-controls om-help-controls">'+(hasHint?'<button type="button" class="om-button" data-mock="hint" aria-expanded="'+hint+'">'+(hint?"표현 힌트 숨기기":"표현 힌트 보기")+'</button>':'')+'<button type="button" class="om-button" data-mock="example" aria-expanded="'+revealed+'">'+(revealed?"예시 답변 숨기기":"예시 답변 보기")+'</button></div>'+(hint?hintPanel(q):"")+'<div id="om-example-wrap"'+(!revealed?" hidden":"")+'>'+(revealed?example(q,displayLevel):"")+'</div>':"") +
      '<article class="om-panel"><h3>나의 답변</h3><p class="om-note">영어로 직접 말해 보세요. 글로 적는 답변은 선택 사항이며 실제 오픽에서는 말하기로 평가해요.</p><div class="om-controls"><button type="button" class="om-button' + (recorder && recorder.state === "recording" ? " is-recording" : "") + '" data-mock="record"' + (!canRecord || state.pausedAt ? " disabled" : "") + '>' + (recorder && recorder.state === "recording" ? "■ 녹음 종료" : "🎤 답변 녹음") + '</button><span class="om-note">' + (canRecord ? "녹음 파일은 현재 화면에만 임시 보관돼요." : "현재 브라우저는 녹음을 지원하지 않아요.") + '</span></div>' +
      (recordings.has(i) ? '<div class="om-audio"><strong>내 녹음 재생</strong><audio controls preload="none" src="' + recordings.get(i) + '"></audio></div>' : '') +
      '<label class="om-note" for="om-note">답변 메모 (선택)</label><textarea id="om-note" rows="3" maxlength="2000" placeholder="영어로 말한 내용을 적거나 핵심 표현을 메모해 보세요.">' + escape(state.notes[i]) + '</textarea><p id="om-status" class="om-status" role="status">' + (answered ? (assisted()?"답변 연습 완료! 필요하면 예시 답변을 비교해 보세요.":"답변 완료! 다음 문제로 이동하세요.") : "준비가 되면 녹음하거나 직접 영어로 답해 보세요.") + '</p>' +
      '<div class="om-controls"><button type="button" class="om-button om-primary" data-mock="answer">' + (answered?"✓ 답변 완료 표시됨":"답변 완료") + '</button><button type="button" class="om-button" data-mock="next">' + (i === 14 ? "모의시험 마치기" : "다음 문제 →") + '</button></div></article>' +
      '<div class="om-end-link">' + finishButton() + '</div>';
  }
  function renderResults() {
    const attempted = state.answered.filter(Boolean).length;
    const elapsed = state.elapsedMs??(state.startAt ? Math.min(EXAM_MS, Math.max(0, (state.finishAt || Date.now()) - state.startAt)) : 0);
    const minutes = Math.floor(elapsed / 60000);
    root.innerHTML = '<div class="om-intro"><span class="eyebrow section-eyebrow">PRACTICE COMPLETE</span><h2>모의시험을 마쳤어요</h2><p>' + (state.finishReason === "timeout" ? "40분이 종료됐어요. " : "") + MODES[state.mode] + ' · 15문제 중 ' + attempted + '문제를 연습 완료로 표시했어요. 연습 시간 약 ' + minutes + '분.</p><p class="om-note">공식 점수나 IL·IM·IH 등급을 자동 산정하지 않아요. 아래에서 질문, 내 메모, 예시 답변을 비교해 보세요. 녹음은 이 탭에서만 재생 가능하며 새로고침하면 사라져요.</p>' + modePicker(nextMode) + '<button type="button" class="om-button om-primary" data-mock="restart">새 모의시험 시작하기</button></div><div class="om-review-list">' +
      questions.map((q, i) => '<details class="om-review"><summary><span>' + String(i + 1).padStart(2, "0") + ' · ' + escape(q.topic) + '</span><strong>' + (state.answered[i] ? "연습 완료" : "건너뜀") + '</strong></summary><p lang="en" class="om-review-q">' + escape(questionText(q,i)[0]) + '</p><p class="om-note">' + escape(questionText(q,i)[1]) + '</p>' +
        (state.notes[i] ? '<div class="om-review-notes"><strong>내 답변 메모</strong><p>' + escape(state.notes[i]) + '</p></div>' : '') +
        (recordings.has(i) ? '<div class="om-audio"><strong>내 녹음</strong><audio controls preload="none" src="' + recordings.get(i) + '"></audio></div>' : '') +
        hintPanel(q)+'<div class="om-review-examples"><strong>IL 예시</strong><p lang="en">' + escape(q.il.text) + '</p><p class="om-note">' + escape(q.il.ko) + '</p><strong>IM 예시</strong><p lang="en">' + escape(q.im.text) + '</p><p class="om-note">' + escape(q.im.ko) + '</p><strong>IH 예시</strong><p lang="en">' + escape(q.ih.text) + '</p><p class="om-note">' + escape(q.ih.ko) + '</p>' + (q.studyId ? '<button type="button" class="om-button om-study-link" data-mock="study-question" data-value="' + escape(q.studyId) + '">이 문제 기초 답변 훈련으로 복습 →</button>' : "") + '</div></details>').join("") + '</div>';
  }
  function render() {
    stopSpeech();
    if (state.unavailableExam) { root.innerHTML = '<div class="om-intro"><h2>저장된 시험 문제를 불러올 수 없어요.</h2><p>기존 답변 기록을 잘못된 문제와 연결하지 않도록 시험을 잠시 중단했습니다.</p><button type="button" class="om-button" data-mock="restart">기존 시험을 끝내고 새 시험 시작</button></div>'; return; }
    if (state.phase === "setup") renderSetup();
    else if (state.phase === "finished") renderResults();
    else if (timeLeft() <= 0) { finish("timeout"); }
    else if (state.index === 7 && !state.difficulty) renderBreak();
    else renderQuestion();
    updateClock();
  }
  function updateClock() {
    const el = root.querySelector("#om-timer");
    if (el) el.textContent = timeLabel();
  }
  async function finish(reason) {
    if (state.phase === "finished" || finishing) return;
    finishing = true;
    await stopRecording();
    stopSpeech();
    state.elapsedMs=EXAM_MS-timeLeft();state.pausedAt=null;
    nextMode=state.mode;
    state.phase = "finished";
    state.finishReason = reason || "completed";
    state.finishAt = Date.now();
    save();
    renderResults();
    finishing = false;
  }
  async function next() {
    if (busy || transitioning || finishing || state.phase !== "active") return;
    transitioning=true;
    try{
      await stopRecording();
      if(finishing||state.phase!=="active")return;
      stopSpeech();
      displayLevel = null;
      if (state.index >= 14) { await finish("completed"); return; }
      state.index += 1;
      save();
      render();
      if (!section.hidden) section.scrollIntoView({ block: "start", behavior: "smooth" });
    }finally{transitioning=false;}
  }
  function start() {
    const choice = root.querySelector("#om-goal");
    const level = normalizeLevel(choice && choice.value);
    const survey = readSurvey();
    if (!survey) return;
    const mode=state.mode;
    state = emptyState();state.mode=mode;
    if(mode==="learn")for(const name of ["revealed","meanings","hints"])state[name].fill(true);
    state.survey = survey;
    state.questionIds = buildExam(survey);
    if (!validExam(state.questionIds)) { state=emptyState(); renderSetup(); setStatus("문제 구성에 실패했어요. 다시 선택해 주세요."); return; }
    questions = state.questionIds.map(byId);
    state.level = level;
    state.phase = "active";
    state.startAt = Date.now();
    state.endAt = state.startAt + EXAM_MS;
    displayLevel = null;
    save();
    renderQuestion();
  }
  function restart() {
    stopSpeech();
    recordings.forEach(url => URL.revokeObjectURL(url));
    recordings.clear();
    const selectedGoal = state.level, previousSurvey = state.survey;
    state = emptyState();
    state.survey = previousSurvey;
    state.mode=nextMode;
    questions = baseQuestions;
    state.level = selectedGoal;
    save();
    renderSetup();
  }
  root.addEventListener("submit", event => { if(event.target.id==="om-survey") event.preventDefault(); });
  root.addEventListener("input", event => {
    if (event.target.closest("#om-survey")) { const n=root.querySelector("#om-survey-count"); if(n) n.textContent="선택 "+root.querySelectorAll("#om-survey input[type=checkbox]:checked").length+" / 최소 12개"; return; }
    if (event.target.id !== "om-note" || state.phase !== "active") return;
    state.notes[state.index] = event.target.value;
    save();
  });
  root.addEventListener("click", async event => {
    const button = event.target.closest("button[data-mock]");
    if (!button || button.disabled) return;
    const action = button.dataset.mock;
    if(action==="mode"&&(state.phase==="setup"||state.phase==="finished")&&validMode(button.dataset.value)){nextMode=button.dataset.value;if(state.phase==="setup"){state.mode=nextMode;save();}root.querySelectorAll('[data-mock="mode"]').forEach(el=>{const selected=el.dataset.value===nextMode;el.classList.toggle("is-selected",selected);el.setAttribute("aria-pressed",String(selected));});return;}
    if (action === "survey-next" && state.phase === "setup") {
      const survey=readSurvey(); if(!survey) return;
      root.querySelector("#om-survey-summary").textContent="선택한 주제 "+survey.topics.length+"개 · "+survey.topics.join(", ");
      showSetupStep(true); return;
    }
    if (action === "survey-back" && state.phase === "setup") { showSetupStep(false); return; }
    if (action === "start" && state.phase === "setup") { start(); return; }
    if (action === "restart") { if(state.unavailableExam && !window.confirm("기존 시험 기록을 새 시험으로 바꿀까요?")) return; restart(); return; }
    if (state.unavailableExam) return;
    if (action === "study-question" && state.phase === "finished") {
      if(typeof window.JINI_OPIC_OPEN_STUDY==="function")window.JINI_OPIC_OPEN_STUDY(button.dataset.value);
      return;
    }
    if (action === "difficulty") {
      if (state.phase !== "active" || state.index !== 7 || state.difficulty || !["easy","same","hard"].includes(button.dataset.value)) return;
      state.difficulty = button.dataset.value;
      save();
      renderQuestion();
      return;
    }
    if (state.phase !== "active" || finishing || transitioning) return;
    const q = questions[state.index];
    if(action==="pause"){togglePause();return;}
    if(state.index===7&&!state.difficulty&&action!=="finish")return;
    if(!assisted()&&["meaning","hint","example","alternate","model-audio"].includes(action))return;
    if (action === "listen") { speak(promptFor(q), true); return; }
    if (["meaning","hint","example"].includes(action)) {
      const name={meaning:"meanings",hint:"hints",example:"revealed"}[action];state[name][state.index]=!state[name][state.index];stopSpeech();save();renderQuestion();return;
    }
    if (action === "record") { await startRecording(); return; }
    if (action === "answer") {
      if(busy)return;
      transitioning=true;
      try{
        await stopRecording();
        if(finishing||state.phase!=="active")return;
        state.answered[state.index] = true;
        // Answer completion is independent from optional model-answer visibility.
        displayLevel = state.level;
        save();
        renderQuestion();
      }finally{transitioning=false;}
      return;
    }
    if (action === "alternate") {
      if (!visible("revealed") || !LEVELS.includes(button.dataset.value)) return;
      stopSpeech();
      displayLevel = button.dataset.value;
      const wrap = root.querySelector("#om-example-wrap");
      if (wrap) { wrap.innerHTML = example(q, displayLevel); const selected=wrap.querySelector('[data-value="' + displayLevel + '"]'); if(selected) selected.focus(); }
      return;
    }
    if (action === "model-audio" && visible("revealed")) { speak((q[displayLevel || state.level] || q.il).text, false); return; }
    if (action === "next") { await next(); return; }
    if (action === "finish") { if (window.confirm("여기서 시험을 종료할까요? 지금까지의 답변과 메모는 결과 화면에서 확인할 수 있어요.")) await finish("early"); return; }
  });
  new MutationObserver(() => {
    if (section.hidden) { stopSpeech(); if (recorder) stopRecording(); }
    else if (state.phase === "active") render();
  }).observe(section, { attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("pagehide", () => { stopSpeech(); if (recorder) stopRecording(); });
  window.setInterval(() => {
    if (state.phase !== "active" || state.unavailableExam) return;
    if (timeLeft() <= 0) { finish("timeout"); return; }
    updateClock();
  }, 1000);
  render();
}());
