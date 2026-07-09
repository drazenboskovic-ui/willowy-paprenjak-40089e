/* IEP — zajednička logika stranice */

function kat(id) { return KATEGORIJE.find(k => k.id === id); }
function knjiga(id) { return KNJIGE.find(k => k.id === id); }
function autorPoImenu(ime) { return AUTORI.find(a => a.ime === ime || a.ime.endsWith(ime)); }
function param(ime) { return new URLSearchParams(location.search).get(ime); }
function eur(n) { return n.toFixed(2).replace(".", ",") + " €"; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

function autoriTekst(k) {
  return k.autori.length ? k.autori.join(", ") : "Prijevodno izdanje";
}

function autoriLinkovi(k) {
  if (!k.autori.length) return "Prijevodno izdanje";
  return k.autori.map(ime => {
    const a = autorPoImenu(ime);
    return a ? `<a href="autor.html?id=${a.id}">${esc(ime)}</a>` : esc(ime);
  }).join(", ");
}

/* ── naslovnica knjige (CSS korice) ── */
function naslovnicaHTML(k) {
  return `<div class="naslovnica" style="--boja-korica: var(--kat-${k.kategorija})" aria-hidden="true">
    <span class="kor-izdavac">IEP</span>
    <span class="kor-naslov">${esc(k.naslov)}</span>
    <span class="kor-autor">${esc(autoriTekst(k))}</span>
  </div>`;
}

function karticaKnjigeHTML(k) {
  return `<a class="kartica-knjige" href="knjiga.html?id=${k.id}">
    ${naslovnicaHTML(k)}
    <h3>${esc(k.naslov)}</h3>
    <div class="kk-autor">${esc(autoriTekst(k))}</div>
    <div class="kk-dno">
      <span class="kk-cijena">${eur(k.cijena)}</span>
      ${k.novo ? '<span class="znacka znacka-novo">Novo</span>' : `<span class="znacka">${esc(kat(k.kategorija).kratko)}</span>`}
    </div>
  </a>`;
}

/* ── narudžba (localStorage) ── */
function kosarica() {
  try { return JSON.parse(localStorage.getItem("iep-narudzba") || "{}"); } catch { return {}; }
}
function spremiKosaricu(k) {
  localStorage.setItem("iep-narudzba", JSON.stringify(k));
  osvjeziBroj();
}
function dodajUNarudzbu(id, kolicina = 1) {
  const k = kosarica();
  k[id] = (k[id] || 0) + kolicina;
  spremiKosaricu(k);
}
function brojUKosarici() {
  return Object.values(kosarica()).reduce((a, b) => a + b, 0);
}
function osvjeziBroj() {
  const el = document.querySelector("[data-kos-broj]");
  if (!el) return;
  const n = brojUKosarici();
  el.textContent = n;
  el.style.display = n ? "inline-flex" : "none";
}

/* ── logo ── */
function logoHTML(varijanta) {
  // "svijetla" varijanta za tamnu podlogu podnožja
  const slika = varijanta === "svijetla" ? "assets/logo-svijetli.png" : "assets/logo.png";
  return `<a class="logo" href="index.html">
    <img class="logo-slika" src="${slika}" alt="iep.hr — Popularna psihologija">
  </a>`;
}

/* ── zaglavlje i podnožje ── */
function ucitajOkvir(aktivna) {
  const katLinkovi = KATEGORIJE.map(c =>
    `<a href="knjige.html?kategorija=${c.id}"><strong>${c.naziv}</strong><span>${KNJIGE.filter(k => k.kategorija === c.id).length} knjig${brojPad(KNJIGE.filter(k => k.kategorija === c.id).length)}</span></a>`
  ).join("");

  document.getElementById("zaglavlje").innerHTML = `
  <div class="zaglavlje-unutra">
    ${logoHTML()}
    <nav class="nav" aria-label="Glavna navigacija">
      <div class="nav-izbornik">
        <a href="knjige.html" class="${aktivna === "knjige" ? "aktivno" : ""}">Knjige</a>
        <div class="nav-pad">
          ${katLinkovi}
          <a class="nav-pad-sve" href="knjige.html">Sve knjige →</a>
        </div>
      </div>
      <a href="autori.html" class="${aktivna === "autori" ? "aktivno" : ""}">Autori</a>
      <a href="citaonica.html" class="${aktivna === "citaonica" ? "aktivno" : ""}">Čitaonica</a>
      <a href="novosti.html" class="${aktivna === "novosti" ? "aktivno" : ""}">Novosti</a>
      <a href="o-nama.html" class="${aktivna === "o-nama" ? "aktivno" : ""}">O nama</a>
      <a href="kontakt.html" class="${aktivna === "kontakt" ? "aktivno" : ""}">Kontakt</a>
      <a class="gumb" href="narudzba.html">Narudžba <span class="kos-broj" data-kos-broj style="display:none">0</span></a>
    </nav>
  </div>`;

  document.getElementById("podnozje").innerHTML = `
  <div class="podnozje-unutra">
    <div>
      ${logoHTML("svijetla")}
      <p class="p-opis">Izdavačka kuća specijalizirana za popularnu psihologiju — knjige koje jačaju um, od 1991.</p>
    </div>
    <div>
      <h4>Knjige po temama</h4>
      <ul>${KATEGORIJE.slice(0, 5).map(c => `<li><a href="knjige.html?kategorija=${c.id}">${c.naziv}</a></li>`).join("")}
      <li><a href="knjige.html">Sve knjige</a></li></ul>
    </div>
    <div>
      <h4>IEP</h4>
      <ul>
        <li><a href="autori.html">Autori</a></li>
        <li><a href="citaonica.html">Čitaonica</a></li>
        <li><a href="novosti.html">Novosti</a></li>
        <li><a href="o-nama.html">O nama</a></li>
        <li><a href="kontakt.html">Kontakt</a></li>
      </ul>
    </div>
    <div>
      <h4>Narudžbe</h4>
      <ul>
        <li>Dostava 5,00 € — besplatna iznad 60 €</li>
        <li>Plaćanje pouzećem ili virmanom</li>
        <li><a href="mailto:iep@iep.hr">iep@iep.hr</a></li>
        <li><a href="tel:+38513831071">+385 (0)1 38 31 071</a></li>
        <li>Orebićka 1, 10000 Zagreb</li>
      </ul>
    </div>
  </div>
  <div class="podnozje-dno">
    <span>© ${new Date().getFullYear()} IEP d.o.o., Zagreb</span>
    <span>Prijedlog redizajna — demo verzija</span>
  </div>`;

  osvjeziBroj();
}

function izdanjPad(n) {
  // 1, 21, 31… izdanje; ostalo izdanja (osim 11)
  return (n % 10 === 1 && n % 100 !== 11) ? "e" : "a";
}

function brojPad(n) {
  // hrvatska sklonidba: 1 knjiga, 2-4 knjige, 5+ knjiga
  if (n % 100 >= 11 && n % 100 <= 14) return "a";
  if (n % 10 === 1) return "a";
  if (n % 10 >= 2 && n % 10 <= 4) return "e";
  return "a";
}
