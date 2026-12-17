// 56 temanın İngilizcesi: arayüzde görünen ad ve açıklama, ayrıca İngilizce yazılan
// rüyaları eşleştirmek için kökler (js/eslestir-en.js kullanıyor).
// Anahtarlar js/temalar.js'deki id'ler; temaların sırası ve kaynağı orada.
//
//   kokler        : Kelimenin başı. "chas" → "chased", "chasing". "=" ile başlayan kök sadece
//                   kelimenin kendisiyle eşleşir: "=bear" "beard"ı yakalamaz.
//   ifadeler      : Yan yana geçen kelimeler; son kelime devam edebilir. Kesme işareti
//                   ayırıcı olduğu için "couldn't" "couldn t" diye yazıldı.
//   haric         : Kökle eşleşse de sayılmayan kelime başları.
//   haricIfadeler : Bu ifadelerin içindeki kelimeler bu temaya sayılmaz ("fell asleep").
//
// Bu dosya temalar.js'ten SONRA yüklenmeli. İngilizce arayüzde TEMALAR'daki ad ve
// açıklamayı buradakilerle değiştirir; id'ler ve kayıtlar aynı kalır.

const TEMALAR_EN = {
  kovalanmak: {
    ad: "Being chased",
    aciklama: "Dreams where you run from someone or something that is coming after you.",
    kokler: ["chas", "pursu", "hunted", "escap", "=fled", "flee"],
    ifadeler: ["ran away", "run away", "running away", "after me", "caught me", "catch me", "followed me", "following me"],
  },
  cinsel: {
    ad: "Sexual experiences",
    aciklama: "Dreams where you make love, kiss or are sexually close to someone.",
    kokler: ["=sex", "sexual", "sexy", "kiss"],
    ifadeler: ["made love", "make love", "making love", "slept with", "sleeping with"],
  },
  dusmek: {
    ad: "Falling",
    aciklama: "Dreams where you fall from somewhere high or are about to.",
    kokler: ["=fell", "fall", "plung", "plummet", "tumbl", "abyss", "freefall"],
    haric: ["fallac"],
    haricIfadeler: ["fell asleep", "fall asleep", "falling asleep", "fallen asleep", "fell in love", "fall in love",
      "falling in love", "fallen in love", "fall apart", "fell apart", "falling apart", "plane fell",
      "fell out", "fall out", "falling out", "fallen out"],
  },
  okul: {
    ad: "School and teachers",
    aciklama: "Dreams set at school, in a classroom or with a teacher.",
    kokler: ["school", "classroom", "classmate", "=class", "=classes", "teacher", "professor", "lesson", "homework",
      "universit", "college", "campus", "kindergarten", "=lecture", "lectures"],
  },
  "gec-kalmak": {
    ad: "Being late",
    aciklama: "Dreams where you can't make it somewhere in time, or miss the train or the bus.",
    kokler: ["=late", "hurr", "=rush", "rushed", "rushing", "delay"],
    ifadeler: ["missed the", "miss the", "missed my", "miss my", "last minute", "running late", "too late",
      "couldn t make it", "wouldn t make it", "won t make it"],
  },
  "dusmenin-esigi": {
    ad: "About to fall",
    aciklama: "Dreams where you are on the edge of a cliff, a roof or somewhere high, about to fall.",
    kokler: ["=cliff", "cliffs", "ledge", "precipice", "teeter", "wobbl", "slipp"],
    ifadeler: ["about to fall", "almost fell", "nearly fell", "edge of", "hanging from", "hanging on", "holding on to", "hold on to"],
  },
  "yasayan-olu": {
    ad: "A living person dead",
    aciklama: "Dreams where someone who is alive dies or is dead.",
    kokler: ["=died", "=dead", "funeral", "coffin", "=grave", "=graves", "burial", "buried", "mourn", "condolenc"],
    ifadeler: ["found dead", "was dead", "were dead"],
    haricIfadeler: ["i was dead", "i died", "my own funeral", "my funeral", "my own grave", "my grave", "my coffin"],
  },
  "tekrar-denemek": {
    ad: "Trying again and again",
    aciklama: "Dreams where you try to do something over and over and never manage it.",
    kokler: ["repeatedly", "=loop", "looping", "endless"],
    ifadeler: ["again and again", "over and over", "kept trying", "tried again", "try again", "start over",
      "starting over", "no matter how", "every time i"],
  },
  ucmak: {
    ad: "Flying",
    aciklama: "Dreams where you fly or float through the air.",
    kokler: ["=fly", "flying", "=flew", "=flown", "soar", "glid", "hover", "levitat", "=wings", "=wing"],
    haricIfadeler: ["flying saucer", "flying saucers"],
  },
  "varlik-hissetmek": {
    ad: "Sensing a presence",
    aciklama: "Dreams where you feel someone or something beside you even though you can't see it.",
    kokler: ["presence", "=shadow", "shadows", "silhouett", "ghost", "apparition"],
    ifadeler: ["someone in the room", "something in the room", "someone was there", "someone watching", "watching me",
      "being watched", "felt someone", "felt something", "someone standing"],
  },
  sinav: {
    ad: "Failing an exam",
    aciklama: "Dreams where you go into an exam unprepared, don't know the answers or fail.",
    kokler: ["exam", "=test", "=tests", "quiz", "unprepared", "cheat", "=grade", "=grades"],
    ifadeler: ["failed the", "fail the", "didn t study", "hadn t studied", "blank paper", "bad grade", "low grade", "wrong answer"],
  },
  saldiri: {
    ad: "Being attacked",
    aciklama: "Dreams where someone hits you, attacks you or tries to hurt you.",
    kokler: ["attack", "assault", "stab", "knife", "=gun", "=guns", "=shot", "shoot", "punch", "beat", "=fight",
      "fought", "fighting", "wound", "rape", "kidnap", "mugg"],
    haric: ["beatl"],
  },
  "donup-kalmak": {
    ad: "Frozen with fear",
    aciklama: "Dreams where fear keeps you from moving, screaming or getting up.",
    kokler: ["=frozen", "=froze", "petrified", "motionless"],
    ifadeler: ["couldn t move", "could not move", "can t move", "cannot move", "couldn t scream", "could not scream",
      "couldn t speak", "couldn t run", "no sound came", "stuck in place", "rooted to"],
  },
  "olu-canli": {
    ad: "Someone who died, alive",
    aciklama: "Dreams where someone who has passed away is alive again.",
    kokler: ["deceased", "resurrect", "revived", "=alive"],
    ifadeler: ["passed away", "came back to life", "back from the dead", "had died", "who died", "who passed", "years ago"],
  },
  "cocuk-olmak": {
    ad: "Being a child again",
    aciklama: "Dreams where you are a child again or back in your childhood.",
    kokler: ["childhood"],
    ifadeler: ["i was a child", "i was a kid", "i was little", "i was small", "as a child", "as a kid", "a child again",
      "a kid again", "years old again"],
  },
  oldurulmek: {
    ad: "Being killed",
    aciklama: "Dreams where someone tries to kill you or where you die.",
    kokler: ["murder", "killer", "assassin"],
    ifadeler: ["kill me", "killed me", "killing me", "trying to kill", "tried to kill", "wanted to kill", "i died",
      "i was killed", "i was murdered"],
  },
  yuzmek: {
    ad: "Swimming",
    aciklama: "Dreams where you swim in the sea, a pool or underwater.",
    kokler: ["swim", "=swam", "=swum", "=pool", "=dive", "diving", "dived", "underwater", "scuba"],
    ifadeler: ["in the sea", "in the water", "under water", "in the ocean", "in the lake"],
  },
  bocekler: {
    ad: "Insects and spiders",
    aciklama: "Dreams with bugs, spiders, bees or ants.",
    kokler: ["insect", "=bug", "=bugs", "spider", "=ant", "=ants", "=bee", "=bees", "wasp", "cockroach", "roach",
      "maggot", "=worm", "=worms", "caterpill", "beetle", "mosquito", "centipede", "scorpion", "termite", "locust", "larva"],
  },
  ciplak: {
    ad: "Being naked",
    aciklama: "Dreams where you are naked or half naked in front of others.",
    kokler: ["naked", "=nude", "undress", "topless", "unclothed"],
    ifadeler: ["no clothes", "nothing on"],
  },
  "uygunsuz-giyinmek": {
    ad: "Dressed wrong",
    aciklama: "Dreams where you show up somewhere in the wrong clothes, in pyjamas or half dressed.",
    kokler: ["pajama", "pyjama", "underwear", "costume", "barefoot", "slipper", "nightgown", "bathrobe"],
    ifadeler: ["wrong clothes", "inside out", "one shoe"],
  },
  "yeni-oda": {
    ad: "Finding a new room",
    aciklama: "Dreams where you find a room, door or passage in a house that you never knew was there.",
    kokler: ["basement", "attic"],
    ifadeler: ["new room", "secret room", "hidden room", "secret door", "hidden door", "hidden passage", "secret passage",
      "another room", "never seen before"],
  },
  "arac-kontrol": {
    ad: "Losing control of a vehicle",
    aciklama: "Dreams where the brakes of the car you're driving fail or the vehicle skids.",
    kokler: ["=brake", "=brakes", "braked", "steering", "skid", "swerv", "=crash", "crashed", "crashing", "accident", "=wreck"],
    ifadeler: ["lost control", "losing control", "lose control", "off the road", "out of control"],
    haricIfadeler: ["plane crashed", "plane crash", "airplane crashed", "airplane crash"],
  },
  yemek: {
    ad: "Delicious food",
    aciklama: "Dreams where you eat something wonderful or sit at a crowded table.",
    kokler: ["=food", "feast", "=ate", "=eat", "eating", "=eaten", "delicious", "tasty", "=meal", "=meals", "dinner",
      "banquet", "=cake", "=cakes", "dessert", "buffet", "breakfast", "lunch"],
  },
  yangin: {
    ad: "Fire",
    aciklama: "Dreams where a building, a house or a forest burns.",
    kokler: ["=fire", "=fires", "flame", "blaze", "burn", "firefight", "smoke", "arson", "ablaze", "inferno"],
  },
  "uyku-felci": {
    ad: "Sleep paralysis",
    aciklama: "Half-awake dreams where you are awake but can't move.",
    kokler: ["incubus", "succubus"],
    ifadeler: ["sleep paralysis", "half awake", "half asleep", "couldn t wake", "could not wake", "can t wake",
      "tried to wake", "trying to wake", "pinned to the bed", "on my chest"],
  },
  "para-bulmak": {
    ad: "Finding money",
    aciklama: "Dreams where you find money on the ground, a treasure or something full of money.",
    kokler: ["treasure", "=coin", "=coins", "=cash", "wallet", "jackpot", "lotter", "=rich", "banknote"],
    ifadeler: ["found money", "find money", "finding money", "pile of money", "full of money", "bag of money", "gold coins"],
  },
  "buyulu-guc": {
    ad: "Magical powers",
    aciklama: "Dreams where you cast spells, become invisible or have an extraordinary power.",
    kokler: ["magic", "=spell", "=spells", "wizard", "sorcer", "telekin", "teleport", "superpower", "superhero", "invisib", "=powers"],
    ifadeler: ["super power", "read minds", "read his mind", "read her mind", "stopped time", "stop time", "cast a spell"],
  },
  "ustun-zeka": {
    ad: "Superior intelligence",
    aciklama: "Dreams where you know more than everyone or solve something nobody else can.",
    kokler: ["genius", "formula", "equation", "=solved", "intellig"],
    ifadeler: ["knew everything", "know everything", "knew all the answers", "smartest", "solve the", "solved the"],
  },
  "birini-oldurmek": {
    ad: "Killing someone",
    aciklama: "Dreams where you kill someone or try to hide a body.",
    kokler: [],
    ifadeler: ["i killed", "i murdered", "i had killed", "i was killing", "killed someone", "kill someone", "hide the body",
      "hid the body", "hiding the body", "bury the body", "buried the body"],
  },
  "nefes-alamamak": {
    ad: "Can't breathe",
    aciklama: "Dreams where you drown, run out of air or lose your breath.",
    kokler: ["suffocat", "chok", "breathless", "drown", "smother", "airless"],
    ifadeler: ["couldn t breathe", "could not breathe", "can t breathe", "cannot breathe", "out of breath", "short of breath", "no air"],
  },
  "kilitli-kalmak": {
    ad: "Locked in",
    aciklama: "Dreams where you are shut in a room, a cell or a cage and can't get out.",
    kokler: ["locked", "trapped", "prison", "=jail", "=cell", "=cells", "=cage", "=caged", "dungeon", "imprison", "captiv", "hostage"],
    ifadeler: ["couldn t get out", "could not get out", "can t get out", "couldn t open the door", "no way out"],
  },
  "kendini-olu": {
    ad: "Seeing yourself dead",
    aciklama: "Dreams where you see your own funeral, grave or dead body.",
    kokler: [],
    ifadeler: ["my own funeral", "my funeral", "my own grave", "my grave", "my own body", "my dead body", "i was dead",
      "saw myself dead", "after i died", "my corpse", "my coffin"],
  },
  "yakin-yuz": {
    ad: "A face up close",
    aciklama: "Dreams where someone or something suddenly brings its face right up to yours.",
    kokler: [],
    ifadeler: ["close to my face", "in my face", "in front of my face", "inches from my face", "face close", "face right next",
      "pressed against my face", "close to mine"],
  },
  yilanlar: {
    ad: "Snakes",
    aciklama: "Dreams with snakes, or a snake wrapping around you or biting you.",
    kokler: ["snake", "serpent", "cobra", "viper", "python", "anaconda", "=boa"],
  },
  "bagli-kalmak": {
    ad: "Being tied up",
    aciklama: "Dreams where you are tied with rope or chains, or your hands are bound.",
    kokler: ["=tied", "chain", "=rope", "=ropes", "handcuff", "shackle", "restrain", "strapped", "=bound"],
  },
  deliler: {
    ad: "People who have lost their minds",
    aciklama: "Dreams where you see someone who has lost their mind, or you are in a mental hospital.",
    kokler: ["insan", "lunatic", "asylum", "psychiatr", "maniac", "madman", "madness", "psycho"],
    ifadeler: ["went mad", "gone mad", "going mad", "mental hospital", "mental institution", "lost his mind", "lost her mind",
      "lost my mind", "losing my mind", "out of my mind"],
  },
  tuvalet: {
    ad: "Can't find a toilet",
    aciklama: "Dreams where you look for a toilet, can't find one or have to use it in front of everyone.",
    kokler: ["toilet", "bathroom", "restroom", "lavator", "urinal", "=loo", "=pee", "=peed", "peeing", "=wc"],
  },
  dis: {
    ad: "Teeth falling out",
    aciklama: "Dreams where your teeth fall out, break or come loose.",
    kokler: ["teeth", "tooth", "dentist", "=molar", "=molars"],
  },
  kasirga: {
    ad: "Storms and tornadoes",
    aciklama: "Dreams with a hurricane, a tornado or a violent wind.",
    kokler: ["tornado", "hurricane", "=storm", "=storms", "stormy", "typhoon", "twister", "cyclone", "lightning", "thunder"],
    ifadeler: ["strong wind", "the wind blew", "the wind was"],
  },
  sinema: {
    ad: "At the cinema",
    aciklama: "Dreams where you watch a film at the cinema or find yourself inside a film.",
    kokler: ["cinema", "=movie", "=movies", "=film", "=films"],
    ifadeler: ["movie theater", "movie theatre", "film set", "movie set"],
  },
  "yari-hayvan": {
    ad: "Half human, half animal",
    aciklama: "Dreams where you see a half-human, half-animal creature, a monster or a werewolf.",
    kokler: ["creature", "monster", "werewol", "centaur", "minotaur", "mermaid", "merman"],
    ifadeler: ["half human", "half animal", "half man", "half woman"],
  },
  ayna: {
    ad: "Seeing yourself in a mirror",
    aciklama: "Dreams where you look into a mirror or your reflection looks strange.",
    kokler: ["mirror", "reflect"],
  },
  "vahsi-hayvan": {
    ad: "Wild animals",
    aciklama: "Dreams with wild animals like lions, wolves, bears or sharks.",
    kokler: ["lion", "tiger", "=bear", "=bears", "wolf", "wolves", "crocodile", "alligator", "shark", "panther", "leopard",
      "jaguar", "gorilla", "hyena", "cheetah"],
    haric: ["lioness"],
  },
  "ucak-dusmesi": {
    ad: "Plane crash",
    aciklama: "Dreams where a plane or another flying vehicle falls.",
    kokler: ["wreckage"],
    ifadeler: ["plane crash", "plane crashed", "plane fell", "plane was falling", "plane went down", "plane was going down",
      "airplane crash", "airplane crashed", "crash landing", "crash landed"],
  },
  sel: {
    ad: "Floods and giant waves",
    aciklama: "Dreams where a flood, a tsunami or giant waves come.",
    kokler: ["flood", "tsunami", "tidal", "=waves", "=deluge"],
    ifadeler: ["giant wave", "huge wave", "water rising", "water rose"],
  },
  melek: {
    ad: "Seeing an angel",
    aciklama: "Dreams where you see an angel or an angel talks to you.",
    kokler: ["angel", "archangel", "seraph", "cherub"],
    haric: ["angela", "angelina"],
  },
  "baska-gezegen": {
    ad: "On another planet",
    aciklama: "Dreams where you are in space or on another planet.",
    kokler: ["planet", "galax", "astronaut", "rocket", "=mars", "=space"],
  },
  "karsi-cins": {
    ad: "Being the opposite sex",
    aciklama: "Dreams where you see yourself as someone of the opposite sex.",
    kokler: ["gender"],
    ifadeler: ["opposite sex", "i was a woman", "i was a man", "i was a girl", "i was a boy", "turned into a woman",
      "turned into a man", "became a woman", "became a man"],
  },
  tanri: {
    ad: "Seeing God",
    aciklama: "Dreams where you see God in some form or meet something holy.",
    kokler: ["=god", "heaven", "prophet", "=holy", "divine", "=pray", "prayed", "praying", "prayer"],
  },
  deprem: {
    ad: "Earthquake",
    aciklama: "Dreams where the ground shakes and buildings collapse.",
    kokler: ["earthquake", "=quake", "tremor", "aftershock", "seismic"],
    ifadeler: ["the ground shook", "the ground was shaking", "ground shaking", "buildings collapsed", "building collapsed",
      "buildings were collapsing", "building was collapsing"],
  },
  uzayli: {
    ad: "Aliens",
    aciklama: "Dreams where you meet beings from outside Earth.",
    kokler: ["alien", "extraterrest", "martian"],
    haric: ["alienat"],
  },
  "hayvan-olmak": {
    ad: "Being an animal",
    aciklama: "Dreams where you are an animal or turn into one.",
    kokler: [],
    ifadeler: ["i was a cat", "i was a dog", "i was a bird", "i was an animal", "i was a wolf", "i was a fish",
      "turned into an animal", "turned into a cat", "turned into a dog", "turned into a bird", "turned into a wolf",
      "turned into a fish", "became a cat", "became a bird", "became a dog", "became an animal"],
  },
  ufo: {
    ad: "Seeing a UFO",
    aciklama: "Dreams where you see a UFO or a flying saucer in the sky.",
    kokler: ["=ufo", "=ufos", "spaceship", "spacecraft", "mothership"],
    ifadeler: ["flying saucer"],
  },
  kurtaj: {
    ad: "Abortion",
    aciklama: "Dreams where you have an abortion or witness one.",
    kokler: ["abortion", "=abort", "aborted"],
  },
  "nesne-olmak": {
    ad: "Becoming an object",
    aciklama: "Dreams where you see yourself as a tree, a stone or some other object.",
    kokler: [],
    ifadeler: ["i was a tree", "i was a rock", "i was a stone", "i was an object", "turned into a tree", "turned into a rock",
      "turned into a stone", "turned into a statue", "turned into an object", "became a tree", "became a statue"],
  },
  "kotu-guc": {
    ad: "An evil force",
    aciklama: "Dreams where you meet an evil force, a devil or a jinn.",
    kokler: ["devil", "demon", "satan", "=evil", "jinn", "djinn", "possess", "lucifer"],
    ifadeler: ["evil spirit", "dark force", "evil force", "evil presence"],
  },
};

// İngilizce arayüzde temaların adı ve açıklaması.
if (typeof DIL !== "undefined" && DIL === "en") {
  for (const tema of TEMALAR) {
    const en = TEMALAR_EN[tema.id];
    if (en) { tema.ad = en.ad; tema.aciklama = en.aciklama; }
  }
}
