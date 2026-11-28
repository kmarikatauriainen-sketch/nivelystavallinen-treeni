const DAYS = [
  {id:"ma",name:"Maanantai",short:"Ma",type:"sali",badge:"Sali A",title:"Sali A · koko keho",meta:"45–60 min · 2–3 × 10–15 · tauko 60–90 s",intro:"Lämmittely 6–8 min: kuntopyörä tai tasakävely + lonkan avaukset.",warn:"Ei syväkyykkyä, hyppyjä eikä raskasta askelkyykkyä.",items:[
    {name:"Jalkaprässi",sets:3,reps:"10–15",place:"Jalkaprässilaite",note:"Jalat hartioiden levyisesti. Liikerata polven ja lonkan mukaan.",weight:true},
    {name:"Lonkan loitonnus",sets:3,reps:"12–15",place:"Loitonnuslaite",note:"Tukee lonkkaa sivusuunnassa.",weight:true},
    {name:"Lonkan lähennys tai glute-bridge",sets:3,reps:"12–15",place:"Laite tai matto",note:"Bridge selinmakuulla, jos lattia sopii.",weight:true},
    {name:"Rintaprässi",sets:3,reps:"10–15",place:"Rintaprässi",weight:true},
    {name:"Ylätalja eteen",sets:3,reps:"10–15",place:"Ylätalja",note:"Hartiat alas.",weight:true},
    {name:"Keskivartalo",sets:3,reps:"8–15",place:"Matto tai laite",note:"Dead bug → lintukoira → kevyt rutistus.",weight:false},
    {name:"Puristus + farmari",sets:3,reps:"15–20",place:"Pallo + käsipainot",weight:true}
  ]},
  {id:"ti",name:"Tiistai",short:"Ti",type:"walk",badge:"Kävely",title:"Reipas kävely",meta:"40–55 min",intro:"Tavoite on kesto.",items:[
    {name:"Kävely tasaisella",sets:1,reps:"40–55 min",place:"Ulkona tai matolla",weight:false}
  ]},
  {id:"ke",name:"Keskiviikko",short:"Ke",type:"walk",badge:"Kävely / lepo",title:"Kävely tai lepo",meta:"30–40 min",intro:"Polvi päättää.",items:[
    {name:"Kehittävä kävely",sets:1,reps:"30–40 min",place:"Tasainen",weight:false}
  ]},
  {id:"to",name:"Torstai",short:"To",type:"flex",badge:"Laitepilates",title:"Laitepilates",meta:"Nykyinen tunti",intro:"Kerro ohjaajalle rajoitteista.",items:[
    {name:"Laitepilates",sets:1,reps:"koko tunti",place:"Pilateslaitteet",weight:false}
  ]},
  {id:"pe",name:"Perjantai",short:"Pe",type:"walk",badge:"Kävely",title:"Kävely tai lepo",meta:"30–50 min",intro:"Ennen lauantain salia.",items:[
    {name:"Kävely",sets:1,reps:"30–50 min",place:"Ulkona",weight:false}
  ]},
  {id:"la",name:"Lauantai",short:"La",type:"sali",badge:"Sali B",title:"Sali B · pidempi + huolto",meta:"75–90 min",intro:"Sali ensin, sitten kehonhuolto.",warn:"Ei vapaapainokyykkyä eikä maastavetoa lattialta.",items:[
    {name:"Jalkojen ojennus",sets:3,reps:"12–15",place:"Ojennuslaite",weight:true},
    {name:"Istuva koukistus",sets:3,reps:"12–15",place:"Takareisilaite",weight:true},
    {name:"Pohkeet",sets:3,reps:"12–15",place:"Prässi",weight:true},
    {name:"Alatalja / soutu",sets:3,reps:"10–15",place:"Alatalja",weight:true},
    {name:"Olkapääprässi istuen",sets:3,reps:"10–12",place:"Olkapäälaite",weight:true},
    {name:"Ojentaja ja hauis",sets:3,reps:"10–15",place:"Laite tai käsipainot",weight:true},
    {name:"Keskivartalo",sets:3,reps:"8–15",place:"Matto",weight:false},
    {name:"Puristus",sets:3,reps:"15–20",place:"Pallo",weight:false},
    {name:"Foam roller",sets:1,reps:"8–12 min",place:"Selkä, pakarat, reidet",weight:false},
    {name:"Venytykset",sets:1,reps:"20–25 min",place:"Koko keho",weight:false}
  ]},
  {id:"su",name:"Sunnuntai",short:"Su",type:"flex",badge:"Yin",title:"Yin-jooga",meta:"Palautuminen",intro:"Älä pakota ääriasentoihin.",items:[
    {name:"Yin-tunti",sets:1,reps:"koko tunti",place:"Joogasali",weight:false}
  ]}
];

const STORAGE = "treeni-v2";
let store = JSON.parse(localStorage.getItem(STORAGE) || '{"weights":{},"done":{},"perus":[],"viikko":[],"kk":[]}');
const todayId = ["su","ma","ti","ke","to","pe","la"][new Date().getDay()];

function save() { localStorage.setItem(STORAGE, JSON.stringify(store)); }
function weekKey() {
  const d = new Date();
  const onejan = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
  return d.getFullYear() + "-w" + week;
}
function wKey(dayId, idx, set) { return weekKey() + ":" + dayId + ":" + idx + ":" + set; }
function dKey(dayId, idx) { return weekKey() + ":" + dayId + ":" + idx; }

function renderNav() {
  document.getElementById("nav").innerHTML = DAYS.map(d =>
    `<button data-id="${d.id}" class="${d.id===todayId?"active":""}">${d.short}</button>`
  ).join("") + `<button data-id="perus">Perus</button><button data-id="viikko">Vk</button><button data-id="kk">Kk</button>`;
  document.querySelectorAll("#nav button").forEach(b => b.onclick = () => show(b.dataset.id));
}

function show(id) {
  document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("active", b.dataset.id === id));
  if (id === "perus" || id === "viikko" || id === "kk") return showLog(id);
  const day = DAYS.find(d => d.id === id);
  if (!day) return;
  let html = `<div class="card"><span class="badge">${day.badge}</span><h2>${day.title}</h2><div class="meta">${day.meta}</div><p>${day.intro}</p>${day.warn ? `<p class="warn">${day.warn}</p>` : ""}</div>`;
  day.items.forEach((ex, i) => {
    html += `<div class="card"><h3>${i+1}. ${ex.name}</h3><div class="meta">${ex.place} · ${ex.sets} × ${ex.reps}</div>${ex.note ? `<div class="note">${ex.note}</div>` : ""}`;
    if (ex.weight) {
      html += `<div class="sets">`;
      for (let s = 0; s < ex.sets; s++) {
        const k = wKey(day.id, i, s);
        html += `<div class="set-box"><label>Sarja ${s+1} kg</label><input type="number" step="0.5" value="${store.weights[k]||""}" data-k="${k}"></div>`;
      }
      html += `</div>`;
    }
    const dk = dKey(day.id, i);
    html += `<label class="check"><input type="checkbox" data-k="${dk}" ${store.done[dk]?"checked":""}> Tehty</label></div>`;
  });
  document.getElementById("app").innerHTML = html;
  document.querySelectorAll("input[type=number]").forEach(inp => {
    inp.oninput = e => { store.weights[e.target.dataset.k] = e.target.value; };
  });
  document.querySelectorAll("input[type=checkbox]").forEach(cb => {
    cb.onchange = e => { store.done[e.target.dataset.k] = e.target.checked; save(); };
  });
}

function showLog(type) {
  const fields = type === "perus"
    ? [["paino","Paino kg"],["vyotaro","Vyötärö cm"],["lantio","Lantio cm"],["kalorit","Kalorit"],["proteiini","Proteiini g"]]
    : type === "viikko"
    ? [["nro","Viikko"],["paino","Paino kg"],["vyotaro","Vyötärö"],["kalorit","Kalorit"]]
    : [["nro","Kuukausi"],["paino","Paino kg"],["vyotaro","Vyötärö"],["lantio","Lantio"],["kalorit","Kalorit"]];
  let html = `<div class="card"><h2>${type === "perus" ? "Perustiedot" : type === "viikko" ? "Viikkokehitys" : "Kuukausikehitys"}</h2><div class="sets">`;
  fields.forEach(([k, label]) => {
    html += `<div class="set-box"><label>${label}</label><input type="number" step="0.1" id="f_${k}"></div>`;
  });
  html += `</div><button id="addLog" style="margin-top:10px;background:#2f6f5e;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;">Lisää</button><div id="logList" style="margin-top:12px;"></div></div>`;
  document.getElementById("app").innerHTML = html;
  document.getElementById("addLog").onclick = () => {
    const entry = { date: new Date().toLocaleDateString("fi-FI") };
    fields.forEach(([k]) => entry[k] = document.getElementById("f_" + k).value);
    store[type].push(entry);
    save();
    showLog(type);
  };
  const list = store[type].slice().reverse();
  document.getElementById("logList").innerHTML = list.map(e =>
    `<div class="log">${Object.entries(e).map(([k,v]) => v ? `${k}: ${v}` : "").filter(Boolean).join(" · ")}</div>`
  ).join("") || "<div class='log'>Ei merkintöjä</div>";
}

document.getElementById("saveBtn").onclick = () => { save(); document.getElementById("status").textContent = "Tallennettu " + new Date().toLocaleTimeString("fi-FI"); };
renderNav();
show(todayId);
