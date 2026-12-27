// Sample booking: site, patient's bot and clinic's bot share one table (S). Nothing leaves this page.
const $ = s => document.querySelector(s), ky = () => document.documentElement.lang === 'ky', L = (r, k) => ky() ? k : r;
const el = (tag, o = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(o)) k === 'on' ? e.onclick = v : k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(x => x != null)); return e; };
const HOURS = [8, 9, 10, 11, 14, 15, 16, 17, 18, 19], hh = h => String(h).padStart(2, '0') + ':00';
const TOOTH = 'M8 24C8 9 20 3 34 7C40 9 46 9 52 7C66 3 78 9 78 24C78 36 75 44 73 53C71 62 68 72 62 72C56 72 56 60 43 60C30 60 30 72 24 72C18 72 15 62 13 53C11 44 8 36 8 24Z';
const WD = [['воскресенье', 'жекшемби', 'Вс', 'Жк', 'в воскресенье'], ['понедельник', 'дүйшөмбү', 'Пн', 'Дш', 'в понедельник'], ['вторник', 'шейшемби', 'Вт', 'Шш', 'во вторник'], ['среда', 'шаршемби', 'Ср', 'Шр', 'в среду'], ['четверг', 'бейшемби', 'Чт', 'Бш', 'в четверг'], ['пятница', 'жума', 'Пт', 'Жм', 'в пятницу'], ['суббота', 'ишемби', 'Сб', 'Иш', 'в субботу']];
const MR = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], MK = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];

// ---- table: 7 days in Manas time (UTC+6), sample patients
const now = new Date(Date.now() + 6 * 36e5), nowH = now.getUTCHours();
const first = nowH >= 18 ? 1 : 0;
const DAYS = Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + first + i)));
const NAMES = ['Айгүл', 'Бакыт', 'Нурлан, 7 лет', 'Гүлнара', 'Азамат', 'Мээрим', 'Улан', 'Жылдыз'];
const S = DAYS.map((d, i) => Object.fromEntries(HOURS.map((h, j) => {
  const r = (d.getUTCDate() * 7 + j * 5 + d.getUTCDay() * 3 + (j * j)) % 11;
  return [h, i === 0 && !first && h <= nowH ? { st: 'past' } : r < 5 ? { name: NAMES[(d.getUTCDate() + j * 3) % 8], st: r === 1 ? 'no' : r === 4 ? 'wait' : 'yes' } : null];
})));
const dayName = i => { const d = DAYS[i], w = WD[d.getUTCDay()]; return L(`${w[0]}, ${d.getUTCDate()} ${MR[d.getUTCMonth()]}`, `${w[1]}, ${d.getUTCDate()}-${MK[d.getUTCMonth()]}`); };
const at = (i, h) => `${dayName(i)}, ${hh(h)}`, cap = s => s[0].toUpperCase() + s.slice(1);
const free = (skip) => DAYS.flatMap((_, i) => HOURS.filter(h => !S[i][h]).map(h => [i, h])).filter(x => !skip || x[0] !== skip[0] || x[1] !== skip[1]);

const TOPIC = { implant: () => L('Имплант', 'Имплант'), braces: () => L('Брекеты', 'Брекет') };
let topic = null, mode = 'see', day = free()[0][0], pick = null, mine = null, tg = null, reminded = false, err = {}, ask = null;
const form = { name: '', kid: '', phone: '+996 ', ok: false };
let P = [], C = []; // chats: [{t:()=>text, me, when, kb:[[label, fn, wide]]}]
const say = (log, t, kb, o = {}) => { log.forEach(m => { if (!m.keep) m.kb = null; }); log.push({ t, kb, ...o }); };

// ---- actions
function chooseMode(m, t = null) {
  mode = m; topic = t; err = {};
  if (m === 'pain') { [day, pick] = free()[0]; } 
  render();
}
function book(e) {
  e.preventDefault(); err = {};
  if (pick == null) err.pick = 1;
  if (form.name.trim().length < 2) err.name = 1;
  if (mode === 'kid' && form.kid.trim().length < 2) err.kid = 1;
  if (form.phone.replace(/\D/g, '').length !== 12) err.phone = 1;
  if (!form.ok) err.ok = 1;
  if (Object.keys(err).length) { render(); $('.pan [aria-invalid=true]')?.focus(); return; }
  const who = mode === 'kid' ? `${form.kid.trim()} (${form.name.trim()})` : form.name.trim();
  mine = { i: day, h: pick, who, pain: mode === 'pain', topic, phone: form.phone.trim() }; tg = null; reminded = false; P = [];
  S[day][pick] = { name: who, st: 'wait', mine: 1 };
  const m = mine;
  say(C, () => `${m.pain ? L('Новая запись, острая боль', 'Жаңы жазылуу, катуу ооруйт') : L('Новая запись с сайта', 'Сайттан жаңы жазылуу')}\n${m.topic ? TOPIC[m.topic]() + '\n' : ''}${m.who}\n${cap(at(m.i, m.h))}\n${m.phone}`, null);
  render(); $('.pan h3').focus();
}
function useTg(v) {
  tg = v; const m = mine;
  if (v) {
    say(P, () => L('Напомните мне о визите', 'Мага эскертип коюңуз'), null, { me: 1 });
    say(P, () => `${L('Вы записаны', 'Сиз жазылдыңыз')}\n${cap(at(m.i, m.h))}\n${L('Школьный переулок, 1', 'Школьный тар көчөсү, 1')}`, [[() => L('Перенести', 'Которуу'), move], [() => L('Отменить', 'Жокко чыгаруу'), cancel]]);
  }
  render(); $(v ? '#seen-p' : innerWidth > 1000 ? '#seen-p' : '#skip').scrollIntoView(v || innerWidth > 1000 ? {} : { block: 'center' });
}
function remind() {
  reminded = true; const m = mine;
  if (tg) {
    say(P, () => L('За день до визита', 'Барардан бир күн мурун'), null, { when: 1 });
    say(P, () => L(`Завтра в ${hh(m.h)} ждём вас. Придёте?`, `Эртең саат ${hh(m.h)}де күтөбүз. Келесизби?`), [[() => L('Приду', 'Келем'), come, 1], [() => L('Перенести', 'Которуу'), move], [() => L('Не смогу', 'Келе албайм'), cancel]]);
  } else {
    say(C, () => L('За день до визита', 'Барардан бир күн мурун'), null, { when: 1 });
    say(C, () => L(`${m.who} без Telegram. Отправьте напоминание в WhatsApp, текст готов.`, `${m.who}: Telegram жок. WhatsAppтан эскертиңиз, текст даяр.`), [[() => L('Показать текст', 'Текстти көрсөтүү'), waText, 1]]);
  }
  render();
}
function waText() {
  const m = mine;
  say(C, () => L(`Здравствуйте! Это Prime Dental. Ждём вас завтра в ${hh(m.h)}, Школьный переулок, 1. Придёте?`, `Саламатсызбы! Бул Prime Dental. Эртең саат ${hh(m.h)}де күтөбүз, Школьный тар көчөсү, 1. Келесизби?`), [[() => L('Ответил: придёт', 'Жооп берди: келет'), () => { S[m.i][m.h].st = 'yes'; say(C, () => L('Отмечено: придёт.', 'Белгиленди: келет.')); render(); }], [() => L('Не отвечает', 'Жооп жок'), () => { S[m.i][m.h].st = 'no'; say(C, () => L('Отмечено. Лучше позвонить.', 'Белгиленди. Чалган жакшы.')); render(); }]]);
  render();
}
function come() {
  S[mine.i][mine.h].st = 'yes'; const m = mine;
  say(P, () => L('Приду', 'Келем'), null, { me: 1 });
  say(P, () => L('Хорошо, место за вами. Напомню ещё раз за 2 часа.', 'Жакшы, орун сиздики. 2 саат мурун дагы эскертем.'), [[() => L('Перенести', 'Которуу'), move], [() => L('Не смогу', 'Келе албайм'), cancel]]);
  say(C, () => L(`${m.who} придёт: ${at(m.i, m.h)}.`, `${m.who} келет: ${at(m.i, m.h)}.`)); render();
}
function move() {
  const opt = free().slice(0, 4);
  say(P, () => L('Перенести', 'Которуу'), null, { me: 1 });
  say(P, () => opt.length ? L('Свободно ближайшее время:', 'Жакынкы бош убакыт:') : L('Свободного времени нет.', 'Бош убакыт жок.'), [...opt.map(([i, h]) => [() => `${L(WD[DAYS[i].getUTCDay()][2], WD[DAYS[i].getUTCDay()][3])} ${DAYS[i].getUTCDate()}, ${hh(h)}`, () => moveTo(i, h)]), [() => L('Оставить как есть', 'Ошол бойдон калсын'), keep, 1]]);
  render();
}
function keep() { say(P, () => L('Хорошо, ничего не меняю.', 'Жакшы, өзгөртпөйм.'), [[() => L('Перенести', 'Которуу'), move], [() => L('Отменить', 'Жокко чыгаруу'), cancel]]); render(); }
function moveTo(i, h) {
  if (S[i][h]) { say(P, () => L('Это время уже заняли.', 'Бул убакыт бош эмес.')); return move(); }
  const o = { ...mine }; S[o.i][o.h] = null; mine = { ...mine, i, h }; const m = mine; S[i][h] = { name: m.who, st: 'wait', mine: 1 }; day = i; pick = null; reminded = false;
  say(P, () => cap(at(i, h)), null, { me: 1 });
  say(P, () => L(`Перенёс. Ждём вас: ${at(i, h)}.`, `Которулду. Күтөбүз: ${at(i, h)}.`), [[() => L('Перенести', 'Которуу'), move], [() => L('Отменить', 'Жокко чыгаруу'), cancel]]);
  say(C, () => L(`${m.who} перенёс визит.\nБыло: ${at(o.i, o.h)}\nСтало: ${at(i, h)}`, `${m.who} убакытты которду.\nМурун: ${at(o.i, o.h)}\nЭми: ${at(i, h)}`)); render();
}
function cancel() {
  const m = mine; S[m.i][m.h] = null; mine = null; pick = null; day = m.i;
  say(P, () => L('Не смогу', 'Келе албайм'), null, { me: 1 });
  say(P, () => L('Запись отменена. Захотите прийти, выберите новое время на сайте.', 'Жазылуу жокко чыгарылды. Келгиңиз келсе, сайттан жаңы убакыт тандаңыз.'));
  say(C, () => L(`${m.who} не придёт. Место свободно: ${at(m.i, m.h)}.`, `${m.who} келбейт. Орун бош: ${at(m.i, m.h)}.`)); render();
}
function clinicDo(h) {
  const i = day, k = ask.k, n = (ask.name || '').trim();
  if (S[i][h] || (k === 'call' && n.length < 2)) { ask.bad = 1; render(); $('.ask input')?.focus(); return; }
  if (pick === h) pick = null;
  S[i][h] = k === 'call' ? { name: n, st: 'wait' } : { st: 'shut' }; ask = null;
  say(C, () => k === 'call' ? L(`Записан по звонку: ${n}, ${at(i, h)}. На сайте это время уже занято.`, `Чалуу менен жазылды: ${n}, ${at(i, h)}. Сайтта бул убакыт бош эмес.`) : L(`Закрыто: ${at(i, h)}. На сайте записаться нельзя.`, `Жабылды: ${at(i, h)}. Сайттан жазылууга болбойт.`), [[() => L('Вернуть', 'Кайтаруу'), () => { S[i][h] = null; say(C, () => L(`Снова свободно: ${at(i, h)}.`, `Кайра бош: ${at(i, h)}.`)); render(); }, 1]]);
  render();
}

// ---- drawing
const tooth = h => { const s = S[day][h], b = el('button', { type: 'button', disabled: !!s, on: () => { pick = h; err.pick = 0; render(); } }); b.dataset.f = 't' + h; b.setAttribute('aria-pressed', !s && pick === h); b.setAttribute('aria-label', hh(h) + (s ? L(', занято', ', бош эмес') : L(', свободно', ', бош'))); b.innerHTML = `<svg viewBox="4 1 78 75" aria-hidden="true"><path d="${TOOTH}"/><text x="43" y="38" text-anchor="middle">${hh(h)}</text></svg>`; return b; };
const tog = (f, on, fn, ...kids) => { const b = el('button', { type: 'button', on: fn }, ...kids); b.dataset.f = f; b.setAttribute('aria-pressed', on); return b; };
const field = (k, label, bad, o = {}) => { const i = el('input', { value: form[k], ...o }); i.dataset.f = 'i' + k; i.oninput = () => { if (k === 'phone') { const d = i.value.replace(/\D/g, '').replace(/^996/, '').replace(/^0/, '').slice(0, 9), v = ('+996 ' + d.replace(/(\d{3})(?=\d)/g, '$1 ')); if (i.selectionStart === i.value.length) i.value = v; } form[k] = i.value; }; if (err[k]) { i.setAttribute('aria-invalid', true); i.setAttribute('aria-describedby', 'e-' + k); } return el('label', {}, label, i, err[k] ? el('span', { className: 'err', id: 'e-' + k }, bad) : null); };

function left() {
  const near = free()[0], tips = { see: () => topic === 'implant' ? L('Сначала осмотр: врач скажет, подойдёт ли вам имплант.', 'Адегенде кароо: имплант сизге туура келеби, дарыгер айтат.') : topic === 'braces' ? L('Сначала осмотр: врач скажет, какие брекеты нужны.', 'Адегенде кароо: кайсы брекет керек, дарыгер айтат.') : L('Белый зуб свободен. Одно место: один час.', 'Ак тиш бош. Бир орун: бир саат.'), pain: () => near ? L(`Ближайшее свободное место: ${at(...near)}. Отёк или температура? Не ждите, звоните 103.`, `Эң жакын бош орун: ${at(...near)}. Шишик же ысытма барбы? Күтпөңүз, 103кө чалыңыз.`) : '', kid: () => L('Сначала врач просто знакомится с ребёнком.', 'Алгач дарыгер бала менен жөн гана таанышат.') };
  return [
    el('div', { className: 'seg', role: 'group', 'aria-label': L('Причина визита', 'Келүү себеби') }, ...[['see', L('Осмотр', 'Кароо')], ['pain', L('Болит сейчас', 'Азыр ооруп жатат')], ['kid', L('Ребёнок', 'Бала')]].map(([k, t]) => tog('m' + k, mode === k, () => chooseMode(k), t))),
    el('p', { className: 'tip' }, tips[mode]()),
    el('div', { className: 'days', role: 'group', 'aria-label': L('День', 'Күн') }, ...DAYS.map((d, i) => { const b = tog('d' + i, day === i, () => { day = i; pick = null; ask = null; render(); }, L(WD[d.getUTCDay()][2], WD[d.getUTCDay()][3]), el('b', {}, String(d.getUTCDate()))); b.setAttribute('aria-label', dayName(i)); return b; })),
    el('p', { className: 'lab' }, L('До обеда', 'Түшкө чейин')), el('div', { className: 'teeth' }, ...HOURS.slice(0, 4).map(tooth)),
    el('p', { className: 'lab' }, L('После обеда', 'Түштөн кийин')), el('div', { className: 'teeth' }, ...HOURS.slice(4).map(tooth)),
  ];
}
function panel() {
  if (mine) return [
    Object.assign(el('h3', { tabIndex: -1 }, L('Место за вами', 'Орун сиздики'))), el('p', {}, cap(at(mine.i, mine.h)), el('br'), mine.who),
    ...(tg == null ? [el('p', {}, L('Бот напомнит за день и за 2 часа.', 'Бот бир күн жана 2 саат мурун эскертет.')), el('button', { type: 'button', className: 'btn', on: () => useTg(true) }, L('Напомнить в Telegram', 'Telegramдан эскертүү')), el('button', { type: 'button', className: 'alt', on: () => useTg(false) }, L('У меня нет Telegram', 'Менде Telegram жок'))]
      : [el('p', {}, tg ? L('Напоминание придёт в Telegram.', 'Эскертүү Telegramга келет.') : L('Администратор напомнит в WhatsApp.', 'Администратор WhatsAppтан эскертет.')), el('button', { type: 'button', className: 'alt', on: () => { mine = null; tg = null; reminded = false; pick = null; form.ok = false; render(); } }, L('Записать ещё одного человека', 'Дагы бир адамды жазуу'))])];
  const c = el('input', { type: 'checkbox', checked: form.ok }); c.dataset.f = 'iok'; c.onchange = () => { form.ok = c.checked; }; if (err.ok) c.setAttribute('aria-invalid', true);
  const f = el('form', { noValidate: true, onsubmit: book },
    el('h3', { tabIndex: -1 }, pick == null ? L('Выберите время', 'Убакытты тандаңыз') : cap(at(day, pick))),
    topic ? el('p', {}, L('Осмотр: ', 'Кароо: ') + TOPIC[topic]().toLowerCase()) : null,
    err.pick ? el('p', { className: 'err' }, L('Нажмите на белый зуб.', 'Ак тишти басыңыз.')) : null,
    mode === 'kid' ? field('kid', L('Имя и возраст ребёнка', 'Баланын аты жана жашы'), L('Напишите имя ребёнка.', 'Баланын атын жазыңыз.')) : null,
    field('name', mode === 'kid' ? L('Ваше имя', 'Сиздин атыңыз') : L('Имя', 'Атыңыз'), L('Напишите имя.', 'Атыңызды жазыңыз.'), { autocomplete: 'given-name' }),
    field('phone', L('Телефон', 'Телефон'), L('Нужно 9 цифр после +996.', '+996дан кийин 9 сан керек.'), { type: 'tel', autocomplete: 'tel' }),
    el('label', { className: 'ok' }, c, el('span', {}, L('Согласен, что клиника сохранит имя и телефон для записи.', 'Клиника атымды жана телефонумду жазылуу үчүн сактоого макулмун.'), err.ok ? el('span', { className: 'err' }, el('br'), L('Без согласия записать нельзя.', 'Макулдуксуз жазууга болбойт.')) : null)),
    el('button', { className: 'btn' }, L('Записаться', 'Жазылуу')));
  f.dataset.x = 1; return [f];
}
const msgs = (log, empty) => log.length ? log.map(m => m.when ? el('p', { className: 'when' }, m.t()) : el('div', { className: 'm' + (m.me ? ' me' : '') }, el('p', {}, m.t()), m.kb ? el('div', { className: 'kb' }, ...m.kb.map(([t, fn, w]) => el('button', { type: 'button', className: w ? 'w2' : '', on: fn }, t()))) : null)) : [el('p', { className: 'emp' }, empty)];
const ST = { yes: () => L('Придёт', 'Келет'), wait: () => L('Записан', 'Жазылган'), no: () => L('Не ответил', 'Жооп жок') };
function list() {
  return [el('h4', {}, cap(dayName(day))), el('ul', {}, ...HOURS.filter(h => S[day][h]?.st !== 'past').map(h => { const s = S[day][h]; return el('li', { className: !s || s.st === 'shut' ? 'free' : s.st + (s.mine ? ' new' : '') }, el('b', {}, hh(h)), el('span', {}, !s ? L('свободно', 'бош') : s.st === 'shut' ? L('закрыто', 'жабык') : s.name), el('i', {}, s && ST[s.st] ? ST[s.st]() : '')); }))];
}
function askBox() {
  if (!ask) return [el('button', { type: 'button', on: () => { ask = { k: 'call' }; render(); $('.ask input').focus(); } }, L('Записать по звонку', 'Чалуу менен жазуу')), el('button', { type: 'button', on: () => { ask = { k: 'shut' }; render(); } }, L('Закрыть время', 'Убакытты жабуу'))];
  const f = HOURS.filter(h => !S[day][h]), i = el('input', { value: ask.name || '', placeholder: L('Имя пациента', 'Бейтаптын аты'), oninput: e => { ask.name = e.target.value; } }); i.dataset.f = 'iask'; i.setAttribute('aria-label', L('Имя пациента', 'Бейтаптын аты'));
  return [ask.k === 'call' ? i : null, el('p', {}, !f.length ? L('В этот день всё занято.', 'Бул күнү баары бош эмес.') : ask.bad ? L('Сначала напишите имя, потом время.', 'Адегенде атын жазыңыз, анан убакыт.') : ask.k === 'call' ? L('Напишите имя и нажмите время:', 'Атын жазып, убакытты басыңыз:') : L('Какое время закрыть?', 'Кайсы убакытты жабабыз?')), el('div', { className: 'hs' }, ...f.map(h => el('button', { type: 'button', on: () => clinicDo(h) }, hh(h)))), el('button', { type: 'button', className: 'bk-back', on: () => { ask = null; render(); } }, L('Назад', 'Артка'))].filter(Boolean);
}
let lens = [0, 0];
function render() {
  const f = document.activeElement?.dataset?.f;
  $('#bk-l').replaceChildren(...left()); $('#bk-p').replaceChildren(...panel());
  $('#p-log').replaceChildren(...msgs(P, tg === false ? L('Без Telegram бот молчит. Напоминание отправит администратор, смотрите рядом.', 'Telegram жок болсо, бот жазбайт. Администратор эскертет.') : L('Запишитесь выше и нажмите «Напомнить в Telegram». Бот ответит здесь.', 'Жогорудан жазылып, «Telegramдан эскертүү» басыңыз. Бот ушул жерде жооп берет.')));
  const sk = $('#skip'); sk.hidden = !(mine && tg != null && !reminded); sk.textContent = L('Перемотать: за день до визита', 'Барардан бир күн мурунга өткөрүү');
  $('#c-list').replaceChildren(...list()); $('#c-log').replaceChildren(...msgs(C, L('Новые записи и ответы пациентов придут сюда.', 'Жаңы жазылуулар жана жооптор ушул жерге келет.'))); $('#c-ask').replaceChildren(...askBox());
  [[P, '#p-log'], [C, '#c-log']].forEach(([a, s], i) => { if (a.length !== lens[i]) { const e = $(s); e.scrollTop = e.scrollHeight; lens[i] = a.length; } });
  if (f) document.querySelector(`[data-f="${f}"]`)?.focus({ preventScroll: true });
}
$('#skip').onclick = () => { remind(); if (!tg && innerWidth <= 1000) $('#seen-c').scrollIntoView(); }; document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => { const g = a.dataset.go; chooseMode(g === 'pain' || g === 'kid' ? g : 'see', TOPIC[g] ? g : null); }));
addEventListener('lang', render); render();
