export type Category = 'Wszystko' | 'Lunch dnia' | 'Przystawki' | 'Zupy' | 'Dania główne' | 'Desery' | 'Napoje'

export type Product = {
  id: string
  name: string
  description: string
  category: Exclude<Category, 'Wszystko'>
  price: number
  image: string
  imageFit?: 'contain'
  tag?: string
}

export const products: Product[] = [
  // Przystawki — ceny i kompozycje inspirowane typowymi kartami polskich restauracji.
  { id: 'tatar', name: 'Tatar wołowy', description: 'Siekana wołowina, żółtko, ogórek kiszony, cebulka i grzanki', category: 'Przystawki', price: 3900, image: 'menu/tatar.webp' },
  { id: 'bruschetta', name: 'Bruschetta z pomidorami', description: 'Grzanki, dojrzałe pomidory, bazylia i oliwa', category: 'Przystawki', price: 2600, image: 'menu/bruschetta.webp', tag: 'Wegetariańskie' },
  { id: 'cheese', name: 'Ser panierowany z żurawiną', description: 'Chrupiący ser, żurawina i sałata z winegretem', category: 'Przystawki', price: 2900, image: 'menu/cheese.webp' },
  { id: 'fries', name: 'Frytki z dipem czosnkowym', description: 'Złociste frytki i domowy sos czosnkowy', category: 'Przystawki', price: 1600, image: 'menu/fries.webp' },
  { id: 'herring', name: 'Śledź w oleju', description: 'Filety śledziowe, cebulka, olej lniany i pieczywo', category: 'Przystawki', price: 2400, image: 'menu/herring.webp' },
  { id: 'lard', name: 'Chleb ze smalcem i ogórkiem', description: 'Domowy smalec, ogórek kiszony i świeży chleb', category: 'Przystawki', price: 1800, image: 'menu/lard.webp', tag: 'Domowy klasyk' },
  { id: 'potato-pancakes-starter', name: 'Placki ziemniaczane', description: 'Chrupiące placki ze śmietaną i koperkiem', category: 'Przystawki', price: 2200, image: 'menu/potato-pancakes-starter.webp', tag: 'Wegetariańskie' },
  { id: 'oscypek', name: 'Grillowany oscypek', description: 'Podhalański ser z konfiturą z żurawiny', category: 'Przystawki', price: 2700, image: 'menu/oscypek.webp' },
  { id: 'pate', name: 'Pasztet domowy', description: 'Pasztet pieczony, konfitura z cebuli i pieczywo', category: 'Przystawki', price: 2500, image: 'menu/pate.webp' },
  { id: 'vegetable-salad', name: 'Sałatka jarzynowa', description: 'Warzywa korzeniowe, jajko, groszek i majonez', category: 'Przystawki', price: 1900, image: 'menu/vegetable-salad.webp', tag: 'Wegetariańskie' },

  // Zupy
  { id: 'soup', name: 'Rosół domowy', description: 'Bulion drobiowo-wołowy, makaron, marchew i natka pietruszki', category: 'Zupy', price: 1900, image: 'menu/soup.webp', tag: 'Domowy klasyk' },
  { id: 'zurek', name: 'Żurek z jajkiem i kiełbasą', description: 'Zakwas żytni, biała kiełbasa, jajko i majeranek', category: 'Zupy', price: 2600, image: 'menu/zurek.webp' },
  { id: 'tomato-soup', name: 'Krem pomidorowy', description: 'Pomidory, śmietanka, bazylia i grzanki', category: 'Zupy', price: 2200, image: 'menu/tomato-soup.webp', tag: 'Łagodny smak' },
  { id: 'borscht', name: 'Barszcz czerwony', description: 'Aromatyczny barszcz z majerankiem, podawany z uszkami', category: 'Zupy', price: 2400, image: 'menu/borscht.webp' },
  { id: 'tripe-soup', name: 'Flaki wołowe', description: 'Tradycyjna zupa wołowa z majerankiem i warzywami', category: 'Zupy', price: 2800, image: 'menu/tripe-soup.webp' },
  { id: 'pickle-soup', name: 'Zupa ogórkowa', description: 'Kiszone ogórki, ziemniaki, marchew i koperek', category: 'Zupy', price: 2100, image: 'menu/pickle-soup.webp', tag: 'Domowy klasyk' },
  { id: 'mushroom-soup', name: 'Zupa grzybowa', description: 'Leśne grzyby, śmietanka i łazanki', category: 'Zupy', price: 2600, image: 'menu/mushroom-soup.webp' },
  { id: 'cabbage-soup', name: 'Kapuśniak', description: 'Kiszona kapusta, ziemniaki i wędzonka', category: 'Zupy', price: 2300, image: 'menu/cabbage-soup.webp' },
  { id: 'cold-beet-soup', name: 'Chłodnik litewski', description: 'Botwinka, kefir, ogórek, rzodkiewka i jajko', category: 'Zupy', price: 2400, image: 'menu/cold-beet-soup.webp', tag: 'Sezonowy' },
  { id: 'barley-soup', name: 'Krupnik', description: 'Kasza jęczmienna, warzywa korzeniowe i natka', category: 'Zupy', price: 2000, image: 'menu/barley-soup.webp' },

  // Dania główne
  { id: 'margherita', name: 'Pizza Margherita', description: 'Sos pomidorowy, mozzarella, świeża bazylia i oliwa', category: 'Dania główne', price: 3400, image: 'menu/margherita.webp', tag: 'Bez mięsa' },
  { id: 'pomodoro', name: 'Spaghetti al pomodoro', description: 'Makaron w sosie z pomidorów, czosnku i oliwy ze świeżą bazylią', category: 'Dania główne', price: 3200, image: 'menu/pomodoro.webp', tag: 'Bez mięsa' },
  { id: 'falafel', name: 'Falafel z hummusem', description: 'Kotleciki z ciecierzycy, hummus, ogórek, pomidor i sos tahini', category: 'Dania główne', price: 3500, image: 'menu/falafel.webp', tag: 'Bez mięsa' },
  { id: 'chicken-tacos', name: 'Tacos z kurczakiem', description: 'Kukurydziane tortille, grillowany kurczak, salsa pomidorowa, kolendra i limonka', category: 'Dania główne', price: 3800, image: 'menu/chicken-tacos.webp' },
  { id: 'cutlet', name: 'Kotlet schabowy', description: 'Panierowany schab, ziemniaki puree i mizeria', category: 'Dania główne', price: 4200, image: 'menu/cutlet.webp', tag: 'Bestseller' },
  { id: 'pierogi', name: 'Pierogi ruskie', description: 'Ręcznie lepione pierogi z twarogiem i ziemniakami, cebulka', category: 'Dania główne', price: 3200, image: 'menu/pierogi.webp' },
  { id: 'salmon', name: 'Łosoś pieczony', description: 'Filet z łososia, pieczone ziemniaki i warzywa sezonowe', category: 'Dania główne', price: 5200, image: 'menu/salmon.webp' },
  { id: 'burger', name: 'Burger wołowy', description: 'Wołowina, cheddar, sałata, pomidor i sos firmowy', category: 'Dania główne', price: 3900, image: 'menu/burger.webp' },
  { id: 'golonka', name: 'Golonka pieczona', description: 'Długo pieczona golonka, kapusta zasmażana i chrzan', category: 'Dania główne', price: 4900, image: 'menu/golonka.webp' },
  { id: 'duck', name: 'Kaczka pieczona z jabłkiem', description: 'Udko kaczki, pieczone jabłko, kluski i modra kapusta', category: 'Dania główne', price: 5900, image: 'menu/duck.webp', tag: 'Specjał szefa' },
  { id: 'bigos', name: 'Bigos staropolski', description: 'Kapusta kiszona i świeża, mięsa, kiełbasa i przyprawy', category: 'Dania główne', price: 3600, image: 'menu/bigos.webp' },
  { id: 'cabbage-rolls', name: 'Gołąbki w sosie pomidorowym', description: 'Liście kapusty, farsz mięsno-ryżowy i sos pomidorowy', category: 'Dania główne', price: 3400, image: 'menu/cabbage-rolls.webp' },
  { id: 'hungarian-pancake', name: 'Placek po węgiersku', description: 'Duży placek ziemniaczany z gulaszem i kleksem śmietany', category: 'Dania główne', price: 3900, image: 'menu/hungarian-pancake.webp' },
  { id: 'dumplings-meat', name: 'Pierogi z mięsem', description: 'Pierogi z farszem mięsnym, okraszone cebulką', category: 'Dania główne', price: 3300, image: 'menu/dumplings-meat.webp' },

  // Desery
  { id: 'cake', name: 'Sernik domowy', description: 'Kremowy sernik z sosem owocowym', category: 'Desery', price: 2100, image: 'menu/cake.webp', tag: 'Domowy wypiek' },
  { id: 'apple-pie', name: 'Szarlotka na ciepło', description: 'Jabłka z cynamonem, kruszonka i gałka lodów', category: 'Desery', price: 2300, image: 'menu/apple-pie.webp' },
  { id: 'icecream', name: 'Lody waniliowe', description: 'Trzy gałki lodów z polewą czekoladową', category: 'Desery', price: 1700, image: 'menu/icecream.webp' },
  { id: 'pancakes-sweet', name: 'Naleśniki z twarogiem', description: 'Naleśniki z waniliowym twarogiem i sosem malinowym', category: 'Desery', price: 2400, image: 'menu/pancakes-sweet.webp' },
  { id: 'racuchy', name: 'Racuchy z jabłkami', description: 'Puszyste racuchy oprószone cukrem pudrem', category: 'Desery', price: 2200, image: 'menu/racuchy.webp', tag: 'Domowy klasyk' },
  { id: 'poppy-cake', name: 'Makowiec', description: 'Makowiec zawijany z bakaliami i lukrem', category: 'Desery', price: 1900, image: 'menu/poppy-cake.webp' },
  { id: 'cream-cake', name: 'Kremówka', description: 'Ciasto francuskie, krem waniliowy i cukier puder', category: 'Desery', price: 2100, image: 'menu/cream-cake.webp' },
  { id: 'gingerbread', name: 'Piernik z powidłami', description: 'Korzenne ciasto, powidła śliwkowe i delikatna polewa', category: 'Desery', price: 1800, image: 'menu/gingerbread.webp' },
  { id: 'paczki', name: 'Pączek z konfiturą', description: 'Puszysty pączek z konfiturą różaną i cukrem pudrem', category: 'Desery', price: 1200, image: 'menu/paczki.webp' },
  { id: 'cheesecake-brownie', name: 'Brownie czekoladowe', description: 'Wilgotne ciasto czekoladowe z sosem waniliowym', category: 'Desery', price: 2000, image: 'menu/cheesecake-brownie.webp' },

  // Napoje
  { id: 'coca-cola', name: 'Coca-Cola', description: 'Klasyczna cola — puszka 330 ml', category: 'Napoje', price: 1000, image: 'menu/coca-cola.webp', imageFit: 'contain' },
  { id: 'fanta', name: 'Fanta', description: 'Gazowany napój pomarańczowy — puszka 330 ml', category: 'Napoje', price: 1000, image: 'menu/fanta.webp', imageFit: 'contain' },
  { id: 'sprite', name: 'Sprite', description: 'Gazowany napój cytrynowo-limonkowy — puszka 330 ml', category: 'Napoje', price: 1000, image: 'menu/sprite.webp', imageFit: 'contain' },
  { id: 'lemonade', name: 'Lemoniada domowa', description: 'Cytryna, mięta i lód — 400 ml', category: 'Napoje', price: 1400, image: 'menu/lemonade.webp', tag: 'Orzeźwiająca' },
  { id: 'compote', name: 'Kompot dnia', description: 'Domowy napój owocowy — 250 ml', category: 'Napoje', price: 800, image: 'menu/compote.webp' },
  { id: 'coffee', name: 'Kawa mleczna', description: 'Świeżo parzona kawa z mlekiem', category: 'Napoje', price: 1300, image: 'menu/coffee.webp' },
  { id: 'tea', name: 'Herbata z cytryną', description: 'Czarna herbata, cytryna i miód podawany osobno', category: 'Napoje', price: 1000, image: 'menu/tea.webp' },
  { id: 'still-water', name: 'Woda niegazowana', description: 'Woda mineralna — 330 ml', category: 'Napoje', price: 800, image: 'menu/still-water.webp' },
  { id: 'sparkling-water', name: 'Woda gazowana', description: 'Woda mineralna — 330 ml', category: 'Napoje', price: 800, image: 'menu/sparkling-water.webp' },
  { id: 'apple-juice', name: 'Sok jabłkowy', description: 'Sok 100% — 250 ml', category: 'Napoje', price: 900, image: 'menu/apple-juice.webp' },
  { id: 'orange-juice', name: 'Sok pomarańczowy', description: 'Świeżo wyciskany sok z pomarańczy — 250 ml', category: 'Napoje', price: 1400, image: 'menu/orange-juice.webp' },
  { id: 'strawberry-smoothie', name: 'Koktajl truskawkowy', description: 'Truskawki i jogurt naturalny — 300 ml', category: 'Napoje', price: 1600, image: 'menu/strawberry-smoothie.webp' },
  { id: 'orangeade', name: 'Oranżada rzemieślnicza', description: 'Gazowany napój pomarańczowy — 250 ml', category: 'Napoje', price: 1000, image: 'menu/orangeade.webp' },
  { id: 'espresso', name: 'Espresso', description: 'Mała czarna kawa — pojedyncze espresso', category: 'Napoje', price: 1000, image: 'menu/espresso.webp' },
  { id: 'hot-chocolate', name: 'Gorąca czekolada', description: 'Gęsta czekolada na mleku, podawana na gorąco', category: 'Napoje', price: 1600, image: 'menu/hot-chocolate.webp' },
]
