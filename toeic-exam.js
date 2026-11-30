/* JINI TOEIC Speaking: free type practice and 11-question timed mock.
   Original practice content, not licensed ETS questions or automatic scores. */
(function () {
  "use strict";
  const typesRoot = document.getElementById("toeic-types-root");
  const mockRoot = document.getElementById("toeic-mock-root");
  const resultsRoot = document.getElementById("toeic-results-root");
  const mockSection = document.getElementById("toeic-mock-section");
  if (!typesRoot || !mockRoot || !resultsRoot || !mockSection) return;

  const bank=window.JINI_TOEIC_BANK;
  if(!bank||!Array.isArray(bank.questions)||!Array.isArray(bank.initialExamIds)){
    mockRoot.textContent="문제은행을 불러오지 못했어요. 새로고침해 주세요.";return;
  }
  const TYPE_NAMES=bank.typeNames;
  const ALL=bank.questions, byId=new Map(ALL.map(q=>[q.id,q])), byBankId=new Map(ALL.map(q=>[q.bankId,q]));
  const Q=bank.initialExamIds.map(id=>byBankId.get(id));
  if(Q.some(q=>!q)||Q.length!==11)return;
  const MODES={learn:"학습 모드",practice:"연습 시험",real:"실전 시험"};
  let chosenMode="learn",chosenLevel="IL",chosenDraw="random";
  const pools=TYPE_NAMES.map((_,i)=>ALL.filter(q=>q.type===i));
  function setsFor(t){
    const groups=new Map();
    for(const q of pools[t]){if(!q.groupId)continue;if(!groups.has(q.groupId))groups.set(q.groupId,[]);groups.get(q.groupId).push(q);}
    return [...groups.values()].map(a=>a.slice().sort((x,y)=>(x.groupOrder||x.id)-(y.groupOrder||y.id))).filter(a=>a.length===3&&a.map(q=>q.time).join()==="15,15,30"&&(t!==3||(a[0].infoPrep===45&&a[2].repeat===2&&a.every(q=>q.info===a[0].info))));
  }
  const responseSets=setsFor(2),infoSets=setsFor(3);
  function pick(pool,n,rng){const a=pool.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);}
  function buildExam(rng=Math.random,previous=[]){
    if(pools[0].length<2||pools[1].length<2||!responseSets.length||!infoSets.length||!pools[4].length)return Q.slice();
    const once=()=>[...pick(pools[0],2,rng),...pick(pools[1],2,rng),...pick(responseSets,1,rng)[0],...pick(infoSets,1,rng)[0],...pick(pools[4],1,rng)];
    const prev=Array.isArray(previous)?previous.join("|"):"";
    let result=once();for(let i=0;i<5&&result.map(q=>q.bankId).join("|")===prev;i++)result=once();return result;
  }
  function storedExam(h){const a=Array.isArray(h?.ids)?h.ids.map(id=>byBankId.get(id)):[];return a.length===11&&a.every(Boolean)&&new Set(a).size===11&&a.map(q=>q.type).join()==="0,0,1,1,2,2,2,3,3,3,4"?a:Q.slice();}

  const KEY = "jini-toeic-free-study-v1";
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])); }
  function getState() {
    try { const obj = JSON.parse(localStorage.getItem(KEY) || "{}"); return {done:Array.isArray(obj.done) ? [...new Set(obj.done.filter(x => Number.isInteger(x) && byId.has(x)))] : [], history:Array.isArray(obj.history) ? obj.history.filter(h=>h&&Number.isFinite(h.date)).slice(0,12) : []}; }
    catch (_) { return {done:[],history:[]}; }
  }
  let record = getState();
  function persist() { try { localStorage.setItem(KEY,JSON.stringify(record)); } catch (_) {} }
  function qOf(id) { return byId.get(id) || Q[0]; }
  function subject(q,number=null,scenario=true,strict=false) {
    let body = '<div class="te-question"><div class="te-q-eyebrow">'+(number===null?'PART '+(q.type+1)+' · '+esc(q.category||TYPE_NAMES[q.type]):'QUESTION '+number+' / 11 · '+esc(TYPE_NAMES[q.type]))+'</div>';
    if(scenario&&q.scenario)body+='<p class="te-scenario" lang="en">'+esc(q.scenario)+'</p>';
    if(q.image) body += '<figure class="te-photo"><img '+(strict?'':'loading="lazy" ')+'src="' + esc(q.image) + '" alt="' + esc(strict?'사진 묘사 문제 이미지':q.alt) + '"><figcaption>사진: '+(q.creditUrl?'<a href="'+esc(q.creditUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(q.credit)+'</a> · Wikimedia Commons':esc(q.credit||"JINI"))+'</figcaption></figure>';
    if(q.info) body += infoCard(q);
    body += '<p class="te-question-en" lang="en">' + esc(q.question) + '</p></div>';
    return body;
  }
  function infoCard(q){
    const lines=q.info.split("\n");
    const html=lines.map((line,i)=>i===0?'<strong class="te-info-title">'+esc(line)+'</strong>':line.includes("|")?'<div class="te-info-row">'+line.split("|").map(v=>'<span>'+esc(v.trim())+'</span>').join("")+'</div>':'<p>'+esc(line)+'</p>').join("");
    return '<div class="te-info" aria-label="제공된 자료" lang="en">'+html+'</div>';
  }
  function translation(q){return '<p class="te-translation">'+(q.scenarioTranslation?esc(q.scenarioTranslation)+'<span class="te-translation-sep"></span>':'')+esc(q.translation)+'</p>';}
  function examples(q,level) {
    if(!q.answers) return '<div class="te-model"><strong>문장 읽기 훈련</strong><p>이 유형은 주어진 영어 원문을 정확한 발음과 억양으로 읽는 연습이에요. IL·IM·IH 답변 수준 전환은 적용하지 않아요.</p><p>' + esc(q.translation) + '</p></div>';
    const a=q.answers[level] || q.answers.IL;
    return '<div class="te-level-options" role="group" aria-label="답변 수준">' +
      ["IL","IM","IH"].map(v => '<button type="button" data-te-level="' + v + '" class="' + (v===level?'is-active':'') + '" aria-pressed="' + (v===level) + '">' + v + (v==="IH"?" 참고":v==="IL"?" 기본":" 목표") + '</button>').join("") +
      '</div><div class="te-model"><span>' + level + (level==="IH"?" · 참고 표현":" · 연습용 답변") + '</span><p lang="en" class="te-model-en">' + esc(a[0]) + '</p><p class="te-model-ko">' + esc(a[1]) + '</p></div>';
  }
  function guide(q){
    return '<div class="te-guide"><strong>표현 및 답변 가이드</strong><p>'+esc(q.guide)+'</p><ul>'+q.expressions.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+(q.reading?'<strong>끊어 읽기</strong><p lang="en">'+esc(q.reading)+'</p><p>'+esc(q.pronunciation)+'</p>':'')+'</div>';
  }
  function modelAudio(q,lv){return '<button type="button" class="te-secondary" data-te-audio="'+esc(q.id)+'" data-level="'+esc(lv)+'">🔊 '+(q.answers?"예시 답변":"지문")+' 듣기</button>'}
  let type=0, selection=1, level="IL", filter="all";
  function typeMatches(){return pools[type].filter(q=>filter!=="todo"||!record.done.includes(q.id));}
  function renderTypes() {
    const matches=typeMatches(),q=matches.find(q=>q.id===selection)||matches[0];
    if(q)selection=q.id;
    const pos=matches.findIndex(q=>q.id===selection),done=pools[type].filter(q=>record.done.includes(q.id)).length;
    typesRoot.innerHTML='<div class="te-heading"><h2>유형별 문제 연습 · '+ALL.length+'문항</h2><p>5개 유형의 모든 문제를 연습하고 IL·IM 목표 답변과 IH 참고 답변을 비교하세요.</p></div>'+
      '<div class="te-types" role="group" aria-label="유형 선택">'+TYPE_NAMES.map((name,i)=>'<button type="button" data-te-type="'+i+'" class="'+(type===i?"is-active":"")+'" aria-pressed="'+(type===i)+'"><strong>Part '+(i+1)+' · '+pools[i].length+'문항</strong><small>'+esc(name)+'</small></button>').join("")+'</div>'+
      '<div class="te-bank-tools"><strong>학습 완료 '+done+' / '+pools[type].length+'</strong><label>보기 <select id="te-filter"><option value="all"'+(filter==="all"?" selected":"")+'>전체</option><option value="todo"'+(filter==="todo"?" selected":"")+'>미완료</option></select></label></div>'+
      (q?'<div class="te-bank-tools"><label class="te-bank-select">문제 선택 <select id="te-question-select">'+matches.map(item=>'<option value="'+item.id+'"'+(item.id===selection?" selected":"")+'>'+ (pools[type].indexOf(item)+1)+'. '+esc(item.category||TYPE_NAMES[type])+(item.groupOrder?' · '+item.groupOrder+'/3':'')+(record.done.includes(item.id)?" ✓":"")+'</option>').join("")+'</select></label></div><div class="te-bank-navigation"><button type="button" class="te-secondary" data-te-action="prev" '+(pos<=0?"disabled":"")+'>← 이전</button><span>'+(pos+1)+' / '+matches.length+'</span><button type="button" class="te-secondary" data-te-action="next" '+(pos>=matches.length-1?"disabled":"")+'>다음 →</button></div>'+
      '<div class="te-type-card"><div class="te-type-meta">준비 '+q.prep+'초 · 답변 '+q.time+'초'+(q.infoPrep?' · 자료 읽기 '+q.infoPrep+'초':'')+(q.repeat?' · 질문 두 번 듣기':'')+'</div>'+subject(q)+translation(q)+guide(q)+examples(q,level)+modelAudio(q,level)+'<div class="te-type-footer"><button type="button" class="te-primary" data-te-action="done">'+(record.done.includes(q.id)?"✓ 학습 완료 표시 취소":"✓ 이 문제 학습 완료")+'</button></div></div>':'<p class="te-audio-empty">이 유형의 모든 문제를 학습했어요. 전체 보기로 다시 연습할 수 있어요.</p>')+
      '<p class="te-fineprint">JINI 자체 제작 학습용 문제 · IL·IM·IH 예시는 등급 보장이 아니에요. 공식 점수·AI 채점은 제공하지 않아요.</p>';
  }
  typesRoot.addEventListener("change",event=>{
    if(event.target.id==="te-filter"){filter=event.target.value==="todo"?"todo":"all";}
    else if(event.target.id==="te-question-select"&&typeMatches().some(q=>q.id===Number(event.target.value)))selection=Number(event.target.value);
    else return;stopSpeech();renderTypes();
  });
  typesRoot.addEventListener("click",function(event){
    const b=event.target.closest("button");if(!b||b.disabled)return;
    if(b.hasAttribute("data-te-audio")){const q=qOf(Number(b.dataset.teAudio));playText(q.answers?.[b.dataset.level]?.[0]||q.question);return;}
    if(b.hasAttribute("data-te-type")){const next=Number(b.dataset.teType);if(!pools[next]?.length)return;type=next;selection=pools[type][0].id;filter="all";}
    else if(b.hasAttribute("data-te-level")&&["IL","IM","IH"].includes(b.dataset.teLevel))level=b.dataset.teLevel;
    else if(b.dataset.teAction==="done"&&typeMatches().some(q=>q.id===selection)){record.done=record.done.includes(selection)?record.done.filter(id=>id!==selection):record.done.concat(selection);persist();}
    else if(["prev","next"].includes(b.dataset.teAction)){const a=typeMatches(),i=a.findIndex(q=>q.id===selection)+(b.dataset.teAction==="next"?1:-1);if(!a[i])return;selection=a[i].id;}
    else return;
    stopSpeech();renderTypes();renderResults();
  });

  let session=null, lastSession=null, tick=null, deadline=0, busy=false, speechEpoch=0, startToken=0;
  function stopSpeech(){speechEpoch++;if(window.speechSynthesis)try{window.speechSynthesis.cancel();}catch(_){}}
  function clearTick(){if(tick){clearInterval(tick);tick=null;}}
  function safeStopStream(stream){if(stream)stream.getTracks().forEach(track=>{try{track.stop();}catch(_){} });}
  function cleanUrls(s){if(s&&s.clips)s.clips.forEach(clip=>{if(clip&&clip.url)URL.revokeObjectURL(clip.url);});}
  function stopMedia(s){
    if(!s)return;
    if(s.recorder&&s.recorder.state!=="inactive"){try{s.recorder.stop();}catch(_){}}
    safeStopStream(s.stream);s.stream=null;
  }
  function abortMock() {
    startToken++;clearTick();stopSpeech();busy=false;
    if(session){session.cancelled=true;stopMedia(session);cleanUrls(session);session=null;}
    renderMock();
  }
  function countdown(seconds,next) {
    clearTick();
    deadline=Date.now()+seconds*1000;
    const owner=session, token=++owner.phaseToken;
    owner.remaining=seconds*1000;owner.paused=false;owner.resumeClock=null;
    let advancing=false;
    function step(){
      if(session!==owner||owner.cancelled||owner.phaseToken!==token||owner.paused)return;
      const node=mockRoot.querySelector("#te-seconds");
      owner.remaining=Math.max(0,deadline-Date.now());
      const remain=Math.ceil(owner.remaining/1000);
      if(node)node.textContent=String(Math.floor(remain/60)).padStart(2,"0")+":"+String(remain%60).padStart(2,"0");
      if(remain===0&&!advancing){advancing=true;clearTick();Promise.resolve().then(()=>{if(session===owner&&!owner.cancelled&&owner.phaseToken===token&&!owner.transitioning&&!owner.paused)return next();});}
    }
    owner.resumeClock=()=>{deadline=Date.now()+owner.remaining;tick=setInterval(step,200);step();};
    tick=setInterval(step,200);step();
  }
  function togglePause(s){
    if(!s||s.mode==="real"||s.transitioning||s.phase==="review"||s.phase==="listen")return;
    if(s.paused){
      stopSpeech();
      if(s.recorder?.state==="paused")try{s.recorder.resume();}catch(_){}
      s.paused=false;renderMock();s.resumeClock?.();
    }else{
      s.remaining=Math.max(0,deadline-Date.now());
      if(!s.remaining)return;
      clearTick();s.paused=true;
      if(s.recorder?.state==="recording")try{s.recorder.pause();}catch(_){}
      renderMock();
    }
  }
  function stopAnswerRecord(s) {
    return new Promise(resolve=>{
      const recorder=s&&s.recorder;
      if(!recorder||recorder.state==="inactive"){resolve();return;}
      let settled=false;
      function done(){if(!settled){settled=true;resolve();}}
      recorder.addEventListener("stop",done,{once:true});
      try{recorder.stop();}catch(_){done();}
      setTimeout(done,900);
    });
  }
  function startAnswerRecord(s,q) {
    if(!s.record||!s.stream||typeof MediaRecorder==="undefined")return;
    const pos=s.position;
    try{
      const rec=new MediaRecorder(s.stream);
      const chunks=[];
      s.recorder=rec;
      rec.addEventListener("dataavailable",event=>{if(event.data&&event.data.size)chunks.push(event.data);});
      rec.addEventListener("stop",()=>{
        if(s.cancelled||s.recorder!==rec||!chunks.length)return;
        const blob=new Blob(chunks,{type:rec.mimeType||"audio/webm"});
        const old=s.clips[pos];if(old&&old.url)URL.revokeObjectURL(old.url);
        s.clips[pos]={url:URL.createObjectURL(blob),extension:(rec.mimeType||"").includes("mp4")?"m4a":"webm"};
      },{once:true});
      rec.start();
    }catch(_){s.recordError=true;}
  }
  async function advanceQuestion(s,position,retry=false){
    if(session!==s||s.cancelled||s.transitioning||s.position!==position)return;
    s.transitioning=true;
    s.phaseToken++;
    clearTick();stopSpeech();s.paused=false;
    const button=mockRoot.querySelector('[data-te-mock="next"]');
    if(button)button.disabled=true;
    try{
      const answered=s.phase==="answer"||s.phase==="review";
      if(s.phase==="answer"){
        await stopAnswerRecord(s);
        if(session!==s||s.cancelled)return;
      }else{
        // Yield so repeated clicks on the same control cannot skip two questions.
        await Promise.resolve();
        if(session!==s||s.cancelled)return;
      }
      s.recorder=null;
      if(retry){const clip=s.clips[position];if(clip?.url)URL.revokeObjectURL(clip.url);s.clips[position]=null;s.transitioning=false;runQuestion(true);return;}
      s.outcomes[position]=answered?"completed":"skipped";
      if(answered)s.completed++;else s.skipped++;
      s.position++;
      s.transitioning=false;
      if(s.position<s.questions.length)runQuestion();else finishMock();
    }finally{s.transitioning=false;}
  }
  async function reviewAnswer(s,pos){
    if(session!==s||s.cancelled||s.transitioning||s.position!==pos||s.phase!=="answer")return;
    if(s.mode==="real"){await advanceQuestion(s,pos);return;}
    s.transitioning=true;s.phaseToken++;clearTick();stopSpeech();
    try{await stopAnswerRecord(s);if(session!==s||s.cancelled)return;s.recorder=null;s.phase="review";s.paused=false;s.remaining=0;s.seconds=0;s.showAnswer=true;s.showHint=true;s.showTranslation=true;renderMock();}
    finally{s.transitioning=false;}
  }
  function runQuestion(retry=false){
    const s=session;if(!s||s.cancelled)return;
    const q=s.questions[s.position],pos=s.position;
    s.recordError=false;s.paused=false;s.showHint=s.mode==="learn";s.showTranslation=s.mode==="learn";s.showAnswer=s.mode==="learn";
    if(s.mode==="learn"){s.hintUsed.add(q.bankId);if(q.answers)s.answerUsed.add(q.bankId);}
    const firstInGroup=pos===0||s.questions[pos-1].groupId!==q.groupId;
    function answer(){
      if(session!==s||s.cancelled||s.position!==pos)return;
      stopSpeech();s.phase="answer";s.seconds=q.time;s.remaining=q.time*1000;renderMock();
      startAnswerRecord(s,q);countdown(q.time,()=>reviewAnswer(s,pos));
    }
    function prep(){
      if(session!==s||s.cancelled||s.position!==pos)return;
      s.phase="prepare";s.seconds=q.prep;s.remaining=q.prep*1000;renderMock();
      if(s.mode==="learn"){s.paused=true;s.resumeClock=null;renderMock();}
      else countdown(q.prep,answer);
      s.beginAnswer=()=>{s.phaseToken++;clearTick();s.paused=false;answer();};
    }
    function listen(){
      if(s.mode==="real"&&q.type>=2){
        s.phase="listen";s.seconds=0;s.remaining=0;renderMock();
        const next=()=>{if(session===s&&!s.cancelled&&s.position===pos&&s.phase==="listen")prep();};
        if(q.type===2&&firstInGroup&&q.scenario)playText(q.scenario,1,()=>speak(q,next));else speak(q,next);
      }else prep();
    }
    if(q.infoPrep&&(!s.infoViewed||retry)){
      s.infoViewed=true;s.phase="read";s.seconds=q.infoPrep;s.remaining=q.infoPrep*1000;renderMock();
      if(s.mode==="learn"){s.paused=true;s.resumeClock=null;renderMock();s.beginAnswer=listen;}
      else countdown(q.infoPrep,listen);
    }else listen();
  }
  async function startMock(useMic) {
    if(busy||session)return;
    const token=++startToken,mode=chosenMode,goal=chosenLevel,draw=chosenDraw;
    const questions=draw==="fixed"?Q.slice():buildExam(Math.random,record.history[0]?.ids||[]);
    busy=true;mockRoot.querySelector("#te-message").textContent=useMic?"마이크 권한을 확인하고 있어요…":"타이머 전용 모드를 준비하고 있어요…";
    let stream=null;
    if(useMic){
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){
        mockRoot.querySelector("#te-message").textContent="이 브라우저에서는 녹음할 수 없어요. 크롬의 HTTPS 페이지에서 열거나 타이머 전용 모드를 사용해 주세요.";busy=false;return;
      }
      try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}
      catch(_){if(token===startToken){const node=mockRoot.querySelector("#te-message");if(node)node.textContent="마이크 권한을 받지 못했어요. 사이트의 마이크 권한을 허용하거나 타이머 전용 모드를 선택해 주세요.";busy=false;}return;}
    }
    if(token!==startToken||mockSection.hidden){safeStopStream(stream);if(token===startToken)busy=false;return;}
    if(lastSession){cleanUrls(lastSession);lastSession=null;}
    session={questions,draw,outcomes:Array(questions.length).fill(null),position:0,phase:"",record:useMic,stream,recorder:null,clips:Array(questions.length).fill(null),startedAt:Date.now(),cancelled:false,infoViewed:false,recordError:false,mode,goal,remaining:0,paused:false,hintUsed:new Set(),answerUsed:new Set(),phaseToken:0,transitioning:false,completed:0,skipped:0};
    busy=false;runQuestion();
  }
  function finishMock() {
    const s=session;if(!s)return;
    clearTick();stopSpeech();stopMedia(s);session=null;
    lastSession=s;resultId=s.questions[0].id;resultLevel=s.goal;historyIndex=0;resultFilter="all";
    const recorded=s.clips.filter(Boolean).length;
    record.history.unshift({date:Date.now(),finished:s.completed,skipped:s.skipped,recorded:recorded,mode:s.mode,draw:s.draw,ids:s.questions.map(q=>q.bankId),outcomes:s.outcomes.slice(),hintIds:[...s.hintUsed],exampleIds:[...s.answerUsed],hints:s.hintUsed.size,examples:s.answerUsed.size});
    record.history=record.history.slice(0,12);persist();
    renderMock();renderResults();
    const nav=document.querySelector('.nav-item[data-page="toeic-results"]');
    if(nav)nav.click();
  }
  function renderMock(){
    if(!session){
      mockRoot.innerHTML='<div class="te-heading"><h2>TOEIC Speaking 모의고사 · 11문항</h2><p>'+ALL.length+'문항 문제은행에서 시험을 구성해요. 학습 수준에 맞는 모드를 선택하세요. 실제 시험과 안내·전환 시간은 다를 수 있어요.</p></div><div class="te-start-info"><strong>시험 모드 선택</strong><div class="te-mode-options" role="group" aria-label="시험 모드">'+[["learn","힌트·예시 항상 표시, 준비 시간 자유롭게"],["practice","직접 답변하고 필요할 때 힌트 확인"],["real","힌트 없이 시간에 따라 자동 진행"]].map(([v,t])=>'<button type="button" class="te-secondary'+(v===chosenMode?' is-active':'')+'" data-te-mock="mode" data-value="'+v+'" aria-pressed="'+(v===chosenMode)+'"><strong>'+MODES[v]+'</strong><small>'+t+'</small></button>').join("")+'</div><label class="te-goal">목표 답변 수준 <select id="te-goal">'+["IL","IM","IH"].map(v=>'<option'+(v===chosenLevel?' selected':'')+'>'+v+(v==="IH"?" (참고)":"")+'</option>').join("").replaceAll('<option>IH (참고)</option>','<option value="IH">IH (참고)</option>').replaceAll('<option selected>IH (참고)</option>','<option value="IH" selected>IH (참고)</option>')+'</select></label><label class="te-goal te-draw">출제 방식 <select id="te-draw"><option value="random"'+(chosenDraw==="random"?" selected":"")+'>무작위 출제</option><option value="fixed"'+(chosenDraw==="fixed"?" selected":"")+'>기존 기본 11문항</option></select></label><ul><li>읽기 2 · 사진 2 · 질문 3 · 자료 3 · 의견 1문항으로 구성하며 연계 문제는 같은 세트를 유지해요.</li><li>학습·연습 모드에서는 일시정지, 반복 답변, 수동 이동을 제공해요.</li><li>실전 모드는 힌트와 예시 답변을 시험 종료 후 공개해요.</li><li>녹음은 마이크 권한이 필요하며 이 탭에 임시 저장돼요.</li></ul><div class="te-start-actions"><button type="button" class="te-secondary" data-te-mock="timer">⏱ 타이머만 시작</button><button type="button" class="te-secondary" data-te-mock="record">🎤 녹음하며 시험 시작</button></div><p id="te-message" class="te-status" role="status"></p></div>';return;
    }
    const s=session,q=s.questions[s.position],assisted=s.mode!=="real",review=s.phase==="review",free=s.mode==="learn"&&s.paused&&!s.resumeClock;
    const title=({read:"자료 읽기",listen:"질문 듣기",prepare:"답변 준비",answer:"답변 중",review:"답변 복습"})[s.phase];
    const seconds=Math.ceil(s.remaining/1000);
    const btn=(action,label,extra="")=>'<button type="button" class="te-secondary" data-te-mock="'+action+'" '+extra+'>'+label+'</button>';
    mockRoot.innerHTML='<div class="te-exam-bar"><div><strong>'+MODES[s.mode]+'</strong><span>문제 '+(s.position+1)+' / 11 · '+esc(TYPE_NAMES[q.type])+'</span></div>'+btn("stop","시험 중단")+'</div><div class="te-exam-clock"><span>'+title+(s.paused&&!free?" · 일시정지":"")+'</span><strong id="te-seconds">'+(review?"완료":String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0"))+'</strong><small>'+(free?"준비가 되면 시작하세요.":review?"복습 후 다음 문제로 이동하세요.":s.phase==="answer"&&s.record?"● 녹음 모드":"시간에 따라 진행")+'</small></div>'+
      (s.phase==="read"&&s.mode==="real"?(q.scenario?'<p class="te-scenario" lang="en">'+esc(q.scenario)+'</p>':"")+infoCard(q):subject(q,s.position+1,true,s.mode==="real"))+
      '<div class="te-exam-note">'+(assisted?btn("speak","🔊 질문 듣기"+(q.repeat?" × 2":"")):'<span>'+(q.type>=2?'실전 모드는 질문을 자동 재생해요.':'주어진 지문 또는 사진을 보고 답변하세요.')+'</span>')+'</div>'+
      (assisted?'<div class="te-assist-actions">'+btn("translation",s.showTranslation?"해석 숨기기":"한국어 해석 보기",'aria-expanded="'+s.showTranslation+'"')+btn("hint",s.showHint?"힌트 숨기기":"표현 힌트 보기",'aria-expanded="'+s.showHint+'"')+btn("example",s.showAnswer?"예시 숨기기":"예시 답변 보기",'aria-expanded="'+s.showAnswer+'"')+'</div>'+
        (s.showTranslation?translation(q):'')+(s.showHint?guide(q):'')+
        (s.showAnswer?examples(q,s.goal)+btn("model","🔊 "+(q.answers?"예시 답변":"지문")+" 듣기"):'')+
        (review&&s.clips[s.position]?'<div class="te-audio-box"><strong>내 녹음 듣기</strong><audio controls src="'+esc(s.clips[s.position].url)+'"></audio></div>':'')+
        '<div class="te-assist-actions">'+(free?btn("begin",s.phase==="read"?"자료 읽기 완료":"답변 시작"):review?"":btn("pause",s.paused?"타이머 계속":"일시정지"))+(review||s.phase==="answer"?btn("retry","다시 답변하기"):"")+(s.phase==="answer"?btn("review","답변 완료 · 복습"):"")+'</div>'+
        '<div class="te-mock-next"><button type="button" class="te-primary" data-te-mock="next" data-position="'+s.position+'">'+(s.position===s.questions.length-1?"시험 종료 · 결과 보기":"다음 문제 →")+'</button><small>'+(review||s.phase==="answer"?"답변을 마치고 이동해요.":"현재 문제를 건너뛰어요.")+'</small></div>':'')+
      '<div class="te-progress"><div style="width:'+Math.round(s.position/s.questions.length*100)+'%"></div></div>'+(s.recordError?'<p class="te-status">녹음을 시작하지 못했어요. 타이머는 계속 진행돼요.</p>':'')+'<p class="te-fineprint">학습용 모의고사 · 공식 점수는 제공하지 않아요.</p><div class="te-bottom-stop">'+btn("stop","시험 중단",'aria-label="시험 중단 (하단)"')+'</div>';
  }
  function playText(value,times=1,done=()=>{}){
    stopSpeech();
    const epoch=speechEpoch;let ended=false,spoken=0;
    function finish(){if(ended||epoch!==speechEpoch)return;ended=true;done();}
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){finish();return;}
    function next(){
      if(ended||epoch!==speechEpoch)return;
      if(spoken>=times){finish();return;}
      spoken++;
      try{const u=new window.SpeechSynthesisUtterance(value);u.lang="en-US";u.rate=.95;u.onend=next;u.onerror=finish;window.speechSynthesis.speak(u);}
      catch(_){finish();}
    }
    next();
    setTimeout(()=>{if(!ended&&epoch===speechEpoch){try{window.speechSynthesis.cancel();}catch(_){}finish();}},Math.max(10000,value.split(/\s+/).length*1100*times+5000));
  }
  function speak(q,done){playText(q.question,q.repeat||1,done)}
  mockRoot.addEventListener("change",event=>{if(session||busy)return;if(event.target.id==="te-goal"&&["IL","IM","IH"].includes(event.target.value))chosenLevel=event.target.value;else if(event.target.id==="te-draw"&&["random","fixed"].includes(event.target.value))chosenDraw=event.target.value;});
  mockRoot.addEventListener("click",event=>{
    const button=event.target.closest("[data-te-mock],[data-te-level]");if(!button||button.disabled)return;
    const a=button.dataset.teMock,s=session;
    if(!s){
      if(busy)return;
      if(a==="mode"&&MODES[button.dataset.value]){chosenMode=button.dataset.value;renderMock();}
      else if(a==="record"||a==="timer")startMock(a==="record");
      return;
    }
    if(a==="stop"){if(window.confirm("모의고사를 중단할까요? 현재 시험의 녹음은 사라져요."))abortMock();return;}
    if(s.transitioning)return;
    const q=s.questions[s.position];
    if(a==="speak"&&s.mode!=="real"){if(s.phase==="answer"&&!s.paused)togglePause(s);speak(q);return;}
    if(s.mode==="real")return;
    if(button.dataset.teLevel&&["IL","IM","IH"].includes(button.dataset.teLevel)){s.goal=button.dataset.teLevel;renderMock();return;}
    if(a==="next"&&Number(button.dataset.position)===s.position){advanceQuestion(s,s.position);return;}
    if(a==="retry"&&(s.phase==="review"||s.phase==="answer")){advanceQuestion(s,s.position,true);return;}
    if(a==="review"){reviewAnswer(s,s.position);return;}
    if(a==="begin"&&s.mode==="learn"&&s.paused&&!s.resumeClock){s.beginAnswer?.();return;}
    if(a==="pause"){togglePause(s);return;}
    if(a==="model"){if(s.phase==="answer"&&!s.paused)togglePause(s);playText(q.answers?.[s.goal]?.[0]||q.question);return;}
    if(a==="translation")s.showTranslation=!s.showTranslation;
    else if(a==="hint"){s.showHint=!s.showHint;if(s.showHint)s.hintUsed.add(q.bankId);}
    else if(a==="example"){s.showAnswer=!s.showAnswer;if(s.showAnswer&&q.answers)s.answerUsed.add(q.bankId);}
    else return;
    if((a==="hint"&&s.showHint||a==="example"&&s.showAnswer||a==="translation"&&s.showTranslation)&&!s.paused&&s.phase!=="review")togglePause(s);
    else renderMock();
  });
  new MutationObserver(()=>{
    if(mockSection.hidden && (session||busy)){abortMock();}
    if(mockSection.hidden)stopSpeech();
  }).observe(mockSection,{attributes:true,attributeFilter:["hidden"]});
  window.addEventListener("pagehide",()=>{if(session)abortMock();});

  let resultId=3,resultLevel="IL",historyIndex=0,resultFilter="all";
  function resultQuestions(){return historyIndex===0&&lastSession?lastSession.questions:storedExam(record.history[historyIndex]);}
  function resultItems(){
    const all=resultQuestions(),h=record.history[historyIndex];
    if(resultFilter==="skipped")return all.filter((q,i)=>h?.outcomes?.[i]==="skipped");
    if(resultFilter==="assisted")return all.filter(q=>h?.hintIds?.includes(q.bankId)||h?.exampleIds?.includes(q.bankId));
    if(resultFilter==="todo")return all.filter(q=>!record.done.includes(q.id));
    return all;
  }
  function renderResults(){
    const latest=record.history[historyIndex],exam=resultQuestions(),items=resultItems(),q=items.find(q=>q.id===resultId)||items[0];
    if(q)resultId=q.id;
    const pos=q?exam.findIndex(a=>a.id===q.id):-1,clip=historyIndex===0&&lastSession&&q?lastSession.clips[pos]:null;
    const outcomes=latest?.outcomes||[],mode=MODES[latest?.mode]||"기존 시험";
    resultsRoot.innerHTML='<div class="te-heading"><h2>시험 결과·복습</h2><p>공식 점수 대신 실제 출제된 문제, 내 녹음, 유형별 연습 상태를 확인하세요.</p></div>'+
      '<div class="te-result-summary"><div><strong>'+record.done.length+' / '+ALL.length+'</strong><span>유형별 학습 완료</span></div><div><strong>'+(latest?esc(latest.finished)+" / 11":"—")+'</strong><span>선택 시험 완료 문항</span></div><div><strong>'+(latest?esc(latest.recorded)+"개":"—")+'</strong><span>시험 녹음 수</span></div></div>'+
      (latest?'<div class="te-bank-tools"><label class="te-bank-select">시험 이력 <select id="te-history">'+record.history.map((h,i)=>'<option value="'+i+'"'+(i===historyIndex?" selected":"")+'>'+esc(new Date(h.date).toLocaleString("ko-KR"))+' · '+esc(MODES[h.mode]||"기존 시험")+'</option>').join("")+'</select></label></div><p class="te-result-date">'+esc(mode)+' · '+(latest.draw==="random"?"무작위":"기본")+' · 건너뜀 '+esc(latest.skipped??"—")+' · 힌트/예시 확인 '+esc(latest.hints??"—")+'/'+esc(latest.examples??"—")+'</p>':'<p class="te-result-date">아직 완료한 모의고사가 없어요. 기본 문제를 복습할 수 있어요.</p>')+
      '<div class="te-result-review"><h3>문제별 녹음·답변 복습</h3><div class="te-bank-tools"><label>복습 범위 <select id="te-result-filter">'+[["all","전체"],["skipped","건너뛴 문제"],["assisted","도움말 확인 문제"],["todo","미완료 학습 문제"]].map(([v,t])=>'<option value="'+v+'"'+(resultFilter===v?" selected":"")+'>'+t+'</option>').join("")+'</select></label></div><div class="te-question-list">'+items.map(item=>{const i=exam.indexOf(item);return '<button type="button" data-te-result="'+item.id+'" class="'+(resultId===item.id?"is-active":"")+'">Q'+(i+1)+(outcomes[i]==="skipped"?" · 건너뜀":"")+'</button>';}).join("")+'</div>'+
      (q?'<div class="te-type-card">'+subject(q,pos+1)+translation(q)+(clip?'<div class="te-audio-box"><strong>내 녹음</strong><audio controls preload="none" src="'+esc(clip.url)+'"></audio><a download="JINI-TOEIC-Q'+(pos+1)+'.'+esc(clip.extension)+'" href="'+esc(clip.url)+'">녹음 파일 저장</a></div>':'<p class="te-audio-empty">이 문제의 녹음이 현재 탭에 없어요. 녹음 없이 시험을 봤거나 새 시험을 시작했거나 페이지를 새로고침한 경우예요.</p>')+
      guide(q)+examples(q,resultLevel)+modelAudio(q,resultLevel)+'<div class="te-type-footer"><button type="button" class="te-primary" data-te-result-done="'+q.id+'">'+(record.done.includes(q.id)?"✓ 학습 완료 표시 취소":"✓ 이 문제 학습 완료")+'</button></div></div>':'<p class="te-audio-empty">이 조건에 해당하는 복습 문제가 없어요.</p>')+'</div>'+
      '<p class="te-fineprint">녹음은 이 탭에만 임시 저장돼요. 새 시험을 시작하거나 새로고침하면 사라집니다. 학습 완료 표시와 최근 12회 출제 문제·시험 이력은 이 브라우저에 남아요. AI·공식 시험 채점은 제공하지 않아요.</p>';
  }
  resultsRoot.addEventListener("change",event=>{
    if(event.target.id==="te-history"){const i=Number(event.target.value);if(!record.history[i])return;historyIndex=i;resultFilter="all";resultId=resultQuestions()[0].id;}
    else if(event.target.id==="te-result-filter"&&["all","skipped","assisted","todo"].includes(event.target.value))resultFilter=event.target.value;
    else return;stopSpeech();renderResults();
  });
  resultsRoot.addEventListener("click",event=>{
    const b=event.target.closest("button");if(!b||b.disabled)return;
    if(b.hasAttribute("data-te-audio")){const q=qOf(Number(b.dataset.teAudio));playText(q.answers?.[b.dataset.level]?.[0]||q.question);return;}
    if(b.hasAttribute("data-te-result")&&resultItems().some(q=>q.id===Number(b.dataset.teResult)))resultId=Number(b.dataset.teResult);
    else if(b.hasAttribute("data-te-level")&&["IL","IM","IH"].includes(b.dataset.teLevel))resultLevel=b.dataset.teLevel;
    else if(b.hasAttribute("data-te-result-done")&&resultItems().some(q=>q.id===Number(b.dataset.teResultDone))){const id=Number(b.dataset.teResultDone);record.done=record.done.includes(id)?record.done.filter(x=>x!==id):record.done.concat(id);persist();renderTypes();}
    else return;
    stopSpeech();renderResults();
  });
  for(const root of [typesRoot,resultsRoot]){const parent=root.closest?.(".toeic-section");if(parent)new MutationObserver(()=>{if(parent.hidden)stopSpeech();}).observe(parent,{attributes:true,attributeFilter:["hidden"]});}
  renderTypes();renderMock();renderResults();
}());
