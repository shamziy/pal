const pages=["home","ask","rights","jurisdiction","documents","institutions"];
const titles={home:"Overview",ask:"Ask LAW PAL",rights:"Know your rights",jurisdiction:"Court & jurisdiction",documents:"Document review",institutions:"Institutions"};
const sidebar=document.getElementById("sidebar");
function showPage(name){if(!pages.includes(name))name="home";document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));document.getElementById("crumb").textContent=titles[name];sidebar.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
document.addEventListener("click",e=>{const p=e.target.closest("[data-page]");if(p){e.preventDefault();showPage(p.dataset.page)}});
document.getElementById("menuBtn").addEventListener("click",()=>sidebar.classList.toggle("open"));
const toast=document.getElementById("toast");let toastTimer;
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2800)}
document.getElementById("helpBtn").onclick=()=>document.getElementById("modal").classList.add("open");
document.getElementById("footerAbout").onclick=()=>document.getElementById("modal").classList.add("open");
document.getElementById("modalClose").onclick=()=>document.getElementById("modal").classList.remove("open");
document.getElementById("modalOk").onclick=()=>document.getElementById("modal").classList.remove("open");
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")e.currentTarget.classList.remove("open")});
function openQuestion(q){showPage("ask");document.getElementById("chatInput").value=q;document.getElementById("chatInput").focus()}
document.querySelectorAll("[data-question]").forEach(b=>b.addEventListener("click",()=>openQuestion(b.dataset.question)));
document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>openQuestion(b.dataset.prompt)));
const chatMessages=document.getElementById("chatMessages");
function addMessage(text,who){const row=document.createElement("div");row.className="message "+who;const av=document.createElement("div");av.className="message-avatar";av.textContent=who==="assistant"?"L":"G";const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.append(av,bubble);chatMessages.append(row);chatMessages.scrollTop=chatMessages.scrollHeight}
function makeDemoAnswer(q){const s=q.toLowerCase();let topic="general legal information",questions=["Which Nigerian state or territory is involved?","When did this happen?","What documents, messages or agreements do you have?"];let guidance="I can help you organise the issue, but the legal position depends on the facts and the applicable law.";
if(/landlord|rent|tenant|evict|house/.test(s)){topic="housing and tenancy";questions=["Which state is the property in?","Do you rent monthly, yearly or under another arrangement?","Did you receive a written notice, and what does it say?"];guidance="Tenancy rules and notice requirements can differ by state and by the type and terms of the tenancy. A landlord's statement alone may not establish that every required legal step has been followed."}
else if(/salary|employer|work|job|dismiss|employment/.test(s)){topic="employment and labour";questions=["Is your employer a private company or a government body?","Do you have a written employment contract or appointment letter?","How long has the payment or employment issue been ongoing?"];guidance="The applicable employment terms and labour law matter. Certain employment disputes may fall within the National Industrial Court's jurisdiction, but the precise route depends on the claim."}
else if(/refund|faulty|seller|shop|consumer|product/.test(s)){topic="consumer protection";questions=["What product or service did you pay for?","When did you purchase it, and what is wrong with it?","Have you contacted the seller or supplier in writing?"];guidance="Keep your receipt, warranty, order confirmation and messages. Consumer protection rules may provide remedies, but the right outcome depends on the product, representations made and facts."}
else if(/company|business|cac|register|director|share/.test(s)){topic="business and company law";questions=["Is the business already registered with the CAC?","Are you asking about registration, ownership, directors or a dispute?","Is this a company, business name or another structure?"];guidance="Company matters may involve CAMA 2020 and regulations administered by the Corporate Affairs Commission. The relevant provision depends on the type of entity and issue."}
else if(/police|arrest|detain|bail|criminal/.test(s)){topic="criminal law and rights";questions=["Is someone currently in custody or is this a general question?","Where did the incident occur?","Has a formal allegation or charge been communicated?"];guidance="If someone is currently detained or faces a criminal allegation, seek assistance from a qualified Nigerian lawyer promptly. If there is immediate danger, contact appropriate emergency services."}
return `I understand you're asking about ${topic}.\n\nA useful starting point: ${guidance}\n\nTo narrow this down, I would need to know:\n• ${questions.join("\n• ")}\n\nPossible next step: preserve relevant documents and communications, and avoid missing any formal deadline. Once the facts are clearer, the relevant Nigerian legislation, decisions and forum should be checked.\n\nDEMO NOTICE: This response is generated by sample rules in the prototype. It has not been checked against a live legal database and is not legal advice.`}
document.getElementById("chatForm").addEventListener("submit",e=>{e.preventDefault();const input=document.getElementById("chatInput");const q=input.value.trim();if(!q)return;addMessage(q,"user");input.value="";setTimeout(()=>addMessage(makeDemoAnswer(q),"assistant"),350)});
document.getElementById("clearChat").onclick=()=>{chatMessages.innerHTML='<div class="message assistant"><div class="message-avatar">L</div><div class="bubble"><strong>New conversation.</strong><p>What would you like to understand today?</p><small>Demonstration assistant · Not a verified legal opinion</small></div></div>';};
function filterCards(inputId,cardSelector){const val=document.getElementById(inputId).value.toLowerCase().trim();document.querySelectorAll(cardSelector).forEach(c=>{const hay=(c.innerText+" "+(c.dataset.tags||"")).toLowerCase();c.style.display=hay.includes(val)?"":"none"})}
document.getElementById("topicSearch").addEventListener("input",()=>filterCards("topicSearch",".right-card"));
document.getElementById("institutionSearch").addEventListener("input",()=>filterCards("institutionSearch",".institution-card"));
const forumMap={
employment:{title:"Employment-related forum to investigate",body:"The National Industrial Court of Nigeria has constitutionally defined jurisdiction over specified labour, employment, trade union and related matters. Confirm the precise nature of the claim, the parties and any applicable procedural requirements before deciding where to file.",refs:"Constitution of the Federal Republic of Nigeria, section 254C (among other applicable provisions)."},
company:{title:"Corporate / company-law forum to investigate",body:"The Federal High Court has jurisdiction over specified matters arising under the Companies and Allied Matters Act and other matters assigned by law. The exact claim and relief sought must be checked against the current constitutional and statutory provisions.",refs:"Constitution, section 251(1)(e), and applicable CAMA provisions; verify the current text and case law."},
land:{title:"State-level property forum may be relevant",body:"Many land and tenancy disputes require close attention to the state where the property is located, the nature of the interest, the parties and the relief sought. The applicable State High Court or another legally competent forum may be relevant.",refs:"Constitution, section 272, applicable state land / tenancy legislation and other relevant provisions."},
consumer:{title:"Regulatory complaint route may be available",body:"A consumer complaint may be suitable for an approach to the Federal Competition and Consumer Protection Commission, depending on the subject and statutory remit. A court claim may also be possible in appropriate circumstances.",refs:"Federal Competition and Consumer Protection Act 2018 and applicable regulations."},
criminal:{title:"Urgent legal assistance is recommended",body:"Criminal matters involve the applicable criminal law, investigating authority, prosecuting authority and court with jurisdiction over the alleged offence. Do not rely on this demo to select a court or respond to an arrest or charge.",refs:"Constitutional fair-hearing and rights provisions, applicable criminal legislation and court jurisdiction rules."},
constitutional:{title:"Constitutional rights forum requires careful assessment",body:"The appropriate court and procedure depend on the right asserted, the respondent, the facts and applicable procedural rules. Fundamental-rights enforcement has specific rules and should be assessed by a qualified lawyer.",refs:"Constitution, Chapter IV, and Fundamental Rights (Enforcement Procedure) Rules 2009, as applicable."},
tax:{title:"Tax dispute forum requires issue-specific review",body:"Tax disputes may involve administrative objection or appeal procedures and specialist tax dispute bodies before or alongside court processes. The applicable tax law, tax authority and nature of the assessment must be identified.",refs:"Applicable federal or state tax legislation and current tax dispute-resolution provisions."}
};
document.getElementById("findForum").onclick=()=>{const type=document.getElementById("matterType").value,state=document.getElementById("matterState").value,party=document.getElementById("partyType").value;if(!type||!state||!party){notify("Please complete the three required fields.");return}const r=forumMap[type];const box=document.getElementById("finderResult");box.innerHTML=`<div class="result-content"><span class="section-kicker">ILLUSTRATIVE ROUTING RESULT</span><h3>${r.title}</h3><p>${r.body}</p><p><strong>Location provided:</strong> ${state}<br><strong>Parties:</strong> ${party}</p><p><strong>Legal authorities to verify</strong><br>${r.refs}</p><div class="result-warning">This is not a legal determination. It does not confirm that a particular court has jurisdiction. A lawyer must assess the full facts, current law, applicable rules and relief sought before filing.</div><button class="outline-btn" id="askAboutForum">Ask LAW PAL about this result</button></div>`;document.getElementById("askAboutForum").onclick=()=>openQuestion(`I have a ${type} matter in ${state}. The parties are: ${party}. Help me understand what legal forum and rules need to be checked.`)};
document.getElementById("docFile").addEventListener("change",e=>{const f=e.target.files[0];document.getElementById("fileSelected").textContent=f?`${f.name} · ${(f.size/1024).toFixed(1)} KB selected`:"No document selected";if(f)notify("File selected locally. No upload or analysis has occurred.")});
document.getElementById("demoReview").onclick=()=>{notify("Showing sample review output — no real document was analysed.");const el=document.querySelector(".sample-review");el.innerHTML='<div class="sample-icon">✧</div><strong>Sample: Tenancy agreement overview</strong><p>Document type: Residential tenancy agreement (illustrative). Clauses to review: rent amount and due date; duration and renewal; notice and termination; repair obligations; deposit deductions; dispute resolution. This is sample content, not analysis of your uploaded file.</p>'};

// Connected workspace interactions
const canvasPrompt=document.getElementById("canvasPrompt");
if(canvasPrompt){
  canvasPrompt.addEventListener("submit",e=>{
    e.preventDefault();
    const q=document.getElementById("canvasQuestion").value.trim();
    if(!q){notify("Describe your situation first, in your own words.");return;}
    showPage("ask");
    const chatInput=document.getElementById("chatInput");
    chatInput.value=q;
    document.getElementById("chatForm").requestSubmit();
    document.getElementById("canvasQuestion").value="";
  });
  document.getElementById("newProject").addEventListener("click",()=>{
    document.getElementById("canvasQuestion").value="";
    notify("New legal workspace is ready.");
  });
  document.getElementById("saveProject").addEventListener("click",()=>{
    const value=document.getElementById("canvasQuestion").value.trim();
    try{localStorage.setItem("lawpal_workspace_draft",value);notify("Workspace draft saved in this browser.");}
    catch(err){notify("Your browser could not save this draft.");}
  });
  let zoom=100;
  const updateZoom=()=>{
    document.getElementById("zoomValue").textContent=zoom+"%";
    document.querySelectorAll(".agent-node").forEach(node=>{node.style.scale=String(zoom/100)});
    document.querySelector(".connections").style.opacity=String(Math.min(1,.45+(zoom-70)/100));
  };
  document.getElementById("zoomIn").addEventListener("click",()=>{zoom=Math.min(120,zoom+10);updateZoom()});
  document.getElementById("zoomOut").addEventListener("click",()=>{zoom=Math.max(80,zoom-10);updateZoom()});
  document.getElementById("resetCanvas").addEventListener("click",()=>{zoom=100;updateZoom();notify("Workspace view reset.")});
  try{const draft=localStorage.getItem("lawpal_workspace_draft");if(draft)document.getElementById("canvasQuestion").value=draft;}catch(err){}
}
