(function () {
  "use strict";
  const sharedBank = window.JINI_OPIC_BANK;
  const questions = sharedBank ? sharedBank.studyQuestions : window.JINI_OPIC_QUESTIONS;
  const root = document.getElementById("opic-basic-root");
  const list = document.getElementById("opic-list-root");
  const section = document.getElementById("opic-basic-section");
  if (!root || !list || !questions || !questions.length) return;
  const KEY = "jini-opic-basic-v1";
  const levels = { il: "IL 목표", im: "IM 목표", ih: "IH 목표" };
  // All targets start with the same short foundation and then use a complete level-specific answer.
  const expandedAnswer = q => state.level === "ih" ? q.answers.ih : state.level === "im" ? q.answers.intermediate : q.answers.ilExpanded || q.answers.basic;
  const expandedTranslation = q => q.answerTranslations?.[state.level] || "";
  const modelAnswer = q => expandedAnswer(q);
  // Natural Korean meanings for the short examples; these are study examples, not the learner's details.
  const basicTranslations = {
      "intro": "저는 지니이고 서울에 살아요. 퇴근 후에는 산책하는 걸 좋아해요.",
      "routine": "저는 보통 일곱 시에 일어나요. 퇴근 후에는 저녁을 먹고 집에서 쉬어요.",
      "workplace": "저는 지하철역 근처의 작은 사무실에서 일해요. 동료들이 친절해요.",
      "work-break": "저는 보통 동료들과 점심을 먹어요. 식사 후에는 가끔 짧게 산책해요.",
      "weekend": "저는 토요일에 늦잠 자는 걸 좋아해요. 보통 오후에는 친구를 만나 커피를 마셔요.",
      "last-weekend": "지난 주말에는 친구와 공원에 갔어요. 강가에서 샌드위치를 먹었어요.",
      "hobby": "저는 여가 시간에 요리하는 걸 좋아해요. 보통 일요일마다 새로운 요리법을 시도해요.",
      "music": "저는 팝 음악을 좋아해요. 출근하는 지하철에서 팝 음악을 들어요.",
      "favorite-food": "저는 김치찌개를 정말 좋아해요. 따뜻하고 매콤하며 밥과 잘 어울려요.",
      "restaurant": "집 근처에 작은 국숫집이 있어요. 음식도 맛있고 사장님도 친절하세요.",
      "travel": "작년에 가족과 부산에 갔어요. 해변을 걷고 해산물을 먹었어요.",
      "travel-problem": "여행 중 기차를 놓친 적이 있어요. 도움을 요청하고 다음 기차를 탔어요.",
      "home": "저는 서울의 작은 아파트에 살아요. 가장 좋아하는 곳은 창가에 있는 소파예요.",
      "neighborhood": "저희 동네는 조용하고 편리해요. 몇 분만 걸으면 좋은 공원이 있어요.",
      "friend": "제 친한 친구 미나는 재미있고 친절해요. 대학에서 만났고 지금도 매주 연락해요.",
      "meet-friends": "저와 친구들은 보통 함께 저녁을 먹어요. 동네의 새로운 식당에 가 보는 걸 좋아해요.",
      "exercise": "저는 저녁 식사 후에 약 30분간 걸어요. 스트레스를 덜 받는 데 도움이 돼요.",
      "exercise-memory": "지난봄에 친구와 등산을 갔어요. 올라가는 길은 힘들었지만 경치가 정말 멋졌어요.",
      "shopping": "저는 보통 집 근처 쇼핑몰에서 옷을 사요. 사기 전에 직접 입어 보는 걸 좋아해요.",
      "shopping-problem": "너무 작은 신발을 한 켤레 샀어요. 가게에 다시 가져가서 더 큰 사이즈로 바꿨어요."
  };
  const foundationMeaning = q => q.foundation?.ko || basicTranslations[q.id] || "";
  const ids = new Set(questions.map(q => q.id));
  let topicFilter = "", typeFilter = "";
  const roleplaySets = sharedBank?.roleplaySets || [];
  let roleplayScope = null, roleplayCategory = "";
  const comparisonIds = new Set(sharedBank?.comparisonIds || []);
  const unexpectedIds = new Set(sharedBank?.unexpectedIds || []);
  let storageFailed = false;
  function load() {
    const clean = { lastId: questions[0].id, level: "il", completed: [], answers: {} };
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!saved || typeof saved !== "object") return clean;
      if (ids.has(saved.lastId)) clean.lastId = saved.lastId;
      if (Object.hasOwn(levels, saved.level)) clean.level = saved.level;
      else if (saved.level === "basic") clean.level = "il";
      else if (saved.level === "intermediate") clean.level = "im";
      if (Array.isArray(saved.completed)) clean.completed = [...new Set(saved.completed.filter(id => ids.has(id)))];
      questions.forEach(q => {
        if (saved.answers && Object.hasOwn(saved.answers, q.id) && typeof saved.answers[q.id] === "string")
          clean.answers[q.id] = saved.answers[q.id].slice(0, 10000);
      });
    } catch (_) { storageFailed = true; }
    return clean;
  }
  const state = load();
  let index = questions.findIndex(q => q.id === state.lastId);
  let recognition = null, utterance = null;
  let session = 0, speechSession = 0;
  const hub = document.getElementById("speaking-hub-root");
  const recordsRoot = document.getElementById("opic-records-root");
  const recordsSection = document.getElementById("opic-records-section");
  const roleplayRoot = document.getElementById("opic-roleplay-root");
  const comparisonRoot = document.getElementById("opic-comparison-root");
  const comparisonSection = document.getElementById("opic-comparison-section");
  const unexpectedRoot = document.getElementById("opic-unexpected-root");
  const unexpectedSection = document.getElementById("opic-unexpected-section");
  const roleplaySection = document.getElementById("opic-roleplay-section");
  const synth = window.speechSynthesis;
  const canSpeak = !!(synth && window.SpeechSynthesisUtterance);
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canRecognize = !!(Recognition && window.isSecureContext);
  const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]));
  const current = () => questions[index];
  const button = (label, action, primary, extra = "") => '<button type="button" class="op-btn' + (primary ? ' op-primary' : '') + '" data-op="' + action + '" ' + extra + '>' + label + '</button>';
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageFailed = false; }
    catch (_) { storageFailed = true; }
    const status = document.getElementById("op-save-status");
    if (status) status.textContent = storageFailed ? "브라우저에 저장할 수 없어 이번 화면에서만 기록을 유지해요. 중요한 답변은 복사해 주세요." : "이 브라우저에 학습 기록을 저장했어요.";
  }
  function status(text) { const el = document.getElementById("op-audio-status"); if (el) el.textContent = text; }
  function stopSpeech() {
    speechSession += 1;
    if (utterance && synth) synth.cancel();
    utterance = null;
  }
  function stopRecognition() {
    if (!recognition) return;
    const old = recognition;
    recognition = null;
    old.onresult = old.onerror = old.onend = null;
    try { old.abort(); } catch (_) { /* Already stopped. */ }
    const mic = document.getElementById("op-mic");
    if (mic) { mic.textContent = "🎤 말해서 입력"; mic.setAttribute("aria-pressed", "false"); }
    const input = document.getElementById("op-answer");
    if (input) input.readOnly = false;
  }
  function stop() { session += 1; stopRecognition(); stopSpeech(); }
  function speak(text) {
    stopRecognition();
    stopSpeech();
    if (!canSpeak) { status("이 브라우저에서는 음성 재생을 지원하지 않아요. 화면의 영어 문장으로 연습해 주세요."); return; }
    const token = speechSession;
    const voice = synth.getVoices().find(v => /^en[-_]US$/i.test(v.lang)) || synth.getVoices().find(v => /^en\b/i.test(v.lang));
    utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    if (voice) utterance.voice = voice;
    utterance.onend = () => { if (token === speechSession) { utterance = null; status("재생을 마쳤어요. 소리 내어 따라 해 보세요."); } };
    utterance.onerror = event => { if (token === speechSession) { utterance = null; status(["canceled", "interrupted"].includes(event.error) ? "재생을 멈췄어요." : "음성을 재생하지 못했어요. 기기의 영어 음성 설정을 확인하고 다시 눌러 주세요."); } };
    try { status("영어 음성을 재생하고 있어요."); synth.speak(utterance); }
    catch (_) { utterance = null; status("음성을 시작하지 못했어요. 다시 눌러 주세요."); }
  }

  function renderHub() {
    if (!hub) return;
    const cards = [
      { icon: "📘", title: "기초 답변 훈련", summary: "예시 듣기·답변 확장·직접 말하기", action: "basic" },
      { icon: "💬", title: "주제별 답변 연습", summary: "통합 문제은행 "+questions.length+"개 질문 · 주제별 필터", action: "topics" },
      { icon: "🎤", title: "실전 모의시험", summary: "서베이·15문제·40분·녹음", action: "mock" },
      { icon: "📊", title: "학습 기록·복습", summary: "완료한 질문·내 답변·최근 모의시험", action: recordsRoot ? "records" : "topics" },
      { icon: "🎧", title: "질문 듣고 답하기", summary: "질문을 듣고 즉석에서 말하기", coming: true },
      { icon: "🎭", title: "롤플레이 연습", summary: roleplaySets.length+"개 상황 · 정보 문의·문제 해결·관련 경험", action: "roleplay", coming: !roleplayRoot || !roleplaySets.length },
      { icon: "🔄", title: "비교·심화 질문 연습", summary: comparisonIds.size+"문항 · 변화·선호·의견", action: "comparison", coming: !comparisonRoot || !comparisonIds.size },
      { icon: "🎲", title: "돌발 질문 연습", summary: unexpectedIds.size+"문항 · 일상·경험·문제 해결", action: "unexpected", coming: !unexpectedRoot || !unexpectedIds.size }
    ];
    hub.innerHTML = '<div class="op-hub-target"><label for="op-hub-level">🎯 목표 수준</label><select id="op-hub-level" aria-label="스피킹 목표 수준">' + Object.entries(levels).map(([key, label]) => '<option value="' + key + '"' + (key === state.level ? " selected" : "") + '>' + label + '</option>').join("") + '</select><p>IL: 짧고 명확하게 · IM: 이유와 경험을 연결 · IH: 구체적이고 풍부하게</p></div>' + '<div class="op-hub-grid">' + cards.map(card =>
        (card.coming ? '<article class="op-hub-card op-hub-coming">' : '<button type="button" class="op-hub-card" data-hub="' + card.action + '">') +
        '<span class="op-hub-icon" aria-hidden="true">' + card.icon + '</span><span class="op-hub-copy"><strong>' + card.title + '</strong><small>' + card.summary + '</small></span>' +
        (card.coming ? '<span class="op-hub-upcoming">준비 중</span></article>' : '<span class="op-hub-arrow" aria-hidden="true">›</span></button>')
      ).join("") + '</div><p class="op-note">진도는 현재 브라우저에 저장해요. 음성 인식은 기기 및 브라우저 지원 여부에 따라 사용 가능해요.</p>';
  }
  function updateLevel(nextLevel) {
    if (!Object.hasOwn(levels, nextLevel) || state.level === nextLevel) return;
    stop();
    state.level = nextLevel;
    save();
    renderQuestion();
    document.getElementById("op-level")?.focus({preventScroll:true});
    renderHub();
    status("목표 수준을 " + levels[state.level] + "로 바꿨어요.");
  }
  if (hub) hub.addEventListener("change", event => {
    if (event.target.id === "op-hub-level") updateLevel(event.target.value);
  });
  function decorateQuestion() {
    const answer = document.getElementById("op-answer");
    answer.insertAdjacentHTML("afterend", '<div class="op-checkbar">' + button("✦ 내 답변 기본 점검", "review") + '<p class="op-note">문장 길이와 연결 표현을 확인하는 간단한 자동 점검이에요. AI 채점이나 발음 평가는 아니에요.</p></div><div id="op-draft-feedback" class="op-draft-feedback" role="status" hidden></div>');
  }
  function reviewDraft() {
    const feedback = document.getElementById("op-draft-feedback");
    const answer = document.getElementById("op-answer").value.trim();
    feedback.hidden = false;
    if (!answer) {
      feedback.textContent = "먼저 영어로 한두 문장을 쓰거나 마이크로 말해 보세요.";
      return;
    }
    const words = answer.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
    const tips = [];
    if (words.length < 12) tips.push("한 문장 더 덧붙여 답변을 조금 늘려 보세요.");
    if (!/\b(because|so|since|as a result)\b/i.test(answer)) tips.push("because나 so로 이유를 연결해 보세요.");
    if (!/\b(for example|for instance|last|once|one time|yesterday|ago)\b/i.test(answer)) tips.push("자신의 경험이나 구체적인 예시 한 가지를 추가하면 좋아요.");
    feedback.textContent = "기본 점검 · " + words.length + "단어: " + (tips.length ? tips.join(" ") : "답변에 이유와 예시가 들어 있어요. 이제 소리 내어 자연스럽게 말해 보세요.") + " (문법·발음·시험 점수는 판정하지 않아요.)";
  }
  if (hub) hub.addEventListener("click", event => {
    const target = event.target.closest("[data-hub]");
    if (!target) return;
    if(target.dataset.hub==="basic"){roleplayScope=null;renderQuestion();}
    const dest = target.dataset.hub === "basic" ? "opic-basic" : target.dataset.hub === "mock" ? "opic-mock" : target.dataset.hub === "records" ? "opic-records" : target.dataset.hub === "roleplay" ? "opic-roleplay" : target.dataset.hub === "comparison" ? "opic-comparison" : target.dataset.hub === "unexpected" ? "opic-unexpected" : "opic";
    const nav = document.querySelector('.nav-item[data-page="' + dest + '"]');
    if (nav) nav.click();
  });
  function roleplayQuestions(set) {
    return set.examIds.map(id=>questions.find(q=>q.examId===id)).filter(Boolean);
  }
  function roleplayPosition(){
    return roleplayScope ? roleplayQuestions(roleplayScope).findIndex(q=>q.id===current().id) : -1;
  }
  function roleplayMove(delta){
    if(!roleplayScope){go(index+delta);return;}
    const list=roleplayQuestions(roleplayScope);
    const target=list[roleplayPosition()+delta];
    if(target)go(questions.findIndex(q=>q.id===target.id));
  }
  function renderRoleplay(){
    if(!roleplayRoot)return;
    const categories=[...new Set(roleplaySets.map(g=>g.category))];
    const visible=roleplaySets.filter(g=>!roleplayCategory||g.category===roleplayCategory);
    const total=roleplaySets.reduce((n,g)=>n+g.examIds.length,0);
    const completed=roleplaySets.flatMap(roleplayQuestions).filter(q=>state.completed.includes(q.id)).length;
    roleplayRoot.innerHTML='<article class="op-card"><h2>상황별 롤플레이 집중 연습</h2><p>같은 상황의 연속 질문을 실제 상대방에게 말하듯 연습해 보세요. 정보 문의, 문제 해결, 관련 경험을 익히며 박물관 세트는 기존 문제 해결형 구성을 유지해요.</p><div class="op-record-stats"><div><small>상황</small><strong>'+roleplaySets.length+'</strong></div><div><small>문항</small><strong>'+total+'</strong></div><div><small>학습 완료</small><strong>'+completed+'</strong></div></div><div class="op-bank-filters"><label>목표 수준<select id="op-roleplay-level">'+Object.entries(levels).map(([v,l])=>'<option value="'+v+'"'+(state.level===v?' selected':'')+'>'+escape(l)+'</option>').join("")+'</select></label><label>상황 분류<select id="op-roleplay-category"><option value="">전체</option>'+categories.map(c=>'<option value="'+escape(c)+'"'+(c===roleplayCategory?' selected':'')+'>'+escape(c)+'</option>').join("")+'</select></label></div></article><div class="op-roleplay-grid">'+visible.map(g=>{const qs=roleplayQuestions(g);return '<article class="op-card op-roleplay-card"><span class="op-roleplay-tag">'+escape(g.category)+'</span><h3>'+escape(g.title)+'</h3><p class="op-note">'+qs.filter(q=>state.completed.includes(q.id)).length+' / '+qs.length+' 완료</p><div class="op-roleplay-questions">'+qs.map((q,i)=>'<button type="button" class="op-topic" data-roleplay-set="'+escape(g.id)+'" data-roleplay-id="'+escape(q.id)+'"><span>Q'+(i+1)+' · '+escape(q.roleplayType||q.type)+'</span><strong lang="en">'+escape(q.en)+'</strong><small>'+(state.completed.includes(q.id)?"✓ 학습 완료":"연습 시작 →")+'</small></button>').join("")+'</div><button class="op-btn op-primary" type="button" data-roleplay-set="'+escape(g.id)+'" data-roleplay-id="'+escape(qs[0]?.id||"")+'">세트 처음부터 연습 →</button></article>'}).join("")+'</div>';
  }
  if(roleplayRoot&&roleplaySection){
    roleplayRoot.addEventListener("change",event=>{
      if(event.target.id==="op-roleplay-category"){roleplayCategory=event.target.value;renderRoleplay();}
      else if(event.target.id==="op-roleplay-level"){updateLevel(event.target.value);renderRoleplay();}
      else return;
      document.getElementById(event.target.id)?.focus();
    });
    roleplayRoot.addEventListener("click",event=>{
      const control=event.target.closest("[data-roleplay-id]");
      if(!control)return;
      const set=roleplaySets.find(g=>g.id===control.dataset.roleplaySet);
      const idx=questions.findIndex(q=>q.id===control.dataset.roleplayId);
      if(!set||idx<0||!roleplayQuestions(set).some(q=>q.id===questions[idx].id))return;
      roleplayScope=set;
      go(idx,false);
      document.querySelector('.nav-item[data-page="opic-basic"]')?.click();
      document.getElementById("op-question-heading")?.focus({preventScroll:true});
      section.scrollIntoView({block:"start"});
    });
    new MutationObserver(()=>{if(!roleplaySection.hidden)renderRoleplay();}).observe(roleplaySection,{attributes:true,attributeFilter:["hidden"]});
  }
  // Both special practice pages share filters, progress, rendering and scoped navigation.
  function createFocusedPractice({key,container,section:pageSection,ids,title,heading,description,backLabel,randomStart=false}){
    let topic="",type="";
    const all=()=>questions.filter(q=>ids.has(q.examId));
    const categoryOf=q=>key==="unexpected"&&q.examId==="unexpected-weather"?"날씨·계절":q.category;
    const visible=()=>all().filter(q=>(!topic||categoryOf(q)===topic)&&(!type||q.type===type));
    const options=(values,current)=>'<option value="">전체</option>'+values.map(v=>'<option value="'+escape(v)+'"'+(current===v?' selected':'')+'>'+escape(v)+'</option>').join("");
    function render(){
      if(!container)return;
      const rows=all(),filtered=visible(),categories=[...new Set(rows.map(categoryOf))],types=[...new Set(rows.map(q=>q.type))];
      container.innerHTML='<article class="op-card"><h2>'+escape(heading)+'</h2><p>'+escape(description)+'</p><div class="op-record-stats"><div><small>전체 문항</small><strong>'+rows.length+'</strong></div><div><small>학습 완료</small><strong>'+rows.filter(q=>state.completed.includes(q.id)).length+'</strong></div><div><small>선택 문항</small><strong>'+filtered.length+'</strong></div></div><div class="op-bank-filters"><label>목표 수준<select id="op-'+key+'-level">'+Object.entries(levels).map(([v,l])=>'<option value="'+v+'"'+(v===state.level?' selected':'')+'>'+escape(l)+'</option>').join("")+'</select></label><label>주제<select id="op-'+key+'-topic">'+options(categories,topic)+'</select></label><label>유형<select id="op-'+key+'-type">'+options(types,type)+'</select></label></div><p class="op-note" role="status">'+filtered.length+'문항 · 선택한 조건 안에서 이전/다음 문제를 연습할 수 있어요.</p><div class="op-actions"><button class="op-btn op-primary" type="button" data-'+key+'-id="'+escape(filtered[0]?.id||"")+'"'+(!filtered.length?' disabled':'')+'>선택 문항 처음부터 연습 →</button>'+(randomStart?'<button class="op-btn" type="button" data-'+key+'-random="true"'+(!filtered.length?' disabled':'')+'>무작위 문제 시작</button>':'')+'</div></article><div class="op-topic-grid">'+filtered.map((q,i)=>'<button class="op-topic" type="button" data-'+key+'-id="'+escape(q.id)+'"><span>'+String(i+1).padStart(2,"0")+' · '+escape(categoryOf(q))+' · '+escape(q.type)+'</span><strong lang="en">'+escape(q.en)+'</strong><small>'+escape(q.ko)+'</small><small>'+(state.completed.includes(q.id)?"✓ 학습 완료":state.answers[q.id]?"작성한 답변 있음":"연습 시작 →")+'</small></button>').join("")+'</div>'+(filtered.length?'':'<p class="op-note">해당 조건의 문항이 없어요. 주제 또는 유형을 전체로 변경해 주세요.</p>');
    }
    if(container&&pageSection){
      container.addEventListener("change",event=>{
        if(event.target.id==="op-"+key+"-topic")topic=event.target.value;
        else if(event.target.id==="op-"+key+"-type")type=event.target.value;
        else if(event.target.id==="op-"+key+"-level")updateLevel(event.target.value);
        else return;
        render();document.getElementById(event.target.id)?.focus();
      });
      container.addEventListener("click",event=>{
        const control=event.target.closest("[data-"+key+"-id], [data-"+key+"-random]");
        if(!control||control.disabled)return;
        const filtered=visible();
        const random=control.dataset[key+"Random"]==="true";
        const id=random?filtered[Math.floor(Math.random()*filtered.length)]?.id:control.dataset[key+"Id"];
        if(!filtered.some(q=>q.id===id))return;
        roleplayScope={page:"opic-"+key,title,backLabel,examIds:filtered.map(q=>q.examId)};
        go(questions.findIndex(q=>q.id===id),false);
        document.querySelector('.nav-item[data-page="opic-basic"]')?.click();
        document.getElementById("op-question-heading")?.focus({preventScroll:true});
        section.scrollIntoView({block:"start"});
      });
      new MutationObserver(()=>{if(!pageSection.hidden)render();}).observe(pageSection,{attributes:true,attributeFilter:["hidden"]});
    }
    return render;
  }
  const renderComparison=createFocusedPractice({key:"comparison",container:comparisonRoot,section:comparisonSection,ids:comparisonIds,title:"비교·심화 질문 연습",heading:"비교·심화 집중 연습",description:"두 대상의 차이, 과거와 현재의 변화, 선호와 이유를 말해 보세요. IL 기본 답변에서 IM 이유·경험, IH 세부 설명으로 확장해요.",backLabel:"← 비교·심화 목록"});
  const renderUnexpected=createFocusedPractice({key:"unexpected",container:unexpectedRoot,section:unexpectedSection,ids:unexpectedIds,title:"돌발 질문 연습",heading:"돌발 질문 집중 연습",description:"서베이 밖에서도 만날 수 있는 일상 주제를 연습하세요. 주제와 유형을 선택하거나 무작위 문제로 즉흥 답변을 연습해 보세요.",backLabel:"← 돌발 질문 목록",randomStart:true});
  function visibleTopicQuestions(){
    return questions.map((q,i)=>({q,i})).filter(({q})=>(!topicFilter||(q.category||q.topic)===topicFilter)&&(!typeFilter||q.type===typeFilter));
  }
  function renderList() {
    const categories = [...new Set(questions.map(q=>q.category || q.topic))];
    const types = [...new Set(questions.map(q=>q.type).filter(Boolean))];
    const visible = visibleTopicQuestions();
    const options=(items,current)=>'<option value="">전체</option>'+items.map(v=>'<option value="'+escape(v)+'"'+(v===current?' selected':'')+'>'+escape(v)+'</option>').join("");
    list.innerHTML = '<div class="op-card"><h2>주제별 답변 연습</h2><p>통합 문제은행 '+questions.length+'문항을 예시 답변부터 익히고 직접 말해 보세요.</p><p><strong>'+state.completed.length+' / '+questions.length+'문제 학습 완료</strong> · 마지막 학습: '+(index+1)+'번 '+escape(current().topic)+'</p>'+button("마지막 문제부터 이어하기 →","resume",true)+'<div class="op-bank-filters"><label>주제<select id="op-topic-filter">'+options(categories,topicFilter)+'</select></label><label>질문 유형<select id="op-type-filter">'+options(types,typeFilter)+'</select></label></div><p class="op-note" role="status">검색 결과 '+visible.length+'문항 · 완료 표시는 직접 학습한 기록이며 점수가 아니에요.</p></div><div class="op-topic-grid">'+visible.map(({q,i})=>'<button type="button" class="op-topic" data-index="'+i+'"><span>'+String(i+1).padStart(2,"0")+' · '+escape(q.topic)+(q.type?' · '+escape(q.type):'')+'</span><strong lang="en">'+escape(q.en)+'</strong><small>'+(state.completed.includes(q.id)?"✓ 학습 완료":state.answers[q.id]?"작성한 답변 있음":"연습 시작 →")+'</small></button>').join("")+'</div>';
  }
  list.addEventListener("change",event=>{
    if(event.target.id==="op-topic-filter")topicFilter=event.target.value;
    else if(event.target.id==="op-type-filter")typeFilter=event.target.value;
    else return;
    const id=event.target.id; renderList(); document.getElementById(id)?.focus();
  });
  function renderRecords() {
    if (!recordsRoot) return;
    const written = questions.filter(q=>String(state.answers[q.id] || "").trim());
    const review = questions.filter(q=>state.completed.includes(q.id) || written.includes(q));
    let mock = null;
    try { mock = JSON.parse(localStorage.getItem("jini-opic-mock-v1") || "null"); } catch (_) {}
    const mockStatus = mock && mock.phase==="finished" ? "최근 시험 완료 · "+(Array.isArray(mock.answered)?mock.answered.filter(x=>x===true).length:0)+" / 15문제 연습 완료" : mock && mock.phase==="active" ? "진행 중인 모의시험 · "+(Math.max(0,Math.min(14,Number(mock.index)||0))+1)+"번 문항" : "아직 완료된 모의시험이 없어요.";
    recordsRoot.innerHTML = '<article class="op-card"><h2>나의 학습 기록</h2><p class="op-note">현재 브라우저의 기존 오픽 학습 기록을 표시해요. 점수나 공식 등급이 아니에요.</p><div class="op-record-stats"><div><small>목표</small><strong>'+escape(state.level.toUpperCase())+'</strong></div><div><small>학습 완료</small><strong>'+state.completed.length+' / '+questions.length+'</strong></div><div><small>내 답변 작성</small><strong>'+written.length+'개</strong></div></div></article><article class="op-card"><h2>최근 모의시험</h2><p>'+escape(mockStatus)+'</p><button class="op-btn op-primary" type="button" data-record-mock>모의시험 · 결과 확인 →</button><p class="op-note">현재 저장된 최근 시험만 표시해요. 새 시험으로 이전 기록을 대체할 수 있어요.</p></article><article class="op-card"><h2>학습한 질문과 내 답변</h2>'+ (review.length?review.map(q=>'<details class="op-record-item"><summary>'+escape(q.topic)+' · '+(state.completed.includes(q.id)?"완료":"작성 중")+'</summary><p lang="en">'+escape(q.en)+'</p><p>'+escape(q.ko)+'</p><strong>내 답변</strong><p class="op-record-answer">'+escape(state.answers[q.id]||"작성한 답변 없음")+'</p><button type="button" class="op-btn" data-record-id="'+escape(q.id)+'">이 질문 다시 연습 →</button></details>').join(""):'<p class="op-note">기초 답변 훈련을 시작하면 이곳에 기록이 표시돼요.</p>')+'</article>';
  }
  if(recordsRoot && recordsSection){
    recordsRoot.addEventListener("click",event=>{
      const control=event.target.closest("button");
      if(!control)return;
      if(control.hasAttribute("data-record-mock")){document.querySelector('.nav-item[data-page="opic-mock"]')?.click();return;}
      if(control.dataset.recordId){
        const idx=questions.findIndex(q=>q.id===control.dataset.recordId);
        if(idx<0)return;
        roleplayScope=null;
        go(idx,false);
        document.querySelector('.nav-item[data-page="opic-basic"]')?.click();
      }
    });
    new MutationObserver(()=>{if(!recordsSection.hidden)renderRecords();}).observe(recordsSection,{attributes:true,attributeFilter:["hidden"]});
  }
  function practiceProgress(){
    const scope=roleplayScope?roleplayQuestions(roleplayScope):questions;
    const done=scope.filter(q=>state.completed.includes(q.id)).length;
    return {position:roleplayScope?roleplayPosition()+1:index+1,total:scope.length,done,percent:scope.length?Math.round(done/scope.length*100):0};
  }
  function renderQuestion() {
    const progress=practiceProgress();
    const q = current();
    const done = state.completed.includes(q.id);
    root.innerHTML = '<div class="op-top"><div><span class="eyebrow section-eyebrow">SPEAKING · BASIC ANSWER PRACTICE</span><h1 class="page-title">' + (roleplayScope?(roleplayScope.title||"롤플레이 연습"):"기초 답변 훈련") + '</h1><p>현재 주제 <strong>' + escape(q.topic) + '</strong>' + (roleplayScope?' · '+(roleplayScope.page?'선택 문항 ':'세트 ')+(roleplayPosition()+1)+' / '+roleplayQuestions(roleplayScope).length:'') + '</p></div><label class="op-level">목표 수준<select id="op-level" aria-label="스피킹 목표 수준">' + Object.entries(levels).map(([v, label]) => '<option value="' + v + '" ' + (v === state.level ? "selected" : "") + '>' + label + '</option>').join("") + '</select></label></div>' +
      '<div class="op-progress"><span>문제 ' + progress.position + ' / ' + progress.total + '</span><span>학습 완료 ' + progress.done + ' / ' + progress.total + ' (' + progress.percent + '%)</span></div><progress max="' + progress.total + '" value="' + progress.done + '" aria-label="학습 완료 진행률"></progress>' +
      '<article class="op-card"><h2 id="op-question-heading" tabindex="-1">1. 실전 질문 듣고 이해하기</h2><p class="op-question" lang="en">' + escape(q.en) + '</p><p>' + escape(q.ko) + '</p><div class="op-actions">' + button("🔊 질문 음성 재생", "question", true) + button("음성 멈추기", "stop-audio") + '</div><p id="op-audio-status" class="op-note" role="status">' + (canSpeak ? "미국 영어 음성을 우선 사용해요. 사용 가능한 음성은 기기 설정에 따라 달라요." : "이 브라우저는 음성 재생을 지원하지 않아요. 영어 문장으로 연습해 주세요.") + '</p></article>' +
      '<article class="op-card op-example-card"><div class="op-card-heading"><h2>2. 기본 답변 익히기</h2>' + button("🔊 예시 답변 듣기", "stage-basic-audio", true) + '</div><div class="op-first-example"><p class="op-sample-text" lang="en">' + escape(q.answers.basic) + '</p><p class="op-sample-translation">' + escape(foundationMeaning(q)) + '</p></div><p class="op-note">영어 문장을 듣고 한 문장씩 따라 읽어 보세요. 나중에는 자신의 경험으로 바꿔 말하면 돼요.</p><div class="op-example-hint"><h3>표현 힌트</h3><p class="op-hint-guide">' + escape(q.hint) + '</p><h4>핵심 단어와 표현</h4><ul>' + q.expressions.map(e => '<li>' + escape(e) + '</li>').join("") + '</ul></div><div class="op-inline-expanded"><div class="op-card-heading"><h3>확장 답변 · ' + state.level.toUpperCase() + '</h3>' + button("🔊 확장 답변 듣기", "stage-intermediate-audio") + '</div><p class="op-note">위 표현을 참고해서 자신의 경험으로 바꿔 말해 보세요.</p><p class="op-expanded-text" lang="en">' + escape(expandedAnswer(q)) + '</p><p class="op-sample-translation">' + escape(expandedTranslation(q)) + '</p></div></article>' +
            '<article class="op-card"><h2>3. 나만의 영어 답변 연습하기</h2><label for="op-answer">앞에서 본 예시를 참고해 내 경험으로 바꿔 말하거나 써 보세요.</label><textarea id="op-answer" lang="en" rows="6" maxlength="10000" placeholder="Start with one or two sentences…" spellcheck="true"></textarea><div class="op-actions">' + (canRecognize ? button("🎤 말해서 입력", "mic", false, 'id="op-mic" aria-pressed="false"') : "") + '</div><p class="op-note" id="op-mic-status" role="status">' + (canRecognize ? "마이크를 허용하면 영어로 말한 내용을 답변 끝에 추가해요. 인식된 문장은 직접 고칠 수 있어요. 브라우저에 따라 음성 처리를 위해 인터넷 연결이 필요할 수 있어요." : "이 환경에서는 음성 인식을 사용할 수 없어요. 위 입력란에 직접 작성하며 연습해 주세요.") + '</p><p id="op-save-status" class="op-note" role="status">' + (storageFailed ? "브라우저 저장을 사용할 수 없어요. 중요한 답변은 복사해 주세요." : "답변과 학습 기록은 이 브라우저에 자동 저장돼요.") + '</p></article>' +
      '<article class="op-card"><div class="op-card-heading"><h2>4. 모범 답변과 비교하기</h2>' + button("모범 답변 보기", "model", false, 'aria-expanded="false" aria-controls="op-model"') + '</div><div id="op-model" hidden><p class="op-note">' + levels[state.level] + ' 참고 답변 · 실제 등급이나 점수를 보장하는 답변이 아니에요. 내 경험에 맞게 바꿔 말해 보세요.</p><p class="op-model" lang="en">' + escape(modelAnswer(q)) + '</p><p class="op-sample-translation">' + escape(expandedTranslation(q)) + '</p>' + button("🔊 모범 답변 음성 듣기", "model-audio", true) + '</div></article>' +
      '<div class="op-card op-finish">' + button(done ? "✓ 학습 완료 · 누르면 표시 취소" : "이 문제 학습 완료 표시", "complete", !done, 'aria-pressed="' + done + '"') + '<p class="op-note" id="op-complete-status" role="status">직접 연습하고 복습했다면 완료를 표시해 주세요. 다음 문제로 이동해도 작성한 답변은 저장돼요.</p>' + (state.completed.length === questions.length ? '<p>🎉 모든 문제를 학습했어요! 목록에서 원하는 문제를 다시 연습할 수 있어요.</p>' : "") + '</div>' +
      '<nav class="op-bottom" aria-label="오픽 문제 이동">' + button(roleplayScope?(roleplayScope.backLabel||"← 롤플레이 목록"):"← 주제별 질문 목록", "list") + '<div class="op-actions">' + button("이전 문제", "previous", false, (roleplayScope?roleplayPosition()===0:index===0) ? "disabled" : "") + button("다음 문제 →", "next", true, (roleplayScope?roleplayPosition()===roleplayQuestions(roleplayScope).length-1:index===questions.length-1) ? "disabled" : "") + '</div></nav>';
    document.getElementById("op-answer").value = state.answers[q.id] || "";
    decorateQuestion();
  }
  function go(next, focus = true) {
    if (!Number.isInteger(next) || next < 0 || next >= questions.length) return;
    stop(); index = next; state.lastId = current().id; save(); renderQuestion(); renderList(); renderHub();
    if (focus && !section.hidden) { document.getElementById("op-question-heading").focus({ preventScroll: true }); section.scrollIntoView({ block: "start" }); }
  }
  function toggle(target, control, label) {
    const el = document.getElementById(target);
    el.hidden = !el.hidden;
    control.textContent = label + (el.hidden ? " 보기" : " 숨기기");
    control.setAttribute("aria-expanded", String(!el.hidden));
  }
  function recognize() {
    if (recognition) {
      try { recognition.stop(); } catch (_) { stopRecognition(); }
      return;
    }
    if (!canRecognize) return;
    stopSpeech();
    const token = session;
    const qid = current().id;
    const input = document.getElementById("op-answer");
    const micStatus = document.getElementById("op-mic-status");
    try {
      const engine = new Recognition();
      recognition = engine; engine.lang = "en-US"; engine.continuous = false; engine.interimResults = false;
      const mic = document.getElementById("op-mic");
      mic.textContent = "■ 말하기 종료"; mic.setAttribute("aria-pressed", "true");
      input.readOnly = true;
      micStatus.textContent = "마이크 연결 중이에요. 권한을 허용한 뒤 영어로 말해 주세요.";
      engine.onstart = () => { if (token === session && recognition === engine) micStatus.textContent = "듣고 있어요. 영어로 답변해 주세요."; };
      engine.onresult = event => {
        if (token !== session || recognition !== engine || section.hidden) return;
        const text = Array.from(event.results).filter(r => r.isFinal).map(r => r[0].transcript).join(" ");
        input.value = (input.value + (input.value.trim() ? " " : "") + text).slice(0, 10000);
        state.answers[qid] = input.value; save();
        micStatus.textContent = text ? "말한 내용을 답변에 추가했어요. 잘못 인식된 부분은 직접 고쳐 주세요." : "인식된 문장이 없어요. 다시 말하거나 직접 입력해 주세요.";
      };
      engine.onerror = event => {
        if (token !== session || recognition !== engine) return;
        const errors = { "not-allowed": "마이크 권한이 허용되지 않았어요.", "service-not-allowed": "이 브라우저에서 음성 인식을 사용할 수 없어요.", "audio-capture": "사용 가능한 마이크가 없어요.", "no-speech": "목소리를 인식하지 못했어요.", "network": "음성 인식 서비스에 연결하지 못했어요.", "language-not-supported": "영어 음성 인식을 지원하지 않아요." };
        micStatus.textContent = (errors[event.error] || "음성 인식을 마쳤어요.") + " 다시 시도하거나 직접 입력해 주세요.";
      };
      engine.onend = () => {
        if (token !== session || recognition !== engine) return;
        recognition = null; input.readOnly = false;
        mic.textContent = "🎤 말해서 입력"; mic.setAttribute("aria-pressed", "false");
        if (micStatus.textContent.startsWith("듣고") || micStatus.textContent.startsWith("마이크 연결")) micStatus.textContent = "말하기를 마쳤어요. 다시 시도하거나 직접 입력해 주세요.";
      };
      engine.start();
    } catch (_) { stopRecognition(); micStatus.textContent = "음성 인식을 시작하지 못했어요. 직접 입력해 주세요."; }
  }
  root.addEventListener("input", event => {
    if (event.target.id !== "op-answer") return;
    state.answers[current().id] = event.target.value; save();
  });
  root.addEventListener("change", event => {
    if (event.target.id !== "op-level" || !Object.hasOwn(levels, event.target.value)) return;
    updateLevel(event.target.value);
  });
  root.addEventListener("click", event => {
    const control = event.target.closest("button");
    if (!control || control.disabled) return;
    const q = current();
    switch (control.dataset.op) {
      case "stage-basic-audio": speak(q.answers.basic); break;
      case "stage-intermediate-audio": speak(expandedAnswer(q)); break;
      case "review": reviewDraft(); break;
      case "question": speak(q.en); break;
      case "stop-audio": stopSpeech(); status("재생을 멈췄어요."); break;
      case "model": toggle("op-model", control, "모범 답변"); break;
      case "model-audio": speak(modelAnswer(q)); break;
      case "mic": recognize(); break;
      case "complete": {
        const done = state.completed.includes(q.id);
        state.completed = done ? state.completed.filter(id => id !== q.id) : state.completed.concat(q.id);
        save(); renderList(); renderHub();
        control.textContent = done ? "이 문제 학습 완료 표시" : "✓ 학습 완료 · 누르면 표시 취소";
        control.setAttribute("aria-pressed", String(!done));
        const progress=practiceProgress();
        root.querySelector("progress").value = progress.done;
        root.querySelector(".op-progress span:last-child").textContent = "학습 완료 " + progress.done + " / " + progress.total + " (" + progress.percent + "%)";
        document.getElementById("op-complete-status").textContent = state.completed.length === questions.length ? "🎉 모든 문제를 학습했어요! 목록에서 원하는 문제를 복습해 보세요." : done ? "완료 표시를 취소했어요." : "학습 완료를 기록했어요. 다음 문제로 이어가 보세요.";
        break;
      }
      case "previous": roleplayMove(-1); break;
      case "next": roleplayMove(1); break;
      case "list": { const dest=roleplayScope?(roleplayScope.page||"opic-roleplay"):"opic"; roleplayScope=null; stop(); renderList(); renderRoleplay(); renderComparison(); renderUnexpected(); document.querySelector('.nav-item[data-page="'+dest+'"]')?.click(); break; }
    }
  });
  list.addEventListener("click", event => {
    const control = event.target.closest("button");
    if (!control) return;
    if (control.hasAttribute("data-index")) {
      const target=Number(control.dataset.index),visible=visibleTopicQuestions();
      if(!visible.some(item=>item.i===target))return;
      roleplayScope=(topicFilter||typeFilter)?{page:"opic",title:"주제별 답변 연습",backLabel:"← 주제별 질문 목록",examIds:visible.map(({q})=>q.examId)}:null;
      go(target,false);
    } else if (control.dataset.op === "resume") {roleplayScope=null;go(index,false);}
    else return;
    document.querySelector('.nav-item[data-page="opic-basic"]').click();
    document.getElementById("op-question-heading").focus({ preventScroll: true });
    section.scrollIntoView({ block: "start" });
  });
  new MutationObserver(() => { if (section.hidden) { roleplayScope=null; stop(); renderQuestion(); status("음성을 멈췄어요. 버튼을 눌러 다시 들을 수 있어요."); } }).observe(section, { attributes: true, attributeFilter: ["hidden"] });
  new MutationObserver(() => { if (!document.getElementById("opic-list-section").hidden) renderList(); }).observe(document.getElementById("opic-list-section"), { attributes: true, attributeFilter: ["hidden"] });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  window.addEventListener("pagehide", stop);
  // A direct sidebar click on basic practice clears a focused practice session.
  // Internal programmatic navigation must retain its selected question scope.
  window.JINI_OPIC_RESET_SCOPE = function(){
    if(!roleplayScope)return;
    roleplayScope=null;stop();renderQuestion();
  };
  window.JINI_OPIC_OPEN_STUDY = function(id) {
    const idx=questions.findIndex(q=>q.id===id);
    if(idx<0)return false;
    roleplayScope=null;
    go(idx,false);
    const nav=document.querySelector('.nav-item[data-page="opic-basic"]');
    if(!nav)return false;
    nav.click();return true;
  };
  window.JINI_OPIC_BACK = function () {
    if (section.hidden) return false;
    const dest=roleplayScope?(roleplayScope.page||"opic-roleplay"):"opic";roleplayScope=null;
    document.querySelector('.nav-item[data-page="'+dest+'"]')?.click(); return true;
  };
  renderQuestion(); renderList(); renderHub(); renderRecords(); renderRoleplay(); renderComparison(); renderUnexpected();
}());

