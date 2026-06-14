export type ThemePersona = {
  aiName: string;
  appTagline: string;
  greeting: (name: string, hour: number) => string;
  greetingSubtitle: (hour: number) => string;
  streakLabel: string;
  topicMetricLabel: string;
  weeklyGoalLabel: string;
  nav: {
    dashboard: string;
    chat: string;
    pdf: string;
    image: string;
    quiz: string;
    flashcards: string;
    profile: string;
    themes: string;
  };
  quickActions: Array<{ label: string; subtitle: string; href: string }>;
  xpUnit: string;
  levelName: string;
  levelTitles: string[];
  achievementsTitle: string;
  achievements: Array<{ title: string; subtitle: string }>;
  chatPlaceholder: string;
  chatEmptyHeadline: string;
  chatEmptySubtext: string;
  suggestedPrompts: Array<{ title: string; subtitle: string }>;
  floatingButtonText: string;
  insights: Array<{ text: string; stat: string }>;
};

export const PERSONAS: Record<string, ThemePersona> = {
  dark: {
    aiName: "VersaAI",
    appTagline: "Your AI Study Companion",
    greeting: (name, hour) => {
      if (hour >= 5 && hour < 12) return `Good Morning, ${name}`;
      if (hour >= 12 && hour < 17) return `Good Afternoon, ${name}`;
      if (hour >= 17 && hour < 21) return `Good Evening, ${name}`;
      return `Good Night, ${name}`;
    },
    greetingSubtitle: (hour) => {
      if (hour >= 5 && hour < 12) return "Ready to conquer today's goals?";
      if (hour >= 12 && hour < 17) return "Keep the momentum going.";
      if (hour >= 17 && hour < 21) return "Let's make today's study session count.";
      return "One last study push?";
    },
    streakLabel: "Day Streak",
    topicMetricLabel: "Topics Studied Today",
    weeklyGoalLabel: "Weekly Goal",
    nav: { dashboard: "Dashboard", chat: "AI Chat", pdf: "PDF Study", image: "Image Study", quiz: "Quiz Generator", flashcards: "Flashcards", profile: "Profile", themes: "Theme Studio" },
    quickActions: [
      { label: "Ask AI Tutor", subtitle: "Chat with your AI tutor", href: "/chat" },
      { label: "Analyze PDF", subtitle: "Upload & get summaries", href: "/pdf" },
      { label: "Analyze Image", subtitle: "Notes, diagrams & more", href: "/image" },
      { label: "Flashcards", subtitle: "Review your deck", href: "/flashcards" },
      { label: "Generate Quiz", subtitle: "Test your knowledge", href: "/quiz" },
      { label: "Revision Mode", subtitle: "Quick-fire review", href: "/flashcards" },
    ],
    xpUnit: "XP",
    levelName: "Level",
    levelTitles: ["Beginner", "Student", "Scholar", "Researcher", "Academic", "Expert", "Master", "Professor"],
    achievementsTitle: "Achievements & XP",
    achievements: [
      { title: "First Quiz", subtitle: "Completed your first quiz" },
      { title: "7 Day Streak", subtitle: "Studied 7 days in a row" },
      { title: "Night Owl", subtitle: "Studied after midnight" },
      { title: "Flashcard Master", subtitle: "Created 100+ flashcards" },
      { title: "Quiz Champion", subtitle: "Scored 100% on a quiz" },
      { title: "Top Studier", subtitle: "Ranked in top 10%" },
    ],
    chatPlaceholder: "Ask VersaAI anything...",
    chatEmptyHeadline: "What would you like to learn today?",
    chatEmptySubtext: "Upload notes, ask questions, generate quizzes, and study smarter.",
    suggestedPrompts: [
      { title: "Explain a difficult topic", subtitle: "Break down complex concepts" },
      { title: "Create flashcards from notes", subtitle: "Turn your notes into study cards" },
      { title: "Summarize my chapter", subtitle: "Get the key points instantly" },
      { title: "Generate a quiz", subtitle: "Test your knowledge" },
      { title: "Help me understand this", subtitle: "Guided explanations step by step" },
    ],
    floatingButtonText: "Ask VersaAI",
    insights: [
      { text: "You study most effectively in the evening", stat: "Evening" },
      { text: "Flashcard retention improved by 18%", stat: "+18%" },
      { text: "Quiz scores up 23% this week", stat: "+23%" },
    ],
  },

  light: {
    aiName: "VersaAI",
    appTagline: "Your AI Study Companion",
    greeting: (name, hour) => {
      if (hour >= 5 && hour < 12) return `Good Morning, ${name}!`;
      if (hour >= 12 && hour < 17) return `Good Afternoon, ${name}!`;
      if (hour >= 17 && hour < 21) return `Good Evening, ${name}!`;
      return `Good Night, ${name}!`;
    },
    greetingSubtitle: () => "What shall we learn today?",
    streakLabel: "Day Streak",
    topicMetricLabel: "Topics Today",
    weeklyGoalLabel: "Weekly Goal",
    nav: { dashboard: "Dashboard", chat: "AI Chat", pdf: "PDF Study", image: "Image Study", quiz: "Quiz Generator", flashcards: "Flashcards", profile: "Profile", themes: "Theme Studio" },
    quickActions: [
      { label: "Ask AI", subtitle: "Chat with your AI tutor", href: "/chat" },
      { label: "Upload PDF", subtitle: "Get instant summaries", href: "/pdf" },
      { label: "Study Image", subtitle: "Analyze your notes", href: "/image" },
      { label: "Flashcards", subtitle: "Review your deck", href: "/flashcards" },
      { label: "Take a Quiz", subtitle: "Test your knowledge", href: "/quiz" },
      { label: "Quick Review", subtitle: "Fast flashcard session", href: "/flashcards" },
    ],
    xpUnit: "XP",
    levelName: "Level",
    levelTitles: ["Newcomer", "Learner", "Student", "Scholar", "Expert", "Ace", "Master", "Legend"],
    achievementsTitle: "Your Achievements",
    achievements: [
      { title: "First Step", subtitle: "Completed your first quiz" },
      { title: "On a Roll", subtitle: "Studied 7 days in a row" },
      { title: "Night Learner", subtitle: "Studied after midnight" },
      { title: "Card Collector", subtitle: "Created 100+ flashcards" },
      { title: "Perfect Score", subtitle: "Scored 100% on a quiz" },
      { title: "Star Student", subtitle: "Ranked in top 10%" },
    ],
    chatPlaceholder: "Ask VersaAI anything...",
    chatEmptyHeadline: "Hi! What would you like to learn?",
    chatEmptySubtext: "Ask me anything — I'm here to help you study smarter.",
    suggestedPrompts: [
      { title: "Explain this concept", subtitle: "Clear, simple explanations" },
      { title: "Make flashcards", subtitle: "Instant study cards" },
      { title: "Summarize notes", subtitle: "Key points fast" },
      { title: "Create a quiz", subtitle: "Test yourself" },
      { title: "Study with me", subtitle: "Guided learning session" },
    ],
    floatingButtonText: "Ask VersaAI",
    insights: [
      { text: "You study most effectively in the morning", stat: "Morning" },
      { text: "Flashcard retention improved by 18%", stat: "+18%" },
      { text: "Quiz scores up 23% this week", stat: "+23%" },
    ],
  },

  "theme-professional": {
    aiName: "Versa",
    appTagline: "Intelligent Performance Platform",
    greeting: (name, hour) => {
      if (hour >= 5 && hour < 12) return `Good morning, ${name}.`;
      if (hour >= 12 && hour < 17) return `Good afternoon, ${name}.`;
      if (hour >= 17 && hour < 21) return `Good evening, ${name}.`;
      return `Working late, ${name}?`;
    },
    greetingSubtitle: () => "Here's your performance briefing.",
    streakLabel: "Day Consistency",
    topicMetricLabel: "Objectives Active",
    weeklyGoalLabel: "Weekly Output",
    nav: { dashboard: "Overview", chat: "AI Briefing", pdf: "Document Analysis", image: "Visual Analysis", quiz: "Assessments", flashcards: "Knowledge Cards", profile: "Profile", themes: "Visual Config" },
    quickActions: [
      { label: "Request Briefing", subtitle: "AI-powered consultation", href: "/chat" },
      { label: "Analyze Document", subtitle: "Extract key information", href: "/pdf" },
      { label: "Visual Report", subtitle: "Analyze visual content", href: "/image" },
      { label: "Knowledge Cards", subtitle: "Review key concepts", href: "/flashcards" },
      { label: "Run Assessment", subtitle: "Evaluate your understanding", href: "/quiz" },
      { label: "Rapid Review", subtitle: "Timed knowledge check", href: "/flashcards" },
    ],
    xpUnit: "Credits",
    levelName: "Grade",
    levelTitles: ["Intern", "Associate", "Analyst", "Specialist", "Manager", "Director", "VP", "Executive"],
    achievementsTitle: "Performance Milestones",
    achievements: [
      { title: "First Assessment", subtitle: "Completed initial evaluation" },
      { title: "Consistent Performer", subtitle: "7-day performance streak" },
      { title: "Late Shift", subtitle: "Exceeded hours past midnight" },
      { title: "Knowledge Repository", subtitle: "Built 100+ knowledge cards" },
      { title: "Perfect Evaluation", subtitle: "100% assessment score" },
      { title: "Top Performer", subtitle: "Ranked in top 10%" },
    ],
    chatPlaceholder: "Describe your objective...",
    chatEmptyHeadline: "What's today's objective?",
    chatEmptySubtext: "Submit a briefing request. Versa will analyze and respond with precision.",
    suggestedPrompts: [
      { title: "Prepare a briefing", subtitle: "Structured topic overview" },
      { title: "Extract key points", subtitle: "Concise information synthesis" },
      { title: "Summarize document", subtitle: "Executive summary format" },
      { title: "Run an assessment", subtitle: "Knowledge evaluation" },
      { title: "Clarify a concept", subtitle: "Precise, detailed explanation" },
    ],
    floatingButtonText: "Consult Versa",
    insights: [
      { text: "Peak performance hours: 9am–11am", stat: "9–11am" },
      { text: "Knowledge retention rate up 18%", stat: "+18%" },
      { text: "Assessment scores up 23% this week", stat: "+23%" },
    ],
  },

  "theme-space": {
    aiName: "ORION",
    appTagline: "Mission Control for Your Mind",
    greeting: (name) => `Welcome back, Commander ${name}.`,
    greetingSubtitle: () => "Mission status nominal. All systems operational.",
    streakLabel: "Day Mission",
    topicMetricLabel: "Sectors Explored",
    weeklyGoalLabel: "Mission Progress",
    nav: { dashboard: "Mission Control", chat: "Comms Link", pdf: "Data Modules", image: "Visual Scan", quiz: "Mission Brief", flashcards: "Memory Banks", profile: "Commander", themes: "Visual Config" },
    quickActions: [
      { label: "Hail ORION", subtitle: "Open comms to mission AI", href: "/chat" },
      { label: "Upload Data Module", subtitle: "Transmit documents for analysis", href: "/pdf" },
      { label: "Visual Scan", subtitle: "Analyze incoming visuals", href: "/image" },
      { label: "Memory Banks", subtitle: "Access stored knowledge", href: "/flashcards" },
      { label: "Mission Brief", subtitle: "Deploy knowledge assessment", href: "/quiz" },
      { label: "Rapid Fire", subtitle: "Emergency knowledge drill", href: "/flashcards" },
    ],
    xpUnit: "Stardust",
    levelName: "Rank",
    levelTitles: ["Cadet", "Pilot", "Navigator", "Lieutenant", "Captain", "Commander", "Admiral", "Fleet Admiral"],
    achievementsTitle: "Mission Log & Commendations",
    achievements: [
      { title: "First Mission", subtitle: "Completed first knowledge sortie" },
      { title: "7-Day Deployment", subtitle: "Sustained 7-day active mission" },
      { title: "Deep Space Ops", subtitle: "Operated beyond 0000 hours" },
      { title: "Memory Core Full", subtitle: "Loaded 100+ memory banks" },
      { title: "Perfect Debrief", subtitle: "100% mission brief accuracy" },
      { title: "Constellation Rank", subtitle: "Rated in top 10% of fleet" },
    ],
    chatPlaceholder: "Transmit message to ORION...",
    chatEmptyHeadline: "Mission Objective?",
    chatEmptySubtext: "Transmit your request. ORION is monitoring all frequencies and ready to assist.",
    suggestedPrompts: [
      { title: "Scan unknown territory", subtitle: "Explore an unfamiliar topic" },
      { title: "Synthesize data modules", subtitle: "Create knowledge cards" },
      { title: "Compress intel report", subtitle: "Summarize a chapter" },
      { title: "Deploy knowledge probe", subtitle: "Generate a quiz" },
      { title: "Request mission briefing", subtitle: "Guided topic walkthrough" },
    ],
    floatingButtonText: "Hail ORION",
    insights: [
      { text: "Peak mission efficiency logged at 2100 hours", stat: "21:00" },
      { text: "Memory bank retention up 18%", stat: "+18%" },
      { text: "Mission brief accuracy up 23%", stat: "+23%" },
    ],
  },

  "theme-cyberpunk": {
    aiName: "NEX",
    appTagline: "NEURAL ENHANCEMENT XPERIENCE",
    greeting: (name) => `> BOOT SEQUENCE COMPLETE`,
    greetingSubtitle: (hour) => `> USER: ${hour >= 5 && hour < 12 ? 'EARLY_SHIFT' : hour < 17 ? 'DAY_SHIFT' : 'NIGHT_SHIFT'} // WELCOME_BACK.exe`,
    streakLabel: "Day Uptime",
    topicMetricLabel: "Files Decrypted",
    weeklyGoalLabel: "Weekly Throughput",
    nav: { dashboard: "Terminal", chat: "Neural Link", pdf: "File Upload", image: "Vision.exe", quiz: "Decrypt", flashcards: "Memory.dat", profile: "Identity", themes: "Aesthetics" },
    quickActions: [
      { label: "Jack In", subtitle: "Connect to NEX neural link", href: "/chat" },
      { label: "Upload File", subtitle: "Inject document into matrix", href: "/pdf" },
      { label: "Vision.exe", subtitle: "Run visual analysis protocol", href: "/image" },
      { label: "Memory.dat", subtitle: "Access memory fragments", href: "/flashcards" },
      { label: "Decrypt", subtitle: "Execute knowledge probe", href: "/quiz" },
      { label: "Speed Run", subtitle: "Overclock recall sequence", href: "/flashcards" },
    ],
    xpUnit: "DATA",
    levelName: "Clearance",
    levelTitles: ["Script Kiddie", "Novice", "Hacker", "Elite", "Ghost", "Phantom", "Legend", "GOD MODE"],
    achievementsTitle: "// ACHIEVEMENT_LOG.dat",
    achievements: [
      { title: "First Hack", subtitle: "Executed first knowledge probe" },
      { title: "7-Day Uptime", subtitle: "System online for 7 consecutive days" },
      { title: "Midnight Protocol", subtitle: "Active beyond 0000hrs" },
      { title: "Memory Overflow", subtitle: "Stored 100+ data fragments" },
      { title: "Perfect Execution", subtitle: "100% probe success rate" },
      { title: "Top 10% Access", subtitle: "Clearance level: ELITE" },
    ],
    chatPlaceholder: "> transmit query to NEX_",
    chatEmptyHeadline: "// NEURAL LINK READY",
    chatEmptySubtext: "> Type your query. NEX is online. All knowledge nodes accessible.",
    suggestedPrompts: [
      { title: "Hack a concept", subtitle: "Decrypt complex information" },
      { title: "Generate data fragments", subtitle: "Create memory cards" },
      { title: "Compress data stream", subtitle: "Summarize input file" },
      { title: "Run knowledge probe", subtitle: "Deploy assessment sequence" },
      { title: "Request neural assist", subtitle: "Step-by-step explanation" },
    ],
    floatingButtonText: "Jack In to NEX",
    insights: [
      { text: "Peak throughput detected at night cycle", stat: "Night" },
      { text: "Memory fragment retention +18%", stat: "+18%" },
      { text: "Probe accuracy up 23% this cycle", stat: "+23%" },
    ],
  },

  "theme-pastel": {
    aiName: "Bloom",
    appTagline: "Learn Gently, Grow Beautifully",
    greeting: (name, hour) => {
      if (hour >= 5 && hour < 12) return `Good morning, ${name}!`;
      if (hour >= 12 && hour < 17) return `Good afternoon, ${name}!`;
      if (hour >= 17 && hour < 21) return `Good evening, ${name}!`;
      return `Sweet dreams can wait, ${name}~`;
    },
    greetingSubtitle: () => "Ready for a lovely study session today?",
    streakLabel: "Day Bloom",
    topicMetricLabel: "Seeds Planted Today",
    weeklyGoalLabel: "Garden Progress",
    nav: { dashboard: "My Garden", chat: "Ask Bloom", pdf: "Reading Nook", image: "Photo Notes", quiz: "Practice", flashcards: "Memory Cards", profile: "Profile", themes: "Themes" },
    quickActions: [
      { label: "Ask Bloom", subtitle: "Your gentle AI guide", href: "/chat" },
      { label: "Reading Nook", subtitle: "Upload & cozy up with PDFs", href: "/pdf" },
      { label: "Photo Notes", subtitle: "Snap & analyze your notes", href: "/image" },
      { label: "Memory Cards", subtitle: "Nurture your memory garden", href: "/flashcards" },
      { label: "Practice Quiz", subtitle: "Gentle knowledge check", href: "/quiz" },
      { label: "Quick Review", subtitle: "Bloom through your cards", href: "/flashcards" },
    ],
    xpUnit: "Petals",
    levelName: "Growth",
    levelTitles: ["Seed", "Sprout", "Bud", "Blossom", "Bloom", "Flower", "Garden", "Meadow"],
    achievementsTitle: "Your Garden Milestones",
    achievements: [
      { title: "First Bloom", subtitle: "Completed your first practice" },
      { title: "7-Day Garden", subtitle: "Tended your garden 7 days" },
      { title: "Night Gardener", subtitle: "Studied by moonlight" },
      { title: "Full Bloom", subtitle: "Created 100+ memory cards" },
      { title: "Perfect Blossom", subtitle: "Full marks on a practice" },
      { title: "Top Garden", subtitle: "Among top 10% of learners" },
    ],
    chatPlaceholder: "Ask Bloom something sweet...",
    chatEmptyHeadline: "What shall we explore today?",
    chatEmptySubtext: "Bloom is here to guide you gently. Ask anything — big or small.",
    suggestedPrompts: [
      { title: "Explain this softly", subtitle: "Simple, clear explanations" },
      { title: "Plant memory seeds", subtitle: "Create lovely flashcards" },
      { title: "Gather the key petals", subtitle: "Summarize your chapter" },
      { title: "Practice gently", subtitle: "A kind knowledge quiz" },
      { title: "Walk me through this", subtitle: "Step-by-step with Bloom" },
    ],
    floatingButtonText: "Ask Bloom",
    insights: [
      { text: "You bloom best in the afternoon", stat: "Afternoon" },
      { text: "Memory card retention grew 18%", stat: "+18%" },
      { text: "Practice scores bloomed 23%", stat: "+23%" },
    ],
  },

  "theme-fun": {
    aiName: "BUDDY",
    appTagline: "Level Up Your Brain!",
    greeting: (name) => `YO ${name.toUpperCase()}! YOU'RE BACK!`,
    greetingSubtitle: () => "New quests await. Let's go!",
    streakLabel: "Day Streak",
    topicMetricLabel: "Quests Cleared",
    weeklyGoalLabel: "Weekly Quest Progress",
    nav: { dashboard: "Home Base", chat: "BUDDY Chat", pdf: "PDF Dungeon", image: "Image Quest", quiz: "Boss Quiz", flashcards: "Card Deck", profile: "Player Profile", themes: "Skins" },
    quickActions: [
      { label: "Chat BUDDY", subtitle: "Your hyped-up AI sidekick", href: "/chat" },
      { label: "PDF Dungeon", subtitle: "Raid a document for loot", href: "/pdf" },
      { label: "Image Quest", subtitle: "Scan for hidden knowledge", href: "/image" },
      { label: "Card Deck", subtitle: "Flip through your cards", href: "/flashcards" },
      { label: "Boss Quiz", subtitle: "Face the knowledge boss", href: "/quiz" },
      { label: "Speed Round", subtitle: "Blitz through flashcards", href: "/flashcards" },
    ],
    xpUnit: "XP",
    levelName: "Level",
    levelTitles: ["Newbie", "Explorer", "Adventurer", "Warrior", "Hero", "Champion", "Legend", "GOAT"],
    achievementsTitle: "Trophy Cabinet",
    achievements: [
      { title: "First Blood", subtitle: "Slayed your first quiz" },
      { title: "On Fire!", subtitle: "7-day study streak" },
      { title: "Night Grinder", subtitle: "Studied past midnight" },
      { title: "Card Hoarder", subtitle: "Collected 100+ flashcards" },
      { title: "PERFECT RUN", subtitle: "100% on a quiz. Legendary!" },
      { title: "TOP TIER", subtitle: "Top 10%. Absolute unit." },
    ],
    chatPlaceholder: "Ask BUDDY anything!",
    chatEmptyHeadline: "WHAT'S THE QUEST TODAY?",
    chatEmptySubtext: "BUDDY is ready. Drop a question, summon a quiz, or just start chatting!",
    suggestedPrompts: [
      { title: "Explain this ASAP", subtitle: "Quick breakdown, no fluff" },
      { title: "Make flashcards NOW", subtitle: "Instant card generation" },
      { title: "TL;DR this chapter", subtitle: "Summary speedrun" },
      { title: "Spawn a quiz", subtitle: "Boss fight time!" },
      { title: "Teach me this", subtitle: "BUDDY's guided tour" },
    ],
    floatingButtonText: "Ask BUDDY!",
    insights: [
      { text: "You grind hardest in the evenings", stat: "Evening" },
      { text: "Flashcard combo streak: +18%", stat: "+18%" },
      { text: "Quiz win rate up 23%", stat: "+23%" },
    ],
  },

  "theme-dreamy": {
    aiName: "Muse",
    appTagline: "Where Learning Becomes a Dream",
    greeting: (name) => `Ah, ${name}… you've returned.`,
    greetingSubtitle: () => "The stars have been waiting. What shall we discover?",
    streakLabel: "Day Journey",
    topicMetricLabel: "Discoveries Today",
    weeklyGoalLabel: "Journey Progress",
    nav: { dashboard: "The Garden", chat: "The Oracle", pdf: "Scrolls", image: "Visions", quiz: "Trials", flashcards: "Memory Stones", profile: "Wanderer", themes: "Atmospheres" },
    quickActions: [
      { label: "Consult the Oracle", subtitle: "Speak with Muse", href: "/chat" },
      { label: "Open a Scroll", subtitle: "Upload your manuscripts", href: "/pdf" },
      { label: "Study a Vision", subtitle: "Analyze what you see", href: "/image" },
      { label: "Memory Stones", subtitle: "Revisit past discoveries", href: "/flashcards" },
      { label: "Face the Trials", subtitle: "A test of wisdom", href: "/quiz" },
      { label: "Swift Passage", subtitle: "A quick journey through cards", href: "/flashcards" },
    ],
    xpUnit: "Dreams",
    levelName: "Wisdom",
    levelTitles: ["Dreamer", "Wanderer", "Seeker", "Visionary", "Sage", "Elder", "Oracle", "Ancient"],
    achievementsTitle: "The Chronicle of Deeds",
    achievements: [
      { title: "First Vision", subtitle: "Passed your first trial" },
      { title: "Seven Moons", subtitle: "Journeyed for 7 days" },
      { title: "Midnight Wanderer", subtitle: "Ventured past midnight" },
      { title: "Stone Collector", subtitle: "Gathered 100+ memory stones" },
      { title: "Pure Clarity", subtitle: "A perfect trial answered" },
      { title: "Among the Stars", subtitle: "Ranked in the top 10%" },
    ],
    chatPlaceholder: "Speak your question to Muse...",
    chatEmptyHeadline: "What do you seek, wanderer?",
    chatEmptySubtext: "Muse listens. Ask your question, and the answer shall emerge from the mist.",
    suggestedPrompts: [
      { title: "Illuminate a mystery", subtitle: "Reveal the unknown" },
      { title: "Weave memory stones", subtitle: "Craft flashcards from thought" },
      { title: "Distill a scroll", subtitle: "Find the essence within" },
      { title: "Send forth a trial", subtitle: "A quiz to test wisdom" },
      { title: "Guide my journey", subtitle: "Walk with me through this" },
    ],
    floatingButtonText: "Consult Muse",
    insights: [
      { text: "Your deepest journeys happen at dusk", stat: "Dusk" },
      { text: "Memory stone recall strengthened 18%", stat: "+18%" },
      { text: "Trial mastery improved 23%", stat: "+23%" },
    ],
  },

  "theme-nature": {
    aiName: "Grove",
    appTagline: "Root Deep. Grow Tall.",
    greeting: (name, hour) => {
      if (hour >= 5 && hour < 12) return `The forest wakes, ${name}.`;
      if (hour >= 12 && hour < 17) return `The sun is high, ${name}.`;
      if (hour >= 17 && hour < 21) return `The forest hums, ${name}.`;
      return `The night forest calls, ${name}.`;
    },
    greetingSubtitle: () => "What shall we grow in your mind today?",
    streakLabel: "Day Growth",
    topicMetricLabel: "Seeds Sprouted",
    weeklyGoalLabel: "Growth Progress",
    nav: { dashboard: "The Clearing", chat: "Grove Chat", pdf: "Bark & Paper", image: "Nature's Eye", quiz: "Forest Trial", flashcards: "Memory Roots", profile: "Forester", themes: "Canopy" },
    quickActions: [
      { label: "Ask Grove", subtitle: "Your wise forest guide", href: "/chat" },
      { label: "Study the Scrolls", subtitle: "Upload field notes", href: "/pdf" },
      { label: "Nature's Eye", subtitle: "Analyze your sketches", href: "/image" },
      { label: "Memory Roots", subtitle: "Tend to your knowledge roots", href: "/flashcards" },
      { label: "Forest Trial", subtitle: "A test in the old way", href: "/quiz" },
      { label: "Quick Grow", subtitle: "Fast rootwork session", href: "/flashcards" },
    ],
    xpUnit: "Seeds",
    levelName: "Growth Ring",
    levelTitles: ["Seedling", "Sapling", "Sprout", "Branching", "Tree", "Elder Tree", "Ancient", "Forest"],
    achievementsTitle: "Growth Rings",
    achievements: [
      { title: "First Sprout", subtitle: "Completed your first trial" },
      { title: "7 Sunrises", subtitle: "Grew for 7 consecutive days" },
      { title: "Night Roots", subtitle: "Studied beneath the moon" },
      { title: "Deep Roots", subtitle: "Planted 100+ memory roots" },
      { title: "Full Canopy", subtitle: "Perfect trial performance" },
      { title: "Elder Grove", subtitle: "Among top 10% of learners" },
    ],
    chatPlaceholder: "Speak to Grove...",
    chatEmptyHeadline: "What grows in your mind today?",
    chatEmptySubtext: "Grove is rooted and ready. Ask your question — knowledge spreads like roots.",
    suggestedPrompts: [
      { title: "Explain this root concept", subtitle: "Foundation-first understanding" },
      { title: "Plant memory seeds", subtitle: "Create study flashcards" },
      { title: "Distill the sap", subtitle: "Summarize the essence" },
      { title: "Forest trial", subtitle: "A nature-style knowledge quiz" },
      { title: "Walk with Grove", subtitle: "Guided topic exploration" },
    ],
    floatingButtonText: "Ask Grove",
    insights: [
      { text: "You grow strongest in the morning light", stat: "Morning" },
      { text: "Root memory retention up 18%", stat: "+18%" },
      { text: "Trial success rate up 23%", stat: "+23%" },
    ],
  },

  "theme-glass": {
    aiName: "ARIA",
    appTagline: "Precision Learning System",
    greeting: (name) => `${name}.`,
    greetingSubtitle: () => "Performance metrics updated. Ready to proceed.",
    streakLabel: "Day Sequence",
    topicMetricLabel: "Modules Processed",
    weeklyGoalLabel: "Weekly Throughput",
    nav: { dashboard: "Overview", chat: "Interface", pdf: "Documents", image: "Visuals", quiz: "Assessment", flashcards: "Index", profile: "Account", themes: "Display" },
    quickActions: [
      { label: "Query ARIA", subtitle: "Precision AI interface", href: "/chat" },
      { label: "Process Document", subtitle: "Submit for analysis", href: "/pdf" },
      { label: "Visual Analysis", subtitle: "Image processing module", href: "/image" },
      { label: "Index Review", subtitle: "Access knowledge index", href: "/flashcards" },
      { label: "Assessment", subtitle: "Performance evaluation", href: "/quiz" },
      { label: "Rapid Protocol", subtitle: "Timed knowledge check", href: "/flashcards" },
    ],
    xpUnit: "Points",
    levelName: "Tier",
    levelTitles: ["Tier 0", "Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5", "Tier 6", "Tier 7"],
    achievementsTitle: "System Log",
    achievements: [
      { title: "First Process", subtitle: "Initial assessment completed" },
      { title: "7-Day Uptime", subtitle: "Consistent 7-day operation" },
      { title: "Off-Hours Operation", subtitle: "Active past midnight" },
      { title: "Full Index", subtitle: "100+ entries catalogued" },
      { title: "Null Error Rate", subtitle: "100% assessment accuracy" },
      { title: "Top Percentile", subtitle: "Top 10% performance metric" },
    ],
    chatPlaceholder: "Input query...",
    chatEmptyHeadline: "Input required.",
    chatEmptySubtext: "ARIA is standing by. Submit your query for immediate processing.",
    suggestedPrompts: [
      { title: "Process concept", subtitle: "Clear technical breakdown" },
      { title: "Generate index cards", subtitle: "Structured recall entries" },
      { title: "Compress document", subtitle: "Extract core data" },
      { title: "Run assessment", subtitle: "Knowledge evaluation" },
      { title: "Guided walkthrough", subtitle: "Step-by-step analysis" },
    ],
    floatingButtonText: "Query ARIA",
    insights: [
      { text: "Peak processing window: 20:00–23:00", stat: "20–23h" },
      { text: "Index recall rate improved 18%", stat: "+18%" },
      { text: "Assessment accuracy up 23%", stat: "+23%" },
    ],
  },

  "theme-cute": {
    aiName: "Starry",
    appTagline: "Learn, Sparkle, Shine!",
    greeting: (name) => `Yay, ${name} is here!`,
    greetingSubtitle: () => "Let's learn and sparkle together today!",
    streakLabel: "Day Sparkle",
    topicMetricLabel: "Stars Collected",
    weeklyGoalLabel: "Weekly Sparkle Goal",
    nav: { dashboard: "My Space", chat: "Starry Chat", pdf: "Study Papers", image: "Photo Fun", quiz: "Quiz Time", flashcards: "My Cards", profile: "My Profile", themes: "My Theme" },
    quickActions: [
      { label: "Chat with Starry", subtitle: "Your sparkly AI buddy", href: "/chat" },
      { label: "Upload a Paper", subtitle: "Get cute summaries", href: "/pdf" },
      { label: "Photo Fun", subtitle: "Turn photos into notes", href: "/image" },
      { label: "My Cards", subtitle: "Review your cuties", href: "/flashcards" },
      { label: "Quiz Time!", subtitle: "Super fun knowledge check", href: "/quiz" },
      { label: "Quick Study", subtitle: "Fast card flip session", href: "/flashcards" },
    ],
    xpUnit: "Stars",
    levelName: "Sparkle",
    levelTitles: ["Baby Star", "Twinkle", "Sparkle", "Shine", "Glow", "Radiant", "Supernova", "Galaxy"],
    achievementsTitle: "My Star Collection",
    achievements: [
      { title: "First Star!", subtitle: "Completed your very first quiz" },
      { title: "7 Days Shining", subtitle: "Studied 7 days in a row" },
      { title: "Midnight Sparkle", subtitle: "Studied by starlight" },
      { title: "Card Queen/King", subtitle: "Made 100+ cute cards" },
      { title: "Perfect Shine!", subtitle: "Got 100% on a quiz!" },
      { title: "Top Sparkle", subtitle: "In the top 10% — amazing!" },
    ],
    chatPlaceholder: "Ask Starry anything, cutie!",
    chatEmptyHeadline: "Hi there! What shall we learn?",
    chatEmptySubtext: "Starry is super excited to help! Ask anything — no question is too silly!",
    suggestedPrompts: [
      { title: "Explain this please!", subtitle: "Super clear explanation" },
      { title: "Make cute flashcards", subtitle: "Adorable study cards" },
      { title: "Summarize this~", subtitle: "Quick and sweet summary" },
      { title: "Quiz me!", subtitle: "Fun knowledge challenge" },
      { title: "Help me understand", subtitle: "Starry's gentle guide" },
    ],
    floatingButtonText: "Ask Starry!",
    insights: [
      { text: "You sparkle brightest in the evenings!", stat: "Evening" },
      { text: "Card memory boosted by 18%!", stat: "+18%" },
      { text: "Quiz scores up a sparkly 23%!", stat: "+23%" },
    ],
  },
};

export function getPersona(theme: string): ThemePersona {
  return PERSONAS[theme] ?? PERSONAS["dark"];
}
