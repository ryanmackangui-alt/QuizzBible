'use strict';

/*
 * Le grand quiz biblique — Matthieu 9 à 15
 *
 * Pour modifier une question, il suffit de changer la liste QUESTIONS.
 * Trois types existent :
 *   - (par défaut) QCM : options + index de la bonne réponse (0 = première option)
 *   - 'association'    : paires [élément, image] dans le bon ordre
 *   - 'tableau'        : lignes, colonnes et réponses attendues
 */
const QUESTIONS = [
  { chapitre: 'Matthieu 9', question: 'Avant de guérir le paralytique, que lui dit d’abord Jésus ?',
    options: ['Prends courage, tes péchés sont pardonnés', 'Lève-toi et marche', 'Ta foi t’a guéri'], reponse: 0,
    ref: 'Matthieu 9:2' },
  { chapitre: 'Matthieu 9', question: 'Quel métier fait Matthieu quand Jésus l’appelle ?',
    options: ['Pêcheur', 'Berger', 'Collecteur d’impôts'], reponse: 2,
    ref: 'Matthieu 9:9' },
  { chapitre: 'Matthieu 9', question: 'Jésus mange avec des péagers et des pécheurs. Il dit être venu appeler…',
    options: ['les pécheurs', 'les justes', 'les prêtres'], reponse: 0,
    ref: 'Matthieu 9:10–13' },
  { chapitre: 'Matthieu 9', question: 'Depuis combien d’années la femme qui touche le bord de son vêtement est-elle malade ?',
    options: ['7 ans', '12 ans', '18 ans'], reponse: 1,
    ref: 'Matthieu 9:20–22' },
  { chapitre: 'Matthieu 9', question: '« La moisson est grande, mais il y a peu d’… »',
    options: ['ouvriers', 'greniers', 'champs'], reponse: 0,
    ref: 'Matthieu 9:37' },
  { chapitre: 'Matthieu 10', question: 'Combien de disciples Jésus envoie-t-il en mission ?',
    options: ['7', '12', '70'], reponse: 1,
    ref: 'Matthieu 10:1–5' },
  { chapitre: 'Matthieu 10', question: '« Soyez prudents comme les… et simples comme les… »',
    options: ['serpents… colombes', 'renards… moutons', 'lions… agneaux'], reponse: 0,
    ref: 'Matthieu 10:16' },
  { chapitre: 'Matthieu 11', question: 'Où est Jean-Baptiste quand il envoie des disciples demander à Jésus s’il est celui qui doit venir ?',
    options: ['Dans le désert', 'À Jérusalem', 'En prison'], reponse: 2,
    ref: 'Matthieu 11:2–3' },
  { chapitre: 'Matthieu 11', question: '« Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du… »',
    options: ['repos', 'pardon', 'pain'], reponse: 0,
    ref: 'Matthieu 11:28' },
  { chapitre: 'Matthieu 12', question: '« Le Fils de l’homme est … du sabbat. »',
    options: ['serviteur', 'maître (ou Seigneur)', 'gardien'], reponse: 1,
    ref: 'Matthieu 12:8 · « maître » ou « Seigneur » selon les traductions.' },
  { chapitre: 'Matthieu 12', question: 'Combien de temps Jonas est-il resté dans le ventre du poisson ?',
    options: ['Trois jours et trois nuits', 'Sept jours', 'Quarante jours'], reponse: 0,
    ref: 'Matthieu 12:40' },
  { chapitre: 'Matthieu 12', question: '« Qui est ma mère, et qui sont mes frères ? » Quelle est la réponse de Jésus ?',
    options: ['Les douze apôtres', 'Les gens de Nazareth', 'Ceux qui font la volonté de mon Père'], reponse: 2,
    ref: 'Matthieu 12:48–50' },
  { chapitre: 'Matthieu 13', question: 'Dans la parabole du semeur, combien de sortes de terrains y a-t-il ?',
    options: ['3', '4', '7'], reponse: 1,
    ref: 'Matthieu 13:3–8 · Le chemin, les endroits pierreux, les épines et la bonne terre.' },
  { type: 'association', chapitre: 'Matthieu 13', question: 'Associe chaque parabole à son image.',
    paires: [
      ['Le grain de sénevé', 'Tout petit au départ, il devient un arbre'],
      ['Le levain', 'Il agit jusqu’à ce que toute la pâte lève'],
      ['Le trésor caché', 'Un homme vend tout pour acheter le champ'],
      ['Le filet', 'Il ramasse toutes sortes de poissons ; le tri vient à la fin'],
    ],
    // Ordre d’affichage des images dans les listes (différent du bon ordre).
    ordreImages: [2, 0, 3, 1],
    ref: 'Matthieu 13:31–33, 44, 47–48' },
  { chapitre: 'Matthieu 14', question: 'Qui pousse la fille d’Hérodias à demander la tête de Jean-Baptiste ?',
    options: ['Sa mère', 'Hérode', 'Les pharisiens'], reponse: 0,
    ref: 'Matthieu 14:8' },
  { chapitre: 'Matthieu 14', question: 'Pierre marche sur l’eau, puis commence à couler. Pourquoi ?',
    options: ['Il est trop fatigué', 'Il voit que le vent est fort et il a peur', 'Les autres disciples le rappellent'], reponse: 1,
    ref: 'Matthieu 14:30' },
  { chapitre: 'Matthieu 15', question: 'La tradition des anciens annule un commandement de Dieu. Lequel ?',
    options: ['Honore ton père et ta mère', 'Tu ne voleras point', 'Souviens-toi du sabbat'], reponse: 0,
    ref: 'Matthieu 15:2–6' },
  { chapitre: 'Matthieu 15', question: 'Selon Jésus, qu’est-ce qui souille vraiment une personne ?',
    options: ['Les mains non lavées avant le repas', 'Ce qui sort de la bouche et vient du cœur', 'Certains aliments'], reponse: 1,
    ref: 'Matthieu 15:11, 18–20' },
  { chapitre: 'Matthieu 15', question: 'Pour qui la femme cananéenne supplie-t-elle Jésus ?',
    options: ['Son mari', 'Son fils', 'Sa fille'], reponse: 2,
    ref: 'Matthieu 15:22, 28' },
  { type: 'tableau', chapitre: 'Matthieu 14 et 15', question: 'Complète le tableau des deux repas : écris les nombres dans les cases.',
    lignes: ['Matthieu 14', 'Matthieu 15'],
    colonnes: ['Pains', 'Hommes nourris', 'Paniers restants'],
    reponses: [['5', '5000', '12'], ['7', '4000', '7']],
    ref: 'Matthieu 14:17–21 et 15:34–38 · Les hommes sont comptés sans les femmes ni les enfants.' },
  { chapitre: 'Bonus · Qui suis-je ?', question: 'J’étais assis au bureau des péages quand Jésus m’a dit : « Suis-moi. »',
    options: ['Matthieu', 'Jean-Baptiste'], reponse: 0,
    ref: 'Matthieu 9:9' },
  { chapitre: 'Bonus · Qui suis-je ?', question: 'Je suis en prison et je fais demander à Jésus : « Es-tu celui qui doit venir ? »',
    options: ['Matthieu', 'Jean-Baptiste'], reponse: 1,
    ref: 'Matthieu 11:2–3' },
];

const $ = (sel) => document.querySelector(sel);
const els = {
  quiz: $('#quiz'), finish: $('#finish'), content: $('#content'),
  counter: $('#counter'), bar: $('#bar'), prev: $('#prev'), next: $('#next'),
  summary: $('#summary'), answers: $('#answers'), answerList: $('#answer-list'),
};

let current = 0;
let picks = [];

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// « 5 000 », « 5.000 » ou « 5000 » sont acceptés.
function normalize(value) {
  return String(value ?? '').replace(/[\s.]/g, '');
}

function emptyPick(q) {
  if (q.type === 'association') return q.paires.map(() => null);
  if (q.type === 'tableau') return q.lignes.map(() => q.colonnes.map(() => ''));
  return null;
}

function isAnswered(q, pick) {
  if (q.type === 'association') return pick.every((p) => p !== null);
  if (q.type === 'tableau') return pick.every((row) => row.every((cell) => normalize(cell) !== ''));
  return pick !== null;
}

function isCorrect(q, pick) {
  if (q.type === 'association') return pick.every((p, i) => p === i);
  if (q.type === 'tableau') return q.reponses.every((row, r) => row.every((expected, c) => normalize(pick[r][c]) === expected));
  return pick === q.reponse;
}

function formatNumber(n) {
  return n.length > 3 ? Number(n).toLocaleString('fr-FR') : n;
}

function header(q) {
  return `<div class="chapter">${esc(q.chapitre)}</div><h3 class="question" id="q-title">${esc(q.question)}</h3>`;
}

function renderChoice(q, pick) {
  const options = q.options.map((o, i) => `
    <label class="option${pick === i ? ' selected' : ''}">
      <input type="radio" name="answer" value="${i}"${pick === i ? ' checked' : ''}>
      <span>${esc(o)}</span>
    </label>`).join('');
  els.content.innerHTML = `<article class="card">${header(q)}
    <div role="radiogroup" aria-labelledby="q-title">${options}</div>
    <p class="hint">Choisis une réponse. Tu pourras la modifier avant de terminer.</p></article>`;
  els.content.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.addEventListener('change', () => {
      picks[current] = Number(input.value);
      els.content.querySelectorAll('.option').forEach((label) => {
        label.classList.toggle('selected', label.contains(input));
      });
    });
  });
}

function renderAssociation(q, pick) {
  const rows = q.paires.map(([item], i) => {
    const choices = q.ordreImages.map((j) =>
      `<option value="${j}"${pick[i] === j ? ' selected' : ''}>${esc(q.paires[j][1])}</option>`).join('');
    return `<div class="match-row">
      <label class="match-label" for="match-${i}">${esc(item)}</label>
      <select class="match-select" id="match-${i}" data-i="${i}">
        <option value=""${pick[i] === null ? ' selected' : ''}>— Choisis l’image —</option>${choices}
      </select></div>`;
  }).join('');
  els.content.innerHTML = `<article class="card">${header(q)}
    <div class="match">${rows}</div>
    <p class="hint">Chaque image ne correspond qu’à une seule parabole.</p></article>`;
  els.content.querySelectorAll('.match-select').forEach((select) => {
    select.addEventListener('change', () => {
      picks[current][Number(select.dataset.i)] = select.value === '' ? null : Number(select.value);
    });
  });
}

function renderTable(q, pick) {
  const head = q.colonnes.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
  const body = q.lignes.map((ligne, r) => `<tr><th scope="row">${esc(ligne)}</th>${q.colonnes.map((col, c) => `
    <td><input class="table-input" inputmode="numeric" autocomplete="off" data-r="${r}" data-c="${c}"
      aria-label="${esc(ligne)}, ${esc(col.toLowerCase())}" value="${esc(pick[r][c])}"></td>`).join('')}</tr>`).join('');
  els.content.innerHTML = `<article class="card">${header(q)}
    <div class="table-wrap"><table class="answer-table"><thead><tr><th>Repas</th>${head}</tr></thead><tbody>${body}</tbody></table></div>
    <p id="feedback" class="feedback" aria-live="polite">Remplis les six cases, puis vérifie ton tableau (facultatif).</p>
    <button id="check-table" class="secondary" type="button">Vérifier mes réponses</button></article>`;

  const feedback = $('#feedback');
  const inputs = els.content.querySelectorAll('.table-input');
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      picks[current][Number(input.dataset.r)][Number(input.dataset.c)] = input.value.trim();
      input.classList.remove('wrong', 'right');
      feedback.textContent = 'Remplis les six cases, puis vérifie ton tableau (facultatif).';
      feedback.className = 'feedback';
    });
  });
  $('#check-table').addEventListener('click', () => {
    if (!isAnswered(q, pick)) {
      feedback.textContent = 'Il reste des cases vides.';
      feedback.className = 'feedback retry';
      return;
    }
    inputs.forEach((input) => {
      const r = Number(input.dataset.r), c = Number(input.dataset.c);
      const ok = normalize(pick[r][c]) === q.reponses[r][c];
      input.classList.toggle('wrong', !ok);
      input.classList.toggle('right', ok);
    });
    const ok = isCorrect(q, pick);
    feedback.textContent = ok
      ? 'Exact ! Les deux repas sont bien complétés.'
      : 'Pas encore : corrige les cases en rouge et réessaie, ou passe à la suite.';
    feedback.className = 'feedback ' + (ok ? 'good' : 'retry');
  });
}

function render() {
  const q = QUESTIONS[current];
  const pick = picks[current];
  els.counter.textContent = `QUESTION ${String(current + 1).padStart(2, '0')} / ${QUESTIONS.length}`;
  els.bar.style.width = `${((current + 1) / QUESTIONS.length) * 100}%`;
  els.prev.disabled = current === 0;
  els.next.innerHTML = current === QUESTIONS.length - 1 ? 'Terminer <span>✦</span>' : 'Suivant <span>→</span>';

  if (q.type === 'association') renderAssociation(q, pick);
  else if (q.type === 'tableau') renderTable(q, pick);
  else renderChoice(q, pick);
}

function goTo(index) {
  current = index;
  render();
  els.quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hasInput(q, pick) {
  if (q.type === 'association') return pick.some((p) => p !== null);
  if (q.type === 'tableau') return pick.some((row) => row.some((cell) => normalize(cell) !== ''));
  return pick !== null;
}

function describePick(q, pick) {
  if (!hasInput(q, pick)) return 'pas de réponse';
  if (q.type === 'association') {
    return q.paires.map(([item], i) => `${item} → ${pick[i] === null ? '?' : q.paires[pick[i]][1]}`).join(' · ');
  }
  if (q.type === 'tableau') {
    return q.lignes.map((l, r) => `${l} : ${pick[r].map((v) => v || '?').join(' / ')}`).join(' · ');
  }
  return q.options[pick];
}

function describeAnswer(q) {
  if (q.type === 'association') return q.paires.map(([item, image]) => `${item} → ${image}`).join(' · ');
  if (q.type === 'tableau') {
    return q.lignes.map((l, r) => `${l} : ${q.reponses[r].map((v, c) => `${formatNumber(v)} ${q.colonnes[c].toLowerCase()}`).join(', ')}`).join(' · ');
  }
  return q.options[q.reponse];
}

function finish() {
  const score = QUESTIONS.filter((q, i) => isCorrect(q, picks[i])).length;
  const missing = QUESTIONS.filter((q, i) => !isAnswered(q, picks[i])).length;
  let text = `Tu as terminé le parcours avec ${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} sur ${QUESTIONS.length}.`;
  if (missing) text += ` ${missing} question${missing > 1 ? 's sont restées' : ' est restée'} sans réponse.`;
  text += ' Prends le temps de relire les passages et de réfléchir aux questions bonus.';
  els.summary.textContent = text;
  els.answerList.innerHTML = '';
  els.answerList.hidden = true;
  els.answers.innerHTML = 'Découvrir le corrigé <span>↓</span>';
  els.quiz.hidden = true;
  els.finish.hidden = false;
  els.finish.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showAnswers() {
  els.answerList.innerHTML = QUESTIONS.map((q, i) => {
    const ok = isCorrect(q, picks[i]);
    return `<div class="answer ${ok ? 'ok' : 'ko'}">
      <p class="answer-q"><span class="mark" aria-label="${ok ? 'Bonne réponse' : 'Réponse à revoir'}">${ok ? '✓' : '✗'}</span> ${i + 1}. ${esc(q.question)}</p>
      ${ok ? '' : `<p class="answer-mine">Ta réponse : ${esc(describePick(q, picks[i]))}</p>`}
      <p><strong>${esc(describeAnswer(q))}</strong></p>
      <p class="hint">${esc(q.ref)}</p></div>`;
  }).join('');
  els.answerList.hidden = false;
  els.answerList.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function reset() {
  picks = QUESTIONS.map(emptyPick);
  els.quiz.hidden = false;
  els.finish.hidden = true;
  goTo(0);
}

els.prev.addEventListener('click', () => { if (current > 0) goTo(current - 1); });
els.next.addEventListener('click', () => {
  if (current < QUESTIONS.length - 1) goTo(current + 1);
  else finish();
});
$('#reset').addEventListener('click', reset);
$('#replay').addEventListener('click', reset);
els.answers.addEventListener('click', showAnswers);

document.querySelectorAll('.hero-note [data-count]').forEach((el) => { el.textContent = QUESTIONS.length; });
picks = QUESTIONS.map(emptyPick);
render();
