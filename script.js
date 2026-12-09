const DB_HOST = "acchiappa-bersaglio-default-rtdb.europe-west1.firebasedatabase.app";
const FIREBASE_URL = "https://" + DB_HOST;

const canvasSfondo = document.getElementById("canvas-sfondo");
const ctxSfondo = canvasSfondo ? canvasSfondo.getContext("2d") : null;

const menu = document.getElementById("menu");
const btnTendina = document.getElementById("btn-tendina");
const menuTendina = document.getElementById("menu-tendina");

const voceClassifica = document.getElementById("voce-classifica");
const voceNegozio = document.getElementById("voce-negozio");
const voceArmadietto = document.getElementById("voce-armadietto");
const voceOpzioni = document.getElementById("voce-opzioni");
const voceObiettivi = document.getElementById("voce-obiettivi");

const schermataClassifica = document.getElementById("schermata-classifica");
const schermataNegozio = document.getElementById("schermata-negozio");
const schermataArmadietto = document.getElementById("schermata-armadietto");
const schermataOpzioni = document.getElementById("schermata-opzioni");
const schermataObiettivi = document.getElementById("schermata-obiettivi");
const areaGioco = document.getElementById("area-gioco");
const schermataGameOver = document.getElementById("game-over");

const btnGioca = document.getElementById("btn-gioca");
const btnChiudiClassifica = document.getElementById("btn-chiudi-classifica");
const btnChiudiNegozio = document.getElementById("btn-chiudi-negozio");
const btnChiudiArmadietto = document.getElementById("btn-chiudi-armadietto");
const btnChiudiOpzioni = document.getElementById("btn-chiudi-opzioni");
const btnChiudiObiettivi = document.getElementById("btn-chiudi-obiettivi");
const btnRiprova = document.getElementById("btn-riprova");
const btnMenu = document.getElementById("btn-menu");

const inputNome = document.getElementById("input-nome");
const testoRecordPersonale = document.getElementById("record-personale");
const testoMoneteMenu = document.getElementById("monete-menu");
const testoMoneteNegozio = document.getElementById("monete-negozio");
const testoTimerNegozio = document.getElementById("timer-negozio");
const testoTimerSfida = document.getElementById("timer-sfida");
const listaClassifica = document.getElementById("lista-classifica");
const listaNegozio = document.getElementById("lista-negozio");

const canvasAnteprima = document.getElementById("canvas-anteprima");
const ctxAnteprima = canvasAnteprima ? canvasAnteprima.getContext("2d") : null;
const badgeRaritaAnteprima = document.getElementById("badge-rarita-anteprima");

const selectColore = document.getElementById("select-colore");
const selectSkin = document.getElementById("select-skin");
const checkTouch = document.getElementById("check-touch");
const checkSuoni = document.getElementById("check-suoni");
const controlliTouch = document.getElementById("controlli-touch");
const listaObiettivi = document.getElementById("lista-obiettivi");
const conteggioObiettivi = document.getElementById("conteggio-obiettivi");
const notificaObiettivo = document.getElementById("notifica-obiettivo");
const testoNotifica = document.getElementById("testo-notifica");

const canvas = document.getElementById("gioco");
const ctx = canvas.getContext("2d");
const testoPunteggio = document.getElementById("punteggio");
const testoCombo = document.getElementById("stato-combo");
const testoPunteggioFinale = document.getElementById("punteggio-finale");
const testoMoneteGuadagnate = document.getElementById("monete-guadagnate");
const msgNuovoRecord = document.getElementById("msg-nuovo-record");
const testoNomeFinale = document.getElementById("nome-finale");
const testoPowerup = document.getElementById("stato-powerup");

const cubiSfondo = new Array();
if (canvasSfondo) {
    canvasSfondo.width = window.innerWidth;
    canvasSfondo.height = window.innerHeight;
    window.addEventListener("resize", () => {
        canvasSfondo.width = window.innerWidth;
        canvasSfondo.height = window.innerHeight;
    });
    const cols = new Array("#00ff00", "#ff3b3b", "#b300ff", "#ffd700", "#00ffff");
    for (let i = 0; i < 18; i++) {
        cubiSfondo.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            size: 12 + Math.random() * 12,
            vx: (Math.random() - 0.5) * 1.4,
            vy: (Math.random() - 0.5) * 1.4,
            col: cols.at(i % cols.length)
        });
    }
}
let audioCtx = null;
function riproduciSuono(tipo) {
    if (!suoniAttivi) return;
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const adesso = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (tipo === "punto") {
        const freqBase = 520 + (moltiplicatore - 1) * 110;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freqBase, adesso);
        osc.frequency.exponentialRampToValueAtTime(freqBase + 340, adesso + 0.09);
        gain.gain.setValueAtTime(0.15, adesso);
        gain.gain.exponentialRampToValueAtTime(0.01, adesso + 0.09);
        osc.start(adesso);
        osc.stop(adesso + 0.09);
    } else if (tipo === "bonus") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, adesso);
        osc.frequency.setValueAtTime(660, adesso + 0.08);
        gain.gain.setValueAtTime(0.18, adesso);
        gain.gain.exponentialRampToValueAtTime(0.01, adesso + 0.2);
        osc.start(adesso);
        osc.stop(adesso + 0.2);
    } else if (tipo === "scudo") {
        osc.type = "square";
        osc.frequency.setValueAtTime(300, adesso);
        osc.frequency.exponentialRampToValueAtTime(140, adesso + 0.15);
        gain.gain.setValueAtTime(0.15, adesso);
        gain.gain.exponentialRampToValueAtTime(0.01, adesso + 0.15);
        osc.start(adesso);
        osc.stop(adesso + 0.15);
    } else if (tipo === "vittoria") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523, adesso);
        osc.frequency.setValueAtTime(659, adesso + 0.09);
        osc.frequency.setValueAtTime(784, adesso + 0.18);
        gain.gain.setValueAtTime(0.18, adesso);
        gain.gain.exponentialRampToValueAtTime(0.01, adesso + 0.32);
        osc.start(adesso);
        osc.stop(adesso + 0.32);
    } else if (tipo === "gameover") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(320, adesso);
        osc.frequency.exponentialRampToValueAtTime(95, adesso + 0.45);
        gain.gain.setValueAtTime(0.18, adesso);
        gain.gain.exponentialRampToValueAtTime(0.01, adesso + 0.45);
        osc.start(adesso);
        osc.stop(adesso + 0.45);
    }
}

let nomeGiocatore = localStorage.getItem("nickname_gioco") || "";
if (inputNome) inputNome.value = nomeGiocatore;

let recordPersonale = parseInt(localStorage.getItem("record_personale") || "0", 10);
let monete = parseInt(localStorage.getItem("monete_gioco") || "0", 10);
let acquisti = JSON.parse(localStorage.getItem("acquisti_gioco") || '{"#00ff00":true,"#ff6600":true,"#3b5998":true,"nessuna":true,"opaco":true}');

let coloreGiocatore = localStorage.getItem("colore_gioco") || "#00ff00";
let skinGiocatore = localStorage.getItem("skin_gioco") || "opaco";
let mostraTouch = localStorage.getItem("touch_gioco") !== "false";
let suoniAttivi = localStorage.getItem("suoni_gioco") !== "false";
if (checkTouch) checkTouch.checked = mostraTouch;
if (checkSuoni) checkSuoni.checked = suoniAttivi;

const catalogoCompleto = new Array(
    { id: "cartone", tipo: "skin", rarita: "Comune", nome: "📦 Cartone", desc: "Kraft tratteggiato con nastro", prezzo: 15 },
    { id: "gelatina", tipo: "skin", rarita: "Comune", nome: "🍮 Gelatina", desc: "Semitrasparente ed elastica", prezzo: 18 },
    { id: "mattoncino", tipo: "skin", rarita: "Comune", nome: "🧱 Mattoncino", desc: "Texture a quadretti minimali", prezzo: 20 },
    { id: "#ffd700", tipo: "colore", rarita: "Comune", nome: "Colore Oro", desc: "Tinta unita giallo dorato", prezzo: 15 },
    { id: "8bit", tipo: "skin", rarita: "Rara", nome: "👾 8-Bit", desc: "Occhi squadrati retro console", prezzo: 30 },
    { id: "neon", tipo: "skin", rarita: "Rara", nome: "💡 Neon", desc: "Bordo luminoso e scia", prezzo: 35 },
    { id: "cintura", tipo: "skin", rarita: "Rara", nome: "🥋 Cintura Nera", desc: "Fascia che sventola", prezzo: 35 },
    { id: "bambu", tipo: "skin", rarita: "Rara", nome: "🎋 Legno / Bambù", desc: "Venature naturali e nodi", prezzo: 40 },
    { id: "#ff00ff", tipo: "colore", rarita: "Rara", nome: "Colore Fucsia", desc: "Viola elettrico brillante", prezzo: 25 },
    { id: "cyber", tipo: "skin", rarita: "Epica", nome: "🌐 Cyber / Glitch", desc: "Pixel a scatti e visore", prezzo: 55 },
    { id: "magma", tipo: "skin", rarita: "Epica", nome: "🌋 Magma", desc: "Crosta con crepe laviche", prezzo: 60 },
    { id: "fantasma", tipo: "skin", rarita: "Epica", nome: "👻 Fantasma", desc: "Coda ondulata semitrasparente", prezzo: 65 },
    { id: "inchiostro", tipo: "skin", rarita: "Epica", nome: "🖋️ Inchiostro", desc: "Contrasto B/N con schizzi", prezzo: 70 },
    { id: "naruto", tipo: "skin", rarita: "Epica", nome: "🍥 Fascia Naruto", desc: "Coprifronte + capelli biondi", prezzo: 65 },
    { id: "sasuke", tipo: "skin", rarita: "Epica", nome: "⚡ Visore Sasuke", desc: "Capelli corvini e Sharingan", prezzo: 70 },
    { id: "prisma", tipo: "skin", rarita: "Leggendaria", nome: "🌌 Prisma / Galassia", desc: "Stelle e colori cangianti", prezzo: 95 },
    { id: "mecha", tipo: "skin", rarita: "Leggendaria", nome: "🤖 Mecha / Nucleo", desc: "Armatura con cuore pulsante", prezzo: 100 },
    { id: "re", tipo: "skin", rarita: "Leggendaria", nome: "👑 Re / Corona", desc: "Corona dorata e scintille", prezzo: 110 },
    { id: "vortice", tipo: "skin", rarita: "Leggendaria", nome: "🌪️ Vortice / Tempesta", desc: "Energia rotante e fulmini", prezzo: 120 },
    { id: "babbo", tipo: "skin", rarita: "Leggendaria", nome: "🎅 Cappello di Babbo", desc: "Speciale Natalizia", prezzo: 90 }
);
function getNumeroGiorno() {
    const adesso = new Date();
    const mezzanotte = new Date(adesso.getFullYear(), adesso.getMonth(), adesso.getDate());
    return Math.floor(mezzanotte.getTime() / 86400000);
}

function aggiornaTimerMezzanotte() {
    const adesso = new Date();
    const prossima = new Date(adesso.getFullYear(), adesso.getMonth(), adesso.getDate() + 1);
    const diff = prossima - adesso;
    const ore = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const min = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const sec = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    const str = `${ore}:${min}:${sec}`;
    if (testoTimerNegozio) testoTimerNegozio.innerText = str;
    if (testoTimerSfida) testoTimerSfida.innerText = str;
}
setInterval(aggiornaTimerMezzanotte, 1000);
aggiornaTimerMezzanotte();

function getOfferteDelGiorno() {
    const giorno = getNumeroGiorno();
    const offerte = new Array();
    for (let i = 0; i < 4; i++) {
        const idx = (giorno * 4 + i * 5) % catalogoCompleto.length;
        offerte.push(catalogoCompleto.at(idx));
    }
    return offerte;
}

function aggiornaContatoriMenu() {
    if (testoRecordPersonale) testoRecordPersonale.innerText = recordPersonale;
    if (testoMoneteMenu) testoMoneteMenu.innerText = monete;
    if (testoMoneteNegozio) testoMoneteNegozio.innerText = monete;
}
aggiornaContatoriMenu();

function aggiornaSelettoriOpzioni() {
    const coloriDisponibili = new Array(
        { val: "#00ff00", label: "Verde Neon (Base)" },
        { val: "#ff6600", label: "Arancione (Base)" },
        { val: "#3b5998", label: "Blu Navy (Base)" },
        { val: "#ffd700", label: "Oro (Comune)" },
        { val: "#ff00ff", label: "Fucsia (Rara)" }
    );
    selectColore.innerHTML = coloriDisponibili
        .filter(c => c.val === "#3b5998" || (acquisti.hasOwnProperty(c.val) && acquisti[c.val]))
        .map(c => `<option value="${c.val}">${c.label}</option>`)
        .join("");
    selectColore.value = selectColore.querySelector(`option[value="${coloreGiocatore}"]`) ? coloreGiocatore : "#00ff00";

    const skinDisponibili = new Array(
        { val: "opaco", label: "Cubo Opaco (Base)" },
        { val: "nessuna", label: "Classico Semplice (Base)" },
        { val: "cartone", label: "📦 Cartone" },
        { val: "gelatina", label: "🍮 Gelatina" },
        { val: "mattoncino", label: "🧱 Mattoncino" },
        { val: "8bit", label: "👾 8-Bit" },
        { val: "neon", label: "💡 Neon" },
        { val: "cintura", label: "🥋 Cintura Nera" },
        { val: "bambu", label: "🎋 Legno / Bambù" },
        { val: "cyber", label: "🌐 Cyber / Glitch" },
        { val: "magma", label: "🌋 Magma" },
        { val: "fantasma", label: "👻 Fantasma" },
        { val: "inchiostro", label: "🖋️ Inchiostro" },
        { val: "naruto", label: "🍥 Fascia Naruto" },
        { val: "sasuke", label: "⚡ Visore Sasuke" },
        { val: "prisma", label: "🌌 Prisma / Galassia" },
        { val: "mecha", label: "🤖 Mecha / Nucleo" },
        { val: "re", label: "👑 Re / Corona" },
        { val: "vortice", label: "🌪️ Vortice / Tempesta" },
        { val: "babbo", label: "🎅 Cappello di Babbo" }
    );
    selectSkin.innerHTML = skinDisponibili
        .filter(s => acquisti.hasOwnProperty(s.val) && acquisti[s.val])
        .map(s => `<option value="${s.val}">${s.label}</option>`)
        .join("");
    selectSkin.value = acquisti[skinGiocatore] ? skinGiocatore : "opaco";
    aggiornaBadgeRarita();
}

function aggiornaBadgeRarita() {
    const item = catalogoCompleto.find(i => i.id === selectSkin.value);
    const rarita = item ? item.rarita : "Comune";
    if (badgeRaritaAnteprima) {
        badgeRaritaAnteprima.innerText = "Rarità: " + rarita;
        badgeRaritaAnteprima.className = "rarita-" + rarita.toLowerCase();
    }
}

selectColore.addEventListener("change", () => { coloreGiocatore = selectColore.value; });
selectSkin.addEventListener("change", () => {
    skinGiocatore = selectSkin.value;
    aggiornaBadgeRarita();
});

function applicaImpostazioni() {
    coloreGiocatore = selectColore.value || "#00ff00";
    skinGiocatore = selectSkin.value || "opaco";
    mostraTouch = checkTouch.checked;
    suoniAttivi = checkSuoni.checked;

    localStorage.setItem("colore_gioco", coloreGiocatore);
    localStorage.setItem("skin_gioco", skinGiocatore);
    localStorage.setItem("touch_gioco", mostraTouch);
    localStorage.setItem("suoni_gioco", suoniAttivi);

    if (mostraTouch) controlliTouch.classList.remove("nascosto");
    else controlliTouch.classList.add("nascosto");
}
aggiornaSelettoriOpzioni();
applicaImpostazioni();

function renderNegozio() {
    aggiornaContatoriMenu();
    const offerteOggi = getOfferteDelGiorno();
    listaNegozio.innerHTML = offerteOggi.map(item => {
        const posseduto = Boolean(acquisti[item.id]);
        const cl = "rarita-" + item.rarita.toLowerCase();
        const btn = posseduto
            ? `<button type="button" class="btn-comprato" disabled>Acquistato ✓</button>`
            : `<button type="button" class="btn-compra" onclick="compraArticolo('${item.id}')">🪙 ${item.prezzo}</button>`;
        return `<div class="articolo-negozio"><div class="info-articolo"><strong>${item.nome} <span class="${cl}" style="font-size:0.75rem;">[${item.rarita}]</span></strong><small>${item.desc}</small></div>${btn}</div>`;
    }).join("");
}

window.compraArticolo = function(id) {
    const item = catalogoCompleto.find(i => i.id === id);
    if (!item || acquisti[id]) return;
    if (monete >= item.prezzo) {
        monete -= item.prezzo;
        acquisti[id] = true;
        localStorage.setItem("monete_gioco", monete);
        localStorage.setItem("acquisti_gioco", JSON.stringify(acquisti));
        if (item.tipo === "colore") { coloreGiocatore = item.id; localStorage.setItem("colore_gioco", coloreGiocatore); }
        else if (item.tipo === "skin") { skinGiocatore = item.id; localStorage.setItem("skin_gioco", skinGiocatore); }
        riproduciSuono("vittoria");
        aggiornaSelettoriOpzioni();
        renderNegozio();
    } else {
        alert("Monete insufficienti!");
    }
};

let anteprimaAttiva = false;
function loopAnteprima() {
    if (!anteprimaAttiva || !ctxAnteprima) return;
    ctxAnteprima.clearRect(0, 0, 100, 100);
    const mock = { x: 28, y: 32, size: 44, scudo: false, dirX: 0, dirY: 0 };
    disegnaModelloGiocatore(ctxAnteprima, mock, coloreGiocatore, skinGiocatore, true);
    requestAnimationFrame(loopAnteprima);
}

btnTendina.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    menuTendina.classList.toggle("nascosto");
});
document.addEventListener("click", (e) => {
    if (!menuTendina.contains(e.target) && e.target !== btnTendina) menuTendina.classList.add("nascosto");
});

function apriSchermata(target) {
    menuTendina.classList.add("nascosto");
    menu.classList.add("nascosto");
    target.classList.remove("nascosto");
}
function tornaAlMenu() {
    anteprimaAttiva = false;
    schermataClassifica.classList.add("nascosto");
    schermataNegozio.classList.add("nascosto");
    schermataArmadietto.classList.add("nascosto");
    schermataOpzioni.classList.add("nascosto");
    schermataObiettivi.classList.add("nascosto");
    schermataGameOver.classList.add("nascosto");
    aggiornaContatoriMenu();
    menu.classList.remove("nascosto");
}

voceClassifica.addEventListener("click", () => { caricaClassifica(); apriSchermata(schermataClassifica); });
voceNegozio.addEventListener("click", () => { renderNegozio(); apriSchermata(schermataNegozio); });
voceArmadietto.addEventListener("click", () => {
    aggiornaSelettoriOpzioni();
    apriSchermata(schermataArmadietto);
    anteprimaAttiva = true;
    requestAnimationFrame(loopAnteprima);
});
voceOpzioni.addEventListener("click", () => { apriSchermata(schermataOpzioni); });
voceObiettivi.addEventListener("click", () => { aggiornaListaObiettiviUI(); apriSchermata(schermataObiettivi); });

btnChiudiClassifica.addEventListener("click", tornaAlMenu);
btnChiudiNegozio.addEventListener("click", tornaAlMenu);
btnChiudiObiettivi.addEventListener("click", tornaAlMenu);
btnChiudiArmadietto.addEventListener("click", () => { applicaImpostazioni(); tornaAlMenu(); });
btnChiudiOpzioni.addEventListener("click", () => { applicaImpostazioni(); tornaAlMenu(); });
const poolObiettiviGiornalieri = new Array(
    { id: "punti15", tipo: "puntiPartita", target: 15, titolo: "Riscaldamento", desc: "Raggiungi 15 punti in una partita", premio: 15 },
    { id: "punti35", tipo: "puntiPartita", target: 35, titolo: "Cacciatore Esperto", desc: "Raggiungi 35 punti in una partita", premio: 25 },
    { id: "punti60", tipo: "puntiPartita", target: 60, titolo: "Maestro dell'Arena", desc: "Raggiungi 60 punti in una partita", premio: 40 },
    { id: "combo3", tipo: "comboMax", target: 3, titolo: "Ritmico", desc: "Raggiungi un moltiplicatore Combo x3", premio: 20 },
    { id: "combo4", tipo: "comboMax", target: 4, titolo: "Furia Inarrestabile", desc: "Raggiungi il moltiplicatore massimo x4", premio: 30 },
    { id: "bonus4", tipo: "bonusOggi", target: 4, titolo: "Collezionista", desc: "Raccogli 4 potenziamenti oggi", premio: 15 },
    { id: "bonus10", tipo: "bonusOggi", target: 10, titolo: "Cacciatore di Bonus", desc: "Raccogli 10 potenziamenti oggi", premio: 25 },
    { id: "scudi2", tipo: "scudiOggi", target: 2, titolo: "Scudo Saldo", desc: "Parati da 2 nemici con lo scudo oggi", premio: 20 },
    { id: "totali50", tipo: "puntiTotaliOggi", target: 50, titolo: "Maratoneta", desc: "Accumula 50 punti totali oggi", premio: 20 },
    { id: "totali120", tipo: "puntiTotaliOggi", target: 120, titolo: "Instancabile", desc: "Accumula 120 punti totali oggi", premio: 35 }
);

function getObiettiviDelGiorno() {
    const giorno = getNumeroGiorno();
    const lista = new Array();
    for (let i = 0; i < 4; i++) {
        const idx = (giorno * 3 + i * 2) % poolObiettiviGiornalieri.length;
        lista.push(poolObiettiviGiornalieri.at(idx));
    }
    return lista;
}

function getDatiObiettiviOggi() {
    const oggi = getNumeroGiorno();
    let dati = JSON.parse(localStorage.getItem("obiettivi_giorno_v2") || "{}");
    if (dati.giorno !== oggi) {
        dati = { giorno: oggi, progressi: {}, completati: {} };
        localStorage.setItem("obiettivi_giorno_v2", JSON.stringify(dati));
    }
    return dati;
}

let timerNotifica = null;
function mostraNotifica(messaggio) {
    testoNotifica.innerText = messaggio;
    riproduciSuono("vittoria");
    notificaObiettivo.classList.remove("nascosto");
    clearTimeout(timerNotifica);
    timerNotifica = setTimeout(() => { notificaObiettivo.classList.add("nascosto"); }, 3500);
}

function registraProgressoObiettivi(tipoEvento, valore) {
    const oggiList = getObiettiviDelGiorno();
    const dati = getDatiObiettiviOggi();
    let mod = false;
    for (let obj of oggiList) {
        if (dati.completati[obj.id] || obj.tipo !== tipoEvento) continue;
        const att = dati.progressi[obj.id] || 0;
        const nuovo = (tipoEvento === "puntiPartita" || tipoEvento === "comboMax") ? Math.max(att, valore) : att + valore;
        if (nuovo !== att) { dati.progressi[obj.id] = Math.min(nuovo, obj.target); mod = true; }
        if (dati.progressi[obj.id] >= obj.target) {
            dati.completati[obj.id] = true;
            monete += obj.premio;
            localStorage.setItem("monete_gioco", monete);
            mostraNotifica(`${obj.titolo} (+${obj.premio} 🪙)`);
            mod = true;
        }
    }
    if (mod) localStorage.setItem("obiettivi_giorno_v2", JSON.stringify(dati));
}

function aggiornaListaObiettiviUI() {
    const oggiList = getObiettiviDelGiorno();
    const dati = getDatiObiettiviOggi();
    let finiti = 0;
    const righe = new Array();
    for (let obj of oggiList) {
        const ok = Boolean(dati.completati[obj.id]);
        const prog = dati.progressi[obj.id] || 0;
        if (ok) finiti++;
        const ic = ok ? "✅" : "🎯";
        const cl = ok ? "riga-obiettivo sbloccato" : "riga-obiettivo";
        const st = ok ? "Completato!" : `${prog}/${obj.target}`;
        righe.push(`<li class="${cl}"><div><strong>${ic} ${obj.titolo}</strong><br><small style="color:#aaaaaa;">${obj.desc} (${st})</small></div><span class="premio-badge">+${obj.premio} 🪙</span></li>`);
    }
    listaObiettivi.innerHTML = righe.join("");
    conteggioObiettivi.innerText = finiti + "/" + oggiList.length;
}

async function caricaClassifica() {
    try {
        const res = await fetch(`${FIREBASE_URL}/punteggi.json?t=${Date.now()}`);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const dati = await res.json();
        if (!dati) { listaClassifica.innerHTML = "<li>Nessun punteggio ancora!</li>"; return; }
        const migliori = {};
        for (let r of Object.values(dati)) {
            if (!r || !r.nome) continue;
            const id = r.nome.trim().toLowerCase();
            if (!migliori[id] || r.punti > migliori[id].punti) migliori[id] = { nome: r.nome.trim(), punti: r.punti };
        }
        const lista = Object.values(migliori).sort((a, b) => b.punti - a.punti).slice(0, 15);
        listaClassifica.innerHTML = lista.map(r => `<li><strong>${r.nome}</strong>: ${r.punti} pt</li>`).join("");
    } catch (e) {
        listaClassifica.innerHTML = "<li>Errore caricamento classifica</li>";
    }
}

async function salvaPunteggioOnline(nome, punteggio) {
    if (punteggio === 0) return;
    const nomePulito = nome.trim();
    const filtro = new RegExp("[^a-z0-9_-]", "g");
    const chiave = nomePulito.toLowerCase().replace(filtro, "_");
    try {
        const res = await fetch(`${FIREBASE_URL}/punteggi/${chiave}.json?t=${Date.now()}`);
        const rec = await res.json();
        if (!rec || punteggio > rec.punti) {
            await fetch(`${FIREBASE_URL}/punteggi/${chiave}.json`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nome: nomePulito, punti: punteggio, data: Date.now() })
            });
        }
    } catch (e) { console.error(e); }
}
let punti = 0;
let giocoAttivo = false;
let ultimoFrame = 0;
let shakeTempo = 0;
let comboAttuale = 0;
let moltiplicatore = 1;
let ultimoBersaglioPreso = 0;
const TEMPO_MAX_COMBO = 2800;

let giocatore = { x: 270, y: 270, size: 20, vel: 5.5, scudo: false, dirX: 0, dirY: 0 };
let bersaglio = { x: 140, y: 140, size: 20 };
let powerup = null;
let timerVelocita = null;
let timerCongela = null;
let nemiciCongelati = false;
let intervalloSpawn = null;

let nemici = new Array();
let particelle = new Array();
let scie = new Array();
let tasti = {};

window.addEventListener("keydown", e => { tasti[e.key] = true; });
window.addEventListener("keyup", e => { tasti[e.key] = false; });

function collegaTastoTouch(idBtn, freccia) {
    const btn = document.getElementById(idBtn);
    if (!btn) return;
    const premi = (e) => { if (e.cancelable) e.preventDefault(); tasti[freccia] = true; };
    const rilascia = (e) => { if (e.cancelable) e.preventDefault(); tasti[freccia] = false; };
    btn.addEventListener("touchstart", premi, { passive: false });
    btn.addEventListener("touchend", rilascia, { passive: false });
    btn.addEventListener("touchcancel", rilascia, { passive: false });
    btn.addEventListener("mousedown", premi);
    btn.addEventListener("mouseup", rilascia);
    btn.addEventListener("mouseleave", rilascia);
    btn.addEventListener("contextmenu", e => e.preventDefault());
}
collegaTastoTouch("btn-su", "ArrowUp");
collegaTastoTouch("btn-giu", "ArrowDown");
collegaTastoTouch("btn-sinistra", "ArrowLeft");
collegaTastoTouch("btn-destra", "ArrowRight");

function creaEsplosione(cx, cy, col, qta) {
    for (let i = 0; i < qta; i++) {
        const ang = Math.random() * Math.PI * 2;
        const vel = 1.5 + Math.random() * 4;
        particelle.push({ x: cx, y: cy, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, size: 3 + Math.random() * 4, col: col, vita: 1.0 });
    }
}

function trovaAngoloSicuro() {
    const angoli = new Array(
        { x: 15, y: 15, vx: 2.8, vy: 2.3 },
        { x: 525, y: 15, vx: -2.6, vy: 2.7 },
        { x: 15, y: 525, vx: 2.7, vy: -2.5 },
        { x: 525, y: 525, vx: -2.8, vy: -2.4 }
    );
    let best = angoli.at(0);
    let maxD = -1;
    for (let a of angoli) {
        const d = Math.hypot(a.x - giocatore.x, a.y - giocatore.y);
        if (d > maxD) { maxD = d; best = a; }
    }
    return best;
}

function aggiungiUnNemico() {
    if (nemici.length >= 9) return;
    const spawn = trovaAngoloSicuro();
    const cat = new Array("standard", "velocista", "inseguitore");
    const tipo = cat.at(nemici.length % 3);
    let size = 20;
    let molt = 1 + Math.min(punti * 0.005, 0.4);
    if (tipo === "velocista") { size = 15; molt *= 1.3; }
    else if (tipo === "inseguitore") { size = 19; molt *= 0.95; }
    nemici.push({ x: spawn.x, y: spawn.y, size: size, vx: spawn.vx * molt, vy: spawn.vy * molt, tipo: tipo });
}

function aggiornaTestoStato() {
    const st = new Array();
    if (giocatore.scudo) st.push("SCUDO");
    if (giocatore.vel > 5.5) st.push("VELOCITÀ");
    if (nemiciCongelati) st.push("CONGELA");
    testoPowerup.innerText = st.length === 0 ? "Nessuno" : st.join(" + ");
    testoPowerup.style.color = st.length === 0 ? "#aaaaaa" : "#00ffff";
}

function generaPowerup() {
    if (!giocoAttivo || powerup !== null) return;
    const tipi = new Array("scudo", "velocita", "congela");
    powerup = { x: Math.floor(Math.random() * (canvas.width - 16)), y: Math.floor(Math.random() * (canvas.height - 16)), size: 16, tipo: tipi.at(Math.floor(Math.random() * tipi.length)) };
}

function attivaPowerup(tipo) {
    riproduciSuono("bonus");
    registraProgressoObiettivi("bonusOggi", 1);
    if (tipo === "scudo") giocatore.scudo = true;
    else if (tipo === "velocita") {
        if (timerVelocita) clearTimeout(timerVelocita);
        giocatore.vel = 8.8;
        timerVelocita = setTimeout(() => { giocatore.vel = 5.5; timerVelocita = null; aggiornaTestoStato(); }, 5000);
    } else if (tipo === "congela") {
        if (timerCongela) clearTimeout(timerCongela);
        nemiciCongelati = true;
        timerCongela = setTimeout(() => { nemiciCongelati = false; timerCongela = null; aggiornaTestoStato(); }, 4000);
    }
    aggiornaTestoStato();
}

function avviaPartita() {
    applicaImpostazioni();
    nomeGiocatore = inputNome.value.trim() || "Ospite";
    localStorage.setItem("nickname_gioco", nomeGiocatore);
    punti = 0;
    testoPunteggio.innerText = punti;
    comboAttuale = 0;
    moltiplicatore = 1;
    ultimoBersaglioPreso = 0;
    testoCombo.innerText = "x1 (0/3)";
    testoCombo.className = "combo-off";
    giocatore = { x: 270, y: 270, size: 20, vel: 5.5, scudo: false, dirX: 0, dirY: 0 };
    powerup = null;
    nemiciCongelati = false;
    particelle = new Array();
    scie = new Array();
    shakeTempo = 0;
    if (timerVelocita) clearTimeout(timerVelocita);
    if (timerCongela) clearTimeout(timerCongela);
    if (intervalloSpawn) clearInterval(intervalloSpawn);
    timerVelocita = null;
    timerCongela = null;
    aggiornaTestoStato();
    tasti = {};
    nemici = new Array();
    aggiungiUnNemico();
    intervalloSpawn = setInterval(generaPowerup, 7000);
    menu.classList.add("nascosto");
    schermataGameOver.classList.add("nascosto");
    areaGioco.classList.remove("nascosto");
    giocoAttivo = true;
    ultimoFrame = performance.now();
    requestAnimationFrame(loop);
}

function finePartita() {
    riproduciSuono("gameover");
    giocoAttivo = false;
    tasti = {};
    if (intervalloSpawn) clearInterval(intervalloSpawn);
    if (timerVelocita) clearTimeout(timerVelocita);
    if (timerCongela) clearTimeout(timerCongela);
    monete += punti;
    localStorage.setItem("monete_gioco", monete);
    registraProgressoObiettivi("puntiTotaliOggi", punti);
    if (punti > recordPersonale) {
        recordPersonale = punti;
        localStorage.setItem("record_personale", recordPersonale);
        msgNuovoRecord.classList.remove("nascosto");
    } else msgNuovoRecord.classList.add("nascosto");
    testoNomeFinale.innerText = nomeGiocatore;
    testoPunteggioFinale.innerText = punti;
    testoMoneteGuadagnate.innerText = punti;
    areaGioco.classList.add("nascosto");
    schermataGameOver.classList.remove("nascosto");
    salvaPunteggioOnline(nomeGiocatore, punti);
}

btnGioca.addEventListener("click", avviaPartita);
btnRiprova.addEventListener("click", avviaPartita);
btnMenu.addEventListener("click", tornaAlMenu);

function controllaCollisione(a, b) {
    return a.x < b.x + b.size && a.x + a.size > b.x && a.y < b.y + b.size && a.y + a.size > b.y;
}

function aggiorna(dt) {
    const passo = giocatore.vel * dt;
    giocatore.dirX = 0;
    giocatore.dirY = 0;
    if (tasti.ArrowUp && giocatore.y > 0) { giocatore.y = Math.max(0, giocatore.y - passo); giocatore.dirY = -1; }
    if (tasti.ArrowDown && giocatore.y < canvas.height - giocatore.size) { giocatore.y = Math.min(canvas.height - giocatore.size, giocatore.y + passo); giocatore.dirY = 1; }
    if (tasti.ArrowLeft && giocatore.x > 0) { giocatore.x = Math.max(0, giocatore.x - passo); giocatore.dirX = -1; }
    if (tasti.ArrowRight && giocatore.x < canvas.width - giocatore.size) { giocatore.x = Math.min(canvas.width - giocatore.size, giocatore.x + passo); giocatore.dirX = 1; }

    if ((giocatore.dirX !== 0 || giocatore.dirY !== 0) && (skinGiocatore === "neon" || skinGiocatore === "re" || skinGiocatore === "inchiostro" || skinGiocatore === "prisma")) {
        scie.push({ x: giocatore.x + 4, y: giocatore.y + 4, size: giocatore.size - 8, col: skinGiocatore === "re" ? "#ffd700" : (skinGiocatore === "inchiostro" ? "#ffffff" : coloreGiocatore), vita: 1.0 });
    }

    if (comboAttuale > 0 && performance.now() - ultimoBersaglioPreso > TEMPO_MAX_COMBO) {
        comboAttuale = 0; moltiplicatore = 1;
        testoCombo.innerText = "x1 (0/3)"; testoCombo.className = "combo-off";
    }

    if (controllaCollisione(giocatore, bersaglio)) {
        const adesso = performance.now();
        comboAttuale = (adesso - ultimoBersaglioPreso <= TEMPO_MAX_COMBO) ? comboAttuale + 1 : 1;
        ultimoBersaglioPreso = adesso;
        moltiplicatore = Math.min(4, 1 + Math.floor(comboAttuale / 3));
        punti += moltiplicatore;
        riproduciSuono("punto");
        creaEsplosione(bersaglio.x + 10, bersaglio.y + 10, "#ff3b3b", 12);
        testoPunteggio.innerText = punti;
        if (moltiplicatore > 1) { testoCombo.innerText = `🔥 x${moltiplicatore} (${comboAttuale})`; testoCombo.className = "combo-on"; }
        else { testoCombo.innerText = `x1 (${comboAttuale}/3)`; testoCombo.className = "combo-off"; }
        bersaglio.x = Math.floor(Math.random() * (canvas.width - bersaglio.size));
        bersaglio.y = Math.floor(Math.random() * (canvas.height - bersaglio.size));
        registraProgressoObiettivi("puntiPartita", punti);
        registraProgressoObiettivi("comboMax", moltiplicatore);
        const attesi = Math.min(9, 1 + Math.floor(punti / 6));
        while (nemici.length < attesi) aggiungiUnNemico();
    }

    if (powerup && controllaCollisione(giocatore, powerup)) {
        const tp = powerup.tipo;
        creaEsplosione(powerup.x + 8, powerup.y + 8, "#00ffff", 14);
        powerup = null;
        attivaPowerup(tp);
    }

    for (let n of nemici) {
        if (!nemiciCongelati) {
            if (n.tipo === "inseguitore") {
                const dx = giocatore.x - n.x; const dy = giocatore.y - n.y;
                const d = Math.hypot(dx, dy) || 1;
                n.vx += (dx / d) * 0.04 * dt; n.vy += (dy / d) * 0.04 * dt;
                const va = Math.hypot(n.vx, n.vy);
                if (va > 3.2) { n.vx = (n.vx / va) * 3.2; n.vy = (n.vy / va) * 3.2; }
            }
            n.x += n.vx * dt; n.y += n.vy * dt;
            if (n.x <= 0) { n.x = 0; n.vx *= -1; }
            if (n.x >= canvas.width - n.size) { n.x = canvas.width - n.size; n.vx *= -1; }
if (n.y <= 0) { n.y = 0; n.vy *= -1; }
if (n.y >= canvas.height - n.size) { n.y = canvas.height - n.size; n.vy *= -1; }
}
if (controllaCollisione(giocatore, n)) {
if (giocatore.scudo) {
giocatore.scudo = false; riproduciSuono("scudo"); shakeTempo = 12;
creaEsplosione(giocatore.x + 10, giocatore.y + 10, "#00ffff", 18);
registraProgressoObiettivi("scudiOggi", 1);
const safe = trovaAngoloSicuro(); n.x = safe.x; n.y = safe.y;
aggiornaTestoStato();
} else { finePartita(); return; }
}
}
for (let i = particelle.length - 1; i >= 0; i--) {
const pt = particelle.at(i); pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vita -= 0.04 * dt;
if (pt.vita <= 0) particelle.splice(i, 1);
}
for (let i = scie.length - 1; i >= 0; i--) {
const sc = scie.at(i); sc.vita -= 0.08 * dt;
if (sc.vita <= 0) scie.splice(i, 1);
}
}function disegnaCorpoSkin(c, x, y, s, p, colBase, skin, t, ox, oy) {
    if (skin === "gelatina") {
        c.globalAlpha = 0.72;
        const sq = Math.sin(t * 2) * (s * 0.06);
        c.fillStyle = p.scudo ? "#00ffff" : colBase;
        c.fillRect(x - sq / 2, y + sq, s + sq, s - sq);
    } else if (skin === "fantasma") {
        c.globalAlpha = 0.78;
        c.fillStyle = p.scudo ? "#00ffff" : "#d9f2ff";
        c.fillRect(x, y, s, s * 0.8);
        for (let i = 0; i < 3; i++) {
            const w = Math.sin(t * 3 + i) * (s * 0.08);
            c.fillRect(x + i * (s / 3), y + s * 0.75 + w, s / 3, s * 0.25);
        }
        c.fillStyle = "#000000";
        c.fillRect(x + s * 0.22, y + s * 0.25, s * 0.16, s * 0.22);
        c.fillRect(x + s * 0.62, y + s * 0.25, s * 0.16, s * 0.22);
    } else if (skin === "prisma") {
        const hue = (performance.now() * 0.1) % 360;
        c.shadowBlur = 12; c.shadowColor = `hsl(${hue}, 100%, 60%)`;
        c.fillStyle = `hsl(${hue}, 85%, 55%)`; c.fillRect(x, y, s, s);
        c.fillStyle = "#ffffff";
        c.fillRect(x + s * 0.25, y + s * 0.25, 2, 2);
        c.fillRect(x + s * 0.7, y + s * 0.6, 2, 2);
    } else if (skin === "magma") {
        c.fillStyle = "#2b1108"; c.fillRect(x, y, s, s);
        const pulse = 0.5 + 0.5 * Math.sin(t * 3);
        c.strokeStyle = `rgba(255, ${Math.floor(80 + pulse * 100)}, 0, 1)`;
        c.lineWidth = 2; c.beginPath();
        c.moveTo(x + 2, y + 2); c.lineTo(x + s * 0.5, y + s * 0.5); c.lineTo(x + s - 2, y + s * 0.3);
        c.moveTo(x + s * 0.5, y + s * 0.5); c.lineTo(x + s * 0.3, y + s - 2); c.stroke();
    } else if (skin === "neon") {
        c.fillStyle = "#111111"; c.fillRect(x, y, s, s);
        c.shadowBlur = 10; c.shadowColor = colBase;
        c.strokeStyle = p.scudo ? "#00ffff" : colBase;
        c.lineWidth = 2.5; c.strokeRect(x + 1, y + 1, s - 2, s - 2);
    } else if (skin === "cartone") {
        c.fillStyle = "#c19a6b"; c.fillRect(x, y, s, s);
        c.setLineDash(new Array(3, 2)); c.strokeStyle = "#6e4720";
        c.strokeRect(x + 1, y + 1, s - 2, s - 2); c.setLineDash(new Array());
        c.fillStyle = "#e6cfa3"; c.fillRect(x + s * 0.6, y - 2, s * 0.3, 5);
    } else if (skin === "mattoncino") {
        c.fillStyle = colBase === "#00ff00" ? "#b22222" : colBase; c.fillRect(x, y, s, s);
        c.strokeStyle = "#cccccc"; c.lineWidth = 1; c.beginPath();
        c.moveTo(x, y + s * 0.5); c.lineTo(x + s, y + s * 0.5);
        c.moveTo(x + s * 0.5, y); c.lineTo(x + s * 0.5, y + s * 0.5); c.stroke();
    } else if (skin === "bambu") {
        c.fillStyle = "#6b8e23"; c.fillRect(x, y, s, s);
        c.fillStyle = "#3b5311"; c.fillRect(x, y + s * 0.3, s, 2); c.fillRect(x, y + s * 0.7, s, 2);
    } else if (skin === "cintura") {
        c.fillStyle = "#1a1a1a"; c.fillRect(x, y, s, s);
        c.fillStyle = "#ffffff"; c.fillRect(x, y + s * 0.55, s, s * 0.16);
        const flap = Math.sin(t * 4) * 3; c.fillRect(x - 4, y + s * 0.55 + flap, 5, 3);
    } else if (skin === "inchiostro") {
        c.fillStyle = "#ffffff"; c.fillRect(x, y, s, s);
        c.strokeStyle = "#000000"; c.lineWidth = 2.5; c.strokeRect(x, y, s, s);
        c.fillStyle = "#000000";
        c.fillRect(x + s * 0.25 + ox, y + s * 0.35 + oy, 3, 4);
        c.fillRect(x + s * 0.65 + ox, y + s * 0.35 + oy, 3, 4);
    } else if (skin === "cyber") {
        c.fillStyle = "#0d1b2a"; c.fillRect(x, y, s, s);
        const gx = Math.random() > 0.85 ? (Math.random() - 0.5) * 4 : 0;
        c.fillStyle = "#00ffff"; c.fillRect(x + 2 + gx, y + s * 0.3, s - 4, s * 0.2);
        c.fillStyle = "#ff0055"; c.fillRect(x + s * 0.2, y + s * 0.7, s * 0.4, 2);
    } else if (skin === "mecha") {
        c.fillStyle = "#708090"; c.fillRect(x, y, s, s);
        c.strokeStyle = "#2f4f4f"; c.lineWidth = 2; c.strokeRect(x + 2, y + 2, s - 4, s - 4);
        c.fillStyle = "#00ffff"; c.beginPath(); c.arc(x + s / 2, y + s / 2, s * 0.18, 0, Math.PI * 2); c.fill();
    } else if (skin === "vortice") {
        c.fillStyle = "#190033"; c.fillRect(x, y, s, s);
        c.strokeStyle = "#00e5ff"; c.lineWidth = 2; c.beginPath();
        c.arc(x + s / 2, y + s / 2, s * 0.3, t * 2, t * 2 + Math.PI * 1.4); c.stroke();
    } else {
        c.fillStyle = p.scudo ? "#00ffff" : colBase;
        c.fillRect(x, y, s, s);
    }
}
function disegnaModelloGiocatore(c, p, colBase, skin, isAnteprima) {
    const t = performance.now() * 0.005;
    const x = p.x;
    const y = p.y;
    const s = p.size;
    const ox = isAnteprima ? Math.sin(t) * 2 : (p.dirX || 0) * 1.5;
    const oy = isAnteprima ? Math.cos(t) * 1.5 : (p.dirY || 0) * 1.5;

    c.save();
    disegnaCorpoSkin(c, x, y, s, p, colBase, skin, t, ox, oy);

    if (skin === "opaco") {
        c.fillStyle = "#ffffff";
        c.fillRect(x + s * 0.22 + ox, y + s * 0.32 + oy, s * 0.18, s * 0.18);
        c.fillRect(x + s * 0.6 + ox, y + s * 0.32 + oy, s * 0.18, s * 0.18);
        c.fillStyle = "#000000";
        c.fillRect(x + s * 0.27 + ox, y + s * 0.37 + oy, s * 0.08, s * 0.08);
        c.fillRect(x + s * 0.65 + ox, y + s * 0.37 + oy, s * 0.08, s * 0.08);
    } else if (skin === "8bit") {
        c.fillStyle = "#000000";
        c.fillRect(x + s * 0.2, y + s * 0.3, s * 0.2, s * 0.2);
        c.fillRect(x + s * 0.6, y + s * 0.3, s * 0.2, s * 0.2);
        c.fillStyle = "#ffffff";
        c.fillRect(x + s * 0.22, y + s * 0.32, s * 0.08, s * 0.08);
        c.fillRect(x + s * 0.62, y + s * 0.32, s * 0.08, s * 0.08);
    }

    if (skin === "re") {
        c.fillStyle = "#ffd700"; c.beginPath();
        c.moveTo(x + 2, y); c.lineTo(x + 2, y - s * 0.35); c.lineTo(x + s * 0.3, y - s * 0.15);
        c.lineTo(x + s * 0.5, y - s * 0.4); c.lineTo(x + s * 0.7, y - s * 0.15);
        c.lineTo(x + s - 2, y - s * 0.35); c.lineTo(x + s - 2, y); c.closePath(); c.fill();
    } else if (skin === "naruto") {
        c.fillStyle = "#ffdd00"; c.beginPath();
        c.moveTo(x - 2, y - 2); c.lineTo(x + s * 0.25, y - s * 0.45); c.lineTo(x + s * 0.5, y - s * 0.2);
        c.lineTo(x + s * 0.75, y - s * 0.45); c.lineTo(x + s + 2, y - 2); c.closePath(); c.fill();
        c.fillStyle = "#1a3c8a"; c.fillRect(x - 1, y - 2, s + 2, s * 0.22);
        c.fillStyle = "#d9d9d9"; c.fillRect(x + s * 0.2, y - 1, s * 0.6, s * 0.14);
    } else if (skin === "sasuke") {
        c.fillStyle = "#111122"; c.beginPath();
        c.moveTo(x - 3, y + 2); c.lineTo(x + s * 0.2, y - s * 0.45); c.lineTo(x + s * 0.5, y - s * 0.2);
        c.lineTo(x + s * 0.8, y - s * 0.45); c.lineTo(x + s + 3, y + 2); c.closePath(); c.fill();
        c.fillStyle = "#ff1a1a";
        c.fillRect(x + s * 0.22, y + s * 0.35, s * 0.15, s * 0.15);
        c.fillRect(x + s * 0.63, y + s * 0.35, s * 0.15, s * 0.15);
    } else if (skin === "babbo") {
        c.fillStyle = "#ff1a1a"; c.beginPath();
        c.moveTo(x, y); c.lineTo(x + s, y); c.lineTo(x + s / 2, y - s * 0.55); c.closePath(); c.fill();
        c.fillStyle = "#ffffff"; c.fillRect(x - 1, y - 3, s + 2, 4);
        c.beginPath(); c.arc(x + s / 2, y - s * 0.6, 3, 0, Math.PI * 2); c.fill();
    }

    c.restore();
}

function disegna() {
    ctx.save();
    if (shakeTempo > 0) {
        ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
        shakeTempo--;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let sc of scie) {
        ctx.globalAlpha = sc.vita * 0.45;
        ctx.fillStyle = sc.col;
        ctx.fillRect(sc.x, sc.y, sc.size, sc.size);
    }
    ctx.globalAlpha = 1;

    disegnaModelloGiocatore(ctx, giocatore, coloreGiocatore, skinGiocatore, false);

    const pulse = Math.sin(performance.now() * 0.008) * 1.5;
    ctx.fillStyle = "#ff3b3b";
    ctx.fillRect(bersaglio.x - pulse / 2, bersaglio.y - pulse / 2, bersaglio.size + pulse, bersaglio.size + pulse);

    if (powerup) {
        if (powerup.tipo === "scudo") ctx.fillStyle = "#00ffff";
        else if (powerup.tipo === "velocita") ctx.fillStyle = "#ffd700";
        else if (powerup.tipo === "congela") ctx.fillStyle = "#ffffff";
        ctx.fillRect(powerup.x, powerup.y, powerup.size, powerup.size);
    }

    for (let n of nemici) {
        if (nemiciCongelati) ctx.fillStyle = "#80dfff";
        else if (n.tipo === "velocista") ctx.fillStyle = "#ff8800";
        else if (n.tipo === "inseguitore") ctx.fillStyle = "#ff1493";
        else ctx.fillStyle = "#b300ff";
        ctx.fillRect(n.x, n.y, n.size, n.size);
    }

    for (let pt of particelle) {
        ctx.globalAlpha = Math.max(0, pt.vita);
        ctx.fillStyle = pt.col;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
}

function loop(timestamp) {
    if (!giocoAttivo) return;
    const dt = Math.min((timestamp - ultimoFrame) / 16.67, 2);
    ultimoFrame = timestamp;
    aggiorna(dt);
    disegna();
    if (giocoAttivo) requestAnimationFrame(loop);
}

function loopSfondo() {
    if (ctxSfondo) {
        ctxSfondo.clearRect(0, 0, canvasSfondo.width, canvasSfondo.height);
        if (!giocoAttivo) {
            for (let c of cubiSfondo) {
                c.x += c.vx;
                c.y += c.vy;
                if (c.x < 0 || c.x > canvasSfondo.width - c.size) c.vx *= -1;
                if (c.y < 0 || c.y > canvasSfondo.height - c.size) c.vy *= -1;
                ctxSfondo.globalAlpha = 0.14;
                ctxSfondo.fillStyle = c.col;
                ctxSfondo.fillRect(c.x, c.y, c.size, c.size);
            }
            ctxSfondo.globalAlpha = 1;
        }
    }
    requestAnimationFrame(loopSfondo);
}
requestAnimationFrame(loopSfondo);
let timeScale = 1;
let slowMoTimer = null;

function activateSlowMotion(durationMs = 4000, factor = 0.45) {
  timeScale = factor;
  document.body.classList.add('slow-motion-active');

  clearTimeout(slowMoTimer);
  slowMoTimer = setTimeout(() => {
    timeScale = 1;
    document.body.classList.remove('slow-motion-active');
  }, durationMs);
}

// Esempio d'uso nei tuoi calcoli di movimento o delta-time:
// velocitaBersaglio * timeScale
// oppure deltaTime * timeScale
let hasShield = false;
let isInvulnerable = false;
let invulnTimer = null;

function triggerInvulnerability(durationMs = 1500) {
  isInvulnerable = true;
  document.body.classList.add('is-invulnerable'); // oppure aggiungi la classe al player / area gioco

  clearTimeout(invulnTimer);
  invulnTimer = setTimeout(() => {
    isInvulnerable = false;
    document.body.classList.remove('is-invulnerable');
  }, durationMs);
}

function handlePlayerHit() {
  // Se è già nei secondi di invincibilità, ignora il danno
  if (isInvulnerable) return;

  // Se ha lo scudo attivo: rompe lo scudo e attiva 1.5s di invincibilità
  if (hasShield) {
    hasShield = false;
    triggerInvulnerability(1500); // puoi mettere 1000 (1s) o 2000 (2s)
    return;
  }

  // Altrimenti applica il danno normale (es. perdi vita / punti / game over)
  applyNormalDamage();
}