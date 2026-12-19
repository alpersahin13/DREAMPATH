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
    ifadeler: [
      "ran away", "run away", "running away", "after me", "caught me", "catch me", "followed me", "following me",
      "running behind me", "running after", "coming for me", "coming after", "had to hide",
      "hide from", "hiding from", "ran from", "run from", "running from", "get away from",
    ],
  },
  cinsel: {
    ad: "Sexual experiences",
    aciklama: "Dreams where you make love, kiss or are sexually close to someone.",
    kokler: [
      "=sex", "sexual", "sexy", "kiss",
      "intima", "erotic",
    ],
    ifadeler: [
      "made love", "make love", "making love", "slept with", "sleeping with",
      "making out", "made out with", "in bed with", "bed together",
    ],
  },
  dusmek: {
    ad: "Falling",
    aciklama: "Dreams where you fall from somewhere high or are about to.",
    kokler: [
      "=fell", "fall", "plung", "plummet", "tumbl", "abyss", "freefall",
      "bottomless",
    ],
    haric: ["fallac"],
    haricIfadeler: ["fell asleep", "fall asleep", "falling asleep", "fallen asleep", "fell in love", "fall in love",
      "falling in love", "fallen in love", "fall apart", "fell apart", "falling apart", "plane fell",
      "fell out", "fall out", "falling out", "fallen out"],
    ifadeler: [
      "dropped from", "drop from", "down and down",
    ],
  },
  okul: {
    ad: "School and teachers",
    aciklama: "Dreams set at school, in a classroom or with a teacher.",
    kokler: [
      "school", "classroom", "classmate", "=class", "=classes", "teacher", "professor", "lesson", "homework",
      "universit", "college", "campus", "kindergarten", "=lecture", "lectures",
      "blackboard", "principal", "locker", "graduat", "diploma",
    ],
  },
  "gec-kalmak": {
    ad: "Being late",
    aciklama: "Dreams where you can't make it somewhere in time, or miss the train or the bus.",
    kokler: [
      "=late", "hurr", "=rush", "rushed", "rushing", "delay",
      "overslept",
    ],
    ifadeler: [
      "missed the", "miss the", "missed my", "miss my", "last minute", "running late", "too late",
      "couldn t make it", "wouldn t make it", "won t make it",
      "already left", "everyone had left", "train had left", "bus had left", "plane had left",
      "flight had left", "not on time", "left without me",
    ],
    haricIfadeler: [
      "late grand*", "late father", "late mother", "late husband", "late wife", "late brother",
      "late sister", "late uncle", "late aunt", "late at night",
    ],
  },
  "dusmenin-esigi": {
    ad: "About to fall",
    aciklama: "Dreams where you are on the edge of a cliff, a roof or somewhere high, about to fall.",
    kokler: [
      "=cliff", "cliffs", "ledge", "precipice", "teeter", "wobbl", "slipp",
      "dangl",
    ],
    ifadeler: [
      "about to fall", "almost fell", "nearly fell", "edge of", "hanging from", "hanging on", "holding on to", "hold on to",
      "losing my balance", "lost my balance", "off balance", "hanging off",
    ],
  },
  "yasayan-olu": {
    ad: "A living person dead",
    aciklama: "Dreams where someone who is alive dies or is dead.",
    kokler: ["=died", "=dead", "funeral", "coffin", "=grave", "=graves", "burial", "buried", "mourn", "condolenc"],
    ifadeler: [
      "found dead", "was dead", "were dead",
      "mother .. passed", "father .. passed", "brother .. passed", "sister .. passed",
      "friend .. passed", "was killed", "got killed", "lost my mother", "lost my father",
      "lost my brother", "lost my sister",
    ],
    haricIfadeler: [
      "i was dead", "i died", "my own funeral", "my funeral", "my own grave", "my grave", "my coffin",
      "i was killed",
    ],
  },
  "tekrar-denemek": {
    ad: "Trying again and again",
    aciklama: "Dreams where you try to do something over and over and never manage it.",
    kokler: ["repeatedly", "=loop", "looping", "endless"],
    ifadeler: [
      "again and again", "over and over", "kept trying", "tried again", "try again", "start over",
      "starting over", "no matter how", "every time i",
      "i kept dialing", "i kept dialling", "i kept trying", "i kept losing", "i kept getting",
      "i kept failing", "tried many times", "never worked", "didn t work", "wouldn t work",
      "nothing worked", "every single time", "back to the start",
    ],
  },
  ucmak: {
    ad: "Flying",
    aciklama: "Dreams where you fly or float through the air.",
    kokler: [
      "=fly", "flying", "=flew", "=flown", "soar", "glid", "hover", "levitat", "=wings", "=wing",
      "weightless",
    ],
    haricIfadeler: [
      "flying saucer", "flying saucers",
      "white wings", "lights hover*",
    ],
    ifadeler: [
      "floated up", "floating up", "above the houses", "above the city", "over the houses",
      "off the ground", "above the clouds", "through the clouds", "into the sky", "flap my arms",
      "flapping my arms", "into the air",
    ],
  },
  "varlik-hissetmek": {
    ad: "Sensing a presence",
    aciklama: "Dreams where you feel someone or something beside you even though you can't see it.",
    kokler: [
      "presence", "=shadow", "shadows", "silhouett", "ghost", "apparition",
      "invisib",
    ],
    ifadeler: [
      "someone in the room", "something in the room", "someone was there", "someone watching", "watching me",
      "being watched", "felt someone", "felt something", "someone standing",
      "somebody was in the", "someone was in the", "somebody was there", "wasn t alone", "not alone",
      "someone behind me", "something behind me", "standing behind me", "heard footsteps",
      "heard breathing",
    ],
  },
  sinav: {
    ad: "Failing an exam",
    aciklama: "Dreams where you go into an exam unprepared, don't know the answers or fail.",
    kokler: [
      "exam", "=test", "=tests", "quiz", "unprepared", "cheat", "=grade", "=grades",
      "flunk", "midterm",
    ],
    ifadeler: [
      "failed the", "fail the", "didn t study", "hadn t studied", "blank paper", "bad grade", "low grade", "wrong answer",
      "know the answers", "any of the answers", "the answers to", "math final", "final exam",
      "my finals",
    ],
  },
  saldiri: {
    ad: "Being attacked",
    aciklama: "Dreams where someone hits you, attacks you or tries to hurt you.",
    kokler: [
      "attack", "assault", "stab", "knife", "=gun", "=guns", "=shot", "shoot", "punch", "beat", "=fight",
      "fought", "fighting", "wound", "rape", "kidnap", "mugg",
      "strangl", "slapp",
    ],
    haric: ["beatl"],
    ifadeler: [
      "grabbed me", "grabbed my arm", "grabbed my neck", "grabbed my throat", "grabbed my leg",
      "grabbed my hair", "grabbed me by", "kicked me", "kicking me", "punched me", "by the throat",
      "jumped on me", "hurt me", "hurting me", "hit me", "hitting me", "bit me", "biting me",
    ],
  },
  "donup-kalmak": {
    ad: "Frozen with fear",
    aciklama: "Dreams where fear keeps you from moving, screaming or getting up.",
    kokler: [
      "=frozen", "=froze", "petrified", "motionless",
      "paralyzed", "paralysed",
    ],
    ifadeler: [
      "couldn t move", "could not move", "can t move", "cannot move", "couldn t scream", "could not scream",
      "couldn t speak", "couldn t run", "no sound came", "stuck in place", "rooted to",
      "legs wouldn t", "legs won t", "legs didn t", "feet wouldn t", "body wouldn t",
      "nothing came out", "unable to move", "tried to scream",
    ],
  },
  "olu-canli": {
    ad: "Someone who died, alive",
    aciklama: "Dreams where someone who has passed away is alive again.",
    kokler: ["deceased", "resurrect", "revived", "=alive"],
    ifadeler: [
      "passed away", "came back to life", "back from the dead", "had died", "who died", "who passed", "years ago",
      "late grand*", "late father", "late mother", "late husband", "late wife", "late uncle",
      "late aunt", "my =dead", "dead father", "dead mother", "dead grand", "dead friend",
      "dead brother", "dead sister", "still alive",
    ],
  },
  "cocuk-olmak": {
    ad: "Being a child again",
    aciklama: "Dreams where you are a child again or back in your childhood.",
    kokler: ["childhood"],
    ifadeler: [
      "i was a child", "i was a kid", "i was little", "i was small", "as a child", "as a kid", "a child again",
      "a kid again", "years old again",
      "i was five years", "i was six years", "i was seven years", "i was eight years",
      "i was nine years", "i was ten years", "as a little kid", "a little kid again",
      "a little girl again", "a little boy again", "i was young again",
    ],
  },
  oldurulmek: {
    ad: "Being killed",
    aciklama: "Dreams where someone tries to kill you or where you die.",
    kokler: [
      "murder", "killer", "assassin",
      "=executed", "execution", "behead", "guillotin",
    ],
    ifadeler: [
      "kill me", "killed me", "killing me", "trying to kill", "tried to kill", "wanted to kill", "i died",
      "i was killed", "i was murdered",
      "wanted me dead", "shot me in", "going to die", "about to die", "i was dying", "end my life",
    ],
  },
  yuzmek: {
    ad: "Swimming",
    aciklama: "Dreams where you swim in the sea, a pool or underwater.",
    kokler: [
      "swim", "=swam", "=swum", "=pool", "=dive", "diving", "dived", "underwater", "scuba",
      "snorkel",
    ],
    ifadeler: [
      "in the sea", "in the water", "under water", "in the ocean", "in the lake",
      "jumped into the lake", "jumped into the sea", "jumped into the water",
      "jumped into the ocean", "jumped into the river", "jumped into the pool",
      "dived into the lake", "dived into the sea", "dived into the water", "dived into the ocean",
      "dived into the river", "dived into the pool", "dove into the lake", "dove into the sea",
      "dove into the water", "dove into the ocean", "dove into the river", "dove into the pool",
      "went into the lake", "went into the sea", "went into the water", "went into the ocean",
      "went into the river", "went into the pool",
    ],
  },
  bocekler: {
    ad: "Insects and spiders",
    aciklama: "Dreams with bugs, spiders, bees or ants.",
    kokler: [
      "insect", "=bug", "=bugs", "spider", "=ant", "=ants", "=bee", "=bees", "wasp", "cockroach", "roach",
      "maggot", "=worm", "=worms", "caterpill", "beetle", "mosquito", "centipede", "scorpion", "termite", "locust", "larva",
      "=flies", "=lice", "=moths", "=tick", "=ticks", "grasshopper", "hornet",
    ],
    ifadeler: [
      "swarm of", "crawling on me", "crawling over me",
    ],
  },
  ciplak: {
    ad: "Being naked",
    aciklama: "Dreams where you are naked or half naked in front of others.",
    kokler: ["naked", "=nude", "undress", "topless", "unclothed"],
    ifadeler: [
      "no clothes", "nothing on",
      "without .. clothes", "put on my clothes", "forgot .. clothes", "forgotten .. clothes",
      "no pants", "only my underwear", "just my underwear",
    ],
  },
  "uygunsuz-giyinmek": {
    ad: "Dressed wrong",
    aciklama: "Dreams where you show up somewhere in the wrong clothes, in pyjamas or half dressed.",
    kokler: [
      "pajama", "pyjama", "underwear", "costume", "barefoot", "slipper", "nightgown", "bathrobe",
      "swimsuit", "bikini", "sweatpants",
    ],
    ifadeler: [
      "wrong clothes", "inside out", "one shoe",
      "different shoes", "no shoes", "wrong dress", "wrong outfit", "wrong shoes", "without shoes",
    ],
  },
  "yeni-oda": {
    ad: "Finding a new room",
    aciklama: "Dreams where you find a room, door or passage in a house that you never knew was there.",
    kokler: ["basement", "attic"],
    ifadeler: [
      "new room", "secret room", "hidden room", "secret door", "hidden door", "hidden passage", "secret passage",
      "another room", "never seen before",
      "discovered a door", "discovered a room", "found a door", "found a room", "extra room",
      "rooms i didn t", "rooms i never", "room i didn t", "room i never", "behind the wardrobe",
      "behind the closet", "hidden staircase",
    ],
  },
  "arac-kontrol": {
    ad: "Losing control of a vehicle",
    aciklama: "Dreams where the brakes of the car you're driving fail or the vehicle skids.",
    kokler: ["=brake", "=brakes", "braked", "steering", "skid", "swerv", "=crash", "crashed", "crashing", "accident", "=wreck"],
    ifadeler: [
      "lost control", "losing control", "lose control", "off the road", "out of control",
      "car wouldn t stop", "couldn t stop the car", "hit a tree", "hit a wall", "hit another car",
      "car .. flipped", "driving itself", "drove off",
    ],
    haricIfadeler: ["plane crashed", "plane crash", "airplane crashed", "airplane crash"],
  },
  yemek: {
    ad: "Delicious food",
    aciklama: "Dreams where you eat something wonderful or sit at a crowded table.",
    kokler: [
      "=food", "feast", "=ate", "=eat", "eating", "=eaten", "delicious", "tasty", "=meal", "=meals", "dinner",
      "banquet", "=cake", "=cakes", "dessert", "buffet", "breakfast", "lunch",
      "burger", "pasta", "pizza", "restaurant", "chocolate", "=soup", "cookie", "=steak", "pancake",
      "=sushi",
    ],
    ifadeler: [
      "ice cream", "tasted amazing", "i ordered",
    ],
  },
  yangin: {
    ad: "Fire",
    aciklama: "Dreams where a building, a house or a forest burns.",
    kokler: [
      "=fire", "=fires", "flame", "blaze", "burn", "firefight", "smoke", "arson", "ablaze", "inferno",
      "alight",
    ],
  },
  "uyku-felci": {
    ad: "Sleep paralysis",
    aciklama: "Half-awake dreams where you are awake but can't move.",
    kokler: ["incubus", "succubus"],
    ifadeler: [
      "sleep paralysis", "half awake", "half asleep", "couldn t wake", "could not wake", "can t wake",
      "tried to wake", "trying to wake", "pinned to the bed", "on my chest",
      "weight .. pressing", "weight on me", "weight on my", "pressing on me", "pressing down on me",
      "awake but", "body was paralyzed", "couldn t get out of bed",
    ],
  },
  "para-bulmak": {
    ad: "Finding money",
    aciklama: "Dreams where you find money on the ground, a treasure or something full of money.",
    kokler: [
      "treasure", "=coin", "=coins", "=cash", "wallet", "jackpot", "lotter", "=rich", "banknote",
      "millionaire", "inherit", "fortune",
    ],
    ifadeler: [
      "found money", "find money", "finding money", "pile of money", "full of money", "bag of money", "gold coins",
      "chest of gold", "won a million", "won the lottery", "million dollars", "a lot of money",
      "won money", "found gold",
    ],
  },
  "buyulu-guc": {
    ad: "Magical powers",
    aciklama: "Dreams where you cast spells, become invisible or have an extraordinary power.",
    kokler: [
      "magic", "=spell", "=spells", "wizard", "sorcer", "telekin", "teleport", "superpower", "superhero", "invisib", "=powers",
      "=wand", "potion", "supernatural", "enchant",
    ],
    ifadeler: [
      "super power", "read minds", "read his mind", "read her mind", "stopped time", "stop time", "cast a spell",
      "with my mind", "with my thoughts", "see the future", "go back in time", "walk through walls",
      "special power",
    ],
  },
  "ustun-zeka": {
    ad: "Superior intelligence",
    aciklama: "Dreams where you know more than everyone or solve something nobody else can.",
    kokler: [
      "genius", "formula", "equation", "=solved", "intellig",
      "=invented", "invention",
    ],
    ifadeler: [
      "knew everything", "know everything", "knew all the answers", "smartest", "solve the", "solved the",
      "every language", "all languages", "nobody understood", "no one understood",
      "nobody could solve", "no one could solve",
    ],
  },
  "birini-oldurmek": {
    ad: "Killing someone",
    aciklama: "Dreams where you kill someone or try to hide a body.",
    kokler: [
      "=corpse",
    ],
    ifadeler: [
      "i killed", "i murdered", "i had killed", "i was killing", "killed someone", "kill someone", "hide the body",
      "hid the body", "hiding the body", "bury the body", "buried the body",
      "i stabbed", "i shot", "i strangled", "blood on my hands", "a dead body", "body on the floor",
    ],
  },
  "nefes-alamamak": {
    ad: "Can't breathe",
    aciklama: "Dreams where you drown, run out of air or lose your breath.",
    kokler: [
      "suffocat", "chok", "breathless", "drown", "smother", "airless",
      "gasp", "oxygen",
    ],
    ifadeler: [
      "couldn t breathe", "could not breathe", "can t breathe", "cannot breathe", "out of breath", "short of breath", "no air",
      "ran out of air", "running out of air", "stuck in my throat", "hard to breathe",
      "stopped breathing",
    ],
  },
  "kilitli-kalmak": {
    ad: "Locked in",
    aciklama: "Dreams where you are shut in a room, a cell or a cage and can't get out.",
    kokler: ["locked", "trapped", "prison", "=jail", "=cell", "=cells", "=cage", "=caged", "dungeon", "imprison", "captiv", "hostage"],
    ifadeler: [
      "couldn t get out", "could not get out", "can t get out", "couldn t open the door", "no way out",
      "stuck in a", "stuck in an", "stuck in the", "stuck inside", "no exit", "wouldn t open",
      "couldn t find the exit", "walls closing in", "walls were closing",
    ],
    haricIfadeler: [
      "stuck in traffic",
    ],
  },
  "kendini-olu": {
    ad: "Seeing yourself dead",
    aciklama: "Dreams where you see your own funeral, grave or dead body.",
    kokler: [
      "lifeless",
    ],
    ifadeler: [
      "my own funeral", "my funeral", "my own grave", "my grave", "my own body", "my dead body", "i was dead",
      "saw myself dead", "after i died", "my corpse", "my coffin",
      "lying in a coffin", "inside a coffin", "left my body", "my own death", "i had died",
    ],
  },
  "yakin-yuz": {
    ad: "A face up close",
    aciklama: "Dreams where someone or something suddenly brings its face right up to yours.",
    kokler: [],
    ifadeler: [
      "close to my face", "in my face", "in front of my face", "inches from my face", "face close", "face right next",
      "pressed against my face", "close to mine",
      "into my face", "touching mine", "touching my face", "nose to nose", "leaned over me",
      "leaned in close", "breath on my face",
    ],
  },
  yilanlar: {
    ad: "Snakes",
    aciklama: "Dreams with snakes, or a snake wrapping around you or biting you.",
    kokler: [
      "snake", "serpent", "cobra", "viper", "python", "anaconda", "=boa",
      "rattlesnake", "slither", "hissing", "reptile",
    ],
  },
  "bagli-kalmak": {
    ad: "Being tied up",
    aciklama: "Dreams where you are tied with rope or chains, or your hands are bound.",
    kokler: [
      "=tied", "chain", "=rope", "=ropes", "handcuff", "shackle", "restrain", "strapped", "=bound",
      "=taped",
    ],
    ifadeler: [
      "tied behind", "hands .. bound",
    ],
  },
  deliler: {
    ad: "People who have lost their minds",
    aciklama: "Dreams where you see someone who has lost their mind, or you are in a mental hospital.",
    kokler: [
      "insan", "lunatic", "asylum", "psychiatr", "maniac", "madman", "madness", "psycho",
      "madhouse", "deranged",
    ],
    ifadeler: [
      "went mad", "gone mad", "going mad", "mental hospital", "mental institution", "lost his mind", "lost her mind",
      "lost my mind", "losing my mind", "out of my mind",
      "crazy people", "crazy person", "crazy man", "crazy woman", "went crazy", "going crazy",
      "gone crazy", "talking to himself", "talking to herself", "mad man", "mad woman",
    ],
    haricIfadeler: [
      "drove me crazy", "crazy about",
    ],
  },
  tuvalet: {
    ad: "Can't find a toilet",
    aciklama: "Dreams where you look for a toilet, can't find one or have to use it in front of everyone.",
    kokler: [
      "toilet", "bathroom", "restroom", "lavator", "urinal", "=loo", "=pee", "=peed", "peeing", "=wc",
      "=stall", "=stalls", "latrine",
    ],
    ifadeler: [
      "wet myself", "wet my pants", "wet the bed",
    ],
  },
  dis: {
    ad: "Teeth falling out",
    aciklama: "Dreams where your teeth fall out, break or come loose.",
    kokler: [
      "teeth", "tooth", "dentist", "=molar", "=molars",
      "=gums",
    ],
  },
  kasirga: {
    ad: "Storms and tornadoes",
    aciklama: "Dreams with a hurricane, a tornado or a violent wind.",
    kokler: [
      "tornado", "hurricane", "=storm", "=storms", "stormy", "typhoon", "twister", "cyclone", "lightning", "thunder",
      "=hail", "blizzard", "=sandstorm", "=whirlwind",
    ],
    ifadeler: [
      "strong wind", "the wind blew", "the wind was",
      "wind .. tearing", "wind .. tore", "blown away", "wind carried me",
    ],
  },
  sinema: {
    ad: "At the cinema",
    aciklama: "Dreams where you watch a film at the cinema or find yourself inside a film.",
    kokler: [
      "cinema", "=movie", "=movies", "=film", "=films",
      "=actor", "=actress",
    ],
    ifadeler: [
      "movie theater", "movie theatre", "film set", "movie set",
      "big screen", "lead role", "main character",
    ],
  },
  "yari-hayvan": {
    ad: "Half human, half animal",
    aciklama: "Dreams where you see a half-human, half-animal creature, a monster or a werewolf.",
    kokler: [
      "creature", "monster", "werewol", "centaur", "minotaur", "mermaid", "merman",
      "=horns", "=hooves", "dragon",
    ],
    ifadeler: [
      "half human", "half animal", "half man", "half woman",
      "head of a", "body of a horse", "horns and a tail", "human face",
    ],
    haricIfadeler: [
      "head of a company",
    ],
  },
  ayna: {
    ad: "Seeing yourself in a mirror",
    aciklama: "Dreams where you look into a mirror or your reflection looks strange.",
    kokler: ["mirror", "reflect"],
    ifadeler: [
      "my own face", "saw myself in",
    ],
  },
  "vahsi-hayvan": {
    ad: "Wild animals",
    aciklama: "Dreams with wild animals like lions, wolves, bears or sharks.",
    kokler: [
      "lion", "tiger", "=bear", "=bears", "wolf", "wolves", "crocodile", "alligator", "shark", "panther", "leopard",
      "jaguar", "gorilla", "hyena", "cheetah",
      "=boar", "=puma", "cougar", "rhino", "hippo",
    ],
    haric: ["lioness"],
    ifadeler: [
      "pack of wolves", "pack of dogs", "wild animal", "wild dogs",
    ],
  },
  "ucak-dusmesi": {
    ad: "Plane crash",
    aciklama: "Dreams where a plane or another flying vehicle falls.",
    kokler: [
      "wreckage",
      "turbulence",
    ],
    ifadeler: [
      "plane crash", "plane crashed", "plane fell", "plane was falling", "plane went down", "plane was going down",
      "airplane crash", "airplane crashed", "crash landing", "crash landed",
      "plane .. engine", "plane .. crash", "plane .. falling", "plane .. fell", "plane .. fire",
      "flight .. crash", "helicopter .. crash", "emergency landing",
    ],
  },
  sel: {
    ad: "Floods and giant waves",
    aciklama: "Dreams where a flood, a tsunami or giant waves come.",
    kokler: ["flood", "tsunami", "tidal", "=waves", "=deluge"],
    ifadeler: [
      "giant wave", "huge wave", "water rising", "water rose",
      "wall of water", "filled with water", "sea was rising", "water kept rising", "huge waves",
      "giant waves", "washed away",
    ],
  },
  melek: {
    ad: "Seeing an angel",
    aciklama: "Dreams where you see an angel or an angel talks to you.",
    kokler: [
      "angel", "archangel", "seraph", "cherub",
      "=halo",
    ],
    haric: ["angela", "angelina"],
    ifadeler: [
      "white wings", "guardian angel",
    ],
  },
  "baska-gezegen": {
    ad: "On another planet",
    aciklama: "Dreams where you are in space or on another planet.",
    kokler: [
      "planet", "galax", "astronaut", "rocket", "=mars", "=space",
      "=saturn", "=jupiter", "=venus", "=orbit", "=spacesuit",
    ],
    ifadeler: [
      "on the moon", "two suns", "two moons", "wasn t earth", "not earth", "another world",
      "no gravity",
    ],
  },
  "karsi-cins": {
    ad: "Being the opposite sex",
    aciklama: "Dreams where you see yourself as someone of the opposite sex.",
    kokler: ["gender"],
    ifadeler: [
      "opposite sex", "i was a woman", "i was a man", "i was a girl", "i was a boy", "turned into a woman",
      "turned into a man", "became a woman", "became a man",
      "man s body", "woman s body", "woke up as a woman", "woke up as a man", "had a beard",
    ],
  },
  tanri: {
    ad: "Seeing God",
    aciklama: "Dreams where you see God in some form or meet something holy.",
    kokler: [
      "=god", "heaven", "prophet", "=holy", "divine", "=pray", "prayed", "praying", "prayer",
      "paradise", "=allah", "=jesus", "=hell", "=sacred",
    ],
    ifadeler: [
      "voice from the sky", "voice from heaven", "the afterlife", "judgment day",
    ],
  },
  deprem: {
    ad: "Earthquake",
    aciklama: "Dreams where the ground shakes and buildings collapse.",
    kokler: ["earthquake", "=quake", "tremor", "aftershock", "seismic"],
    ifadeler: [
      "the ground shook", "the ground was shaking", "ground shaking", "buildings collapsed", "building collapsed",
      "buildings were collapsing", "building was collapsing",
      "started to shake", "started shaking", "began to shake", "began shaking", "walls cracked",
      "ground split", "ground .. open", "ground .. cracked", "everything was shaking",
      "everything shook", "house .. shaking", "building .. shaking", "walls .. shaking",
      "under the rubble",
    ],
  },
  uzayli: {
    ad: "Aliens",
    aciklama: "Dreams where you meet beings from outside Earth.",
    kokler: [
      "alien", "extraterrest", "martian",
      "abducted",
    ],
    haric: ["alienat"],
    ifadeler: [
      "little green", "from another world", "from another planet", "from outer space",
    ],
  },
  "hayvan-olmak": {
    ad: "Being an animal",
    aciklama: "Dreams where you are an animal or turn into one.",
    kokler: [
      "=paws",
    ],
    ifadeler: [
      "i was a cat", "i was a dog", "i was a bird", "i was an animal", "i was a wolf", "i was a fish",
      "turned into an animal", "turned into a cat", "turned into a dog", "turned into a bird", "turned into a wolf",
      "turned into a fish", "became a cat", "became a bird", "became a dog", "became an animal",
      "my fur", "covered in fur", "i had a tail", "on all fours", "turned into a lion",
      "turned into a bear", "turned into a horse", "turned into a snake", "turned into a butterfly",
      "turned into a frog", "turned into a mouse", "became a wolf", "became a lion",
    ],
  },
  ufo: {
    ad: "Seeing a UFO",
    aciklama: "Dreams where you see a UFO or a flying saucer in the sky.",
    kokler: [
      "=ufo", "=ufos", "spaceship", "spacecraft", "mothership",
      "unidentified", "=saucer",
    ],
    ifadeler: [
      "flying saucer",
      "lights hovered", "lights hovering", "lights .. sky", "object in the sky", "shaped craft",
      "space ship",
    ],
    haricIfadeler: [
      "lights were .. sky",
    ],
  },
  kurtaj: {
    ad: "Abortion",
    aciklama: "Dreams where you have an abortion or witness one.",
    kokler: ["abortion", "=abort", "aborted"],
    ifadeler: [
      "end my pregnancy", "terminate .. pregnancy", "end the pregnancy",
    ],
  },
  "nesne-olmak": {
    ad: "Becoming an object",
    aciklama: "Dreams where you see yourself as a tree, a stone or some other object.",
    kokler: [],
    ifadeler: [
      "i was a tree", "i was a rock", "i was a stone", "i was an object", "turned into a tree", "turned into a rock",
      "turned into a stone", "turned into a statue", "turned into an object", "became a tree", "became a statue",
      "i was a chair", "i was a table", "i was a book", "i was a statue", "i was a doll",
      "i was a toy", "become a statue", "become a tree", "turned into a chair", "turned into a doll",
      "turned into a toy", "turned into a robot", "turned into a flower", "turned to stone",
      "i had roots", "become a lamp", "become a chair", "become a table", "become a doll",
      "become a toy", "become a book", "become a flower", "become a robot",
    ],
  },
  "kotu-guc": {
    ad: "An evil force",
    aciklama: "Dreams where you meet an evil force, a devil or a jinn.",
    kokler: [
      "devil", "demon", "satan", "=evil", "jinn", "djinn", "possess", "lucifer",
      "haunt", "=curse", "cursed", "exorc", "=witch", "=witches", "sinister",
    ],
    ifadeler: [
      "evil spirit", "dark force", "evil force", "evil presence",
      "took over my body", "something evil", "something dark", "dark presence", "dark energy",
      "bad spirit",
    ],
  },
};

// İngilizce arayüzde temaların adı ve açıklaması.
if (typeof DIL !== "undefined" && DIL === "en") {
  for (const tema of TEMALAR) {
    const en = TEMALAR_EN[tema.id];
    if (en) { tema.ad = en.ad; tema.aciklama = en.aciklama; }
  }
}
