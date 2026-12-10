(function(){
const P = '#222', S = '#888', BG = '#fff';
 
const gearsSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="32" r="16" fill="none" stroke="${P}" stroke-width="6" stroke-dasharray="5.5 4.5"/>
  <circle cx="24" cy="32" r="16" fill="none" stroke="${P}" stroke-width="3"/>
  <circle cx="24" cy="32" r="7" fill="none" stroke="${P}" stroke-width="2.5"/>
  <circle cx="24" cy="32" r="3" fill="${P}"/>
  <circle cx="43" cy="18" r="10" fill="none" stroke="${S}" stroke-width="4" stroke-dasharray="4 3.5"/>
  <circle cx="43" cy="18" r="10" fill="none" stroke="${S}" stroke-width="2.5"/>
  <circle cx="43" cy="18" r="4.5" fill="none" stroke="${S}" stroke-width="2"/>
  <circle cx="43" cy="18" r="2" fill="${S}"/>
</svg>`;
 
const stemSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="22" y="4" width="16" height="10" rx="3" fill="${P}"/>
  <circle cx="30" cy="9" r="3.5" fill="${BG}" stroke="${S}" stroke-width="1.5"/>
  <rect x="26" y="13" width="10" height="22" rx="2" fill="${S}" transform="rotate(-20 31 24)"/>
  <rect x="36" y="30" width="18" height="12" rx="3" fill="${P}"/>
  <circle cx="45" cy="36" r="4" fill="${BG}" stroke="${S}" stroke-width="1.5"/>
  <line x1="24" y1="7" x2="36" y2="7" stroke="${S}" stroke-width="1" stroke-linecap="round"/>
  <line x1="38" y1="33" x2="52" y2="33" stroke="${S}" stroke-width="1" stroke-linecap="round"/>
</svg>`;
 
const forkSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="27" y="2" width="6" height="12" rx="1.5" fill="${P}"/>
  <rect x="14" y="14" width="32" height="5" rx="1.5" fill="${P}"/>
  <rect x="15" y="19" width="7" height="18" rx="1.5" fill="${S}"/>
  <rect x="13" y="37" width="11" height="16" rx="2" fill="${P}"/>
  <rect x="38" y="19" width="7" height="18" rx="1.5" fill="${S}"/>
  <rect x="36" y="37" width="11" height="16" rx="2" fill="${P}"/>
  <path fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" d="M18 47 Q30 51 42 47"/>
  <rect x="13" y="53" width="34" height="3" rx="1.5" fill="${S}"/>
</svg>`;
 
const wheelSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="26" fill="none" stroke="${P}" stroke-width="4"/>
  <circle cx="30" cy="30" r="4" fill="${P}"/>
  <line x1="30" y1="26" x2="30" y2="11" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="30" y1="34" x2="30" y2="49" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="26" y1="28" x2="13" y2="21" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="34" y1="32" x2="47" y2="39" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="34" y1="28" x2="47" y2="21" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="26" y1="32" x2="13" y2="39" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="30" cy="4" r="2.5" fill="${S}"/>
  <circle cx="30" cy="56" r="2.5" fill="${S}"/>
  <circle cx="4" cy="21" r="2.5" fill="${S}"/>
  <circle cx="56" cy="39" r="2.5" fill="${S}"/>
  <circle cx="56" cy="21" r="2.5" fill="${S}"/>
  <circle cx="4" cy="39" r="2.5" fill="${S}"/>
</svg>`;
 
const crankSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="20" fill="none" stroke="${P}" stroke-width="4"/>
  <circle cx="30" cy="30" r="20" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="4 3.2"/>
  <circle cx="30" cy="30" r="8" fill="none" stroke="${P}" stroke-width="2.5"/>
  <circle cx="30" cy="30" r="4" fill="${P}"/>
  <rect x="28" y="28" width="8" height="24" rx="3" fill="${P}" transform="rotate(30 32 30)"/>
  <rect x="42" y="46" width="14" height="6" rx="2" fill="${S}" transform="rotate(30 49 49)"/>
</svg>`;
 
const frameSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="7" height="18" rx="2" fill="${P}"/>
  <rect x="12" y="10" width="30" height="5" rx="2" fill="${S}"/>
  <line x1="13" y1="22" x2="42" y2="48" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <rect x="38" y="14" width="5" height="35" rx="2" fill="${S}"/>
  <line x1="41" y1="16" x2="50" y2="48" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
  <line x1="41" y1="48" x2="50" y2="48" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="41" cy="48" r="5" fill="${P}"/>
  <circle cx="50" cy="48" r="4" fill="${S}" stroke="${P}" stroke-width="1.5"/>
  <circle cx="9" cy="26" r="4" fill="${S}" stroke="${P}" stroke-width="1.5"/>
</svg>`;
 
const handlebarSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <path d="M6 24 Q6 36 14 38" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <path d="M54 24 Q54 36 46 38" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <rect x="6" y="21" width="48" height="6" rx="3" fill="${P}"/>
  <rect x="24" y="18" width="12" height="12" rx="3" fill="${S}"/>
  <circle cx="30" cy="24" r="3" fill="${BG}" stroke="${P}" stroke-width="1.5"/>
  <rect x="4" y="21" width="8" height="6" rx="2" fill="${S}"/>
  <rect x="48" y="21" width="8" height="6" rx="2" fill="${S}"/>
</svg>`;
 
const saddleSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="24" y="38" width="12" height="18" rx="2" fill="${P}"/>
  <rect x="26" y="36" width="8" height="4" rx="1" fill="${S}"/>
  <path d="M10 28 Q10 20 30 20 Q50 20 50 28 Q50 34 30 36 Q10 34 10 28Z" fill="${P}"/>
  <path d="M14 28 Q14 23 30 23 Q46 23 46 28 Q46 32 30 33 Q14 32 14 28Z" fill="${S}"/>
  <rect x="27" y="6" width="6" height="16" rx="2" fill="${S}"/>
  <rect x="25" y="18" width="10" height="4" rx="1" fill="${P}"/>
</svg>`;
 
const pedalSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="26" width="44" height="10" rx="3" fill="${P}"/>
  <rect x="10" y="28" width="40" height="6" rx="2" fill="${S}"/>
  <rect x="14" y="20" width="8" height="6" rx="1.5" fill="${P}"/>
  <rect x="38" y="20" width="8" height="6" rx="1.5" fill="${P}"/>
  <rect x="14" y="36" width="8" height="6" rx="1.5" fill="${P}"/>
  <rect x="38" y="36" width="8" height="6" rx="1.5" fill="${P}"/>
  <rect x="27" y="10" width="6" height="16" rx="2" fill="${S}"/>
  <circle cx="30" cy="9" r="3" fill="${P}"/>
</svg>`;
 
const brakesSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="26" fill="none" stroke="${P}" stroke-width="3.5"/>
  <circle cx="30" cy="30" r="10" fill="none" stroke="${P}" stroke-width="2.5"/>
  <line x1="30" y1="20" x2="30" y2="7" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <line x1="39.6" y1="25" x2="51.4" y2="18.2" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <line x1="39.6" y1="35" x2="51.4" y2="41.8" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <line x1="30" y1="40" x2="30" y2="53" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <line x1="20.4" y1="35" x2="8.6" y2="41.8" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <line x1="20.4" y1="25" x2="8.6" y2="18.2" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="30" cy="30" r="5" fill="${BG}" stroke="${P}" stroke-width="2"/>
  <rect x="38" y="6" width="14" height="9" rx="2" fill="${S}"/>
  <rect x="40" y="8" width="10" height="5" rx="1" fill="${BG}" opacity="0.5"/>
</svg>`;
 
const hubsSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="27" width="52" height="6" rx="3" fill="${S}"/>
  <rect x="16" y="18" width="28" height="24" rx="5" fill="${P}"/>
  <rect x="11" y="21" width="9" height="18" rx="3" fill="${S}"/>
  <rect x="40" y="21" width="9" height="18" rx="3" fill="${S}"/>
  <rect x="16" y="29" width="28" height="2" rx="1" fill="${S}" opacity="0.5"/>
  <circle cx="13" cy="25" r="1.2" fill="${BG}"/>
  <circle cx="19" cy="25" r="1.2" fill="${BG}"/>
  <circle cx="13" cy="35" r="1.2" fill="${BG}"/>
  <circle cx="19" cy="35" r="1.2" fill="${BG}"/>
  <circle cx="41" cy="25" r="1.2" fill="${BG}"/>
  <circle cx="47" cy="25" r="1.2" fill="${BG}"/>
  <circle cx="41" cy="35" r="1.2" fill="${BG}"/>
  <circle cx="47" cy="35" r="1.2" fill="${BG}"/>
  <rect x="2" y="25" width="7" height="10" rx="2" fill="${P}"/>
  <rect x="51" y="25" width="7" height="10" rx="2" fill="${P}"/>
</svg>`;
 
const chainSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="20" width="12" height="8" rx="4" fill="none" stroke="${P}" stroke-width="2.5"/>
  <rect x="18" y="20" width="12" height="8" rx="4" fill="none" stroke="${S}" stroke-width="2.5" transform="rotate(90 24 24)"/>
  <rect x="26" y="20" width="12" height="8" rx="4" fill="none" stroke="${P}" stroke-width="2.5"/>
  <rect x="40" y="20" width="12" height="8" rx="4" fill="none" stroke="${S}" stroke-width="2.5" transform="rotate(90 46 24)"/>
  <rect x="4" y="32" width="12" height="8" rx="4" fill="none" stroke="${S}" stroke-width="2.5" transform="rotate(90 10 36)"/>
  <rect x="18" y="32" width="12" height="8" rx="4" fill="none" stroke="${P}" stroke-width="2.5"/>
  <rect x="32" y="32" width="12" height="8" rx="4" fill="none" stroke="${S}" stroke-width="2.5" transform="rotate(90 38 36)"/>
  <rect x="44" y="32" width="12" height="8" rx="4" fill="none" stroke="${P}" stroke-width="2.5"/>
</svg>`;
 
const cassetteSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <circle cx="30" cy="30" r="26" fill="none" stroke="${P}" stroke-width="5"/>
  <circle cx="30" cy="30" r="26" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="4 3.5"/>
  <circle cx="30" cy="30" r="18" fill="none" stroke="${P}" stroke-width="4"/>
  <circle cx="30" cy="30" r="18" fill="none" stroke="${S}" stroke-width="1.5" stroke-dasharray="3.5 3.2"/>
  <circle cx="30" cy="30" r="11" fill="none" stroke="${P}" stroke-width="3.5"/>
  <circle cx="30" cy="30" r="11" fill="none" stroke="${S}" stroke-width="1.5" stroke-dasharray="3 3"/>
  <circle cx="30" cy="30" r="5" fill="${P}"/>
  <circle cx="30" cy="30" r="3" fill="${BG}" stroke="${S}" stroke-width="1"/>
</svg>`;
 
const accessoriesSVG = `<svg viewBox="0 0 60 60" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
  <path d="M22 28 Q22 16 30 16 Q38 16 38 28 Z" fill="${P}"/>
  <rect x="20" y="27" width="20" height="4" rx="2" fill="${S}"/>
  <circle cx="30" cy="33" r="3" fill="${P}"/>
  <rect x="40" y="20" width="10" height="22" rx="3" fill="${S}"/>
  <rect x="42" y="16" width="6" height="6" rx="2" fill="${P}"/>
  <rect x="43" y="25" width="4" height="2" rx="1" fill="${BG}" opacity="0.5"/>
  <rect x="8" y="22" width="12" height="8" rx="3" fill="${S}"/>
  <path d="M20 24 L28 20 L28 30 L20 26 Z" fill="${P}"/>
</svg>`;


const tyreSVG = `<svg viewBox="0 0 60 60" width="32" height="32"><circle cx="30" cy="30" r="25" fill="none" stroke="${P}" stroke-width="6"/><circle cx="30" cy="30" r="25" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="4 2"/><circle cx="30" cy="30" r="18" fill="none" stroke="#ddd" stroke-width="1"/></svg>`;



const LIST=[{name:"Gears",c1:"#ff8c1a",c2:"#d9480f"},{name:"Stem",c1:"#00b4d8",c2:"#0077b6"},{name:"Fork",c1:"#6a994e",c2:"#386641"},{name:"Wheel",c1:"#3a6ff7",c2:"#1d3fbf"},{name:"Crank",c1:"#5e60ce",c2:"#3a0ca3"},{name:"Frame",c1:"#f15bb5",c2:"#c2187f"},{name:"Handle Bar",c1:"#1fb5a9",c2:"#0e7c86"},{name:"Seat Post & Saddle",c1:"#e9b000",c2:"#b07d00"},{name:"Pedals & Grips",c1:"#8ac926",c2:"#52a000"},{name:"Brakes",c1:"#ef233c",c2:"#a4161a"},{name:"Hubs",c1:"#a47148",c2:"#6f4518"},{name:"Chain",c1:"#6c8aa0",c2:"#34495e"},{name:"Cassette",c1:"#b5179e",c2:"#7209b7"},{name:"Tyres & Tubes",c1:"#5a6169",c2:"#212529"},{name:"Accessories",c1:"#ff6f61",c2:"#d6453a"}];
const ICONS={"Gears":gearsSVG,"Stem":stemSVG,"Fork":forkSVG,"Wheel":wheelSVG,"Crank":crankSVG,"Frame":frameSVG,"Handle Bar":handlebarSVG,"Seat Post & Saddle":saddleSVG,"Pedals & Grips":pedalSVG,"Brakes":brakesSVG,"Hubs":hubsSVG,"Chain":chainSVG,"Cassette":cassetteSVG,"Tyres & Tubes":tyreSVG,"Accessories":accessoriesSVG};
const RULES=[
 [/spoke protector|derailleur guard|multi tool/,"Accessories"],
 [/skewer/,"Hubs"],
 [/shifter|shift lever|shift\/brake/,"Gears"],
 [/brake pads|disc brake|brake machine|brake set|rotor|brakes|caliper/,"Brakes"],
 [/\bchain\b/,"Chain"],
 [/crank|bb set|bottom bracket/,"Crank"],
 [/cassette|freewheel/,"Cassette"],
 [/tyre|tire|inner tube|\btube/,"Tyres & Tubes"],
 [/\bstem\b/,"Stem"],
 [/fork/,"Fork"],
 [/handle ?bar/,"Handle Bar"],
 [/seat post|saddle|\bseat\b/,"Seat Post & Saddle"],
 [/pedal|grip/,"Pedals & Grips"],
 [/wheel|\brim\b/,"Wheel"],
 [/\bhub\b/,"Hubs"],
 [/\bframe\b/,"Frame"],
 [/gear set|gears set|derailleur|\bfd\b|\brd\b/,"Gears"]
];
function guess(n){const t=String(n).toLowerCase();for(const r of RULES){if(r[0].test(t))return r[1];}return "";}
function color(n){return LIST.find(c=>c.name===n)||{c1:"#9aa0a6",c2:"#5f6368"};}
window.CAT={list:LIST,icons:ICONS,guess:guess,color:color};
})();
