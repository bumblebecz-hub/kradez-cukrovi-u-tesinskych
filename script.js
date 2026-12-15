const people = {
  blanka: {name:"Blanka Těšínská",role:"Vyšetřuje případ",initials:"BT",hair:"#171817",skin:"#e6b18f",clothes:"#9b4d43"},
  eliska: {name:"Eliška Hybnerová",role:"Dcera Blanky",initials:"EH",hair:"#65452f",skin:"#ecc09e",clothes:"#71897b"},
  dominik: {name:"Dominik Hybner",role:"Manžel Elišky",initials:"DH",hair:"#777b74",skin:"#ddb08f",clothes:"#526c78"},
  elisabeth: {name:"Elisabeth Hybnerová",role:"Vnučka Blanky · 3 roky",initials:"EH",hair:"#c8ad78",skin:"#efc5a2",clothes:"#c79052"},
  stepan: {name:"Štěpán Těšínský",role:"Syn Blanky",initials:"ŠT",hair:"#443229",skin:"#e3b695",clothes:"#71617e"},
  valca: {name:"Valča Zimová",role:"Přítelkyně Štěpána",initials:"VZ",hair:"#dcc16a",skin:"#edc59e",clothes:"#9a7181"},
  jiri: {name:"Jiří Těšínský",role:"Manžel Blanky",initials:"JT",hair:"#382e27",skin:"#dfb191",clothes:"#50645b"}
};

const rooms = {
  kitchen:{number:"01",title:"Kuchyň",kicker:"Přízemí · 16:20",time:"16:20",description:"Blanka našla všechny plechy prázdné. Cukroví zmizelo přibližně mezi 16:15 a 16:20.",cast:[["blanka","12%",145,1]]},
  living:{number:"02",title:"Obývák",kicker:"Přízemí · 16:24",time:"16:24",description:"Valča seděla u pohledu na schody a Jiří sledoval hokej. Oba si pamatují ten stejný okamžik jinak.",cast:[["valca","22%",138,.88],["jiri","72%",145,.92]]},
  bedroom:{number:"03",title:"Ložnice",kicker:"Patro · 16:28",time:"16:28",description:"Eliška tu skládala prádlo a potkala Štěpána poblíž kuchyně.",cast:[["eliska","70%",150,1]]},
  smoking:{number:"04",title:"Kuřárna",kicker:"Sklep · 16:31",time:"16:31",description:"Dominik kouří jen ve sklepní kuřárně. Odtud slyšel kroky a kovové cinknutí.",cast:[["dominik","22%",150,1]]},
  office:{number:"05",title:"Pracovna / herna",kicker:"Patro · 16:35",time:"16:35",description:"Štěpán tu hrál Xbox. Jeho pauza se u různých svědků liší o několik minut.",cast:[["stepan","72%",150,1]]},
  playroom:{number:"06",title:"Dětský pokoj",kicker:"Patro · 16:38",time:"16:38",description:"Elisabeth často směňuje skutečnost a hru. Tady ale vysloví jeden důležitý detail.",cast:[["elisabeth","72%",118,.74]]}
};

const interviews = {
  eliska:{
    opening:"Plechy jsem vyndala z trouby a nechala v kuchyni. Asi půl hodiny jsem pak byla v ložnici s Elisabeth. Je pravda, že jsem i šla přes kuchyň.",
    topics:[
      {label:"Co jsi viděla?",question:"Kdy jsi naposledy viděla cukroví celé?",answer:"Asi před půl čtvrtou. Potom jsem vzala Elisabeth nahoru a šla uklízet ložnici. Předtím jsem nikomu cukroví neukládala."},
      {label:"Kdo šel kolem?",question:"Potkala jsi někoho cestou z kuchyně?",answer:"Potkala jsem Dominika u schodů. Šel do kuřárny a měl červený ubrousek. Štěpán byl podobně s telefonem v pracovně."},
      {label:"Koho podezíráš?",question:"Kterému z nás se tvá vzpomínka nejvíc zamlouvá?",answer:"Valče. Několikrát se ptala, jestli jsou v kuchyni plechy uprostřed a jestli se o ně můžeme smát. Pak jsem ji viděla u linky, jenže už měla odejít do obýváku."}
    ]
  },
  dominik:{
    opening:"Ve sklepní kuřárně jsem byl přibližně od půl čtvrté do půl páté. Kouřil jsem jen tam, jak se patří.",
    topics:[
      {label:"Co jsi slyšel?",question:"Co jsi slyšel kolem zmizení cukroví?",answer:"Několikrát se ozvalo cinknutí plechů a potom kroky po schodech. Nejprve jsem myslel, že je to Štěpán, jak jde do pracovny."},
      {label:"Koho jsi viděl?",question:"Viděl jsi někoho při cestě ze sklepa?",answer:"Jo, na chvíli jsem potkal Jiřího u schodů. Měl ovladač a mluvil o hokeji. Valču jsem pak slyšel z kuchyně volat, že hledá ubrousek."},
      {label:"Koho podezíráš?",question:"Na koho ukazuje tvá vzpomínka?",answer:"Na Štěpána. Hned potom jsem slyšel pauzu ve hře. Řekl mi, že hrál, ale zvuky se z pracovny vůbec neozývaly."}
    ]
  },
  elisabeth:{
    opening:"Já jsem Anýsek! Hrála jsem si s robotem a panenkou. Cukroví jsem nechtěla.",
    topics:[
      {label:"Co jsi viděla?",question:"Viděla jsi někoho u kuchyně?",answer:"Viděla jsem červený ubrousek a něčí blond vlasy. Valča ten ubrousek držela a říkala, že panenky potřebují cukroví."},
      {label:"Co jsi slyšela?",question:"Co dělala Valča, když si s tebou hrála?",answer:"Říkala: „Nic nesmíš nikomu říkat.“ Potom šla do obýváku. Já jsem šla za robotem, ale ona mě honila a říkala o Anýskovi."},
      {label:"Koho podezíráš?",question:"Kdo podle tebe z toho měl největší chuť?",answer:"Myslela jsem, že Jiří. Koukal na hokej. Ale panenka říkala, že to udělala Valča. Já už ale moc nerozumím, co je pravda."}
    ]
  },
  stepan:{
    opening:"Hleděl jsem na Xbox a někde v půlce jsem měl pauzu. Když se mi to dalo, šel jsem k nabíječce. To je vše.",
    topics:[
      {label:"Pauza ve hře",question:"Co jsi dělal během pauzy?",answer:"Šel jsem pro nabíječku. V kuchyni jsem nic nebral. Cukroví jsem viděl, ale pořád bylo na plechu."},
      {label:"Kdo byl v kuchyni?",question:"Viděl jsi někoho jiného?",answer:"Valča seděla u stolu a telefonovala. Pak vstala a šla k plechům. Taky se ptala, jestli mám hlad."},
      {label:"Koho podezíráš?",question:"Kdo ti připadá nejpodezřelejší?",answer:"Eliška. Pořád něco vaří nebo uklízí, takže měla příležitost. Jenže jsem ji viděl, že šla od kuchyně nahoru."}
    ]
  },
  valca:{
    opening:"Seděla jsem v obýváku a dívala se na rodinu. Telefon jsem měla, ale pokud někdo tvrdí, že jsem byla v kuchyni, tak to není pravda.",
    topics:[
      {label:"Tvůj pohled z gauče",question:"Co jsi viděla z obýváku?",answer:"Viděla jsem, jak Eliška šla z kuchyně nahoru. Jiří seděl u televize. Štěpán měl nabíječku a Dominik šel po schodech nahoru."},
      {label:"Co jsi fotila?",question:"Měla jsi na telefonu fotku cukroví?",answer:"Ano, už předtím. Fotila jsem ho asi ve 16:10 pro Elišku. Potom jsem už telefon položila vedle gauče."},
      {label:"Koho podezíráš?",question:"Kdo podle tebe mohl všecko udělat?",answer:"Jiří. Odlákal pozornost hokejem a kolem kuchyně se pohyboval dvakrát. Zrovna on jako první řekl, že plechy byly prázdné."}
    ]
  },
  jiri:{
    opening:"Hokej jsem sledoval v obýváku. Vstal jsem jen dvakrát: jednou pro ovladač a jednou pro nabíječku.",
    topics:[
      {label:"Co jsi viděl?",question:"Co jsi viděl z obýváku?",answer:"Viděl jsem, že Štěpán vyšel z pracovny, ale rychle se vrátil. Valča byla u kuchyně a Eliška šla nahoru."},
      {label:"Co dělala Valča?",question:"Byla zrovna u kuchyně?",answer:"Valča přišla k kuchyni, vzala ubrousek a něco řekla Štěpánovi. To byla jediná chvíle, kdy se ji šlo ptát."},
      {label:"Koho podezíráš?",question:"Komu bys uvěřil nejméně?",answer:"Dominikovi. Byl dlouho ve sklepní kuřárně, takže má čas i příležitost. O mně ale ví, že jsem byl u hokeje."}
    ]
  }
};

const roomArt = {
  kitchen:`<svg class="scene-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="700" fill="#d7dacb"/><rect y="470" width="1200" height="230" fill="#b79a78"/>
    <rect x="330" y="70" width="270" height="240" rx="8" fill="#efe9d7"/><rect x="348" y="88" width="234" height="204" fill="#acc0b8"/><path d="M465 88v204M348 190h234" stroke="#ede5d0" stroke-width="12"/>
    <rect x="0" y="315" width="1200" height="145" fill="#b4ac91"/><rect x="74" y="337" width="270" height="24" fill="#d7c69a"/>
    <rect x="420" y="350" width="410" height="250" rx="12" fill="#eee3ca"/><rect x="438" y="370" width="374" height="210" fill="#dccda9"/>
    <rect x="900" y="340" width="210" height="260" rx="8" fill="#ad8a62"/><path d="M920 430h170M920 520h170" stroke="#7d6044" stroke-width="9"/>
    <g fill="#d1a05f"><circle cx="495" cy="472" r="48"/><circle cx="610" cy="472" r="48"/><circle cx="725" cy="472" r="48"/></g><g fill="#fff8e6"><circle cx="495" cy="472" r="31"/><circle cx="610" cy="472" r="31"/><circle cx="725" cy="472" r="31"/></g>
  </svg>`,
  living:`<svg class="scene-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="700" fill="#d8cab2"/><rect y="470" width="1200" height="230" fill="#b28a66"/>
    <rect x="120" y="80" width="250" height="210" rx="8" fill="#ede5d2"/><rect x="138" y="98" width="214" height="174" fill="#adc0b9"/><path d="M245 98v174M138 185h214" stroke="#ede5d2" stroke-width="10"/>
    <rect x="170" y="400" width="470" height="170" rx="40" fill="#7e9d8c"/><rect x="230" y="378" width="350" height="76" rx="30" fill="#94ac9c"/>
    <rect x="780" y="280" width="240" height="160" rx="8" fill="#4a5a54"/><rect x="798" y="298" width="204" height="124" fill="#729087"/>
    <rect x="875" y="440" width="50" height="150" fill="#866947"/><ellipse cx="900" cy="590" rx="100" ry="18" fill="#7c6147"/>
  </svg>`,
  bedroom:`<svg class="scene-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="700" fill="#cfd1bd"/><rect y="470" width="1200" height="230" fill="#af9673"/>
    <rect x="430" y="70" width="260" height="220" rx="8" fill="#efe6d2"/><rect x="448" y="88" width="224" height="184" fill="#a7bcba"/><path d="M560 88v184M448 180h224" stroke="#ede4cd" stroke-width="11"/>
    <rect x="90" y="390" width="350" height="180" rx="12" fill="#a78b69"/><rect x="120" y="370" width="290" height="90" rx="8" fill="#f0e9d5"/>
    <path d="M670 410q0-50 50-50h310q50 0 50 50v190H670Z" fill="#859b82"/><rect x="700" y="390" width="350" height="70" rx="30" fill="#f1ead7"/>
    <rect x="880" y="120" width="160" height="12" fill="#80694e"/><path d="M910 120V75h35v45m20 0V60h40v60" fill="#78917d"/>
  </svg>`,
  smoking:`<svg class="scene-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="700" fill="#4d6658"/><rect y="470" width="1200" height="230" fill="#806e5e"/>
    <rect x="100" y="110" width="230" height="12" fill="#735840"/><path d="M130 110V68h45v42m20 0V48h52v62m20 0V75h38v35" fill="#9c8764"/>
    <rect x="780" y="120" width="280" height="160" rx="8" fill="#31443c"/><rect x="798" y="138" width="244" height="124" fill="#6e887a"/>
    <rect x="330" y="380" width="480" height="160" rx="30" fill="#3f6051"/><rect x="370" y="360" width="400" height="70" rx="24" fill="#607966"/>
    <ellipse cx="910" cy="515" rx="130" ry="22" fill="#9b7c63"/><rect x="825" y="310" width="170" height="205" rx="10" fill="#9b7a58"/>
  </svg>`,
  office:`<svg class="scene-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="700" fill="#bac4ae"/><rect y="470" width="1200" height="230" fill="#a88863"/>
    <rect x="760" y="70" width="260" height="220" rx="8" fill="#eee5d0"/><rect x="778" y="88" width="224" height="184" fill="#9fb6b0"/><path d="M890 88v184M778 180h224" stroke="#ede5d0" stroke-width="11"/>
    <rect x="330" y="390" width="470" height="38" fill="#806044"/><rect x="365" y="428" width="400" height="145" fill="#9c7957"/>
    <rect x="485" y="245" width="230" height="150" rx="8" fill="#303d38"/><rect x="502" y="262" width="196" height="116" fill="#5e7a6e"/>
    <rect x="520" y="430" width="160" height="90" rx="12" fill="#38443f"/><circle cx="600" cy="475" r="23" fill="#96a796"/>
    <rect x="104" y="118" width="210" height="12" fill="#80644c"/><rect x="104" y="240" width="210" height="12" fill="#80644c"/>
  </svg>`,
  playroom:`<svg class="scene-art" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="1200" height="700" fill="#e1ceb2"/><rect y="470" width="1200" height="230" fill="#b18e68"/>
    <rect x="420" y="70" width="250" height="210" rx="8" fill="#efe6d2"/><rect x="438" y="88" width="214" height="174" fill="#adc0b9"/><path d="M545 88v174M438 175h214" stroke="#ede5d0" stroke-width="11"/>
    <circle cx="230" cy="400" r="75" fill="#789887"/><rect x="180" y="460" width="100" height="125" rx="24" fill="#6e907d"/><circle cx="205" cy="390" r="7" fill="#34433c"/><circle cx="255" cy="390" r="7" fill="#34443c"/>
    <path d="M350 430l150-190l150 190Z" fill="#c58270"/><path d="M500 240v190" stroke="#8c6950" stroke-width="8"/>
    <rect x="780" y="430" width="260" height="150" rx="14" fill="#b28b5c"/><circle cx="915" cy="400" r="65" fill="#d5b07b"/><path d="M860 390q55-75 110 0" fill="#c79052"/>
  </svg>`
};

let currentRoom = "kitchen";
let currentPerson = null;
const interviewed = new Set();
const chosenTopics = Object.fromEntries(Object.keys(interviews).map(id => [id, new Set()]));

function character(id, interactive = true) {
  const p = people[id];
  return `<div class="person${interviewed.has(id) ? " done" : ""}" role="${interactive ? "button" : "img"}" tabindex="${interactive ? "0" : "-1"}" aria-label="${interactive ? `Promluvit s ${p.name}` : p.name}" ${interactive ? `data-person="${id}"` : ""}>
    <svg viewBox="0 0 140 240" aria-hidden="true">
      <ellipse cx="70" cy="231" rx="38" ry="7" fill="#3f443e" opacity=".15"/>
      <path d="M42 78Q24 43 41 17Q68-8 100 18Q116 44 98 79L104 156Q92 168 82 151L82 92Q70 82 58 92L58 152Q45 168 34 155Z" fill="${p.hair}"/>
      <path d="M56 79L56 105Q70 115 84 105L84 79Z" fill="${p.skin}"/>
      <path d="M44 94Q28 99 22 115L17 164Q20 173 31 171L43 178L48 132L58 94Z" fill="${p.clothes}"/>
      <path d="M96 94Q112 99 118 115L123 164Q120 173 109 171L97 178L92 132L82 94Z" fill="${p.clothes}"/>
      <path d="M48 95Q70 112 92 95L94 160Q70 171 46 160Z" fill="${p.clothes}"/>
      <ellipse cx="70" cy="52" rx="30" ry="37" fill="${p.skin}"/>
      <path d="M42 49Q42 24 68 20Q96 22 99 50Q83 39 70 42Q53 40 42 56Z" fill="${p.hair}"/>
      <circle cx="58" cy="57" r="3" fill="#51463f"/><circle cx="82" cy="57" r="3" fill="#51463f"/>
      <path d="M62 82Q70 87 78 82" fill="none" stroke="#9e6558" stroke-width="2" stroke-linecap="round"/>
      <path d="M47 154Q70 166 93 154L91 218H49Z" fill="#4b504c"/>
      <path d="M50 212L48 229H68L70 215ZM72 215L74 229H94L90 212Z" fill="#343936"/>
    </svg>
    ${interactive ? `<span class="person-name">${p.name}</span>` : ""}
  </div>`;
}

function renderNav() {
  const nav = document.getElementById("roomNav");
  nav.innerHTML = "";
  Object.entries(rooms).forEach(([id, room]) => {
    const isDone = room.cast.every(([person]) => person === "blanka" || interviewed.has(person));
    const button = document.createElement("button");
    button.type = "button";
    button.className = `room-button${id === currentRoom ? " active" : ""}${isDone ? " done" : ""}`;
    button.dataset.room = id;
    const thumbIcons = {kitchen:"🍪",living:"📺",bedroom:"🛏",smoking:"♨",office:"🎮",playroom:"🧸"};
    button.innerHTML = `<span class="room-thumb thumb-${id}" aria-hidden="true">${thumbIcons[id]}</span><span>${room.title}</span><i></i>`;
    button.addEventListener("click", () => renderRoom(id));
    nav.appendChild(button);
  });
}

function renderRoom(id) {
  currentRoom = id;
  const room = rooms[id];
  document.getElementById("roomTitle").textContent = room.title;
  document.getElementById("roomKicker").textContent = room.kicker;
  document.getElementById("roomTime").textContent = room.time;
  document.getElementById("caseHint").textContent = room.description;

  const remaining = room.cast.filter(([person]) => person !== "blanka" && !interviewed.has(person)).length;
  document.getElementById("roomStatus").textContent =
    remaining ? `${remaining} k vyslechnutí` : "Rozhovor hotový";

  const scene = document.getElementById("scene");
  scene.innerHTML = `<div class="scene-enter">${roomArt[id]}</div><div class="room-objects"></div>`;
  scene.querySelector(".scene-enter").insertAdjacentHTML("beforeend",
    room.cast.map(([person, x, size, scale]) =>
      `<div style="--x:${x};--size:${size}px;--scale:${scale}">${character(person, person !== "blanka").replace(
        'class="person',
        'class="person'
      )}</div>`
    ).join("")
  );

  scene.querySelectorAll("[data-person]").forEach(personEl => {
    const open = () => openInterview(personEl.dataset.person);
    personEl.addEventListener("click", open);
    personEl.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  renderNav();
  updateProgress();
}

function openInterview(id) {
  currentPerson = id;
  renderInterview();
  document.getElementById("interviewModal").classList.remove("hidden");
}

function renderInterview() {
  const person = people[currentPerson];
  const interview = interviews[currentPerson];
  document.getElementById("personName").textContent = person.name;
  document.getElementById("personRole").textContent = person.role;
  document.getElementById("portrait").innerHTML = character(currentPerson, false);

  const log = document.getElementById("conversationLog");
  log.innerHTML = "";
  const opening = document.createElement("div");
  opening.className = "speech answer";
  opening.innerHTML = `<small>${person.name}</small><p>${interview.opening}</p>`;
  log.appendChild(opening);

  chosenTopics[currentPerson].forEach(index => {
    const topic = interview.topics[index];
    const question = document.createElement("div");
    question.className = "speech question";
    question.innerHTML = `<small>Blanka se ptá</small><p>${topic.question}</p>`;
    const answer = document.createElement("div");
    answer.className = "speech answer";
    answer.innerHTML = `<small>${person.name}</small><p>${topic.answer}</p>`;
    log.appendChild(question);
    log.appendChild(answer);
  });
  log.scrollTop = log.scrollHeight;

  const topics = document.getElementById("topicList");
  topics.innerHTML = "";
  interview.topics.forEach((topic, index) => {
    const asked = chosenTopics[currentPerson].has(index);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-button";
    button.disabled = asked;
    button.textContent = asked ? `✓ ${topic.label}` : topic.label;
    button.addEventListener("click", () => chooseTopic(index));
    topics.appendChild(button);
  });
  document.getElementById("topicCount").textContent =
    `${chosenTopics[currentPerson].size} / 3 témat`;
}

function chooseTopic(index) {
  if (chosenTopics[currentPerson].has(index)) return;
  chosenTopics[currentPerson].add(index);
  if (chosenTopics[currentPerson].size === 3) interviewed.add(currentPerson);
  renderInterview();
  updateProgress();
  renderNav();
  renderRoom(currentRoom);
  document.getElementById("interviewModal").classList.remove("hidden");
}

function updateProgress() {
  const count = interviewed.size;
  document.getElementById("progressText").textContent = `${count} / 6`;
  document.getElementById("progressBar").style.width = `${count / 6 * 100}%`;
  const button = document.getElementById("accuseButton");
  button.disabled = count < 6;
  button.title = count < 6 ? "Nejdřív vyslechni celou rodinu" : "Vybrat pachatele";
}

function closeInterview() {
  document.getElementById("interviewModal").classList.add("hidden");
  renderRoom(currentRoom);
}

function renderSuspects() {
  const grid = document.getElementById("suspectGrid");
  grid.innerHTML = "";
  ["eliska","dominik","elisabeth","stepan","valca","jiri"].forEach(id => {
    const person = people[id];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "suspect-card";
    card.innerHTML = `<div class="portrait-mini">${character(id, false)}</div><strong>${person.name}</strong>`;
    card.addEventListener("click", () => accuse(id));
    grid.appendChild(card);
  });
}

function accuse(id) {
  document.getElementById("accusationModal").classList.add("hidden");
  const correct = id === "valca";
  document.getElementById("resultIcon").textContent = correct ? "✦" : "×";
  document.getElementById("resultOverline").textContent = correct ? "Případ uzavřen" : "Špatná domněnka";
  document.getElementById("resultTitle").textContent = correct
    ? "Pachatelka je Valča"
    : `${people[id].name} to nebyl`;
  document.getElementById("resultText").textContent = correct
    ? "Valča se chovala jako pozorovatelka, ale její výpověď měla jednu věc, kterou nikdo jiný nemohl vědět: přesný tvar prázdných plechů ještě předtím, než o něm ostatní přemýšleli."
    : "Tato osoba měla příležitost, ale důkazy ji neukazují tak přesně jako Valču. Skutečné řešení spojuje telefon, pohyb po kuchyni a věc, kterou nikdo jiný nemohl vědět.";
  document.getElementById("solution").innerHTML = `
    <strong>Jak to dává smysl:</strong>
    <ol>
      <li>Valča tvrdila, že telefon položila vedle gauče, ale fotografie cukroví byla pořízená z kuchyňského úhlu a má čas 16:13.</li>
      <li>Elisabeth viděla blond vlasy u červeného ubrousku. Valča byla jediná blondýnka a ubrousek poznala jako svůj, i když ho nikdo předtím neměl vidět.</li>
      <li>Štěpán ji viděl u plechů. Potom se pokusila obvinit Štěpána z dlouhé pauzy ve hře.</li>
      <li>Dominik slyšel kroky od kuchyně ke schodům. Ty kroky odpovídaly cestě zpátky do obýváku, kde Valča tvrdila, že seděla pořád.</li>
      <li>Jiří ji viděl u kuchyně s tácem. Valča nemohla jeho výpověď vyvrátit, tak místo toho obvinila Jiřího z pohybu u televize.</li>
    </ol>`;
  document.getElementById("resultModal").classList.remove("hidden");
}

document.getElementById("playButton").addEventListener("click", () => {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  renderRoom("kitchen");
});
document.getElementById("brandButton").addEventListener("click", () => {
  document.getElementById("game").classList.add("hidden");
  document.getElementById("intro").classList.remove("hidden");
});
document.getElementById("closeInterview").addEventListener("click", closeInterview);
document.getElementById("finishInterview").addEventListener("click", closeInterview);
document.getElementById("accuseButton").addEventListener("click", () => {
  renderSuspects();
  document.getElementById("accusationModal").classList.remove("hidden");
});
document.querySelector(".accusation-close").addEventListener("click", () => {
  document.getElementById("accusationModal").classList.add("hidden");
});
document.getElementById("restartButton").addEventListener("click", () => location.reload());
