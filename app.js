const $ = (s) => document.querySelector(s);

const svg = (body) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const DOT = (x, y, c) => `<circle cx="${x}" cy="${y}" r="3.6" stroke="${c}"/><circle cx="${x}" cy="${y}" r=".6" stroke="${c}"/>`;
const ICONS = {
  tiles: DOT(6, 6, "#238858") + DOT(18, 6, "#2981be") + DOT(6, 18, "#2981be") + DOT(18, 18, "#238858") + DOT(12, 12, "#de353e"),
  hand: `<g fill="white" stroke-width="1.6"><rect x="2" y="6" width="9" height="14" rx="2" transform="rotate(-19 6 13)"/><rect x="8" y="4" width="9" height="15" rx="2"/><rect x="13" y="6" width="9" height="14" rx="2" transform="rotate(18 17 13)" fill="#ffccd7"/></g>`,
  start: `<rect x="3" y="3" width="18" height="18" rx="4" stroke-width="1.7"/><path stroke-width="3.7" stroke="#e84145" d="M7.5 7.5h.01M16.5 7.5h.01M12 12h.01M7.5 16.5h.01M16.5 16.5h.01"/>`,
  chi: `<path d="M5 14v5M12 9.5v9.5M19 5v14" stroke="#228454" stroke-width="4"/>`,
  wild: `<path d="M12 2l3 6.4 6.5.9-4.7 4.8 1.2 6.8-6-3.2-6 3.2 1.2-6.8-4.7-4.8L9 8.4z" fill="#ffdd62"/>`,
  win: `<path d="M2 7l5 5 5-8 5 8 5-5-2 13H4z" fill="#ffcf50"/><path d="M5 16h14"/>`,
  after: `<path stroke="#3081ba" stroke-width="3" d="M20 12a8 8 0 1 1-2.3-5.4M19.5 2v5.5H14"/>`,
  kong: `<circle cx="12" cy="12" r="9.5" fill="#ffdc65"/><rect x="9" y="9" width="6" height="6" rx="1" fill="white"/>`,
  special: `<path stroke="#e3424e" stroke-width="4" d="M12 4v10M12 19.5v.01"/>`,
};
const FACES = {
  dots: svg(DOT(6, 4, "#2b6cb0") + DOT(12, 12, "#d8232f") + DOT(18, 20, "#1c7a4c")),
  bamboo: svg(`<g stroke-width="3.2"><path d="M12 1.5v7" stroke="#d8232f"/><path d="M6 14v8M18 14v8" stroke="#1c7a4c"/></g>`),
  flower: svg(`<g fill="#f59ab5" stroke="#d8232f" stroke-width="1.3"><circle cx="12" cy="6.5" r="4"/><circle cx="17.3" cy="10.4" r="4"/><circle cx="15.3" cy="16.5" r="4"/><circle cx="8.7" cy="16.5" r="4"/><circle cx="6.7" cy="10.4" r="4"/></g><circle cx="12" cy="12" r="2.6" fill="#f8d64e" stroke="none"/>`),
};
const KINDS = [
  ["suits", [["red", "万"], ["ink", FACES.dots], ["ink", FACES.bamboo]]],
  ["honors", [["ink", "东"], ["red", "中"]]],
  ["flowers", [["ink", FACES.flower]]],
];

const ids = Object.keys(GAMES);
let game = ids[0];
let lang = (() => { try { return localStorage.getItem("mahjong-lang"); } catch { return null; } })();
if (!WORDS[lang]) lang = navigator.language.startsWith("zh") ? "zh" : "en";
const readHash = () => { const h = location.hash.slice(1); if (GAMES[h]) game = h; };

const onlyHere = (id, topic) => {
  const own = GAMES[id].rules[topic].variant;
  const others = new Set(ids.filter((o) => o !== id).map((o) => GAMES[o].rules[topic].variant));
  return others.size === 1 && !others.has(own);
};
const face = (g) => `<span class="tile region" aria-hidden="true">${g.zh.face}</span>`;

const blossom = svg(`<path d="M8 7a4 4 0 0 1 8 0c6-2 9 6 3 8 4 5-3 10-7 5-4 5-11 0-7-5-6-2-3-10 3-8Z" fill="currentColor" stroke-width="1.4"/><circle cx="12" cy="12.5" r="3" fill="#ffd75b" stroke="none"/>`);
const shine = svg(`<path d="M12 1Q13 11 21 12Q13 13 12 23Q11 13 3 12Q11 11 12 1Z" fill="currentColor" stroke-width="1.5"/>`);
$(".confetti").innerHTML = `<span class="tile red">中</span><span class="tile">${FACES.dots}</span>
  <span class="tile">${FACES.bamboo}</span><span class="tile">${FACES.flower}</span>
  ${blossom}${shine}${blossom}${shine}${blossom}${shine}`;
const friends = { hand: "hachiware", chi: "chiikawa", win: "usagi", kong: "kurimanju" };
function friend(name) {
  return name ? `<button class="friend ${name}"><img src="assets/${name}.webp" alt=""></button>` : "";
}

function gameCard(id) {
  const g = GAMES[id], t = g[lang], w = WORDS[lang];
  const kinds = `<div class="kinds">${KINDS.map(([k, tiles]) => `<div class="kind ${g.kinds[k]}"><div aria-hidden="true">${
    tiles.map(([c, f]) => `<span class="tile ${c}">${f}</span>`).join("")}</div><small>${w[k]}</small></div>`).join("")}</div>`;
  const rows = Object.keys(TOPICS).map((k, i) => {
    const [say, more] = g.rules[k][lang];
    return `<section class="rule" style="--i:${i}"><span class="tile">${svg(ICONS[k])}</span><div>
      <h3>${TOPICS[k][lang]}${onlyHere(id, k) ? ` <mark>${w.only}</mark>` : ""}</h3>
      <p class="say">${say}</p><p>${more}</p>${k === "tiles" ? kinds : ""}</div>${friend(friends[k])}</section>`;
  }).join("");
  return `<article data-id="${id}" class="${id === game ? "on" : ""}" aria-label="${t.name}">
    <header>${face(g)}<div><h2>${t.name}</h2><small>${t.sub}</small></div>
      <span class="accent" aria-hidden="true">${shine}${shine}</span>
      <p class="gist">${t.gist}</p></header>
    ${rows}
    <section class="ask">${friend("momonga")}<h3>${w.ask}</h3><ul>${t.ask.map((q) => `<li>${q}</li>`).join("")}</ul></section>
  </article>`;
}

function show(id) {
  game = id;
  document.querySelectorAll("#picker button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === id));
  document.querySelectorAll("#games article").forEach((a) => a.classList.toggle("on", a.dataset.id === id));
}
function render() {
  const w = WORDS[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = $("#title").textContent = w.title;
  $("#lang span").textContent = w.swap;
  $("#lang").lang = lang === "zh" ? "en" : "zh-CN";
  $("#foot").textContent = w.foot;
  $("#picker").setAttribute("aria-label", w.pick);
  $("#picker").innerHTML = ids.map((id) => `<button data-id="${id}">${GAMES[id][lang].name}</button>`).join("");
  $("#games").innerHTML = ids.map(gameCard).join("");
  document.querySelectorAll(".friend").forEach((b) => {
    const name = b.classList[1];
    const who = w.friends[name];
    b.setAttribute("aria-label", lang === "zh" ? `让${who}跳一下` : `Make ${who} hop`);
  });
  show(game);
}

$("#lang").onclick = () => {
  lang = lang === "zh" ? "en" : "zh";
  try { localStorage.setItem("mahjong-lang", lang); } catch {}
  render();
};
$("#picker").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) { history.replaceState(null, "", "#" + b.dataset.id); show(b.dataset.id); }
};
document.addEventListener("click", (e) => {
  const p = e.target.closest(".friend");
  if (p) p.classList.add("hop");
});
document.addEventListener("animationend", (e) => {
  if (e.animationName === "hop") e.target.classList.remove("hop");
});
addEventListener("hashchange", () => { readHash(); show(game); });
$("#games").style.setProperty("--games", ids.length);
$("#games").style.setProperty("--rows", Object.keys(TOPICS).length + 2);
readHash();
render();
