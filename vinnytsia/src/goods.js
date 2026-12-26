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
