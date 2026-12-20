"use strict";
/* Meu Shape — app standalone (Capacitor/Android). Dados em localStorage. */

const EX = (id, name, sets, reps, equipment, steps) => ({ id, name, sets, reps, equipment, steps });

const DEFAULT_PLANS = {
  superiorA: { id: "superiorA", name: "Superior A", muscles: "Peito, costas, ombros e braços", duration: "60–75 min", exercises: [
    EX("supino-reto","Supino reto",3,"6–10","Banco reto com barra (suporte de supino)",["Deite no banco com os pés firmes no chão e segure a barra um pouco mais aberta que os ombros.","Desça a barra controlada até perto do peito, cotovelos a cerca de 45°.","Empurre a barra para cima até quase estender os braços e repita."]),
    EX("remada-apoio-peito","Remada com apoio no peito",3,"8–12","Banco inclinado ou máquina de remada com apoio de peito",["Apoie o peito no banco e segure os halteres/barra com os braços estendidos.","Puxe levando os cotovelos para trás, apertando as costas.","Desça devagar até estender os braços e repita."]),
    EX("supino-inclinado-halteres","Supino inclinado com halteres",3,"8–12","Banco inclinado (30–45°) e um par de halteres",["Deite no banco inclinado com um halter em cada mão na altura do peito.","Empurre os halteres para cima até quase se tocarem.","Desça controlado até a altura do peito e repita."]),
    EX("puxada-alta-polia","Puxada alta na polia",3,"8–12","Polia alta com barra larga (máquina de puxada)",["Sente-se, trave as coxas no apoio e segure a barra bem aberta.","Puxe a barra até a altura do queixo/peito, cotovelos para baixo.","Suba devagar até estender os braços e repita."]),
    EX("elevacao-lateral","Elevação lateral",3,"12–20","Um par de halteres leves",["Em pé, halteres ao lado do corpo, cotovelos levemente dobrados.","Eleve os braços para os lados até a altura dos ombros.","Desça devagar, sem balançar o tronco, e repita."]),
    EX("triceps-polia","Tríceps na polia",2,"10–15","Polia alta com corda ou barra reta",["Segure a corda/barra com os cotovelos colados ao corpo.","Estenda os braços para baixo até travar levemente.","Volte devagar até o antebraço passar de 90° e repita."]),
    EX("rosca-direta","Rosca direta",2,"10–15","Barra reta ou barra W",["Em pé, segure a barra na largura dos ombros, palmas para cima.","Flexione os cotovelos levando a barra até a altura do peito.","Desça devagar até estender os braços e repita."])
  ]},
  inferiorA: { id: "inferiorA", name: "Inferior A", muscles: "Quadríceps, posteriores, glúteos e panturrilhas", duration: "60–75 min", exercises: [
    EX("agachamento-livre","Agachamento livre",3,"6–10","Gaiola/suporte de agachamento com barra",["Barra apoiada nas costas, pés na largura dos ombros.","Desça flexionando quadril e joelhos, tronco firme, até onde conseguir com boa forma.","Empurre o chão e suba até ficar em pé; repita."]),
    EX("leg-press-45","Leg press 45°",3,"8–12","Máquina leg press 45° (plataforma inclinada)",["Sente-se e apoie os pés na plataforma na largura dos ombros.","Destrave e desça a plataforma flexionando os joelhos sem tirar o quadril do banco.","Empurre a plataforma até quase estender as pernas e repita."]),
    EX("cadeira-extensora","Cadeira extensora",3,"10–15","Cadeira extensora — a cadeira com rolo acolchoado na frente das canelas",["Sente-se e ajuste o rolo logo acima dos pés.","Estenda as pernas até quase travar os joelhos.","Desça devagar sem deixar o peso bater e repita."]),
    EX("mesa-flexora","Mesa flexora",3,"8–12","Mesa flexora — aparelho de deitar de bruços com rolo atrás das pernas",["Deite de bruços e encaixe o rolo atrás dos tornozelos.","Flexione os joelhos levando os calcanhares em direção ao glúteo.","Desça devagar até quase estender e repita."]),
    EX("stiff-halteres","Stiff com halteres",3,"8–12","Um par de halteres",["Em pé, halteres na frente das coxas, joelhos levemente dobrados.","Empurre o quadril para trás descendo os halteres rente às pernas, costas retas.","Volte apertando o glúteo até ficar em pé e repita."]),
    EX("elevacao-pelvica","Elevação pélvica",3,"8–12","Banco baixo e barra ou halter (hip thrust)",["Costas apoiadas no banco, pés firmes no chão, peso sobre o quadril.","Eleve o quadril até o tronco ficar alinhado com as coxas, apertando o glúteo.","Desça devagar e repita."]),
    EX("panturrilha-em-pe","Panturrilha em pé",4,"10–15","Máquina de panturrilha em pé ou degrau com halteres",["Apoie a ponta dos pés na borda, calcanhares livres.","Suba o máximo que conseguir na ponta dos pés.","Desça devagar alongando a panturrilha e repita."])
  ]},
  superiorB: { id: "superiorB", name: "Superior B", muscles: "Costas, peito, deltoides e braços", duration: "60–75 min", exercises: [
    EX("remada-baixa-polia","Remada baixa na polia",3,"8–12","Polia baixa com triângulo (remada sentada)",["Sente-se com os pés no apoio e segure o triângulo.","Puxe até a barriga levando os cotovelos para trás, peito aberto.","Estenda os braços devagar e repita."]),
    EX("crucifixo-maquina","Crucifixo na máquina",3,"10–15","Peck deck — máquina de crucifixo com almofadas/braços laterais",["Sente-se com as costas no encosto e antebraços/mãos nos apoios.","Feche os braços na frente do peito apertando o peitoral.","Abra devagar até alongar e repita."]),
    EX("desenvolvimento-halteres","Desenvolvimento com halteres",3,"8–12","Banco com encosto e um par de halteres",["Sentado, halteres na altura dos ombros, palmas para frente.","Empurre para cima até quase estender os braços.","Desça controlado até a altura das orelhas e repita."]),
    EX("encolhimento-halteres","Encolhimento com halteres",3,"12–20","Um par de halteres pesados",["Em pé, halteres ao lado do corpo, braços estendidos.","Encolha os ombros em direção às orelhas, sem dobrar os cotovelos.","Desça devagar e repita."]),
    EX("rosca-martelo","Rosca martelo",2,"10–15","Um par de halteres",["Em pé, halteres ao lado do corpo com as palmas viradas uma para a outra.","Flexione os cotovelos mantendo essa pegada neutra.","Desça devagar e repita."]),
    EX("triceps-testa","Tríceps testa",2,"10–15","Banco reto e barra W (ou halteres)",["Deite no banco segurando a barra acima do peito.","Flexione só os cotovelos, descendo a barra em direção à testa.","Estenda os braços de volta e repita."])
  ]},
  inferiorB: { id: "inferiorB", name: "Inferior B", muscles: "Pernas completas e abdômen", duration: "60–75 min", exercises: [
    EX("agachamento-bulgaro","Agachamento búlgaro",3,"8–12","Banco baixo e halteres (um pé apoiado atrás)",["Um pé no chão e o outro apoiado no banco atrás de você.","Desça flexionando o joelho da frente, tronco levemente inclinado.","Empurre o chão e suba; faça todas as repetições e troque a perna."]),
    EX("terra-romeno","Levantamento terra romeno",3,"6–10","Barra (no chão ou no suporte baixo)",["Segure a barra na frente das coxas, joelhos levemente dobrados.","Empurre o quadril para trás descendo a barra rente às pernas, costas retas.","Volte apertando o glúteo até ficar em pé e repita."]),
    EX("cadeira-flexora","Cadeira flexora",3,"10–15","Cadeira flexora sentada — rolo atrás das pernas, sentado",["Sente-se e ajuste o rolo atrás dos tornozelos, trava sobre as coxas.","Flexione os joelhos levando o rolo para baixo/atrás.","Volte devagar até quase estender e repita."]),
    EX("cadeira-abdutora","Cadeira abdutora",3,"12–20","Cadeira abdutora — aparelho de abrir as pernas sentado",["Sente-se com as almofadas na parte externa das coxas.","Abra as pernas o máximo que conseguir apertando o glúteo.","Feche devagar sem deixar o peso bater e repita."]),
    EX("panturrilha-sentado","Panturrilha sentado",4,"12–20","Máquina de panturrilha sentado (peso sobre os joelhos)",["Sente-se com a ponta dos pés na plataforma e o apoio sobre os joelhos.","Eleve os calcanhares o máximo que conseguir.","Desça devagar alongando e repita."]),
    EX("abdominal-polia","Abdominal na polia",3,"10–15","Polia alta com corda, ajoelhado de frente para a máquina",["Ajoelhe-se segurando a corda ao lado da cabeça.","Flexione o tronco levando os cotovelos em direção aos joelhos.","Volte devagar sem relaxar totalmente e repita."]),
    EX("prancha","Prancha",3,"40–60s","Colchonete (sem aparelho)",["Apoie antebraços e pontas dos pés no chão.","Mantenha o corpo reto, abdômen e glúteo contraídos.","Segure pelo tempo da série respirando normalmente."])
  ]}
};

const WEEK_PLAN = [null, "superiorA", "inferiorA", null, "superiorB", "inferiorB", null]; // Dom..Sáb
const MEALS = [
  { id: "cafe", time: "07h", name: "Café da manhã", kcalLabel: "750 kcal", kcal: 750 },
  { id: "lanche1", time: "10h", name: "Lanche", kcalLabel: "400–500 kcal", kcal: 450 },
  { id: "almoco", time: "13h", name: "Almoço", kcalLabel: "700–800 kcal", kcal: 750 },
  { id: "pretreino", time: "16h30", name: "Pré-treino / Lanche", kcalLabel: "450 kcal", kcal: 450 },
  { id: "jantar", time: "20h", name: "Jantar", kcalLabel: "450–550 kcal", kcal: 500 }
];

const KEY = "meushape_v1";
const today = new Date();
const pad = n => String(n).padStart(2, "0");
const dateKey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y,m,dd] = k.split("-").map(Number); return new Date(y, m-1, dd); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const fmtDate = d => d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function defaultState() {
  return {
    profile: { name: "Jean", age: 35, height: 1.85, focus: "Ganho de massa muscular", daysPerWeek: 4, weeks: 24,
               initialWeight: 68, goalWeight: 74, startDate: dateKey(today) },
    weights: [], measures: [], workouts: {}, meals: {},
    nutrition: { kcal: 2800, protein: 140, carbs: 380, fat: 80 },
    plans: JSON.parse(JSON.stringify(DEFAULT_PLANS))
  };
}
let state = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const s = Object.assign(defaultState(), JSON.parse(raw));
    if (!s.plans || !s.plans.superiorA) s.plans = JSON.parse(JSON.stringify(DEFAULT_PLANS));
    return s;
  } catch (e) { return defaultState(); }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

let view = "inicio";
let calCursor = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedKey = dateKey(today);
let progressTab = "peso";

function planForDate(d) { const id = WEEK_PLAN[d.getDay()]; return id ? state.plans[id] : null; }
function workoutFor(key) { return state.workouts[key] || null; }
function ensureWorkout(key) {
  const plan = planForDate(parseKey(key));
  if (!plan) return null;
  if (!state.workouts[key]) {
    state.workouts[key] = { planId: plan.id, done: false, finishedAt: null,
      exercises: plan.exercises.map(e => ({ id: e.id, done: false, sets: e.sets, reps: e.reps, load: "" })) };
    save();
  }
  return state.workouts[key];
}
function currentWeight() {
  if (state.weights.length) return state.weights[state.weights.length-1].kg;
  return state.profile.initialWeight;
}
function weekNumber() {
  const start = parseKey(state.profile.startDate || dateKey(today));
  const diff = Math.floor((today - start) / 86400000);
  return Math.min(state.profile.weeks, Math.max(1, Math.floor(diff/7)+1));
}
function toast(msg) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
function imgTag(ex, cls) {
  const src = (window.EXERCISE_IMAGES && window.EXERCISE_IMAGES[ex.id]) || "";
  if (!src) return "";
  return `<img class="${cls||""}" alt="${esc(ex.name)}" src="${src}" data-ex="${ex.id}">`;
}
function findExercise(id) {
  for (const p of Object.values(state.plans)) {
    const e = p.exercises.find(x => x.id === id);
    if (e) return e;
  }
  return null;
}

/* ---------- Telas ---------- */
function statusBadge(key) {
  const plan = planForDate(parseKey(key));
  if (!plan) return `<span class="badge rest">Descanso</span>`;
  const w = workoutFor(key);
  if (w && w.done) return `<span class="badge done">Concluído</span>`;
  if (w && w.exercises.some(e => e.done)) return `<span class="badge pending">Em andamento</span>`;
  return `<span class="badge pending">Pendente</span>`;
}
function workoutCard(key) {
  const d = parseKey(key), plan = planForDate(d);
  if (!plan) return `<div class="card"><div class="row"><div class="grow"><h3>${fmtDate(d)} — Descanso</h3><div class="muted">Recuperação</div></div>${statusBadge(key)}</div></div>`;
  return `<div class="card"><div class="row"><div class="grow"><h3>${fmtDate(d)} — ${esc(plan.name)}</h3>
    <div class="muted">${esc(plan.muscles)} · ${esc(plan.duration)}</div></div>${statusBadge(key)}</div>
    <button class="btn block" style="margin-top:12px" data-open-workout="${key}">Abrir treino</button></div>`;
}

function viewInicio() {
  const p = state.profile, cur = currentWeight();
  const total = p.goalWeight - p.initialWeight;
  const pct = total > 0 ? Math.max(0, Math.min(100, Math.round((cur - p.initialWeight) / total * 100))) : 0;
  const last = state.weights[state.weights.length-1];
  const next = [];
  for (let i = 0; next.length < 4 && i < 14; i++) {
    const d = addDays(today, i);
    if (planForDate(d)) next.push(dateKey(d));
  }
  return `
  <div class="card">
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><div class="label">⚖ Peso atual</div><div class="big">${cur.toFixed(1).replace(".",",")} <small>kg</small></div>
      <div class="muted">${last ? "Registrado em " + fmtDate(parseKey(last.date)) : "Peso inicial do plano"}</div></div>
      <div style="text-align:right"><div class="label">◎ Meta</div><div class="big" style="font-size:30px">${p.goalWeight.toFixed(1).replace(".",",")} <small>kg</small></div>
      <div style="color:var(--accent);font-weight:700">+${total.toFixed(1).replace(".",",")} kg</div></div>
    </div>
    <div class="progress"><div style="width:${pct}%"></div></div>
    <div class="row muted" style="justify-content:space-between"><span>${p.initialWeight} kg</span><span>${pct}% do caminho</span><span>${p.goalWeight} kg</span></div>
    <div class="row" style="margin-top:14px">
      <input id="weightInput" type="number" step="0.1" min="30" max="300" placeholder="Peso de hoje (kg)" inputmode="decimal">
      <button class="btn" id="weightBtn">Registrar</button>
    </div>
  </div>
  <div class="grid3">
    <div class="stat"><b>${weekNumber()}/${p.weeks}</b><span>Semana do plano</span></div>
    <div class="stat"><b>🔥 ${state.nutrition.kcal.toLocaleString("pt-BR")}</b><span>kcal / dia</span></div>
    <div class="stat"><b>${state.nutrition.protein}g</b><span>Proteína / dia</span></div>
  </div>
  <h2>Hoje</h2>${workoutCard(dateKey(today))}
  <h2>Próximos treinos</h2>${next.filter(k => k !== dateKey(today)).map(workoutCard).join("") || '<div class="card muted">Sem treinos próximos.</div>'}`;
}

function viewCalendario() {
  const y = calCursor.getFullYear(), m = calCursor.getMonth();
  const first = new Date(y, m, 1);
  const start = addDays(first, -first.getDay()); // domingo
  const monthName = first.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  let cells = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"].map(d => `<div class="cal-dow">${d}</div>`).join("");
  for (let i = 0; i < 42; i++) {
    const d = addDays(start, i), k = dateKey(d), plan = planForDate(d), w = workoutFor(k);
    let dot = "rest";
    if (w && w.done) dot = "done";
    else if (plan) dot = plan.id.startsWith("superior") ? "sup" : "inf";
    cells += `<button class="cal-day ${d.getMonth()!==m?"out":""} ${k===dateKey(today)?"today":""} ${k===selectedKey?"selected":""}" data-cal-day="${k}">${d.getDate()}<span class="dot ${dot}"></span></button>`;
  }
  const weekStart = addDays(today, -today.getDay());
  let doneWeek = 0, totalWeek = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(weekStart, i);
    if (planForDate(d)) { totalWeek++; const w = workoutFor(dateKey(d)); if (w && w.done) doneWeek++; }
  }
  return `<h1>Calendário</h1>
  <div class="cal-head"><button id="calPrev">‹</button><b style="text-transform:capitalize">${monthName}</b><button id="calNext">›</button></div>
  <div class="cal-grid">${cells}</div>
  <div class="legend"><span><i style="background:var(--accent2)"></i>Superior</span><span><i style="background:var(--purple)"></i>Inferior</span><span><i style="background:var(--accent)"></i>Concluído</span><span><i style="background:#475569"></i>Descanso</span></div>
  <div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between"><b>Esta semana</b><span>${doneWeek}/${totalWeek} treinos</span></div>
  <div class="progress"><div style="width:${totalWeek?doneWeek/totalWeek*100:0}%"></div></div></div>
  <h2>${selectedKey === dateKey(today) ? "Hoje" : fmtDate(parseKey(selectedKey))}</h2>${workoutCard(selectedKey)}`;
}

function viewTreinos() {
  const weekStart = addDays(today, -today.getDay());
  let cards = "";
  for (let i = 0; i < 7; i++) cards += workoutCard(dateKey(addDays(weekStart, i)));
  const history = Object.keys(state.workouts).filter(k => state.workouts[k].done).sort().reverse().slice(0, 20);
  const histHtml = history.length ? history.map(k => {
    const w = state.workouts[k], plan = state.plans[w.planId];
    const doneCount = w.exercises.filter(e => e.done).length;
    return `<div class="card"><div class="row"><div class="grow"><b>${fmtDate(parseKey(k))} — ${esc(plan ? plan.name : w.planId)}</b>
      <div class="muted">${doneCount}/${w.exercises.length} exercícios</div></div><span class="badge done">Concluído</span></div></div>`;
  }).join("") : `<div class="card muted">Nenhum treino concluído ainda. Finalize um treino para ele aparecer aqui.</div>`;
  return `<h1>Treinos</h1><h2>Plano da semana</h2>${cards}<h2>Histórico de treinos</h2>${histHtml}`;
}

function viewWorkoutDetail(key) {
  const d = parseKey(key), plan = planForDate(d);
  if (!plan) return `<button class="btn secondary" data-back="treinos">← Voltar</button><h1>Descanso</h1><div class="card muted">${fmtDate(d)} é dia de descanso e recuperação.</div>`;
  const w = ensureWorkout(key);
  const doneCount = w.exercises.filter(e => e.done).length;
  const pct = Math.round(doneCount / w.exercises.length * 100);
  const items = w.exercises.map((we, idx) => {
    const ex = plan.exercises.find(e => e.id === we.id) || findExercise(we.id) || { id: we.id, name: we.id };
    return `<div class="exercise ${we.done?"done":""}">
      ${imgTag(ex)}
      <div class="grow">
        <div class="row" style="align-items:flex-start"><div class="grow"><div class="ex-name">${esc(ex.name)}</div>
        <div class="ex-meta">Toque na foto para ver o aparelho e como faz</div></div>
        <input type="checkbox" data-ex-done="${idx}" ${we.done?"checked":""} aria-label="Marcar ${esc(ex.name)}"></div>
        <div class="ex-inputs">
          <label>Séries<input type="number" min="1" max="10" value="${we.sets}" data-ex-field="sets" data-idx="${idx}"></label>
          <label>Reps<input type="text" value="${esc(we.reps)}" data-ex-field="reps" data-idx="${idx}"></label>
          <label>Carga (kg)<input type="number" step="0.5" min="0" value="${esc(we.load)}" placeholder="—" data-ex-field="load" data-idx="${idx}" inputmode="decimal"></label>
        </div>
      </div></div>`;
  }).join("");
  return `<button class="btn secondary" data-back="treinos">← Voltar</button>
  <h1 style="margin-top:14px">${esc(plan.name)}</h1>
  <div class="muted" style="margin-bottom:12px">${fmtDate(d)} · ${esc(plan.muscles)} · ${esc(plan.duration)}</div>
  <div class="card"><div class="row" style="justify-content:space-between"><b>Progresso</b><span>${doneCount}/${w.exercises.length} exercícios · ${pct}%</span></div>
  <div class="progress"><div style="width:${pct}%"></div></div></div>
  ${items}
  <button class="btn block" id="finishBtn">${w.done ? "Treino concluído ✓ (toque para reabrir)" : "Finalizar treino"}</button>`;
}

function viewNutricao() {
  const n = state.nutrition, k = dateKey(today);
  const eaten = MEALS.filter(m => state.meals[k] && state.meals[k][m.id]).reduce((s,m) => s+m.kcal, 0);
  const bar = (label, val, max, unit) => `<div class="bar-row"><div class="row"><span>${label}</span><span class="muted">${val}${unit} / ${max}${unit}</span></div>
    <div class="progress"><div style="width:${Math.min(100, max?val/max*100:0)}%"></div></div></div>`;
  const meals = MEALS.map(m => {
    const done = !!(state.meals[k] && state.meals[k][m.id]);
    return `<div class="meal ${done?"done":""}"><input type="checkbox" data-meal="${m.id}" ${done?"checked":""}>
      <div class="grow"><div class="meal-name"><b>${m.time}</b> — ${esc(m.name)}</div><div class="muted">${m.kcalLabel}</div></div></div>`;
  }).join("");
  return `<h1>Nutrição</h1>
  <div class="card"><h3>Metas diárias</h3>
    ${bar("Calorias (estimado pelo cardápio)", eaten, n.kcal, " kcal")}
    ${bar("Proteína", Math.round(eaten/n.kcal*n.protein)||0, n.protein, "g")}
    ${bar("Carboidratos", Math.round(eaten/n.kcal*n.carbs)||0, n.carbs, "g")}
    ${bar("Gorduras", Math.round(eaten/n.kcal*n.fat)||0, n.fat, "g")}
  </div>
  <h2>Cardápio do dia</h2>${meals}
  <h2>Ajustar metas</h2>
  <div class="card"><div class="form-grid">
    <label>Calorias (kcal)<input type="number" id="nKcal" value="${n.kcal}"></label>
    <label>Proteína (g)<input type="number" id="nProtein" value="${n.protein}"></label>
    <label>Carboidratos (g)<input type="number" id="nCarbs" value="${n.carbs}"></label>
    <label>Gorduras (g)<input type="number" id="nFat" value="${n.fat}"></label>
  </div><button class="btn block" id="nSave" style="margin-top:14px">Salvar metas</button></div>`;
}

function chartHtml(points, unit) {
  if (!points.length) return `<div class="muted">Nenhum registro ainda.</div>`;
  const vals = points.map(p => p.v), min = Math.min(...vals), max = Math.max(...vals);
  const range = (max - min) || 1;
  return `<div class="chart">${points.map(p =>
    `<div class="col"><span>${p.v}${unit}</span><div class="bar" style="height:${20 + (p.v-min)/range*70}%"></div><span>${p.label}</span></div>`).join("")}</div>`;
}
function viewProgresso() {
  const tabs = [["peso","Peso"],["cargas","Cargas"],["medidas","Medidas"]]
    .map(([id,label]) => `<button data-ptab="${id}" class="${progressTab===id?"active":""}">${label}</button>`).join("");
  let body = "";
  if (progressTab === "peso") {
    const pts = state.weights.slice(-10).map(w => ({ v: w.kg, label: fmtDate(parseKey(w.date)).split(",")[1] || w.date.slice(5) }));
    const first = state.weights[0], last = state.weights[state.weights.length-1];
    body = `<div class="card"><h3>Evolução do peso</h3>${chartHtml(pts,"kg")}
      <div class="muted" style="margin-top:10px">${first && last && first !== last ? `Variação: ${(last.kg-first.kg>=0?"+":"")}${(last.kg-first.kg).toFixed(1).replace(".",",")} kg desde o primeiro registro.` : "Registre seu peso na tela Início para ver a evolução."}</div></div>`;
  } else if (progressTab === "cargas") {
    const best = {};
    Object.values(state.workouts).forEach(w => w.exercises.forEach(e => {
      const load = parseFloat(e.load);
      if (!isNaN(load) && load > 0 && (!best[e.id] || load > best[e.id])) best[e.id] = load;
    }));
    const rows = Object.entries(best).sort((a,b) => b[1]-a[1]).map(([id,load]) => {
      const ex = findExercise(id);
      return `<div class="row" style="justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border)"><span>${esc(ex?ex.name:id)}</span><b>${load} kg</b></div>`;
    }).join("");
    body = `<div class="card"><h3>Maior carga registrada</h3>${rows || '<div class="muted">Preencha a carga nos exercícios do treino para acompanhar aqui.</div>'}</div>`;
  } else {
    const last = state.measures[state.measures.length-1];
    const pts = state.measures.filter(m => m.waist).slice(-10).map(m => ({ v: m.waist, label: m.date.slice(5) }));
    body = `<div class="card"><h3>Cintura (cm)</h3>${chartHtml(pts,"")}
      ${last ? `<div class="muted" style="margin-top:10px">Último registro (${fmtDate(parseKey(last.date))}): cintura ${last.waist||"—"} cm · braço ${last.arm||"—"} cm · peito ${last.chest||"—"} cm · coxa ${last.thigh||"—"} cm</div>` : ""}</div>
    <div class="card"><h3>Registrar medidas</h3><div class="form-grid">
      <label>Cintura (cm)<input type="number" step="0.5" id="mWaist"></label>
      <label>Braço (cm)<input type="number" step="0.5" id="mArm"></label>
      <label>Peito (cm)<input type="number" step="0.5" id="mChest"></label>
      <label>Coxa (cm)<input type="number" step="0.5" id="mThigh"></label>
    </div><button class="btn block" id="mSave" style="margin-top:14px">Salvar medidas</button></div>`;
  }
  return `<h2>Progresso</h2><div class="tabs">${tabs}</div>${body}`;
}

function viewPerfil() {
  const p = state.profile;
  return `<h1>Perfil</h1>
  <div class="card"><div class="row"><div style="font-size:44px">👤</div><div>
    <h3>${esc(p.name)}</h3><div class="muted">${p.age} anos · ${String(p.height).replace(".",",")} m · ${esc(p.focus)}</div>
    <div class="muted">${p.daysPerWeek} dias/semana · plano de ${p.weeks} semanas · semana ${weekNumber()}</div></div></div></div>
  <div class="card"><h3>Editar perfil e metas</h3><div class="form-grid">
    <label>Nome<input id="pName" value="${esc(p.name)}"></label>
    <label>Idade<input type="number" id="pAge" value="${p.age}"></label>
    <label>Altura (m)<input type="number" step="0.01" id="pHeight" value="${p.height}"></label>
    <label>Foco<input id="pFocus" value="${esc(p.focus)}"></label>
    <label>Peso inicial (kg)<input type="number" step="0.1" id="pInitial" value="${p.initialWeight}"></label>
    <label>Peso desejado (kg)<input type="number" step="0.1" id="pGoal" value="${p.goalWeight}"></label>
    <label>Dias de treino/semana<input type="number" id="pDays" value="${p.daysPerWeek}"></label>
    <label>Duração do plano (semanas)<input type="number" id="pWeeks" value="${p.weeks}"></label>
  </div><button class="btn block" id="pSave" style="margin-top:14px">Salvar perfil</button></div>
  ${viewProgresso()}
  <h2>Backup</h2>
  <div class="card"><div class="muted" style="margin-bottom:12px">Exporte seus dados em JSON para guardar ou levar para outro aparelho. Importar substitui os dados atuais.</div>
    <div class="row"><button class="btn grow" id="exportBtn">Exportar backup</button>
    <label class="btn secondary grow" style="text-align:center">Importar backup<input type="file" id="importFile" accept="application/json" class="hidden"></label></div></div>`;
}

/* ---------- Render e eventos ---------- */
let detailKey = null;
function render() {
  const app = document.getElementById("app");
  document.getElementById("todayLabel").textContent =
    today.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
  document.querySelectorAll("#bottomnav button").forEach(b =>
    b.classList.toggle("active", b.dataset.view === view && !detailKey));
  app.innerHTML = detailKey ? viewWorkoutDetail(detailKey)
    : view === "inicio" ? viewInicio()
    : view === "calendario" ? viewCalendario()
    : view === "treinos" ? viewTreinos()
    : view === "nutricao" ? viewNutricao()
    : viewPerfil();
  window.scrollTo(0, 0);
  bind();
}
function openExerciseModal(id) {
  const ex = findExercise(id);
  if (!ex) return;
  document.getElementById("modalContent").innerHTML = `
    ${imgTag(ex)}
    <h2 style="margin-top:14px">${esc(ex.name)}</h2>
    <div class="equipment"><b>Aparelho para procurar:</b><br>${esc(ex.equipment)}</div>
    <h3>Como faz</h3>
    <ol class="steps">${(ex.steps||[]).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
    <button class="btn block" id="modalOk">Entendi, bora treinar</button>`;
  document.getElementById("modal").classList.remove("hidden");
  document.getElementById("modalOk").onclick = closeModal;
}
function closeModal() { document.getElementById("modal").classList.add("hidden"); }
document.getElementById("modalClose").onclick = closeModal;
document.getElementById("modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
document.querySelectorAll("#bottomnav button").forEach(b => b.onclick = () => { view = b.dataset.view; detailKey = null; render(); });

function bind() {
  document.querySelectorAll("[data-open-workout]").forEach(b => b.onclick = () => { detailKey = b.dataset.openWorkout; render(); });
  document.querySelectorAll("[data-back]").forEach(b => b.onclick = () => { detailKey = null; view = b.dataset.back; render(); });
  document.querySelectorAll("img[data-ex]").forEach(img => img.onclick = () => openExerciseModal(img.dataset.ex));

  const wBtn = document.getElementById("weightBtn");
  if (wBtn) wBtn.onclick = () => {
    const v = parseFloat(document.getElementById("weightInput").value);
    if (!v || v < 30 || v > 300) return toast("Informe um peso válido");
    const k = dateKey(today);
    state.weights = state.weights.filter(w => w.date !== k);
    state.weights.push({ date: k, kg: v });
    state.weights.sort((a,b) => a.date.localeCompare(b.date));
    save(); toast("Peso registrado ✓"); render();
  };

  const prev = document.getElementById("calPrev"), next = document.getElementById("calNext");
  if (prev) prev.onclick = () => { calCursor.setMonth(calCursor.getMonth()-1); render(); };
  if (next) next.onclick = () => { calCursor.setMonth(calCursor.getMonth()+1); render(); };
  document.querySelectorAll("[data-cal-day]").forEach(b => b.onclick = () => { selectedKey = b.dataset.calDay; render(); });

  if (detailKey) {
    const w = ensureWorkout(detailKey);
    document.querySelectorAll("[data-ex-done]").forEach(cb => cb.onchange = () => {
      w.exercises[+cb.dataset.exDone].done = cb.checked; save(); render();
    });
    document.querySelectorAll("[data-ex-field]").forEach(inp => inp.onchange = () => {
      w.exercises[+inp.dataset.idx][inp.dataset.exField] = inp.value; save();
    });
    const fin = document.getElementById("finishBtn");
    if (fin) fin.onclick = () => {
      w.done = !w.done;
      w.finishedAt = w.done ? new Date().toISOString() : null;
      save(); toast(w.done ? "Treino salvo no histórico 💪" : "Treino reaberto"); render();
    };
  }

  document.querySelectorAll("[data-meal]").forEach(cb => cb.onchange = () => {
    const k = dateKey(today);
    state.meals[k] = state.meals[k] || {};
    state.meals[k][cb.dataset.meal] = cb.checked; save(); render();
  });
  const nSave = document.getElementById("nSave");
  if (nSave) nSave.onclick = () => {
    state.nutrition = { kcal: +document.getElementById("nKcal").value || 2800,
      protein: +document.getElementById("nProtein").value || 140,
      carbs: +document.getElementById("nCarbs").value || 380,
      fat: +document.getElementById("nFat").value || 80 };
    save(); toast("Metas salvas ✓"); render();
  };

  document.querySelectorAll("[data-ptab]").forEach(b => b.onclick = () => { progressTab = b.dataset.ptab; render(); });
  const mSave = document.getElementById("mSave");
  if (mSave) mSave.onclick = () => {
    const num = id => { const v = parseFloat(document.getElementById(id).value); return isNaN(v) ? null : v; };
    const entry = { date: dateKey(today), waist: num("mWaist"), arm: num("mArm"), chest: num("mChest"), thigh: num("mThigh") };
    if (!entry.waist && !entry.arm && !entry.chest && !entry.thigh) return toast("Informe ao menos uma medida");
    state.measures = state.measures.filter(m => m.date !== entry.date);
    state.measures.push(entry); save(); toast("Medidas salvas ✓"); render();
  };

  const pSave = document.getElementById("pSave");
  if (pSave) pSave.onclick = () => {
    const p = state.profile;
    p.name = document.getElementById("pName").value || p.name;
    p.age = +document.getElementById("pAge").value || p.age;
    p.height = +document.getElementById("pHeight").value || p.height;
    p.focus = document.getElementById("pFocus").value || p.focus;
    p.initialWeight = +document.getElementById("pInitial").value || p.initialWeight;
    p.goalWeight = +document.getElementById("pGoal").value || p.goalWeight;
    p.daysPerWeek = +document.getElementById("pDays").value || p.daysPerWeek;
    p.weeks = +document.getElementById("pWeeks").value || p.weeks;
    save(); toast("Perfil salvo ✓"); render();
  };

  const exp = document.getElementById("exportBtn");
  if (exp) exp.onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `meu-shape-backup-${dateKey(today)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
  };
  const imp = document.getElementById("importFile");
  if (imp) imp.onchange = () => {
    const file = imp.files[0]; if (!file) return;
    file.text().then(text => {
      try {
        const data = JSON.parse(text);
        if (!data || typeof data !== "object" || !data.profile) throw new Error("inválido");
        state = Object.assign(defaultState(), data);
        save(); toast("Backup importado ✓"); render();
      } catch (e) { toast("Arquivo de backup inválido"); }
    });
  };
}
render();
