// What the shops and cafes of rooms.js sell. One list for the boards on the wall, the price tags and the one behind the counter, so that they never disagree.

/** Kind of place -> goods: [id, name, how one asks for it, price in hryvnias, what one carries away, the words that mean it]. Names are [Ukrainian, English]; a price of goods sold by weight is for a kilo. */
export const GOODS = {
  cafe: [
    ['espresso', ['Еспресо', 'Espresso'], ['Еспресо', 'An espresso'], 45, 'cup', /еспрес|espresso/], ['americano', ['Американо', 'Americano'], ['Американо', 'An americano'], 50, 'cup', /американо|americano/],
    ['cappuccino', ['Капучино', 'Cappuccino'], ['Капучино', 'A cappuccino'], 65, 'cup', /капуч|cappuc|capuc/], ['latte', ['Лате', 'Latte'], ['Лате', 'A latte'], 70, 'cup', / лат+е|latte/], ['flat', ['Флет вайт', 'Flat white'], ['Флет вайт', 'A flat white'], 80, 'cup', /фл[еє]т|flat white/],
    ['cocoa', ['Какао', 'Cocoa'], ['Какао', 'A cocoa'], 75, 'cup', /какао|cocoa|hot chocolate/], ['tea', ['Чай листовий', 'Leaf tea'], ['Чай', 'A tea'], 55, 'cup', / ча[йюя] | чаю| tea /], ['raf', ['Раф', 'Raf coffee'], ['Раф', 'A raf coffee'], 85, 'cup', / раф| raf /],
    ['croissant', ['Круасан', 'Croissant'], ['Круасан', 'A croissant'], 65, 'bag', /круас|croiss/], ['cake', ['Морквяний торт', 'Carrot cake'], ['Морквяний торт', 'A slice of carrot cake'], 110, 'bag', /морквян|carrot/],
    ['torte', ['Шоколадний з полуницею', 'Chocolate and strawberry'], ['Шоколадний торт', 'A slice of chocolate cake'], 125, 'bag', /шоколад|полуниц|торт|chocolate|strawberr| cake/], ['bun', ['Булочка', 'Bun'], ['Булочку', 'A bun'], 40, 'bag', /булоч| bun/], ['sernyk', ['Сирник', 'Cheesecake'], ['Сирник', 'A cheesecake'], 95, 'bag', /сирник|cheesecake/],
  ],
  bakery: [
    ['sour', ['Хліб на заквасці', 'Sourdough'], ['Хліб на заквасці', 'A sourdough loaf'], 58, 'bread', /закваск|заквас|sourdough/], ['rye', ['Житній', 'Rye bread'], ['Житній хліб', 'A rye loaf'], 49, 'bread', /житн| rye /], ['baguette', ['Багет', 'Baguette'], ['Багет', 'A baguette'], 42, 'bread', /багет|baguette/],
    ['bun', ['Булочка', 'Bun'], ['Булочку', 'A bun'], 24, 'bag', /булоч| bun/], ['croissant', ['Круасан', 'Croissant'], ['Круасан', 'A croissant'], 48, 'bag', /круас|croiss/], ['torte', ['Торт із полуницею', 'Strawberry cake'], ['Торт із полуницею', 'A strawberry cake'], 190, 'bag', /торт|полуниц| cake|strawberr/],
  ],
  food: [
    ['apple', ['Яблука', 'Apples'], ['Кілограм яблук', 'A kilo of apples'], 32, 'bag', /яблу|apple/], ['banana', ['Банани', 'Bananas'], ['Кілограм бананів', 'A kilo of bananas'], 64, 'bag', /банан|banana/], ['pear', ['Груші', 'Pears'], ['Кілограм груш', 'A kilo of pears'], 78, 'bag', /груш| pear/],
    ['lemon', ['Лимони', 'Lemons'], ['Кілограм лимонів', 'A kilo of lemons'], 96, 'bag', /лимон|lemon/], ['onion', ['Цибуля', 'Onions'], ['Кілограм цибулі', 'A kilo of onions'], 18, 'bag', /цибул|onion/], ['potato', ['Картопля', 'Potatoes'], ['Кілограм картоплі', 'A kilo of potatoes'], 22, 'bag', /картопл|бараб|potato/],
    ['milk', ['Молоко', 'Milk'], ['Молоко', 'A carton of milk'], 52, 'bag', /молок| milk/], ['tomatoes', ['Томати в банці', 'Tinned tomatoes'], ['Томати в банці', 'A tin of tomatoes'], 48, 'bag', /томат|помідор|tomato/], ['beans', ['Квасоля', 'Baked beans'], ['Квасолю', 'A tin of beans'], 44, 'bag', /квасол| bean/],
  ],
  books: [
    ['quiet', ['«Тиша»', '“Silence”'], ['Роман «Тиша»', 'The novel “Silence”'], 280, 'book', /тиш[аі]|silence|роман|novel/], ['river', ['«Ріка»', '“The River”'], ['Повість «Ріка»', 'The story “The River”'], 320, 'book', /рік[аиу] |повіст|the river/], ['garden', ['«Сад»', '“The Garden”'], ['Вірші «Сад»', 'The poems “The Garden”'], 210, 'book', / сад |вірш|поез|poe(m|try)|garden/],
    ['wood', ['«Ліс»', '“The Forest”'], ['Атлас «Ліс»', 'The atlas “The Forest”'], 540, 'book', / ліс |атлас|forest|atlas/], ['town', ['«Місто»', '“The City”'], ['Оповідання «Місто»', 'The stories “The City”'], 295, 'book', /оповід|^ міст[оа] $|^ the city $|stories/],
  ],
};
/** What sellers advise first, by kind: the id and why. */
export const ADVICE = {
  cafe: [['cappuccino', ['Капучино. Зерно свіже, обсмажили у вівторок.', 'The cappuccino. The beans are fresh, roasted on Tuesday.']], ['torte', ['Шоколадний торт із полуницею. До вечора не доживає.', 'The chocolate cake with strawberries. It never lasts till evening.']], ['cocoa', ['У таку погоду какао. Перевірено.', 'Cocoa, in this weather. Tried and tested.']]],
  bakery: [['sour', ['Хліб на заквасці, ще теплий. Чуєш, як пахне?', 'The sourdough, it’s still warm. Can you smell it?']], ['croissant', ['Круасани. Листкове тісто робимо самі, щоночі.', 'Croissants. We make the dough ourselves, every night.']], ['rye', ['Житній. Він і через три дні смачний.', 'The rye. It’s still good three days later.']]],
  food: [['apple', ['Яблука беріть, вінницькі. Хрумкі!', 'Take the apples, they’re local. Crunchy!']], ['milk', ['Молоко зранку привезли.', 'The milk came in this morning.']], ['banana', ['Банани саме дозріли. Завтра вже не те.', 'The bananas are just ripe. Tomorrow is too late.']]],
  books: [['town', ['Оповідання «Місто». Там про такі самі вулиці, як наші.', 'The stories “The City”. It has streets just like ours.']], ['quiet', ['Роман «Тиша». Прочитали вдвох із мамою, обоє плакали.', 'The novel “Silence”. My mum and I both read it, we both cried.']], ['garden', ['Вірші «Сад». Тоненька, якраз на один вечір.', 'The poems “The Garden”. A thin one, just right for an evening.']]],
};
/** What price tags there are, in the order they are printed: 'kind id'. */
export const TAGS = ['apple', 'banana', 'pear', 'lemon', 'onion', 'potato', 'milk', 'tomatoes', 'beans', 'milk', 'tomatoes', 'beans'].map(k => `food ${k}`).concat(['croissant', 'cake', 'bun', 'torte'].map(k => `cafe ${k}`), ['croissant', 'baguette', 'bun', 'torte'].map(k => `bakery ${k}`));
export const good = (kind, id) => GOODS[kind].find(g => g[0] === id) || null;
/** What one does with a thing: the verb (a word of words.js), how many times until it is gone (none: it stays), and what is seen in the hand instead of the paper bag. By the id, or by 'kind id' where the same word means another thing. */
const drink = { verb: 'drink', parts: 4 }, eat = (parts, piece) => ({ verb: 'eat', parts, piece });
export const USES = {
  espresso: { verb: 'drink', parts: 2 }, americano: drink, cappuccino: drink, latte: drink, flat: drink, cocoa: drink, tea: drink, raf: drink, milk: { verb: 'drink', parts: 5, piece: 'carton' },
  sour: eat(8), rye: eat(8), baguette: eat(6), bun: eat(3, 'bun'), croissant: eat(3, 'croissant'), cake: eat(4, 'cake'), torte: eat(4, 'torte'), 'bakery torte': eat(12, 'torte'), sernyk: eat(4, 'sernyk'),
  apple: eat(5, 'apple'), banana: eat(6, 'banana'), pear: eat(5, 'pear'), lemon: eat(7, 'lemon'), onion: { verb: 'smell', piece: 'onion' }, potato: { verb: 'smell', piece: 'potato' }, tomatoes: { verb: 'shake', piece: 'tin' }, beans: { verb: 'shake', piece: 'tin' },
  quiet: { verb: 'read' }, river: { verb: 'read' }, garden: { verb: 'read' }, wood: { verb: 'read' }, town: { verb: 'read' },
};
/** What one thinks of it. */
export const TASTE = {
  espresso: ['Міцна. Очі розплющились.', 'Strong. Eyes wide open.'], americano: ['Гаряча. Саме для прогулянки.', 'Hot. Just right for a walk.'], cappuccino: ['Пінка лишилась на носі.', 'Foam on the nose.'], latte: ['М’яко й молочно.', 'Soft and milky.'], flat: ['Кава є, і молоко не заважає.', 'Coffee first, milk second.'], cocoa: ['Як у дитинстві.', 'Like being a child again.'], tea: ['Зігріває руки.', 'It warms the hands.'], raf: ['Солодка, майже десерт.', 'Sweet, almost a dessert.'], milk: ['Холодне. Вуса є.', 'Cold. A milk moustache.'],
  sour: ['Скоринка хрумтить.', 'The crust crackles.'], rye: ['Пахне кмином.', 'It smells of caraway.'], baguette: ['Кінчик завжди найсмачніший.', 'The end is always the best bit.'], bun: ['Ще м’яка.', 'Still soft.'], croissant: ['Крихти всюди.', 'Crumbs everywhere.'], cake: ['Морква, а смачно.', 'Carrot, and yet delicious.'], torte: ['Полуниця дісталась першою.', 'The strawberry went first.'], sernyk: ['Ніжний, з ваніллю.', 'Tender, with vanilla.'],
  apple: ['Хрум!', 'Crunch!'], banana: ['Стиглий.', 'Ripe.'], pear: ['Сік тече по руці.', 'Juice down the hand.'], lemon: ['Ой, кисло!', 'Ooh, sour!'], onion: ['Аж сльози.', 'It brings tears.'], potato: ['Пахне землею. Це на вечерю.', 'It smells of earth. This is for supper.'], tomatoes: ['Хлюпає. Відкривачка вдома.', 'It sloshes. The tin opener is at home.'], beans: ['Торохтить. Відкривачка вдома.', 'It rattles. The tin opener is at home.'],
};
/** The pages of the five invented books; one reads them round and round. */
export const READ = {
  quiet: [['Найдужче тиша чути о п’ятій ранку, коли перший трамвай ще стоїть у депо.', 'Silence is loudest at five in the morning, while the first tram is still in the depot.'], ['Мама казала: не грюкай дверима, вони все пам’ятають.', 'Mum used to say: don’t slam the door, it remembers everything.'], ['Він хотів щось відповісти, але за вікном пішов сніг, і стало не треба.', 'He meant to answer, but it began to snow outside, and there was no need.']],
  river: [['Ріка не поспішала. Поспішали всі, хто на неї дивився.', 'The river was in no hurry. Everyone who looked at it was.'], ['Дід кидав камінець і рахував уголос. Сім. Більше ніхто не вмів.', 'Grandad threw a stone and counted aloud. Seven. Nobody else could.'], ['Під мостом вода темніша, але то лише тінь.', 'Under the bridge the water is darker, but that is only the shade.']],
  garden: [['Яблуня стара, / а цвіте, наче вперше. / Не кажи їй.', 'The apple tree is old / and blooms as if for the first time. / Don’t tell her.'], ['Дощ пройшов садом, / кожному листку / сказав щось окреме.', 'Rain went through the garden / and told each leaf / something of its own.'], ['Лавка порожня. / Сонце сіло на неї / перше.', 'The bench is empty. / The sun sat down on it / first.']],
  wood: [['Граб. Кора сіра й гладенька, стовбур ніби з м’язами.', 'Hornbeam. The bark is grey and smooth, the trunk looks muscled.'], ['Дуб. Листя тримає до зими, а часом і всю зиму.', 'Oak. It keeps its leaves till winter, and sometimes all through it.'], ['Липа. Узнаєш із заплющеними очима, у липні.', 'Lime. You know it with your eyes shut, in July.']],
  town: [['На Соборній кожен хоч раз ішов повільніше, ніж треба.', 'On Soborna everybody has walked slower than they had to, at least once.'], ['Кондукторка знала всіх пасажирів за рукавичками.', 'The conductor knew all her passengers by their gloves.'], ['Вежа показувала свій час, і місто з нею не сперечалося.', 'The tower kept its own time, and the city did not argue.']],
};
