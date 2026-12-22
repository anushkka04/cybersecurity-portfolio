const projects = [
  {
    id:"pentest", number:"01", category:"PENETRATION TESTING", icon:"⌁",
    title:"Penetration Testing Case Study",
    summary:"A structured security assessment exploring how weaknesses in networked systems can be identified, validated and communicated.",
    status:"Academic case study — add final scope and evidence before publishing",
    what:"A penetration-testing case study using a black-box starting point, where the initial information was limited to target IP addresses. The work follows a structured testing methodology and documents findings across the assessment lifecycle.",
    why:"To understand how an attacker’s view of a system can reveal weaknesses that matter to defenders, and how technical findings can be translated into clear remediation priorities.",
    objective:"Identify and assess security weaknesses, validate relevant findings within the authorised lab environment, evaluate their impact and produce actionable recommendations.",
    tools:["PTES methodology","Network scanning tools","Enumeration tools","Vulnerability assessment"],
    actions:["Worked through the assessment phases: pre-engagement, reconnaissance, scanning and enumeration, vulnerability analysis, exploitation, post-exploitation and reporting.","Investigated exposed services and potential weaknesses on lab systems.","Documented technical observations and considered their security implications.","Considered severity, business impact and mitigation recommendations."],
    skills:["Reconnaissance and enumeration","Vulnerability analysis","Penetration-testing methodology","Risk prioritisation","Technical reporting"],
    outcome:"A structured case-study report and a clearer understanding of how findings should be validated, prioritised and communicated. Add confirmed host findings and final outcomes here.",
    relevance:"The workflow reflects common security assessment activities: establishing scope, identifying attack surfaces, validating weaknesses responsibly and helping system owners understand remediation priorities.",
    evidence:{github:null,screenshots:null,writeup:null,demo:null,docs:null}
  },
  {
    id:"shap", number:"02", category:"RESEARCH / EXPLAINABLE AI", icon:"⌬",
    title:"Explainable ML for Network Intrusion Detection Using SHAP",
    summary:"Research proposal exploring how explainability can make machine-learning-based network intrusion detection easier to interpret.",
    status:"Research proposal — distinguish proposed work from completed experiments",
    what:"A research proposal focused on applying SHAP (SHapley Additive exPlanations) to machine-learning-based network intrusion detection, with the aim of explaining which input features influence model predictions.",
    why:"Detection models can flag suspicious traffic without making their reasoning clear. Understanding why a model raises an alert can help analysts assess its usefulness and investigate potential false positives.",
    objective:"Explore how SHAP explanations could improve the interpretability and transparency of network intrusion detection predictions.",
    tools:["Python (planned / confirm actual use)","Machine learning (research focus)","SHAP","Network intrusion detection concepts"],
    actions:["Defined a research problem around explainability in network intrusion detection.","Explored the role of feature attribution in interpreting model decisions.","Considered how explanations could support security analysts when reviewing alerts.","Developed the research direction and proposal structure."],
    skills:["Research design","Explainable AI concepts","Machine-learning security","Critical analysis","Technical communication"],
    outcome:"A research proposal titled “Explainable Machine Learning for Network Intrusion Detection Using SHAP”. Do not claim model training, experimental results or performance improvements unless you have completed and documented them.",
    relevance:"Explainability may help security teams understand model alerts, investigate suspicious traffic and build confidence in automated detection workflows.",
    evidence:{github:null,screenshots:null,writeup:null,demo:null,docs:null}
  },
  {
    id:"nids", number:"03", category:"ADVERSARIAL ML / NIDS", icon:"⌗",
    title:"Evasion Attacks Against AI-Based NIDS",
    summary:"A paper-focused investigation into how adversarial changes can cause AI-based network intrusion detection systems to overlook malicious traffic.",
    status:"Academic analysis / presentation — not an implemented attack",
    what:"A short analytical study of evasion attacks against AI-based network intrusion detection systems, based on academic material and a penetration-tester perspective.",
    why:"AI-assisted detection is increasingly relevant, but machine-learning models can have weaknesses. Understanding evasion helps explain why detection systems need layered defences and careful evaluation.",
    objective:"Explain the target, attacker goal, assumptions and constraints, core evasion mechanism, and why the approach may affect model predictions.",
    tools:["Academic paper analysis","AI-based NIDS concepts","Adversarial machine learning","Presentation and threat analysis"],
    actions:["Identified what component of an AI-based NIDS is being targeted.","Reviewed the meaning of evasion in the selected research.","Analysed attacker goals and knowledge assumptions such as black-box, grey-box and white-box access.","Summarised the paper’s mechanism and considered why it may work."],
    skills:["Threat modelling","Adversarial ML concepts","Critical paper analysis","Security presentation","Attacker-perspective reasoning"],
    outcome:"A concise academic presentation explaining the research and its security implications. This entry describes analysis, not reproduction or implementation.",
    relevance:"The topic highlights the need to test machine-learning detection systems against adaptive threats and combine model-based detection with defence-in-depth.",
    evidence:{github:null,screenshots:null,writeup:null,demo:null,docs:null}
  },
  {
    id:"wireless", number:"04", category:"NETWORK SECURITY", icon:"⌁",
    title:"Wireless Network Security Assessment",
    summary:"A learning exercise examining how weak wireless security configurations can expose networks to unauthorised access.",
    status:"Coursework / practical learning — add lab details and evidence",
    what:"A wireless-security learning task considering risks associated with weak encryption, insecure protocol choices and weak passwords.",
    why:"Wireless networks are convenient, but poor configuration can make access easier for unauthorised users and expose connected devices and data.",
    objective:"Understand common wireless security weaknesses and explain practical steps that reduce the risk of unauthorised access.",
    tools:["Wireless networking concepts","Security protocol analysis","Risk assessment"],
    actions:["Reviewed the security implications of weak wireless encryption and poor protocol selection.","Considered how weak passwords increase exposure.","Connected observed weaknesses to realistic security risks.","Outlined mitigation such as modern encryption, strong unique credentials and secure configuration."],
    skills:["Wireless security fundamentals","Risk identification","Security awareness","Mitigation writing"],
    outcome:"A coursework explanation of wireless security weaknesses and corresponding mitigations. Add the exact lab setup and any practical testing only if performed.",
    relevance:"Secure wireless configuration is a basic but important control for protecting home, campus and enterprise networks.",
    evidence:{github:null,screenshots:null,writeup:null,demo:null,docs:null}
  },
  {
    id:"iot", number:"05", category:"IOT SECURITY", icon:"⌘",
    title:"IoT Vulnerability Analysis",
    summary:"An investigation of security risks affecting connected devices across areas such as healthcare, energy and industrial environments.",
    status:"Academic analysis — add selected devices / case studies",
    what:"A coursework-based analysis of IoT security vulnerabilities across different application areas, considering how connected devices can introduce risk into larger environments.",
    why:"IoT devices often interact with sensitive data and operational systems. Weak authentication, insecure communication and poor update practices can create routes for compromise.",
    objective:"Identify relevant IoT security weaknesses, explain their potential impact and recommend proportionate security controls.",
    tools:["IoT security concepts","Threat and risk analysis","Research sources","Security controls"],
    actions:["Explored IoT security concerns in selected verticals such as healthcare, energy systems and industry.","Considered how weaknesses can affect confidentiality, integrity, availability and safety.","Connected technical weaknesses to operational consequences.","Developed mitigation recommendations."],
    skills:["IoT threat awareness","Risk analysis","Research and referencing","Security recommendations"],
    outcome:"A structured academic analysis of IoT vulnerabilities and mitigations. Add specific examples and evidence references from the submitted work.",
    relevance:"IoT security matters where connected devices support clinical, industrial, energy and other essential services.",
    evidence:{github:null,screenshots:null,writeup:null,demo:null,docs:null}
  },
  {
    id:"systems", number:"06", category:"NETWORK & SYSTEMS", icon:"▤",
    title:"Network & System Security Labs",
    summary:"A collection of guided practical exercises covering networking, Windows system resources and foundational security operations.",
    status:"Practical coursework collection — add individual lab records",
    what:"A collection of hands-on learning activities associated with networking and system administration, including exercises on monitoring and managing Windows system resources.",
    why:"Security work depends on understanding how operating systems, networks and services behave during normal operation.",
    objective:"Build practical familiarity with system tools, network concepts and the interpretation of technical outputs.",
    tools:["Windows system utilities","Networking tools (confirm exact tools)","Lab worksheets","Technical documentation"],
    actions:["Completed guided exercises using the relevant lab instructions.","Reviewed system-resource information and monitoring outputs.","Practised interpreting technical observations and explaining what screenshots demonstrate.","Built familiarity with documenting practical steps and results."],
    skills:["System administration fundamentals","Network concepts","Technical troubleshooting","Evidence documentation"],
    outcome:"A set of practical lab exercises and supporting notes. Add the exact number of completed labs, tool names and screenshots when verified.",
    relevance:"Operating-system and networking fundamentals support troubleshooting, security monitoring, incident investigation and vulnerability assessment.",
    evidence:{github:null,screenshots:null,writeup:null,demo:null,docs:null}
  }
];

const grid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
let lastFocused = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function renderProjects() {
  grid.innerHTML = projects.map(project => `
    <button class="project-card reveal" type="button" data-project="${escapeHTML(project.id)}" aria-label="View details for ${escapeHTML(project.title)}">
      <div class="project-meta"><span class="project-number">${project.number} / 06</span><span>${escapeHTML(project.category)}</span></div>
      <div class="project-icon" aria-hidden="true">${project.icon}</div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.summary)}</p>
      <div class="project-card-bottom"><div class="project-tags">${project.tools.slice(0,2).map(tool=>`<span>${escapeHTML(tool)}</span>`).join("")}</div><span class="open-project">EXPLORE ↗</span></div>
    </button>`).join("");
  document.getElementById("projectCount").textContent = `${String(projects.length).padStart(2,"0")} PROJECT ENTRIES`;
  grid.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => openProject(button.dataset.project, button)));
  observeReveals();
}
function evidenceItem(label, url) {
  return url
    ? `<a href="${escapeHTML(url)}" target="_blank" rel="noreferrer">${label} ↗</a>`
    : `<span class="missing">${label} — ADD LINK</span>`;
}
function openProject(id, trigger) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  lastFocused = trigger;
  modalContent.innerHTML = `
    <div class="modal-kicker">${project.number} / ${escapeHTML(project.category)}</div>
    <h2 id="modalTitle">${escapeHTML(project.title)}</h2>
    <p class="modal-summary">${escapeHTML(project.summary)}</p>
    <span class="status-note">${escapeHTML(project.status)}</span>
    <div class="detail-grid">
      ${detail("WHAT WAS THE PROJECT?", project.what)}
      ${detail("WHY DID I DO IT?", project.why)}
      ${detail("OBJECTIVE", project.objective)}
      ${detail("TOOLS & TECHNOLOGIES", project.tools, true)}
      ${detail("WHAT I DID", project.actions, true)}
      ${detail("SKILLS DEVELOPED", project.skills, true)}
      ${detail("OUTCOME", project.outcome)}
      ${detail("REAL-WORLD RELEVANCE", project.relevance)}
    </div>
    <div class="evidence-area"><h3>EVIDENCE & PROJECT MATERIALS</h3>
      <div class="evidence-links">
        ${evidenceItem("GitHub repository",project.evidence.github)}
        ${evidenceItem("Screenshots",project.evidence.screenshots)}
        ${evidenceItem("Write-up",project.evidence.writeup)}
        ${evidenceItem("Demo",project.evidence.demo)}
        ${evidenceItem("Technical docs",project.evidence.docs)}
      </div>
    </div>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  modalClose.focus();
}
function detail(title, content, list=false) {
  const body = list
    ? `<ul>${content.map(item=>`<li>${escapeHTML(item)}</li>`).join("")}</ul>`
    : `<p>${escapeHTML(content)}</p>`;
  return `<section class="detail-block"><h3>${title}</h3>${body}</section>`;
}
function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
  if(lastFocused) lastFocused.focus();
}
modalClose.addEventListener("click",closeProject);
modal.addEventListener("click",event=>{if(event.target.matches("[data-close-modal]"))closeProject();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&modal.classList.contains("open"))closeProject();});

const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{
  const isOpen=navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(isOpen));
  menuToggle.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");
});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));

function observeReveals() {
  const elements=document.querySelectorAll(".reveal:not(.visible)");
  if(!("IntersectionObserver" in window)){elements.forEach(el=>el.classList.add("visible"));return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
  },{threshold:.08});
  elements.forEach(el=>observer.observe(el));
}
document.getElementById("year").textContent=new Date().getFullYear();
renderProjects();
observeReveals();
