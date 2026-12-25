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
      ["A hunter who took aim at a dictator hides underground in the English countryside from the agents after him."],
      ["A hunter stranded on an island becomes the prey. A short story."],
    ],
    film: [
      ["Something walks slowly but never stops coming after you. The film closest to a nightmare."],
      ["A truck chases a driver down the highway, and we never learn why."],
      ["A boy and his uncle run through the bush with the whole country after them. The funny side of the theme."],
      ["Two children flee down a river from a false preacher who wants the money their father hid."],
      ["An advertising man mistaken for a spy runs from one end of the country to the other."],
    ],
    oyun: [
      ["A silent boy runs from men and dogs through forests and factories."],
      ["On a space station you hide in lockers and under desks from a creature that keeps hunting you."],
    ],
  },
  dusmek: {
    kitap: [
      ["The confession of a man who did nothing to help a woman who fell from a bridge. Falling as a moral collapse.", "The Fall"],
      ["Starts from the photograph of the man falling from the towers on 9/11."],
      ["Poetry. On resisting gravity."],
      ["The novel opens with a man falling from the rope of a balloon. The rest is what that moment sets off."],
      ["The new life of a girl who fell from a rooftop, the only one of her family to survive."],
    ],
    film: [
      ["A detective with a fear of heights. The whole film is about the fear of falling."],
      ["A true story. A climber falls into a crevasse in the Andes and survives."],
      ["A stuntman injured in a fall tells a dreamlike tale to a little girl in hospital."],
      ["The way to wake from a dream is to fall. The whole plan is timed around the falls."],
      ["The film opens with a woman slipping from a climber's grip and falling."],
    ],
    oyun: [
      ["The whole game is falling down a well."],
      ["You jump upwards. One bad jump can drop you all the way back down."],
    ],
  },
  okul: {
    kitap: [
      ["Cadets at a military boarding school bully each other.", "The Confusions of Young Törless"],
      ["A dreamlike diary set in a strange school that trains servants."],
      ["Happy boarding school memories that later turn into something very dark."],
      ["A boarding school class that dodges every lesson, and the teachers who cannot handle them."],
      ["A teacher in Edinburgh tries to shape a chosen group of girls in her own image."],
    ],
    film: [
      ["A year in a Paris secondary school class. The actors are real students.", "The Class"],
      ["Being a teacher at a village school in eastern Turkey.", "About Dry Grasses"],
      ["Documentary. A young teacher with pupils who don't speak Turkish.", "On the Way to School"],
      ["A literature teacher at a strict boys' school gets his students to stand on their desks."],
      ["Five students spend a Saturday in detention in the school library."],
    ],
    oyun: [
      ["A horror story of two students trapped in their school at night in 1960s Taiwan."],
      ["You build a university and run both the classes and the dorms."],
    ],
  },
  "gec-kalmak": {
    kitap: [
      ["A city where the clocks always run wrong, and an institute set up to fix them.", "The Time Regulation Institute"],
      ["Grey men steal people's time. Everyone is always in a hurry."],
      ["Each chapter is a dream in which time works differently."],
      ["A man circling the world in eighty days for a bet has to make every connection.", "Around the World in Eighty Days"],
      ["An ageing butler realises years later how late he has come to love."],
    ],
    film: [
      ["A woman with 20 minutes lives the same run three times over.", "Run Lola Run"],
      ["Catching the train or missing it: two different lives."],
      ["Two hours of a woman waiting for her test results, almost in real time.", "Cléo from 5 to 7"],
      ["A headmaster proud of his punctuality takes the wrong train and spends the day trying to catch up."],
      ["A man tries to get home for Thanksgiving dinner and every vehicle lets him down."],
    ],
    oyun: [
      ["Each life lasts 60 seconds. You try to get somewhere before time runs out."],
      ["The train never stops. You have to lay new track before it runs out."],
    ],
  },
  "yasayan-olu": {
    kitap: [
      ["A dying man, and the people around him who pretend not to see it.", "The Death of Ivan Ilyich"],
      ["About her mother's last weeks.", "A Very Easy Death"],
      ["The first year of a writer who suddenly lost her husband."],
      ["A boy whose mother is ill has the same nightmare every night and cannot say he is afraid of losing her."],
      ["Romeo takes the sleeping Juliet for dead. The tragedy comes from that mistake."],
    ],
    film: [
      ["The family hides a grandmother's terminal illness from her and stages a fake wedding to say goodbye."],
      ["An old couple visits their children, and a loss is noticed too late.", "Tokyo Story"],
      ["An old man watches his wife slowly slip away."],
      ["A filmmaker stages the death of her ageing father again and again, with him playing along. A documentary."],
      ["A clerk with only months left wants to do one useful thing before he dies."],
    ],
    oyun: [
      ["A true story of the time two parents spent with their little son who had cancer."],
      ["Two doctors enter the memories of a dying man to grant his last wish."],
    ],
  },
  "tekrar-denemek": {
    kitap: [
      ["Pushing the rock uphill forever.", "The Myth of Sisyphus"],
      ["A man tries every way to reach the castle but never gets there.", "The Castle"],
      ["Every time Ursula dies she starts her life again and lives it a little differently."],
      ["A man dies, wakes up at eighteen and lives his life over and over."],
      ["An old fisherman who has caught nothing for eighty-four days goes out to sea again."],
    ],
    film: [
      ["Two people stuck in the same wedding day."],
      ["A woman lives the same terrible day on a ship again and again."],
      ["A man keeps trying to fix the same hour and makes everything worse.", "Timecrimes"],
      ["A weatherman wakes up to the same day every morning."],
      ["Every time a soldier dies, he goes back to the start of the same day of battle."],
    ],
    oyun: [
      ["The sun explodes every 22 minutes, and each time you wake up on the same morning and try again."],
      ["You die hundreds of times in one level, and when you finish it all your attempts replay at once."],
    ],
  },
  ucmak: {
    kitap: [
      ["Pilots flying the first night mail routes.", "Night Flight"],
      ["The legend of an ancestor who is said to have flown back to Africa."],
      ["A short story. An old man with wings falls into a village courtyard.", "A Very Old Man with Enormous Wings"],
      ["A boy who never grows up teaches three children to fly and takes them to Neverland.", "Peter Pan"],
      ["A gull cares more about learning to fly better than about finding food."],
    ],
    film: [
      ["A young man who wants to be a bird and fly loses touch with reality after the war."],
      ["An engineer who designs planes in his dreams.", "The Wind Rises"],
      ["A girl leads geese on their migration in a small plane."],
      ["Hezarfen Ahmed Celebi's flight from the Galata Tower in Ottoman Istanbul.", "Istanbul Beneath My Wings"],
      ["A Viking boy learns to fly together with the dragon he shot down."],
    ],
    oyun: [
      ["You turn into a bird and fly between islands floating in the sky."],
      ["You steer the wind and send petals flying over the fields."],
    ],
  },
  "varlik-hissetmek": {
    kitap: [
      ["A governess sees ghosts in the house, but it's never clear whether they are real."],
      ["The presence of a woman in black in a lonely house."],
      ["A house that is bigger inside than outside. Even the page layout is strange."],
      ["Four people stay in a house said to be haunted. It is never clear if the strangeness is the house or Eleanor."],
      ["Muhsine goes to work in a remote mansion and is led to believe that spirits and a ghoul roam it at night."],
    ],
    film: [
      ["A mother is sure someone else is in the house with them."],
      ["An almost silent film from the ghost's point of view."],
      ["Documentary. People with sleep paralysis describe the \"shadow man\" in the room."],
      ["A couple set up a camera in the bedroom to see what happens in the house at night."],
      ["A mother and son start to believe that a figure from a children's book is in their house."],
    ],
    oyun: [
      ["Alone in an empty house with something you can't see but feel is there."],
      ["You enter houses with a team and try to work out what kind of ghost is there."],
    ],
  },
  sinav: {
    kitap: [
      ["A gifted student crushed under the pressure of exams.", "Beneath the Wheel"],
      ["A man put on trial without knowing the charge. Like an exam you couldn't prepare for.", "The Trial"],
      ["A successful student falls apart over one summer."],
      ["A boy at a battle school in space is put through tests whose rules keep changing."],
      ["A first-year law student at Harvard faces the finals and a professor who terrifies the class."],
    ],
    film: [
      ["Eight candidates in a room, a blank sheet in front of them and 80 minutes."],
      ["Cheating on an exam, filmed like a heist."],
      ["Students try to steal the questions before the university entrance exam.", "The Exam"],
      ["Three friends crushed by the pressure for grades at an engineering college."],
      ["High school maths students pass a hard exam and are then accused of cheating."],
    ],
    oyun: [
      ["Mae drops out of college, goes back to her hometown and faces the shame of failing."],
      ["You check papers at a border post against the clock. Too many mistakes come out of your pay."],
    ],
  },
  saldiri: {
    kitap: [
      ["After a crash, a writer is held captive in the house of the fan who rescued him."],
      ["A young woman is kidnapped."],
      ["A mother and her child are trapped in a car by a rabid dog."],
      ["The leader of a gang that attacks people at night ends up defenceless himself."],
      ["Four friends on a canoe trip are attacked in the woods."],
    ],
    film: [
      ["A blind woman alone against the men who break into her home."],
      ["A band is locked in a room at the venue they played and besieged."],
      ["Two polite young men take a family hostage in their holiday home. A hard film to watch."],
      ["Birds attack a seaside town, and the reason is never explained."],
      ["A police station about to close is under siege by a gang all night."],
    ],
    oyun: [
      ["By day you board up your house; by night you try to hold out until morning against what comes from the forest."],
      ["Four people fight through waves of zombies to reach a rescue vehicle."],
    ],
  },
  "donup-kalmak": {
    kitap: [
      ["A man who can only blink his left eye dictated this book by blinking.", "The Diving Bell and the Butterfly"],
      ["A soldier who lost his arms, legs and voice in the war thinks, unable to move."],
      ["A short story. The fear of being buried alive, unable to move or be heard."],
      ["The last humans, tortured by a computer for more than a century. Even the title is about not being able to scream."],
      ["A high school student who cannot tell anyone about the assault she went through almost stops speaking."],
    ],
    film: [
      ["The whole film is a man shut in a coffin."],
      ["The true story of a paralysed man. In his imagination he flies out of the window to the sea.", "The Sea Inside"],
      ["A man stuck between dream and reality."],
      ["A photographer with his leg in a cast watches the danger across the courtyard, unable to get up."],
      ["Creatures hunt by sound, so a family cannot make a noise even at their most terrified."],
    ],
    oyun: [
      ["You can't fight, only hide. Even looking at the creature makes you lose your mind."],
      ["You cannot leave your chair in the security office. As the animatronics come closer, all you have is cameras and doors."],
    ],
  },
  "olu-canli": {
    kitap: [
      ["A man goes looking for his father and slowly realises everyone in the town is long dead."],
      ["Lincoln visits his dead son's grave. The dead in the cemetery talk."],
      ["A girl who died comes back home years later as a young woman."],
      ["A dead king appears to his son and tells him how he was murdered."],
      ["A burial ground where the dead come back. They do not come back the same."],
    ],
    film: [
      ["A grieving woman's dead lover appears at home one day."],
      ["At dinner, his dead wife sits down at the table."],
      ["The dead choose one memory to keep with them forever.", "After Life"],
      ["A boy sees dead people and tells a psychologist about it."],
      ["A mother who died years ago comes back into her daughters' lives."],
    ],
    oyun: [
      ["You take the spirits of the dead onto your boat for their last journey, and live and talk with them before they go."],
      ["A skeleton in the land of the dead sells travel packages to the newly arrived."],
    ],
  },
  "cocuk-olmak": {
    kitap: [
      ["A man back at his childhood home for a funeral remembers things he had forgotten."],
      ["A twelve-year-old boy's summer."],
      ["The children of a family moving from the village to the city. Reality and fairy tale mixed.", "Dear Shameless Death"],
      ["Five-year-old Zeze tells his troubles to a little orange tree in the garden.", "My Sweet Orange Tree"],
      ["When the clock strikes thirteen, a garden appears where Tom meets a child from the past."],
    ],
    film: [
      ["An eight-year-old girl meets her mother, the same age as her, in the woods."],
      ["Through the eyes of a little boy whose father goes missing.", "Honey"],
      ["After watching Frankenstein, a little girl goes looking for the monster.", "The Spirit of the Beehive"],
      ["A writer remembers a journey he made with his friends when he was twelve."],
      ["A twelve-year-old wishes to be big and wakes up the next morning in an adult body."],
    ],
    oyun: [
      ["You're two years old. A toddler searching the house for its mother at night."],
      ["Children go trick-or-treating on Halloween, and in a fight their costumes become real."],
    ],
  },
  oldurulmek: {
    kitap: [
      ["The whole town knows he is going to be killed, except him.", "Chronicle of a Death Foretold"],
      ["A true story. A family murdered in Kansas."],
      ["The narrator is dead but doesn't know it. An absurd, dreamlike book."],
      ["Ten people invited to an island are killed one by one, in the order of a nursery rhyme."],
      ["A condemned man waits in his cell and cannot find out when he will be executed.", "Invitation to a Beheading"],
    ],
    film: [
      ["Getting killed every day and waking up on the same morning."],
      ["A man obsessed with finding out what happened to his girlfriend who vanished.", "The Vanishing"],
      ["A woman who survived an accident starts to doubt she is still alive."],
      ["A woman who stole money from her boss stops at the wrong motel for the night."],
      ["A masked killer phones his victims first and quizzes them about horror films."],
    ],
    oyun: [
      ["A man comes home and kills you, and you live the same 12 minutes over and over."],
      ["One of the crew on a spaceship is a killer. If you do not work out who, you are next."],
    ],
  },
  yuzmek: {
    kitap: [
      ["A short story. A man decides to swim home through the neighbourhood's pools. A dreamlike journey."],
      ["The inner voices of six people, changing with the waves of the sea."],
      ["A book of short stories."],
      ["A group of people swim in the same pool every day. Then a crack appears at the bottom."],
      ["The author travels across Britain by swimming in its rivers, lakes and seas."],
    ],
    film: [
      ["A free diver who wants to stay under the water.", "The Big Blue"],
      ["A teenager working at a London bathhouse and swimming pool."],
      ["A writer mixes up imagination and reality by the pool of a holiday house."],
      ["Past the age of sixty, Diana Nyad tries to swim from Cuba to Florida."],
      ["Two swimmer sisters fleeing Syria tow a sinking boat to shore. A true story."],
    ],
    oyun: [
      ["You swim with shoals of fish in the depths of a silent ocean."],
      ["As a scientist in the near future, you dive in the ocean and follow whales."],
    ],
  },
  cinsel: {
    kitap: [
      ["Kemal's desire for Füsun, which he can't let go of for years.", "The Museum of Innocence"],
      ["A novel banned in Britain until 1960 for its sex scenes."],
      ["An American in Paris and his desire for another man, which he can't accept."],
      ["A forbidden affair between a married woman and her husband's nephew in a mansion on the Bosphorus."],
      ["The love two women have to hide in 1950s New York."],
    ],
    film: [
      ["A film about a desire that passes without a single touch.", "In the Mood for Love"],
      ["A relationship that starts with glances between a painter and the woman she is painting.", "Portrait of a Lady on Fire"],
      ["A relationship that starts one summer on a mountain and stays secret for twenty years."],
      ["A maid sent to swindle an heiress falls in love with her.", "The Handmaiden"],
      ["Two men who meet at a club grow close over a single weekend."],
    ],
    oyun: [
      ["The small moments of a relationship from first meeting to breakup, with almost no words."],
      ["A man who cheats on his girlfriend climbs a tower in his nightmares every night."],
    ],
  },
  "dusmenin-esigi": {
    kitap: [
      ["Holden dreams of being the one who catches children playing at the edge of a cliff before they fall."],
      ["A bridge in Peru collapses and five people fall into the gorge. The book asks why them."],
      ["A former policeman with a fear of heights. Hitchcock's Vertigo is based on this novel.", "The Living and the Dead"],
      ["A boy climbs a tree and decides never to come down again.", "The Baron in the Trees"],
      ["The first climb of an 8,000-metre peak, told by the leader of a team that barely survived the way down."],
    ],
    film: [
      ["Documentary. In 1974 Philippe Petit walks a wire strung between the Twin Towers."],
      ["Documentary. Alex Honnold climbs a 900-metre rock wall without a rope."],
      ["Harold Lloyd hangs from the hand of a clock on the side of a building. A silent film."],
      ["Two women are stranded at the top of a 600-metre tower after the ladder breaks."],
      ["The heist film ends with a coach balanced on the edge of a cliff."],
    ],
    oyun: [
      ["You climb a mountain with a hammer. One mistake can send you back to the bottom."],
      ["In a world where the water is gone, you climb a tower into the clouds with a rope."],
    ],
  },
  bocekler: {
    kitap: [
      ["A spider writes a pig's name in her web so he won't be slaughtered."],
      ["A being in London that can turn into a beetle. In the year it came out it outsold Dracula."],
      ["A woman faces a cockroach she finds in the maid's wardrobe.", "The Passion According to G.H."],
      ["Half of the story is told by people, the other half from inside an ant colony.", "Empire of the Ants"],
      ["A boy travels inside a giant peach with insects as big as he is."],
    ],
    film: [
      ["A scientist slowly merges with a fly that got into his experiment."],
      ["A small town fills up with poisonous spiders from Venezuela."],
      ["Giant ants appear after nuclear tests."],
      ["An ant brings circus bugs back to fight the grasshoppers, thinking they are warriors."],
      ["A day in the life of the insects in a meadow, in close-up. There is almost no speech."],
    ],
    oyun: [
      ["Set in a buried kingdom of insects under the ground."],
      ["Shrunk to the size of an ant, you try to survive the spiders in a back garden."],
    ],
  },
  ciplak: {
    kitap: [
      ["An emperor walks naked in front of everyone without noticing.", "The Emperor's New Clothes"],
      ["A zoologist studies humans as a species of hairless ape."],
      ["It has a famous scene where three men are caught swimming naked in a pond."],
      ["One of its essays is about the difference between being naked and being looked at as a nude."],
      ["In the title essay, Sedaris goes to a nudist camp."],
    ],
    film: [
      ["Six unemployed men decide to strip on stage to make money."],
      ["A painter and the woman who poses naked for him for days."],
      ["A film banned in many countries because of the scene where Hedy Lamarr goes into a lake.", "Ecstasy"],
      ["Middle-aged women pose nude for a calendar to raise money for a hospital."],
      ["A businesswoman opens the door to her own party naked."],
    ],
    oyun: [
      ["Everyone starts the game naked with a rock in their hand."],
      ["You start in the desert almost naked. One of your first jobs is to make some clothes."],
    ],
  },
  "uygunsuz-giyinmek": {
    kitap: [
      ["A clerk mocked for his old coat gives everything he has for a new one.", "The Overcoat"],
      ["A young woman joins a fashion magazine and is looked down on from day one because of her clothes."],
      ["A girl in rags goes to the ball for one night.", "Cinderella"],
      ["The strongest girl in the world goes around in one brown stocking and one black one.", "Pippi Longstocking"],
      ["A man puts on an old suit of armour, believes he is a knight and sets off with his neighbour.", "Don Quixote"],
    ],
    film: [
      ["She goes to a party in a bunny costume, thinking it's fancy dress."],
      ["She goes to the school's first Halloween party dressed differently from everyone else."],
      ["A musical set in a pyjama factory."],
      ["Vivian is turned away from an expensive shop because of what she is wearing."],
      ["At the start of the film the Dude goes to the supermarket in his bathrobe."],
    ],
    oyun: [
      ["A little boy in his pyjamas goes to the land of darkness."],
      ["You get in everywhere in disguise. Wear the wrong outfit in the wrong place and you are spotted."],
    ],
  },
  "yeni-oda": {
    kitap: [
      ["Behind a wardrobe in an empty room there is another country."],
      ["Behind a bricked-up door in their new house there is a copy of the house."],
      ["A man living in a house of endless halls and statues."],
      ["A girl finds the key to a garden that has been locked for ten years at her uncle's manor."],
      ["A new bride opens the one room in the house she was told never to enter.", "Bluebeard"],
    ],
    film: [
      ["A small door on the 7½th floor of an office building opens into an actor's head."],
      ["A girl finds doors to another world in the labyrinth in the garden of her new home.", "Pan's Labyrinth"],
      ["In the basement of a rented house there are corridors and rooms nobody knows about."],
      ["Every closet door in the factory opens into a different child's bedroom."],
      ["A carer's key opens every door in the house except one room in the attic."],
    ],
    oyun: [
      ["In the family's old house you get into sealed rooms through secret passages."],
      ["You search for the 46th room in a mansion whose rooms change every day."],
    ],
  },
  "arac-kontrol": {
    kitap: [
      ["A man who becomes obsessed with crashes after a car accident."],
      ["Four men drive trucks loaded with nitroglycerine over bad roads.", "The Wages of Fear"],
      ["A car accident on a night road decides the end of the novel."],
      ["The novel turns on a sled steered into a tree on purpose."],
      ["Mr Toad becomes obsessed with motor cars and crashes them one after another."],
    ],
    film: [
      ["A bus that will explode if it drops below 50 miles an hour."],
      ["A truck loaded with dynamite tries to cross a falling-apart bridge."],
      ["A car that drives itself and that nobody can stop."],
      ["A driverless train carrying chemicals is speeding along, and two railwaymen try to stop it."],
      ["The clutch of the van is broken, so the family has to push it and jump in while it moves."],
    ],
    oyun: [
      ["A driving simulator where every part of a car crumples and breaks off realistically."],
      ["A racing game where crashing is allowed. The cars fall apart piece by piece."],
    ],
  },
  yemek: {
    kitap: [
      ["Tita's feelings go into the food she cooks, and everyone who eats it feels the same.", "Like Water for Chocolate"],
      ["A factory with a river of chocolate running through it."],
      ["A madeleine dipped in tea brings back a whole childhood.", "Swann's Way"],
      ["A woman opens a chocolate shop in a small French town during Lent."],
      ["A young woman who has lost her grandmother sleeps best next to the fridge.", "Kitchen"],
    ],
    film: [
      ["A cook spends her whole lottery win on a single dinner for a village.", "Babette's Feast"],
      ["A rat who wants to be a chef in Paris."],
      ["A woman's search for the perfect ramen recipe."],
      ["Two brothers put everything they have into one dinner to save their failing restaurant."],
      ["A lunch delivered to the wrong man starts an exchange of letters between two strangers in Mumbai.", "The Lunchbox"],
    ],
    oyun: [
      ["A mother who moved to Canada tries to cook her lost recipes again."],
      ["You dive for fish by day and serve them at a sushi restaurant at night."],
    ],
  },
  yangin: {
    kitap: [
      ["A future where firemen burn books instead of putting out fires."],
      ["A novel that opens with a dream of going home and ends in a great fire."],
      ["The bed curtains catch fire at night; someone is hiding in the house."],
      ["A young acolyte burns down the temple whose beauty obsesses him. Based on a real event.", "The Temple of the Golden Pavilion"],
      ["The novel starts with a house on fire, then tells how it came to that."],
    ],
    film: [
      ["The world's tallest building catches fire on its opening night."],
      ["Two firefighter brothers hunt an arsonist in Chicago."],
      ["A man suspects a mysterious acquaintance who says he burns greenhouses now and then.", "Burning"],
      ["The true story of a crew that fought wildfires in Arizona."],
      ["Four young people in a holiday house. The forest fire comes a little closer every day.", "Afire"],
    ],
    oyun: [
      ["A summer in a fire lookout tower in the forest."],
      ["You are amateur firefighters pulling people out of burning buildings."],
    ],
  },
  "uyku-felci": {
    kitap: [
      ["Every night a man feels something sit on his chest and choke him.", "The Horla"],
      ["After waking from a nightmare one night, a woman doesn't sleep for seventeen days.", "Sleep"],
      ["Lucy lies exhausted in bed at night and nobody understands what is happening to her."],
      ["A man never gets over his childhood fear of the Sandman, who steals the eyes of children who will not sleep.", "The Sandman"],
      ["A study of people who wake up unable to move, with a weight on their chest."],
    ],
    film: [
      ["A man whose body is paralysed by hypnosis sees everything but can't move."],
      ["A being that visits people with sleep paralysis at night."],
      ["A woman tries to escape a creature that appears during sleep paralysis."],
      ["A killer murders teenagers in their dreams. The only way to stay safe is not to sleep."],
      ["A teenage girl in a sleep study learns that the same dark figure is in everyone's nightmares."],
    ],
    oyun: [
      ["A little girl tries to escape a giant ship that feels like a nightmare."],
      ["You wake from a nightmare, and the place you wake up in is another one."],
    ],
  },
  "para-bulmak": {
    kitap: [
      ["A man who escapes from prison finds a hidden treasure on an island.", "The Count of Monte Cristo"],
      ["A boy sets out to look for treasure with a map that falls into his hands."],
      ["A shepherd goes to Egypt to find the treasure he saw in a dream.", "The Alchemist"],
      ["A man deciphers a parchment and finds out where a pirate's treasure is buried."],
      ["A poor diver finds an enormous pearl, and it brings his family nothing but trouble."],
    ],
    film: [
      ["Three men find four million dollars in a plane that crashed in the snow."],
      ["Three men find gold in the mountains of Mexico and turn on each other."],
      ["A little boy finds a bag of money that fell from the sky."],
      ["A group of strangers hears about 350,000 buried dollars and races to be the first to find them."],
      ["Some children find a treasure map in the attic and go looking for a pirate ship."],
    ],
    oyun: [
      ["A mining robot digs underground for gold and precious stones."],
      ["You go down into caves for gold and jewels. Almost everything can kill you."],
    ],
  },
  "buyulu-guc": {
    kitap: [
      ["A young wizard who wants to prove his power summons a shadow by mistake."],
      ["Two magicians bring magic back to England in the 1800s."],
      ["Two young people compete with magic in a circus that only opens at night."],
      ["A scientist makes himself invisible but does not know how to undo it."],
      ["A famous magician tells the story of his youth and of the university where he studied magic."],
    ],
    film: [
      ["Three high school students find out one night that they can move things with their minds."],
      ["A girl who loves reading discovers she can move things just by looking at them."],
      ["Two magicians try to outdo each other. One trick turns into a real power."],
      ["A girl cursed with old age takes shelter in a wizard's walking castle.", "Howl's Moving Castle"],
      ["A man walks out of a train crash without a scratch and begins to realise what he can do."],
    ],
    oyun: [
      ["You build your spells piece by piece. Every pixel can burn or melt."],
      ["You combine elements to cast spells. The wrong mix blows up your friends too."],
    ],
  },
  "ustun-zeka": {
    kitap: [
      ["The diary of a man who suddenly becomes a genius after an operation."],
      ["A man who survives in his cell on chess games he plays in his head.", "Chess Story"],
      ["An endless library containing every book that could ever be written.", "The Library of Babel"],
      ["The first Sherlock Holmes novel. He can tell where Watson has been the moment they meet."],
      ["The life of a man who becomes master of a game that joins all the sciences and arts.", "The Glass Bead Game"],
    ],
    film: [
      ["A pill lets him use his brain to the full."],
      ["A young janitor at a university solves the maths problem on the board."],
      ["A mathematician who believes he has found the number behind the stock market."],
      ["The life of the mathematician John Nash, his genius and his schizophrenia."],
      ["Alan Turing and his team try to break the German code everyone says cannot be broken."],
    ],
    oyun: [
      ["Nobody tells you the rules of the hundreds of puzzles on the island. You work them out yourself."],
      ["You get out of an AI's test rooms by opening pairs of linked doorways."],
    ],
  },
  "birini-oldurmek": {
    kitap: [
      ["A student kills an old pawnbroker and is then left alone with his conscience.", "Crime and Punishment"],
      ["On a beach, Meursault kills a man without being able to say why.", "The Stranger"],
      ["A short story. The narrator hears the heart of the man he killed beating under the floorboards."],
      ["A perfumer who wants to make the perfect scent murders young women for it.", "Perfume"],
      ["After murdering the king, Macbeth can no longer sleep and his wife cannot wash the blood from her hands."],
    ],
    film: [
      ["Tom Ripley kills his friend on a boat and takes his place.", "Purple Noon"],
      ["An insurance man agrees to kill the husband of the woman he has fallen for."],
      ["A surgeon is forced to kill someone in his own family."],
      ["A murder, a hidden body, and everyone suspecting the wrong person."],
      ["Two women kill a man and drop him in the school pool. When the pool is drained, there is no body.", "Diabolique"],
    ],
    oyun: [
      ["Someone who commits murders on phone calls from nobody knows who, and faces what they have done."],
      ["You clean up murder scenes and carry the bodies away without the police seeing you."],
    ],
  },
  "nefes-alamamak": {
    kitap: [
      ["The last years of a young neurosurgeon with lung cancer."],
      ["Miners trapped without air in a collapsed mine."],
      ["The 1996 disaster on Everest, when climbers ran out of oxygen."],
      ["In one part the Nautilus is trapped under the ice near the South Pole and the air runs out.", "Twenty Thousand Leagues Under the Seas"],
      ["A journalist looks into how we forgot to breathe properly and how to learn it again."],
    ],
    film: [
      ["An astronaut cut loose in space is running out of oxygen."],
      ["Women stuck in a narrow passage in a cave."],
      ["The crew of a submarine sunk to the sea floor waits for the air to run out."],
      ["Set on an oil rig on the sea floor. In one scene there is a single diving suit for two people."],
      ["Carbon dioxide builds up around three astronauts in a damaged spacecraft."],
    ],
    oyun: [
      ["You dive deeper in the ocean of an alien planet, watching your oxygen gauge."],
      ["You build a colony inside an asteroid. Oxygen is one of the first things to run out."],
    ],
  },
  "kilitli-kalmak": {
    kitap: [
      ["A man who goes to collect insects gets trapped in a house in a sand pit.", "The Woman in the Dunes"],
      ["Told by a five-year-old who has spent his whole life in one locked room."],
      ["A man who tries again and again to escape the prison in French Guiana."],
      ["Three dead people are shut in a room together for ever. A play.", "No Exit"],
      ["A single day in a Soviet labour camp, from waking up to going to sleep.", "One Day in the Life of Ivan Denisovich"],
    ],
    film: [
      ["People who don't know why they're there, in cube-shaped rooms full of traps."],
      ["A mother and daughter lock themselves in a room to hide from burglars."],
      ["After a dinner party, the guests can't leave the room, and nobody knows why.", "The Exterminating Angel"],
      ["A banker jailed for a murder he did not commit spends years planning his escape."],
      ["A man is kept locked in a room for fifteen years and does not know why.", "Oldboy"],
    ],
    oyun: [
      ["A puzzle game where you open boxes inside a locked box."],
      ["You get out of locked rooms by putting clues together, alone or with friends."],
    ],
  },
  "kendini-olu": {
    kitap: [
      ["The novel opens in the voice of a dead man at the bottom of a well: \"I am nothing but a corpse now.\"", "My Name Is Red"],
      ["The narrator tells his life after his death, starting from his own funeral.", "The Posthumous Memoirs of Brás Cubas"],
      ["A family carries their dead mother's coffin. The mother herself narrates one chapter."],
      ["The miser Scrooge is shown his own grave in the future."],
      ["An old man who worked at an amusement park dies and meets five people who shaped his life."],
    ],
    film: [
      ["An old professor sees his own body in a coffin in a dream.", "Wild Strawberries"],
      ["A murdered man stays by his girlfriend's side as a spirit."],
      ["A man who has died must defend his life in a court in the afterlife."],
      ["A couple come home after an accident and slowly realise that they are dead."],
      ["The story is told by the man we see dead in a swimming pool at the start."],
    ],
    oyun: [
      ["You start the game dead and try to work out why you died."],
      ["You are the ghost of a detective killed at the start, solving your own murder."],
    ],
  },
  "yakin-yuz": {
    kitap: [
      ["A scientist whose face was burned makes himself a mask from someone else's face.", "The Face of Another"],
      ["A boy everyone stares at because of his face starts school."],
      ["Neurology cases, including a man who can't recognise faces."],
      ["Christine pulls off a man's mask and sees his face up close.", "The Phantom of the Opera"],
      ["A poet's memoir of having her face changed by cancer in childhood."],
    ],
    film: [
      ["At one point the faces of two women merge into one."],
      ["A surgeon tries to give his disfigured daughter other people's faces.", "Eyes Without a Face"],
      ["Everyone around a psychiatrist starts looking at her with the same horrible smile."],
      ["The trial of Joan of Arc, shown almost entirely through faces in close-up.", "The Passion of Joan of Arc"],
      ["A cop and a terrorist have their faces swapped by surgery."],
    ],
    oyun: [
      ["In a painter's house, the faces in the portraits change when you're not looking."],
      ["You do not pick answers in a conversation. You pull the character's face into an expression by hand."],
    ],
  },
  yilanlar: {
    kitap: [
      ["Kaa, the giant python who is both Mowgli's friend and his fear."],
      ["A giant snake hidden under the school, and a boy who can talk to snakes."],
      ["A giant serpent in the English countryside that can take human form."],
      ["A healer who treats people with snakes loses the most precious one."],
      ["A high school student whose father is a preacher who handles venomous snakes in church."],
    ],
    film: [
      ["A giant snake hunts a documentary crew in the Amazon."],
      ["The title says it all."],
      ["A scientist slowly turns his assistant into a snake."],
      ["The one thing Indiana Jones fears is snakes, and he has to go down into a pit full of them."],
      ["Conan's enemy leads a snake cult. In a tower he fights a giant snake."],
    ],
    oyun: [
      ["A puzzle game where you guide snake-shaped birds off an island."],
      ["You are a snake and climb by coiling around poles. There is no jumping."],
    ],
  },
  "bagli-kalmak": {
    kitap: [
      ["When her husband dies, a woman is left handcuffed to a bed in a remote house."],
      ["A climber's own account of being trapped in a canyon with his arm under a rock."],
      ["The story of Kunta Kinte, taken from Africa in chains, and his descendants."],
      ["Gulliver wakes up tied to the ground with strings in a land of tiny people."],
      ["A free man is drugged, wakes up in chains and is sold as a slave. His own account."],
    ],
    film: [
      ["The film of Aron Ralston's five days stuck in a canyon."],
      ["A man keeps the actress he loves tied up until she loves him back.", "Tie Me Up! Tie Me Down!"],
      ["A father whose daughter is missing locks up and ties the man he suspects."],
      ["Two men wake up in a bathroom, chained to the pipes by their ankles."],
      ["Two convicts escape chained together. One is black, one is white, and they hate each other."],
    ],
    oyun: [
      ["The players are chained together and have to climb up out of hell as one."],
      ["Two penguins tied together by a rope climb a snowy mountain."],
    ],
  },
  deliler: {
    kitap: [
      ["A patient in a mental hospital who stands up to a harsh head nurse."],
      ["A doctor who starts talking to his patients ends up locked in the same ward.", "Ward No. 6"],
      ["A woman shut in a room to rest starts to see someone inside the wallpaper."],
      ["In his diary, a minor clerk slowly comes to believe that he is the King of Spain.", "Diary of a Madman"],
      ["A teenage girl with schizophrenia and the years she spends in hospital with her doctor."],
    ],
    film: [
      ["Two policemen search for a patient who vanished from an asylum on an island."],
      ["A young woman spends a year and a half in a psychiatric hospital in the 1960s."],
      ["A silent horror film with crooked sets, told by an asylum patient.", "The Cabinet of Dr. Caligari"],
      ["A writer looking after a closed hotel in winter loses his mind with his family around him."],
      ["A journalist fakes madness to get into a mental hospital and solve a murder."],
    ],
    oyun: [
      ["Through the eyes of a warrior with psychosis. You hear the voices in her head through headphones."],
      ["In a real former asylum in Italy, you look for the past of a girl who was a patient there."],
    ],
  },
  tuvalet: {
    kitap: [
      ["Has a scene in what is called \"the worst toilet in Scotland\"."],
      ["A children's book. A mole tries to find out who pooped on his head.", "The Story of the Little Mole Who Knew It Was None of His Business"],
      ["A study of the history of toilets and sewers around the world."],
      ["A picture book showing that every animal poops.", "Everyone Poops"],
      ["The school toilets come to life and eat the teachers. A children's book."],
    ],
    film: [
      ["Has a dinner party scene where the guests sit on toilets instead of chairs.", "The Phantom of Liberty"],
      ["Known for an embarrassing scene with a broken toilet."],
      ["A scene where everyone at a dress fitting rushes for the toilet at once."],
      ["The quiet days of a man who cleans public toilets in Tokyo."],
      ["At NASA, Katherine has to run to another building every day to reach the toilet for Black women."],
    ],
    oyun: [
      ["You run a city's pay toilets. Golden bowls, silk toilet paper and rivals."],
      ["Toilets all over town can be played as mini-games."],
    ],
  },
  dis: {
    kitap: [
      ["The story of two families in London. One of the characters loses his teeth in a fight."],
      ["A former Nazi dentist tortures the man he is questioning through his teeth."],
      ["A grumpy tooth fairy a child meets after putting a baby tooth under the pillow."],
      ["An unlicensed dentist in San Francisco who dreams of hanging a huge gold tooth outside his office."],
      ["A mouse dentist has to treat a fox with a toothache. A picture book."],
    ],
    film: [
      ["Has a sadistic dentist who loves to hurt his patients."],
      ["A dentist who loses his mind is a danger to anyone in his chair."],
      ["On a desert island, he pulls out his own rotting tooth with an ice skate."],
      ["A father who keeps his children shut in tells them they can leave when a dogtooth falls out.", "Dogtooth"],
      ["A hockey player who knocks out opponents' teeth is made to work as a tooth fairy."],
    ],
    oyun: [
      ["A clumsy surgery game where you move each finger with a different key. One of the operations is a teeth transplant."],
      ["A platform game for all ages where you play Ginger, a tooth fairy on a quest."],
    ],
  },
  kasirga: {
    kitap: [
      ["A tornado carries Dorothy and her house away to another land."],
      ["The captain of a steamship steers straight into the middle of a typhoon."],
      ["A house on a moor where the wind never stops. It begins with a hand knocking at the window."],
      ["The hurricane that destroyed Galveston in 1900 and the weatherman who underestimated it. A true story."],
      ["The twelve days around Hurricane Katrina, seen from inside a poor family."],
    ],
    film: [
      ["A group of storm chasers who go after tornadoes."],
      ["A man digs a shelter in his garden for the great storm he sees in his dreams."],
      ["A fishing boat caught at sea on the night three storms meet."],
      ["People trapped in a hotel with gangsters as a hurricane closes in."],
      ["Looking for her father during a hurricane, a young woman is trapped with alligators in a flooding house."],
    ],
    oyun: [
      ["You try to survive blizzards and wind in the lonely forests of Canada."],
      ["You run the last city in a frozen world. Everything you do prepares it for the great storm."],
    ],
  },
  sinema: {
    kitap: [
      ["One of two prisoners in a cell tells the other his favourite films scene by scene.", "Kiss of the Spider Woman"],
      ["A man who lives more at the cinema than in life."],
      ["A boy hiding in a Paris train station finds a forgotten filmmaker."],
      ["Teenagers growing up in a small Texas town whose only cinema is closing."],
      ["A professor who has lost his family takes refuge in the films of a silent comedian who vanished."],
    ],
    film: [
      ["A boy who grows up in the projection booth of a village cinema.", "Cinema Paradiso"],
      ["The projectionist falls asleep and in his dream walks into the film on the screen."],
      ["A film set in Hollywood where you can never tell where the dream ends."],
      ["A magic ticket puts a boy inside the action film he is watching."],
      ["The last screening at a cinema about to close. Almost the whole film takes place inside it.", "Goodbye, Dragon Inn"],
    ],
    oyun: [
      ["You work out what happened to an actress by watching footage from three films that were never released."],
      ["It plays like a teen horror film. Who survives depends on what you choose."],
    ],
  },
  "yari-hayvan": {
    kitap: [
      ["A scientist on an island turns animals into half-human creatures."],
      ["A man who sees himself as half human, half wolf of the steppes.", "Steppenwolf"],
      ["A mermaid gives up her voice to trade her tail for legs.", "The Little Mermaid"],
      ["Percy finds out that his best friend is half goat, then a Minotaur attacks him."],
      ["Old fairy tales retold, with werewolves and a girl who turns into a tiger."],
    ],
    film: [
      ["An American student bitten by a wolf in England."],
      ["A mute cleaner falls in love with a water creature held in a secret lab."],
      ["A fairy tale set in the castle of a prince who is half beast.", "Beauty and the Beast"],
      ["Bitten by a wolf, a man begins to change into one."],
      ["A man from New York falls in love with a mermaid."],
    ],
    oyun: [
      ["In a world where fairy tale characters hide in New York, you play the Wolf in human form."],
      ["You are looking for a date for the prom. The options include a werewolf, a mermaid and a gorgon."],
    ],
  },
  "vahsi-hayvan": {
    kitap: [
      ["A captain hunts the white whale that took his leg."],
      ["A dog stolen from his home and put to work pulling a sled goes back to the wolves."],
      ["A boy stuck in a lifeboat on the ocean with a tiger."],
      ["A wolfdog born in the wild slowly gets used to people."],
      ["In the Russian Far East, a tiger hunts down the poacher who wounded it. A true story."],
    ],
    film: [
      ["A great white shark hunting a beach town."],
      ["A pack of wolves hunts the survivors of a plane crash in Alaska."],
      ["Documentary. A man who spent years among grizzly bears in Alaska."],
      ["Mauled by a bear and left for dead, a trapper goes after the men who abandoned him."],
      ["Two lions kill railway workers in Kenya in 1898. Based on real events."],
    ],
    oyun: [
      ["A mother badger leads her cubs through the forest, keeping them safe from predators."],
      ["In the Stone Age you tame wolves, bears and sabretooths."],
    ],
  },
  ayna: {
    kitap: [
      ["A man never ages; his portrait ages in his place."],
      ["Alice steps through the mirror into a land where everything is backwards."],
      ["One day a clerk meets someone who is his exact double.", "The Double"],
      ["A mirror that makes everything look ugly breaks, and a splinter gets into a boy's eye.", "The Snow Queen"],
      ["Jekyll first sees the man he turns into in a mirror."],
    ],
    film: [
      ["The memories and dreams of a dying man, in a film full of mirrors.", "Mirror"],
      ["Two siblings try to uncover the secret of an old mirror that destroyed their family."],
      ["A ballerina starts to see her reflection move on its own."],
      ["A poet walks through mirrors into the world of the dead.", "Orpheus"],
      ["Look in the mirror, say his name five times, and he comes."],
    ],
    oyun: [
      ["A dark version of the Wonderland on the other side of the mirror."],
      ["All your enemies are copies of you, and they learn whatever you do."],
    ],
  },
  "ucak-dusmesi": {
    kitap: [
      ["Boys whose plane crashes on a desert island set up their own order."],
      ["A pilot who crashes in the Sahara meets a boy from another planet.", "The Little Prince"],
      ["A rugby team survives 72 days after their plane crashes in the Andes in 1972."],
      ["The pilot has a heart attack, the small plane goes down in the forest, and Brian, thirteen, is left with a hatchet."],
      ["The only survivor of a plane crash is a twelve-year-old boy."],
    ],
    film: [
      ["A pilot flips his out-of-control plane upside down and lands it in a field."],
      ["In 2009 a passenger plane whose engines fail lands on the Hudson River."],
      ["A man who survives a plane crash is no longer afraid of anything."],
      ["The survivors of a plane that crashed in the Andes in 1972 wait to be rescued.", "Society of the Snow"],
      ["When the pilots are poisoned, a former pilot who is afraid of flying has to land the plane. A comedy."],
    ],
    oyun: [
      ["The game starts the moment your plane crashes into a forest."],
      ["Your plane crashes in the Pacific and you try to survive on the islands you reach by raft."],
    ],
  },
  melek: {
    kitap: [
      ["An angel and a demon try to stop the end of the world."],
      ["Poems that begin: \"Who, if I cried out, would hear me among the angels?\"", "Duino Elegies"],
      ["A play. In 1980s New York an angel comes down through the ceiling of a man with AIDS."],
      ["The rebel angels are thrown out of heaven and Satan takes his revenge."],
      ["A boy finds a strange man with wings in the garage of his new house."],
    ],
    film: [
      ["An angel over Berlin who listens to people and one day wants to be human.", "Wings of Desire"],
      ["An angel shows a man who has lost hope what would have happened if he had never been born."],
      ["A pilot jumps from his plane and doesn't die: the angel sent to fetch him was late."],
      ["Two angels thrown out of heaven find a way back in, but it would end the world."],
      ["A bishop prays for help and an angel turns up at the door."],
    ],
    oyun: [
      ["A witch fights the angels of heaven's army."],
      ["Enoch is sent by God to bring back the angels who went down to earth."],
    ],
  },
  sel: {
    kitap: [
      ["A London flooded after the ice caps melt."],
      ["A mill by a river, and a flood that finally swallows a brother and sister."],
      ["A family history set in the English fens, which often flood."],
      ["The memoir of a woman who lost her family in the 2004 tsunami."],
      ["A family runs from drought, and the book ends in a flood."],
    ],
    film: [
      ["A family torn apart in Thailand in the 2004 tsunami."],
      ["A six-year-old girl in a bayou village flooded after a storm."],
      ["In Norway a mountainside falls into a fjord and a giant wave is about to swallow the village.", "The Wave"],
      ["As the water rises, a cat takes refuge on a boat with other animals. There is no dialogue.", "Flow"],
      ["A giant wave turns a liner upside down, and the passengers climb up towards its bottom."],
    ],
    oyun: [
      ["The world is under water. You try to survive on a small raft in the middle of the ocean."],
      ["In a flooded world, a boy travels in a huge ship he has found."],
    ],
  },
  "baska-gezegen": {
    kitap: [
      ["An astronaut left alone on Mars grows potatoes while he waits for help."],
      ["A planet's ocean creates people from the memories of those on the station."],
      ["A desert planet with almost no water."],
      ["Linked stories about people settling on Mars."],
      ["Seven pilgrims tell their stories on the way to a deadly creature on a distant planet."],
    ],
    film: [
      ["A ship bound for Jupiter, and a journey that ends like a dream."],
      ["A man who has worked alone for three years at a mining base on the Moon."],
      ["Astronauts go through a wormhole to find a new home for humanity."],
      ["Arif, a carpet seller, is abducted by aliens and taken to the planet Gora. A Turkish comedy."],
      ["Astronomers are fired to the Moon in a shell. Silent, about fifteen minutes.", "A Trip to the Moon"],
    ],
    oyun: [
      ["In a universe with an almost endless number of planets, you land on whichever you like."],
      ["You go from planet to planet, digging up the ground however you like and building bases."],
    ],
  },
  "karsi-cins": {
    kitap: [
      ["A poet who lives for centuries wakes up one morning as a woman."],
      ["The story of someone raised as a girl who learns at puberty that their body is different."],
      ["A planet where people become a woman or a man once a month."],
      ["Shipwrecked Viola dresses as a man, and a woman falls in love with her."],
      ["A novel inspired by the painter Lili Elbe, one of the first people to have gender-affirming surgery."],
    ],
    film: [
      ["An actor who can't find work gets a part in a soap opera dressed as a woman."],
      ["Two musicians on the run from the mob dress as women and join an all-women band."],
      ["A ten-year-old girl introduces herself as a boy to the kids in her new neighbourhood."],
      ["A girl and a boy who have never met wake up in each other's bodies on some mornings.", "Your Name"],
      ["A young woman joins the army disguised as a man in her father's place."],
    ],
    oyun: [
      ["A trans young man and his twin sister go back to the town where they grew up."],
      ["The story of a trans woman and her friends, starting with a trip to a hot spring."],
    ],
  },
  tanri: {
    kitap: [
      ["A priest who goes to Japan meets only God's silence the more he prays.", "Silence"],
      ["A long letter from an old pastor to his young son."],
      ["The meeting of Rumi and Shams, seen through the eyes of a woman today.", "The Forty Rules of Love"],
      ["A father is murdered, and three brothers argue about whether God exists.", "The Brothers Karamazov"],
      ["A man who has lost his daughter meets God in a cabin."],
    ],
    film: [
      ["God gives his job for a week to a man who keeps complaining to him."],
      ["A young man who thinks he is Jesus, and a miracle at the end."],
      ["A family's story told side by side with the birth of the universe, like a prayer."],
      ["In the plague years, a knight plays chess with Death and waits for a sign from God.", "The Seventh Seal"],
      ["God lives in Brussels and is unbearable. His daughter texts everyone the date of their death.", "The Brand New Testament"],
    ],
    oyun: [
      ["You walk across a desert towards a distant mountain. No words, just the journey."],
      ["The son of the god of the dead tries to escape the underworld, helped by the gods of Olympus."],
    ],
  },
  deprem: {
    kitap: [
      ["An earthquake saves two lovers who are about to be executed.", "The Earthquake in Chile"],
      ["Stories of people whose lives were shaken after the 1995 Kobe earthquake.", "After the Quake"],
      ["An Englishwoman in Tokyo, a city that shakes often, is accused of murder."],
      ["The optimist Candide lands in the middle of the 1755 Lisbon earthquake."],
      ["The magnitude 9.2 earthquake that hit Alaska in 1964 and the geologist who explained it."],
    ],
    film: [
      ["In the 1976 Tangshan earthquake, a mother can save only one of her twins from the rubble.", "Aftershock"],
      ["The residents of the only apartment block still standing in Seoul after a huge earthquake."],
      ["A rescue pilot searches for his daughter in the middle of an earthquake that flattens California."],
      ["A girl travels across Japan closing doors that cause earthquakes if they stay open.", "Suzume"],
      ["A huge earthquake destroys Los Angeles."],
    ],
    oyun: [
      ["You try to survive in a city destroyed by a huge earthquake."],
      ["You are an engineer inspecting bridges, dams and tunnels that are close to collapse."],
    ],
  },
  uzayli: {
    kitap: [
      ["Martians land in England."],
      ["Aliens appear over the Earth and bring peace to humanity, but at a price."],
      ["A Chinese scientist answers a message from space.", "The Three-Body Problem"],
      ["As the Earth is demolished, Arthur is saved by a friend who turns out to be an alien."],
      ["An astronomer picks up the first signal from another civilisation."],
    ],
    film: [
      ["A single creature loose on a spaceship and a crew with nowhere to run."],
      ["A linguist tries to understand the language of the aliens who land on Earth."],
      ["A little alien left behind on Earth and the boy who hides him."],
      ["In Johannesburg the aliens live in slums. The official sent to evict them begins to change."],
      ["At a base in Antarctica, a creature can imitate any living thing. No one can trust anyone."],
    ],
    oyun: [
      ["You run a defence organisation against the aliens invading Earth."],
      ["The aliens on the space station can disguise themselves as chairs, cups and other objects."],
    ],
  },
  "hayvan-olmak": {
    kitap: [
      ["Gregor Samsa wakes up one morning to find he has turned into a giant insect.", "The Metamorphosis"],
      ["A man's wife suddenly turns into a fox during a walk."],
      ["A stray dog is turned into a man by surgery.", "Heart of a Dog"],
      ["Witches turn a boy into a mouse, and he fights them as a mouse."],
      ["To educate the young Arthur, Merlyn turns him into a fish, an ant and a goose."],
    ],
    film: [
      ["A hotel where people who can't find a partner in 45 days are turned into an animal of their choice."],
      ["A girl who turns into a wolf when she sleeps, and the daughter of a wolf hunter."],
      ["Of two cursed lovers, one is a hawk by day and the other a wolf by night."],
      ["A young hunter who killed a bear is turned into one himself."],
      ["A pilot cursed to look like a pig fights air pirates over the Adriatic.", "Porco Rosso"],
    ],
    oyun: [
      ["You play a lost cat in a city of robots."],
      ["You are a goose who ruins everyone's day in a village."],
    ],
  },
  ufo: {
    kitap: [
      ["Strange zones left behind after a short visit from aliens.", "Roadside Picnic"],
      ["A disputed memoir in which the author says he was abducted by aliens."],
      ["An alien who comes to Earth to save his own planet."],
      ["Jung looks at UFO sightings and dreams about UFOs as a myth of our time.", "Flying Saucers"],
      ["By the astronomer who studied UFO reports for the US Air Force. The phrase \"close encounters\" comes from it."],
    ],
    film: [
      ["After seeing a UFO, a man can't get the image of a mountain out of his head."],
      ["Giant spaceships appear over the world's big cities."],
      ["A flying saucer lands in Washington and a warning comes out of it."],
      ["A brother and sister who train horses try to film the thing hiding in a cloud above their ranch."],
      ["One night in the 1950s, two teenagers in a small town hear a strange sound on the phone line."],
    ],
    oyun: [
      ["You play an alien who lands in 1950s America in a flying saucer."],
      ["You run an organisation that shoots down UFOs and studies the wreckage."],
    ],
  },
  "nesne-olmak": {
    kitap: [
      ["A woman who stops eating meat comes to want to turn into a tree.", "The Vegetarian"],
      ["A puppet carved from a piece of wood who wants to be a real boy.", "The Adventures of Pinocchio"],
      ["A velveteen toy rabbit who wants to become real through a child's love."],
      ["A tree gives everything to the boy it loves until only a stump is left."],
      ["A toy soldier with one leg falls in love with a paper ballerina.", "The Steadfast Tin Soldier"],
    ],
    film: [
      ["A world where toys come alive when nobody is in the room."],
      ["A car tyre that comes alive in the desert."],
      ["In one scene a mother and daughter talk as two rocks in a universe where life never began."],
      ["A curse has turned the castle's servants into a candlestick, a clock and a teapot."],
      ["A toaster and its friends leave home to find their owner."],
    ],
    oyun: [
      ["You're a slice of bread, and you have to reach the toaster on the other side of the kitchen."],
      ["You can become anything you see, from an atom to a galaxy."],
    ],
  },
  "kotu-guc": {
    kitap: [
      ["A scholar who sells his soul to the devil Mephistopheles for knowledge."],
      ["The devil and his retinue arrive in 1930s Moscow.", "The Master and Margarita"],
      ["A twelve-year-old girl thought to be possessed by a demon."],
      ["A pregnant woman suspects that her neighbours have evil plans for her baby."],
      ["A senior devil writes letters teaching his nephew how to lead a man astray."],
    ],
    film: [
      ["Something dark that haunts a family after the grandmother dies."],
      ["A silent documentary that acts out medieval beliefs about the devil and witches."],
      ["A sceptic tries not to believe in a demon sent after him."],
      ["Policemen on a night shift enter an abandoned police station and find a way down into hell.", "Baskin"],
      ["In the 1630s, a family living by a forest begins to believe that one of them is a witch."],
    ],
    oyun: [
      ["You fight the demons coming through a gate to hell opened on a base on Mars."],
      ["Two brothers lose a bet with the Devil and have to work for him to pay it off."],
    ],
  },
};

// Sahip alanında Türkçe kelime geçenler.
const KIM_EN = {
  "Stephen King (Richard Bachman adıyla)": "Stephen King (as Richard Bachman)",
  "Grimm Kardeşler": "Brothers Grimm",
  "Anton Çehov": "Anton Chekhov",
  "Aleksandr Soljenitsin": "Aleksandr Solzhenitsyn",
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
