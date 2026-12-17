// Önerilerin İngilizcesi. Sıra js/oneriler.js ile aynı: her tema için kitap, film, oyun
// listelerindeki eserlerin notu ve varsa İngilizce adı. Şarkıların notu yok, adları zaten özgün.
//   [not]               : eserin İngilizce adı, oneriler.js'deki orijinal ad (ya da ad) ile aynı
//   [not, ingilizceAd]  : eser İngilizce arayüzde bu adla görünür, altında orijinal adı yazar
// test/oneriler.test.mjs her temada sayıların oneriler.js ile tuttuğuna bakıyor.
//
// Bu dosya oneriler.js'ten SONRA, veri.js'ten ÖNCE yüklenmeli. İngilizce arayüzde ONERILER'deki
// eserlerin adını, sahibini ve notunu değiştirir. Arşivdeki kayıtlar bozulmasın diye her eserin
// Türkçe hâlinden kurulan anahtarı önce eser.anahtar'a yazılır (bkz. eserAnahtari, js/veri.js).

const ONERILER_EN = {
  kovalanmak: {
    kitap: [
      ["A man who finds a bag of money and runs from a hitman who never stops."],
      ["On a TV game show, the whole country tries to hunt him down."],
      ["Framed for a murder, a man runs across Scotland from both the police and the killers."],
    ],
    film: [
      ["Something walks slowly but never stops coming after you. The film closest to a nightmare."],
      ["A truck chases a driver down the highway, and we never learn why."],
      ["A boy and his uncle run through the bush with the whole country after them. The funny side of the theme."],
    ],
    oyun: [["A silent boy runs from men and dogs through forests and factories."]],
  },
  dusmek: {
    kitap: [
      ["The confession of a man who did nothing to help a woman who fell from a bridge. Falling as a moral collapse.", "The Fall"],
      ["Starts from the photograph of the man falling from the towers on 9/11."],
      ["Poetry. On resisting gravity."],
    ],
    film: [
      ["A detective with a fear of heights. The whole film is about the fear of falling."],
      ["A true story. A climber falls into a crevasse in the Andes and survives."],
      ["A stuntman injured in a fall tells a dreamlike tale to a little girl in hospital."],
    ],
    oyun: [["The whole game is falling down a well."]],
  },
  okul: {
    kitap: [
      ["Cadets at a military boarding school bully each other.", "The Confusions of Young Törless"],
      ["A dreamlike diary set in a strange school that trains servants."],
      ["Happy boarding school memories that later turn into something very dark."],
    ],
    film: [
      ["A year in a Paris secondary school class. The actors are real students.", "The Class"],
      ["Being a teacher at a village school in eastern Turkey.", "About Dry Grasses"],
      ["Documentary. A young teacher with pupils who don't speak Turkish.", "On the Way to School"],
    ],
    oyun: [["A horror story of two students trapped in their school at night in 1960s Taiwan."]],
  },
  "gec-kalmak": {
    kitap: [
      ["A city where the clocks always run wrong, and an institute set up to fix them.", "The Time Regulation Institute"],
      ["Grey men steal people's time. Everyone is always in a hurry."],
      ["Each chapter is a dream in which time works differently."],
    ],
    film: [
      ["A woman with 20 minutes lives the same run three times over.", "Run Lola Run"],
      ["Catching the train or missing it: two different lives."],
      ["Two hours of a woman waiting for her test results, almost in real time.", "Cléo from 5 to 7"],
    ],
    oyun: [["Each life lasts 60 seconds. You try to get somewhere before time runs out."]],
  },
  "yasayan-olu": {
    kitap: [
      ["A dying man, and the people around him who pretend not to see it.", "The Death of Ivan Ilyich"],
      ["About her mother's last weeks.", "A Very Easy Death"],
      ["The first year of a writer who suddenly lost her husband."],
    ],
    film: [
      ["The family hides a grandmother's terminal illness from her and stages a fake wedding to say goodbye."],
      ["An old couple visits their children, and a loss is noticed too late.", "Tokyo Story"],
      ["An old man watches his wife slowly slip away."],
    ],
    oyun: [["A true story of the time two parents spent with their little son who had cancer."]],
  },
  "tekrar-denemek": {
    kitap: [
      ["Pushing the rock uphill forever.", "The Myth of Sisyphus"],
      ["A man tries every way to reach the castle but never gets there.", "The Castle"],
      ["Every time Ursula dies she starts her life again and lives it a little differently."],
    ],
    film: [
      ["Two people stuck in the same wedding day."],
      ["A woman lives the same terrible day on a ship again and again."],
      ["A man keeps trying to fix the same hour and makes everything worse.", "Timecrimes"],
    ],
    oyun: [["The sun explodes every 22 minutes, and each time you wake up on the same morning and try again."]],
  },
  ucmak: {
    kitap: [
      ["Pilots flying the first night mail routes.", "Night Flight"],
      ["The legend of an ancestor who is said to have flown back to Africa."],
      ["A short story. An old man with wings falls into a village courtyard.", "A Very Old Man with Enormous Wings"],
    ],
    film: [
      ["A young man who wants to be a bird and fly loses touch with reality after the war."],
      ["An engineer who designs planes in his dreams.", "The Wind Rises"],
      ["A girl leads geese on their migration in a small plane."],
    ],
    oyun: [["You turn into a bird and fly between islands floating in the sky."]],
  },
  "varlik-hissetmek": {
    kitap: [
      ["A governess sees ghosts in the house, but it's never clear whether they are real."],
      ["The presence of a woman in black in a lonely house."],
      ["A house that is bigger inside than outside. Even the page layout is strange."],
    ],
    film: [
      ["A mother is sure someone else is in the house with them."],
      ["An almost silent film from the ghost's point of view."],
      ["Documentary. People with sleep paralysis describe the \"shadow man\" in the room."],
    ],
    oyun: [["Alone in an empty house with something you can't see but feel is there."]],
  },
  sinav: {
    kitap: [
      ["A gifted student crushed under the pressure of exams.", "Beneath the Wheel"],
      ["A man put on trial without knowing the charge. Like an exam you couldn't prepare for.", "The Trial"],
      ["A successful student falls apart over one summer."],
    ],
    film: [
      ["Eight candidates in a room, a blank sheet in front of them and 80 minutes."],
      ["Cheating on an exam, filmed like a heist."],
      ["Students try to steal the questions before the university entrance exam.", "The Exam"],
    ],
    oyun: [["Mae drops out of college, goes back to her hometown and faces the shame of failing."]],
  },
  saldiri: {
    kitap: [
      ["After a crash, a writer is held captive in the house of the fan who rescued him."],
      ["A young woman is kidnapped."],
      ["A mother and her child are trapped in a car by a rabid dog."],
    ],
    film: [
      ["A blind woman alone against the men who break into her home."],
      ["A band is locked in a room at the venue they played and besieged."],
      ["Two polite young men take a family hostage in their holiday home. A hard film to watch."],
    ],
    oyun: [["By day you board up your house; by night you try to hold out until morning against what comes from the forest."]],
  },
  "donup-kalmak": {
    kitap: [
      ["A man who can only blink his left eye dictated this book by blinking.", "The Diving Bell and the Butterfly"],
      ["A soldier who lost his arms, legs and voice in the war thinks, unable to move."],
      ["A short story. The fear of being buried alive, unable to move or be heard."],
    ],
    film: [
      ["The whole film is a man shut in a coffin."],
      ["The true story of a paralysed man. In his imagination he flies out of the window to the sea.", "The Sea Inside"],
      ["A man stuck between dream and reality."],
    ],
    oyun: [["You can't fight, only hide. Even looking at the creature makes you lose your mind."]],
  },
  "olu-canli": {
    kitap: [
      ["A man goes looking for his father and slowly realises everyone in the town is long dead."],
      ["Lincoln visits his dead son's grave. The dead in the cemetery talk."],
      ["A girl who died comes back home years later as a young woman."],
    ],
    film: [
      ["A grieving woman's dead lover appears at home one day."],
      ["At dinner, his dead wife sits down at the table."],
      ["The dead choose one memory to keep with them forever.", "After Life"],
    ],
    oyun: [["You take the spirits of the dead onto your boat for their last journey, and live and talk with them before they go."]],
  },
  "cocuk-olmak": {
    kitap: [
      ["A man back at his childhood home for a funeral remembers things he had forgotten."],
      ["A twelve-year-old boy's summer."],
      ["The children of a family moving from the village to the city. Reality and fairy tale mixed.", "Dear Shameless Death"],
    ],
    film: [
      ["An eight-year-old girl meets her mother, the same age as her, in the woods."],
      ["Through the eyes of a little boy whose father goes missing.", "Honey"],
      ["After watching Frankenstein, a little girl goes looking for the monster.", "The Spirit of the Beehive"],
    ],
    oyun: [["You're two years old. A toddler searching the house for its mother at night."]],
  },
  oldurulmek: {
    kitap: [
      ["The whole town knows he is going to be killed, except him.", "Chronicle of a Death Foretold"],
      ["A true story. A family murdered in Kansas."],
      ["The narrator is dead but doesn't know it. An absurd, dreamlike book."],
    ],
    film: [
      ["Getting killed every day and waking up on the same morning."],
      ["A man obsessed with finding out what happened to his girlfriend who vanished.", "The Vanishing"],
      ["A woman who survived an accident starts to doubt she is still alive."],
    ],
    oyun: [["A man comes home and kills you, and you live the same 12 minutes over and over."]],
  },
  yuzmek: {
    kitap: [
      ["A short story. A man decides to swim home through the neighbourhood's pools. A dreamlike journey."],
      ["The inner voices of six people, changing with the waves of the sea."],
      ["A book of short stories."],
    ],
    film: [
      ["A free diver who wants to stay under the water.", "The Big Blue"],
      ["A teenager working at a London bathhouse and swimming pool."],
      ["A writer mixes up imagination and reality by the pool of a holiday house."],
    ],
    oyun: [["You swim with shoals of fish in the depths of a silent ocean."]],
  },
  cinsel: {
    kitap: [
      ["Kemal's desire for Füsun, which he can't let go of for years.", "The Museum of Innocence"],
      ["A novel banned in Britain until 1960 for its sex scenes."],
      ["An American in Paris and his desire for another man, which he can't accept."],
    ],
    film: [
      ["A film about a desire that passes without a single touch.", "In the Mood for Love"],
      ["A relationship that starts with glances between a painter and the woman she is painting.", "Portrait of a Lady on Fire"],
      ["A relationship that starts one summer on a mountain and stays secret for twenty years."],
    ],
    oyun: [["The small moments of a relationship from first meeting to breakup, with almost no words."]],
  },
  "dusmenin-esigi": {
    kitap: [
      ["Holden dreams of being the one who catches children playing at the edge of a cliff before they fall."],
      ["A bridge in Peru collapses and five people fall into the gorge. The book asks why them."],
      ["A former policeman with a fear of heights. Hitchcock's Vertigo is based on this novel.", "The Living and the Dead"],
    ],
    film: [
      ["Documentary. In 1974 Philippe Petit walks a wire strung between the Twin Towers."],
      ["Documentary. Alex Honnold climbs a 900-metre rock wall without a rope."],
      ["Harold Lloyd hangs from the hand of a clock on the side of a building. A silent film."],
    ],
    oyun: [["You climb a mountain with a hammer. One mistake can send you back to the bottom."]],
  },
  bocekler: {
    kitap: [
      ["A spider writes a pig's name in her web so he won't be slaughtered."],
      ["A being in London that can turn into a beetle. In the year it came out it outsold Dracula."],
      ["A woman faces a cockroach she finds in the maid's wardrobe.", "The Passion According to G.H."],
    ],
    film: [
      ["A scientist slowly merges with a fly that got into his experiment."],
      ["A small town fills up with poisonous spiders from Venezuela."],
      ["Giant ants appear after nuclear tests."],
    ],
    oyun: [["Set in a buried kingdom of insects under the ground."]],
  },
  ciplak: {
    kitap: [
      ["An emperor walks naked in front of everyone without noticing.", "The Emperor's New Clothes"],
      ["A zoologist studies humans as a species of hairless ape."],
      ["It has a famous scene where three men are caught swimming naked in a pond."],
    ],
    film: [
      ["Six unemployed men decide to strip on stage to make money."],
      ["A painter and the woman who poses naked for him for days."],
      ["A film banned in many countries because of the scene where Hedy Lamarr goes into a lake.", "Ecstasy"],
    ],
    oyun: [["Everyone starts the game naked with a rock in their hand."]],
  },
  "uygunsuz-giyinmek": {
    kitap: [
      ["A clerk mocked for his old coat gives everything he has for a new one.", "The Overcoat"],
      ["A young woman joins a fashion magazine and is looked down on from day one because of her clothes."],
      ["A girl in rags goes to the ball for one night.", "Cinderella"],
    ],
    film: [
      ["She goes to a party in a bunny costume, thinking it's fancy dress."],
      ["She goes to the school's first Halloween party dressed differently from everyone else."],
      ["A musical set in a pyjama factory."],
    ],
    oyun: [["A little boy in his pyjamas goes to the land of darkness."]],
  },
  "yeni-oda": {
    kitap: [
      ["Behind a wardrobe in an empty room there is another country."],
      ["Behind a bricked-up door in their new house there is a copy of the house."],
      ["A man living in a house of endless halls and statues."],
    ],
    film: [
      ["A small door on the 7½th floor of an office building opens into an actor's head."],
      ["A girl finds doors to another world in the labyrinth in the garden of her new home.", "Pan's Labyrinth"],
      ["In the basement of a rented house there are corridors and rooms nobody knows about."],
    ],
    oyun: [["In the family's old house you get into sealed rooms through secret passages."]],
  },
  "arac-kontrol": {
    kitap: [
      ["A man who becomes obsessed with crashes after a car accident."],
      ["Four men drive trucks loaded with nitroglycerine over bad roads.", "The Wages of Fear"],
      ["A car accident on a night road decides the end of the novel."],
    ],
    film: [
      ["A bus that will explode if it drops below 50 miles an hour."],
      ["A truck loaded with dynamite tries to cross a falling-apart bridge."],
      ["A car that drives itself and that nobody can stop."],
    ],
    oyun: [["A driving simulator where every part of a car crumples and breaks off realistically."]],
  },
  yemek: {
    kitap: [
      ["Tita's feelings go into the food she cooks, and everyone who eats it feels the same.", "Like Water for Chocolate"],
      ["A factory with a river of chocolate running through it."],
      ["A madeleine dipped in tea brings back a whole childhood.", "Swann's Way"],
    ],
    film: [
      ["A cook spends her whole lottery win on a single dinner for a village.", "Babette's Feast"],
      ["A rat who wants to be a chef in Paris."],
      ["A woman's search for the perfect ramen recipe."],
    ],
    oyun: [["A mother who moved to Canada tries to cook her lost recipes again."]],
  },
  yangin: {
    kitap: [
      ["A future where firemen burn books instead of putting out fires."],
      ["A novel that opens with a dream of going home and ends in a great fire."],
      ["The bed curtains catch fire at night; someone is hiding in the house."],
    ],
    film: [
      ["The world's tallest building catches fire on its opening night."],
      ["Two firefighter brothers hunt an arsonist in Chicago."],
      ["A man suspects a mysterious acquaintance who says he burns greenhouses now and then.", "Burning"],
    ],
    oyun: [["A summer in a fire lookout tower in the forest."]],
  },
  "uyku-felci": {
    kitap: [
      ["Every night a man feels something sit on his chest and choke him.", "The Horla"],
      ["After waking from a nightmare one night, a woman doesn't sleep for seventeen days.", "Sleep"],
      ["Lucy lies exhausted in bed at night and nobody understands what is happening to her."],
    ],
    film: [
      ["A man whose body is paralysed by hypnosis sees everything but can't move."],
      ["A being that visits people with sleep paralysis at night."],
      ["A woman tries to escape a creature that appears during sleep paralysis."],
    ],
    oyun: [["A little girl tries to escape a giant ship that feels like a nightmare."]],
  },
  "para-bulmak": {
    kitap: [
      ["A man who escapes from prison finds a hidden treasure on an island.", "The Count of Monte Cristo"],
      ["A boy sets out to look for treasure with a map that falls into his hands."],
      ["A shepherd goes to Egypt to find the treasure he saw in a dream.", "The Alchemist"],
    ],
    film: [
      ["Three men find four million dollars in a plane that crashed in the snow."],
      ["Three men find gold in the mountains of Mexico and turn on each other."],
      ["A little boy finds a bag of money that fell from the sky."],
    ],
    oyun: [["A mining robot digs underground for gold and precious stones."]],
  },
  "buyulu-guc": {
    kitap: [
      ["A young wizard who wants to prove his power summons a shadow by mistake."],
      ["Two magicians bring magic back to England in the 1800s."],
      ["Two young people compete with magic in a circus that only opens at night."],
    ],
    film: [
      ["Three high school students find out one night that they can move things with their minds."],
      ["A girl who loves reading discovers she can move things just by looking at them."],
      ["Two magicians try to outdo each other. One trick turns into a real power."],
    ],
    oyun: [["You build your spells piece by piece. Every pixel can burn or melt."]],
  },
  "ustun-zeka": {
    kitap: [
      ["The diary of a man who suddenly becomes a genius after an operation."],
      ["A man who survives in his cell on chess games he plays in his head.", "Chess Story"],
      ["An endless library containing every book that could ever be written.", "The Library of Babel"],
    ],
    film: [
      ["A pill lets him use his brain to the full."],
      ["A young janitor at a university solves the maths problem on the board."],
      ["A mathematician who believes he has found the number behind the stock market."],
    ],
    oyun: [["Nobody tells you the rules of the hundreds of puzzles on the island. You work them out yourself."]],
  },
  "birini-oldurmek": {
    kitap: [
      ["A student kills an old pawnbroker and is then left alone with his conscience.", "Crime and Punishment"],
      ["On a beach, Meursault kills a man without being able to say why.", "The Stranger"],
      ["A short story. The narrator hears the heart of the man he killed beating under the floorboards."],
    ],
    film: [
      ["Tom Ripley kills his friend on a boat and takes his place.", "Purple Noon"],
      ["An insurance man agrees to kill the husband of the woman he has fallen for."],
      ["A surgeon is forced to kill someone in his own family."],
    ],
    oyun: [["Someone who commits murders on phone calls from nobody knows who, and faces what they have done."]],
  },
  "nefes-alamamak": {
    kitap: [
      ["The last years of a young neurosurgeon with lung cancer."],
      ["Miners trapped without air in a collapsed mine."],
      ["The 1996 disaster on Everest, when climbers ran out of oxygen."],
    ],
    film: [
      ["An astronaut cut loose in space is running out of oxygen."],
      ["Women stuck in a narrow passage in a cave."],
      ["The crew of a submarine sunk to the sea floor waits for the air to run out."],
    ],
    oyun: [["You dive deeper in the ocean of an alien planet, watching your oxygen gauge."]],
  },
  "kilitli-kalmak": {
    kitap: [
      ["A man who goes to collect insects gets trapped in a house in a sand pit.", "The Woman in the Dunes"],
      ["Told by a five-year-old who has spent his whole life in one locked room."],
      ["A man who tries again and again to escape the prison in French Guiana."],
    ],
    film: [
      ["People who don't know why they're there, in cube-shaped rooms full of traps."],
      ["A mother and daughter lock themselves in a room to hide from burglars."],
      ["After a dinner party, the guests can't leave the room, and nobody knows why.", "The Exterminating Angel"],
    ],
    oyun: [["A puzzle game where you open boxes inside a locked box."]],
  },
  "kendini-olu": {
    kitap: [
      ["The novel opens in the voice of a dead man at the bottom of a well: \"I am nothing but a corpse now.\"", "My Name Is Red"],
      ["The narrator tells his life after his death, starting from his own funeral.", "The Posthumous Memoirs of Brás Cubas"],
      ["A family carries their dead mother's coffin. The mother herself narrates one chapter."],
    ],
    film: [
      ["An old professor sees his own body in a coffin in a dream.", "Wild Strawberries"],
      ["A murdered man stays by his girlfriend's side as a spirit."],
      ["A man who has died must defend his life in a court in the afterlife."],
    ],
    oyun: [["You start the game dead and try to work out why you died."]],
  },
  "yakin-yuz": {
    kitap: [
      ["A scientist whose face was burned makes himself a mask from someone else's face.", "The Face of Another"],
      ["A boy everyone stares at because of his face starts school."],
      ["Neurology cases, including a man who can't recognise faces."],
    ],
    film: [
      ["At one point the faces of two women merge into one."],
      ["A surgeon tries to give his disfigured daughter other people's faces.", "Eyes Without a Face"],
      ["Everyone around a psychiatrist starts looking at her with the same horrible smile."],
    ],
    oyun: [["In a painter's house, the faces in the portraits change when you're not looking."]],
  },
  yilanlar: {
    kitap: [
      ["Kaa, the giant python who is both Mowgli's friend and his fear."],
      ["A giant snake hidden under the school, and a boy who can talk to snakes."],
      ["A giant serpent in the English countryside that can take human form."],
    ],
    film: [
      ["A giant snake hunts a documentary crew in the Amazon."],
      ["The title says it all."],
      ["A scientist slowly turns his assistant into a snake."],
    ],
    oyun: [["A puzzle game where you guide snake-shaped birds off an island."]],
  },
  "bagli-kalmak": {
    kitap: [
      ["When her husband dies, a woman is left handcuffed to a bed in a remote house."],
      ["A climber's own account of being trapped in a canyon with his arm under a rock."],
      ["The story of Kunta Kinte, taken from Africa in chains, and his descendants."],
    ],
    film: [
      ["The film of Aron Ralston's five days stuck in a canyon."],
      ["A man keeps the actress he loves tied up until she loves him back.", "Tie Me Up! Tie Me Down!"],
      ["A father whose daughter is missing locks up and ties the man he suspects."],
    ],
    oyun: [["The players are chained together and have to climb up out of hell as one."]],
  },
  deliler: {
    kitap: [
      ["A patient in a mental hospital who stands up to a harsh head nurse."],
      ["A doctor who starts talking to his patients ends up locked in the same ward.", "Ward No. 6"],
      ["A woman shut in a room to rest starts to see someone inside the wallpaper."],
    ],
    film: [
      ["Two policemen search for a patient who vanished from an asylum on an island."],
      ["A young woman spends a year and a half in a psychiatric hospital in the 1960s."],
      ["A silent horror film with crooked sets, told by an asylum patient.", "The Cabinet of Dr. Caligari"],
    ],
    oyun: [["Through the eyes of a warrior with psychosis. You hear the voices in her head through headphones."]],
  },
  tuvalet: {
    kitap: [
      ["Has a scene in what is called \"the worst toilet in Scotland\"."],
      ["A children's book. A mole tries to find out who pooped on his head.", "The Story of the Little Mole Who Knew It Was None of His Business"],
      ["A study of the history of toilets and sewers around the world."],
    ],
    film: [
      ["Has a dinner party scene where the guests sit on toilets instead of chairs.", "The Phantom of Liberty"],
      ["Known for an embarrassing scene with a broken toilet."],
      ["A scene where everyone at a dress fitting rushes for the toilet at once."],
    ],
    oyun: [["You run a city's pay toilets. Golden bowls, silk toilet paper and rivals."]],
  },
  dis: {
    kitap: [
      ["The story of two families in London. One of the characters loses his teeth in a fight."],
      ["A former Nazi dentist tortures the man he is questioning through his teeth."],
      ["A grumpy tooth fairy a child meets after putting a baby tooth under the pillow."],
    ],
    film: [
      ["Has a sadistic dentist who loves to hurt his patients."],
      ["A dentist who loses his mind is a danger to anyone in his chair."],
      ["On a desert island, he pulls out his own rotting tooth with an ice skate."],
    ],
    oyun: [["A clumsy surgery game where you move each finger with a different key. One of the operations is a teeth transplant."]],
  },
  kasirga: {
    kitap: [
      ["A tornado carries Dorothy and her house away to another land."],
      ["The captain of a steamship steers straight into the middle of a typhoon."],
      ["A house on a moor where the wind never stops. It begins with a hand knocking at the window."],
    ],
    film: [
      ["A group of storm chasers who go after tornadoes."],
      ["A man digs a shelter in his garden for the great storm he sees in his dreams."],
      ["A fishing boat caught at sea on the night three storms meet."],
    ],
    oyun: [["You try to survive blizzards and wind in the lonely forests of Canada."]],
  },
  sinema: {
    kitap: [
      ["One of two prisoners in a cell tells the other his favourite films scene by scene.", "Kiss of the Spider Woman"],
      ["A man who lives more at the cinema than in life."],
      ["A boy hiding in a Paris train station finds a forgotten filmmaker."],
    ],
    film: [
      ["A boy who grows up in the projection booth of a village cinema.", "Cinema Paradiso"],
      ["The projectionist falls asleep and in his dream walks into the film on the screen."],
      ["A film set in Hollywood where you can never tell where the dream ends."],
    ],
    oyun: [["You work out what happened to an actress by watching footage from three films that were never released."]],
  },
  "yari-hayvan": {
    kitap: [
      ["A scientist on an island turns animals into half-human creatures."],
      ["A man who sees himself as half human, half wolf of the steppes.", "Steppenwolf"],
      ["A mermaid gives up her voice to trade her tail for legs.", "The Little Mermaid"],
    ],
    film: [
      ["An American student bitten by a wolf in England."],
      ["A mute cleaner falls in love with a water creature held in a secret lab."],
      ["A fairy tale set in the castle of a prince who is half beast.", "Beauty and the Beast"],
    ],
    oyun: [["In a world where fairy tale characters hide in New York, you play the Wolf in human form."]],
  },
  "vahsi-hayvan": {
    kitap: [
      ["A captain hunts the white whale that took his leg."],
      ["A dog stolen from his home and put to work pulling a sled goes back to the wolves."],
      ["A boy stuck in a lifeboat on the ocean with a tiger."],
    ],
    film: [
      ["A great white shark hunting a beach town."],
      ["A pack of wolves hunts the survivors of a plane crash in Alaska."],
      ["Documentary. A man who spent years among grizzly bears in Alaska."],
    ],
    oyun: [["A mother badger leads her cubs through the forest, keeping them safe from predators."]],
  },
  ayna: {
    kitap: [
      ["A man never ages; his portrait ages in his place."],
      ["Alice steps through the mirror into a land where everything is backwards."],
      ["One day a clerk meets someone who is his exact double.", "The Double"],
    ],
    film: [
      ["The memories and dreams of a dying man, in a film full of mirrors.", "Mirror"],
      ["Two siblings try to uncover the secret of an old mirror that destroyed their family."],
      ["A ballerina starts to see her reflection move on its own."],
    ],
    oyun: [["A dark version of the Wonderland on the other side of the mirror."]],
  },
  "ucak-dusmesi": {
    kitap: [
      ["Boys whose plane crashes on a desert island set up their own order."],
      ["A pilot who crashes in the Sahara meets a boy from another planet.", "The Little Prince"],
      ["A rugby team survives 72 days after their plane crashes in the Andes in 1972."],
    ],
    film: [
      ["A pilot flips his out-of-control plane upside down and lands it in a field."],
      ["In 2009 a passenger plane whose engines fail lands on the Hudson River."],
      ["A man who survives a plane crash is no longer afraid of anything."],
    ],
    oyun: [["The game starts the moment your plane crashes into a forest."]],
  },
  melek: {
    kitap: [
      ["An angel and a demon try to stop the end of the world."],
      ["Poems that begin: \"Who, if I cried out, would hear me among the angels?\"", "Duino Elegies"],
      ["A play. In 1980s New York an angel comes down through the ceiling of a man with AIDS."],
    ],
    film: [
      ["An angel over Berlin who listens to people and one day wants to be human.", "Wings of Desire"],
      ["An angel shows a man who has lost hope what would have happened if he had never been born."],
      ["A pilot jumps from his plane and doesn't die: the angel sent to fetch him was late."],
    ],
    oyun: [["A witch fights the angels of heaven's army."]],
  },
  sel: {
    kitap: [
      ["A London flooded after the ice caps melt."],
      ["A mill by a river, and a flood that finally swallows a brother and sister."],
      ["A family history set in the English fens, which often flood."],
    ],
    film: [
      ["A family torn apart in Thailand in the 2004 tsunami."],
      ["A six-year-old girl in a bayou village flooded after a storm."],
      ["In Norway a mountainside falls into a fjord and a giant wave is about to swallow the village.", "The Wave"],
    ],
    oyun: [["The world is under water. You try to survive on a small raft in the middle of the ocean."]],
  },
  "baska-gezegen": {
    kitap: [
      ["An astronaut left alone on Mars grows potatoes while he waits for help."],
      ["A planet's ocean creates people from the memories of those on the station."],
      ["A desert planet with almost no water."],
    ],
    film: [
      ["A ship bound for Jupiter, and a journey that ends like a dream."],
      ["A man who has worked alone for three years at a mining base on the Moon."],
      ["Astronauts go through a wormhole to find a new home for humanity."],
    ],
    oyun: [["In a universe with an almost endless number of planets, you land on whichever you like."]],
  },
  "karsi-cins": {
    kitap: [
      ["A poet who lives for centuries wakes up one morning as a woman."],
      ["The story of someone raised as a girl who learns at puberty that their body is different."],
      ["A planet where people become a woman or a man once a month."],
    ],
    film: [
      ["An actor who can't find work gets a part in a soap opera dressed as a woman."],
      ["Two musicians on the run from the mob dress as women and join an all-women band."],
      ["A ten-year-old girl introduces herself as a boy to the kids in her new neighbourhood."],
    ],
    oyun: [["A trans young man and his twin sister go back to the town where they grew up."]],
  },
  tanri: {
    kitap: [
      ["A priest who goes to Japan meets only God's silence the more he prays.", "Silence"],
      ["A long letter from an old pastor to his young son."],
      ["The meeting of Rumi and Shams, seen through the eyes of a woman today.", "The Forty Rules of Love"],
    ],
    film: [
      ["God gives his job for a week to a man who keeps complaining to him."],
      ["A young man who thinks he is Jesus, and a miracle at the end."],
      ["A family's story told side by side with the birth of the universe, like a prayer."],
    ],
    oyun: [["You walk across a desert towards a distant mountain. No words, just the journey."]],
  },
  deprem: {
    kitap: [
      ["An earthquake saves two lovers who are about to be executed.", "The Earthquake in Chile"],
      ["Stories of people whose lives were shaken after the 1995 Kobe earthquake.", "After the Quake"],
      ["An Englishwoman in Tokyo, a city that shakes often, is accused of murder."],
    ],
    film: [
      ["In the 1976 Tangshan earthquake, a mother can save only one of her twins from the rubble.", "Aftershock"],
      ["The residents of the only apartment block still standing in Seoul after a huge earthquake."],
      ["A rescue pilot searches for his daughter in the middle of an earthquake that flattens California."],
    ],
    oyun: [["You try to survive in a city destroyed by a huge earthquake."]],
  },
  uzayli: {
    kitap: [
      ["Martians land in England."],
      ["Aliens appear over the Earth and bring peace to humanity, but at a price."],
      ["A Chinese scientist answers a message from space.", "The Three-Body Problem"],
    ],
    film: [
      ["A single creature loose on a spaceship and a crew with nowhere to run."],
      ["A linguist tries to understand the language of the aliens who land on Earth."],
      ["A little alien left behind on Earth and the boy who hides him."],
    ],
    oyun: [["You run a defence organisation against the aliens invading Earth."]],
  },
  "hayvan-olmak": {
    kitap: [
      ["Gregor Samsa wakes up one morning to find he has turned into a giant insect.", "The Metamorphosis"],
      ["A man's wife suddenly turns into a fox during a walk."],
      ["A stray dog is turned into a man by surgery.", "Heart of a Dog"],
    ],
    film: [
      ["A hotel where people who can't find a partner in 45 days are turned into an animal of their choice."],
      ["A girl who turns into a wolf when she sleeps, and the daughter of a wolf hunter."],
      ["Of two cursed lovers, one is a hawk by day and the other a wolf by night."],
    ],
    oyun: [["You play a lost cat in a city of robots."]],
  },
  ufo: {
    kitap: [
      ["Strange zones left behind after a short visit from aliens.", "Roadside Picnic"],
      ["A disputed memoir in which the author says he was abducted by aliens."],
      ["An alien who comes to Earth to save his own planet."],
    ],
    film: [
      ["After seeing a UFO, a man can't get the image of a mountain out of his head."],
      ["Giant spaceships appear over the world's big cities."],
      ["A flying saucer lands in Washington and a warning comes out of it."],
    ],
    oyun: [["You play an alien who lands in 1950s America in a flying saucer."]],
  },
  kurtaj: {
    kitap: [
      ["Ernaux's short book about what she went through in 1963 in France, where abortion was illegal.", "Happening"],
      ["A young man who grows up in an orphanage and the doctor who secretly performs abortions there."],
      ["A short story. A couple at a train station talk about an operation that is never named."],
    ],
    film: [
      ["One day in a hotel room in 1987 Romania, for an illegal abortion.", "4 Months, 3 Weeks and 2 Days"],
      ["From Annie Ernaux's book. A university student trying to get an abortion in 1963.", "Happening"],
      ["Two teenage girls take the bus from Pennsylvania to New York."],
    ],
    oyun: [["It doesn't show abortion directly. A young woman trying to deal with grief after a great loss."]],
  },
  "nesne-olmak": {
    kitap: [
      ["A woman who stops eating meat comes to want to turn into a tree.", "The Vegetarian"],
      ["A puppet carved from a piece of wood who wants to be a real boy.", "The Adventures of Pinocchio"],
      ["A velveteen toy rabbit who wants to become real through a child's love."],
    ],
    film: [
      ["A world where toys come alive when nobody is in the room."],
      ["A car tyre that comes alive in the desert."],
      ["In one scene a mother and daughter talk as two rocks in a universe where life never began."],
    ],
    oyun: [["You're a slice of bread, and you have to reach the toaster on the other side of the kitchen."]],
  },
  "kotu-guc": {
    kitap: [
      ["A scholar who sells his soul to the devil Mephistopheles for knowledge."],
      ["The devil and his retinue arrive in 1930s Moscow.", "The Master and Margarita"],
      ["A twelve-year-old girl thought to be possessed by a demon."],
    ],
    film: [
      ["Something dark that haunts a family after the grandmother dies."],
      ["A silent documentary that acts out medieval beliefs about the devil and witches."],
      ["A sceptic tries not to believe in a demon sent after him."],
    ],
    oyun: [["You fight the demons coming through a gate to hell opened on a base on Mars."]],
  },
};

// Sahip alanında Türkçe kelime geçenler.
const KIM_EN = {
  "Stephen King (Richard Bachman adıyla)": "Stephen King (as Richard Bachman)",
  "Grimm Kardeşler": "Brothers Grimm",
  "Anton Çehov": "Anton Chekhov",
  "Arkadi ve Boris Strugatski": "Arkady and Boris Strugatsky",
};

if (typeof DIL !== "undefined" && DIL === "en") {
  for (const [temaId, turler] of Object.entries(ONERILER)) {
    for (const [tur, liste] of Object.entries(turler)) {
      liste.forEach((eser, i) => {
        eser.anahtar = `${tur}|${eser.ad}|${eser.kim}`;
        const asil = eser.orijinal || eser.ad;
        const [not, enAd] = ONERILER_EN[temaId]?.[tur]?.[i] || [];
        eser.ad = enAd || asil;
        eser.orijinal = enAd && enAd !== asil ? asil : "";
        if (not) eser.not = not;
        eser.kim = KIM_EN[eser.kim] || eser.kim.replace(/ ve /g, " and ");
      });
    }
  }
}
