// Hand-drawn sketch of the Act 1 map, carried over from the first wiki.
const place=(x,y,n,c,shape)=>`<ellipse cx="${x}" cy="${y+26}" rx="52" ry="13" fill="#3f6b45"/>${shape}<text x="${x}" y="${y+62}" text-anchor="middle" font-size="21" font-weight="700" fill="#16301f">${n}</text>`;
const cost=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="19" fill="#fff"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#1b2432">${n}</text>`;
const map=`<svg viewBox="0 0 600 440" role="img" aria-label="Sketch of an Act 1 map: Zombie Kingdom, Skeleton Republic and Desert Tribes joined by roads marked with time costs, with a merchant, a farming spot and a river between them">
<path d="M0 0h600v440H0z" fill="#4f8fae"/><path d="M40 90Q90 20 230 38T470 30Q590 60 566 190T560 370Q470 430 330 408T80 400Q10 330 34 220z" fill="#a9cf8e"/><path d="M350 408Q330 300 420 262T566 215L560 370Q470 430 350 408z" fill="#f0d48c"/><path d="M300 34Q270 110 320 170T290 290 250 408" stroke="#4f8fae" stroke-width="15" fill="none"/>
<g stroke="#5b4a35" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round" fill="none"><path d="M130 140Q160 230 190 300"/><path d="M130 140Q290 170 455 125"/><path d="M190 300Q330 370 455 320"/><path d="M455 125Q500 220 455 320"/><path d="M130 140Q230 200 330 235"/><path d="M330 235L455 320"/></g>
${place(130,120,'Zombie Kingdom',0,'<path d="M88 145V88h14v12h12V78h32v22h12V88h14v57z" fill="#5d6b57"/><path d="M130 78h16v22h12V88h14v57h-42z" fill="#434f40"/><path d="M121 145v-22q9-12 18 0v22z" fill="#1d241c"/>')}
${place(455,100,'Skeleton Republic',0,'<path d="M455 40q30 0 30 30 0 16-10 22v14h-40V92q-10-6-10-22 0-30 30-30z" fill="#f4f1e6"/><circle cx="444" cy="72" r="8" fill="#26303c"/><circle cx="467" cy="72" r="8" fill="#26303c"/><path d="M410 126h90l-8-20h-74z" fill="#cfcab8"/>')}
${place(455,310,'Desert Tribes',0,'<path d="M455 248l62 86H393z" fill="#d9a94e"/><path d="M455 248l62 86h-46z" fill="#b5822f"/>')}
<path d="M168 318v-28l22-20 22 20v28z" fill="#b02a3c"/><path d="M190 270l22 20v28h-22z" fill="#7f1c2b"/><text x="190" y="348" text-anchor="middle" font-size="19" fill="#16301f">Merchant</text>
<path d="M314 249l32-32M314 217l32 32" stroke="#26303c" stroke-width="7" stroke-linecap="round"/><text x="352" y="278" text-anchor="middle" font-size="19" fill="#16301f">Farm gold</text>
${cost(150,218,10)}${cost(300,155,17)}${cost(320,346,14)}${cost(486,218,12)}${cost(228,196,8)}</svg>`;
export default map;
