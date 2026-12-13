export const topics = [
  { id: "greetings", icon: "👋", en: "Greetings", lg: "Okulamusa" },
  { id: "numbers", icon: "🔢", en: "Numbers", lg: "Ennamba" },
  { id: "family", icon: "👨‍👩‍👧", en: "Family", lg: "Amaka" },
  { id: "food", icon: "🍌", en: "Food", lg: "Emmere" },
  { id: "conversation", icon: "💬", en: "Everyday talk", lg: "Okunyumya" },
  { id: "grammar", icon: "🧩", en: "Grammar", lg: "Enkozesa y'olulimi" }
];

export const lessons = [
  {
    id: "hello",
    level: "beginner",
    topic: "greetings",
    title: { en: "Say hello", lg: "Okulamusa" },
    intro: { en: "Start a friendly conversation and ask how someone is.", lg: "Tandika okwogera n'omuntu n'okubuuza bw'ali." },
    phrases: [
      { lg: "Oli otya?", en: "How are you?", say: "oh-lee oh-cha", tip: "A friendly, everyday greeting." },
      { lg: "Gyendi, webale.", en: "I am fine, thank you.", say: "jyen-dee weh-bah-leh", tip: "A warm reply to Oli otya?" },
      { lg: "Wasuze otya?", en: "Good morning (How did you sleep?)", say: "wah-soo-zeh oh-cha", tip: "A morning greeting." },
      { lg: "Weebale.", en: "Thank you.", say: "weh-bah-leh", tip: "You may also hear webale." }
    ],
    question: { prompt: "How do you say “How are you?”", options: ["Oli otya?", "Weebale.", "Mazzi."], answer: "Oli otya?" }
  },
  {
    id: "numbers",
    level: "beginner",
    topic: "numbers",
    title: { en: "Count to ten", lg: "Okubala okutuuka ku kkumi" },
    intro: { en: "Meet the numbers you will use every day.", lg: "Yiga ennamba z'okozesa buli lunaku." },
    phrases: [
      { lg: "emu", en: "one", say: "eh-moo", tip: "Number words can change with the thing being counted." },
      { lg: "bbiri", en: "two", say: "bbee-ree" },
      { lg: "ssatu", en: "three", say: "ssah-too" },
      { lg: "nnya", en: "four", say: "n-yah" },
      { lg: "ttaano", en: "five", say: "tah-noh" },
      { lg: "mukaaga", en: "six", say: "moo-kah-gah" },
      { lg: "musanvu", en: "seven", say: "moo-sahn-voo" },
      { lg: "munaana", en: "eight", say: "moo-nah-nah" },
      { lg: "mwenda", en: "nine", say: "mwen-dah" },
      { lg: "kkumi", en: "ten", say: "koo-mee" }
    ],
    question: { prompt: "Which word means “three”?", options: ["ssatu", "bbiri", "munaana"], answer: "ssatu" }
  },
  {
    id: "family",
    level: "beginner",
    topic: "family",
    title: { en: "Meet the family", lg: "Okumanya ab'omu maka" },
    intro: { en: "Learn a few useful words for the people close to you.", lg: "Yiga ebigambo ebimu eby'abantu bo." },
    phrases: [
      { lg: "maama", en: "mother / mum", say: "mah-mah" },
      { lg: "taata", en: "father / dad", say: "tah-tah" },
      { lg: "mwana", en: "child", say: "mwah-nah" },
      { lg: "muganda", en: "sibling", say: "moo-gahn-dah", tip: "The exact meaning can depend on age and context." },
      { lg: "maka", en: "home / family household", say: "mah-kah" }
    ],
    question: { prompt: "What does maama mean?", options: ["mother / mum", "child", "home"], answer: "mother / mum" }
  },
  {
    id: "food",
    level: "beginner",
    topic: "food",
    title: { en: "Food and drink", lg: "Emmere n'ebyokunywa" },
    intro: { en: "Name familiar foods and ask for what you want.", lg: "Yiga emmere n'engeri y'okugisabamu." },
    phrases: [
      { lg: "amazzi", en: "water", say: "ah-mah-zzee" },
      { lg: "emmere", en: "food / a meal", say: "em-meh-reh" },
      { lg: "omuceere", en: "rice", say: "oh-moo-cheh-reh" },
      { lg: "matooke", en: "cooked green bananas (matooke)", say: "mah-toh-keh", tip: "A much-loved staple food in Uganda." },
      { lg: "Njagala amazzi.", en: "I want water.", say: "n-jah-gah-lah ah-mah-zzee" }
    ],
    question: { prompt: "How do you say “water”?", options: ["amazzi", "emmere", "matooke"], answer: "amazzi" }
  },
  {
    id: "introductions",
    level: "beginner",
    topic: "conversation",
    title: { en: "Introduce yourself", lg: "Okwanjula" },
    intro: { en: "Share your name and ask someone else theirs.", lg: "Yogera erinnya lyo era obuuze n'ery'omulala." },
    phrases: [
      { lg: "Nze Amina.", en: "I am Amina.", say: "n-zeh ah-mee-nah", tip: "Replace Amina with your own name." },
      { lg: "Erinnya lyo ggwe ani?", en: "What is your name?", say: "eh-rin-nyah lyo gweh ah-nee" },
      { lg: "Nnyabo.", en: "Madam.", say: "n-yah-boh", tip: "A respectful way to address a woman." },
      { lg: "Ssebo.", en: "Sir.", say: "sseh-boh", tip: "A respectful way to address a man." }
    ],
    question: { prompt: "Which phrase means “I am Amina”?", options: ["Nze Amina.", "Oli otya?", "Weebale."], answer: "Nze Amina." }
  },
  {
    id: "directions",
    level: "intermediate",
    topic: "conversation",
    title: { en: "Ask and answer", lg: "Okubuuza n'okuddamu" },
    intro: { en: "Keep a simple conversation going with these useful phrases.", lg: "Weyambise ebigambo bino mu kunyumya." },
    phrases: [
      { lg: "Ova wa?", en: "Where are you from?", say: "oh-vah wah" },
      { lg: "Nva e Kampala.", en: "I am from Kampala.", say: "n-vah eh kahm-pah-lah" },
      { lg: "Kale.", en: "Okay / all right.", say: "kah-leh", tip: "A very common conversational word." },
      { lg: "Ssebo, mpozzi?", en: "Sir, please? / Excuse me, sir?", say: "sseh-boh m-poh-zzee" }
    ],
    question: { prompt: "How would you ask “Where are you from?”", options: ["Ova wa?", "Nva e Kampala.", "Kale."], answer: "Ova wa?" }
  },
  {
    id: "pronouns",
    level: "intermediate",
    topic: "grammar",
    title: { en: "Who is speaking?", lg: "Ani ayogera?" },
    intro: { en: "Luganda uses short forms that tell you who a sentence is about.", lg: "Ebigambo ebimpi biraga ani ayogerwako." },
    phrases: [
      { lg: "nze", en: "I / me", say: "n-zeh" },
      { lg: "ggwe", en: "you (one person)", say: "gweh" },
      { lg: "ye", en: "he / she", say: "yeh" },
      { lg: "ffe", en: "we / us", say: "feh" },
      { lg: "mmwe", en: "you (more than one)", say: "m-weh" },
      { lg: "bo", en: "they / them", say: "boh" }
    ],
    question: { prompt: "Which word means “we / us”?", options: ["ffe", "ggwe", "bo"], answer: "ffe" }
  },
  {
    id: "sentence-building",
    level: "advanced",
    topic: "grammar",
    title: { en: "Build a simple sentence", lg: "Okuzimba sentensi ennyangu" },
    intro: { en: "Notice how a subject marker joins the verb in a present-tense sentence.", lg: "Weetegereze engeri akabonero k'ekikolwa gye kayungibwamu." },
    phrases: [
      { lg: "Njagala.", en: "I want / I like.", say: "n-jah-gah-lah", tip: "The n- at the beginning points to “I”." },
      { lg: "Oyagala.", en: "You want / you like.", say: "oh-yah-gah-lah", tip: "The o- at the beginning points to “you”." },
      { lg: "Ayagala.", en: "He / she wants.", say: "ah-yah-gah-lah", tip: "The a- at the beginning points to he or she." },
      { lg: "Njagala okuyiga Oluganda.", en: "I want to learn Luganda.", say: "n-jah-gah-lah oh-koo-yee-gah oh-loo-gahn-dah" }
    ],
    question: { prompt: "What does Njagala okuyiga Oluganda mean?", options: ["I want to learn Luganda.", "Where are you from?", "I am fine, thank you."], answer: "I want to learn Luganda." }
  },
  {
    id: "noun-classes",
    level: "advanced",
    topic: "grammar",
    title: { en: "A first look at noun classes", lg: "Amannya ag'ebika eby'enjawulo" },
    intro: { en: "Luganda nouns belong to groups. Their prefixes often change in the plural.", lg: "Amannya mu Luganda galina ebika; entandikwa zikyuka mu bungi." },
    phrases: [
      { lg: "omuntu", en: "person", say: "oh-moon-too" },
      { lg: "abantu", en: "people", say: "ah-bahn-too", tip: "The prefix changes from o-mu to a-ba." },
      { lg: "ekitabo", en: "book", say: "eh-kee-tah-boh" },
      { lg: "ebitabo", en: "books", say: "eh-bee-tah-boh", tip: "The prefix changes from e-ki to e-bi." }
    ],
    question: { prompt: "What is the plural of omuntu?", options: ["abantu", "ebitabo", "ekitabo"], answer: "abantu" }
  }
];
