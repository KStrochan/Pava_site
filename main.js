/* ══════════════════════════════════════
   PAVA Restaurant — Menu JavaScript
   ══════════════════════════════════════ */

// ─── MENU DATA ────────────────────────
const MENU = {
  pizza: {
    title: 'Піца',
    num: '01',
    note: 'Діаметр 30 см · тісто вистоюється понад 12 годин · моцарела власного приготування · подається з сирним соусом',
    items: [
      { id:'p1',  name:'Фальконе',         price:330, desc:'курка, крем-сир, помідор, моцарела, рукола, песто', weight:'400г' },
      { id:'p2',  name:'Пава',             price:285, desc:'вершковий соус, курка, каперси, помідори чері, рукола, соус песто, моцарела', weight:'400г', badge:'фірмова' },
      { id:'p3',  name:'Карбонара',        price:330, desc:'вершки, моцарела, бекон, пармезан, крем-сир, орегано', weight:'450г' },
      { id:'p4',  name:'Верона',           price:310, desc:'шинка, печериці, моцарела, крем-сир, вершки', weight:'400г' },
      { id:'p5',  name:'М\'ясна',          price:290, desc:'соус томатний, шинка, салямі, ковбаски мисливські, моцарела', weight:'500г' },
      { id:'p6',  name:'Іспана',           price:260, desc:'салямі, бекон, мисливські ковбаски, кукурудза, моцарела, перець болгарський' },
      { id:'p7',  name:'Кон біра',         price:295, desc:'моцарела, салямі, куряче філе, вершки, лазур, соус неаполітанський', weight:'450г' },
      { id:'p8',  name:'Чотири сири',      price:360, desc:'сири гауда, лазур, два види моцарели' },
      { id:'p9',  name:'Цезаре',           price:350, desc:'соус вершковий, бекон копчений, філе куряче, мікс салат, помідор чері, моцарела, пармезан', weight:'550г' },
      { id:'p10', name:'Гавайська',        price:280, desc:'вершковий соус, бекон, шинка, курка, ананас, моцарела', weight:'500г' },
      { id:'p11', name:'Медово-цибулева',  price:235, desc:'соус томатний, салямі, мед, маслини, цибуля червона, моцарела' },
      { id:'p12', name:'Салямі',           price:250, desc:'моцарела, салямі, орегано, соус неаполітанський', weight:'400г' },
      { id:'p13', name:'Дьявола 🌶',       price:290, desc:'салямі, чорізо, перець чилі, моцарела, пішта, соус неаполітанський', weight:'400г' },
    ]
  },
  starters: {
    title: 'Закуски',
    num: '02',
    items: [
      { id:'s1', name:'Дошка домашнього м\'ясного', price:200, desc:'буженина, полядвиця, курячий рулет, домашня ковбаса' },
      { id:'s2', name:'Дошка елітних сирів',        price:560 },
      { id:'s3', name:'Паштет печінковий',           price:160, desc:'з апельсином та грінками', weight:'170г' },
      { id:'s4', name:'Намазки з чіпсами і грінками',price:160, weight:'200г' },
      { id:'s5', name:'Оселедець з картоплею',       price:220 },
      { id:'s6', name:'Закуска хлопська',            price:140 },
      { id:'s7', name:'Домашні чері аля аджіка',     price:150 },
      { id:'s8', name:'Дошка антіпасті',             price:480 },
    ]
  },
  salads: {
    title: 'Салати',
    num: '03',
    items: [
      { id:'sal1',  name:'З печеними овочами та телятиною', price:340, desc:'в горіховому соусі', weight:'250г' },
      { id:'sal2',  name:'Помідори з крем-сиром',           price:240, weight:'250г' },
      { id:'sal3',  name:'З курочки та томленим перцем',    price:280, weight:'250г' },
      { id:'sal4',  name:'Пава',                            price:260, desc:'з карамелізованою грушею, насінням гарбуза та сиром лазур', weight:'250г', badge:'фірмовий' },
      { id:'sal5',  name:'З креветками та страчателлою',    price:410, weight:'250г' },
      { id:'sal6',  name:'Овочевий з фетою',                price:220, weight:'250г' },
      { id:'sal7',  name:'З курочкою та сиром лазур',       price:260, weight:'250г' },
      { id:'sal8',  name:'З буряка та мусом фети',          price:215, weight:'250г' },
      { id:'sal9',  name:'Цезар з куркою',                  price:260, weight:'250г' },
      { id:'sal10', name:'З крабами фрі та яєчним мусом',  price:220, weight:'250г' },
      { id:'sal11', name:'З індички',                       price:250, weight:'250г' },
      { id:'sal12', name:'Цезар з лососем',                 price:370, weight:'250г' },
      { id:'sal13', name:'З хрусткої капусти',              price:120, weight:'250г' },
    ]
  },
  pasta: {
    title: 'Пасти та Равіолі',
    num: '04',
    note: 'Готуємо пасту власноручно з італійського борошна',
    items: [
      { id:'pa1', name:'З креветками',                    price:280 },
      { id:'pa2', name:'З куркою та грибами',             price:200 },
      { id:'pa3', name:'З телятиною та пікантним соусом', price:240 },
      { id:'pa4', name:'Карбонара',                       price:230 },
      { id:'pa5', name:'Сирна паста',                     price:140 },
      { id:'pa6', name:'Равіолі рікотта-томат',           price:270 },
    ]
  },
  soups: {
    title: 'Супи',
    num: '05',
    items: [
      { id:'so1', name:'Борщик селянський',    price:130, weight:'350мл' },
      { id:'so2', name:'Грибна юшка',          price:170, weight:'350мл' },
      { id:'so3', name:'Закарпатський бограч', price:180, weight:'350мл' },
      { id:'so4', name:'Бульйон курячий',      price:130, weight:'350мл' },
      { id:'so5', name:'Сирний крем-суп',      price:170, weight:'200мл' },
      { id:'so6', name:'Крем-суп грибний',     price:140, weight:'200мл' },
    ]
  },
  mains: {
    title: 'Фірмові страви',
    num: '06',
    items: [
      { id:'m1',  name:'Шашлик зі свинної шиї',                   price:560, weight:'100г' },
      { id:'m2',  name:'Шашлик зі свинної вирізки',               price:265, weight:'100г' },
      { id:'m3',  name:'Шашлик з курячого філе',                  price:560, weight:'100г' },
      { id:'m4',  name:'Друнгер',                                  price:320, desc:'дерун, котлета зі свинини, соуси, зелень', weight:'250г' },
      { id:'m5',  name:'Банош з сиром та шкварками',              price:295, weight:'300г' },
      { id:'m6',  name:'Стейк яловичий',                          price:530, desc:'з картоплею фрі', weight:'350г' },
      { id:'m7',  name:'Стейк свинний',                           price:350, desc:'з запеченою картоплею та гранатовим соусом', weight:'300г' },
      { id:'m8',  name:'Стейк курячий з броколі',                 price:330, weight:'250г' },
      { id:'m9',  name:'Свинна вирізка з грибним соусом',         price:270, weight:'300г' },
      { id:'m10', name:'Свинина з манго',                         price:260, desc:'філе свинини, манго гриль, соте з томатів', weight:'250г' },
      { id:'m11', name:'Курочка з страчателлою',                  price:270, weight:'350г' },
      { id:'m12', name:'Курочка фрі з сиром чедар',               price:280, weight:'300г' },
      { id:'m13', name:'Селянська сковорідка',                    price:310, desc:'зі свининою та квашеним огірком', weight:'300г' },
      { id:'m14', name:'Запечена сковорідка',                     price:200, desc:'з куркою, грибами та сиром чедер' },
      { id:'m15', name:'Сковорідка з курочкою та томленим перцем',price:175 },
      { id:'m16', name:'Деруни запечені з грибами',               price:260, weight:'300г' },
      { id:'m17', name:'Вареники м\'ясні в сметанковому кремі',   price:125 },
      { id:'m18', name:'Вареники з картоплею',                    price:490, desc:'з грибами, шкварками з бекону, сметаною', weight:'300г' },
      { id:'m19', name:'Стейк з лосося',                          price:125, weight:'100г' },
      { id:'m20', name:'Форель у сметанковому соусі',             price:490, weight:'100г' },
      { id:'m21', name:'Креветки у ніжному соусі',                price:260, desc:'з вершками та зеленню', weight:'200г' },
    ]
  },
  company: {
    title: 'Страви на компанію',
    num: '07',
    items: [
      { id:'c1', name:'Плато гриль з овочами', price:1100, desc:'філе свинне, стейк свинний, стейк курячий, овочі гриль', weight:'1000г' },
      { id:'c2', name:'Сир сулугуні з ягідним соусом', price:320, weight:'400г' },
      { id:'c3', name:'Тарілка фрі', price:660, desc:'сирні палички, кільця цибулеві, картопля фрі, нагетси, крильця', weight:'1000г' },
      { id:'c4', name:'Крильця BBQ', price:320, weight:'500г' },
      { id:'c5', name:'Деруни зі сметаною', price:550, weight:'500г' },
    ]
  },
  sides: {
    title: 'Гарніри',
    num: '08',
    items: [
      { id:'si1', name:'Картопля фрі',              price:100 },
      { id:'si2', name:'Картопля по-селянськи',     price:90 },
      { id:'si3', name:'Картопляне пюре',           price:80 },
      { id:'si4', name:'Овочі гриль',               price:100 },
      { id:'si5', name:'Броколі в вершковому соусі',price:100 },
    ]
  },
  kids: {
    title: 'Дитяче меню',
    num: '09',
    items: [
      { id:'k1', name:'Куряча відбивна',  price:130, weight:'100г' },
      { id:'k2', name:'Сирні палички',    price:160, weight:'200г' },
      { id:'k3', name:'Курячі нагетси',  price:100, weight:'100г' },
      { id:'k4', name:'Курячий шашличок',price:105, weight:'100г' },
    ]
  },
  desserts: {
    title: 'Десерти',
    num: '10',
    items: [
      { id:'d1', name:'Профітролі',                   price:180, desc:'з заварним кремом та ягідним соусом', weight:'150г' },
      { id:'d2', name:'Чізкейк з соленою карамеллю', price:160, weight:'160г' },
      { id:'d3', name:'Чізкейк із вишневим соусом',  price:160, weight:'160г' },
      { id:'d4', name:'Штрудель яблучний',            price:150, desc:'з морозивом', weight:'200г' },
      { id:'d5', name:'Штрудель вишневий',            price:190, desc:'з морозивом', weight:'200г' },
      { id:'d6', name:'Брауні',                       price:220, desc:'з карамеллю та морозивом', weight:'150г' },
      { id:'d7', name:'Морозиво вершкове',            price:80,  weight:'100г' },
      { id:'d8', name:'Морозиво крафтове',            price:110, desc:'в асортименті', weight:'100г' },
    ]
  },
  wines: {
    title: 'Вина',
    num: '11',
    groups: [
      {
        label: '🤍 Білі вина',
        items: [
          { id:'w1', name:'Резерв де Лоб Пер Ансельм', price:'700 / 60', desc:'Франція · сухе · 700мл / 50мл' },
          { id:'w2', name:'Сант\'Орсола',               price:'500',     desc:'Італія · напівсолодке · 750мл' },
          { id:'w3', name:'Мальборо Совіньйон Блан',    price:'900',     desc:'Нова Зеландія · сухе · 750мл' },
          { id:'w4', name:'Вардіані',                   price:'380 / 40',desc:'Україна · сухе / напівсолодке · 750мл / 50мл' },
          { id:'w5', name:'Соло Корсо',                 price:'430 / 45',desc:'Італія · сухе / напівсолодке · 750мл / 50мл' },
        ]
      },
      {
        label: '🍷 Червоні вина',
        items: [
          { id:'w6', name:'Калія Мальбек',    price:'800 / 60', desc:'Аргентина · сухе' },
          { id:'w7', name:'Сант\'Орсола',     price:'500',      desc:'Італія · напівсолодке' },
          { id:'w8', name:'Вардіані',         price:'380 / 40', desc:'Україна · сухе / напівсолодке' },
          { id:'w9', name:'Соло Корсо',       price:'430 / 45', desc:'Італія · сухе / напівсолодке' },
        ]
      },
      {
        label: '🌸 Рожеві та ігристі',
        items: [
          { id:'w10', name:'Шателен Дежак Розе д\'Анжу', price:'800', desc:'Франція · напівсолодке · 750мл' },
          { id:'w11', name:'Ламбруско Б\'янко',           price:'600', desc:'Італія · солодке · 750мл' },
          { id:'w12', name:'Просекко Мілесімато Канті',   price:'800', desc:'Італія · сухе · 750мл' },
          { id:'w13', name:'Кава Хауме Серра',            price:'800', desc:'Іспанія · напівсухе · 750мл' },
          { id:'w14', name:'Ламбруско Россо',             price:'600', desc:'Італія · солодке · 750мл' },
        ]
      }
    ]
  },
  spirits: {
    title: 'Алкоголь',
    num: '12',
    groups: [
      {
        label: '🍸 Вермути та лікери',
        items: [
          { id:'sp1', name:'Martini Bianco',    price:'1100 / 60' },
          { id:'sp2', name:'Martini Rosso',     price:'1100 / 60' },
          { id:'sp3', name:'Martini Nero',      price:'1100 / 60' },
          { id:'sp4', name:'Jägermeister',      price:'1800 / 90' },
          { id:'sp5', name:'Baileys',           price:'2000' },
        ]
      },
      {
        label: '🥃 Горілка',
        items: [
          { id:'sp6', name:'Хортиця',              price:'350 / 40', desc:'500мл / 50мл' },
          { id:'sp7', name:'Немирів',              price:'390 / 45' },
          { id:'sp8', name:'Лемберг',              price:'400 / 50' },
          { id:'sp9', name:'Львівська традиційна', price:'390 / 45' },
          { id:'sp10',name:'Фінляндія',            price:'700 / 70' },
          { id:'sp11',name:'Зубрівка',             price:'400 / 50' },
        ]
      },
      {
        label: '🥃 Коньяк та Бренді',
        items: [
          { id:'sp12', name:'Закарпатський 3★', price:'1040 / 60' },
          { id:'sp13', name:'Закарпатський 4★', price:'1200 / 60' },
          { id:'sp14', name:'Тиса 5★',          price:'1300 / 80' },
          { id:'sp15', name:'Тиса 6★',          price:'1800' },
          { id:'sp16', name:'Азнаурі 5★',       price:'1300 / 80' },
        ]
      },
      {
        label: '🥃 Віскі',
        items: [
          { id:'sp17', name:'Dewar\'s 12',       price:'2800 / 140', desc:'Шотландія' },
          { id:'sp18', name:'Jameson',           price:'2600 / 140', desc:'Ірландія' },
          { id:'sp19', name:'Jack Daniel\'s',    price:'2600 / 140', desc:'США' },
          { id:'sp20', name:'Jack Daniel\'s Honey', price:'2600 / 140', desc:'США' },
          { id:'sp21', name:'William Lawson\'s', price:'1400 / 70', desc:'Шотландія' },
          { id:'sp22', name:'Red Label',         price:'2200 / 110', desc:'Шотландія' },
        ]
      },
      {
        label: '🍺 Пиво',
        items: [
          { id:'sp23', name:'Пиво розливне',  price:'120 / 90', desc:'500мл / 200мл' },
          { id:'sp24', name:'Пиво пляшкове', price:'70',        desc:'500мл' },
        ]
      },
    ]
  },
  drinks: {
    title: 'Напої',
    num: '13',
    groups: [
      {
        label: '🥤 Безалкогольні',
        items: [
          { id:'dr1', name:'Сік Сандора',           price:'50 / 60',  desc:'200мл / 1000мл' },
          { id:'dr2', name:'Borjomi',               price:'50 / 60',  desc:'слабогазована / негазована · 500мл' },
          { id:'dr3', name:'Pepsi',                 price:'60',       desc:'500мл' },
          { id:'dr4', name:'Лимонад апельсиновий',  price:'120',      desc:'1000мл' },
          { id:'dr5', name:'Лимонад лимонний',      price:'120',      desc:'1000мл' },
          { id:'dr6', name:'Узвар',                 price:'60',       desc:'200мл' },
        ]
      },
      {
        label: '☕ Кава',
        items: [
          { id:'dr7',  name:'Еспресо',   price:'45' },
          { id:'dr8',  name:'Американо', price:'45' },
          { id:'dr9',  name:'Капучино',  price:'80' },
          { id:'dr10', name:'Лате',      price:'90' },
          { id:'dr11', name:'Флет Вайт', price:'95' },
          { id:'dr12', name:'Айріш з віскі', price:'125' },
        ]
      },
      {
        label: '🍵 Чай',
        items: [
          { id:'dr13', name:'Чай',                     price:'60 / 35', desc:'чорний / зелений / фруктовий / трав\'яний' },
          { id:'dr14', name:'Чай імбирно-обліпиховий', price:'85' },
          { id:'dr15', name:'Чай крафтовий',           price:'85' },
        ]
      },
    ]
  },
  cocktails: {
    title: 'Коктейлі',
    num: '14',
    groups: [
      {
        label: '🍹 Алкогольні',
        items: [
          { id:'co1',  name:'Пава',               price:170, desc:'джин, лікер, вермут, лимонад, солодка вата, лаванда', weight:'170мл', badge:'фірмовий' },
          { id:'co2',  name:'Апероль-шпріц',      price:170, desc:'вино, вермут, сироп', weight:'200мл' },
          { id:'co3',  name:'Негроні',             price:200, desc:'джин, вермут, аперетив', weight:'90мл' },
          { id:'co4',  name:'Віскі Сауер',         price:210, desc:'віскі, фреш, сироп, білок', weight:'150мл' },
          { id:'co5',  name:'Текіла Санрайз',      price:190, desc:'текіла, сік, сироп, гренадін, лайм', weight:'150мл' },
          { id:'co6',  name:'Порн Стар Мартіні',  price:220, desc:'шампанське, пюре маракуйї, лікер, горілка', weight:'190мл' },
          { id:'co7',  name:'Вишневий шейк',       price:190, desc:'горілка, лікер, сік, білок', weight:'200мл' },
          { id:'co8',  name:'Мохіто класичне',     price:180, desc:'ром, лайм, м\'ята, сироп, спрайт', weight:'250мл' },
          { id:'co9',  name:'М\'ятний Джо',        price:200, desc:'джин, білок, лимон, м\'ята', weight:'150мл' },
          { id:'co10', name:'Маргарита класична',  price:150, desc:'лікер, лимон, текіла', weight:'150мл' },
          { id:'co11', name:'Май тай',             price:150, desc:'лікер, ром, кава', weight:'120мл' },
        ]
      },
      {
        label: '🍊 Безалкогольні коктейлі',
        items: [
          { id:'co12', name:'Тропічний рай',    price:150, desc:'сік, сироп, апельсин', weight:'150мл' },
          { id:'co13', name:'Фруктова ейфорія', price:150, desc:'фруктові соки', weight:'250мл' },
          { id:'co14', name:'Вишнева феєрія',   price:130, desc:'сік, сироп, лимон, білок', weight:'250мл' },
          { id:'co15', name:'Мохіто (б/а)',      price:120, weight:'250мл' },
          { id:'co16', name:'Чарівний нектар',   price:120, desc:'апельсин, м\'ята, сироп, сік, содова', weight:'250мл' },
          { id:'co17', name:'Мілкшейк',          price:130, desc:'в асортименті', weight:'250мл' },
        ]
      }
    ]
  }
};

// ─── RENDER MENU ──────────────────────
function renderPriceStr(price) {
  if (typeof price === 'string') return price + ' ₴';
  return price + ' ₴';
}

function renderItem(item) {
  const priceNum = typeof item.price === 'number' ? item.price : parseInt(item.price);
  return `
    <div class="item"
      data-id="${item.id}"
      data-name="${item.name.replace(/"/g, '&quot;')}"
      data-price="${priceNum || 0}"
      data-cat="">
      <div class="item__info">
        <h3 class="item__name">
          ${item.name}
          ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
        </h3>
        ${item.desc ? `<p class="item__desc">${item.desc}</p>` : ''}
        ${item.weight ? `<span class="item__weight">${item.weight}</span>` : ''}
      </div>
      <div class="item__right">
        <span class="item__price">${renderPriceStr(item.price)}</span>
        ${typeof item.price === 'number'
          ? `<button class="item__add" aria-label="Додати до кошика">+</button>`
          : `<button class="item__add item__add--info" aria-label="Інформація" title="Уточніть ціну у персоналу">i</button>`
        }
      </div>
    </div>`;
}

function renderSection(catKey, catData) {
  let content = '';

  if (catData.groups) {
    // grouped (wines, spirits, drinks, cocktails)
    content = catData.groups.map(g => `
      <h4 class="wines-group__label">${g.label}</h4>
      <div class="items-grid">${g.items.map(renderItem).join('')}</div>
    `).join('');
    content = `<div class="wines-group">${content}</div>`;
  } else {
    content = `<div class="items-grid">${catData.items.map(renderItem).join('')}</div>`;
  }

  return `
    <section class="section" data-section="${catKey}">
      <div class="section__head">
        <span class="section__num">${catData.num || ''}</span>
        <h2 class="section__title">${catData.title}</h2>
        ${catData.note ? `<p class="section__note">${catData.note}</p>` : ''}
      </div>
      ${content}
    </section>`;
}

function renderAll() {
  const menu = document.getElementById('menu');
  menu.innerHTML = Object.entries(MENU).map(([k, v]) => renderSection(k, v)).join('');
}

// ─── CART STATE ────────────────────────
let cart = [];

function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function addToCart(id, name, price) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  updateCartUI();
  showToast(`✓ ${name}`);
}

function removeFromCart(id) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx === -1) return;
  if (cart[idx].qty > 1) {
    cart[idx].qty--;
  } else {
    cart.splice(idx, 1);
  }
  updateCartUI();
}

function deleteFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

// ─── CART UI ───────────────────────────
function updateCartUI() {
  const count = getCartCount();
  const total = getCartTotal();

  const countEl = document.getElementById('cartCount');
  countEl.textContent = count;
  countEl.classList.toggle('show', count > 0);

  const cartEmpty = document.getElementById('cartEmpty');
  const cartList  = document.getElementById('cartList');
  const cartFoot  = document.getElementById('cartFoot');
  const cartTotal = document.getElementById('cartTotal');

  cartEmpty.style.display = cart.length === 0 ? '' : 'none';
  cartFoot.style.display  = cart.length === 0 ? 'none' : '';
  cartTotal.textContent   = total + ' ₴';

  cartList.innerHTML = cart.map(item => `
    <li class="cart-item">
      <span class="cart-item__name">${item.name}</span>
      <div class="cart-item__controls">
        <button class="cart-item__btn" data-action="dec" data-id="${item.id}">−</button>
        <span class="cart-item__qty">${item.qty}</span>
        <button class="cart-item__btn" data-action="inc" data-id="${item.id}">+</button>
      </div>
      <span class="cart-item__price">${item.price * item.qty} ₴</span>
    </li>
  `).join('');
}

// ─── TOAST ─────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ─── CART DRAWER ───────────────────────
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

// ─── CATEGORY NAV ─────────────────────
function initCatNav() {
  const btns = document.querySelectorAll('.cat-btn');
  const sections = document.querySelectorAll('[data-section]');

  // Scroll-spy
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const key = entry.target.dataset.section;
        btns.forEach(b => b.classList.toggle('active', b.dataset.cat === key));
        // Scroll active btn into view in nav
        const activeBtn = document.querySelector(`.cat-btn[data-cat="${key}"]`);
        if (activeBtn) {
          activeBtn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        }
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.cat;
      const target = document.querySelector(`[data-section="${key}"]`);
      if (target) {
        const navH = document.getElementById('catNav').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ─── EVENT DELEGATION ─────────────────
function initEvents() {
  // Add to cart
  document.getElementById('menu').addEventListener('click', e => {
    const btn = e.target.closest('.item__add');
    if (!btn || btn.classList.contains('item__add--info')) return;
    const item = btn.closest('.item');
    const id    = item.dataset.id;
    const name  = item.dataset.name;
    const price = parseInt(item.dataset.price);
    if (price > 0) addToCart(id, name, price);
  });

  // Cart controls
  document.getElementById('cartList').addEventListener('click', e => {
    const btn = e.target.closest('.cart-item__btn');
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === 'inc') addToCart(id, '', 0);
    if (btn.dataset.action === 'dec') removeFromCart(id);
  });

  // Open / close cart
  document.getElementById('cartFab').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);

  // Order btn
  document.getElementById('cartOrderBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const lines = cart.map(i => `${i.name} × ${i.qty} = ${i.price * i.qty} ₴`).join('\n');
    const total = getCartTotal();
    alert(`Ваше замовлення:\n\n${lines}\n\nРАЗОМ: ${total} ₴\n\nПокличте офіціанта для підтвердження.`);
  });
}

// ─── INIT ──────────────────────────────
renderAll();
initCatNav();
initEvents();
updateCartUI();
