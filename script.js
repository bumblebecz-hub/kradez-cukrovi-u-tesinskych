const suspects = {
  blanka: { name: "Blanka Těšínská", role: "Vyšetřující případu", className: "char-blanka" },
  eliska: { name: "Eliška Hybnerová", role: "Dcera Blanky", className: "char-eliska" },
  dominik: { name: "Dominik Hybner", role: "Manžel Elišky", className: "char-dominik" },
  elisabeth: { name: "Elisabeth Hybnerová", role: "Vnučka Blanky · 3 roky", className: "char-elisabeth" },
  stepan: { name: "Štěpán Těšínský", role: "Syn Blanky", className: "char-stepan" },
  valca: { name: "Valča Zimová", role: "Přítelkyně Štěpána", className: "char-valca" },
  jiri: { name: "Jiří Těšínský", role: "Manžel Blanky", className: "char-jiri" }
};

const interviews = {
  eliska: {
    question: "Co jste dělala kolem půl páté, když se ztratilo cukroví?",
    answer: "Skládala jsem v ložnici prádlo. Do kuchyně jsem šla až potom, abych uklidila plechy. S vařením jsem dnes skončila dřív.",
    suspicion: "Koho podezíráte?",
    accusation: "Valču. Pořád pozoruje, co kdo dělá, a kolem kuchyně se motala s telefonem."
  },
  dominik: {
    question: "Kde jste byl, když Blanka našla prázdné plechy?",
    answer: "V kuřárně ve sklepě. Kouřil jsem tam sám. Venku jsem potkal Jiřího, ale domů jsem se vrátil až po něm.",
    suspicion: "Koho podezíráte?",
    accusation: "Štěpána. Celý den mluvil o tom, že má chuť na něco sladkého. A v pracovně měl otevřený chat."
  },
  elisabeth: {
    question: "Elisabeth, viděla jsi někoho u cukroví?",
    answer: "Já jsem Anýsek! Byla jsem u robotů. Perníček měl oči a robot ho hlídal. Možná ho snědl Jiřík!",
    suspicion: "A koho podezírá Anýsek?",
    accusation: "Jiříka! Koukal na hokej a hokejisti mají hlad. Já jsem ale jen ochutnala malinký kousek."
  },
  stepan: {
    question: "Co jste dělal v pracovně mezi čtvrtou a půl pátou?",
    answer: "Hrál jsem Xbox. Zápas běžel skoro celou dobu, jen jsem si odskočil pro nabíječku. Do kuchyně jsem vůbec nešel.",
    suspicion: "Koho podezíráte?",
    accusation: "Elišku. Pořád něco uklízí, a tak se mohla dostat k plechům, aniž by si toho někdo všiml."
  },
  valca: {
    question: "Čeho jste si všimla, když se cukroví ztratilo?",
    answer: "Seděla jsem v obýváku. Z kuchyně někdo vyšel s ubrouskem, ale viděla jsem jen záda. Pak jsem šla za Eliškou.",
    suspicion: "Koho podezíráte?",
    accusation: "Dominika. Vrátil se ze sklepa a na rukávu měl mouku. Tvrdil, že se ničeho nedotkl."
  },
  jiri: {
    question: "Kde jste byl v době, kdy zmizelo cukroví?",
    answer: "V obýváku jsem sledoval NHL. Pivo nepiju. Dominik říká, že mě potkal u schodů, ale já si ten čas pamatuju jinak.",
    suspicion: "Koho podezíráte?",
    accusation: "Elisabeth. Je malá, ale na stoličku dosáhne. A když se jí zeptáte, hned mluví o Anýskovi."
  }
};

const clues = {
  kitchen: [
    { id:"trays", icon:"🍪", title:"Plech po lineckém", text:"Zbyl jen jeden linecký kroužek bez marmelády a pár drobků. Perníčky i vanilkové rohlíčky zmizely." },
    { id:"stool", icon:"🪜", title:"Stolička u linky", text:"Stolička je přisunutá k lince. Na sedátku je tenký poprašek moučkového cukru." },
    { id:"crumbs", icon:"🔎", title:"Drobky k herně", text:"Drobky vedou od plechů přes kuchyň ke schodům. Na jednom je otisk malého prstu." }
  ],
  living: [
    { id:"sofa", icon:"👀", title:"Valčin výhled", text:"Z gauče je vidět kuchyňská chodba. Valča mohla sledovat, kdo procházel — ale nepoznala obličej." },
    { id:"tv", icon:"📺", title:"Jiřího hokej", text:"Zápas běžel dál, ale ovladač leží na zemi. Nikdo nepotvrdil, že Jiří seděl u televize celou dobu." },
    { id:"phone", icon:"📱", title:"Telefon pod polštářem", text:"Na telefonu je otevřená fotka tácu s cukrovím pořízená krátce před zmizením. Valča tvrdí, že ho nepoužívala." }
  ],
  bedroom: [
    { id:"blanket", icon:"🧺", title:"Prádlo na posteli", text:"Eliška říká, že skládala prádlo. Na dece je ale drobek lineckého s malinovou marmeládou." },
    { id:"hair", icon:"✨", title:"Vlákno na svetru", text:"Na dece ulpělo dlouhé světlé vlákno. Může patřit Valče, ale podobnou přízi má i Eliščin svetr." },
    { id:"mirror", icon:"🪞", title:"Zamlžené zrcadlo", text:"V zrcadle je otisk dlaně. Je menší než Eliščina, ale větší než Elisabethina." }
  ],
  smoking: [
    { id:"smoke", icon:"🚬", title:"Dva druhy popela", text:"V kuřárně se smí kouřit. V popelníku jsou dva nedopalky — jeden čerstvý a druhý dávno vychladlý." },
    { id:"jiri", icon:"🏒", title:"Záznam NHL", text:"Na televizi je pozastavený přenos. Jiřího oblíbený tým právě skóroval, ale nikdo neví, kdo ovladač zmáčkl." },
    { id:"alibi", icon:"🕰️", title:"Mouka na rukávu", text:"Na opěradle zůstal světlý otisk. Může to být mouka z kuchyně, nebo popel z krbu." }
  ],
  office: [
    { id:"laptop", icon:"🎮", title:"Xboxový zápas", text:"Herní záznam ukazuje, že Štěpán hrál bez přerušení. Ovladač se ale na chvíli odpojil přesně v 16:19." },
    { id:"keyboard", icon:"⌨️", title:"Zpráva v rodinném chatu", text:"Někdo napsal: „Linecké je nejlepší.“ Zpráva přišla z telefonu, který byl tou dobou v obýváku." },
    { id:"planner", icon:"📓", title:"Seznam pečení", text:"Eliška odškrtla linecké, perníčky i rohlíčky. U každého druhu je poznámka o jiné náplni." }
  ],
  playroom: [
    { id:"toy", icon:"🤖", title:"Robotí zásobník", text:"V robotově ruce je drobek lineckého. Zásobník je ale moc vysoko na to, aby na něj Elisabeth dosáhla bez stoličky." },
    { id:"dolls", icon:"🎀", title:"Panenka s marmeládou", text:"Na panence je malinová marmeláda a tři drobky. Elisabeth tvrdí, že panenka cukroví nejedla." },
    { id:"elisabeth", icon:"🗣️", title:"„Já jsem Anýsek“", text:"Elisabeth si hrála na Anýska — jméno, které používá, když něco vyvede. Na rukávu má stejný cukr jako stolička." }
  ]
};

const roomConfig = {
  kitchen: { kicker:"PŘÍZEMÍ · 16:20", title:"Kuchyň", wall:"#d5d4bd", floor:"#b99c76", description:"Plechy jsou prázdné. Kde začít hledat?" },
  living: { kicker:"PŘÍZEMÍ · 16:24", title:"Obývák", wall:"#d8cbb1", floor:"#b18b67", description:"Rodina tvrdí, že každý byl jinde. Kdo si pamatuje co?" },
  bedroom: { kicker:"PRVNÍ PATRO · 16:28", title:"Ložnice", wall:"#d3d4c3", floor:"#b99a72", description:"Mezi dekami a polštáři se může skrývat víc než jen nepořádek." },
  smoking: { kicker:"SUTERÉN · 16:31", title:"Kuřárna", wall:"#9eac9d", floor:"#897d69", description:"Kouření je dovoleno jen tady, v kuřárně ve sklepě." },
  office: { kicker:"PRVNÍ PATRO · 16:35", title:"Pracovna", wall:"#c1cbb9", floor:"#ae906d", description:"Herní přestávka může být dobré alibi. Nebo taky ne." },
  playroom: { kicker:"PRVNÍ PATRO · 16:38", title:"Dětský pokoj", wall:"#e2cdb0", floor:"#b99068", description:"Roboti, panenky a jedna malá podezřelá, co říká: „Já jsem Anýsek.“" }
};

let found = new Set();
let interviewed = new Set();
let currentRoom = "kitchen";
let currentInterview = null;
let interviewStep = 0;

const characterArt = {
  blanka: { skin:"#e8b99a", hair:"#171816", clothes:"#a94f48", back:'<path d="M39 73Q25 32 42 12Q69-7 96 14Q117 37 101 76L106 145Q92 162 82 143L82 82Q68 69 51 84L48 145Q35 161 25 144Z"/>', front:'<path d="M36 50Q39 8 68 8Q98 8 101 48Q85 35 75 37Q53 33 37 57Z"/><path d="M37 45L27 113Q29 127 43 132L49 61Z"/><path d="M100 44L108 111Q105 126 92 132L86 59Z"/>' },
  eliska: { skin:"#edc09f", hair:"#684832", clothes:"#718b79", back:'<path d="M38 71Q25 34 40 11Q69-9 97 14Q116 40 101 77L105 148Q92 160 83 144L82 83Q69 68 51 83L49 145Q36 160 25 147Z"/>', front:'<path d="M37 50Q39 9 69 9Q99 9 101 49Q84 34 70 38Q52 36 37 55Z"/>' },
  dominik: { skin:"#e4b899", hair:"#a59a89", clothes:"#536c7a", back:'<path d="M41 43Q43 28 54 24L59 32Q48 39 47 58L43 70L37 64ZM95 43Q93 28 82 24L77 32Q88 39 89 58L93 70L99 64Z"/>', front:"" },
  elisabeth: { skin:"#f0c4a4", hair:"#c7ad77", clothes:"#d09b59", back:'<path d="M42 72Q30 43 41 23Q54 4 72 13Q96 14 99 43L93 78Q82 86 79 70Q67 60 54 74L49 86Q39 85 34 76Z"/><g fill="none" stroke="#c7ad77" stroke-width="9" stroke-linecap="round"><path d="M42 39Q31 27 41 20Q50 15 55 27"/><path d="M54 23Q47 11 60 8Q72 6 73 21"/><path d="M72 20Q77 7 89 14Q99 22 89 32"/><path d="M37 49Q23 43 27 56Q30 67 41 61"/><path d="M96 45Q109 42 107 55Q105 65 94 61"/></g>', front:'<path d="M41 47Q42 18 68 17Q91 18 96 45Q81 35 69 39Q53 36 41 51Z"/>' },
  stepan: { skin:"#e9bb9a", hair:"#493527", clothes:"#716581", back:'<path d="M39 67Q34 32 50 20Q68 9 87 22Q102 35 97 67L89 78L86 54Q69 47 50 55L46 78Z"/>', front:'<path d="M39 48Q41 16 68 17Q94 17 99 45L88 41L80 30L68 42L57 29L48 43Z"/>' },
  valca: { skin:"#f0c4a4", hair:"#d6b75f", clothes:"#9a7181", back:'<path d="M36 73Q22 35 38 11Q67-10 97 13Q117 40 101 78L111 160Q97 171 86 151L82 82Q69 68 51 83L49 151Q34 169 22 157Z"/>', front:'<path d="M37 50Q38 9 69 9Q99 9 101 49Q84 34 70 38Q51 35 37 56Z"/><path d="M38 47L29 111Q31 127 45 130L49 60Z"/><path d="M100 47L108 111Q106 127 93 131L87 58Z"/>' },
  jiri: { skin:"#e7b99a", hair:"#352a23", clothes:"#53645b", back:'<path d="M39 68Q34 34 51 22Q68 11 87 23Q101 35 98 68L90 78L87 54Q69 46 49 56L46 78Z"/>', front:'<path d="M39 49L45 26L56 35L61 13L72 30L83 10L87 31L101 20L97 49Q82 39 68 40Q52 37 39 53Z"/>' }
};

const outfits = {
  blanka:"#a94f48", eliska:"#718b79", dominik:"#536c7a",
  elisabeth:"#d09b59", stepan:"#716581", valca:"#9a7181", jiri:"#53645b"
};

function character(id, name, left, scale = 1, hasBeenInterviewed = false, interactive = false) {
  const art = characterArt[id];
  return `<div class="character char-${id}${hasBeenInterviewed ? " interviewed" : ""}" role="${interactive ? "button" : "img"}" tabindex="${interactive ? "0" : "-1"}" aria-label="${interactive ? `Vyslechnout: ${name}` : name}" ${interactive ? `data-suspect="${id}"` : ""} style="--person-left:${left};--person-scale:${scale}">
    <svg viewBox="0 0 140 240" aria-hidden="true" focusable="false">
      <ellipse cx="70" cy="231" rx="37" ry="6" fill="#423a31" opacity=".16"/>
      <g fill="${art.hair}">${art.back}</g>
        <path d="M57 79L56 105Q70 115 84 105L83 79Z" fill="${art.skin}"/>
        <path d="M48 94Q36 96 30 109L19 162Q18 170 26 173L40 176L47 132L45 165Q70 177 95 165L93 132L101 176L115 173Q123 170 121 162L110 109Q104 96 92 94L83 88L70 102L57 88Z" fill="${art.clothes}"/>
      <path d="M55 91L70 104L85 91" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 166Q19 170 22 177Q28 182 38 176L41 169ZM116 166Q121 170 118 177Q112 182 102 176L99 169Z" fill="${art.skin}"/>
      <path d="M46 162Q70 170 94 162L92 216Q82 221 70 217Q58 221 48 216Z" fill="#4a4c49"/>
      <path d="M49 212L48 226Q48 231 55 231H67Q70 228 67 224L66 215ZM74 215L73 224Q70 228 74 231H87Q94 231 92 226L90 212Z" fill="#393c39"/>
      <ellipse cx="70" cy="52" rx="30" ry="37" fill="${art.skin}"/>
      <path d="M42 55Q43 35 54 28Q67 19 83 28Q96 36 98 55L91 49Q81 42 70 44Q54 43 42 58Z" fill="rgba(94,59,45,.11)"/>
      <path d="M54 56h6M80 56h6" stroke="#463b35" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M70 61L67 72Q70 75 74 72" fill="none" stroke="#c28e75" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M62 81Q70 86 78 81" fill="none" stroke="#9e6159" stroke-width="2" stroke-linecap="round"/>
      <circle cx="41" cy="61" r="4" fill="${art.skin}"/><circle cx="99" cy="61" r="4" fill="${art.skin}"/>
      <g fill="${art.hair}">${art.front}</g>
      <path d="M35 116Q40 124 44 129M105 116Q100 124 96 129" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="2"/>
    </svg>
    <span class="figure-label">${name}</span>
  </div>`;
}

function startStory() {
  document.getElementById("enterHouse").addEventListener("click", () => {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
  });
}

const roomArtwork = {
  kitchen: `
    <rect x="0" y="0" width="1200" height="700" fill="#d9d7c6"/>
    <rect x="0" y="0" width="1200" height="470" fill="url(#wallWash)"/>
    <rect x="0" y="470" width="1200" height="230" fill="url(#floorBoards)"/>
    <rect x="0" y="456" width="1200" height="18" fill="#f3ead7"/>
    <rect x="340" y="68" width="250" height="225" rx="7" fill="#efe6d3"/><rect x="356" y="84" width="218" height="193" fill="url(#winterWindow)"/>
    <path d="M465 84v193M356 181h218" stroke="#f3ead7" stroke-width="13"/>
    <path d="M0 337H1200v121H0Z" fill="#c6baa0"/><path d="M0 337H1200v20H0Z" fill="#f2ead8"/>
    <path d="M102 308h250v13H102z" fill="#906c4d"/><path d="M125 308v-53h46v53m18 0v-68h48v68m20 0v-47h51v47" fill="#78917c"/>
    <path d="M83 365h170v-41h-170Z" rx="7" fill="#e9ddc3"/><path d="M87 364h163" stroke="#aa8a5e" stroke-width="6"/>
    <path d="M311 494h402v124H311z" rx="10" fill="#f4ead7" stroke="#bcae91" stroke-width="14"/><path d="M354 498v120m322-120v120" stroke="#bcae91" stroke-width="12"/>
    <rect x="435" y="470" width="155" height="24" rx="4" fill="#828781" stroke="#f2eee4" stroke-width="6"/><rect x="603" y="475" width="104" height="20" rx="4" fill="#a2a29a" stroke="#f2eee4" stroke-width="5"/>
    <path d="M780 480h130v135H780z" fill="#d1bea0"/><path d="M795 503h100" stroke="#a88a64" stroke-width="7"/>
    <path d="M926 475v-65h140v65" fill="#b5a080"/><path d="M945 410v-30h102v30" fill="#ede5d3"/>
    <path d="M970 530h72v-42h-72z" fill="#9e7954"/><path d="M979 530v48m54-48v48" stroke="#805d40" stroke-width="8"/>
    <path d="M858 602q30-22 60 0m-25 16q27-21 52 0" fill="none" stroke="#8b583e" stroke-width="5" stroke-linecap="round"/>`,
  living: `
    <rect width="1200" height="700" fill="#d8cbb1"/><rect width="1200" height="470" fill="url(#wallWash)"/><rect y="470" width="1200" height="230" fill="url(#floorBoards)"/><rect y="456" width="1200" height="18" fill="#f3ead7"/>
    <rect x="150" y="65" width="235" height="205" rx="6" fill="#efe6d3"/><rect x="166" y="81" width="203" height="173" fill="url(#winterWindow)"/><path d="M267 81v173m-101-85h203" stroke="#f2e8d5" stroke-width="11"/>
    <path d="M70 312h260v-13H70z" fill="#906c4d"/><path d="M93 300v-55h47v55m15 0v-74h46v74m18 0v-49h72v49" fill="#82917b"/>
    <ellipse cx="496" cy="606" rx="360" ry="70" fill="#b97865" opacity=".85"/><ellipse cx="496" cy="606" rx="315" ry="48" fill="none" stroke="#e4b9a2" stroke-width="7"/>
    <path d="M142 417q0-61 61-61h338q62 0 62 61v122H142Z" fill="#80998a"/><path d="M171 398q0-35 42-35h318q42 0 42 35v53H171Z" fill="#92a99a"/><path d="M309 365v166" stroke="#708979" stroke-width="7"/>
    <path d="M666 477h216v-44H666z" fill="#9d7551"/><path d="M692 477v70m166-70v70" stroke="#79593e" stroke-width="12"/>
    <path d="M946 270h170v278H946z" fill="#987354" stroke="#795b40" stroke-width="10"/><path d="M1031 277v265m-72-133h144" stroke="#795b40" stroke-width="8"/>
    <rect x="968" y="194" width="126" height="73" rx="5" fill="#293a37" stroke="#725b45" stroke-width="9"/><rect x="982" y="207" width="98" height="47" fill="#738a80"/>
    <rect x="730" y="440" width="27" height="45" rx="6" fill="#303c38" transform="rotate(13 730 440)"/><rect x="736" y="446" width="15" height="29" rx="3" fill="#b8c5ac" transform="rotate(13 736 446)"/>`,
  bedroom: `
    <rect width="1200" height="700" fill="#d3d4c3"/><rect width="1200" height="470" fill="url(#wallWash)"/><rect y="470" width="1200" height="230" fill="url(#floorBoards)"/><rect y="456" width="1200" height="18" fill="#f3ead7"/>
    <rect x="467" y="58" width="230" height="198" rx="6" fill="#efe6d3"/><rect x="483" y="74" width="198" height="166" fill="url(#winterWindow)"/><path d="M582 74v166m-99-81h198" stroke="#f3ead7" stroke-width="10"/>
    <path d="M120 405h285v139H120z" fill="#9a7452" stroke="#7b5b40" stroke-width="10"/><path d="M145 419h235v39H145z" fill="#b08963"/><path d="M145 482h235v43H145z" fill="#8a6547"/>
    <rect x="170" y="191" width="164" height="177" rx="9" fill="#a99b81" stroke="#eee5d3" stroke-width="12"/><rect x="183" y="204" width="138" height="151" rx="5" fill="#b8c4b8"/>
    <path d="M519 444q0-43 50-43h444q48 0 48 43v160H519Z" fill="#899b84"/><path d="M547 433q0-45 47-45h390q46 0 46 45v53H547Z" fill="#f0e9d8"/><path d="M560 492h466v20H560z" fill="#d6d1bf"/>
    <path d="M694 205h21v187h-21z" fill="#75664f"/><path d="M655 205q50-86 101 0Z" fill="#e6d49b"/><ellipse cx="704" cy="201" rx="54" ry="12" fill="#f0dda0" opacity=".35"/>
    <rect x="872" y="138" width="190" height="11" fill="#906c4d"/><path d="M904 138v-44h28v44m15 0V82h34v56m16 0V99h40v39" fill="#82917b"/>`,
  smoking: `
    <rect width="1200" height="700" fill="#52695c"/><rect width="1200" height="470" fill="url(#wallWash)"/><rect y="470" width="1200" height="230" fill="url(#floorBoards)"/><rect y="456" width="1200" height="18" fill="#c9c4b1"/>
    <rect x="111" y="81" width="250" height="12" fill="#785b43"/><path d="M143 81V39h49v42m20 0V26h46v55m20 0V43h45v38" fill="#b69a68"/>
    <rect x="820" y="126" width="220" height="12" fill="#785b43"/><path d="M846 126V67h50v59m18 0V55h48v71m17 0V81h42v45" fill="#91a18c"/>
    <ellipse cx="586" cy="607" rx="350" ry="66" fill="#8a6654"/><ellipse cx="586" cy="607" rx="303" ry="46" fill="none" stroke="#b99276" stroke-width="7"/>
    <path d="M149 420q0-55 54-55h358q54 0 54 55v113H149Z" fill="#486757"/><path d="M179 399q0-32 40-32h318q39 0 39 32v48H179Z" fill="#5f806c"/>
    <path d="M705 402h186v-13H705z" fill="#896344"/><path d="M724 402v142m145-142v142" stroke="#735239" stroke-width="11"/>
    <ellipse cx="802" cy="390" rx="42" ry="12" fill="#bcc0b5"/><path d="M783 384h43" stroke="#888e85" stroke-width="4"/><path d="M900 340q28-29 0-54q-20-19 0-39" fill="none" stroke="#d4d7ca" stroke-width="7" opacity=".38"/>
    <rect x="650" y="115" width="226" height="144" rx="8" fill="#34413a" stroke="#80644a" stroke-width="10"/><rect x="664" y="129" width="198" height="116" rx="3" fill="#839d90"/><path d="M670 204q43-36 83 0t81 0" fill="none" stroke="#e8e5d7" stroke-width="6"/><path d="M669 224h190" stroke="#e8e5d7" stroke-width="5"/><text x="684" y="156" fill="#fff4d8" font-size="17" font-family="Arial" font-weight="700">NHL · LIVE</text>
    <path d="M1015 448h131v-18h-131zM1042 430v-58h77v58m-49-58v-35h50v35" fill="#aa8965" stroke="#806449" stroke-width="7"/>`,
  office: `
    <rect width="1200" height="700" fill="#c4cbb9"/><rect width="1200" height="470" fill="url(#wallWash)"/><rect y="470" width="1200" height="230" fill="url(#floorBoards)"/><rect y="456" width="1200" height="18" fill="#f3ead7"/>
    <rect x="765" y="61" width="230" height="191" rx="6" fill="#efe6d3"/><rect x="781" y="77" width="198" height="159" fill="url(#winterWindow)"/><path d="M880 77v159m-99-78h198" stroke="#f2e8d5" stroke-width="10"/>
    <rect x="103" y="127" width="225" height="12" fill="#8c6949"/><rect x="103" y="220" width="225" height="12" fill="#8c6949"/><rect x="103" y="313" width="225" height="12" fill="#8c6949"/>
    <path d="M126 127V55h30v72m15 0V76h31v51m18 0V48h39v79" fill="#738b7c"/><path d="M126 220v-66h37v66m17 0v-48h35v48m18 0v-81h37v81" fill="#a8755a"/>
    <path d="M390 431h442v40H390z" fill="#8d6949"/><path d="M427 471v147m365-147v147" stroke="#76563d" stroke-width="16"/>
    <rect x="506" y="285" width="205" height="143" rx="9" fill="#303c38" stroke="#745c43" stroke-width="11"/><rect x="522" y="301" width="173" height="111" rx="4" fill="#526c60"/><path d="M542 385h135" stroke="#e3c782" stroke-width="5"/>
    <rect x="852" y="398" width="56" height="93" rx="8" fill="#29332f"/><rect x="859" y="407" width="42" height="68" rx="3" fill="#8ba08e"/>`,
  playroom: `
    <rect width="1200" height="700" fill="#e0cdb3"/><rect width="1200" height="470" fill="url(#wallWash)"/><rect y="470" width="1200" height="230" fill="url(#floorBoards)"/><rect y="456" width="1200" height="18" fill="#f3ead7"/>
    <rect x="433" y="58" width="220" height="186" rx="6" fill="#efe6d3"/><rect x="449" y="74" width="188" height="154" fill="url(#winterWindow)"/><path d="M543 74v154m-94-76h188" stroke="#f2e8d5" stroke-width="10"/>
    <path d="M115 425h238v151H115z" rx="12" fill="#d0a45f"/><path d="M140 425q0-54 44-54q40 0 44 54m16 0q0-72 48-72q48 0 48 72" fill="#8ba092"/>
    <path d="M358 449L508 244L658 449Z" fill="#c27f6c"/><path d="M508 244L658 449H508Z" fill="#e5d2ab"/><path d="M508 244v205" stroke="#87664b" stroke-width="7"/>
    <path d="M429 476h242v132H429z" rx="15" fill="#b4815c"/><path d="M455 463q18-38 46 0q25-35 51 0q22-34 47 0q22-30 47 0" fill="#d5bc83"/>
    <g transform="translate(-300 0)"><circle cx="778" cy="398" r="40" fill="#7f9b88"/><rect x="753" y="429" width="50" height="52" rx="13" fill="#6c8877"/><path d="M759 397h8m21 0h8" stroke="#38463f" stroke-width="5" stroke-linecap="round"/><path d="M810 469l31 23m-75-22l-30 24" stroke="#6c8877" stroke-width="11" stroke-linecap="round"/></g>`
};

const roomCast = {
  kitchen: [["blanka","8%",1]],
  living: [["valca","14%",.9],["jiri","74%",.9]],
  bedroom: [["eliska","80%",1]],
  smoking: [["dominik","15%",1]],
  office: [["stepan","78%",1]],
  playroom: [["elisabeth","75%",.76]]
};

function sceneMarkup(room) {
  const cast = roomCast[room].map(([id,left,scale]) => character(id, suspects[id].name, left, scale, interviewed.has(id), true)).join("");
  return `<div class="scene scene-${room}">
    <svg class="room-illustration" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wallWash" x2="0" y2="1"><stop stop-color="#f0eadb"/><stop offset="1" stop-color="${roomConfig[room].wall}"/></linearGradient>
        <linearGradient id="winterWindow" x2="0" y2="1"><stop stop-color="#9eb7b5"/><stop offset=".58" stop-color="#d5ddd1"/><stop offset="1" stop-color="#f3eee1"/></linearGradient>
        <pattern id="floorBoards" width="160" height="76" patternUnits="userSpaceOnUse"><rect width="160" height="76" fill="${roomConfig[room].floor}"/><path d="M0 1H160M0 75H160M80 1V75" stroke="#785c42" stroke-opacity=".14" stroke-width="2"/><path d="M4 8H74M85 8H155" stroke="#fff4dd" stroke-opacity=".1" stroke-width="2"/></pattern>
      </defs>
      ${roomArtwork[room]}
    </svg>
    <div class="cast">${cast}</div>
  </div>`;
}

const hotspotPositions = {
  kitchen: [{id:"trays",x:48,y:69,i:"🍪"},{id:"stool",x:83,y:74,i:"🪜"},{id:"crumbs",x:78,y:87,i:"🔎"}],
  living: [{id:"sofa",x:34,y:63,i:"👀"},{id:"tv",x:92,y:34,i:"📺"},{id:"phone",x:50,y:67,i:"📱"}],
  bedroom: [{id:"blanket",x:63,y:76,i:"🧸"},{id:"hair",x:58,y:62,i:"✨"},{id:"mirror",x:21,y:41,i:"🪞"}],
  smoking: [{id:"smoke",x:67,y:57,i:"🚬"},{id:"jiri",x:64,y:31,i:"🏒"},{id:"alibi",x:87,y:66,i:"🕰️"}],
  office: [{id:"laptop",x:51,y:50,i:"💻"},{id:"keyboard",x:51,y:64,i:"⌨️"},{id:"planner",x:19,y:25,i:"📓"}],
  playroom: [{id:"toy",x:40,y:57,i:"🤖"},{id:"dolls",x:28,y:68,i:"🎀"},{id:"elisabeth",x:47,y:39,i:"🗣️"}]
};

function renderRoom(room) {
  currentRoom = room;
  const stage = document.getElementById("room");
  const config = roomConfig[room];
  stage.innerHTML = sceneMarkup(room);
  stage.querySelector(".room-illustration").setAttribute(
    "preserveAspectRatio",
    window.matchMedia("(max-width: 650px)").matches ? "none" : "xMidYMid slice"
  );
  stage.style.setProperty("--room-wall", config.wall);
  stage.style.setProperty("--room-floor", config.floor);

  hotspotPositions[room].forEach(pos => {
    const clue = clues[room].find(c => c.id === pos.id);
    const foundClass = found.has(pos.id) ? "found" : "";
    const button = document.createElement("button");
    button.className = `hotspot ${foundClass}`;
    button.style.left = `${pos.x}%`;
    button.style.top = `${pos.y}%`;
    button.type = "button";
    button.setAttribute("aria-label", found.has(pos.id) ? clue.title : "Neprozkoumaná stopa");
    button.innerHTML = `${found.has(pos.id) ? "✓" : pos.i}<span class="hotspot-label">${found.has(pos.id) ? clue.title : "Prozkoumat"}</span>`;
    button.addEventListener("click", () => findClue(room, pos.id));
    stage.appendChild(button);
  });

  stage.querySelectorAll(".character").forEach(person => {
    const open = () => openInterview(person.dataset.suspect);
    person.addEventListener("click", open);
    person.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });

  document.querySelectorAll(".room-button").forEach(btn => btn.classList.toggle("active", btn.dataset.room === room));
  document.getElementById("roomTitle").textContent = config.title;
  document.getElementById("roomKicker").textContent = config.kicker;
  document.getElementById("roomDescription").textContent = config.description;
  updateRoomStatus(room);
}

function findClue(room, id) {
  const clue = clues[room].find(item => item.id === id);
  if (found.has(id)) {
    openClue(room, clue);
    return;
  }
  found.add(id);
  document.getElementById("evidenceCount").textContent = found.size;
  document.querySelector(`.room-button[data-room="${room}"]`).classList.add("has-clue");
  renderRoom(room);
  openClue(room, clue);
}

function openClue(room, clue) {
  document.getElementById("singleClueIcon").textContent = clue.icon;
  document.getElementById("singleClueRoom").textContent = roomConfig[room].title.toUpperCase();
  document.getElementById("singleClueTitle").textContent = clue.title;
  document.getElementById("singleClueText").textContent = clue.text;
  document.getElementById("clueModal").classList.remove("hidden");
}

function closeClue() {
  document.getElementById("clueModal").classList.add("hidden");
}

function openInterview(id) {
  currentInterview = id;
  interviewStep = 0;
  renderInterview();
  document.getElementById("interviewModal").classList.remove("hidden");
}

function renderInterview() {
  const person = suspects[currentInterview];
  const interview = interviews[currentInterview];
  document.getElementById("interviewName").textContent = person.name;
  document.getElementById("interviewRole").textContent = person.role;
  document.getElementById("interviewPortrait").innerHTML = character(currentInterview, person.name, "50%", .82);
  const question = interviewStep === 0 ? interview.question : interview.suspicion;
  const answer = interviewStep === 0 ? interview.answer : interview.accusation;
  document.getElementById("interviewDialogue").innerHTML = `
    <div class="question-bubble"><small>BLANKA SE PTÁ</small><p>${question}</p></div>
    <div class="answer-bubble"><small>${person.name.toUpperCase()} ODPOVÍDÁ</small><p>${answer}</p></div>`;
  document.getElementById("interviewStep").textContent = `OTÁZKA ${interviewStep + 1} / 2`;
  document.getElementById("interviewNext").innerHTML = interviewStep === 0
    ? 'Další otázka <span>→</span>'
    : 'Ukončit výslech <span>✓</span>';
}

function advanceInterview() {
  if (interviewStep === 0) {
    interviewStep = 1;
    renderInterview();
    return;
  }
  interviewed.add(currentInterview);
  updateInterviewProgress();
  document.getElementById("interviewModal").classList.add("hidden");
  renderRoom(currentRoom);
}

function updateInterviewProgress() {
  const count = interviewed.size;
  document.getElementById("interviewCount").textContent = `${count} / 6`;
  document.getElementById("progressText").textContent = `${count} / 6 osob`;
  document.getElementById("interviewStatus").textContent = `${count} / 6 vyslechnuto`;
  document.getElementById("progressBar").style.width = `${count / 6 * 100}%`;
  const accusation = document.getElementById("accuseButton");
  accusation.disabled = count < 6;
  accusation.title = count < 6 ? "Nejdřív vyslechni všechny podezřelé" : "Obvinit podezřelého";
}

function updateRoomStatus(room) {
  const ids = clues[room].map(c => c.id);
  const foundHere = ids.filter(id => found.has(id)).length;
  document.getElementById("roomStatus").textContent = foundHere === ids.length ? "Prozkoumáno" : `${ids.length - foundHere} ${ids.length - foundHere === 1 ? "stopa" : "stopy"} zbývají`;
}

function openEvidence() {
  const panel = document.getElementById("evidencePanel");
  panel.classList.add("open");
  panel.setAttribute("aria-hidden","false");
  renderEvidence();
}
function closeEvidence() {
  const panel = document.getElementById("evidencePanel");
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden","true");
}
function renderEvidence() {
  const list = document.getElementById("cluesList");
  if (!found.size) {
    list.innerHTML = `<div class="clue-card empty">Zatím nemáš žádné důkazy.<br><strong>Prohlédni všechny klikací stopy.</strong></div>`;
    return;
  }
  list.innerHTML = "";
  Object.entries(clues).forEach(([room, items]) => {
    items.forEach(clue => {
      if (found.has(clue.id)) {
        list.insertAdjacentHTML("beforeend", `<article class="clue-card"><div class="clue-icon">${clue.icon}</div><div><strong>${clue.title}</strong><p>${clue.text}</p></div></article>`);
      }
    });
  });
}

function renderSuspects() {
  const container = document.getElementById("suspects");
  container.innerHTML = "";
  ["eliska","dominik","elisabeth","stepan","valca","jiri"].forEach(id => {
    const s = suspects[id];
    const button = document.createElement("button");
    button.className = "suspect-button";
    button.type = "button";
    button.innerHTML = `<div class="avatar">${character(id,s.name,"50%",.78)}</div><strong>${s.name}</strong>`;
    button.addEventListener("click", () => makeAccusation(id));
    container.appendChild(button);
  });
}

function makeAccusation(id) {
  document.getElementById("accusationModal").classList.add("hidden");
  const resultModal = document.getElementById("resultModal");
  resultModal.classList.remove("hidden");
  const person = suspects[id];
  if (id === "elisabeth") {
    document.getElementById("resultIcon").textContent = "🏆";
    document.getElementById("resultKicker").textContent = "PŘÍPAD VYŘEŠEN";
    document.getElementById("resultTitle").textContent = "Pachatelka: Elisabeth!";
    document.getElementById("resultText").textContent = "Správně. Elisabeth si postupně uzobávala linecké, perníčky i rohlíčky — a doufala, že podezření padne na někoho jiného.";
    document.getElementById("solution").classList.remove("hidden");
    document.getElementById("solution").innerHTML = `<strong>Jak se to dalo odhalit:</strong><ul>
      <li>Drobky vedou z kuchyně směrem k dětskému pokoji a na jednom je otisk malého prstu.</li>
      <li>Stolička u linky i Elisabethin rukáv mají stejný moučkový cukr.</li>
      <li>V herně jsou drobky lineckého u robota i marmeláda na panence.</li>
      <li>Elisabeth sama přizná, že „jen ochutnala malinký kousek“, a její vysvětlení o Anýskovi se mění.</li>
      <li>Ostatní podezřelí si navzájem odporují a ukazují na sebe, ale žádný důkaz nespojuje jejich stopy s cukrem na stoličce.</li>
    </ul>`;
  } else {
    document.getElementById("resultIcon").textContent = "🔍";
    document.getElementById("resultKicker").textContent = "CHYBNÁ OBVINĚNÍ";
    document.getElementById("resultTitle").textContent = `${person.name} to nebyl`;
    document.getElementById("resultText").textContent = "Tento člen rodiny má alibi, které drží. Případ je uzavřen — vrať se a najdi skutečný důkaz.";
    document.getElementById("solution").classList.add("hidden");
  }
}

document.querySelectorAll(".room-button").forEach(btn => btn.addEventListener("click", () => renderRoom(btn.dataset.room)));
document.getElementById("evidenceButton").addEventListener("click", openEvidence);
document.getElementById("footerEvidence").addEventListener("click", openEvidence);
document.getElementById("closeEvidence").addEventListener("click", closeEvidence);
document.querySelector(".drawer-backdrop").addEventListener("click", closeEvidence);
document.getElementById("closeClue").addEventListener("click", closeClue);
document.getElementById("clueDone").addEventListener("click", closeClue);
document.querySelector("#clueModal").addEventListener("click", event => {
  if (event.target.id === "clueModal") closeClue();
});
document.getElementById("closeInterview").addEventListener("click", () => document.getElementById("interviewModal").classList.add("hidden"));
document.getElementById("interviewNext").addEventListener("click", advanceInterview);
document.getElementById("interviewModal").addEventListener("click", event => {
  if (event.target.id === "interviewModal") document.getElementById("interviewModal").classList.add("hidden");
});
document.getElementById("accuseButton").addEventListener("click", () => {
  renderSuspects();
  document.getElementById("accusationModal").classList.remove("hidden");
});
document.querySelector("#accusationModal .modal-close").addEventListener("click", () => document.getElementById("accusationModal").classList.add("hidden"));
document.getElementById("restartButton").addEventListener("click", () => location.reload());
window.addEventListener("resize", () => {
  const illustration = document.querySelector(".room-illustration");
  if (illustration) {
    illustration.setAttribute(
      "preserveAspectRatio",
      window.matchMedia("(max-width: 650px)").matches ? "none" : "xMidYMid slice"
    );
  }
});

renderRoom("kitchen");
updateInterviewProgress();
startStory();
