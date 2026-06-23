/* =============================
   🐉 PokéDex PT — App JavaScript
   ============================= */

// ── Portuguese translations ──
const PT_NAMES = {
  bulbasaur:"Bulbasaur", ivysaur:"Ivysaur", venusaur:"Venusaur",
  charmander:"Charmander", charmeleon:"Charmeleon", charizard:"Charizard",
  squirtle:"Squirtle", wartortle:"Wartortle", blastoise:"Blastoise",
  caterpie:"Caterpie", metapod:"Metapod", butterfree:"Butterfree",
  weedle:"Weedle", kakuna:"Kakuna", beedrill:"Beedrill",
  pidgey:"Pidgey", pidgeotto:"Pidgeotto", pidgeot:"Pidgeot",
  rattata:"Rattata", raticate:"Raticate",
  spearow:"Spearow", fearow:"Fearow",
  ekans:"Ekans", arbok:"Arbok",
  pikachu:"Pikachu", raichu:"Raichu",
  sandshrew:"Sandshrew", sandslash:"Sandslash",
  nidoranf:"Nidoran ♀", nidorina:"Nidorina", nidoqueen:"Nidoqueen",
  nidoranm:"Nidoran ♂", nidorino:"Nidorino", nidoking:"Nidoking",
  clefairy:"Clefairy", clefable:"Clefable",
  vulpix:"Vulpix", ninetales:"Ninetales",
  jigglypuff:"Jigglypuff", wigglytuff:"Wigglytuff",
  zubat:"Zubat", golbat:"Golbat",
  oddish:"Oddish", gloom:"Gloom", vileplume:"Vileplume",
  paras:"Paras", parasect:"Parasect",
  venonat:"Venonat", venomoth:"Venomoth",
  diglett:"Diglett", dugtrio:"Dugtrio",
  meowth:"Meowth", persian:"Persian",
  psyduck:"Psyduck", golduck:"Golduck",
  mankey:"Mankey", primeape:"Primeape",
  growlithe:"Growlithe", arcanine:"Arcanine",
  poliwag:"Poliwag", poliwhirl:"Poliwhirl", poliwrath:"Poliwrath",
  abra:"Abra", kadabra:"Kadabra", alakazam:"Alakazam",
  machop:"Machop", machoke:"Machoke", machamp:"Machamp",
  bellsprout:"Bellsprout", weepinbell:"Weepinbell", victreebel:"Victreebel",
  tentacool:"Tentacool", tentacruel:"Tentacruel",
  geodude:"Geodude", graveler:"Graveler", golem:"Golem",
  ponyta:"Ponyta", rapidash:"Rapidash",
  slowpoke:"Slowpoke", slowbro:"Slowbro",
  magnemite:"Magnemite", magneton:"Magneton",
  farfetchd:"Farfetch'd", doduo:"Doduo", dodrio:"Dodrio",
  seel:"Seel", dewgong:"Dewgong",
  grimer:"Grimer", muk:"Muk",
  shellder:"Shellder", cloyster:"Cloyster",
  gastly:"Gastly", haunter:"Haunter", gengar:"Gengar",
  onix:"Onix",
  drowzee:"Drowzee", hypno:"Hypno",
  krabby:"Krabby", kingler:"Kingler",
  voltorb:"Voltorb", electrode:"Electrode",
  exeggcute:"Exeggcute", exeggutor:"Exeggutor",
  cubone:"Cubone", marowak:"Marowak",
  hitmonlee:"Hitmonlee", hitmonchan:"Hitmonchan",
  lickitung:"Lickitung", koffing:"Koffing", weezing:"Weezing",
  rhyhorn:"Rhyhorn", rhydon:"Rhydon",
  chansey:"Chansey", tangela:"Tangela",
  kangaskhan:"Kangaskhan",
  horsea:"Horsea", seadra:"Seadra",
  goldeen:"Goldeen", seaking:"Seaking",
  staryu:"Staryu", starmie:"Starmie",
  mrmime:"Mr. Mime", scyther:"Scyther",
  jynx:"Jynx", electabuzz:"Electabuzz", magmar:"Magmar",
  pinsir:"Pinsir",
  tauros:"Tauros",
  magikarp:"Magikarp", gyarados:"Gyarados",
  lapras:"Lapras",
  ditto:"Ditto",
  eevee:"Eevee", vaporeon:"Vaporeon", jolteon:"Jolteon", flareon:"Flareon",
  porygon:"Porygon",
  omanyte:"Omanyte", omastar:"Omastar",
  kabuto:"Kabuto", kabutops:"Kabutops",
  aerodactyl:"Aerodactyl",
  snorlax:"Snorlax",
  articuno:"Articuno", zapdos:"Zapdos", moltres:"Moltres",
  dratini:"Dratini", dragonair:"Dragonair", dragonite:"Dragonite",
  mewtwo:"Mewtwo", mew:"Mew"
};

const PT_TYPES = {
  normal:"Normal", fire:"Fogo", water:"Água", electric:"Elétrico",
  grass:"Grama", ice:"Gelo", fighting:"Lutador", poison:"Veneno",
  ground:"Terra", flying:"Voador", psychic:"Psíquico", bug:"Inseto",
  rock:"Rocha", ghost:"Fantasma", dragon:"Dragão", dark:"Sombrio",
  steel:"Aço", fairy:"Fada"
};

const STATS_PT = {
  hp:"PS", attack:"Ataque", defense:"Defesa",
  "special-attack":"Atq Esp", "special-defense":"Def Esp", speed:"Velocidade"
};

// ── Stories in Portuguese ──
const STORIES = {
  pikachu: "Diz a lenda que Pikachu nasce quando um raio atinge uma Pokébola vazia numa noite de tempestade. "
    + "As suas bochechas armazenam eletricidade e, quando está feliz, solta pequenas faíscas — mas quando se zanga, "
    + "um trovão pode derrubar uma árvore inteira. Diz-se que o Pikachu mais famoso do mundo recusou evoluir "
    + "para manter o coração puro de um verdadeiro amigo.",

  charizard: "Contam os velhos treinadores que Charizard não cospe fogo comum — a sua chama queima a mais de 1400 °C "
    + "e pode derreter rocha sólida. Diz-se que um Charizard furioso tem calor suficiente para mudar o clima "
    + "de uma região. As lendas de Kanto falam de um Charizard alado que salvou uma aldeia inteira "
    + "de uma erupção vulcânica, carregando os habitantes nas suas costas.",

  mewtwo: "Mewtwo não foi encontrado na natureza — foi criado num laboratório secreto, clonado a partir do "
    + "DNA do lendário Mew. Reza a história que, ao ganhar consciência, sentiu uma raiva tão profunda "
    + "que destruiu o laboratório com um só pensamento. Hoje vive isolado, meditando nas montanhas, "
    + "questionando se a sua existência é um milagre ou um erro da ciência.",

  gengar: "Dizem que Gengar é na verdade a sombra de um Clefable que perdeu o seu treinador. "
    + "À meia-noite, esconde-se atrás das pessoas e imita os seus movimentos. Quem sente um arrepio "
    + "de repente pode estar a ser seguido por um Gengar. Mas cuidado — ele só quer um amigo para "
    + "brincar às escondidas... para sempre.",

  magikarp: "Magikarp é o Pokémon mais subestimado de todos. Reza a história que, há milénios, "
    + "era incrivelmente forte, mas foi amaldiçoado por uma entidade antiga, perdendo quase todo o seu poder. "
    + "No entanto, a lenda diz que quem criar um Magikarp com amor verdadeiro será recompensado — "
    + "pois ele esconde dentro de si o potencial do temível Gyarados, um dragão dos mares "
    + "capaz de destruir cidades inteiras com um só movimento.",

  snorlax: "A lenda conta que Snorlax não dorme por preguiça — ele dorme porque, quando acordado, "
    + "a sua fome é tão devastadora que poderia acabar com a comida de uma região inteira em dias. "
    + "Diz-se que um único Snorlax come 900 kg de comida por dia. Há quem jure que, no fundo da sua "
    + "barriga, guarda segredos antigos de civilizações perdidas.",

  mew: "Mew é o Pokémon mais antigo de todos. O seu DNA contém o código genético de todas as "
    + "espécies Pokémon existentes. Diz-se que é tão raro que apenas três pessoas em toda a história "
    + "conseguiram vê-lo pessoalmente. Brincalhão e invisível, Mew flutua pelo mundo espalhando "
    + "alegria — e segredos que a humanidade ainda não está pronta para entender.",

  gyarados: "Contam os pescadores mais velhos que Gyarados não é um Pokémon do mar: é a fúria "
    + "acumulada de todos os Magikarp que foram maltratados. Quando um Magikarp finalmente evolui, "
    + "liberta séculos de humilhação numa onda de destruição. Diz-se que um Gyarados vermelho é "
    + "ainda mais raro e poderoso — a sua cor vem de uma raiva que nunca arrefeceu.",

  dragonite: "Apesar do seu tamanho assustador, Dragonite é conhecido como o 'Pokémon mensageiro' "
    + "nos mares do sul. Reza a história que um Dragonite salvou um navio naufragado voando sete dias "
    + "e sete noites até à costa mais próxima, com o capitão nas suas costas. Dizem que são seres "
    + "incrivelmente gentis que só lutam quando um amigo está em perigo.",

  eevee: "Eevee é o Pokémon mais misterioso de todos — o seu DNA instável permite-lhe adaptar-se "
    + "a qualquer ambiente. As lendas contam que Eevee foi criado pela natureza como um presente "
    + "aos treinadores: uma prova de que o amor e o ambiente certo podem transformar alguém "
    + "em qualquer coisa que queira ser. Hoje conhecemos 8 evoluções, mas..."
    + "quem sabe quantas mais existem por descobrir?",

  arcanine: "Arcanine é conhecido como o 'Pokémon Lendário' nos textos antigos da região de Kanto. "
    + "Conta-se que um Arcanine percorreu toda a região num único dia — desde o Monte Lua até "
    + "à Torre Pokémon — para levar uma mensagem de socorro. Desde então, é venerado como "
    + "símbolo de lealdade e velocidade. Dizem que a sua respiração aquece o coração dos justos.",

  alakazam: "Diz-se que Alakazam tem um QI de 5000 e memória total — nunca esquece nada. "
    + "Reza a lenda que um Alakazam resolveu um problema matemático que nem os maiores "
    + "cientistas de Kanto conseguiram. Quanto mais tempo vive, mais colheres dobráveis "
    + "consegue segurar — e cada colher representa cem anos de sabedoria acumulada.",

  lapras: "As lendas dos pescadores dizem que Lapras era o barco dos deuses antigos. "
    + "Com a sua carapaça macia mas resistente, pode carregar até 10 pessoas em segurança "
    + "através das águas mais turbulentas. Diz-se que Lapras tem uma canção melancólica "
    + "que guia os marinheiros perdidos de volta a casa — e que chora pérolas quando "
    + "sente a tristeza dos humanos.",

  mewtwo_armored: "Quando Mewtwo foi recapturado pela Team Rocket, obrigaram-no a usar "
    + "uma armadura de controle mental. No entanto, subestimaram o seu poder — Mewtwo "
    + "usou a armadura como foco para amplificar os seus ataques psíquicos e escapou, "
    + "destruindo o laboratório novamente. Dizem que a armadura ficou tão carregada "
    + "com a sua energia que ainda brilha quando a lua está cheia."
};

// ── Type colors for stat bars ──
const STAT_COLORS = {
  hp: "#FF5959", attack: "#F5AC78", defense: "#FAE078",
  "special-attack": "#9DB7F5", "special-defense": "#A7DB8D",
  speed: "#FA92B2"
};

// ── Router ──
const router = {
  go(path) {
    window.location.hash = path;
    this.handleRoute();
  },
  handleRoute() {
    const hash = window.location.hash || '#/';
    const path = hash.replace(/^#!/, '').split('?')[0];

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));

    let pageId;
    if (path === '#/' || path === '') {
      pageId = 'home';
    } else if (path.startsWith('#/pokemon/')) {
      pageId = 'detail';
    } else if (path === '#/pokedex') {
      pageId = 'pokedex';
    } else if (path === '#/lendas') {
      pageId = 'lendas';
    } else {
      pageId = 'home';
    }

    const page = document.getElementById(`page-${pageId}`);
    if (page) page.classList.add('active');

    const link = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (link) link.classList.add('active');

    if (pageId === 'detail') {
      const name = path.replace('#/pokemon/', '');
      renderDetail(name);
    }
  }
};

// ── Fetch Pokémon data ──
async function fetchAllPokemon() {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
  const data = await res.json();
  return data.results;
}

async function fetchPokemon(nameOrId) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
  if (!res.ok) return null;
  return res.json();
}

async function fetchSpecies(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  if (!res.ok) return null;
  return res.json();
}

// ── Helpers ──
function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function ptName(name) { return PT_NAMES[name] || capitalize(name); }
function ptType(type) { return PT_TYPES[type] || capitalize(type); }
function formatId(id) { return `#${String(id).padStart(3, '0')}`; }

function getStory(name) {
  if (STORIES[name]) return STORIES[name];
  return null;
}

function getRandomStory(name) {
  const stories = Object.values(STORIES);
  return stories[Math.floor(Math.random() * stories.length)];
}

// ── Render PokéDex grid ──
let allPokemonData = [];

async function renderPokedex(filter = 'all', search = '') {
  const grid = document.getElementById('pokemon-grid');
  grid.innerHTML = '<div class="loading">A carregar Pokémon...</div>';

  if (allPokemonData.length === 0) {
    const list = await fetchAllPokemon();
    allPokemonData = list;
  }

  grid.innerHTML = '';
  const fragment = document.createDocumentFragment();

  for (const p of allPokemonData) {
    const id = parseInt(p.url.split('/').filter(Boolean).pop());
    const name = p.name;

    if (search) {
      const q = search.toLowerCase();
      const pt = ptName(name).toLowerCase();
      if (!pt.includes(q) && !String(id).includes(q) && !name.includes(q)) continue;
    }

    const data = await fetchPokemon(id);
    if (!data) continue;

    const types = data.types.map(t => t.type.name);
    if (filter !== 'all' && !types.includes(filter)) continue;

    const card = document.createElement('div');
    card.className = 'pokemon-card';
    card.innerHTML = `
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png"
           alt="${ptName(name)}" loading="lazy">
      <div class="id">${formatId(id)}</div>
      <div class="name">${ptName(name)}</div>
      <div class="types">${types.map(t => `<span class="type-badge type-${t}">${ptType(t)}</span>`).join('')}</div>
    `;
    card.addEventListener('click', () => router.go(`/pokemon/${name}`));
    fragment.appendChild(card);
  }

  grid.appendChild(fragment);
  if (fragment.children.length === 0) {
    grid.innerHTML = '<div class="loading">Nenhum Pokémon encontrado 😢</div>';
  }
}

// ── Render Detail ──
async function renderDetail(name) {
  const container = document.getElementById('pokemon-detail');
  container.innerHTML = '<div class="loading">A carregar...</div>';

  const data = await fetchPokemon(name);
  if (!data) {
    container.innerHTML = '<div class="loading">Pokémon não encontrado 😢</div>';
    return;
  }

  const species = await fetchSpecies(data.id);
  const id = data.id;
  const types = data.types.map(t => t.type.name);
  const stats = data.stats.map(s => ({
    name: s.stat.name,
    value: s.base_stat
  }));

  const story = getStory(name) || getRandomStory();

  // Get Portuguese description from flavor text
  let desc = 'Sem descrição disponível.';
  if (species) {
    const flavor = species.flavor_text_entries
      .filter(f => f.language.name === 'pt' || f.language.name === 'en');
    if (flavor.length > 0) desc = flavor[0].flavor_text.replace(/[\n\f]/g, ' ');
  }

  container.innerHTML = `
    <div class="detail-container">
      <div class="detail-image">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png"
             alt="${ptName(name)}">
      </div>
      <div class="detail-info">
        <div class="detail-id">${formatId(id)}</div>
        <h2>${ptName(name)}</h2>
        <div class="detail-types">
          ${types.map(t => `<span class="detail-type-badge type-${t}">${ptType(t)}</span>`).join('')}
        </div>
        <div class="detail-desc">${desc}</div>
        <div class="detail-stats">
          <h3>📊 Estatísticas Base</h3>
          ${stats.map(s => `
            <div class="stat-row">
              <span class="stat-name">${STATS_PT[s.name] || s.name}</span>
              <div class="stat-bar-bg">
                <div class="stat-bar" style="width:${Math.min(s.value, 255) / 2.55}%;background:${STAT_COLORS[s.name] || '#888'}"></div>
              </div>
              <span class="stat-val">${s.value}</span>
            </div>
          `).join('')}
        </div>
        <div class="detail-story">
          <h3>📜 Lenda Pokémon</h3>
          <p>${story}</p>
        </div>
      </div>
    </div>
  `;
}

// ── Render Home Featured ──
async function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  const featured = ['pikachu','charizard','mewtwo','gyarados','snorlax','dragonite','arcanine','lapras','gengar','eevee'];
  const fragment = document.createDocumentFragment();

  for (const name of featured) {
    const data = await fetchPokemon(name);
    if (!data) continue;
    const types = data.types.map(t => t.type.name);
    const card = document.createElement('div');
    card.className = 'pokemon-card';
    card.innerHTML = `
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png"
           alt="${ptName(name)}" loading="lazy">
      <div class="id">${formatId(data.id)}</div>
      <div class="name">${ptName(name)}</div>
      <div class="types">${types.map(t => `<span class="type-badge type-${t}">${ptType(t)}</span>`).join('')}</div>
    `;
    card.addEventListener('click', () => router.go(`/pokemon/${name}`));
    fragment.appendChild(card);
  }
  grid.appendChild(fragment);
}

// ── Render Lendas Page ──
async function renderLendas() {
  const grid = document.getElementById('lendas-grid');
  const featured = [
    'pikachu','charizard','mewtwo','gyarados','snorlax',
    'dragonite','arcanine','alakazam','lapras','gengar',
    'magikarp','eevee','mew'
  ];
  const fragment = document.createDocumentFragment();

  for (const name of featured) {
    const data = await fetchPokemon(name);
    if (!data) continue;
    const story = getStory(name);
    const card = document.createElement('div');
    card.className = 'lenda-card';
    card.innerHTML = `
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png"
           alt="${ptName(name)}" loading="lazy">
      <h3>${ptName(name)}</h3>
      <p>${story}</p>
    `;
    fragment.appendChild(card);
  }
  grid.appendChild(fragment);
}

// ── Render Type Filters ──
function renderTypeFilters() {
  const container = document.getElementById('type-filters');
  const types = Object.keys(PT_TYPES);
  for (const t of types) {
    const btn = document.createElement('button');
    btn.className = 'type-filter';
    btn.dataset.type = t;
    btn.textContent = PT_TYPES[t];
    btn.addEventListener('click', () => {
      document.querySelectorAll('.type-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const search = document.getElementById('search-input').value;
      renderPokedex(t, search);
    });
    container.appendChild(btn);
  }
}

// ── Search handler ──
function setupSearch() {
  const input = document.getElementById('search-input');
  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const activeType = document.querySelector('.type-filter.active');
      const type = activeType ? activeType.dataset.type : 'all';
      renderPokedex(type, input.value);
    }, 300);
  });
}

// ── Init ──
async function init() {
  renderTypeFilters();
  setupSearch();

  // Render initial views
  renderPokedex('all', '');
  renderFeatured();
  renderLendas();

  // Hero animation: cycle through featured Pokémon
  const heroImg = document.getElementById('hero-pokemon');
  let heroIdx = 0;
  const heroCycle = [
    { id: 25, name: 'pikachu' },
    { id: 6, name: 'charizard' },
    { id: 150, name: 'mewtwo' },
    { id: 130, name: 'gyarados' },
    { id: 143, name: 'snorlax' },
    { id: 149, name: 'dragonite' },
    { id: 151, name: 'mew' }
  ];
  setInterval(() => {
    heroIdx = (heroIdx + 1) % heroCycle.length;
    heroImg.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${heroCycle[heroIdx].id}.png`;
    heroImg.alt = ptName(heroCycle[heroIdx].name);
  }, 4000);

  // Handle routing
  window.addEventListener('hashchange', () => router.handleRoute());
  router.handleRoute();
}

document.addEventListener('DOMContentLoaded', init);
