const subjects = [
  { name:"Finance", icon:"₹", color:"#4b74ff", intro:"Corporate finance, valuation, capital markets" },
  { name:"Marketing", icon:"M", color:"#ef7f63", intro:"Brand, consumer behavior, digital strategy" },
  { name:"Strategy", icon:"S", color:"#805bd7", intro:"Competitive advantage and business planning" },
  { name:"Operations", icon:"O", color:"#36aeb2", intro:"Process, supply chain, quality and lean" },
  { name:"Accounting", icon:"A", color:"#dba84b", intro:"Financial statements and management accounting" },
  { name:"Economics", icon:"E", color:"#4a9d66", intro:"Microeconomics, macroeconomics and policy" },
  { name:"Human Resources", icon:"H", color:"#e66e96", intro:"People strategy, leadership and performance" },
  { name:"Entrepreneurship", icon:"X", color:"#4b83bd", intro:"Business models, venture finance and innovation" }
];

const qa = [
  ["Finance","What is Net Present Value (NPV)?","NPV is the present value of future cash flows minus the initial investment. A positive NPV indicates a project is expected to add value."],
  ["Finance","What is the cost of capital?","It is the minimum return required by investors for funding a project, reflecting both debt and equity financing."],
  ["Finance","What is diversification?","Diversification reduces unsystematic risk by combining assets that do not move perfectly together."],
  ["Finance","What does the Capital Asset Pricing Model calculate?","CAPM estimates required return: Risk-free rate plus beta multiplied by the market risk premium."],
  ["Finance","What is working capital?","Working capital is current assets minus current liabilities and measures short-term liquidity."],
  ["Marketing","What is market segmentation?","It divides customers into groups with similar needs, behaviors, or characteristics so products and messaging can be tailored."],
  ["Marketing","What is brand equity?","Brand equity is the additional value customers assign to a brand beyond a product's objective features."],
  ["Marketing","What is the 4Ps marketing mix?","Product, Price, Place, and Promotion are the core controllable elements of a marketing strategy."],
  ["Marketing","What is customer lifetime value?","CLV estimates the total net profit expected from a customer over the whole relationship."],
  ["Marketing","What is a positioning statement?","It defines a target customer, the category, the differentiating benefit, and the reason to believe."],
  ["Strategy","What is competitive advantage?","It is the ability to create more value for customers or deliver comparable value at lower cost than rivals."],
  ["Strategy","What are Porter's five forces?","Competitive rivalry, supplier power, buyer power, threat of substitutes, and threat of new entrants."],
  ["Strategy","What is the difference between strategy and tactics?","Strategy defines the overall direction and choices; tactics are specific actions used to execute those choices."],
  ["Strategy","What is a blue ocean strategy?","It seeks uncontested market space by creating new value rather than competing in a crowded market."],
  ["Strategy","What is a SWOT analysis?","It evaluates internal strengths and weaknesses and external opportunities and threats."],
  ["Operations","What is lean manufacturing?","A management approach that removes waste while improving flow, quality, flexibility, and customer value."],
  ["Operations","What is Just-in-Time inventory?","JIT produces or receives inventory only when needed, reducing holding costs and exposed waste."],
  ["Operations","What is throughput?","Throughput is the rate at which a process generates finished output or customer value."],
  ["Operations","What is Six Sigma?","It is a data-driven methodology for reducing process variation and defects."],
  ["Operations","What is the bullwhip effect?","Small demand changes can create increasingly larger order fluctuations as information travels upstream through a supply chain."],
  ["Accounting","What is the accounting equation?","Assets equal liabilities plus shareholders' equity."],
  ["Accounting","What does accrual accounting do?","It records revenues and expenses when earned or incurred, rather than when cash is received or paid."],
  ["Accounting","What is a balance sheet?","A snapshot of an entity's assets, liabilities, and equity at a specific date."],
  ["Accounting","What is EBITDA?","EBITDA is earnings before interest, taxes, depreciation, and amortization; it approximates operating cash earnings before financing and non-cash charges."],
  ["Accounting","What is return on assets?","Net income divided by average total assets, showing how effectively assets generate profit."],
  ["Economics","What is opportunity cost?","The value of the best alternative forgone when a decision is made."],
  ["Economics","What is elasticity of demand?","It measures how responsive quantity demanded is to a change in price or another factor."],
  ["Economics","What is comparative advantage?","A producer has comparative advantage if it can produce a good at a lower opportunity cost than another producer."],
  ["Economics","What is inflation?","A sustained increase in the general price level that reduces the purchasing power of money."],
  ["Economics","What is fiscal policy?","Government decisions about taxation and spending used to influence economic activity."],
  ["Human Resources","What is strategic human resource management?","Aligning people practices and talent decisions with organizational strategy and performance goals."],
  ["Human Resources","What is employee engagement?","The extent to which employees feel emotionally committed to, motivated by, and willing to contribute to their organization."],
  ["Human Resources","What is 360-degree feedback?","Performance feedback gathered from supervisors, peers, direct reports, customers, and sometimes the employee."],
  ["Human Resources","What is compensation?","The complete pay and benefits system, including salary, incentives, bonuses, equity, insurance, and benefits."],
  ["Human Resources","What is succession planning?","Identifying and developing internal talent to fill critical leadership and specialist roles."],
  ["Entrepreneurship","What is a minimum viable product?","The simplest usable version that can test a major assumption and produce learning from real customers."],
  ["Entrepreneurship","What is a business model?","How an organization creates, delivers, and captures value."],
  ["Entrepreneurship","What is product-market fit?","The degree to which a product satisfies strong market demand from a clearly defined customer segment."],
  ["Entrepreneurship","What is a pivot?","A significant strategic change that preserves the venture's vision but alters one or more core assumptions or actions."],
  ["Entrepreneurship","What is bootstrapping?","Building and growing a company using internal cash flow and minimal external financing."],
  ["Finance","What is free cash flow?","Cash generated by operations after required capital expenditures and working-capital investment."],
  ["Finance","What is the debt-to-equity ratio?","Total debt divided by shareholders' equity; it indicates financial leverage."],
  ["Finance","What is a bond coupon?","The fixed periodic interest payment paid to a bondholder."],
  ["Finance","What is a call option?","A contract giving the holder the right, but not the obligation, to buy an asset at a specified price before or at expiration."],
  ["Finance","What is a put option?","A contract giving the holder the right, but not the obligation, to sell an asset at a specified price before or at expiration."],
  ["Marketing","What is the customer journey?","The stages a customer passes through from awareness and consideration to purchase, use, and advocacy."],
  ["Marketing","What is a unique value proposition?","A clear statement of the benefit a product provides, the customer need it meets, and why it is different."],
  ["Marketing","What is net promoter score?","A loyalty metric based on the likelihood that customers recommend a company or product."],
  ["Marketing","What is market penetration?","The percentage of a target market that has purchased a product or the degree of sales growth within an existing market."],
  ["Marketing","What is omnichannel marketing?","Coordinated customer experiences across physical, mobile, web, social, and service channels."],
  ["Strategy","What is a core competency?","A capability that is valuable, rare, difficult to imitate, and useful across several products or markets."],
  ["Strategy","What is a strategic moat?","A durable advantage that helps a company defend profit, market share, or customers from competitors."],
  ["Strategy","What is vertical integration?","Owning or controlling adjacent stages of the value chain, such as supply, manufacturing, distribution, or retail."],
  ["Strategy","What is the Ansoff matrix?","A growth framework covering market penetration, market development, product development, and diversification."],
  ["Strategy","What is scenario planning?","Creating several plausible future environments and testing strategic options against them."],
  ["Operations","What is a bottleneck?","The resource or step with the lowest capacity that limits total process throughput."],
  ["Operations","What is capacity utilization?","Actual output divided by maximum possible output, often expressed as a percentage."],
  ["Operations","What is Kanban?","A visual pull system that limits work in progress and exposes process constraints."],
  ["Operations","What is total productive maintenance?","A proactive maintenance approach involving operators and maintenance teams to reduce breakdown and maximize equipment effectiveness."],
  ["Operations","What is a Gantt chart?","A timeline view of tasks, durations, dependencies, and milestones for project scheduling."],
  ["Accounting","What is a cash flow statement?","A statement showing operating, investing, and financing cash inflows and outflows."],
  ["Accounting","What is gross margin?","Revenue minus cost of goods sold, divided by revenue."],
  ["Accounting","What is an audit?","Independent examination and assurance about whether financial statements follow applicable reporting standards."],
  ["Accounting","What is depreciation?","Allocation of a tangible asset's cost over its useful life rather than expensing it immediately."],
  ["Accounting","What is a deferred tax liability?","A future tax obligation caused by a temporary accounting difference between tax and financial reporting."],
  ["Economics","What is GDP?","The market value of all final goods and services produced within an economy in a period."],
  ["Economics","What is a recession?","A broad and sustained decline in economic activity, often measured by falling GDP and employment."],
  ["Economics","What is monetary policy?","Central-bank decisions affecting interest rates, money supply, and credit conditions."],
  ["Economics","What is the multiplier effect?","The change in overall economic activity resulting from an initial change in spending or investment."],
  ["Economics","What is moral hazard?","The tendency to take more risk because another party bears part of the cost or consequence."],
  ["Human Resources","What is a competency model?","A framework that identifies knowledge, skills, behaviors, and values required for effective performance."],
  ["Human Resources","What is employee turnover?","The rate at which employees leave an organization over a period."],
  ["Human Resources","What is a stay interview?","A structured conversation with current employees to understand retention drivers and prevent avoidable exits."],
  ["Human Resources","What is total rewards?","The complete combination of pay, benefits, recognition, development, work experience, and flexibility offered to employees."],
  ["Human Resources","What is psychological safety?","A team climate in which people believe they can ask, admit mistakes, disagree, or raise concerns without humiliation or punishment."],
  ["Entrepreneurship","What is a runway?","The amount of time a venture can operate before cash reserves are exhausted at the current burn rate."],
  ["Entrepreneurship","What is a burn rate?","The amount of cash a company spends over a period, usually measured monthly."],
  ["Entrepreneurship","What is a value proposition?","The combination of product features, benefits, and customer experience that solves a problem or creates a desired outcome."],
  ["Entrepreneurship","What is unit economics?","The revenue and direct costs associated with one customer, order, subscription, or product unit."],
  ["Entrepreneurship","What is an MVP experiment?","A test designed to validate the highest-risk assumption with the smallest usable product or service."]
];

const state = { known: new Set(JSON.parse(localStorage.getItem("jarvisKnown") || "[]")), flashIndex:0, quiz:[], quizIndex:0, score:0, notes:JSON.parse(localStorage.getItem("jarvisNotes") || "[]"), activeNote:null };

function escapeHtml(value){ const div=document.createElement("div"); div.textContent=value; return div.innerHTML; }
function getTimeGreeting(){ const h=new Date().getHours(); return h<12?"Good morning":h<18?"Good afternoon":"Good evening"; }
function navigate(view){ document.querySelectorAll(".view").forEach(v=>v.classList.remove("active")); document.getElementById(view+"View").classList.add("active"); document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===view)); document.getElementById("pageTitle").textContent=({dashboard:getTimeGreeting(),library:"Study Library",quiz:"Quiz Center",flashcards:"Flashcards",notes:"My Notes",permissions:"Access Center",music:"Music & Recorder"})[view]; }

function init(){
  document.getElementById("today").textContent=new Intl.DateTimeFormat("en",{weekday:"long",month:"long",day:"numeric"}).format(new Date());
  document.getElementById("pageTitle").textContent=getTimeGreeting();
  document.getElementById("subjectCount").textContent=subjects.length;
  document.getElementById("questionCount").textContent=qa.length;
  const subjectCards=document.getElementById("subjectCards");
  subjectCards.innerHTML=subjects.map(s=>`<article class="subject-card" data-subject="${s.name}"><div class="subject-icon" style="background:${s.color}">${s.icon}</div><h4>${s.name}</h4><p>${s.intro}</p><div class="mini"><i style="width:${Math.floor(Math.random()*55+20)}%;background:${s.color}"></i></div></article>`).join("");
  subjectCards.onclick=e=>{const card=e.target.closest(".subject-card"); if(card){document.getElementById("subjectFilter").value=card.dataset.subject; navigate("library"); renderLibrary();}};
  const options=subjects.map(s=>`<option>${s.name}</option>`).join("");
  document.getElementById("subjectFilter").innerHTML=`<option value="">All subjects</option>${options}`;
  document.getElementById("flashFilter").innerHTML=`<option value="">All subjects</option>${options}`;
  renderLibrary(); updateProgress(); renderNotes(); startQuiz();
}

function renderLibrary(){
  const q=document.getElementById("searchInput").value.toLowerCase().trim();
  const filter=document.getElementById("subjectFilter").value;
  const list=document.getElementById("libraryList");
  const matches=qa.filter(x=>(!filter||x[0]===filter)&&(!q||`${x[1]} ${x[2]} ${x[0]}`.toLowerCase().includes(q)));
  list.innerHTML=matches.map((x,i)=>`<details class="qa-card"><summary>${escapeHtml(x[1])}<span class="qa-tag">${escapeHtml(x[0])}</span></summary><p>${escapeHtml(x[2])}</p></details>`).join("")||'<div class="qa-card"><p>No matching study material found.</p></div>';
}

function updateProgress(){
  const pct=Math.round(state.known.size/qa.length*100);
  document.getElementById("progressRing").style.background=`conic-gradient(var(--cyan) ${pct}%,#1a2c42 ${pct}%)`;
  document.getElementById("progressRing").textContent=pct+"%";
  document.getElementById("progressLabel").textContent=pct?"Learning in progress":"Start a lesson";
  document.getElementById("bestScore").textContent=localStorage.getItem("jarvisBest")?localStorage.getItem("jarvisBest")+"%":"—";
}

function startQuiz(){
  state.quiz=[...qa].sort(()=>Math.random()-.5).slice(0,10); state.quizIndex=0; state.score=0; renderQuiz();
}
function renderQuiz(){
  const chosen=state.quiz[state.quizIndex];
  document.getElementById("quizProgress").textContent=`${state.quizIndex+1} / ${state.quiz.length}`;
  document.getElementById("quizSubject").textContent=chosen[0]+" Quiz";
  document.getElementById("quizQuestion").textContent=chosen[1];
  const pool=[chosen,...qa.filter(x=>x!==chosen&&x[0]===chosen[0]).slice(0,2),...qa.filter(x=>x!==chosen&&x[0]!==chosen[0]).slice(0,1)].sort(()=>Math.random()-.5);
  document.getElementById("quizAnswers").innerHTML=pool.map(x=>`<button class="answer" data-answer="${escapeHtml(x[2])}">${escapeHtml(x[2])}</button>`).join("");
  document.getElementById("nextQuestion").disabled=true;
}

function renderFlash(){
  const filter=document.getElementById("flashFilter").value;
  window.flashList=(filter?qa.filter(x=>x[0]===filter):qa).filter(x=>true);
  if(!window.flashList.length) window.flashList=qa;
  state.flashIndex=Math.max(0,Math.min(state.flashIndex,window.flashList.length-1));
  const card=window.flashList[state.flashIndex];
  document.getElementById("flashFront").textContent=card[1]; document.getElementById("flashBack").textContent=card[2];
  document.getElementById("flashcard").classList.remove("flipped");
  document.getElementById("flashCounter").textContent=`${state.flashIndex+1} / ${window.flashList.length}`;
}

function renderNotes(){
  const filter=(document.getElementById("noteSearch")?.value||"").toLowerCase();
  const list=document.getElementById("noteList");
  const filtered=state.notes.filter(n=>n.title.toLowerCase().includes(filter)||n.body.toLowerCase().includes(filter));
  list.innerHTML=filtered.map(n=>`<div class="note-item ${n.id===state.activeNote?"active":""}" data-id="${n.id}">${escapeHtml(n.title||"Untitled note")}</div>`).join("");
  if(state.activeNote){const n=state.notes.find(n=>n.id===state.activeNote);if(n)document.getElementById("noteEditor").value=n.body;}
}
function saveNotes(){ localStorage.setItem("jarvisNotes",JSON.stringify(state.notes)); }

document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>navigate(b.dataset.view));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>navigate(b.dataset.go));
document.getElementById("searchInput").oninput=renderLibrary;
document.getElementById("subjectFilter").onchange=renderLibrary;
document.getElementById("themeToggle").onclick=()=>{document.body.classList.toggle("light-future");document.getElementById("themeToggle").innerHTML=document.body.classList.contains("light-future")?"☾ <span>Dark mode</span>":"☀ <span>Light mode</span>";};

document.getElementById("chatForm").onsubmit=e=>{
  e.preventDefault(); const input=document.getElementById("chatInput"); const text=input.value.trim(); if(!text)return;
  const messages=document.getElementById("chatMessages");
  messages.insertAdjacentHTML("beforeend",`<div class="message user">${escapeHtml(text)}</div>`);
  const found=qa.find(x=>(x[1]+" "+x[2]).toLowerCase().includes(text.toLowerCase().split(" ").find(w=>w.length>3)||""));
  const fallback=`I can help with that topic. Try asking for a definition, formula, example, or interview question. I have the strongest coverage in finance, marketing, strategy, operations, accounting, economics, HR, and entrepreneurship.`;
  const answer=found?`<b>${escapeHtml(found[1])}</b><br>${escapeHtml(found[2])}`:fallback;
  messages.insertAdjacentHTML("beforeend",`<div class="message jarvis">${answer}</div>`); input.value="";messages.scrollTop=messages.scrollHeight;
};

document.getElementById("voiceBtn").onclick=()=>{
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition){alert("Voice recognition is not supported in this browser.");return;}
  const recognition=new Recognition();recognition.lang="en-US";recognition.onresult=e=>{document.getElementById("chatInput").value=e.results[0][0].transcript;document.getElementById("chatForm").requestSubmit();};recognition.start();
};

document.getElementById("quizAnswers").onclick=e=>{
  const btn=e.target.closest(".answer");if(!btn||btn.classList.contains("correct")||btn.classList.contains("wrong"))return;
  const correct=state.quiz[state.quizIndex][2];
  if(btn.dataset.answer===correct){btn.classList.add("correct");state.score++;}else{btn.classList.add("wrong");[...document.querySelectorAll(".answer")].find(b=>b.dataset.answer===correct)?.classList.add("correct");}
  document.getElementById("nextQuestion").disabled=false;
};
document.getElementById("nextQuestion").onclick=()=>{
  state.quizIndex++;
  if(state.quizIndex>=state.quiz.length){const pct=Math.round(state.score/state.quiz.length*100);const best=Math.max(pct,Number(localStorage.getItem("jarvisBest")||0));localStorage.setItem("jarvisBest",best);updateProgress();document.getElementById("quizQuestion").textContent=`Quiz complete: ${pct}%`;document.getElementById("quizAnswers").innerHTML=`<div class="answer correct">${state.score} correct out of ${state.quiz.length}</div>`;document.getElementById("nextQuestion").disabled=true;document.getElementById("nextQuestion").textContent="Completed";setTimeout(()=>document.getElementById("nextQuestion").textContent="Next question →",1600);}else renderQuiz();
};
document.getElementById("quitQuiz").onclick=startQuiz;

document.getElementById("flashFilter").onchange=()=>{state.flashIndex=0;renderFlash();};
document.getElementById("flashcard").onclick=e=>e.currentTarget.classList.toggle("flipped");
document.getElementById("flashPrev").onclick=()=>{state.flashIndex=(state.flashIndex-1+window.flashList.length)%window.flashList.length;renderFlash();};
document.getElementById("flashNext").onclick=()=>{state.flashIndex=(state.flashIndex+1)%window.flashList.length;renderFlash();};
document.getElementById("flashKnow").onclick=()=>{const card=window.flashList[state.flashIndex];state.known.add(`${card[0]}|${card[1]}`);localStorage.setItem("jarvisKnown",JSON.stringify([...state.known]));updateProgress();state.flashIndex=(state.flashIndex+1)%window.flashList.length;renderFlash();};

document.getElementById("newNote").onclick=()=>{const note={id:Date.now().toString(),title:"Untitled note",body:""};state.notes.unshift(note);state.activeNote=note.id;saveNotes();renderNotes();document.getElementById("noteEditor").focus();};
document.getElementById("noteList").onclick=e=>{const item=e.target.closest(".note-item");if(item){state.activeNote=item.dataset.id;renderNotes();}};
document.getElementById("noteEditor").oninput=e=>{const note=state.notes.find(n=>n.id===state.activeNote);if(note){note.body=e.target.value;note.title=e.target.value.trim().split("\n")[0].slice(0,45)||"Untitled note";saveNotes();renderNotes();}};
document.getElementById("noteSearch").oninput=renderNotes;

const vibeTracks=[
  {title:"Quiet Current",artist:"Original Jarvis ambient",tempo:72,notes:[261.63,329.63,392,329.63,293.66,349.23,440,349.23],color:"linear-gradient(140deg,#566de0,#2cc9b9)"},
  {title:"Rainlight Focus",artist:"Original Jarvis ambient",tempo:82,notes:[220,261.63,329.63,392,329.63,261.63,293.66,349.23],color:"linear-gradient(140deg,#227c93,#464fc4)"},
  {title:"After Hours",artist:"Original Jarvis ambient",tempo:66,notes:[196,246.94,293.66,369.99,293.66,246.94,220,329.63],color:"linear-gradient(140deg,#733d9b,#e16e83)"},
  {title:"First Light",artist:"Original Jarvis ambient",tempo:76,notes:[293.66,349.23,440,523.25,440,392,349.23,329.63],color:"linear-gradient(140deg,#e1a34b,#e16e83)"}
];
let trackQueue=[...vibeTracks], currentTrackIndex=-1, audioContext=null, masterGain=null, synthTimer=null, elapsedTimer=null, nextNoteTime=0, synthStep=0, synthStartedAt=0, uploadedTrackCount=0, recorder=null, recordingStream=null, recordingStartedAt=0;
const audioElement=document.getElementById("audioElement");
const trackListElement=document.getElementById("trackList");
const playbackButton=document.getElementById("togglePlayback");

function renderTrackList(){
  trackListElement.innerHTML=trackQueue.map((track,index)=>`<div class="track-row ${index===currentTrackIndex?"selected":""}" data-track-index="${index}"><div class="track-cover" style="background:${track.color||"linear-gradient(140deg,#566de0,#2cc9b9)"}">${track.kind==="recording"?"●":"♫"}</div><div class="track-info"><b>${escapeHtml(track.title)}</b><small>${escapeHtml(track.artist)}</small></div><span class="track-type">${track.kind==="upload"?"Your file":track.kind==="recording"?"Your recording":`${track.tempo} BPM · Original`}</span><button aria-label="Play ${escapeHtml(track.title)}">▶</button></div>`).join("");
}
function setCurrentTrack(index){
  if(index<0||index>=trackQueue.length)return;
  stopPlayback(false);
  currentTrackIndex=index;
  const track=trackQueue[index];
  document.getElementById("trackTitle").textContent=track.title;
  document.getElementById("trackArtist").textContent=track.artist;
  document.getElementById("albumArt").style.background=track.color||"linear-gradient(140deg,#566de0,#2cc9b9)";
  renderTrackList();
}
function getAudioContext(){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)throw new Error("Audio playback is not supported in this browser.");
  if(!audioContext){audioContext=new Context();masterGain=audioContext.createGain();masterGain.gain.value=Number(document.getElementById("volumeControl").value);masterGain.connect(audioContext.destination);}
  return audioContext;
}
function scheduleSynthNote(frequency,start,duration,volume,type="triangle"){
  const oscillator=audioContext.createOscillator(), envelope=audioContext.createGain();
  oscillator.type=type;oscillator.frequency.setValueAtTime(frequency,start);
  envelope.gain.setValueAtTime(0.0001,start);
  envelope.gain.linearRampToValueAtTime(volume,start+0.035);
  envelope.gain.exponentialRampToValueAtTime(0.0001,start+duration);
  oscillator.connect(envelope);envelope.connect(masterGain);
  oscillator.start(start);oscillator.stop(start+duration+0.02);
  oscillator.onended=()=>{oscillator.disconnect();envelope.disconnect();};
}
function scheduleVibe(track){
  const beat=60/track.tempo;
  while(nextNoteTime<audioContext.currentTime+0.12){
    const note=track.notes[synthStep%track.notes.length];
    scheduleSynthNote(note,nextNoteTime,beat*.85,.09);
    if(synthStep%4===0){
      scheduleSynthNote(note/2,nextNoteTime,beat*3.7,.035,"sine");
    }
    synthStep++;
    nextNoteTime+=beat/2;
  }
}
async function startPlayback(){
  if(synthTimer||!audioElement.paused)stopPlayback(false);
  if(currentTrackIndex<0)setCurrentTrack(0);
  const track=trackQueue[currentTrackIndex];
  try{
    if(track.kind==="upload"||track.kind==="recording"){
      if(audioContext)stopSynth();
      audioElement.src=track.url;audioElement.hidden=true;audioElement.volume=Number(document.getElementById("volumeControl").value);
      await audioElement.play();
      playbackButton.textContent="Ⅱ";playbackButton.setAttribute("aria-label","Pause");
      document.getElementById("playbackTime").textContent="Playing";
    }else{
      audioElement.pause();audioElement.removeAttribute("src");audioElement.load();
      const context=getAudioContext();await context.resume();
      nextNoteTime=context.currentTime+.05;synthStep=0;synthStartedAt=Date.now();
      scheduleVibe(track);synthTimer=setInterval(()=>scheduleVibe(track),25);
      playbackButton.textContent="Ⅱ";playbackButton.setAttribute("aria-label","Pause");
      document.getElementById("playbackTime").textContent="Playing · original loop";
    }
    startElapsedTimer();
    if("mediaSession" in navigator){
      navigator.mediaSession.metadata=new MediaMetadata({title:track.title,artist:track.artist,album:"Jarvis Radio · Ad-free"});
      navigator.mediaSession.playbackState="playing";
    }
  }catch(error){document.getElementById("playbackTime").textContent=error.message||"Unable to play this track";}
}
function stopSynth(){
  if(synthTimer){clearInterval(synthTimer);synthTimer=null;}
}
function stopPlayback(updateLabel=true){
  stopSynth();audioElement.pause();clearInterval(elapsedTimer);elapsedTimer=null;
  playbackButton.textContent="▶";playbackButton.setAttribute("aria-label","Play");
  if("mediaSession" in navigator)navigator.mediaSession.playbackState="paused";
  if(updateLabel)document.getElementById("playbackTime").textContent="Paused";
}
function startElapsedTimer(){
  clearInterval(elapsedTimer);
  elapsedTimer=setInterval(()=>{
    const seconds=currentTrackIndex>=0&&["upload","recording"].includes(trackQueue[currentTrackIndex].kind)?audioElement.currentTime:Math.floor((Date.now()-synthStartedAt)/1000);
    const duration=Number.isFinite(audioElement.duration)&&audioElement.duration>0?` / ${formatDuration(audioElement.duration)}`:"";
    document.getElementById("playbackTime").textContent=`${formatDuration(seconds)}${duration}`;
  },500);
}
function formatDuration(seconds){const safe=Math.max(0,Math.floor(seconds||0));return `${Math.floor(safe/60)}:${String(safe%60).padStart(2,"0")}`;}
function playNextTrack(direction=1){
  if(!trackQueue.length)return;
  setCurrentTrack((currentTrackIndex+direction+trackQueue.length)%trackQueue.length);
  startPlayback();
}
function renderRecordings(items=[]){
  const list=document.getElementById("recordingsList");
  if(!items.length){list.innerHTML="<small>Your recordings will appear here.</small>";return;}
  list.innerHTML=items.map(item=>`<div class="recording-item"><span>${escapeHtml(item.title)}</span><audio controls preload="none" src="${item.url}"></audio><a href="${item.url}" download="${escapeHtml(item.filename)}">Save</a></div>`).join("");
}
const recordings=[];
trackListElement.onclick=e=>{
  const row=e.target.closest(".track-row");if(!row)return;
  const index=Number(row.dataset.trackIndex);
  setCurrentTrack(index);startPlayback();
};
playbackButton.onclick=()=>playbackButton.textContent==="Ⅱ"?stopPlayback():startPlayback();
document.getElementById("previousTrack").onclick=()=>playNextTrack(-1);
document.getElementById("nextTrack").onclick=()=>playNextTrack(1);
document.getElementById("volumeControl").oninput=e=>{
  const volume=Number(e.target.value);
  if(masterGain&&audioContext)masterGain.gain.setTargetAtTime(volume,audioContext.currentTime,.02);
  audioElement.volume=volume;
};
audioElement.onended=()=>playNextTrack(1);
if("mediaSession" in navigator){
  navigator.mediaSession.setActionHandler("play",startPlayback);
  navigator.mediaSession.setActionHandler("pause",()=>stopPlayback());
  navigator.mediaSession.setActionHandler("previoustrack",()=>playNextTrack(-1));
  navigator.mediaSession.setActionHandler("nexttrack",()=>playNextTrack(1));
}
document.getElementById("audioUpload").onchange=e=>{
  const files=[...e.target.files].filter(file=>file.type.startsWith("audio/"));
  for(const file of files){
    trackQueue.push({title:file.name.replace(/\.[^.]+$/,""),artist:"From this device",kind:"upload",url:URL.createObjectURL(file),color:"linear-gradient(140deg,#607d8b,#455a64)"});
  }
  renderTrackList();e.target.value="";
};
document.getElementById("startRecording").onclick=async()=>{
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){alert("Audio recording is not supported here. Try a current browser over HTTPS.");return;}
  try{
    recordingStream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mimeType=["audio/webm;codecs=opus","audio/webm","audio/mp4"].find(type=>MediaRecorder.isTypeSupported(type));
    recorder=new MediaRecorder(recordingStream,mimeType?{mimeType}:undefined);
    const chunks=[];
    recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
    recorder.onstart=()=>{
      recordingStartedAt=Date.now();
      document.getElementById("recordIndicator").classList.add("recording");
      document.getElementById("recordStatus").textContent="Recording · 0:00";
      document.getElementById("startRecording").disabled=true;
      document.getElementById("stopRecording").disabled=false;
    };
    recorder.onstop=()=>{
      recordingStream?.getTracks().forEach(track=>track.stop());recordingStream=null;
      if(chunks.length){
        const blob=new Blob(chunks,{type:recorder.mimeType||"audio/webm"});
        const url=URL.createObjectURL(blob),stamp=new Date().toISOString().replace(/[:.]/g,"-");
        const extension=blob.type.includes("mp4")?"m4a":"webm",title=`Jarvis recording ${new Date().toLocaleString()}`;
        const item={title,url,filename:`jarvis-recording-${stamp}.${extension}`};recordings.unshift(item);
        trackQueue.push({title,artist:"Recorded on this device",kind:"recording",url,color:"linear-gradient(140deg,#e74f61,#e1a34b)"});
        renderRecordings(recordings);renderTrackList();
      }
      document.getElementById("recordIndicator").classList.remove("recording");
      document.getElementById("recordStatus").textContent="Recording saved on this device";
      document.getElementById("startRecording").disabled=false;
      document.getElementById("stopRecording").disabled=true;
      clearInterval(recordingTimer);
    };
    recorder.start(250);
  }catch(error){recordingStream?.getTracks().forEach(track=>track.stop());recordingStream=null;alert(`Could not start recording: ${error.message}`);}
};
let recordingTimer;
document.getElementById("stopRecording").onclick=()=>{
  if(recorder?.state==="recording"){
    recorder.stop();
    document.getElementById("recordStatus").textContent=`Saving · ${formatDuration((Date.now()-recordingStartedAt)/1000)}`;
  }
};
document.getElementById("startRecording").addEventListener("click",()=>{
  clearInterval(recordingTimer);
  recordingTimer=setInterval(()=>{
    if(recorder?.state==="recording")document.getElementById("recordStatus").textContent=`Recording · ${formatDuration((Date.now()-recordingStartedAt)/1000)}`;
  },500);
});
window.addEventListener("beforeunload",()=>{
  stopSynth();recordingStream?.getTracks().forEach(track=>track.stop());
  trackQueue.filter(track=>track.kind==="upload"||track.kind==="recording").forEach(track=>URL.revokeObjectURL(track.url));
});
renderTrackList();

const permissionStatus = JSON.parse(localStorage.getItem("jarvisPermissions") || "{}");
document.querySelectorAll("[data-permission],[data-integration]").forEach(button=>{
  const key=button.dataset.permission||button.dataset.integration;
  if(permissionStatus[key]){button.textContent="Allowed";button.classList.add("granted");}
  button.onclick=async()=>{
    if(button.dataset.permission==="microphone"){
      try{
        const stream=await navigator.mediaDevices.getUserMedia({audio:true});
        stream.getTracks().forEach(track=>track.stop());
        permissionStatus.microphone=true;
      }catch(error){alert("Microphone permission was not granted. Check browser or device settings.");return;}
    }else if(button.dataset.permission==="notifications"){
      if(!("Notification" in window)){alert("Notifications are not supported in this browser.");return;}
      const result=await Notification.requestPermission();
      if(result!=="granted"){alert("Notification permission was not granted.");return;}
      permissionStatus.notifications=true;
    }else{
      const name=button.dataset.integration;
      alert(`${name} connection requires the provider's official OAuth or Business API setup. Jarvis has not stored or collected credentials.`);
      return;
    }
    localStorage.setItem("jarvisPermissions",JSON.stringify(permissionStatus));
    button.textContent="Allowed";button.classList.add("granted");
  };
});
document.getElementById("requestCorePermissions").onclick=async()=>{
  if("Notification" in window && Notification.permission==="default") await Notification.requestPermission();
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    stream.getTracks().forEach(track=>track.stop());
    permissionStatus.microphone=true;
  }catch(error){/* Browser may reject microphone access; no data is stored. */}
  localStorage.setItem("jarvisPermissions",JSON.stringify(permissionStatus));
  if(permissionStatus.microphone)document.querySelector('[data-permission="microphone"]')?.classList.add("granted");
  if(Notification.permission==="granted")document.querySelector('[data-permission="notifications"]')?.classList.add("granted");
};

init();renderFlash();
