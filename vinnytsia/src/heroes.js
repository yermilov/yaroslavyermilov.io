// Whom one may walk through the city as, chosen in the menu. All of them are invented, and none is one of the thirty of residents.js: those have a day of their own.
// They differ in looks alone: everyone walks, swims and drives the same. Plain data; people.js dresses them, main.js shows them in the menu.
//
// body: which of the ten bodies of people.js (0 to 4 men, 1 and 2 of them old; 5 to 9 women), tall: times the body, pack: 8 a backpack, 16 a shoulder bag,
// coat: 256 a puffer jacket, 4 a long coat, 0 a plain one, umb: which umbrella. The colours are linear light, not sRGB; hair multiplies the colour of the picture, shirt is what is under the coat.
export const HEROES = [
  { name: ['Остап', 'Ostap'], bio: ['Приїхав на вихідні з самим наплічником.', 'Here for the weekend with just a backpack.'], body: 0, tall: 1.02, pack: 8, coat: 256, umb: 5,
    colours: { coat: [.40, .095, .026], leg: [.030, .040, .070], hat: [.035, .045, .05], scarf: [.30, .27, .21], bag: [.045, .06, .05], shirt: [.42, .11, .03], hair: [.95, .95, .95] } },
  { name: ['Леся', 'Lesia'], bio: ['Художниця. Шукає, що намалювати.', 'An artist looking for something to paint.'], woman: 1, body: 6, tall: .98, pack: 16, coat: 256, umb: 6,
    colours: { coat: [.52, .30, .035], leg: [.045, .065, .12], hat: [.30, .05, .04], scarf: [.04, .13, .13], bag: [.16, .075, .03], shirt: [.05, .17, .16], hair: [1.1, .85, .7] } },
  { name: ['Кирило', 'Kyrylo'], bio: ['Студент. Першу пару вже проспав.', 'A student who has slept through the first class.'], body: 3, tall: 1.05, pack: 8, coat: 256, umb: 1,
    colours: { coat: [.025, .11, .13], leg: [.022, .023, .028], hat: [.20, .035, .03], scarf: [.02, .02, .024], bag: [.20, .035, .03], shirt: [.50, .49, .45], hair: [.8, .75, .7] } },
  { name: ['Віра', 'Vira'], bio: ['Лікарка. Сьогодні в неї вихідний.', 'A doctor on her day off.'], woman: 1, body: 8, tall: 1, pack: 16, coat: 4, umb: 3,
    colours: { coat: [.20, .022, .035], leg: [.020, .021, .026], hat: [.42, .38, .33], scarf: [.42, .38, .33], bag: [.022, .018, .017], shirt: [.55, .52, .47], hair: [.75, .65, .6] } },
  { name: ['Зиновій', 'Zynovii'], bio: ['На пенсії. Пам’ятає ще старі трамваї.', 'Retired. He remembers the old trams.'], old: 1, body: 1, tall: .98, pack: 0, coat: 4, umb: 0,
    colours: { coat: [.075, .080, .060], leg: [.060, .052, .042], hat: [.045, .048, .055], scarf: [.10, .15, .22], bag: [.06, .04, .025], shirt: [.16, .22, .30], hair: [1, 1, 1] } },
  { name: ['Ніна', 'Nina'], bio: ['Тренерка. Пів міста обходить пішки.', 'A coach who walks half the city on foot.'], woman: 1, body: 5, tall: .96, pack: 8, coat: 0, umb: 4,
    colours: { coat: [.13, .075, .22], leg: [.040, .036, .045], hat: [.36, .10, .16], scarf: [.50, .42, .36], bag: [.07, .03, .03], shirt: [.30, .20, .36], hair: [.9, .8, .75] } },
];
/** In the picture a hero is somebody with a number below nought: -1 is the first of the list. */
export const heroOf = who => HEROES[-1 - who];
