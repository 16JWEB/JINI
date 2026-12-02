/* Local administrator avatar: the original GIF is never redrawn. */
(function(){
  "use strict";
  const input=document.getElementById("usagi-file");
  const status=document.getElementById("usagi-file-status");
  const root=document.getElementById("opic-mock-root");
  if(!input||!status||!root)return;
  let frames=[], fallback=null, url="", index=0, timer=0, playing=false, generation=0;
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
    const stage=root.querySelector("[data-usagi-stage]");
    if(!stage)return;
    const canvas=stage.querySelector("canvas"),img=stage.querySelector("img"),placeholder=stage.querySelector("p");
    const ready=frames.length>0||!!fallback;
    placeholder.hidden=ready;canvas.hidden=!ready||(playing&&!frames.length);img.hidden=!ready||!playing||!!frames.length;
    if(!ready)return;
    if(!img.hidden&&img.getAttribute("src")!==url)img.src=url;
    const frame=frames[index]||fallback;
    if(!canvas.hidden&&frame){
      canvas.width=frame.width;canvas.height=frame.height;
      canvas.getContext("2d").drawImage(frame.bitmap,0,0);
    }
  }
  function tick(){
    if(!playing||!frames.length)return;
    draw();
    timer=setTimeout(()=>{index=(index+1)%frames.length;tick();},Math.max(20,frames[index].duration/1.25));
  }
  function stop(){clearTimeout(timer);playing=false;index=0;draw();}
  function play(){if(playing)return;playing=true;index=0;tick();if(!frames.length)draw();}
  window.JINI_USAGI_AVATAR={play,stop};
  new MutationObserver(draw).observe(root,{childList:true});
  function release(items){items.forEach(f=>f.bitmap.close?.());}
  async function load(blob,persist=false){
    const id=++generation;
    stop();status.textContent="원본 GIF 불러오는 중…";
    let decoded=[],decoder=null,newFallback=null,newUrl="";
    try{
      if(blob.size>15*1024*1024)throw Error("15MB 이하 GIF를 선택해 주세요.");
      const sig=new TextDecoder().decode(await blob.slice(0,6).arrayBuffer());
      if(sig!=="GIF89a"&&sig!=="GIF87a")throw Error("GIF 파일을 선택해 주세요.");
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
      stop();release(frames);if(url)URL.revokeObjectURL(url);
      frames=decoded;fallback=newFallback;url=newUrl;draw();
      status.textContent="우사기 GIF 적용 ("+(frames[0]?.width||fallback?.width)+"×"+(frames[0]?.height||fallback?.height)+") · "+(frames.length?frames.length+"프레임 · 입 움직임 1.25배속":"이 브라우저에서는 GIF 기본 속도로 재생");
      if(persist){try{await stored(blob);}catch(_){status.textContent+=" · 이 기기에 저장하지 못했어요."}}
    }catch(e){release(decoded);if(newUrl)URL.revokeObjectURL(newUrl);if(id===generation)status.textContent="GIF 적용 실패: "+(e.message||"파일을 확인해 주세요.");}
  }
  input.addEventListener("change",()=>{const file=input.files?.[0];if(file)load(file,true);});
  (async()=>{
    try{const blob=await stored();if(blob){if(!generation)await load(blob);return;}}catch(_){}
    try{const response=await fetch("assets/usagi-talk-v2.gif");if(response.ok&&!generation){const blob=await response.blob();if(!generation&&blob.type.includes("gif"))await load(blob);}}catch(_){}
  })();
})();
