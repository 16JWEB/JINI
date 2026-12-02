/* OPIc interviewer: use the selected original GIF, shared with the local administrator test. */
(function(){
  "use strict";
  const input=document.getElementById("opic-usagi-file");
  const status=document.getElementById("opic-usagi-status");
  const section=document.getElementById("opic-mock-section");
  const picker=document.getElementById("opic-usagi-picker");
  const root=document.getElementById("opic-mock-root");
  if(!input||!status||!root||!section||!picker)return;
  let frames=[], fallback=null, url="", index=0, timer=0, playing=false, generation=0;
  const CHOICE_KEY="jini-opic-interviewer-choice-v1";
  let selected="default", initialized=false, missing=false, loading=false;
  try{if(localStorage.getItem(CHOICE_KEY)==="usagi")selected="usagi";}catch(_){}
  const enabled=()=>selected==="usagi";
  const ready=()=>frames.length>0||!!fallback;
  function choiceMarkup(){
    return '<div class="om-mode-picker opic-interviewer-choice"><strong>면접관 선택</strong><div class="om-mode-grid" role="group" aria-label="면접관 선택"><button type="button" class="om-button om-mode-choice" data-opic-interviewer="default" aria-pressed="false"><strong>기본 시험 화면</strong><small>캐릭터 없이 진행</small></button><button type="button" class="om-button om-mode-choice" data-opic-interviewer="usagi" aria-pressed="false"><strong>우사기 면접관</strong><small>캐릭터와 마주 보고 연습</small></button></div><div data-opic-picker-slot></div></div>';
  }
  function toggleMarkup(){
    return '<div class="opic-interviewer-toggle"><button type="button" class="om-button om-small" data-opic-interviewer-toggle aria-pressed="false">우사기 면접관 표시</button><div data-opic-picker-slot></div></div>';
  }
  function syncControls(){
    root.querySelectorAll("[data-opic-interviewer]").forEach(button=>{
      const active=button.dataset.opicInterviewer===selected;
      button.classList.toggle("is-selected",active);
      button.setAttribute("aria-pressed",String(active));
    });
    const toggle=root.querySelector("[data-opic-interviewer-toggle]");
    if(toggle){
      toggle.setAttribute("aria-pressed",String(enabled()));
      const label=enabled()?"우사기 면접관 숨기기":"우사기 면접관 표시";
      if(toggle.textContent!==label)toggle.textContent=label;
    }
    const slot=root.querySelector("[data-opic-picker-slot]");
    if(slot&&picker.parentNode!==slot)slot.appendChild(picker);
    picker.hidden=!slot||!enabled()||ready()||(!missing&&!loading);
  }
  function choose(value){
    if(value!=="default"&&value!=="usagi")return;
    selected=value;
    try{localStorage.setItem(CHOICE_KEY,value);}catch(_){}
    clearTimeout(timer);index=0;
    if(enabled()&&playing&&frames.length)tick();else draw();
    if(enabled())init();
  }
  root.addEventListener("click",event=>{
    const button=event.target.closest("[data-opic-interviewer],[data-opic-interviewer-toggle]");
    if(!button||!root.contains(button))return;
    choose(button.hasAttribute("data-opic-interviewer-toggle")?(enabled()?"default":"usagi"):button.dataset.opicInterviewer);
  });
  function db(){
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open("jini-admin-usagi-avatar",1);
      request.onupgradeneeded=()=>request.result.createObjectStore("assets");
      request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
    });
  }
  async function stored(blob){
    const database=await db();
    try{return await new Promise((resolve,reject)=>{
      const tx=database.transaction("assets",blob?"readwrite":"readonly");
      const store=tx.objectStore("assets");
      const req=blob?store.put(blob,"original-gif-v2-508"):store.get("original-gif-v2-508");
      tx.oncomplete=()=>resolve(req.result);tx.onabort=tx.onerror=()=>reject(tx.error);
    });}finally{database.close();}
  }
  function draw(){
    syncControls();
    const stage=root.querySelector("[data-usagi-stage]");
    if(!stage)return;
    const canvas=stage.querySelector("canvas"),img=stage.querySelector("img"),placeholder=stage.querySelector("p");
    const available=ready()&&enabled();
    stage.hidden=!available;placeholder.hidden=available;canvas.hidden=!available||(playing&&!frames.length);img.hidden=!available||!playing||!!frames.length;
    if(!available){if(img.hasAttribute("src"))img.removeAttribute("src");return;}
    if(!img.hidden&&img.getAttribute("src")!==url)img.src=url;
    const frame=frames[index]||fallback;
    if(!canvas.hidden&&frame){
      canvas.width=frame.width;canvas.height=frame.height;
      canvas.getContext("2d").drawImage(frame.bitmap,0,0);
    }
  }
  function tick(){
    if(!playing||!frames.length||!enabled())return;
    draw();
    timer=setTimeout(()=>{index=(index+1)%frames.length;tick();},Math.max(20,frames[index].duration/1.25));
  }
  function stop(){clearTimeout(timer);playing=false;index=0;draw();}
  function play(){if(playing)return;playing=true;index=0;if(enabled()&&frames.length)tick();else draw();}
  window.JINI_OPIC_INTERVIEWER={play,stop,choiceMarkup,toggleMarkup};
  new MutationObserver(draw).observe(root,{childList:true});
  function release(items){items.forEach(f=>f.bitmap.close?.());}
  async function load(blob,persist=false){
    const id=++generation;
    loading=true;status.textContent="원본 GIF 불러오는 중…";syncControls();
    let decoded=[],decoder=null,newFallback=null,newUrl="";
    try{
      if(blob.size>15*1024*1024)throw Error("15MB 이하 GIF를 선택해 주세요.");
      const sig=new TextDecoder().decode(await blob.slice(0,6).arrayBuffer());
      if(sig!=="GIF89a"&&sig!=="GIF87a")throw Error("GIF 파일을 선택해 주세요.");
      if(blob.size!==423043)throw Error("선택한 우사기 원본 GIF (1000082432.gif)를 사용해 주세요.");
      if(window.crypto?.subtle){
        const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await blob.arrayBuffer())),v=>v.toString(16).padStart(2,"0")).join("");
        if(hash!=="b63e51d5d3728b106880137d2542486def22f70774d6e6338f6bf888c7864dff")throw Error("선택한 우사기 원본 GIF를 사용해 주세요.");
      }
      newUrl=URL.createObjectURL(blob);
      if(window.ImageDecoder&&await ImageDecoder.isTypeSupported("image/gif")){
        try{
          decoder=new ImageDecoder({data:await blob.arrayBuffer(),type:"image/gif"});
          await decoder.tracks.ready;
          const count=decoder.tracks.selectedTrack.frameCount;
          if(count>120)throw Error("프레임 수 제한");
          for(let i=0;i<count;i++){
            const {image}=await decoder.decode({frameIndex:i});
            try{decoded.push({bitmap:await createImageBitmap(image),width:image.displayWidth,height:image.displayHeight,duration:(image.duration||90000)/1000});}
            finally{image.close();}
          }
        }catch(_){release(decoded);decoded=[];}finally{decoder?.close();}
      }
      if(!decoded.length){
        const image=new Image();
        await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=newUrl;});
        const canvas=document.createElement("canvas");canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
        canvas.getContext("2d").drawImage(image,0,0);
        newFallback={bitmap:canvas,width:canvas.width,height:canvas.height};
      }
      if(id!==generation){release(decoded);URL.revokeObjectURL(newUrl);return;}
      clearTimeout(timer);release(frames);if(url)URL.revokeObjectURL(url);
      frames=decoded;fallback=newFallback;url=newUrl;index=0;missing=false;loading=false;if(playing&&frames.length&&enabled())tick();else draw();
      status.textContent="우사기 GIF 적용 ("+(frames[0]?.width||fallback?.width)+"×"+(frames[0]?.height||fallback?.height)+") · "+(frames.length?frames.length+"프레임 · 입 움직임 1.25배속":"이 브라우저에서는 GIF 기본 속도로 재생");
      if(persist){try{await stored(blob);}catch(_){status.textContent+=" · 이 기기에 저장하지 못했어요." ;}}
      syncControls();
      return true;
    }catch(e){release(decoded);if(newUrl)URL.revokeObjectURL(newUrl);if(id===generation){loading=false;missing=true;status.textContent="GIF 적용 실패: "+(e.message||"파일을 확인해 주세요.");syncControls();}return false;}
  }
  input.addEventListener("change",()=>{const file=input.files?.[0];if(file)load(file,true);});
  async function init(){
    if(section.hidden||initialized||!enabled())return;
    initialized=true;
    loading=true;status.textContent="면접관 이미지를 불러오는 중…";syncControls();
    // The default deployed asset is available to all users, if installed.
    // Older devices can reuse the exact file from the administrator test.
    try{
      const response=await fetch("assets/usagi-talk-v2.gif");
      if(response.ok&&!generation){
        const blob=await response.blob();
        if(!generation&&await load(blob))return;
      }
    }catch(_){}
    if(generation&&loading)return;
    try{const blob=await stored();if(blob&&await load(blob))return;}catch(_){}
    if(ready())return;
    loading=false;missing=true;
    status.textContent="기본 이미지가 아직 제공되지 않았어요. 우사기 원본 GIF를 한 번 선택하면 이 브라우저에 저장돼요. 기본 시험 화면도 계속 사용할 수 있어요.";
    syncControls();
  }
  new MutationObserver(()=>{if(section.hidden)stop();else init();}).observe(section,{attributes:true,attributeFilter:["hidden"]});
  init();
})();
