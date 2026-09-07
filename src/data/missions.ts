import { Mission } from '../types';

export const MISSIONS_DATA: Mission[] = [
  // ==================== ACT I: LOS SANTOS ====================
  {
    id: 'in-the-beginning',
    title: 'In the Beginning / Sweet & Kendl',
    giver: 'Sweet Johnson',
    giverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    act: 'Los Santos',
    location: 'Ganton, Grove Street, Los Santos',
    difficulty: 'Easy',
    reward: {
      cash: 0,
      respect: '+5% Grove Street Respect',
      weapons: ['Fist', 'BMX'],
      unlocks: ['Grove Street Safehouse', 'Wardrobe', 'Spray Can on 2nd floor'],
    },
    summary: 'After five years on the East Coast in Liberty City, Carl "CJ" Johnson returns to Los Santos following the tragic drive-by murder of his mother, Beverly Johnson. Upon arriving at Los Santos International Airport, CJ is pulled over and framed by corrupt C.R.A.S.H. officers Frank Tenpenny, Eddie Pulaski, and Jimmy Hernandez. Dropped into enemy Ballas territory in Jefferson with only his bicycle, CJ pedals back to Ganton, reuniting with his brother Sweet, sister Kendl, childhood friends Ryder and Big Smoke, only to be ambushed at the cemetery by a Ballas drive-by in a burgundy Sabre.',
    backgroundLore: 'Set in 1992 against the backdrop of crack cocaine flooding South Central Los Santos and escalating gang wars. The Grove Street Families have fragmented into rival sets (Seville Boulevard and Temple Drive Families), while the Rollin\' Heights and Front Yard Ballas control the lucrative narcotics trade under clandestine protection from C.R.A.S.H.',
    keyObjectives: [
      'Mount the BMX bicycle in the Jefferson alleyway',
      'Follow Sweet, Ryder, and Smoke through the neighborhoods of East Los Santos',
      'Evade the hostile Ballas drive-by vehicle firing Tec-9s',
      'Regroup at the cul-de-sac on Grove Street outside the Johnson family home',
    ],
    recommendedWeapons: ['pistol-9mm', 'tec-9'],
    proTips: [
      'Tap the sprint/pedal button in a rapid rhythmic pattern rather than holding it down to achieve maximum BMX velocity.',
      'Bunny-hop over roadside curbs and fences if the Ballas Sabre attempts to ram your rear wheel.',
      'Head up to the second floor of the Johnson house immediately after completion to grab the spray can and save your game.',
    ],
    failConditions: [
      'CJ is killed by the Ballas drive-by shooters',
      'Sweet or Ryder dies during the bicycle pursuit',
      'CJ falls behind and abandons the group completely',
    ],
    dialogueQuote: {
      speaker: 'Carl "CJ" Johnson',
      text: 'Grove Street. Home. At least it was before I fucked everythang up.',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        caption: 'The iconic Grove Street cul-de-sac with the Johnson family residence at sunset.',
        tag: 'Location',
        description: 'Heart of Grove Street Families territory in Ganton, featuring the iconic ring of houses and palm trees.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=800&q=80',
        caption: 'Officer Frank Tenpenny and the corrupt C.R.A.S.H. police cruiser intercepting CJ.',
        tag: 'Antagonist',
        description: 'Officers Tenpenny and Pulaski extorting CJ and dumping him unarmed in rival Ballas turf.'
      },
      {
        url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
        caption: 'The high-speed BMX bicycle escape through the streets and flood channels of East Los Santos.',
        tag: 'Chase Sequence',
        description: 'CJ pedaling furiously behind Sweet as the Ballas burgundy Sabre sprays automatic gunfire.'
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        caption: 'Los Santos cemetery where Beverly Johnson is laid to rest amidst family tensions.',
        tag: 'Cinematic',
        description: 'The funeral scene where Sweet confronts Carl for abandoning the family for five years.'
      },
      {
        url: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80',
        caption: 'The Grove Street cul-de-sac celebration after escaping the Ballas ambush.',
        tag: 'Objective Complete',
        description: 'Sweet, Ryder, and Smoke welcome CJ back to Ganton and establish the home safehouse.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Cemetery Gathering & Reunion',
        detail: 'Watch the opening cinematic in the cemetery. Big Smoke, Ryder, and Sweet pay their respects to Beverly Johnson while Sweet chides Carl for his five-year absence in Liberty City.',
      },
      {
        stepNumber: 2,
        title: 'Ballas Ambush & BMX Mount',
        detail: 'A burgundy Ballas Sabre rolls past and sprays Smoke\'s Glendale with Tec-9 fire, destroying the car. Jump onto the nearest BMX bicycle indicated by the yellow radar blip.',
        warning: 'Do not attempt to fight the Ballas on foot; you currently possess zero firearms and minimal body armor.',
      },
      {
        stepNumber: 3,
        title: 'Navigating the Concrete Canals',
        detail: 'Follow Sweet as he weaves through the alleyways, cuts across the train tracks, and navigates down into the Los Santos storm drain canal. Keep steady speed to avoid being broadsided.',
        tacticalTip: 'Stay tucked right behind Sweet\'s slipstream to maintain high speed with less stamina loss.',
      },
      {
        stepNumber: 4,
        title: 'Final Dash to Grove Street',
        detail: 'Climb out of the canal ramp into Ganton. Follow Ryder directly into the Grove Street cul-de-sac where the mission concludes successfully.',
      }
    ]
  },
  {
    id: 'ryder',
    title: 'Ryder',
    giver: 'Ryder',
    giverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    act: 'Los Santos',
    location: 'Ryder\'s House, Ganton, Los Santos',
    difficulty: 'Easy',
    reward: {
      cash: 0,
      respect: '+3% Grove Street Respect',
      weapons: ['Pump-Action Shotgun (optional)'],
      unlocks: ['Reece\'s Hair & Facial Studio', 'Well Stacked Pizza Co.'],
    },
    summary: 'Ryder is furious that CJ is still sporting Liberty City civilian threads and a terrible haircut. He insists that Carl look like a real Grove Street soldier. After driving Ryder\'s brown Picador to Old Reece\'s Barber Shop in Idlewood for a fresh fade, the duo crosses the street to The Well Stacked Pizza Co. While Carl orders lunch, Ryder pulls a mask and attempts an armed stick-up of the register, only for the pizza chef to pull a pump-action shotgun from under the counter.',
    backgroundLore: 'Lance "Ryder" Wilson embodies the reckless, drug-fueled bravado of early 90s gang life. Modeled heavily on real-world rapper Eazy-E, Ryder prides himself on his criminal instincts despite consistently botching operations through impatience and heavy PCP ("water") usage.',
    keyObjectives: [
      'Enter Ryder\'s brown Picador pickup truck in Ganton',
      'Drive to Old Reece\'s Hair & Facial Studio in Idlewood',
      'Select and purchase any fresh haircut for CJ',
      'Walk across the boulevard to The Well Stacked Pizza Co. to buy a meal',
      'Escape from the shotgun-wielding pizza employee and drive Ryder safely back to Ganton',
    ],
    recommendedWeapons: ['pistol-9mm', 'shotgun'],
    proTips: [
      'If you stay in the restaurant and shoot the pizza chef before he blasts Ryder, you can pick up his dropped 12-gauge Pump-Action Shotgun for free early in the game.',
      'The Afro or Caesar cuts cost under $50, preserving your early cash reserves.',
      'Back the Picador out of the parking spot facing the street before entering the pizza shop for a rapid getaway.',
    ],
    failConditions: [
      'Ryder is killed by the pizza chef\'s shotgun blasts',
      'Ryder\'s Picador is destroyed',
      'CJ is arrested by responding police units',
    ],
    dialogueQuote: {
      speaker: 'Ryder',
      text: 'Give up the money! This a Grove Street Families thing!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
        caption: 'Old Reece\'s Hair and Facial Studio interior in Idlewood.',
        tag: 'Customization',
        description: 'Carl sitting in the vintage barber chair while Old Reece gives him a traditional high fade.'
      },
      {
        url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        caption: 'The Well Stacked Pizza Co. restaurant counter before the botched stickup.',
        tag: 'Location',
        description: 'The greasy fast-food diner where Ryder attempts an ill-conceived robbery.'
      },
      {
        url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
        caption: 'Ryder\'s signature two-tone brown Picador pickup parked outside in Idlewood.',
        tag: 'Vehicle',
        description: 'The getaway vehicle used to ferry CJ and Ryder between Ganton and Idlewood.'
      },
      {
        url: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=800&q=80',
        caption: 'The pizza chef retaliating with a 12-gauge pump-action shotgun from behind the register.',
        tag: 'Action Sequence',
        description: 'The unexpected firefight erupting inside the fast food parlor.'
      },
      {
        url: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
        caption: 'Speeding back down the Ganton boulevard to drop Ryder at his house.',
        tag: 'Getaway',
        description: 'Carl evading local sirens and returning Ryder to his front yard.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Ride to Idlewood',
        detail: 'Take the driver seat of Ryder\'s Picador. Drive west along the railway line toward the commercial district of Idlewood marked on your radar.',
      },
      {
        stepNumber: 2,
        title: 'Get a Fresh Haircut',
        detail: 'Walk into Old Reece\'s shop and step onto the red circular marker. Browse the hair menu and select a style (such as the Caesar or High Fade).',
      },
      {
        stepNumber: 3,
        title: 'Enter the Pizza Parlor',
        detail: 'Walk across the asphalt to The Well Stacked Pizza Co. Approach the cashier and order any meal to replenish CJ\'s health gauge.',
      },
      {
        stepNumber: 4,
        title: 'Survive the Firefight & Return',
        detail: 'Ryder pulls a gun; the cashier retaliates with a shotgun. Either sprint immediately out to the car or pop the cashier in the head with your pistol to take his shotgun. Drive Ryder back to Ganton.',
        tacticalTip: 'Taking out the clerk awards you early shotgun ammo, which makes the upcoming gang missions vastly easier.',
      }
    ]
  },
  {
    id: 'drive-thru',
    title: 'Drive-Thru',
    giver: 'Sweet Johnson',
    giverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    act: 'Los Santos',
    location: 'Grove Street, Ganton, Los Santos',
    difficulty: 'Medium',
    reward: {
      cash: 200,
      respect: '+5% Grove Street Respect',
      weapons: ['Tec-9 (from fallen Ballas)'],
      unlocks: ['Los Santos Gym (Ganton)', 'Muscle, Stamina & Fat mechanics'],
    },
    summary: 'Hungry after a long morning of neighborhood disputes, Sweet, Ryder, Big Smoke, and CJ pile into Smoke\'s light-blue Glendale and hit the Cluckin\' Bell drive-thru in Willowfield. In one of gaming\'s most legendary cutscenes, Big Smoke places a gargantuan order ("two number 9s, a number 9 large, a number 6 with extra dip..."). Just as they receive their meals, a car full of Kilo Tray Ballas drives past headed straight for Grove Street. CJ must pursue the Ballas car while Sweet and Ryder lean out the windows firing automatic weapons, all while Big Smoke greedily devours everyone\'s chicken in the passenger seat.',
    backgroundLore: 'The Kilo Tray Ballas have grown bolder, daring to penetrate deep into Ganton during broad daylight. The scene underscores the growing disparity between Sweet\'s desperate loyalty to the neighborhood and Big Smoke\'s suspicious indifference and gluttony.',
    keyObjectives: [
      'Drive Big Smoke\'s Glendale to the Cluckin\' Bell in Willowfield',
      'Place the order at the drive-thru intercom box',
      'Pursue the fleeing Ballas Voodoo car through the streets',
      'Keep Smoke\'s Glendale close enough for Sweet and Ryder to riddle the Ballas vehicle with bullets',
      'Ram or pit maneuver the vehicle until it bursts into flames, then eliminate surviving Ballas',
      'Drive the homies back to Sweet\'s house and drop Smoke at his home in Idlewood',
    ],
    recommendedWeapons: ['tec-9', 'pistol-9mm'],
    proTips: [
      'Do not try to perform drive-by shooting yourself while driving; focus 100% on keeping the Glendale pinned alongside the Ballas car so Sweet and Ryder can land continuous shots.',
      'Ram into the rear quarter-panel of the Ballas Voodoo (PIT maneuver) to spin them out into oncoming traffic.',
      'Keep distance when the enemy car starts smoking black; the ensuing vehicle explosion will damage Smoke\'s car if you are tailgating.',
    ],
    failConditions: [
      'The Ballas car reaches Grove Street and murders the homies',
      'Smoke\'s Glendale is destroyed or flipped',
      'Sweet, Ryder, or Big Smoke dies',
    ],
    dialogueQuote: {
      speaker: 'Big Smoke',
      text: 'I\'ll have two number 9s, a number 9 large, a number 6 with extra dip, a number 7, two number 45s, one with cheese, and a large soda.',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        caption: 'The Cluckin\' Bell drive-thru lane in Willowfield where the legendary food order takes place.',
        tag: 'Iconic Moment',
        description: 'Big Smoke rattling off his legendary fast-food order through the crackling intercom.'
      },
      {
        url: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=800&q=80',
        caption: 'High-speed chase along the Los Santos railway line pursuing the Ballas Voodoo.',
        tag: 'Vehicle Chase',
        description: 'Carl staying glued to the rear bumper of the enemy sedan through busy intersections.'
      },
      {
        url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80',
        caption: 'Ryder and Sweet leaning out the windows of the Glendale spraying automatic gunfire.',
        tag: 'Combat',
        description: 'Sparks and muzzle flash as Grove Street returns fire against the rival gang.'
      },
      {
        url: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?auto=format&fit=crop&w=800&q=80',
        caption: 'The burning wreck of the Ballas lowrider after being shot to pieces.',
        tag: 'Explosion',
        description: 'The enemy car erupting in flames as Carl cuts off their escape toward Grove Street.'
      },
      {
        url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
        caption: 'Dropping Big Smoke at his two-story residence in Idlewood.',
        tag: 'Mission Passed',
        description: 'Big Smoke casually thanking Carl while finishing off his bag of chicken wings.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'The Drive-Thru Run',
        detail: 'Enter Smoke\'s Glendale and drive south toward Willowfield. Pull onto the yellow marker at the Cluckin\' Bell drive-thru speaker.',
      },
      {
        stepNumber: 2,
        title: 'Spotting the Ballas',
        detail: 'A cutscene shows a burgundy Ballas Voodoo cruising past with hostile intent toward Grove Street. Hit the gas and pursue immediately.',
      },
      {
        stepNumber: 3,
        title: 'Sustained Pursuit',
        detail: 'Keep the Glendale parallel to the enemy car. Sweet and Ryder have infinite ammo and will automatically concentrate fire on the enemy tires and fuel tank.',
        warning: 'Avoid head-on collisions with city buses or light poles, which can cause the Ballas to escape the radar perimeter.',
      },
      {
        stepNumber: 4,
        title: 'Mop Up & Drop Off',
        detail: 'Once the Ballas car catches fire, brake to let them clear. Finish off any crawling survivors, then drive back to Ganton and drop Big Smoke at his house.',
      }
    ]
  },
  {
    id: 'cesar-vialpando',
    title: 'Cesar Vialpando',
    giver: 'Sweet Johnson',
    giverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    act: 'Los Santos',
    location: 'Willowfield / Unity Station, Los Santos',
    difficulty: 'Medium',
    reward: {
      cash: 1000,
      respect: '+5% Grove Street Respect',
      weapons: ['Custom Lowrider Savanna / Blade'],
      unlocks: ['Loco Low Co. Mod Garage in Willowfield', 'Lowrider Street Race challenges'],
    },
    summary: 'Sweet is protective and deeply suspicious of Kendl\'s new Hispanic boyfriend, Cesar Vialpando, who is a high-ranking member of the rival Varrios Los Aztecas gang. Sweet orders CJ to head down to the lowrider meet at Unity Station to spy on them and ensure Kendl\'s safety. First, Carl visits the Loco Low Co. workshop in Willowfield to acquire a hydraulics-equipped lowrider. At the Unity Station parking lot, CJ places a cash wager and enters a rhythmic hydraulic bouncing showdown against an Azteca champion, earning Cesar\'s genuine respect.',
    backgroundLore: 'The Varrios Los Aztecas are fierce rivals of the Los Santos Vagos, but their relationship with Grove Street is complicated. Cesar Vialpando values family, loyalty, and custom street machinery over senseless turf bloodshed, establishing one of the most enduring alliances in GTA lore.',
    keyObjectives: [
      'Drive to the Loco Low Co. mod shop in Willowfield',
      'Collect the modified Savanna lowrider and install custom rims, paint, or hydraulics',
      'Drive to the lowrider competition in the Unity Station parking lot',
      'Place a bet between $50 and $1,000 against the Azteca competitor',
      'Match the directional arrow prompts in perfect rhythm to the bouncy west-coast beat',
      'Score higher than the competitor to win the wager and trigger the cutscene with Cesar',
    ],
    recommendedWeapons: ['pistol-9mm'],
    proTips: [
      'Wager the maximum $1,000—the hydraulic mini-game has generous hitboxes as long as you press the button right when the arrow hits the center circle.',
      'On PC, use the NumPad keys (8, 4, 6, 2) or rebind them to arrow keys before starting the mission.',
      'Keep this customized lowrider in your Ganton garage after the mission; you will need it for Cesar\'s upcoming street races.',
    ],
    failConditions: [
      'CJ scores fewer points than the Azteca lowrider competitor',
      'The lowrider car is destroyed or severely damaged prior to the contest',
      'CJ runs out of money to place the minimum wager',
    ],
    dialogueQuote: {
      speaker: 'Cesar Vialpando',
      text: 'Hey, I love your sister, eh. I\'d die for her. You treat me with respect, I\'ll treat you with respect.',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
        caption: 'Loco Low Co. customization bay in Willowfield showing hydraulic installation.',
        tag: 'Mod Garage',
        description: 'Carl fitting custom chrome wire wheels and high-pressure hydraulic pumps to his lowrider.'
      },
      {
        url: 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&w=800&q=80',
        caption: 'The night crowd gathered at Unity Station for the lowrider bounce off.',
        tag: 'Atmosphere',
        description: 'Dozens of Azteca gang members surrounding the neon-lit asphalt ring.'
      },
      {
        url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
        caption: 'Carl\'s Savanna launching its front suspension high into the air on beat.',
        tag: 'Hydraulic Action',
        description: 'Tapping directional switches to make the lowrider hop in synchronization with hip hop rhythms.'
      },
      {
        url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80',
        caption: 'Tense confrontation as Azteca members draw guns before Cesar intervenes.',
        tag: 'Story Cinematic',
        description: 'Cesar stepping between his gang members and CJ to shake Carl\'s hand with respect.'
      },
      {
        url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
        caption: 'Cesar and Kendl driving off into the neon Los Santos night.',
        tag: 'Alliance Formed',
        description: 'The beginning of Carl\'s vital brotherhood with Cesar Vialpando.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Loco Low Co. Mod Garage',
        detail: 'Drive to Willowfield and enter the garage bay. The mechanic hands you a free Savanna with basic hydraulics. You can optionally upgrade paint and subwoofers.',
      },
      {
        stepNumber: 2,
        title: 'Unity Station Meet',
        detail: 'Drive carefully to the train station parking lot. Drive into the glowing cylinder marker to initiate the wager dialogue.',
      },
      {
        stepNumber: 3,
        title: 'The Hydraulic Dance Off',
        detail: 'As the music plays, directional arrows slide across the bottom HUD into the target circle. Hit the corresponding control (Up, Down, Left, Right, and Diagonals) precisely when they align.',
        tacticalTip: 'Look slightly ahead of the circle to prepare for rapid double-taps.',
      },
      {
        stepNumber: 4,
        title: 'Brothers in Arms',
        detail: 'Win with a higher score. When hotheaded Aztecas draw their guns on CJ, Cesar steps in, reprimands his boys, and forms an ironclad pact with Carl.',
      }
    ]
  },
  {
    id: 'the-green-sabre',
    title: 'The Green Sabre',
    giver: 'Sweet Johnson',
    giverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    act: 'Los Santos',
    location: 'Verdant Bluffs / Mulholland Intersection, Los Santos',
    difficulty: 'Hard',
    reward: {
      cash: 0,
      respect: 'Loss of Los Santos Hood',
      weapons: ['None (CJ is arrested and stripped of gear)'],
      unlocks: ['The Badlands Chapter', 'Angel Pine Safehouse'],
    },
    summary: 'The ultimate turning point in Grand Theft Auto: San Andreas. While Sweet gathers the entire Grove Street Families army under the Mulholland freeway intersection to wipe out the Ballas once and for all, Cesar calls Carl in a panic, demanding an urgent meeting under the Verdant Bluffs freeway overpass. There, hidden inside a parked car, Cesar reveals the devastating truth: Big Smoke and Ryder are colluding with corrupt C.R.A.S.H. officers Tenpenny and Pulaski. Behind a roll-up garage door sits the infamous Green Sabre car that carried out the fatal drive-by on Beverly Johnson. Realizing Sweet is walking into a planned massacre, Carl races through traffic to rescue his brother.',
    backgroundLore: 'Beverly Johnson\'s death was not a random gang crossfire—it was an orchestrated assassination arranged by Big Smoke to monopolize the Los Santos crack trade alongside the Ballas and C.R.A.S.H. CJ\'s discovery of this treason shatters his world and ends the golden age of Grove Street.',
    keyObjectives: [
      'Answer Cesar\'s urgent phone call and drive to the alleyway beneath Verdant Bluffs',
      'Step into Cesar\'s car to witness the secret C.R.A.S.H. and Ballas meeting',
      'Speed across Los Santos to the Mulholland Intersection before Sweet\'s health is depleted',
      'Take cover behind police cars and eliminate multiple waves of heavily armed Ballas',
      'Protect the wounded Sweet until the police tactical units arrive to arrest Carl',
    ],
    recommendedWeapons: ['ak-47', 'smg-mp5', 'combat-shotgun'],
    proTips: [
      'Stock up on full body armor and maximum SMG/AK ammo before triggering this mission at Sweet\'s house.',
      'Upon reaching the intersection, immediately target the Ballas snipers positioned on top of the freeway overpass.',
      'Shoot the gas tanks of the Ballas vehicles parked around the perimeter to blow up multiple attackers simultaneously.',
    ],
    failConditions: [
      'Sweet\'s health bar reaches zero during the shootout',
      'Carl arrives too late at the Mulholland Intersection',
      'Carl is killed by the incoming waves of Ballas',
    ],
    dialogueQuote: {
      speaker: 'Carl "CJ" Johnson',
      text: 'Smoke... what the fuck are you into? No, no, no... Sweet!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        caption: 'The darkened alley beneath the Verdant Bluffs freeway where Cesar reveals the conspiracy.',
        tag: 'Betrayal',
        description: 'Carl peering through tinted glass as Big Smoke and Ryder shake hands with Officer Tenpenny.'
      },
      {
        url: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80',
        caption: 'The infamous Green Sabre parked inside the garage—the vehicle that murdered Beverly Johnson.',
        tag: 'Evidence',
        description: 'The green vehicle that links Big Smoke and Ryder directly to CJ\'s mother\'s death.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=800&q=80',
        caption: 'The bloody firefight beneath the Mulholland Intersection overpass.',
        tag: 'Shootout',
        description: 'Sweet pinned down behind his bullet-riddled Greenwood while dozens of Ballas close in.'
      },
      {
        url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
        caption: 'CJ holding off waves of Ballas as police sirens echo from all directions.',
        tag: 'Climax',
        description: 'Carl standing over his bleeding brother emptying his rifle into advancing gang members.'
      },
      {
        url: 'https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=800&q=80',
        caption: 'Officers Tenpenny and Pulaski handcuffing Carl in the rain before shipping him to the Badlands.',
        tag: 'Fall of Grove St.',
        description: 'Sweet is sent to prison hospital; Carl is exiled into the wilderness under Tenpenny\'s thumb.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'The Secret Rendezvous',
        detail: 'Cesar calls with frantic urgency. Disregard Sweet\'s meeting for a moment and drive to the secluded alley beneath Verdant Bluffs. Get into the blue Glendale with Cesar.',
      },
      {
        stepNumber: 2,
        title: 'The Heartbreaking Revelation',
        detail: 'Watch the cutscene. A garage door opens to reveal Tenpenny, Pulaski, Ballas bangers, and Big Smoke with Ryder chatting amiably next to the Green Sabre.',
      },
      {
        stepNumber: 3,
        title: 'The Race to Save Sweet',
        detail: 'Sweet is walking right into an ambush. Accelerate your car through oncoming traffic toward the Mulholland Highway intersection marker before Sweet\'s health runs out.',
      },
      {
        stepNumber: 4,
        title: 'Stand Beneath the Overpass',
        detail: 'Sweet is shot and lying on the tarmac. Position yourself behind the wrecked police cruisers. Four separate carloads of Ballas will arrive; spray their engines with your AK-47 or SMG.',
        tacticalTip: 'Watch for Ballas firing from the overhead highway railings; take them down with headshots first.',
      },
      {
        stepNumber: 5,
        title: 'The Arrival of C.R.A.S.H.',
        detail: 'Dozens of LSPD squad cars surround the area. Tenpenny takes CJ into custody while Sweet is locked up in a federal prison hospital.',
      }
    ]
  },

  // ==================== ACT II: THE BADLANDS ====================
  {
    id: 'badlands',
    title: 'Badlands',
    giver: 'Frank Tenpenny (C.R.A.S.H.)',
    giverAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    act: 'The Badlands',
    location: 'Angel Pine, Mount Chiliad, Whetstone',
    difficulty: 'Medium',
    reward: {
      cash: 0,
      respect: 'C.R.A.S.H. favors',
      weapons: ['Sniper Rifle', 'Camera'],
      unlocks: ['Whetstone Safehouse', 'Catalina Missions at Fern Ridge'],
    },
    summary: 'Dumped in the misty mountain hamlet of Angel Pine without money or gang support, Carl is forced to act as Tenpenny\'s personal hitman. An ex-internal affairs officer who intends to testify against Tenpenny is hiding out in a mountain cabin near the summit of Mount Chiliad under heavy FBI federal witness protection. Carl must scale the rugged mountain, eliminate the snitch, photograph his dead body as proof for Tenpenny, and escape down the serpentine cliffs.',
    backgroundLore: 'Tenpenny uses Carl\'s vulnerability and Sweet\'s prison confinement as leverage. If Carl fails to silence the whistleblowers investigating C.R.A.S.H.\'s illicit racketeering, Sweet will be thrown into general population with vengeful Ballas inmates.',
    keyObjectives: [
      'Purchase weapons at the local Ammu-Nation or use the provided sniper rifle and camera',
      'Climb Mount Chiliad using a dirt bike or 4x4 vehicle',
      'Locate the FBI-guarded cabin near the summit',
      'Neutralize the snitch before he escapes down the mountain in a vehicle',
      'Equip the camera and photograph the snitch\'s face as physical proof',
      'Deliver the photographic evidence to the drop point in Angel Pine',
    ],
    recommendedWeapons: ['sniper-rifle', 'silenced-9mm', 'ak-47'],
    proTips: [
      'Use the Sanchez dirt bike parked behind the Angel Pine police station for superior hill-climbing ability up Chiliad\'s sheer slopes.',
      'Instead of engaging the four FBI agents in a protracted gun battle, use the sniper rifle from the opposite ridge to pop the snitch through the cabin window.',
      'If the snitch runs to his car, shoot his tires immediately to prevent a dangerous downhill mountain pursuit.',
    ],
    failConditions: [
      'The snitch escapes down Mount Chiliad',
      'The snitch\'s corpse is destroyed (preventing a photo)',
      'CJ is killed by federal agents or falls off the cliff face',
    ],
    dialogueQuote: {
      speaker: 'Officer Frank Tenpenny',
      text: 'You\'re our bitch now, Carl. You do what we say, or Sweet gets a shank in the prison shower.',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
        caption: 'The towering peak of Mount Chiliad shrouded in morning fog.',
        tag: 'Environment',
        description: 'The massive mountain range dominating Whetstone where the FBI safehouse is situated.'
      },
      {
        url: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80',
        caption: 'The isolated mountain cabin where the federal informant is sequestered.',
        tag: 'Objective Location',
        description: 'Armed federal agents guarding the perimeter of the rustic timber cabin.'
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        caption: 'Using the high-powered sniper scope from the ridge to acquire the target.',
        tag: 'Tactical Recon',
        description: 'Carl steadying his breath to take out the informant with a single shot.'
      },
      {
        url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
        caption: 'Photographing the deceased informant to satisfy Tenpenny\'s demand.',
        tag: 'Verification',
        description: 'Equipping the handheld 35mm camera to capture the clear facial photograph.'
      },
      {
        url: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
        caption: 'Speeding down the winding dirt roads of Angel Pine on a Sanchez dirt bike.',
        tag: 'Descent',
        description: 'Returning to the village drop box to complete the contract.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Ascending Mount Chiliad',
        detail: 'Grab the Sanchez dirt bike in Angel Pine. Follow the winding dirt trail spiraling up Mount Chiliad until your radar blip indicates the cabin.',
      },
      {
        stepNumber: 2,
        title: 'Long-Range Infiltration',
        detail: 'Stop your bike on the rock outcrop roughly 80 meters from the cabin. Equip your sniper rifle and peer into the cabin windows.',
      },
      {
        stepNumber: 3,
        title: 'Eliminate the Target',
        detail: 'Fire through the window or wait for the target to step outside. One headshot neutralizes him instantly.',
        warning: 'FBI agents carry automatic MP5s and will swarm your position if you miss.',
      },
      {
        stepNumber: 4,
        title: 'Capture Photographic Proof',
        detail: 'Sprint to the corpse. Switch your weapon slot to the Camera. Zoom in on the snitch\'s face until the reticle turns green, then snap the photo.',
      },
      {
        stepNumber: 5,
        title: 'Deliver to Angel Pine',
        detail: 'Jump back on your Sanchez, ride down the mountain slopes, and deliver the camera to the drop point behind the Angel Pine grocery store.',
      }
    ]
  },
  {
    id: 'are-you-going-to-san-fierro',
    title: 'Are You Going to San Fierro?',
    giver: 'The Truth',
    giverAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    act: 'The Badlands',
    location: 'Leafy Hollow, Flint County',
    difficulty: 'Medium',
    reward: {
      cash: 0,
      respect: '+10% Respect',
      weapons: ['Flamethrower', 'Rocket Launcher (RPG-7)'],
      unlocks: ['San Fierro Doherty Garage', 'Weapons & Mod Garages in San Fierro'],
    },
    summary: 'The eccentric, paranoid conspiracy theorist known simply as "The Truth" has been supplying marijuana to Officer Tenpenny. However, police helicopters have spotted the Leafy Hollow crop, and federal SWAT teams are en route. The Truth hands Carl a military-grade flamethrower and orders him to incinerate all five fields of cannabis before the authorities arrive. Once the crops are destroyed, Carl uses a rocket launcher to shoot down a circling police chopper, then rides with The Truth in his psychedelic painted camper van ("The Mothership") to their new safehaven in San Fierro.',
    backgroundLore: 'The Truth is deeply connected to covert government operations, Area 69 conspiracies, and the illicit underground economy of San Andreas. This mission bridges the rural countryside exile with the industrial metropolis of San Fierro.',
    keyObjectives: [
      'Equip the flamethrower provided by The Truth',
      'Incinerate all five weed crop fields before the timer expires',
      'Regroup with The Truth at the barn to receive the rocket launcher',
      'Target and destroy the hovering San Andreas police helicopter',
      'Enter the passenger seat of The Truth\'s psychedelic "Mothership" camper van',
      'Drive across the bridge into Doherty, San Fierro to claim the abandoned garage',
    ],
    recommendedWeapons: ['flamethrower', 'rocket-launcher', 'combat-shotgun'],
    proTips: [
      'Monitor your flamethrower fuel gauge; sweep the nozzle in wide horizontal arcs rather than holding down the stream to conserve ammo.',
      'Check your mini-map for red blips indicating remaining unburned marijuana plants.',
      'Lead your aim slightly ahead of the circling police chopper when firing the unguided RPG-7 rocket.',
    ],
    failConditions: [
      'The time limit expires before all weed fields are burned',
      'The Truth is killed by police or fire',
      'The Mothership camper is destroyed',
    ],
    dialogueQuote: {
      speaker: 'The Truth',
      text: 'Burn the fields, man! The black helicopters are hovering above us, feeding our minds to the Pentagon!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&w=800&q=80',
        caption: 'Using the flamethrower to burn the illicit crops across the Leafy Hollow terraces.',
        tag: 'Destruction',
        description: 'Carl sweeping jets of napalm across rows of cannabis plants while smoke billows into the sky.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc2e0?auto=format&fit=crop&w=800&q=80',
        caption: 'The police tactical chopper circling overhead shining its spotlight through the haze.',
        tag: 'Aerial Threat',
        description: 'The LSPD helicopter tracking the smoke plume from Leafy Hollow.'
      },
      {
        url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=800&q=80',
        caption: 'Carl aiming the shoulder-fired RPG-7 rocket launcher at the police helicopter.',
        tag: 'Heavy Weapon',
        description: 'Launching a rocket directly into the rotor blades of the circling aircraft.'
      },
      {
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        caption: 'The Truth\'s iconic psychedelic painted camper van, "The Mothership".',
        tag: 'Vehicle',
        description: 'The flower-power camper van roaring down the country highway toward San Fierro.'
      },
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
        caption: 'Arrival at the dilapidated Doherty garage in industrial San Fierro.',
        tag: 'New Territory',
        description: 'Carl inspecting the derelict garage that will serve as his new operations headquarters.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Torch the Crop Fields',
        detail: 'Take the flamethrower and walk through each of the five marked farm plots. Spray flames until the red blips on your radar disappear, indicating complete destruction.',
      },
      {
        stepNumber: 2,
        title: 'Manage Your Oxygen & Fire Spread',
        detail: 'Do not walk into the flames you created. If your flamethrower runs low, use a fire extinguisher or firearm to finish off stray stalks.',
      },
      {
        stepNumber: 3,
        title: 'Down the Police Chopper',
        detail: 'The Truth will shout and hand you an RPG-7. Look to the sky, track the circling helicopter, and fire an unguided rocket right into its trajectory.',
        warning: 'The falling wreckage can crush CJ if you stand directly underneath the crash path.',
      },
      {
        stepNumber: 4,
        title: 'Road Trip to San Fierro',
        detail: 'Hop into the Mothership with The Truth. Drive north across the bridge into San Fierro, following the yellow marker to the Doherty garage.',
      }
    ]
  },

  // ==================== ACT III: SAN FIERRO ====================
  {
    id: 'pier-69',
    title: 'Pier 69',
    giver: 'Wu Zi Mu (Woozie)',
    giverAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    act: 'San Fierro',
    location: 'Pier 69, Esplanade North, San Fierro',
    difficulty: 'Hard',
    reward: {
      cash: 5000,
      respect: '+15% Respect',
      weapons: ['Sniper Rifle', 'AK-47', 'Silenced 9mm'],
      unlocks: ['Toreno\'s Last Flight mission'],
    },
    summary: 'A monumental mission of vengeance and syndicate warfare. The Loco Syndicate (T-Bone Mendez, Mike Toreno, and traitor Ryder) are meeting with the San Fierro Rifa and Ballas representatives on the timber roof and boardwalks of Pier 69. Teaming up with Cesar Vialpando and Woozie\'s Mountain Cloud Triad snipers, Carl positions himself on the rooftop opposite the pier with a sniper rifle to eliminate the Rifa guards. When a firefight erupts, Carl rushes the pier, executes T-Bone Mendez alongside Cesar in a hail of bullets, and chases Ryder into the ocean, engaging in a high-speed speedboat gunfight until Ryder is killed.',
    backgroundLore: 'Ryder\'s betrayal has haunted CJ since Los Santos. Pier 69 is where the bill comes due. Eliminating T-Bone Mendez and Ryder dismantles the primary narcotics pipeline that was poisoning Grove Street.',
    keyObjectives: [
      'Meet Cesar Vialpando on the rooftop opposite Pier 69',
      'Equip your sniper rifle and eliminate the San Fierro Rifa rooftop lookouts',
      'Assault the pier ground level alongside Woozie\'s Triad soldiers',
      'Corner and execute T-Bone Mendez on the wooden pier deck with Cesar',
      'Dive into the bay and swim after Ryder as he flees to a speedboat',
      'Board an adjacent speedboat and destroy Ryder\'s vessel with drive-by gunfire',
    ],
    recommendedWeapons: ['sniper-rifle', 'ak-47', 'smg-mp5', 'desert-eagle'],
    proTips: [
      'Take down all six Rifa snipers on the opposite rooftop before descending; their rifle fire can shred your armor in seconds.',
      'When T-Bone Mendez runs onto the pier boardwalk, use the Desert Eagle or Combat Shotgun to overpower him before he can reload his weapon.',
      'Instead of boarding the second speedboat, you can shoot Ryder directly through his boat\'s windshield from the dock using a sniper rifle or M4.',
    ],
    failConditions: [
      'Cesar Vialpando is killed during the pier assault',
      'Ryder escapes out to open sea in his speedboat',
      'CJ is killed by Rifa or Ballas reinforcements',
    ],
    dialogueQuote: {
      speaker: 'Carl "CJ" Johnson',
      text: 'You was my homie, Ryder! You sold us out for money and crack! Now it\'s over.',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        caption: 'The picturesque wooden boardwalks of Pier 69 overlooking San Fierro Bay.',
        tag: 'Battleground',
        description: 'The seaside tourist pier turned into a three-way gang battle zone.'
      },
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        caption: 'Sniper vantage point across the street picking off San Fierro Rifa sentries.',
        tag: 'Sniper Combat',
        description: 'Carl peering through the telescopic sight to drop enemy rooftop spotters.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=800&q=80',
        caption: 'Cesar and CJ cornering T-Bone Mendez at the end of the boardwalk.',
        tag: 'Showdown',
        description: 'Emptying their sidearms simultaneously to finish off the brutal cartel enforcer.'
      },
      {
        url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80',
        caption: 'Ryder plunging off the pier into the churning waters of San Fierro Bay.',
        tag: 'Escape',
        description: 'The traitor fleeing in panic toward an offshore high-performance speedboat.'
      },
      {
        url: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
        caption: 'High-speed boat duel across the waters near Gant Bridge.',
        tag: 'Maritime Chase',
        description: 'Carl firing drive-by rounds into Ryder\'s boat until it detonates beneath the suspension bridge.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Rooftop Recon & Sniping',
        detail: 'Climb the exterior stairs of the building opposite Pier 69 to join Cesar. Equip your sniper rifle and eliminate the 6 marked Rifa guards on the pier roof.',
      },
      {
        stepNumber: 2,
        title: 'Storming the Pier',
        detail: 'Sprint down the stairs and cross the road with the Triad assault squad. Push through the gift shops and arcade entrances, gunning down Ballas bangers.',
      },
      {
        stepNumber: 3,
        title: 'Eliminating T-Bone Mendez',
        detail: 'T-Bone is trapped at the pier railing. Advance using cover and unleash automatic fire. A cinematic shows Cesar and Carl executing Mendez.',
      },
      {
        stepNumber: 4,
        title: 'The Hunt for Ryder',
        detail: 'Ryder leaps into the ocean. Sprint to the pier edge. You can either snipe Ryder as he swims to his boat, or jump in, board the second boat, and blast his engine to pieces.',
        tacticalTip: 'Sniping him while he is in the water completely skips the difficult boat chase.',
      }
    ]
  },
  {
    id: 'yay-ka-boom-boom',
    title: 'Yay Ka-Boom-Boom',
    giver: 'Wu Zi Mu (Woozie)',
    giverAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    act: 'San Fierro',
    location: 'Loco Syndicate Factory, Garcia, San Fierro',
    difficulty: 'Hard',
    reward: {
      cash: 10000,
      respect: '+20% Respect',
      weapons: ['Timed Explosives'],
      unlocks: ['The Desert / Bone County Chapter', 'Mike Toreno Ranch'],
    },
    summary: 'The final blow against the Loco Syndicate\'s drug empire in San Fierro. Carl visits 8-Ball\'s bomb shop to rig a passenger vehicle with a high-yield detonator. Carl drives the explosive vehicle into the heavily fortified crack processing lab in Garcia, fights through dozens of San Fierro Rifa security guards, plants the car inside the underground chemical processing refinery, activates the 40-second bomb timer, and sprints upstairs to escape before the entire industrial complex detonates.',
    backgroundLore: 'With Jizzy, T-Bone, and Ryder dead, the only thing keeping the crack supply alive is this central processing plant. Leveling it to the ground permanently bankrupts the syndicate and completes CJ\'s conquest of San Fierro.',
    keyObjectives: [
      'Pick up the wired car bomb from 8-Ball\'s garage in Esplanade East',
      'Drive to the syndicate crack processing factory in Garcia',
      'Ram the gate sentries and drive down the ramp into the basement lab',
      'Park the vehicle on the concrete chemical tank marker and activate the timer',
      'Fight your way back up through multiple floors of armed guards before 40 seconds expire',
      'Steal a guard vehicle and use the collapsed debris ramp to jump over the locked factory gate',
    ],
    recommendedWeapons: ['m4-carbine', 'combat-shotgun', 'smg-mp5'],
    proTips: [
      'Do not exit your car bomb until it is parked directly inside the chemical chamber marker; getting out early wastes precious seconds.',
      'Equip the Combat Shotgun when fighting up the stairwell—enemies spawn closely grouped together in narrow doorways.',
      'Line up your vehicle carefully for the final ramp jump over the factory wall; hitting the guardrails will stop you dead in your tracks.',
    ],
    failConditions: [
      'The car bomb detonates prematurely due to excessive exterior damage',
      'Carl fails to evacuate the factory within the 40-second countdown',
      'Carl is killed by the defending Rifa guards',
    ],
    dialogueQuote: {
      speaker: 'Carl "CJ" Johnson',
      text: 'Time to put this whole damn poison factory out of business for good.',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
        caption: 'The bomb-rigged vehicle prepared at 8-Ball\'s garage in San Fierro.',
        tag: 'Payload',
        description: 'The innocuous-looking sedan packed with military-grade plastic explosives.'
      },
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        caption: 'Breaching the security gates of the Garcia chemical processing plant.',
        tag: 'Infiltration',
        description: 'Smashing through the reinforced gates while guards open fire from guard towers.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc2e0?auto=format&fit=crop&w=800&q=80',
        caption: 'Planting the timed explosive among the pressurized chemical vats.',
        tag: 'Demolition',
        description: 'Arming the digital timer in the heart of the subterranean narcotics lab.'
      },
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        caption: 'The 40-second frantic stairwell shootout ascending to ground level.',
        tag: 'Escape',
        description: 'Carl clearing heavily armed Rifa guards as emergency sirens wail.'
      },
      {
        url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
        caption: 'The spectacular vehicular leap over the security wall as the factory explodes.',
        tag: 'Grand Finale',
        description: 'Carl launching a sports car off the debris ramp while massive fireballs engulf Garcia.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Collect the Wired Vehicle',
        detail: 'Drive to 8-Ball\'s garage. Enter the bomb car carefully; avoid collisions as rough impacts can damage the detonator.',
      },
      {
        stepNumber: 2,
        title: 'Breach the Factory Perimeter',
        detail: 'Drive south to Garcia. Run over the two gate guards, veer down the subterranean ramp, and park on the glowing red marker in the vat room.',
      },
      {
        stepNumber: 3,
        title: 'Arm the Bomb & Sprint',
        detail: 'Press the action button to arm the 40-second timer. Turn around and sprint up the concrete stairs immediately.',
        warning: 'Enemies will pour down the stairs; do not stop to aim, hip-fire with an SMG or shotgun while maintaining forward sprint.',
      },
      {
        stepNumber: 4,
        title: 'The Great Ramp Jump',
        detail: 'Once outside in the courtyard, kill the two guards near the sports car. Get in, back up to gain maximum speed, and hit the wooden rubble ramp to fly over the perimeter wall.',
      }
    ]
  },

  // ==================== ACT IV: THE DESERT ====================
  {
    id: 'black-project',
    title: 'Black Project',
    giver: 'The Truth',
    giverAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    act: 'The Desert',
    location: 'Area 69, Bone County',
    difficulty: 'Extreme',
    reward: {
      cash: 0,
      respect: '+25% Respect',
      weapons: ['M4 Carbine', 'Thermal Vision Goggles', 'Experimental Jetpack', 'Minigun'],
      unlocks: ['The Jetpack', 'Green Goo mission', 'Verdant Meadows Asset Generation ($10,000/day)'],
    },
    summary: 'One of the most famous and thrilling missions in video game history. The Truth demands that Carl break into Area 69—the top-secret, heavily fortified military research base in the heart of Bone County—to steal a classified $60 million military project before 5:30 AM sunrise. Carl must infiltrate the surface perimeter, disable the surface SAM missile defense batteries, penetrate the underground research bunker via the blast doors or ventilation shaft, neutralize military scientists and armed guards in thermal vision darkness, and fly out of the facility using the experimental rocket Jetpack.',
    backgroundLore: 'Area 69 is San Andreas\' fictional counterpart to Area 51. The military is conducting covert black budget research on alien technology, advanced aerospace systems, and experimental weaponry under deep government secrecy.',
    keyObjectives: [
      'Infiltrate the restricted Area 69 military perimeter before 5:30 AM',
      'Avoid or shoot out the sweeping military searchlights to prevent alarm activation',
      'Shoot the vent cover to infiltrate the underground complex via the ventilation shaft',
      'Locate and access the security control room to disable the surface SAM missile sites',
      'Equip the Thermal Goggles and clear military guards in the research laboratories',
      'Retrieve the keycard from the chief scientist to access the subterranean launch bay',
      'Strapon the Experimental Jetpack and fly up the central silo shaft to escape',
      'Deliver the Jetpack to The Truth waiting atop the rock spire at Arco del Oeste',
    ],
    recommendedWeapons: ['sniper-rifle', 'silenced-9mm', 'm4-carbine', 'minigun'],
    proTips: [
      'Shoot the control tower searchlights with a silenced 9mm or sniper rifle from long range; if an alarm sounds, military guards will double in density.',
      'Grab the Minigun located inside the underground weapons lab storage room—it is one of the earliest accessible miniguns in the entire game.',
      'Use the Thermal Vision Goggles in the dark laboratory corridors to spot guards around corners and eliminate them before they can react.',
      'When flying the Jetpack out of the launch silo, ascend directly straight up; do not tilt forward or you will bump into the catwalks.',
    ],
    failConditions: [
      'Sunrise arrives (5:30 AM) before Carl penetrates the subterranean silo',
      'Carl is killed by military special forces or SAM missiles',
      'The Jetpack is destroyed',
    ],
    dialogueQuote: {
      speaker: 'The Truth',
      text: 'They\'re building a 60-million-dollar black project down there, man! The future of human consciousness! Go get it!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        caption: 'The imposing exterior fences, guard towers, and searchlights of Area 69.',
        tag: 'Restricted Facility',
        description: 'The top-secret military installation in Bone County under moonlight.'
      },
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        caption: 'Using Thermal Vision Goggles inside the subterranean laboratory corridors.',
        tag: 'Stealth Infiltration',
        description: 'Detecting military guards\' heat signatures through blast doors.'
      },
      {
        url: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=800&q=80',
        caption: 'The security control deck where the surface SAM missile batteries are overridden.',
        tag: 'Sabotage',
        description: 'Disabling anti-aircraft defenses so CJ can fly freely upon escape.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc2e0?auto=format&fit=crop&w=800&q=80',
        caption: 'The glowing Experimental Jetpack resting on the subterranean launch platform.',
        tag: 'The Black Project',
        description: 'The $60 million classified rocket propulsion belt in the blast silo.'
      },
      {
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        caption: 'CJ soaring over the desert mesas with twin rocket thrusters engaged.',
        tag: 'Escape',
        description: 'Hovering through the morning sky toward The Truth\'s rendezvous in Arco del Oeste.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Perimeter Approach',
        detail: 'Approach Area 69 from the southern dunes. Take out the perimeter spotlights with your sniper rifle to prevent the klaxon alarm from triggering.',
      },
      {
        stepNumber: 2,
        title: 'Vent Shaft Infiltration',
        detail: 'Run along the concrete bunker roof. Find the large metal ventilation shaft grate, shoot it with any firearm to break it, and drop down into the duct.',
      },
      {
        stepNumber: 3,
        title: 'Control Room & SAM Shutdown',
        detail: 'Fight through the locker rooms into the main security center. Walk onto the terminal marker to disable the surface SAM missile defense system.',
      },
      {
        stepNumber: 4,
        title: 'Lab Sweep & Lab Keycard',
        detail: 'Descend deeper toward the labs. Kill the armed guards and approach the shivering head scientist. He will drop his keycard. Pick it up to unlock the launch bay doors.',
        tacticalTip: 'Check the side armory room before the final staircase to pick up the Minigun and full armor.',
      },
      {
        stepNumber: 5,
        title: 'Jetpack Lift-off',
        detail: 'Walk into the Jetpack to strap it onto CJ\'s back. Hold the ascend key to rocket straight up out of the missile silo into the desert night, flying to The Truth\'s mountain marker.',
      }
    ]
  },

  // ==================== ACT V: LAS VENTURAS ====================
  {
    id: 'the-meat-business',
    title: 'The Meat Business',
    giver: 'Ken Rosenberg',
    giverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    act: 'Las Venturas',
    location: 'Sindacco Abattoir / Slaughterhouse, Las Venturas',
    difficulty: 'Medium',
    reward: {
      cash: 8000,
      respect: '+10% Respect',
      weapons: ['Combat Shotgun', 'Katana', 'SMG'],
      unlocks: ['Madd Dogg missions', 'Caligula\'s Casino storylines'],
    },
    summary: 'A nervous, neurotic Ken Rosenberg—fresh out of rehab and stuck between three warring Mafia families (Leone, Forelli, and Sindacco) managing Caligula\'s Casino—needs to prove his authority. Carl accompanies Ken to the Sindacco meat packing slaughterhouse to talk sense into Johnny Sindacco. However, Johnny recognizes Carl as the lunatic who tied him to the hood of a speeding car (in Fender Ketchup), suffers a catastrophic heart attack, and collapses. Johnny\'s furious mafia henchmen set the abattoir on fire and lock the exits. Carl must fight through waves of shotgun-wielding mobsters amidst hanging beef carcasses and burning freezer rooms to escort Ken safely out.',
    backgroundLore: 'Ken "Rosie" Rosenberg was Tommy Vercetti\'s lawyer in GTA Vice City (1986). After descending into cocaine addiction, he was exiled to Las Venturas to act as a neutral puppet administrator for the Liberty City mafia syndicates.',
    keyObjectives: [
      'Drive Ken Rosenberg to the Sindacco abattoir in Whitewood Estates',
      'Accompany Ken inside to the office for the meeting with Johnny Sindacco',
      'Survive the ambush as mobsters torch the building and open fire',
      'Clear rooms of mobsters using hanging meat carcasses as bulletproof cover',
      'Extinguish burning obstacles using the fire extinguisher in the freezer room',
      'Protect Ken Rosenberg\'s health bar from shotgun-wielding mafia goons',
      'Escort Ken back to the Caligula\'s Palace casino on The Strip',
    ],
    recommendedWeapons: ['combat-shotgun', 'm4-carbine', 'smg-mp5'],
    proTips: [
      'The hanging beef carcasses absorb 100% of enemy bullet damage; use them as moving shields while advancing across the processing floor.',
      'Grab the fire extinguisher inside the freezer to put out burning doors, but also note it can blind charging mobsters momentarily.',
      'Watch Ken\'s health gauge closely; if mobsters flank behind your position, immediately turn back to defend him.',
    ],
    failConditions: [
      'Ken Rosenberg is killed by mobsters or trapped in flames',
      'Carl is killed inside the slaughterhouse',
      'Ken\'s getaway car is destroyed',
    ],
    dialogueQuote: {
      speaker: 'Ken Rosenberg',
      text: 'They\'re gonna turn me into kosher salami, Tommy! I mean Carl! Just like old times, baby!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
        caption: 'The blood-stained Sindacco meatpacking slaughterhouse in Las Venturas.',
        tag: 'Abattoir',
        description: 'The industrial meat processing plant where the deadly mafia shootout occurs.'
      },
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        caption: 'Using heavy hanging beef carcasses as bulletproof cover against automatic fire.',
        tag: 'Tactical Cover',
        description: 'Carl crouching behind chilled meat tracks while returning fire with a shotgun.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc2e0?auto=format&fit=crop&w=800&q=80',
        caption: 'Flames spreading across the freezer room as mobsters barricade the exits.',
        tag: 'Hazard',
        description: 'Carl using a chemical fire extinguisher to clear an evacuation path for Ken.'
      },
      {
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        caption: 'Ken Rosenberg clutching his head in a panic amidst the crossfire.',
        tag: 'VIP Escort',
        description: 'Protecting the frantic lawyer as mafia reinforcements storm the shipping docks.'
      },
      {
        url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
        caption: 'Returning to the glittering neon skyline of Caligula\'s Palace on The Strip.',
        tag: 'Safe Return',
        description: 'Delivering Ken safely back to his casino penthouse office.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Drive to the Abattoir',
        detail: 'Pick up Ken outside Caligula\'s and drive northwest to Whitewood Estates. Enter the slaughterhouse lobby.',
      },
      {
        stepNumber: 2,
        title: 'The Ambush Erupts',
        detail: 'Johnny Sindacco collapses from shock; his goons pull shotguns and toss Molotovs. Immediately take cover behind the meat hook racks.',
      },
      {
        stepNumber: 3,
        title: 'Clearing the Processing Halls',
        detail: 'Advance room by room. Peek around corners with the Combat Shotgun or M4. Keep Ken right behind you.',
      },
      {
        stepNumber: 4,
        title: 'Extinguish the Burning Exit',
        detail: 'In the meat freezer, flames block the doorway. Grab the fire extinguisher and spray the base of the fire until path clears.',
      },
      {
        stepNumber: 5,
        title: 'Courtyard Clearance & Return',
        detail: 'Kill the remaining 4 mobsters in the loading bay. Get in Ken\'s car and drive him back to Caligula\'s Casino on The Strip.',
      }
    ]
  },
  {
    id: 'freefall',
    title: 'Freefall',
    giver: 'Salvatore Leone',
    giverAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    act: 'Las Venturas',
    location: 'Las Venturas Airport / High Altitude Sky',
    difficulty: 'Extreme',
    reward: {
      cash: 15000,
      respect: '+15% Respect',
      weapons: ['SMG', 'Shotgun'],
      unlocks: ['Saint Mark\'s Bistro mission', 'Breaking the Bank heist setup'],
    },
    summary: 'One of the most challenging aerial stunts in gaming history. Don Salvatore Leone learns that a plane carrying a deadly team of Forelli mafia hitmen is en route to Las Venturas to assassinate him. Carl is tasked with stealing an ancient, slow propeller-driven Dodo aircraft from Las Venturas Airport, flying far out over the Pacific Ocean, climbing to extreme high altitude, intercepting the incoming high-speed Forelli private jet, performing a mid-air 180-degree dive to match its velocity, and leaping directly through the corona ring into the jetliner door. Inside the cabin, Carl eliminates all four Forelli hitmen and the pilot, taking control of the jet to land safely back in Las Venturas.',
    backgroundLore: 'Salvatore Leone—the ruthless Don of the Leone crime family from GTA III—is deeply paranoid about Forelli rivals invading his Las Venturas racket. Carl proves himself the ultimate fixer by pulling off impossible Hollywood-tier stunts.',
    keyObjectives: [
      'Drive to Las Venturas Airport and board the single-engine Dodo plane',
      'Take off and fly due west far out over the open ocean',
      'Gain maximum altitude before reaching the incoming Forelli radar blip',
      'Spot the oncoming high-speed Shamal jet above you',
      'Perform a tight banked U-turn and dive down into the slipstream of the jet',
      'Fly directly through the glowing corona ring located behind the jet\'s tail',
      'Survive the close-quarters cabin shootout with four Forelli hitmen',
      'Execute the pilot and land the executive jet on the Las Venturas runway',
    ],
    recommendedWeapons: ['smg-mp5', 'combat-shotgun', 'desert-eagle'],
    proTips: [
      'Altitude is everything: start pitching up immediately after takeoff. If you are below the Forelli jet when it appears on radar, you will NEVER catch up to it in the slow Dodo.',
      'When you see the Forelli jet crossing your screen, pitch into a steep banked dive to turn around instantly while trading altitude for crucial speed.',
      'Inside the plane, crouch behind the cabin divider immediately—the Forelli hitmen have rapid shotguns and SMGs that can shred your health in one burst.',
    ],
    failConditions: [
      'The Forelli jet reaches Las Venturas airspace before CJ intercepts it',
      'CJ crashes the Dodo into the ocean or misses the corona',
      'CJ is killed inside the jetliner cabin',
      'CJ crashes the landing at Las Venturas Airport',
    ],
    dialogueQuote: {
      speaker: 'Salvatore Leone',
      text: 'Those Forelli scumbags are flying in to hit me! Get up there and make sure that plane never lands!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
        caption: 'The single-engine Dodo aircraft ready for takeoff on the Las Venturas runway.',
        tag: 'Aircraft',
        description: 'The slow propeller plane CJ must push to its mechanical limits.'
      },
      {
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        caption: 'Climbing through dense cloud banks at high altitude over the Pacific Ocean.',
        tag: 'High Altitude',
        description: 'Gaining critical altitude to intercept the oncoming mafia jet.'
      },
      {
        url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
        caption: 'Diving into the slipstream of the incoming Forelli private jetliner.',
        tag: 'Mid-Air Stunt',
        description: 'Aligning the Dodo with the glowing corona ring just above the jet\'s tail.'
      },
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        caption: 'Fierce gun battle inside the cramped luxury jet cabin.',
        tag: 'Close Quarters',
        description: 'Carl clearing Forelli mafia hitmen among leather passenger seats.'
      },
      {
        url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
        caption: 'Smoothly touching down the captured Shamal jet in Las Venturas.',
        tag: 'Mission Complete',
        description: 'Taxing into the hangar to report victory to Don Salvatore Leone.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Takeoff & Immediate Climb',
        detail: 'Board the Dodo at LV Airport. Take off and steer west out over the water. Keep the nose pulled up continuously to climb into the cloud ceiling.',
      },
      {
        stepNumber: 2,
        title: 'The Interception Point',
        detail: 'Watch your radar. The Forelli jet will appear as a triangle marker. Ensure your altitude is higher than or level with the marker.',
      },
      {
        stepNumber: 3,
        title: 'The 180 Dive & Corona Catch',
        detail: 'As the jet passes slightly under you, bank hard left, throttle up, and dive. Follow the jet\'s tail smoke directly into the red corona ring.',
        warning: 'Do not pull up too early or the jet\'s jet-wash will blow the Dodo out of control.',
      },
      {
        stepNumber: 4,
        title: 'Cabin Shootout',
        detail: 'A cutscene shows CJ leaping onto the jet and bursting through the door. Immediately crouch. Peek and fire your Combat Shotgun to eliminate all 4 Forelli mobsters.',
      },
      {
        stepNumber: 5,
        title: 'Take the Controls & Land',
        detail: 'Kill the pilot in the cockpit. CJ takes the yoke. Fly back to Las Venturas Airport, lower your landing gear, and touch down smoothly on the main runway.',
      }
    ]
  },

  // ==================== ACT VI: RETURN TO LOS SANTOS ====================
  {
    id: 'riot',
    title: 'Riot',
    giver: 'Carl Johnson',
    giverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    act: 'Return to Los Santos',
    location: 'Mulholland / Ganton, Los Santos',
    difficulty: 'Medium',
    reward: {
      cash: 0,
      respect: 'Turf Wars unlocked',
      weapons: ['None (City is armed with weapons)'],
      unlocks: ['Los Desperados mission', 'Full Gang Turf Warfare mechanic across LS'],
    },
    summary: 'The trial of corrupt C.R.A.S.H. Officer Frank Tenpenny reaches its verdict. Despite overwhelming evidence of murder, racketeering, narcotics distribution, and brutality, the court acquits Tenpenny of all charges. The verdict triggers catastrophic civil unrest across Los Santos, mirroring the 1992 real-world LA riots. Buildings burn, citizens loot electronic appliances from storefronts, police cars are flipped, and grandmother pedestrians carry shotguns. Carl must escort his brother Sweet from Madd Dogg\'s Mulholland mansion back down into the chaotic, burning streets of Ganton to protect Grove Street from looters and rival gangs.',
    backgroundLore: 'Based directly on the April 1992 Los Santos/Los Angeles riots following the Rodney King verdict. The atmosphere captures the visceral breakdown of social order, with smoky orange skies, rampant looting, and chaotic neighborhood violence.',
    keyObjectives: [
      'Watch the shocking television news broadcast of Tenpenny\'s acquittal',
      'Leave Madd Dogg\'s Mulholland mansion and enter a vehicle with Sweet',
      'Navigate through the burning city streets while avoiding rioters and flaming vehicles',
      'Dodge Molotov cocktails, pedestrian RPGs, and chaotic crossfire',
      'Reach the safety of the Grove Street cul-de-sac in Ganton to secure the neighborhood',
    ],
    recommendedWeapons: ['m4-carbine', 'combat-shotgun', 'sniper-rifle'],
    proTips: [
      'Do not get out of your vehicle during the drive; armed rioters carry grenades, shotguns, and Molotovs that will instantly target you.',
      'Take the northern highway or Los Santos flood canal to avoid downtown intersections clogged with burning car pileups.',
      'Avoid running over pedestrians holding Molotov cocktails; their dropped explosives will detonate and set your vehicle ablaze.',
    ],
    failConditions: [
      'Sweet is killed by rioters',
      'Carl\'s vehicle explodes during the journey',
      'Carl is killed by hostile civilians',
    ],
    dialogueQuote: {
      speaker: 'Sweet Johnson',
      text: 'Tenpenny walked! Justice in this city is a fucking joke! Look at this, man—the whole city is tearing itself apart!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        caption: 'The sky glowing an apocalyptic orange as riots consume Los Santos.',
        tag: 'Atmosphere',
        description: 'Smoke billowing from downtown high-rises and storefronts following the court verdict.'
      },
      {
        url: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80',
        caption: 'Civilians carrying stolen television sets and appliances through smoky streets.',
        tag: 'Civil Unrest',
        description: 'Complete breakdown of civic order as citizens loot commercial districts.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc2e0?auto=format&fit=crop&w=800&q=80',
        caption: 'Molotov cocktails exploding on police cruisers and city buses.',
        tag: 'Street Violence',
        description: 'Rioters clashing with overwhelmed law enforcement at intersections.'
      },
      {
        url: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=800&q=80',
        caption: 'Carl and Sweet driving defensively through burning roadblocks.',
        tag: 'Journey',
        description: 'Maneuvering around flaming vehicle wrecks on the journey down to Ganton.'
      },
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        caption: 'Arrival at the fortified Grove Street cul-de-sac amidst the chaos.',
        tag: 'Homefront',
        description: 'Sweet and Carl standing guard outside the Johnson family home.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'The Courtroom Verdict',
        detail: 'Watch the television news cutscene in Madd Dogg\'s mansion. The district attorney announces the dismissal of all charges against Frank Tenpenny.',
      },
      {
        stepNumber: 2,
        title: 'Mount Up with Sweet',
        detail: 'Head outside to the driveway. Grab a durable four-door vehicle or SUV with Sweet in the passenger seat.',
      },
      {
        stepNumber: 3,
        title: 'Navigate Through Chaos',
        detail: 'Follow the GPS route south toward Ganton. Avoid congested downtown streets; stay on high-speed bypasses or drive through the concrete flood canal.',
        warning: 'Hostile pedestrians will fire rocket launchers or throw Molotovs at your car if you slow down.',
      },
      {
        stepNumber: 4,
        title: 'Secure Grove Street',
        detail: 'Pull into the Grove Street cul-de-sac. Sweet rallies the remaining neighborhood homies to stand guard over the cul-de-sac.',
      }
    ]
  },
  {
    id: 'end-of-the-line',
    title: 'End of the Line',
    giver: 'Sweet Johnson',
    giverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    act: 'Return to Los Santos',
    location: 'Big Smoke\'s Crack Fortress, East Los Santos',
    difficulty: 'Extreme',
    reward: {
      cash: 250000,
      respect: '+100% Grove Street Respect (Maxed)',
      weapons: ['SWAT Water Tank', 'Full Heavy Weapons Arsenal'],
      unlocks: ['100% Story Completion', 'Infinite Sprint & Max Respect', 'Rockstar Credits'],
    },
    summary: 'The grand finale of Grand Theft Auto: San Andreas. Carl and Sweet drive to Big Smoke\'s heavily fortified four-story crack fortress in East Los Santos. Carl steals an armored police SWAT water-cannon tank, smashes through the reinforced concrete fortress wall, and fights his way up four floors packed with Russian Mafia, San Fierro Rifa, and Ballas cartel soldiers. On the penthouse floor, Carl faces Big Smoke in a bulletproof vest. After mortally wounding Smoke, Officer Frank Tenpenny emerges, robs Smoke\'s safe of drug money, sets the entire building on fire, and flees. Carl must navigate down the burning fortress using a fire extinguisher and night-vision goggles, escape seconds before detonation, and pursue Tenpenny\'s runaway firetruck through the rioting streets of Los Santos until Tenpenny crashes off the Grove Street bridge to his death.',
    backgroundLore: 'The culmination of Carl\'s entire odyssey. Every villain, every betrayal, and every corrupt institutional power collides in this multi-stage showdown. Big Smoke dies acknowledging that greed and hubris consumed his soul ("I got caught up in the money, the power..."), while Tenpenny dies powerless on the very pavement of Grove Street.',
    keyObjectives: [
      'Take over at least 35% of gang turf in Los Santos to reveal Smoke\'s fortress location',
      'Drive with Sweet to Big Smoke\'s Crack Fortress in East Los Santos',
      'Hijack the armored SWAT water tank from the riot barricade',
      'Ram the SWAT tank through the reinforced fortress wall to breach the interior',
      'Battle through Floor 1 (Security), Floor 2 (Drug Processing), and Floor 3 (Lounge)',
      'Defeat Big Smoke in the dark penthouse shootout using armor and heavy firepower',
      'Equip Night Vision / Thermal Goggles and a fire extinguisher to escape the 7-minute burning inferno',
      'Leap from the exploding building into Sweet\'s convertible car',
      'Catch Sweet as he dangles from Tenpenny\'s runaway firetruck ladder',
      'Perform drive-by shooting against pursuing Vagos, Ballas, and police cruisers until Tenpenny crashes',
    ],
    recommendedWeapons: ['m4-carbine', 'combat-shotgun', 'minigun', 'desert-eagle', 'flamethrower'],
    proTips: [
      'Bring maximum Minigun ammunition (or M4) and full Body Armor before entering the fortress; Floor 2 is packed with over 30 enemies in tight crossfire positions.',
      'During the Big Smoke penthouse fight, shoot the emergency generator lights or equip Thermal Goggles to see Smoke clearly in the dark.',
      'Keep your fire extinguisher equipped on the descent; extinguishing doorway fires grants valuable health pickups.',
      'During the final firetruck chase, focus your gunfire on the pursuing police cars and Vagos motorcycles rather than the firetruck itself.',
    ],
    failConditions: [
      'Carl dies inside the crack fortress or during the burning building escape',
      'The 7-minute countdown expires before Carl evacuates the fortress',
      'Sweet falls from the firetruck ladder or Sweet\'s car is destroyed',
      'Officer Tenpenny escapes in the firetruck',
    ],
    dialogueQuote: {
      speaker: 'Big Smoke',
      text: 'When I\'m gone, everyone gonna remember my name... Big Smoke!',
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
        caption: 'Breaching the concrete wall of Big Smoke\'s crack fortress with the SWAT tank.',
        tag: 'The Breach',
        description: 'Ramming the armored vehicle through the fortified gates in East Los Santos.'
      },
      {
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        caption: 'Fierce floor-by-floor warfare against Russian mafia and Ballas drug pushers.',
        tag: 'Fortress Assault',
        description: 'Carl fighting up the stairwells amidst chemical smoke and industrial narcotics equipment.'
      },
      {
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
        caption: 'The dramatic penthouse confrontation and shootout with Big Smoke.',
        tag: 'Showdown',
        description: 'Smoke wearing heavy body armor firing his combat shotgun in the darkened luxury lounge.'
      },
      {
        url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc2e0?auto=format&fit=crop&w=800&q=80',
        caption: 'Escaping the blazing 4-story building using a fire extinguisher as time ticks down.',
        tag: 'Inferno Escape',
        description: 'Putting out wall-to-wall fires while fighting off panic-stricken guards in Night Vision.'
      },
      {
        url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
        caption: 'The final firetruck pursuit through the burning ruins of Los Santos.',
        tag: 'Epic Climax',
        description: 'Sweet hanging onto the ladder while Carl steers alongside and blasts Tenpenny\'s escort.'
      }
    ],
    walkthroughSteps: [
      {
        stepNumber: 1,
        title: 'Fortress Breach with the SWAT Tank',
        detail: 'Drive with Sweet to the perimeter. Steal the SWAT water-cannon vehicle from the riot police barricade. Accelerate directly into the fortress wall to smash an entry hole.',
      },
      {
        stepNumber: 2,
        title: 'Ascend the 3 Security Floors',
        detail: 'Clear Floor 1 (Security checkpoints), Floor 2 (Drug packaging labs), and Floor 3 (Heavy lounge guards). Use the Combat Shotgun or M4 for quick hallway clearing.',
        tacticalTip: 'Pick up body armor and health hearts located in the break rooms on each floor before climbing the stairs.',
      },
      {
        stepNumber: 3,
        title: 'Boss Fight: Big Smoke',
        detail: 'Enter the penthouse. Smoke cuts the lights. Equip Thermal Goggles or fire in controlled bursts at his muzzle flash. Smoke has massive health due to body armor; keep up sustained fire until he falls.',
      },
      {
        stepNumber: 4,
        title: 'Tenpenny & The 7-Minute Inferno',
        detail: 'Tenpenny steals the cash, shoots the generators, and sets the floor ablaze. You have 7 minutes to descend. Equip Night Vision Goggles and spray your fire extinguisher to clear doorways.',
      },
      {
        stepNumber: 5,
        title: 'The Firetruck Pursuit & Grand Finale',
        detail: 'Exit the building right as it explodes. Tenpenny speeds away in a firetruck; Sweet leaps and clings to the rear ladder. Drive beneath Sweet to catch him when he loses grip, then take the passenger seat to shoot down pursuing enemies until Tenpenny crashes off the Grove Street overpass.',
      }
    ]
  }
];

export const RADIO_STATIONS: { [key: string]: string } = {
  'Radio Los Santos': 'West Coast Hip Hop (2Pac, Dr. Dre, Snoop Dogg, Ice Cube, Eazy-E)',
  'K-DST': 'Classic Rock (The Who, Rod Stewart, Boston, Creedence Clearwater Revival)',
  'Radio X': 'Modern Rock / Grunge (Soundgarden, Guns N\' Roses, Rage Against the Machine)',
  'Bounce FM': 'Funk / Disco (Rick James, Kool & the Gang, Ohio Players, The Gap Band)',
  'Playback FM': 'East Coast Golden Age Hip Hop (Public Enemy, Eric B. & Rakim, Slick Rick)',
  'K-Rose': 'Country / Western (Willie Nelson, Patsy Cline, Johnny Cash, Eddie Rabbitt)',
  'Master Sounds 98.3': 'Rare Groove / Soul (James Brown, Charles Wright, Maceo & the Macks)'
};
