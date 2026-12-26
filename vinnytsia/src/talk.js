// Talking to a passer-by. Rules, not AI: the question is found by its words, the answer comes from who this person is,
// where they are going and what is around. Every line is [Ukrainian, English].
import { B, along, inside, rnd } from './world.js';
import { JOBS, around, districtOf, stand, stopNear, streetOf, workplace } from './life.js';
import { PLACES } from './places.js';
import { holiday, named } from './time.js';
const hyp = Math.hypot, pick = (a, r) => a[Math.min(a.length - 1, r * a.length | 0)], cap = s => s[0].toUpperCase() + s.slice(1), q = s => `«${s.replace(/["“”«»]([^"“”«»]*)["“”«»]/g, '„$1“')}»`;
const two = n => String(n).padStart(2, '0'), plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 11 || n % 100 > 14) ? b : c;
let sights = null; export const SIGHTS = () => sights ||= PLACES.map(([key, lat, lon, r, uk, en, fuk, fen]) => ({ key, x: (lon - B.origin[1]) * 111320 * Math.cos(B.origin[0] * Math.PI / 180), z: -(lat - B.origin[0]) * 111320, r, name: [uk, en], fact: [fuk, fen] }));

/** What one can ask: key -> [label uk, label en, words that mean it]. */
export const TOPICS = {
  where: ['Куди прямуєш?', 'Where are you heading?', /куди|прямує|звідки|поспіша|where.*(go|head)|going|heading|hurry/],
  mood: ['Як справи?', 'How are you?', /як (справи|ти|ви|життя|жит)|настр|how (are|r) (you|u)|how's|what's up/],
  who: ['Як тебе звати?', 'What’s your name?', /звати|ім.?я|хто ти|хто ви|познайом|your name|who are you/],
  job: ['Чим займаєшся?', 'What do you do?', /прац|робот|займа|професі|вчишся|навча|what do you do|your job|work|study/],
  home: ['Де живеш?', 'Where do you live?', /живеш|живете|мешка|твій дім|you live|your home/],
  weather: ['Як тобі погода?', 'What about the weather?', /погод|дощ|сніг|холод|тепл|мороз|weather|rain|snow|cold|warm/],
  time: ['Котра година?', 'What time is it?', /котра|годин| час[ау]? |time|o.?clock/],
  eat: ['Де тут поїсти?', 'Where can I eat here?', /поїс|їсти|кав[аиу]|каф|обід|голод|вечер|піц|eat|food|coffee|cafe|lunch|hungry|dinner|pizza/],
  shop: ['Де найближчий магазин?', 'Where’s the nearest shop?', /магазин|продукт|купити|хліб|вод[аиу](?= )|shop|store|grocer|buy/],
  pharmacy: ['Де аптека?', 'Where’s a pharmacy?', /аптек|лік[иі]|pharmac|drugstore|medicine/],
  bank: ['Де банк чи банкомат?', 'Where’s a bank?', /банк|банкомат|готівк|bank|atm|cash/],
  post: ['Де пошта?', 'Where’s the post office?', /пошт|посилк|post|parcel/],
  trolley: ['Де тролейбус?', 'Where’s a trolleybus?', /тролейб|trolley/],
  bus: ['Де автобус?', 'Where’s a bus?', /автобус|маршрутк| bus(es)? /],
  rail: ['Коли буде трамвай?', 'When’s the next tram?', /трамва| trams? /],
  stop: ['Де найближча зупинка?', 'Where’s the nearest stop?', /зупинк|транспорт|доїха|stop|transport/],
  story: ['Розкажи про місто', 'Tell me about the city', /розкаж|цікав|істор|вежа|міст[оаіу]|вінниц|tell me|interesting|history|story|city|town|vinnytsia/],
  see: ['Що тут варто побачити?', 'What’s worth seeing?', /побачи|подиви|визначн|туди піти|куди піти|прогуля|see|visit|sight|walk/],
  holiday: ['Як святкуєш?', 'How are you celebrating?', /свят|різдв|новий рік|новим роком|великд|christmas|new year|easter|holiday|celebrat/],
  joke: ['Розсміши мене', 'Make me laugh', /жарт|анекдот|смішн|розсміш|joke|funny|laugh/],
  real: ['Ти справжній житель?', 'Are you real?', /справжн|бот(?= )|бота(?= )|штучн|програм|комп.?ютер|real|robot| bot | ai |computer/],
  thanks: ['Дякую!', 'Thank you!', /дяку|спасиб|thank|thx/],
  hello: ['Привіт!', 'Hi!', /привіт|вітаю|добр(ий|ого|ої)|здоров|здрастуй|hello| hi | hey |good (morning|evening|day)/],
  bye: ['Бувай!', 'Bye!', /бувай|побачен|пока(?= )|до зустріч|щасти|bye|see you|take care/],
};
const RUDE = /дур(н|ень|еп)|ідіот|придур|заткн|відвали|лох(?= )|stupid|idiot|shut up|fuck|moron/;
const VEH = { tram: ['трамвай', 'трамвая', 'tram'], trolley: ['тролейбус', 'тролейбуса', 'trolleybus'], bus: ['автобус', 'автобуса', 'bus'] };
const KINDS = { eat: ['cafe'], shop: ['food', 'market', 'shop'], pharmacy: ['pharmacy'], bank: ['bank'], post: ['post'] };
const WAY = [['на південь', 'south'], ['на південний схід', 'south-east'], ['на схід', 'east'], ['на північний схід', 'north-east'], ['на північ', 'north'], ['на північний захід', 'north-west'], ['на захід', 'west'], ['на південний захід', 'south-west']];
const JOKES = [
  ['Питаю в кондуктора: «Цей трамвай іде на вокзал?» А він: «Іде. А ми їдемо».', 'I asked the conductor: “Does this tram walk to the station?” — “No, we ride.”'],
  ['У нас у Вінниці чекати трамвай недовго. Довго це тоді, коли запізнюєшся.', 'You never wait long for a tram in Vinnytsia. It only feels long when you are late.'],
  ['Моя дієта дуже проста: фабрика цукерок у місті ні в чому не винна, винен я.', 'My diet is simple: with a sweets factory in town, someone has to be brave.'],
  ['Сусід купив розумний годинник. Тепер у нього вдома хоч хтось розумний.', 'My neighbour bought a smart watch. Finally someone smart lives there.'],
];
/** What a person shouts by themselves. */
const CRY = {
  careful: [['Обережно!', 'Careful!'], ['Гей, дивись, куди йдеш!', 'Hey, watch where you’re going!'], ['Ой! Перепрошую.', 'Oh! Pardon me.'], ['Не штовхайся!', 'Don’t push!']],
  hey: [['Очі де, за кермом?!', 'Can’t you see where you drive?!'], ['Тротуар для людей!', 'Pavements are for people!'], ['Гальма перевір!', 'Check your brakes!'], ['Ой лишенько!', 'Oh my goodness!'], ['Куди летиш?!', 'Where’s the fire?!']],
  hurt: [['Ох… Живий, цілий. Дивись на дорогу!', 'Ow… I’m in one piece. Watch the road!'], ['Нічого собі! Пальто ж нове.', 'Wow! And the coat was new.'], ['Кудись дуже поспішаєш, так?', 'In a real hurry, are we?'], ['Все гаразд… Але так не можна!', 'I’m fine… but you can’t do that!']],
  crash: [['Ну й хто тепер платитиме за бампер?', 'And who’s paying for the bumper now?'], ['Дистанцію тримати не вчили?', 'Ever heard of keeping your distance?'], ['Я ж тільки з мийки!', 'I’ve just had it washed!'], ['Спокійно. Головне, що всі цілі.', 'Easy. The main thing is nobody’s hurt.']],
  crash2: [['Ой, і як це я його не побачив…', 'Oh no, how did I miss that…'], ['Викликаю евакуатор. Чи не викликаю?', 'Do I call a tow truck or not?']],
};
export const cry = (p, key, r = Math.random()) => { const l = pick(CRY[key] || CRY.careful, r); return p.woman ? [l[0].replace('Живий, цілий', 'Жива, ціла').replace('не побачив', 'не побачила'), l[1]] : l; };

export class Talk {
  constructor(game, p, again) { this.g = game; this.p = p; this.said = {}; this.n = 0; this.r = p.uid * .37 + game.t * .01; this.again = again; this.left = { work: 4, school: 4, pharmacy: 5, crash: 3 }[p.why] || 7; if (p.mood === 'chatty') this.left += 5; if (p.mood === 'grumpy') this.left -= 1; }
  roll() { return rnd(this.r += 1.7); }
  sex(m, f) { return this.p.woman ? f : m; }
  who() { const p = this.p, k = this.g.known.get(p.id)?.name; return k ? p.name : p.age < 18 ? (p.woman ? ['Школярка', 'Schoolgirl'] : ['Школяр', 'Schoolboy']) : p.age > 60 ? (p.woman ? ['Пані', 'Lady'] : ['Пан', 'Gentleman']) : p.woman ? ['Перехожа', 'Passer-by'] : ['Перехожий', 'Passer-by']; }
  hello() {
    const { p, g } = this, h = g.clock.h, day = h < 5 || h >= 22 ? ['Доброї ночі', 'Good evening'] : h < 11 ? ['Доброго ранку', 'Good morning'] : h < 17.5 ? ['Добрий день', 'Hello'] : ['Добрий вечір', 'Good evening'];
    if (p.crash) return ['Бачиш, що сталося? Добре хоч, усі цілі.', 'See what happened? At least nobody’s hurt.']; const feast = holiday(g.clock);
    if (this.again) return pick([['О, це знову ти! Радий бачити.', 'Oh, it’s you again! Good to see you.'], ['Ми ж уже говорили! Що цього разу?', 'We’ve met! What is it this time?']], this.roll()).map((s, i) => i || !p.woman ? s : s.replace('Радий', 'Рада'));
    if (feast && g.clock.month === 11 && g.clock.of < 27 && this.roll() < .6) return p.age > 40 ? ['Христос народився! Чим допомогти?', 'Merry Christmas! How can I help?'] : ['З Різдвом! Щось підказати?', 'Merry Christmas! Need anything?'];
    if (p.mood === 'grumpy') return pick([[`${day[0]}. Тільки швидко.`, `${day[1]}. Make it quick.`], ['Що таке?', 'What is it?']], this.roll()); if (p.mood === 'shy') return [`Е-е… ${day[0].toLowerCase()}.`, `Um… ${day[1].toLowerCase()}.`]; if (p.age < 18) return ['Привіт!', 'Hi!'];
    return pick([[`${day[0]}! Слухаю.`, `${day[1]}! Yes?`], [`${day[0]}! Чим допомогти?`, `${day[1]}! How can I help?`], [`${day[0]}!`, `${day[1]}!`]], this.roll());
  }
  /** Four or five things worth asking now. */
  options() {
    const { p, g } = this, l = []; const add = k => { if (!this.said[k] && !l.includes(k)) l.push(k); }; add('where'); if (holiday(g.clock)) add('holiday'); if (g.sky.rain || g.sky.snow || g.sky.temp < -5 || g.sky.temp > 28) add('weather'); if (this.said.who || !g.known.get(p.id)?.name) add('who');
    if (p.wait || p.stop) add('stop'); add('mood'); add('story'); add('eat'); add('job'); add('see'); add('stop'); add('home'); add('joke'); add('shop'); return [...l.slice(0, 4), 'bye'];
  }
  /** Finds the question in free text: { topic } or { to } for «how do I get to ...». */
  understand(text) {
    const s = ` ${text.toLowerCase().replace(/[’ʼ`]/g, '\'').replace(/[?!.,;:«»"“”]/g, ' ').replace(/\s+/g, ' ').trim()} `; if (s.trim().length < 2) return { topic: null }; if (RUDE.test(s)) return { topic: 'rude' };
    const topic = Object.keys(TOPICS).find(k => TOPICS[k][2].test(s)) || null, to = this.find(s, !!topic); return to ? { to } : { topic }; // «де аптека» is a kind of place, «де ПриватБанк» is one place
  }
  /** A place by name: a sight, a shop, a district or a street mentioned in the question. */
  find(s, strict = false) {
    const stem = w => w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w, plain = s.trim().split(' ').filter(w => w.length > 3 && !/^(аптек.*|банк.*|пошт.*|магазин.*|трамва.*|тролейб.*|автобус.*|маршрутк.*|зупин.*|кафе|кав[аиу]|shop|bank|pharmacy|coffee|cafe|post|office|tram|trolley.*|stop|де|тут|там|найближч.*|вулиц.*|площ.*|знаход.*|пройти|дістатис.*|дійти|доїхати|потрібн.*|можна|будь|ласка|where|street|find|nearest|does|this|that|there|what|have|about|tell|розкаж.*|скаж.*|підкаж.*|готел.*|hotel|церкв.*|church|кост.*|собор|міст|міста|місто|центр.*)$/.test(w)), words = plain.map(stem); const { p } = this; let best = null;
    const key = /вежа|вежі|вежу|water tower/.test(s) ? 'tower' : /фонтан|рошен|fountain|roshen/.test(s) ? 'fountain' : /ліверпул|бітл|liverpool|beatles/.test(s) ? 'liverpool' : /кемп|острів|острова|kempa|island/.test(s) ? 'kempa' : /савой|savoy/.test(s) ? 'savoy' : /капуцин|capuchin/.test(s) ? 'capuchin' : /собор[уаі]? |преображен|cathedral/.test(s) && !/соборн/.test(s) ? 'cathedral' : /mury| мур(и|ів|ах) /.test(s) ? 'mury' : /миколаїв|nicholas/.test(s) ? 'nicholas' : /центральн\S* м[іо]ст|central bridge/.test(s) ? 'bridge' : null;
    if (key) return SIGHTS().find(p => p.key === key); if (!words.length || !/ де | як | шук| дорог| до | пройти|дійти|доїхати|where|how|way|find|looking/.test(s)) return null;
    const hit = n => words.reduce((a, w) => a + (n.includes(w) ? w.length : 0), 0), look = (list, name, at, plus) => { for (const v of list) { const n = name(v); if (strict && !plain.some(w => ` ${n[0]} ${n[1]} `.toLowerCase().replace(/[«»"“”„.,№#-]/g, ' ').includes(stem(w).length > 5 ? ` ${stem(w)}` : ` ${w} `))) continue; const k = Math.max(hit(n[0].toLowerCase()), hit(n[1].toLowerCase())); if (k < 4) continue; const w = at(v); if (!w) continue; const score = k * 400 + plus - hyp(w.x - p.x, w.z - p.z) * .3; if (!best || score > best.score) best = { score, x: w.x, z: w.z, name: n }; } };
    look(B.poi, v => v.name, v => v, 100); look(B.district, v => v, v => ({ x: v[2], z: v[3] }), 300); const mids = new Map(); for (const e of B.edges) if (e.name && B.names[e.name]?.[0]) { const a = along(e, e.len / 2), d = hyp(a.x - p.x, a.z - p.z), m = mids.get(e.name); if (!m || d < m.d) mids.set(e.name, { d, x: a.x, z: a.z, e: e.name }); } look([...mids.values()], v => B.names[v.e], v => v, 0); return best;
  }
  toward(to) { const { p } = this, d = hyp(to.x - p.x, to.z - p.z), a = Math.atan2(to.x - p.x, to.z - p.z), w = WAY[Math.round(((a + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 4)) % 8], m = Math.round(d / 10) * 10; return d < 45 ? [`${q(to.name[0])}? Та ось же, поруч!`, `${to.name[1]}? It’s right here!`] : [`${q(to.name[0])}: ${m >= 1000 ? (m / 1000).toFixed(1).replace('.', ',') + ' км' : m + ' м'} ${w[0]}. Позначу на твоїй карті.`, `${to.name[1]}: ${m >= 1000 ? (m / 1000).toFixed(1) + ' km' : m + ' m'} ${w[1]}. I’ll mark it on your map.`]; }
  nearest(kinds) { const { p } = this, l = around('poi', p.x, p.z, 1500, v => kinds.includes(v.kind)); let best = null; for (const v of l) { const d = hyp(v.x - p.x, v.z - p.z); if (!best || d < best.d) best = { d, v }; } return best?.v || null; }

  /** The answer to a question: { text: [uk, en], to?, end? }. */
  ask(text) { const u = typeof text === 'string' && TOPICS[text] ? { topic: text } : this.understand(text); this.n++; let r; if (u.to) r = { text: this.toward(u.to), to: u.to }; else { const k = u.topic; r = k && this[k + '_'] ? this[k + '_']() : { text: this.lost() }; if (Array.isArray(r)) r = { text: r }; if (k) this.said[k] = (this.said[k] || 0) + 1; }
    if (!r.end && this.n >= this.left) { const s = this.p.crash ? ['Гаразд, поїду вже.', 'Right, I’ll be off.'] : this.p.why === 'work' || this.p.why === 'school' ? ['Вибач, запізнююся. Бувай!', 'Sorry, I’m running late. Bye!'] : ['Мушу йти. Гарного дня!', 'I must go. Have a good one!']; r.text = r.text.map((t, i) => `${t} ${s[i]}`); r.end = true; } return r; }
  lost() { return pick([['Не зовсім розумію. Спитай про дорогу, місто чи погоду.', 'I don’t quite get it. Ask me about the way, the city or the weather.'], ['Гм, навіть не знаю, що сказати. А що саме шукаєш?', 'Hm, I don’t know what to say. What are you looking for?'], [`Отут я не ${this.sex('мастак', 'мастачка')}. Може, підказати дорогу?`, 'Not my strong suit. Shall I show you the way somewhere?']], this.roll()); }
  dest() { const { p } = this, d = p.final || p.to; return { d, name: d?.poi?.name, home: d?.home }; }
  where_() {
    const { p } = this, { name, home } = this.dest(), ride = VEH[B.transit[(p.wait || p.stop)?.n]?.kind || p.from?.by || 'tram'], by = p.wait ? [` Чекаю на ${ride[0]}.`, ` I’m waiting for the ${ride[2]}.`] : p.stop ? [` Йду на ${ride[0]}.`, ` I’m walking to the ${ride[2]}.`] : p.drive ? [' Авто тут поруч стоїть.', ' My car is parked nearby.'] : p.from?.tram ? [` Щойно з ${ride[1]}, маршрут ${p.from.tram}.`, ` I’ve just got off the number ${p.from.tram} ${ride[2]}.`] : ['', ''], j = r => r.map((s, i) => s + by[i]), from = p.from?.poi?.name;
    if (p.crash) return ['Їхав собі спокійно. А тепер стою й дивлюся на бампер.', 'I was driving along quietly. Now I’m staring at a bumper.'].map((s, i) => i || !p.woman ? s : s.replace('Їхав', 'Їхала')); if (p.why === 'dog') return ['Вигулюю собаку. Точніше, це вона мене вигулює.', 'Walking the dog. Or rather, the dog is walking me.']; if (p.why === 'stroll') return j(pick([['Нікуди. Просто гуляю, день такий.', 'Nowhere. Just walking, it’s that kind of day.'], ['Провітрюю голову. Дуже раджу.', 'Clearing my head. Highly recommended.']], this.roll()));
    if (home && home === p.home) { const s = streetOf(home.x, home.z); return j(from ? [`Додому${s ? `, це ${s[0]}` : ''}. ${this.sex('Був', 'Була')} тут: ${q(from[0])}.`, `Home${s ? `, that’s ${s[1]}` : ''}. I stopped by ${from[1]}.`] : [`Додому${s ? `, це ${s[0]}` : ''}. Довгий був день.`, `Home${s ? `, that’s ${s[1]}` : ''}. It’s been a long day.`]); }
    if (!name) return j(['До знайомих, тут недалеко.', 'To see some friends, not far from here.']); const n = [q(name[0]), name[1]];
    return j({ work: [`На роботу: ${n[0]}. Краще не запізнюватися.`, `To work: ${n[1]}. Better not be late.`], school: [`На заняття: ${n[0]}.`, `To class: ${n[1]}.`], cafe: [`На каву: ${n[0]}. Мене вже чекають.`, `For coffee: ${n[1]}. Someone’s waiting for me.`], church: [`До храму: ${n[0]}.`, `To church: ${n[1]}.`], sport: [`На тренування: ${n[0]}. Обіцянка собі.`, `To work out: ${n[1]}. I promised myself.`], pharmacy: [`До аптеки: ${n[0]}. Нічого серйозного.`, `To the pharmacy: ${n[1]}. Nothing serious.`], post: ['На пошту, посилка прийшла.', 'To the post office, a parcel has arrived.'], bank: [`У банк: ${n[0]}. Сподіваюся, без черги.`, `To the bank: ${n[1]}. Hopefully no queue.`], culture: [`По культуру: ${n[0]}.`, `For some culture: ${n[1]}.`] }[p.why] || [`У справах: ${n[0]}. Треба дещо купити.`, `Errands: ${n[1]}. I need to buy a few things.`]);
  }
  mood_() { const { p, g } = this, m = { grumpy: [['Бувало й краще.', 'I’ve been better.'], ['Нормально. Було б ще краще, якби не питали.', 'Fine. Even better when nobody asks.']], shy: [['Та наче добре…', 'All right, I guess…']], chatty: [['Чудово! Сусідка нарешті повернула дриль, уявляєш?', 'Great! The neighbour finally returned my drill, can you believe it?'], ['Прекрасно! Знаєш, я щодня проходжу тут і щоразу бачу щось нове.', 'Wonderful! I pass here every day and always spot something new.']], kind: [['Добре, дякую! А ти як?', 'Good, thanks! And you?'], ['Потроху. Головне, що всі вдома здорові.', 'Getting by. Everyone at home is well, that’s what matters.']] }[p.mood]; return g.sky.rain > .4 && this.roll() < .4 ? ['Мокро, але живемо.', 'Wet, but we manage.'] : pick(m, this.roll()); }
  who_() { const { p, g } = this, k = g.known.get(p.id); if (k) k.name = true; return p.mood === 'shy' && !this.again ? [`${p.name[0]}…`, `${p.name[1]}…`] : p.age > 60 ? [`Кличте мене ${this.sex('пан', 'пані')} ${p.name[0]}.`, `Call me ${p.name[1]}.`] : pick([[`Мене звати ${p.name[0]}. Приємно!`, `I’m ${p.name[1]}. Nice to meet you!`], [`${p.name[0]}. А хто питає?`, `${p.name[1]}. Who’s asking?`]], p.mood === 'grumpy' ? .9 : .1); }
  job_() { const { p } = this, at = workplace(p)?.name; if (p.job === 'pupil') return at ? [`Я ще вчуся: ${q(at[0])}. ${this.g.clock.month === 11 && this.g.clock.of > 23 ? 'Зараз канікули!' : 'Уроків багато…'}`, `I’m at school: ${at[1]}. ${this.g.clock.month === 11 && this.g.clock.of > 23 ? 'We’re on holidays now!' : 'So much homework…'}`] : ['Я ще в школі.', 'I’m still at school.']; if (p.job === 'student') return at ? [`Студент${this.sex('', 'ка')}: ${q(at[0])}. Сесія не за горами.`, `A student: ${at[1]}. Exams are coming.`] : [`Студент${this.sex('', 'ка')}.`, 'A student.']; if (p.job === 'retired') return pick([['На пенсії. Маю нарешті час на місто й онуків.', 'Retired. Finally time for the city and the grandchildren.'], ['Своє вже відпрацювали. Тепер садок і шахи.', 'I’ve done my share. Now it’s the garden and chess.']], this.roll());
    const j = JOBS[p.job], n = [cap(j[p.woman ? 1 : 0]), cap(j[2])]; return at ? [`${n[0]}. Працюю тут: ${q(at[0])}, з ${j[4]}:00 до ${j[5]}:00.`, `${n[1]}. I work at ${at[1]}, from ${j[4]}:00 to ${j[5]}:00.`] : p.job === 'coder' ? [`${n[0]}. Працюю з дому, тому виходжу хоч повітрям подихати.`, `${n[1]}. I work from home, so I come out just to breathe.`] : [`${n[0]}. Робота не з легких, але своя.`, `${n[1]}. Not an easy job, but it’s mine.`]; }
  home_() { const { p } = this, s = streetOf(p.home.x, p.home.z), d = districtOf(p.home.x, p.home.z), f = Math.max(1, Math.round(p.home.h / 3)); if (p.mood === 'grumpy' || p.age < 14) return ['Незнайомим такого не кажу.', 'I don’t tell strangers that.']; return s ? [`${cap(s[0])}${d ? `, район ${q(d[0])}` : ''}. ${f > 4 ? `Будинок на ${f} ${plural(f, 'поверх', 'поверхи', 'поверхів')}, краєвид гарний.` : 'Тихо, до всього близько.'}`, `${s[1]}${d ? `, ${d[1]}` : ''}. ${f > 4 ? `A ${f}-storey block, the view is nice.` : 'It’s quiet and close to everything.'}`] : ['Та тут недалеко.', 'Not far from here.']; }
  weather_() { const { g } = this, w = g.sky, T = Math.round(w.temp), deg = T > 0 ? `+${T}` : String(T), k = named(w); return ({ rain: [`Дощ, ${deg}. Парасолька вдома, звісно.`, `Rain, ${deg}. My umbrella is at home, of course.`], drizzle: [`Мрячить, ${deg}. Не цукрові, не розтанемо.`, `Drizzle, ${deg}. We’re not made of sugar.`], snow: [`Сніг! ${deg}. Місто одразу як листівка.`, `Snow! ${deg}. The city looks like a postcard.`], fog: [`Туман такий, що вежі не видно. ${deg}.`, `Such fog you can’t see the tower. ${deg}.`], cloudy: [`Хмарно, ${deg}. Зате не сліпить.`, `Cloudy, ${deg}. At least no glare.`], partly: [`Трохи хмар, ${deg}. Нормальна погода для прогулянки.`, `Some clouds, ${deg}. Good enough for a walk.`], clear: g.clock.h > 7 && g.clock.h < 18 ? [`Ясно, ${deg}. Гріх сидіти вдома!`, `Clear, ${deg}. A sin to stay home!`] : [`Ясно, ${deg}. Глянь, які зорі.`, `Clear, ${deg}. Look at those stars.`] })[k] || [`Зараз ${deg}.`, `It’s ${deg}.`]; }
  time_() { const h = this.g.clock.h, s = `${two(h | 0)}:${two((h % 1) * 60 | 0)}`; return h < 5 || h > 23 ? [`Вже ${s}. Пізно, час спати.`, `It’s ${s}. Late, time for bed.`] : [`Зараз ${s}.`, `It’s ${s}.`]; }
  place(topic, none) { const v = this.nearest(KINDS[topic]); return v ? { text: this.toward(v), to: v } : none; }
  eat_() { return this.place('eat', ['Тут поруч нічого. Краще ближче до центру.', 'Nothing around here. Try closer to the centre.']); }
  shop_() { return this.place('shop', ['Поруч не пригадаю жодного.', 'I can’t think of any nearby.']); }
  pharmacy_() { return this.place('pharmacy', ['Поруч немає, пошукай ближче до центру.', 'Not nearby, look closer to the centre.']); }
  bank_() { return this.place('bank', ['Поруч немає.', 'Not nearby.']); }
  post_() { return this.place('post', ['Поруч немає.', 'Not nearby.']); }
  /** The nearest stop of the kind asked for, or of any line, and when the next one comes. */
  stop_(kind = null) {
    const { p, g } = this, mine = p.wait || p.stop, s = mine && (!kind || B.transit[mine.n].kind === kind) ? mine : stopNear(p.x, p.z, 1600, along, inside, kind), v0 = VEH[kind || 'tram']; if (!s) return kind ? [`${cap(v0[0])} сюди не ходить.`, `No ${v0[2]} comes this way.`] : ['Тут зупинок немає, хіба пішки.', 'No stops around here, you’d have to walk.']; const l = B.transit[s.n], st = l.stops[s.i], spot = s.spot || stand(l, s.i, along, inside), v = VEH[l.kind]; let eta = 1e9; const here = g.trams.some(t => t.line === s.n && t.door > .1 && Math.abs(st.s + l.nose - t.s) < 9); for (const t of g.trams) if (t.line === s.n && t.s < st.s + l.nose - .5) eta = Math.min(eta, Math.max(0, st.s - t.s) / 6.5 + l.stops.filter(v => v.s > t.s && v.s < st.s).length * 8);
    const m = Math.max(1, Math.round(eta / 60)), when = here ? [`${cap(v[0])} ${l.ref} саме стоїть на зупинці.`, `The ${l.ref} ${v[2]} is at the stop right now.`] : eta < 1e8 ? [`${cap(v[0])} ${l.ref} буде десь за ${m} хв.`, `The ${l.ref} ${v[2]} should be here in about ${m} min.`] : [`${cap(v[0])} ${l.ref} щойно поїхав, доведеться почекати.`, `The ${l.ref} ${v[2]} has just left, it’ll be a while.`], d = hyp(spot.x - p.x, spot.z - p.z); return { text: d < 25 ? when : [`Зупинка ${q(st.name[0])}, ${Math.round(d / 10) * 10} м. ${when[0]}`, `The stop is ${st.name[1]}, ${Math.round(d / 10) * 10} m away. ${when[1]}`], to: d < 25 ? null : { x: spot.x, z: spot.z, name: st.name } };
  }
  trolley_() { return this.stop_('trolley'); }
  bus_() { return this.stop_('bus'); }
  rail_() { return this.stop_('tram'); }
  story_() { const { p } = this, l = SIGHTS().map(s => ({ s, d: hyp(s.x - p.x, s.z - p.z) })).sort((a, b) => a.d - b.d), i = (p.id % 3 + (this.said.story || 0)) % l.length, { s, d } = l[i]; return { text: [`${d < 400 ? 'Ось тут поруч' : 'Знаєш таке місце'}: ${s.name[0]}. ${s.fact[0]}`, `${d < 400 ? 'Right near here' : 'You know this one'}: ${s.name[1]}. ${s.fact[1]}`], to: null }; }
  see_() { const { p } = this, l = SIGHTS().filter(s => s.key !== 'kempa' && hyp(s.x - p.x, s.z - p.z) > 90).sort((a, b) => hyp(a.x - p.x, a.z - p.z) - hyp(b.x - p.x, b.z - p.z)), s = l[(this.said.see || 0) % Math.min(4, l.length)], w = this.toward(s); return { text: w, to: s }; }
  holiday_() { const f = holiday(this.g.clock); if (!f) return ['Яке свято? Звичайний день.', 'What holiday? It’s an ordinary day.']; return this.g.clock.month === 11 && this.g.clock.of < 27 ? pick([['Удома, з родиною. Кутя, вареники й довгі розмови.', 'At home with the family. Kutia, varenyky and long talks.'], ['Уже відсвяткували, тепер ходимо в гості.', 'We’ve had the dinner, now we visit friends.'], ['Тихо цього року. Головне, що разом.', 'Quietly this year. What matters is being together.']], this.roll()) : [`${f[0]}! Зберемося з друзями.`, `${f[1]}! We’ll get together with friends.`]; }
  joke_() { const j = pick(JOKES, this.roll()); return this.p.woman ? [j[0].replace('винен я', 'винна я'), j[1]] : j; }
  real_() { return ['Я живу в цій грі: маю дім, роботу й маршрут. Відповідаю простими правилами, а не штучним інтелектом.', 'I live in this game: I have a home, a job and a route. I answer by simple rules, not by AI.']; }
  thanks_() { return pick([['Нема за що!', 'You’re welcome!'], ['Прошу!', 'Any time!']], this.roll()); }
  hello_() { return this.said.hello ? ['Та вже віталися!', 'We’ve said hello already!'] : ['Привіт-привіт!', 'Hello there!']; }
  rude_() { return { text: ['З таким тоном розмовляй сам із собою.', 'Talk to yourself in that tone.'], end: true }; }
  bye_() { const h = this.g.clock.h; return { text: h > 21 || h < 5 ? ['На добраніч!', 'Good night!'] : pick([['Бувай!', 'Bye!'], ['Щасти!', 'Good luck!'], ['Гарного дня!', 'Have a nice day!']], this.roll()), end: true }; }
}
