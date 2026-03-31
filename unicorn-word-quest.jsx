import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════
// GAME DATABASE — Replace this entire object to refresh content
// Each puzzle has "clues" array: [{emoji, label}]
// Clues reveal one-by-one. The answer connects ALL clues.
// For fillblank type: also has sentence with blank.
// ═══════════════════════════════════════════════════════════════
const GAME_DATABASE = {
  puzzles: [
    // ⭐ STAR LEVEL
    { id:1, word:"MAGIC", difficulty:"star", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🪄",label:"A Wand"},{emoji:"✨",label:"Sparkles"},{emoji:"🎩",label:"A Top Hat"},{emoji:"🐇",label:"A Rabbit"}],
      hint:"Something a wizard does", sentence:"The wizard performed amazing _____ at the show." },
    { id:2, word:"CROWN", difficulty:"star", theme:"fantasy", type:"4pics",
      clues:[{emoji:"👑",label:"A Golden Ring"},{emoji:"👸",label:"A Princess"},{emoji:"🏰",label:"A Castle"},{emoji:"💎",label:"A Jewel"}],
      hint:"A queen wears this on her head", sentence:"The princess placed the golden _____ on her head." },
    { id:3, word:"CASTLE", difficulty:"star", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🏰",label:"A Big Building"},{emoji:"👸",label:"A Princess"},{emoji:"🗝️",label:"A Key"},{emoji:"🧱",label:"Stone Walls"}],
      hint:"Where a princess lives", sentence:"The princess lives in a beautiful _____ on the hill." },
    { id:4, word:"FAIRY", difficulty:"star", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🧚",label:"Tiny Wings"},{emoji:"✨",label:"Magic Dust"},{emoji:"🌸",label:"A Flower"},{emoji:"🦋",label:"A Butterfly"}],
      hint:"A tiny magical creature with wings", sentence:"A little _____ sprinkled dust on the flowers." },
    { id:5, word:"WISH", difficulty:"star", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"⭐",label:"A Star"},{emoji:"🌠",label:"Shooting Star"},{emoji:"😊",label:"A Hopeful Face"},{emoji:"🕯️",label:"Birthday Candles"}],
      hint:"What you make on a shooting star", sentence:"She closed her eyes and made a _____." },
    { id:6, word:"DRAGON", difficulty:"star", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🐉",label:"A Scaly Beast"},{emoji:"🔥",label:"Fire"},{emoji:"🥚",label:"A Big Egg"},{emoji:"🗡️",label:"A Sword"}],
      hint:"A big creature that breathes fire", sentence:"The friendly _____ helped the knight cross the river." },
    { id:7, word:"SPELL", difficulty:"star", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🪄",label:"A Wand"},{emoji:"📖",label:"An Old Book"},{emoji:"🧙",label:"A Witch"},{emoji:"💫",label:"A Flash of Light"}],
      hint:"Magic words a witch says", sentence:"The witch read a _____ from her old book." },
    { id:8, word:"WINGS", difficulty:"star", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🦅",label:"An Eagle"},{emoji:"🧚",label:"A Fairy"},{emoji:"🦋",label:"A Butterfly"},{emoji:"🐝",label:"A Bee"}],
      hint:"These help you fly", sentence:"The unicorn spread its beautiful _____ and flew away." },
    { id:9, word:"STAR", difficulty:"star", theme:"fantasy", type:"4pics",
      clues:[{emoji:"⭐",label:"Something Bright"},{emoji:"🌟",label:"A Twinkle"},{emoji:"🌙",label:"The Night Sky"},{emoji:"🔭",label:"A Telescope"}],
      hint:"It twinkles in the night sky", sentence:"She saw a bright _____ shining above the castle." },
    { id:10, word:"RAINBOW", difficulty:"star", theme:"nature", type:"4pics",
      clues:[{emoji:"🌈",label:"Many Colors"},{emoji:"☀️",label:"The Sun"},{emoji:"🌧️",label:"Rain"},{emoji:"🎨",label:"A Palette"}],
      hint:"Colorful arc in the sky after rain", sentence:"After the storm, a beautiful _____ appeared in the sky." },
    { id:11, word:"FLOWER", difficulty:"star", theme:"nature", type:"4pics",
      clues:[{emoji:"🌸",label:"Pink Petals"},{emoji:"🌺",label:"Something Red"},{emoji:"🌻",label:"A Sunflower"},{emoji:"🌷",label:"A Tulip"}],
      hint:"It grows in a garden and smells nice", sentence:"She picked a pretty _____ for her mother." },
    { id:12, word:"BUTTERFLY", difficulty:"star", theme:"nature", type:"fillblank",
      clues:[{emoji:"🦋",label:"Colorful Wings"},{emoji:"🌸",label:"A Flower"},{emoji:"🐛",label:"A Caterpillar"},{emoji:"🌿",label:"A Garden"}],
      hint:"A colorful insect with pretty wings", sentence:"A purple _____ landed softly on the rose." },
    { id:13, word:"OCEAN", difficulty:"star", theme:"nature", type:"4pics",
      clues:[{emoji:"🌊",label:"Big Waves"},{emoji:"🐚",label:"A Shell"},{emoji:"🐬",label:"A Dolphin"},{emoji:"⛵",label:"A Sailboat"}],
      hint:"A very large body of water", sentence:"The dolphins played happily in the _____." },
    { id:14, word:"NEST", difficulty:"star", theme:"nature", type:"fillblank",
      clues:[{emoji:"🐦",label:"A Bird"},{emoji:"🥚",label:"Eggs"},{emoji:"🌳",label:"A Tree"},{emoji:"🪺",label:"Twigs & Straw"}],
      hint:"A bird's home in a tree", sentence:"The mother bird built a warm _____ for her babies." },
    { id:15, word:"KITTEN", difficulty:"star", theme:"nature", type:"4pics",
      clues:[{emoji:"🐱",label:"A Cat Face"},{emoji:"🧶",label:"A Ball of Yarn"},{emoji:"🥛",label:"A Bowl of Milk"},{emoji:"🐾",label:"Tiny Paws"}],
      hint:"A baby cat", sentence:"The little _____ played with a ball of yarn." },
    { id:16, word:"FOREST", difficulty:"star", theme:"nature", type:"fillblank",
      clues:[{emoji:"🌲",label:"Tall Trees"},{emoji:"🦊",label:"A Fox"},{emoji:"🍄",label:"A Mushroom"},{emoji:"🌿",label:"Green Leaves"}],
      hint:"A place with many trees", sentence:"The fox ran quickly through the dark _____." },
    { id:17, word:"PUPPY", difficulty:"star", theme:"nature", type:"4pics",
      clues:[{emoji:"🐶",label:"A Dog Face"},{emoji:"🦴",label:"A Bone"},{emoji:"🎾",label:"A Tennis Ball"},{emoji:"🐾",label:"Paw Prints"}],
      hint:"A baby dog", sentence:"The _____ wagged its tail when it saw the treat." },
    { id:18, word:"GARDEN", difficulty:"star", theme:"nature", type:"fillblank",
      clues:[{emoji:"🌻",label:"Sunflowers"},{emoji:"🪴",label:"A Plant Pot"},{emoji:"🦋",label:"Butterflies"},{emoji:"🌱",label:"Seeds Growing"}],
      hint:"Where you grow flowers and vegetables", sentence:"Grandma planted tomatoes in her _____." },
    { id:19, word:"HAPPY", difficulty:"star", theme:"emotions", type:"4pics",
      clues:[{emoji:"😊",label:"A Smiling Face"},{emoji:"🎉",label:"A Party"},{emoji:"🎂",label:"A Birthday Cake"},{emoji:"🎁",label:"A Present"}],
      hint:"How you feel on your birthday", sentence:"She was so _____ when she opened her present!" },
    { id:20, word:"BRAVE", difficulty:"star", theme:"emotions", type:"fillblank",
      clues:[{emoji:"🦁",label:"A Lion"},{emoji:"💪",label:"Strong Muscles"},{emoji:"🛡️",label:"A Shield"},{emoji:"⭐",label:"A Gold Star"}],
      hint:"Not scared, full of courage", sentence:"The _____ girl climbed to the top of the tree." },
    { id:21, word:"LOVE", difficulty:"star", theme:"emotions", type:"4pics",
      clues:[{emoji:"❤️",label:"A Red Heart"},{emoji:"🫂",label:"A Big Hug"},{emoji:"💕",label:"Two Hearts"},{emoji:"👨‍👩‍👧",label:"A Family"}],
      hint:"A warm feeling for family and friends", sentence:"I _____ my family more than anything." },
    { id:22, word:"SMILE", difficulty:"star", theme:"emotions", type:"4pics",
      clues:[{emoji:"😊",label:"A Happy Face"},{emoji:"📸",label:"Say Cheese!"},{emoji:"🪞",label:"A Mirror"},{emoji:"😁",label:"Showing Teeth"}],
      hint:"What your mouth does when you're happy", sentence:"Her bright _____ made everyone feel welcome." },
    { id:23, word:"KIND", difficulty:"star", theme:"emotions", type:"fillblank",
      clues:[{emoji:"🤝",label:"Shaking Hands"},{emoji:"💝",label:"A Gift of Love"},{emoji:"🤗",label:"A Warm Welcome"},{emoji:"🍪",label:"Sharing a Cookie"}],
      hint:"Being nice and caring to others", sentence:"It was very _____ of you to share your lunch." },
    { id:24, word:"SCARED", difficulty:"star", theme:"emotions", type:"4pics",
      clues:[{emoji:"😨",label:"A Frightened Face"},{emoji:"👻",label:"A Ghost"},{emoji:"🌑",label:"Darkness"},{emoji:"🕷️",label:"A Spider"}],
      hint:"How you feel when something frightens you", sentence:"The loud thunder made the puppy feel _____." },
    { id:25, word:"BOOK", difficulty:"star", theme:"everyday", type:"4pics",
      clues:[{emoji:"📖",label:"Open Pages"},{emoji:"📚",label:"A Stack"},{emoji:"🔖",label:"A Bookmark"},{emoji:"📕",label:"A Red Cover"}],
      hint:"You read this for stories", sentence:"She read a _____ about a unicorn every night." },
    { id:26, word:"FRIEND", difficulty:"star", theme:"everyday", type:"fillblank",
      clues:[{emoji:"👧",label:"Another Girl"},{emoji:"🤝",label:"Holding Hands"},{emoji:"😂",label:"Laughing Together"},{emoji:"💌",label:"A Nice Note"}],
      hint:"Someone you play and laugh with", sentence:"My best _____ and I love to draw together." },
    { id:27, word:"SCHOOL", difficulty:"star", theme:"everyday", type:"4pics",
      clues:[{emoji:"🏫",label:"A Building with a Bell"},{emoji:"📝",label:"A Pencil & Paper"},{emoji:"🎒",label:"A Backpack"},{emoji:"👩‍🏫",label:"A Teacher"}],
      hint:"Where you go to learn every day", sentence:"I learn new things at _____ every day." },
    { id:28, word:"MUSIC", difficulty:"star", theme:"everyday", type:"4pics",
      clues:[{emoji:"🎵",label:"Musical Notes"},{emoji:"🎸",label:"A Guitar"},{emoji:"🎤",label:"A Microphone"},{emoji:"🎶",label:"A Melody"}],
      hint:"Sounds and songs you listen to", sentence:"She loves dancing to her favourite _____." },
    { id:29, word:"DRAW", difficulty:"star", theme:"everyday", type:"fillblank",
      clues:[{emoji:"✏️",label:"A Pencil"},{emoji:"🎨",label:"Colors"},{emoji:"📄",label:"A Blank Paper"},{emoji:"🖼️",label:"A Picture"}],
      hint:"Making pictures with pencils or crayons", sentence:"I like to _____ pictures of unicorns." },
    { id:30, word:"DREAM", difficulty:"star", theme:"everyday", type:"4pics",
      clues:[{emoji:"😴",label:"Sleeping"},{emoji:"💭",label:"A Thought Bubble"},{emoji:"🌙",label:"Nighttime"},{emoji:"☁️",label:"Fluffy Clouds"}],
      hint:"Stories in your head when you sleep", sentence:"Last night I had a _____ about flying." },
    { id:31, word:"STORY", difficulty:"star", theme:"everyday", type:"fillblank",
      clues:[{emoji:"📖",label:"An Open Book"},{emoji:"👸",label:"A Princess"},{emoji:"🐉",label:"A Dragon"},{emoji:"🏰",label:"A Castle"}],
      hint:"A tale with characters and adventures", sentence:"Daddy reads me a bedtime _____ every night." },
    { id:32, word:"PAINT", difficulty:"star", theme:"everyday", type:"4pics",
      clues:[{emoji:"🎨",label:"A Color Palette"},{emoji:"🖌️",label:"A Brush"},{emoji:"🖼️",label:"A Canvas"},{emoji:"🌈",label:"Rainbow Colors"}],
      hint:"Using colors to make art", sentence:"Let's _____ the sky purple and pink!" },
    { id:33, word:"DANCE", difficulty:"star", theme:"everyday", type:"fillblank",
      clues:[{emoji:"💃",label:"A Dancer"},{emoji:"🎵",label:"Music Playing"},{emoji:"👯",label:"Moving Together"},{emoji:"🩰",label:"Ballet Shoes"}],
      hint:"Moving your body to music", sentence:"She loves to _____ when her favourite K-pop song plays." },
    { id:34, word:"TEACHER", difficulty:"star", theme:"everyday", type:"4pics",
      clues:[{emoji:"👩‍🏫",label:"A Person at a Board"},{emoji:"📝",label:"Homework"},{emoji:"🏫",label:"A Classroom"},{emoji:"📖",label:"A Lesson Book"}],
      hint:"A person who helps you learn at school", sentence:"My _____ helped me read a difficult word today." },

    // 🌙 MOON LEVEL
    { id:35, word:"ENCHANTED", difficulty:"moon", theme:"fantasy", type:"4pics",
      clues:[{emoji:"✨",label:"Glowing Sparkles"},{emoji:"🏰",label:"A Fairy-tale Castle"},{emoji:"🌹",label:"A Magic Rose"},{emoji:"🪞",label:"An Enchanted Mirror"}],
      hint:"Under a magical spell", sentence:"They entered an _____ forest where the trees could talk." },
    { id:36, word:"QUEST", difficulty:"moon", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🗺️",label:"A Treasure Map"},{emoji:"⚔️",label:"A Sword"},{emoji:"🏔️",label:"A Faraway Mountain"},{emoji:"🦸",label:"A Hero"}],
      hint:"A long journey to find something special", sentence:"The knight went on a _____ to find the golden key." },
    { id:37, word:"TREASURE", difficulty:"moon", theme:"fantasy", type:"4pics",
      clues:[{emoji:"💎",label:"Shiny Gems"},{emoji:"🗝️",label:"A Golden Key"},{emoji:"🗺️",label:"A Map with X"},{emoji:"📦",label:"A Locked Chest"}],
      hint:"Valuable things hidden away", sentence:"They found a chest full of _____ inside the cave." },
    { id:38, word:"INVISIBLE", difficulty:"moon", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"👀",label:"Eyes Searching"},{emoji:"❓",label:"Where Did It Go?"},{emoji:"🫥",label:"A Fading Person"},{emoji:"👻",label:"See-Through"}],
      hint:"Cannot be seen", sentence:"The cloak made the princess completely _____." },
    { id:39, word:"POTION", difficulty:"moon", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🧪",label:"A Bubbling Flask"},{emoji:"🫧",label:"Magical Bubbles"},{emoji:"🧙",label:"A Wizard"},{emoji:"💜",label:"Purple Liquid"}],
      hint:"A magical liquid you drink", sentence:"The witch brewed a purple _____ in her cauldron." },
    { id:40, word:"KINGDOM", difficulty:"moon", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🏰",label:"A Grand Castle"},{emoji:"👑",label:"A Royal Crown"},{emoji:"🗺️",label:"A Land"},{emoji:"👸",label:"A Queen"}],
      hint:"The land ruled by a king or queen", sentence:"Elsa ruled over a beautiful icy _____." },
    { id:41, word:"SHIELD", difficulty:"moon", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🛡️",label:"Protection"},{emoji:"⚔️",label:"A Battle"},{emoji:"🤺",label:"A Fighter"},{emoji:"🏰",label:"Defending a Castle"}],
      hint:"Protects you in battle", sentence:"The knight raised his _____ to block the arrow." },
    { id:42, word:"ANCIENT", difficulty:"moon", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🏛️",label:"Old Ruins"},{emoji:"📜",label:"A Dusty Scroll"},{emoji:"🦕",label:"Dinosaur Bones"},{emoji:"🕰️",label:"Long Ago"}],
      hint:"Very very old", sentence:"They discovered an _____ map hidden under the floor." },
    { id:43, word:"LEGEND", difficulty:"moon", theme:"fantasy", type:"4pics",
      clues:[{emoji:"📜",label:"An Old Story"},{emoji:"🐉",label:"A Great Dragon"},{emoji:"🗡️",label:"A Hero's Sword"},{emoji:"👴",label:"A Wise Elder"}],
      hint:"A famous old story passed down through time", sentence:"The _____ says a unicorn visits the lake every full moon." },
    { id:44, word:"BLOSSOM", difficulty:"moon", theme:"nature", type:"4pics",
      clues:[{emoji:"🌸",label:"Pink Petals"},{emoji:"🌳",label:"A Tree in Spring"},{emoji:"🐝",label:"A Busy Bee"},{emoji:"🌺",label:"Flowers Opening"}],
      hint:"When flowers open up in spring", sentence:"The cherry trees _____ with beautiful pink flowers." },
    { id:45, word:"HIBERNATE", difficulty:"moon", theme:"nature", type:"fillblank",
      clues:[{emoji:"🐻",label:"A Bear"},{emoji:"❄️",label:"Winter Snow"},{emoji:"😴",label:"Deep Sleep"},{emoji:"🕳️",label:"A Dark Cave"}],
      hint:"When animals sleep all winter", sentence:"Bears _____ in their caves during the cold months." },
    { id:46, word:"MIGRATE", difficulty:"moon", theme:"nature", type:"4pics",
      clues:[{emoji:"🦅",label:"Birds in a V"},{emoji:"🌍",label:"Across the World"},{emoji:"✈️",label:"A Long Journey"},{emoji:"🧭",label:"A Compass"}],
      hint:"When animals travel far to a warmer place", sentence:"The birds _____ south when autumn arrives." },
    { id:47, word:"PREDATOR", difficulty:"moon", theme:"nature", type:"fillblank",
      clues:[{emoji:"🦁",label:"A Fierce Lion"},{emoji:"🐾",label:"Sharp Claws"},{emoji:"👁️",label:"Watching Eyes"},{emoji:"🏃",label:"Chasing Prey"}],
      hint:"An animal that hunts other animals", sentence:"The eagle is a powerful _____ with sharp eyes." },
    { id:48, word:"CORAL", difficulty:"moon", theme:"nature", type:"4pics",
      clues:[{emoji:"🪸",label:"Underwater Shapes"},{emoji:"🐠",label:"Tropical Fish"},{emoji:"🌊",label:"The Warm Sea"},{emoji:"🤿",label:"Snorkeling"}],
      hint:"Colorful living things on the ocean floor", sentence:"The _____ reef was full of bright fish and sea creatures." },
    { id:49, word:"CREATURE", difficulty:"moon", theme:"nature", type:"fillblank",
      clues:[{emoji:"🦎",label:"A Little Lizard"},{emoji:"🌿",label:"Hiding in Leaves"},{emoji:"👀",label:"Two Tiny Eyes"},{emoji:"🐾",label:"Small Footprints"}],
      hint:"Any living animal or being", sentence:"They spotted a tiny _____ hiding under the leaf." },
    { id:50, word:"MEADOW", difficulty:"moon", theme:"nature", type:"4pics",
      clues:[{emoji:"🌾",label:"Tall Grass"},{emoji:"🌻",label:"Wild Flowers"},{emoji:"🦋",label:"Butterflies Dancing"},{emoji:"🐑",label:"Sheep Grazing"}],
      hint:"A large grassy field with wildflowers", sentence:"The unicorn galloped across the sunny _____." },
    { id:51, word:"POLLEN", difficulty:"moon", theme:"nature", type:"fillblank",
      clues:[{emoji:"🌼",label:"An Open Flower"},{emoji:"🐝",label:"A Buzzing Bee"},{emoji:"💛",label:"Yellow Powder"},{emoji:"🤧",label:"A Sneeze"}],
      hint:"Yellow dust that bees carry from flower to flower", sentence:"The bee collected _____ to bring back to the hive." },
    { id:52, word:"CAMOUFLAGE", difficulty:"moon", theme:"nature", type:"4pics",
      clues:[{emoji:"🦎",label:"A Chameleon"},{emoji:"🌿",label:"Green Leaves"},{emoji:"🐛",label:"A Hidden Bug"},{emoji:"👀",label:"Can You See Me?"}],
      hint:"Hiding by blending into surroundings", sentence:"The chameleon used _____ to disappear on the branch." },
    { id:53, word:"COURAGE", difficulty:"moon", theme:"emotions", type:"4pics",
      clues:[{emoji:"🦁",label:"The Brave Lion"},{emoji:"💪",label:"Inner Strength"},{emoji:"🏔️",label:"Climbing a Mountain"},{emoji:"⭐",label:"A Shining Reward"}],
      hint:"Being brave even when you're afraid", sentence:"It takes _____ to speak in front of the whole class." },
    { id:54, word:"CURIOUS", difficulty:"moon", theme:"emotions", type:"fillblank",
      clues:[{emoji:"🔍",label:"A Magnifying Glass"},{emoji:"❓",label:"So Many Questions"},{emoji:"🧐",label:"Looking Closely"},{emoji:"📚",label:"Wanting to Learn"}],
      hint:"Wanting to know and learn more about things", sentence:"The _____ girl asked a hundred questions every day." },
    { id:55, word:"JEALOUS", difficulty:"moon", theme:"emotions", type:"4pics",
      clues:[{emoji:"😒",label:"An Unhappy Look"},{emoji:"👀",label:"Watching Someone"},{emoji:"🎁",label:"Someone Else's Gift"},{emoji:"💚",label:"Green with Envy"}],
      hint:"Wanting what someone else has", sentence:"She felt _____ when her friend got a new toy." },
    { id:56, word:"GRATEFUL", difficulty:"moon", theme:"emotions", type:"fillblank",
      clues:[{emoji:"🙏",label:"Hands Together"},{emoji:"❤️",label:"A Warm Heart"},{emoji:"🎁",label:"Receiving a Gift"},{emoji:"😊",label:"A Thankful Smile"}],
      hint:"Feeling thankful for something good", sentence:"I am _____ for my wonderful family and friends." },
    { id:57, word:"NERVOUS", difficulty:"moon", theme:"emotions", type:"4pics",
      clues:[{emoji:"😰",label:"Sweaty Forehead"},{emoji:"🎤",label:"A Stage"},{emoji:"🦋",label:"Butterflies in Tummy"},{emoji:"💓",label:"Heart Pounding"}],
      hint:"Worried or anxious about something", sentence:"He felt _____ before his first piano performance." },
    { id:58, word:"PROUD", difficulty:"moon", theme:"emotions", type:"fillblank",
      clues:[{emoji:"🏆",label:"A Trophy"},{emoji:"😊",label:"A Big Smile"},{emoji:"👏",label:"People Clapping"},{emoji:"📜",label:"A Certificate"}],
      hint:"Feeling good about something you achieved", sentence:"Mom was so _____ when I finished reading the whole book!" },
    { id:59, word:"LONELY", difficulty:"moon", theme:"emotions", type:"4pics",
      clues:[{emoji:"😔",label:"A Sad Face"},{emoji:"🪑",label:"An Empty Chair"},{emoji:"🌧️",label:"A Rainy Day"},{emoji:"1️⃣",label:"Just One"}],
      hint:"Feeling alone and wishing for company", sentence:"The new student felt _____ until someone asked her to play." },
    { id:60, word:"PATIENT", difficulty:"moon", theme:"emotions", type:"fillblank",
      clues:[{emoji:"⏰",label:"A Ticking Clock"},{emoji:"😌",label:"A Calm Face"},{emoji:"🍪",label:"Cookies Baking"},{emoji:"🧘",label:"Sitting Quietly"}],
      hint:"Able to wait calmly without complaining", sentence:"You have to be _____ while the cookies bake in the oven." },
    { id:61, word:"IMAGINE", difficulty:"moon", theme:"everyday", type:"4pics",
      clues:[{emoji:"💭",label:"A Thought Bubble"},{emoji:"🎨",label:"Creating Art"},{emoji:"🌈",label:"A World of Colors"},{emoji:"🧠",label:"Your Brain"}],
      hint:"To create pictures or ideas in your mind", sentence:"Close your eyes and _____ you are flying through the clouds." },
    { id:62, word:"RECIPE", difficulty:"moon", theme:"everyday", type:"fillblank",
      clues:[{emoji:"📝",label:"A List"},{emoji:"🍰",label:"A Cake"},{emoji:"🥄",label:"Mixing Spoon"},{emoji:"📖",label:"A Cooking Book"}],
      hint:"Instructions for cooking something", sentence:"We followed Grandma's _____ to bake the perfect cake." },
    { id:63, word:"ADVENTURE", difficulty:"moon", theme:"everyday", type:"4pics",
      clues:[{emoji:"🗺️",label:"A Map"},{emoji:"🧭",label:"A Compass"},{emoji:"⛰️",label:"A High Mountain"},{emoji:"🚀",label:"A Rocket Ship"}],
      hint:"An exciting journey or experience", sentence:"Reading a book takes you on a wonderful _____." },
    { id:64, word:"MYSTERY", difficulty:"moon", theme:"everyday", type:"fillblank",
      clues:[{emoji:"🔍",label:"A Magnifying Glass"},{emoji:"❓",label:"A Big Question"},{emoji:"🕵️",label:"A Detective"},{emoji:"🔐",label:"A Locked Secret"}],
      hint:"Something secret or hard to explain", sentence:"The missing cookies were a real _____ in our house." },
    { id:65, word:"PRACTICE", difficulty:"moon", theme:"everyday", type:"4pics",
      clues:[{emoji:"🎹",label:"Playing Piano"},{emoji:"📝",label:"Writing Again"},{emoji:"⚽",label:"Kicking a Ball"},{emoji:"🔁",label:"Repeat, Repeat"}],
      hint:"Doing something many times to get better", sentence:"You need to _____ every day to become a great dancer." },
    { id:66, word:"CONCERT", difficulty:"moon", theme:"everyday", type:"fillblank",
      clues:[{emoji:"🎤",label:"A Microphone"},{emoji:"🎶",label:"Songs Playing"},{emoji:"👥",label:"A Big Crowd"},{emoji:"🎸",label:"A Guitar on Stage"}],
      hint:"A live music show with singing and instruments", sentence:"We went to a K-pop _____ and it was amazing!" },
    { id:67, word:"CELEBRATE", difficulty:"moon", theme:"everyday", type:"4pics",
      clues:[{emoji:"🎉",label:"Party Streamers"},{emoji:"🎂",label:"A Big Cake"},{emoji:"🎊",label:"Confetti"},{emoji:"🥳",label:"A Party Face"}],
      hint:"To do something special for a happy event", sentence:"Let's _____ your good grades with ice cream!" },
    { id:68, word:"DISCOVER", difficulty:"moon", theme:"everyday", type:"fillblank",
      clues:[{emoji:"🔭",label:"A Telescope"},{emoji:"💡",label:"A Light Bulb"},{emoji:"🗺️",label:"An Unknown Land"},{emoji:"😮",label:"A Surprised Face"}],
      hint:"To find something new for the first time", sentence:"She was excited to _____ a hidden room behind the bookshelf." },

    // 👑 CROWN LEVEL
    { id:69, word:"SORCERER", difficulty:"crown", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🧙",label:"A Robed Figure"},{emoji:"🔮",label:"A Crystal Ball"},{emoji:"⚡",label:"Lightning Power"},{emoji:"📖",label:"A Book of Spells"}],
      hint:"A powerful person who uses dark magic", sentence:"The _____ cast a spell that turned the lake to ice." },
    { id:70, word:"MYSTICAL", difficulty:"crown", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🌌",label:"A Starry Night"},{emoji:"🔮",label:"A Glowing Orb"},{emoji:"🌫️",label:"Swirling Mist"},{emoji:"🦄",label:"A Unicorn"}],
      hint:"Strange, magical, and hard to understand", sentence:"The _____ fog revealed a hidden world behind the waterfall." },
    { id:71, word:"GUARDIAN", difficulty:"crown", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🛡️",label:"A Strong Shield"},{emoji:"👁️",label:"A Watchful Eye"},{emoji:"🐉",label:"A Powerful Dragon"},{emoji:"🏰",label:"Protecting a Castle"}],
      hint:"Someone who protects or watches over others", sentence:"The dragon was the _____ of the enchanted forest." },
    { id:72, word:"PROPHECY", difficulty:"crown", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"📜",label:"An Old Scroll"},{emoji:"🔮",label:"Seeing the Future"},{emoji:"👁️",label:"A Mysterious Eye"},{emoji:"⏳",label:"Sands of Time"}],
      hint:"A prediction about something that will happen", sentence:"The old _____ said a young hero would save the kingdom." },
    { id:73, word:"ILLUSION", difficulty:"crown", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🪞",label:"A Tricky Mirror"},{emoji:"🎭",label:"A Magic Show"},{emoji:"👀",label:"Fooling Your Eyes"},{emoji:"❌",label:"Not Real"}],
      hint:"Something that looks real but is not", sentence:"The bridge was just an _____ — it disappeared when they stepped on it." },
    { id:74, word:"VANQUISH", difficulty:"crown", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"⚔️",label:"A Final Battle"},{emoji:"🏆",label:"Victory"},{emoji:"🐉",label:"Beating a Dragon"},{emoji:"👑",label:"The Winner"}],
      hint:"To defeat an enemy completely", sentence:"The brave queen promised to _____ the evil sorcerer once and for all." },
    { id:75, word:"LABYRINTH", difficulty:"crown", theme:"fantasy", type:"4pics",
      clues:[{emoji:"🌀",label:"Twisting Paths"},{emoji:"🧱",label:"Stone Walls"},{emoji:"❓",label:"Which Way?"},{emoji:"🚶",label:"Someone Lost"}],
      hint:"A very complicated maze", sentence:"They got lost in the dark _____ beneath the castle." },
    { id:76, word:"ELIXIR", difficulty:"crown", theme:"fantasy", type:"fillblank",
      clues:[{emoji:"🧪",label:"A Glowing Bottle"},{emoji:"✨",label:"Magical Shimmer"},{emoji:"💧",label:"A Single Drop"},{emoji:"❤️‍🩹",label:"Healing"}],
      hint:"A magical drink that can heal or transform", sentence:"One drop of the _____ could cure any illness in the kingdom." },
    { id:77, word:"SCEPTER", difficulty:"crown", theme:"fantasy", type:"4pics",
      clues:[{emoji:"👑",label:"Royalty"},{emoji:"💎",label:"Encrusted Jewels"},{emoji:"✨",label:"Glowing with Power"},{emoji:"🤴",label:"A King Holding It"}],
      hint:"A decorated stick held by a ruler as a sign of power", sentence:"The queen raised her golden _____ and the crowd fell silent." },
    { id:78, word:"ECOSYSTEM", difficulty:"crown", theme:"nature", type:"4pics",
      clues:[{emoji:"🌿",label:"Plants Growing"},{emoji:"🐛",label:"Insects Crawling"},{emoji:"🐦",label:"Birds Eating"},{emoji:"🌊",label:"Water Flowing"}],
      hint:"All living things working together in one place", sentence:"The pond is a tiny _____ where frogs, fish, and plants depend on each other." },
    { id:79, word:"METAMORPHOSIS", difficulty:"crown", theme:"nature", type:"fillblank",
      clues:[{emoji:"🐛",label:"A Caterpillar"},{emoji:"🫘",label:"A Cocoon"},{emoji:"⏳",label:"Time Passing"},{emoji:"🦋",label:"A Butterfly Emerges"}],
      hint:"A big change in body shape as an animal grows", sentence:"A caterpillar goes through _____ to become a butterfly." },
    { id:80, word:"NOCTURNAL", difficulty:"crown", theme:"nature", type:"4pics",
      clues:[{emoji:"🦉",label:"A Wise Owl"},{emoji:"🌙",label:"The Moon"},{emoji:"🦇",label:"A Flying Bat"},{emoji:"🌑",label:"Total Darkness"}],
      hint:"Active at night and sleeping during the day", sentence:"Owls are _____ animals — they hunt when it's dark." },
    { id:81, word:"CONSTELLATION", difficulty:"crown", theme:"nature", type:"fillblank",
      clues:[{emoji:"⭐",label:"Many Stars"},{emoji:"🌌",label:"The Night Sky"},{emoji:"🐻",label:"Shaped Like a Bear"},{emoji:"📐",label:"Connected by Lines"}],
      hint:"A pattern of stars that forms a picture in the sky", sentence:"She pointed at the _____ that looked like a bear." },
    { id:82, word:"HERBIVORE", difficulty:"crown", theme:"nature", type:"4pics",
      clues:[{emoji:"🐰",label:"A Rabbit"},{emoji:"🥕",label:"Carrots"},{emoji:"🌿",label:"Green Plants"},{emoji:"🐄",label:"A Cow Grazing"}],
      hint:"An animal that only eats plants", sentence:"A rabbit is a _____ because it only eats plants and vegetables." },
    { id:83, word:"PHOTOSYNTHESIS", difficulty:"crown", theme:"nature", type:"fillblank",
      clues:[{emoji:"☀️",label:"Bright Sunlight"},{emoji:"🌱",label:"A Green Sprout"},{emoji:"💧",label:"Water"},{emoji:"🌳",label:"A Growing Tree"}],
      hint:"How plants use sunlight to make food", sentence:"Through _____, plants turn sunlight into energy to grow." },
    { id:84, word:"TERRITORY", difficulty:"crown", theme:"nature", type:"4pics",
      clues:[{emoji:"🐺",label:"A Howling Wolf"},{emoji:"🏞️",label:"A Wide Landscape"},{emoji:"🚫",label:"Keep Out!"},{emoji:"🐾",label:"Scent Marks"}],
      hint:"An area that an animal claims as its own", sentence:"The wolf howled to warn others to stay out of its _____." },
    { id:85, word:"VENOMOUS", difficulty:"crown", theme:"nature", type:"fillblank",
      clues:[{emoji:"🐍",label:"A Coiled Snake"},{emoji:"⚠️",label:"Danger Warning"},{emoji:"💀",label:"Poisonous"},{emoji:"🦂",label:"A Scorpion Sting"}],
      hint:"Having poison that can hurt through a bite or sting", sentence:"Some _____ snakes use their bite to catch their food." },
    { id:86, word:"COMPASSION", difficulty:"crown", theme:"emotions", type:"4pics",
      clues:[{emoji:"❤️",label:"A Caring Heart"},{emoji:"🤲",label:"Open Hands"},{emoji:"😢",label:"Someone Crying"},{emoji:"🫂",label:"A Gentle Hug"}],
      hint:"Caring deeply about someone else's pain", sentence:"She showed _____ by sitting with the crying girl until she felt better." },
    { id:87, word:"FRUSTRATED", difficulty:"crown", theme:"emotions", type:"fillblank",
      clues:[{emoji:"😤",label:"A Red Face"},{emoji:"🧩",label:"A Stuck Puzzle"},{emoji:"🔁",label:"Trying Again"},{emoji:"😫",label:"Giving Up Almost"}],
      hint:"Annoyed because something isn't working", sentence:"He felt _____ when the puzzle piece wouldn't fit anywhere." },
    { id:88, word:"ASTONISHED", difficulty:"crown", theme:"emotions", type:"4pics",
      clues:[{emoji:"😲",label:"Jaw Dropping"},{emoji:"🎪",label:"An Amazing Show"},{emoji:"🌠",label:"A Shooting Star"},{emoji:"🤯",label:"Mind Blown"}],
      hint:"Extremely surprised, amazed", sentence:"She was _____ when the magician made the elephant disappear." },
    { id:89, word:"DETERMINED", difficulty:"crown", theme:"emotions", type:"fillblank",
      clues:[{emoji:"💪",label:"Strong Arms"},{emoji:"🎯",label:"Hitting the Target"},{emoji:"🏃",label:"Not Stopping"},{emoji:"🔥",label:"Fire Inside"}],
      hint:"Having a strong decision to not give up", sentence:"The _____ girl practised until she could do a perfect cartwheel." },
    { id:90, word:"OVERWHELMED", difficulty:"crown", theme:"emotions", type:"4pics",
      clues:[{emoji:"🌊",label:"A Big Wave"},{emoji:"😵",label:"A Dizzy Face"},{emoji:"📚",label:"Too Many Books"},{emoji:"💫",label:"Head Spinning"}],
      hint:"Having too much to handle at once", sentence:"She felt _____ on the first day because everything was new." },
    { id:91, word:"EMPATHY", difficulty:"crown", theme:"emotions", type:"fillblank",
      clues:[{emoji:"👥",label:"Two People"},{emoji:"❤️",label:"Shared Feeling"},{emoji:"🪞",label:"Mirror of Emotions"},{emoji:"🤝",label:"Understanding"}],
      hint:"Understanding how another person feels", sentence:"Showing _____ means you can feel what your friend is feeling." },
    { id:92, word:"PERSEVERANCE", difficulty:"crown", theme:"emotions", type:"4pics",
      clues:[{emoji:"🏔️",label:"A Steep Mountain"},{emoji:"🏃",label:"Keep Running"},{emoji:"💪",label:"Never Give Up"},{emoji:"🏆",label:"Final Victory"}],
      hint:"Keeping going even when it's really hard", sentence:"Her _____ paid off when she finally finished the long book." },
    { id:93, word:"MELANCHOLY", difficulty:"crown", theme:"emotions", type:"fillblank",
      clues:[{emoji:"🌧️",label:"Quiet Rain"},{emoji:"😢",label:"A Soft Tear"},{emoji:"🍂",label:"Falling Leaves"},{emoji:"🎵",label:"A Sad Song"}],
      hint:"A deep, gentle sadness", sentence:"The rainy day filled her with a quiet _____." },
    { id:94, word:"ACCOMPLISH", difficulty:"crown", theme:"everyday", type:"4pics",
      clues:[{emoji:"✅",label:"A Green Checkmark"},{emoji:"🏆",label:"Winning a Prize"},{emoji:"🎯",label:"Reaching Your Goal"},{emoji:"💪",label:"Hard Work"}],
      hint:"To successfully finish something difficult", sentence:"She worked hard to _____ her goal of reading 50 books." },
    { id:95, word:"VOCABULARY", difficulty:"crown", theme:"everyday", type:"fillblank",
      clues:[{emoji:"📖",label:"Reading Books"},{emoji:"🔤",label:"Letters & Words"},{emoji:"🧠",label:"Your Growing Brain"},{emoji:"💬",label:"Speaking Well"}],
      hint:"All the words you know and can use", sentence:"Reading every day helps you grow your _____." },
    { id:96, word:"EXPERIMENT", difficulty:"crown", theme:"everyday", type:"4pics",
      clues:[{emoji:"🧪",label:"Test Tubes"},{emoji:"🔬",label:"A Microscope"},{emoji:"📊",label:"Measuring Results"},{emoji:"💡",label:"A Discovery"}],
      hint:"A test to discover something new", sentence:"Our science _____ showed how volcanoes erupt." },
    { id:97, word:"COLLABORATE", difficulty:"crown", theme:"everyday", type:"fillblank",
      clues:[{emoji:"👥",label:"A Group of People"},{emoji:"🤝",label:"Working Together"},{emoji:"🧩",label:"Pieces Fitting"},{emoji:"🎨",label:"Making Something"}],
      hint:"To work together with others on something", sentence:"The students _____ on a poster about saving the ocean." },
    { id:98, word:"MAGNIFICENT", difficulty:"crown", theme:"everyday", type:"4pics",
      clues:[{emoji:"🏰",label:"A Grand Palace"},{emoji:"🌅",label:"A Stunning Sunset"},{emoji:"👑",label:"A Jeweled Crown"},{emoji:"🤩",label:"Eyes Full of Wonder"}],
      hint:"Extremely beautiful or impressive", sentence:"The sunset was absolutely _____ — all pink and gold!" },
    { id:99, word:"INDEPENDENT", difficulty:"crown", theme:"everyday", type:"fillblank",
      clues:[{emoji:"🚶‍♀️",label:"Walking Alone"},{emoji:"💪",label:"Doing It Myself"},{emoji:"🏠",label:"Taking Care of Home"},{emoji:"⭐",label:"Proud of Yourself"}],
      hint:"Able to do things by yourself", sentence:"She felt very _____ when she cooked breakfast on her own." },
    { id:100, word:"CONSEQUENCE", difficulty:"crown", theme:"everyday", type:"4pics",
      clues:[{emoji:"➡️",label:"Cause & Effect"},{emoji:"⚠️",label:"A Warning Sign"},{emoji:"🤔",label:"Thinking Twice"},{emoji:"📋",label:"The Result"}],
      hint:"What happens because of something you did", sentence:"A _____ of not studying is not knowing the answers on the test." },
    { id:101, word:"EXTRAORDINARY", difficulty:"crown", theme:"everyday", type:"fillblank",
      clues:[{emoji:"🌟",label:"A Rare Star"},{emoji:"🦄",label:"A Unicorn"},{emoji:"🏅",label:"A Gold Medal"},{emoji:"🤩",label:"Amazed Eyes"}],
      hint:"Far beyond ordinary, very special", sentence:"She had an _____ talent for painting magical worlds." },
    { id:102, word:"RESILIENT", difficulty:"crown", theme:"everyday", type:"4pics",
      clues:[{emoji:"🌱",label:"A Sprout After Storm"},{emoji:"💪",label:"Getting Stronger"},{emoji:"🔄",label:"Bouncing Back"},{emoji:"☀️",label:"Sunshine Returns"}],
      hint:"Bouncing back quickly after something difficult", sentence:"Even after losing the game, the _____ team came back stronger." },
    { id:103, word:"PUNCTUAL", difficulty:"crown", theme:"everyday", type:"fillblank",
      clues:[{emoji:"⏰",label:"A Clock"},{emoji:"✅",label:"Right on Time"},{emoji:"🏫",label:"First at School"},{emoji:"👍",label:"Thumbs Up"}],
      hint:"Always arriving exactly on time", sentence:"Being _____ shows that you respect other people's time." },
    { id:104, word:"ENTHUSIASTIC", difficulty:"crown", theme:"everyday", type:"4pics",
      clues:[{emoji:"🤩",label:"Sparkling Eyes"},{emoji:"🙌",label:"Hands in the Air"},{emoji:"🎉",label:"Celebration"},{emoji:"⚡",label:"Full of Energy"}],
      hint:"Very excited and eager about something", sentence:"She was _____ about the school trip to the science museum." },
    { id:105, word:"PERSPECTIVE", difficulty:"crown", theme:"everyday", type:"fillblank",
      clues:[{emoji:"👁️",label:"One Person's View"},{emoji:"🔄",label:"Flip It Around"},{emoji:"🧩",label:"A Bigger Picture"},{emoji:"💬",label:"Another Opinion"}],
      hint:"A way of looking at or thinking about something", sentence:"Hearing her friend's _____ helped her understand the other side." },
  ]
};

// ═══════════════════════════════════════
// Utilities
// ═══════════════════════════════════════
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function playOk() {
  try {
    const c = new AudioContext();
    [523, 659, 784].forEach((f, i) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.connect(g); g.connect(c.destination);
      o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.12, c.currentTime + i * 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + i * 0.12 + 0.4);
      o.start(c.currentTime + i * 0.12);
      o.stop(c.currentTime + i * 0.12 + 0.4);
    });
  } catch (e) { /* silent */ }
}

function playNo() {
  try {
    const c = new AudioContext();
    const o = c.createOscillator();
    const g = c.createGain();
    o.connect(g); g.connect(c.destination);
    o.type = "sawtooth"; o.frequency.value = 200;
    g.gain.setValueAtTime(0.07, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.3);
    o.start(); o.stop(c.currentTime + 0.3);
  } catch (e) { /* silent */ }
}

function playClue() {
  try {
    const c = new AudioContext();
    const o = c.createOscillator();
    const g = c.createGain();
    o.connect(g); g.connect(c.destination);
    o.type = "sine"; o.frequency.value = 440 + Math.random() * 220;
    g.gain.setValueAtTime(0.08, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.22);
    o.start(); o.stop(c.currentTime + 0.22);
  } catch (e) { /* silent */ }
}

const DIFF={star:{l:"Star",i:"⭐",c:"#ffd700",bg:"rgba(255,215,0,.12)",p:10},moon:{l:"Moon",i:"🌙",c:"#c0a0ff",bg:"rgba(192,160,255,.12)",p:20},crown:{l:"Crown",i:"👑",c:"#ff80b0",bg:"rgba(255,128,176,.12)",p:30}};
const TH={fantasy:"🏰 Fantasy",nature:"🌿 Nature",emotions:"💖 Feelings",everyday:"🏫 Life"};

// ═══════════════════════════════════════
// Clue Card — progressive reveal
// ═══════════════════════════════════════
const ClueCard=({clue,idx,on,latest})=>(
  <div style={{
    opacity:on?1:.13, transform:on?'scale(1)':'scale(.85)',
    transition:'all .5s cubic-bezier(.34,1.56,.64,1)',
    background:on?'linear-gradient(145deg,rgba(200,80,255,.14),rgba(255,100,160,.08))':'rgba(255,255,255,.02)',
    border:`2px solid ${on?(latest?'#c850f0':'rgba(200,100,255,.25)'):'rgba(255,255,255,.05)'}`,
    borderRadius:20, padding:'14px 10px', display:'flex', flexDirection:'column',
    alignItems:'center', justifyContent:'center', gap:6, position:'relative', overflow:'hidden',
    boxShadow:latest&&on?'0 0 25px rgba(200,80,255,.25)':'none', minHeight:105,
  }}>
    {latest&&on&&<div style={{position:'absolute',inset:0,borderRadius:18,background:'linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)',animation:'shimmer 2s ease-in-out infinite'}}/>}
    <span style={{fontSize:on?'2.6rem':'1.8rem',transition:'font-size .4s',filter:on?'none':'blur(4px) grayscale(1)'}}>{on?clue.emoji:'❓'}</span>
    <span style={{fontSize:'.78rem',fontWeight:600,color:on?'#e8c0ff':'rgba(255,255,255,.15)',textAlign:'center',letterSpacing:'.02em',lineHeight:1.3,transition:'color .4s',minHeight:'2.2em',display:'flex',alignItems:'center'}}>{on?clue.label:'???'}</span>
    <div style={{position:'absolute',top:5,right:7,fontSize:'.62rem',fontWeight:700,color:on?'#c850f0':'rgba(255,255,255,.08)',background:on?'rgba(200,80,255,.12)':'transparent',borderRadius:8,padding:'1px 5px'}}>#{idx+1}</div>
  </div>
);

// ═══════════════════════════════════════
// Unicorn SVG
// ═══════════════════════════════════════
const Uni=({sz=120,ok=false})=>(
  <svg width={sz} height={sz} viewBox="0 0 200 200" style={{filter:'drop-shadow(0 4px 20px rgba(200,100,255,.4))'}}>
    <defs>
      <linearGradient id="uB" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#f8f0ff"/><stop offset="100%" stopColor="#e8d0f8"/></linearGradient>
      <linearGradient id="hG" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f0c0ff"/><stop offset="50%" stopColor="#ffd700"/><stop offset="100%" stopColor="#fff8a0"/></linearGradient>
      <linearGradient id="mG" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#c850f0"/><stop offset="33%" stopColor="#f060a0"/><stop offset="66%" stopColor="#50b0ff"/><stop offset="100%" stopColor="#a0f0b0"/></linearGradient>
    </defs>
    <ellipse cx="105" cy="125" rx="55" ry="38" fill="url(#uB)" stroke="#d0a0e8" strokeWidth="1.5"/>
    {[68,88,112,132].map((x,i)=><rect key={i} x={x} y={i%2===0?152:155} width="12" height={i%2===0?30:28} rx="6" fill="url(#uB)" stroke="#d0a0e8" strokeWidth="1"/>)}
    {[74,94,118,138].map((x,i)=><ellipse key={i} cx={x} cy={i%2===0?183:184} rx="7" ry="4" fill="#d8b0f0"/>)}
    <ellipse cx="55" cy="90" rx="30" ry="28" fill="url(#uB)" stroke="#d0a0e8" strokeWidth="1.5"/>
    <polygon points="42,68 38,48 52,62" fill="url(#uB)" stroke="#d0a0e8" strokeWidth="1"/>
    <polygon points="44,66 42,54 50,63" fill="#f8d0ff"/>
    <polygon points="55,62 50,22 60,22" fill="url(#hG)" stroke="#e0a0ff" strokeWidth=".8">{ok&&<animateTransform attributeName="transform" type="rotate" values="0 55 42;-3 55 42;3 55 42;0 55 42" dur=".6s" repeatCount="indefinite"/>}</polygon>
    <path d="M52 55 Q55 52 58 55 M51 45 Q55 42 59 45 M51.5 35 Q55 32 58.5 35" fill="none" stroke="#ffd700" strokeWidth="1" opacity=".6"/>
    <ellipse cx="46" cy="87" rx="6" ry={ok?3:6} fill={ok?"none":"#3a1050"} stroke="#3a1050" strokeWidth={ok?2:0}/>
    {ok&&<path d="M40 85 Q46 80 52 85" fill="none" stroke="#3a1050" strokeWidth="2" strokeLinecap="round"/>}
    {!ok&&<ellipse cx="44" cy="85" rx="2" ry="2" fill="white"/>}
    <ellipse cx="38" cy="96" rx="6" ry="3" fill="#ffb0c0" opacity=".5"/>
    <path d="M40 65 Q25 75 30 95 Q35 105 42 108" fill="none" stroke="url(#mG)" strokeWidth="6" strokeLinecap="round" opacity=".8">{ok&&<animate attributeName="d" values="M40 65 Q25 75 30 95 Q35 105 42 108;M40 65 Q20 75 28 95 Q33 108 42 112;M40 65 Q25 75 30 95 Q35 105 42 108" dur="1s" repeatCount="indefinite"/>}</path>
    <path d="M55 63 Q40 55 38 70" fill="none" stroke="#c850f0" strokeWidth="4" strokeLinecap="round" opacity=".6"/>
    <path d="M158 115 Q180 100 175 125 Q170 145 185 140" fill="none" stroke="url(#mG)" strokeWidth="6" strokeLinecap="round" opacity=".8">{ok&&<animate attributeName="d" values="M158 115 Q180 100 175 125 Q170 145 185 140;M158 115 Q185 95 178 125 Q172 150 190 142;M158 115 Q180 100 175 125 Q170 145 185 140" dur="1.2s" repeatCount="indefinite"/>}</path>
    {ok&&<><circle cx="30" cy="30" r="3" fill="#ffd700" opacity=".8"><animate attributeName="opacity" values=".8;.2;.8" dur=".8s" repeatCount="indefinite"/></circle><text x="25" y="55" fontSize="16" opacity=".7"><animate attributeName="opacity" values=".7;.2;.7" dur=".7s" repeatCount="indefinite"/>✨</text></>}
  </svg>
);

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function App() {
  const [scr, setScr] = useState("home");
  const [diff, setDiff] = useState(null);
  const [theme, setTh] = useState(null);
  const [pzs, setPzs] = useState([]);
  const [ci, setCi] = useState(0);
  const [guess, setGuess] = useState("");
  const [rc, setRc] = useState(1); // revealed clues count
  const [res, setRes] = useState(null);
  const [score, setScore] = useState(0);
  const [gems, setGems] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const ref = useRef(null);

  const p = pzs[ci]||null;
  const dc = diff?DIFF[diff]:null;
  const tc = p?p.clues.length:4;

  const go = (d,t) => { setDiff(d); setTh(t); let f=GAME_DATABASE.puzzles.filter(x=>x.difficulty===d); if(t&&t!=="all")f=f.filter(x=>x.theme===t); setPzs(shuffle(f).slice(0,10)); setCi(0); setScore(0); setGems(0); setStreak(0); setBest(0); reset(); setScr("play"); };
  const reset = () => { setGuess(""); setRc(1); setRes(null); setTimeout(()=>ref.current?.focus(),150); };
  const reveal = () => { if(rc<tc){setRc(r=>r+1);playClue();} };

  useEffect(() => { if(res==="wrong"){const t=setTimeout(()=>{setRes(null);if(rc<tc){setRc(r=>r+1);playClue();}},1000);return ()=>clearTimeout(t);} }, [res,rc,tc]);

  const check = () => {
    if(!p||!guess.trim())return;
    if(guess.trim().toUpperCase()===p.word.toUpperCase()){
      const pts=(dc?.p||10)*(tc-rc+1);
      setScore(s=>s+pts); setGems(g=>g+1);
      setStreak(s=>{const n=s+1;setBest(b=>Math.max(b,n));return n;});
      setRes("correct"); setRc(tc); playOk();
    } else { setStreak(0); setRes("wrong"); setGuess(""); playNo(); }
  };

  const giveUp = () => { setRes("reveal"); setRc(tc); setStreak(0); };
  const next = () => { if(ci+1>=pzs.length)setScr("results"); else{setCi(i=>i+1);reset();} };

  useEffect(()=>{ if(scr==="play"&&res!=="correct"&&res!=="reveal")setTimeout(()=>ref.current?.focus(),200); },[ci,scr,res]);

  return (
    <div style={{minHeight:'100vh',fontFamily:"'Fredoka','Nunito',sans-serif",background:'linear-gradient(160deg,#1a0030 0%,#2d1050 30%,#1a0848 60%,#0d0025 100%)',color:'#f0e0ff',position:'relative',overflow:'hidden'}}>
      <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap" rel="stylesheet"/>
      <style>{`
        @keyframes sparkleFloat{0%,100%{opacity:0;transform:translateY(0) scale(.5)}50%{opacity:1;transform:translateY(-20px) scale(1)}}
        @keyframes emojiFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-30px) rotate(10deg)}}
        @keyframes pulseGlow{0%,100%{box-shadow:0 0 20px rgba(200,80,255,.3)}50%{box-shadow:0 0 40px rgba(200,80,255,.6)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes popIn{0%{transform:scale(0)}60%{transform:scale(1.2)}100%{transform:scale(1)}}
        @keyframes shakeWrong{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
        @keyframes correctBounce{0%{transform:scale(1)}30%{transform:scale(1.08)}60%{transform:scale(.96)}100%{transform:scale(1)}}
        @keyframes rainbowShift{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}
        @keyframes gemCollect{0%{transform:scale(0) rotate(-180deg);opacity:0}50%{transform:scale(1.5) rotate(0);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
        @keyframes confetti{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(400px) rotate(720deg);opacity:0}}
        @keyframes shimmer{0%{transform:translateX(-100%)}50%{transform:translateX(100%)}100%{transform:translateX(100%)}}
        @keyframes streakPulse{0%,100%{color:#ffd700}50%{color:#ff80b0}}
        input::placeholder{color:rgba(200,160,255,.35)} input:focus{border-color:#c850f0!important;box-shadow:0 0 20px rgba(200,80,255,.3)}
      `}</style>

      {/* Bg */}
      {["🦄","✨","🌙","⭐","🌸"].map((e,i)=><div key={i} style={{position:'fixed',fontSize:'1.8rem',opacity:.1,animation:'emojiFloat 8s ease-in-out infinite',pointerEvents:'none',zIndex:0,top:`${5+i*18}%`,[i%2?'right':'left']:`${3+i*2}%`,animationDelay:`${i*1.5}s`}}>{e}</div>)}
      {[...Array(5)].map((_,i)=><div key={i} style={{position:'fixed',width:5,height:5,borderRadius:'50%',background:'white',boxShadow:'0 0 6px 2px rgba(255,255,255,.5)',animation:'sparkleFloat 3s ease-in-out infinite',pointerEvents:'none',zIndex:0,top:`${15+Math.random()*70}%`,left:`${5+Math.random()*90}%`,animationDelay:`${i*.5}s`}}/>)}

      {/* HOME */}
      {scr==="home"&&(
        <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'100vh',padding:20,position:'relative',zIndex:1}}>
          <div style={{animation:'slideUp .8s',textAlign:'center',maxWidth:440}}>
            <Uni sz={150} ok={true}/>
            <h1 style={{fontSize:'2.3rem',fontWeight:700,margin:'12px 0 4px',background:'linear-gradient(135deg,#f0a0ff,#ffd0e0,#a0d0ff,#d0f0a0)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',animation:'rainbowShift 6s linear infinite'}}>Unicorn Word Quest</h1>
            <p style={{fontSize:'.92rem',opacity:.6,margin:'0 0 6px'}}>Clues appear one by one — guess the word!</p>
            <p style={{fontSize:'.78rem',opacity:.35,margin:'0 0 28px'}}>Fewer clues = more points ✨</p>

            <p style={{fontSize:'.75rem',opacity:.4,marginBottom:10,textTransform:'uppercase',letterSpacing:'.12em'}}>Choose your level</p>
            <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap',marginBottom:22}}>
              {Object.entries(DIFF).map(([k,c])=>(
                <button key={k} onClick={()=>{setDiff(k);setTh(null)}} style={{
                  background:diff===k?c.bg:'rgba(255,255,255,.04)',border:`2px solid ${diff===k?c.c:'rgba(255,255,255,.08)'}`,
                  borderRadius:16,padding:'14px 20px',cursor:'pointer',color:'#f0e0ff',fontSize:'.95rem',fontFamily:'inherit',fontWeight:600,
                  transition:'all .3s',display:'flex',flexDirection:'column',alignItems:'center',gap:4,
                  boxShadow:diff===k?`0 0 20px ${c.c}30`:'none',transform:diff===k?'scale(1.05)':'scale(1)',
                }}>
                  <span style={{fontSize:'1.4rem'}}>{c.i}</span><span>{c.l}</span>
                  <span style={{fontSize:'.63rem',opacity:.5}}>{k==='star'?'Easy words':k==='moon'?'Tricky words':'Big words!'}</span>
                </button>
              ))}
            </div>

            {diff&&<div style={{animation:'slideUp .4s'}}>
              <p style={{fontSize:'.75rem',opacity:.4,marginBottom:10,textTransform:'uppercase',letterSpacing:'.12em'}}>Pick a world</p>
              <div style={{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap',marginBottom:22}}>
                {[["all","🌈 All Worlds"],...Object.entries(TH)].map(([k,l])=>(
                  <button key={k} onClick={()=>setTh(k)} style={{
                    background:theme===k?'rgba(200,80,255,.18)':'rgba(255,255,255,.04)',
                    border:`2px solid ${theme===k?'#c850f0':'rgba(255,255,255,.08)'}`,
                    borderRadius:14,padding:'9px 15px',cursor:'pointer',color:'#f0e0ff',fontSize:'.84rem',fontFamily:'inherit',fontWeight:500,transition:'all .3s',
                  }}>{l}</button>
                ))}
              </div>
            </div>}

            {diff&&theme&&<button onClick={()=>go(diff,theme)} style={{
              animation:'slideUp .4s,pulseGlow 2s infinite',background:'linear-gradient(135deg,#c850f0,#f060a0)',
              border:'none',borderRadius:50,padding:'16px 44px',cursor:'pointer',color:'white',fontSize:'1.12rem',fontFamily:'inherit',fontWeight:700,
            }}>✨ Start Quest! ✨</button>}
          </div>
        </div>
      )}

      {/* PLAY */}
      {scr==="play"&&p&&(
        <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',position:'relative',zIndex:1}}>
          {/* Top bar */}
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 14px',background:'rgba(0,0,0,.35)',backdropFilter:'blur(10px)',borderBottom:'1px solid rgba(200,100,255,.15)'}}>
            <button onClick={()=>setScr("home")} style={{background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.12)',borderRadius:10,padding:'6px 12px',color:'#f0e0ff',cursor:'pointer',fontFamily:'inherit',fontSize:'.78rem'}}>← Home</button>
            <div style={{display:'flex',gap:12,alignItems:'center',fontSize:'.82rem'}}>
              <span>{dc?.i} {ci+1}/{pzs.length}</span><span>💎 {gems}</span>
              <span style={{color:streak>=3?'#ffd700':'#f0e0ff',animation:streak>=3?'streakPulse 1s infinite':'none',fontWeight:streak>=3?700:400}}>🔥 {streak}</span>
            </div>
            <div style={{fontSize:'.82rem',fontWeight:600}}>⭐ {score}</div>
          </div>

          {streak>=3&&<div style={{textAlign:'center',padding:3,fontSize:'.72rem',background:'linear-gradient(90deg,transparent,rgba(255,215,0,.15),transparent)',color:'#ffd700',fontWeight:600}}>🔥 Streak x{streak}! Bonus points!</div>}

          <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',padding:'14px 14px',gap:12,maxWidth:480,margin:'0 auto',width:'100%'}}>
            {/* Labels */}
            <div style={{display:'flex',gap:8,alignItems:'center'}}>
              <span style={{fontSize:'.7rem',padding:'3px 11px',borderRadius:20,background:dc?.bg,border:`1px solid ${dc?.c}30`,opacity:.8}}>{TH[p.theme]}</span>
              <span style={{fontSize:'.7rem',padding:'3px 11px',borderRadius:20,background:'rgba(255,255,255,.04)',border:'1px solid rgba(255,255,255,.06)',opacity:.6}}>Clue {rc} of {tc}</span>
            </div>

            {/* CLUE GRID */}
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,width:'100%',animation:res==='wrong'?'shakeWrong .5s':res==='correct'?'correctBounce .5s':'none'}}>
              {p.clues.map((c,i)=><ClueCard key={`${p.id}-${i}`} clue={c} idx={i} on={i<rc} latest={i===rc-1&&res!=='correct'&&res!=='reveal'}/>)}
            </div>

            {/* Fill-blank sentence preview */}
            {p.type==='fillblank'&&rc>=2&&res!=='correct'&&res!=='reveal'&&(
              <div style={{animation:'slideUp .4s',width:'100%',background:'rgba(200,100,255,.08)',padding:'11px 15px',borderRadius:14,border:'1px solid rgba(200,100,255,.12)',fontStyle:'italic',fontSize:'.88rem',lineHeight:1.5,textAlign:'center'}}>
                "{p.sentence.replace('_____','______')}"
              </div>
            )}

            {/* Hint */}
            <p style={{fontSize:'.83rem',opacity:.45,margin:0,textAlign:'center',fontStyle:'italic'}}>💡 {p.hint}</p>

            {/* Points preview */}
            {res!=='correct'&&res!=='reveal'&&(
              <div style={{fontSize:'.7rem',opacity:.3,textAlign:'center'}}>
                Guess now for <b>{(dc?.p||10)*(tc-rc+1)}</b> pts {rc<tc?`• After next clue: ${(dc?.p||10)*Math.max(1,tc-rc)} pts`:''}
              </div>
            )}

            {/* INPUT */}
            {res!=='correct'&&res!=='reveal'&&(
              <div style={{width:'100%',display:'flex',flexDirection:'column',gap:10}}>
                <div style={{display:'flex',gap:8}}>
                  <input ref={ref} value={guess} onChange={e=>setGuess(e.target.value)} onKeyDown={e=>e.key==='Enter'&&check()}
                    placeholder="Type your guess..." autoCapitalize="characters"
                    style={{flex:1,padding:'13px 16px',borderRadius:16,background:'rgba(255,255,255,.07)',border:'2px solid rgba(200,100,255,.25)',
                    color:'#f0e0ff',fontSize:'1.05rem',fontFamily:'inherit',fontWeight:600,outline:'none',letterSpacing:'.06em',textTransform:'uppercase',transition:'border-color .3s,box-shadow .3s'}}/>
                  <button onClick={check} style={{background:'linear-gradient(135deg,#c850f0,#f060a0)',border:'none',borderRadius:16,padding:'13px 20px',cursor:'pointer',color:'white',fontSize:'1.05rem',fontWeight:700,fontFamily:'inherit'}}>Go!</button>
                </div>
                <div style={{display:'flex',gap:8,justifyContent:'center',flexWrap:'wrap'}}>
                  {rc<tc&&<Btn onClick={reveal} c="#ffd700" bg="rgba(255,215,0,.12)">🔮 Next Clue ({tc-rc} left)</Btn>}
                  <Btn onClick={giveUp} c="#ff8080" bg="rgba(255,80,80,.08)">Show Answer</Btn>
                  <Btn onClick={()=>{setStreak(0);next()}} c="#f0e0ff" bg="rgba(255,255,255,.04)" op={.5}>Skip →</Btn>
                </div>
              </div>
            )}

            {res==='wrong'&&<div style={{animation:'slideUp .3s',color:'#ff8080',fontSize:'.86rem',fontWeight:600,textAlign:'center'}}>Not quite! Here's another clue... 🤔</div>}

            {/* CORRECT / REVEAL */}
            {(res==='correct'||res==='reveal')&&(
              <div style={{animation:'slideUp .4s',textAlign:'center',width:'100%'}}>
                {res==='correct'?(
                  <div style={{marginBottom:10}}>
                    <div style={{fontSize:'2rem',animation:'gemCollect .6s ease-out'}}>💎</div>
                    <p style={{color:'#50f080',fontSize:'1.12rem',fontWeight:700,margin:'4px 0'}}>✨ Wonderful! +{(dc?.p||10)*(tc-rc+1)} points!</p>
                    {rc<=2&&<p style={{color:'#ffd700',fontSize:'.78rem',margin:0}}>🌟 Amazing — only {rc} clue{rc>1?'s':''}!</p>}
                  </div>
                ):(
                  <div style={{marginBottom:10}}>
                    <p style={{color:'#ffa060',fontSize:'1.02rem',fontWeight:600,margin:'4px 0'}}>The word was: <span style={{color:'#f0c0ff',fontSize:'1.3rem',fontWeight:700}}>{p.word}</span></p>
                  </div>
                )}

                <div style={{background:'rgba(200,100,255,.1)',borderRadius:16,padding:'13px 16px',border:'1px solid rgba(200,100,255,.18)',marginBottom:14,textAlign:'left'}}>
                  <p style={{fontSize:'.7rem',opacity:.5,margin:'0 0 5px',textTransform:'uppercase',letterSpacing:'.1em'}}>Use it in a sentence:</p>
                  <p style={{fontSize:'.93rem',lineHeight:1.6,margin:0}}>
                    {p.sentence.split('_____').map((part,i,a)=><span key={i}>{part}{i<a.length-1&&<span style={{color:'#c850f0',fontWeight:700,fontSize:'1.05rem',textDecoration:'underline',textDecorationColor:'rgba(200,80,240,.4)',textUnderlineOffset:3}}>{p.word}</span>}</span>)}
                  </p>
                </div>

                <button onClick={next} style={{background:'linear-gradient(135deg,#c850f0,#f060a0)',border:'none',borderRadius:50,padding:'14px 36px',cursor:'pointer',color:'white',fontSize:'1.02rem',fontWeight:700,fontFamily:'inherit',animation:'pulseGlow 2s infinite'}}>
                  {ci+1>=pzs.length?'🏆 See Results!':'→ Next Word!'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* RESULTS */}
      {scr==="results"&&(
        <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:20,position:'relative',zIndex:1}}>
          {gems>=5&&[...Array(20)].map((_,i)=><div key={i} style={{position:'absolute',top:0,left:`${5+Math.random()*90}%`,fontSize:'1.2rem',animation:`confetti ${2+Math.random()*2}s ease-in ${Math.random()*.5}s forwards`,pointerEvents:'none'}}>{['✨','💎','⭐','🌸','💜','🦄','👑'][i%7]}</div>)}
          <div style={{animation:'slideUp .8s',textAlign:'center',maxWidth:400}}>
            <Uni sz={130} ok={true}/>
            <h2 style={{fontSize:'1.8rem',fontWeight:700,margin:'12px 0 4px',background:'linear-gradient(135deg,#f0a0ff,#ffd0e0)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
              {gems>=8?'Magical! 🌟':gems>=5?'Wonderful! ✨':gems>=3?'Great try! 💫':'Keep practising! 💪'}
            </h2>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,margin:'20px 0'}}>
              {[{l:'Score',v:score,i:'⭐'},{l:'Gems',v:`${gems}/${pzs.length}`,i:'💎'},{l:'Best Streak',v:best,i:'🔥'},{l:'Level',v:DIFF[diff]?.l,i:DIFF[diff]?.i}].map((s,i)=>(
                <div key={i} style={{background:'rgba(255,255,255,.06)',borderRadius:16,padding:12,border:'1px solid rgba(200,100,255,.12)',animation:`popIn .4s ease-out ${i*.1}s both`}}>
                  <div style={{fontSize:'1.3rem'}}>{s.i}</div><div style={{fontSize:'1.15rem',fontWeight:700}}>{s.v}</div><div style={{fontSize:'.68rem',opacity:.5}}>{s.l}</div>
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}>
              <button onClick={()=>go(diff,theme)} style={{background:'linear-gradient(135deg,#c850f0,#f060a0)',border:'none',borderRadius:50,padding:'14px 28px',cursor:'pointer',color:'white',fontSize:'.92rem',fontWeight:700,fontFamily:'inherit'}}>🔄 Play Again</button>
              <button onClick={()=>setScr("home")} style={{background:'rgba(255,255,255,.06)',border:'2px solid rgba(200,100,255,.25)',borderRadius:50,padding:'14px 28px',cursor:'pointer',color:'#f0e0ff',fontSize:'.92rem',fontWeight:700,fontFamily:'inherit'}}>🏠 Home</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Btn({ children, onClick, c, bg, op = 1 }) {
  return (
    <button onClick={onClick} style={{
      background: bg, border: `1px solid ${c}30`, borderRadius: 12,
      padding: '7px 13px', cursor: 'pointer', color: c, fontSize: '.76rem',
      fontFamily: 'inherit', fontWeight: 500, opacity: op, transition: 'all .2s'
    }}>{children}</button>
  );
}
