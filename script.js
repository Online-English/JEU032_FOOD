// =========================================================================
// --- BASE DE DONNÉES CULINAIRE (200 Mots de la Nourriture sur 10 Niveaux) ---
// =========================================================================
const foodData = [
    // NIVEAU 1 : Les Fruits Essentiels (20 mots)
    { en: "Apple", fr: "Pomme", emoji: "🍎", level: 1 },
    { en: "Banana", fr: "Banane", emoji: "🍌", level: 1 },
    { en: "Orange", fr: "Orange", emoji: "🍊", level: 1 },
    { en: "Strawberry", fr: "Fraise", emoji: "🍓", level: 1 },
    { en: "Grape", fr: "Raisin", emoji: "🍇", level: 1 },
    { en: "Lemon", fr: "Citron", emoji: "🍋", level: 1 },
    { en: "Peach", fr: "Pêche", emoji: "🍑", level: 1 },
    { en: "Pear", fr: "Poire", emoji: "🍐", level: 1 },
    { en: "Watermelon", fr: "Pastèque", emoji: "🍉", level: 1 },
    { en: "Pineapple", fr: "Ananas", emoji: "🍍", level: 1 },
    { en: "Cherry", fr: "Cerise", emoji: "🍒", level: 1 },
    { en: "Mango", fr: "Mangue", emoji: "🥭", level: 1 },
    { en: "Plum", fr: "Prune", emoji: "🍑", level: 1 },
    { en: "Raspberry", fr: "Framboise", emoji: "🍓", level: 1 },
    { en: "Blueberry", fr: "Myrtille", emoji: "🫐", level: 1 },
    { en: "Kiwi", fr: "Kiwi", emoji: "🥝", level: 1 },
    { en: "Fig", fr: "Figue", emoji: "🫚", level: 1 },
    { en: "Melon", fr: "Melon", emoji: "🍈", level: 1 },
    { en: "Apricot", fr: "Abricot", emoji: "🍊", level: 1 },
    { en: "Pomegranate", fr: "Grenade", emoji: "🍅", level: 1 },

    // NIVEAU 2 : Les Légumes du Potager (20 mots)
    { en: "Tomato", fr: "Tomate", emoji: "🍅", level: 2 },
    { en: "Potato", fr: "Pomme de terre", emoji: "🥔", level: 2 },
    { en: "Carrot", fr: "Carotte", emoji: "🥕", level: 2 },
    { en: "Lettuce", fr: "Salade / Laitue", emoji: "🥬", level: 2 },
    { en: "Onion", fr: "Oignon", emoji: "🧅", level: 2 },
    { en: "Garlic", fr: "Ail", emoji: "🧄", level: 2 },
    { en: "Cucumber", fr: "Concombre", emoji: "🥒", level: 2 },
    { en: "Pepper", fr: "Poivron", emoji: "🫑", level: 2 },
    { en: "Spinach", fr: "Épinards", emoji: "🍃", level: 2 },
    { en: "Broccoli", fr: "Brocoli", emoji: "🥦", level: 2 },
    { en: "Zucchini", fr: "Courgette", emoji: "🥒", level: 2 },
    { en: "Eggplant", fr: "Aubergine", emoji: "🍆", level: 2 },
    { en: "Cabbage", fr: "Chou", emoji: "🥬", level: 2 },
    { en: "Mushroom", fr: "Champignon", emoji: "🍄", level: 2 },
    { en: "Peas", fr: "Petits pois", emoji: "🫛", level: 2 },
    { en: "Corn", fr: "Maïs", emoji: "🌽", level: 2 },
    { en: "Celery", fr: "Céleri", emoji: "🌿", level: 2 },
    { en: "Asparagus", fr: "Asperge", emoji: "🌱", level: 2 },
    { en: "Radish", fr: "Radis", emoji: "🍒", level: 2 },
    { en: "Pumpkin", fr: "Citrouille / Potiron", emoji: "🎃", level: 2 },

    // NIVEAU 3 : Viandes, Poissons & Protéines (20 mots)
    { en: "Meat", fr: "Viande", emoji: "🥩", level: 3 },
    { en: "Chicken", fr: "Poulet", emoji: "🍗", level: 3 },
    { en: "Beef", fr: "Bœuf", emoji: "🥩", level: 3 },
    { en: "Pork", fr: "Porc", emoji: "🥓", level: 3 },
    { en: "Fish", fr: "Poisson", emoji: "🐟", level: 3 },
    { en: "Salmon", fr: "Saumon", emoji: "🍣", level: 3 },
    { en: "Tuna", fr: "Thon", emoji: "🐟", level: 3 },
    { en: "Shrimp", fr: "Crevette", emoji: "🍤", level: 3 },
    { en: "Egg", fr: "Œuf", emoji: "🥚", level: 3 },
    { en: "Turkey", fr: "Dinde", emoji: "🦃", level: 3 },
    { en: "Duck", fr: "Canard", emoji: "🦆", level: 3 },
    { en: "Lamb", fr: "Agneau", emoji: "🐑", level: 3 },
    { en: "Ham", fr: "Jambon", emoji: "🥓", level: 3 },
    { en: "Sausage", fr: "Saucisse", emoji: "🌭", level: 3 },
    { en: "Bacon", fr: "Bacon", emoji: "🥓", level: 3 },
    { en: "Crab", fr: "Crabe", emoji: "🦀", level: 3 },
    { en: "Lobster", fr: "Homard", emoji: "🦞", level: 3 },
    { en: "Mussels", fr: "Moules", emoji: "🦪", level: 3 },
    { en: "Steak", fr: "Steak / Sauté", emoji: "🥩", level: 3 },
    { en: "Tofu", fr: "Tofu", emoji: "⬜", level: 3 },

    // NIVEAU 4 : Produits Laitiers & Féculents (20 mots)
    { en: "Milk", fr: "Lait", emoji: "🥛", level: 4 },
    { en: "Cheese", fr: "Fromage", emoji: "🧀", level: 4 },
    { en: "Butter", fr: "Beurre", emoji: "🧈", level: 4 },
    { en: "Yogurt", fr: "Yaourt", emoji: "🥛", level: 4 },
    { en: "Cream", fr: "Crème", emoji: "🥛", level: 4 },
    { en: "Bread", fr: "Pain", emoji: "🍞", level: 4 },
    { en: "Rice", fr: "Riz", emoji: "🍚", level: 4 },
    { en: "Pasta", fr: "Pâtes", emoji: "🍝", level: 4 },
    { en: "Flour", fr: "Farine", emoji: "🌾", level: 4 },
    { en: "Cereal", fr: "Céréales", emoji: "🥣", level: 4 },
    { en: "Noodles", fr: "Nouilles", emoji: "🍜", level: 4 },
    { en: "Oats", fr: "Avoine", emoji: "🌾", level: 4 },
    { en: "Toast", fr: "Pain grillé / Toast", emoji: "🍞", level: 4 },
    { en: "Baguette", fr: "Baguette", emoji: "🥖", level: 4 },
    { en: "Pancake", fr: "Pancake / Crêpe", emoji: "🥞", level: 4 },
    { en: "Waffle", fr: "Gaufre", emoji: "🧇", level: 4 },
    { en: "Biscuit", fr: "Biscuit", emoji: "🍪", level: 4 },
    { en: "Cracker", fr: "Biscuit salé", emoji: "🥨", level: 4 },
    { en: "Cottage cheese", fr: "Fromage blanc", emoji: "🥛", level: 4 },
    { en: "Margarine", fr: "Margarine", emoji: "🧈", level: 4 },

    // NIVEAU 5 : Condiments, Épices & Saveurs (20 mots)
    { en: "Salt", fr: "Sel", emoji: "🧂", level: 5 },
    { en: "Pepper spice", fr: "Poivre (Épice)", emoji: "🧂", level: 5 },
    { en: "Sugar", fr: "Sucre", emoji: "🍬", level: 5 },
    { en: "Oil", fr: "Huile", emoji: "🫗", level: 5 },
    { en: "Vinegar", fr: "Vinaigre", emoji: "🫗", level: 5 },
    { en: "Mustard", fr: "Moutarde", emoji: "🍯", level: 5 },
    { en: "Mayonnaise", fr: "Mayonnaise", emoji: "🥣", level: 5 },
    { en: "Ketchup", fr: "Ketchup", emoji: "🍅", level: 5 },
    { en: "Honey", fr: "Miel", emoji: "🍯", level: 5 },
    { en: "Spice", fr: "Épice", emoji: "🌶️", level: 5 },
    { en: "Cinnamon", fr: "Cannelle", emoji: "🫚", level: 5 },
    { en: "Ginger", fr: "Gingembre", emoji: "🫚", level: 5 },
    { en: "Vanilla", fr: "Vanille", emoji: "🌼", level: 5 },
    { en: "Parsley", fr: "Persil", emoji: "🌿", level: 5 },
    { en: "Mint", fr: "Menthe", emoji: "🌿", level: 5 },
    { en: "Basil", fr: "Basilic", emoji: "🌿", level: 5 },
    { en: "Chili", fr: "Piment", emoji: "🌶️", level: 5 },
    { en: "Sauce", fr: "Sauce", emoji: "🥣", level: 5 },
    { en: "Garlic powder", fr: "Ail en poudre", emoji: "🧄", level: 5 },
    { en: "Nutmeg", fr: "Noix de muscade", emoji: "🥜", level: 5 },

    // NIVEAU 6 : Les Boissons & Rafraîchissements (20 mots)
    { en: "Water", fr: "Eau", emoji: "💧", level: 6 },
    { en: "Juice", fr: "Jus de fruit", emoji: "🧃", level: 6 },
    { en: "Soda", fr: "Soda / Boisson gazeuse", emoji: "🥤", level: 6 },
    { en: "Tea", fr: "Thé", emoji: "🫖", level: 6 },
    { en: "Coffee", fr: "Café", emoji: "☕", level: 6 },
    { en: "Wine", fr: "Vin", emoji: "🍷", level: 6 },
    { en: "Beer", fr: "Bière", emoji: "🍺", level: 6 },
    { en: "Lemonade", fr: "Limonda / Citronnade", emoji: "🥛", level: 6 },
    { en: "Smoothie", fr: "Smoothie", emoji: "🥤", level: 6 },
    { en: "Hot chocolate", fr: "Chocolat chaud", emoji: "☕", level: 6 },
    { en: "Milkshake", fr: "Milkshake", emoji: "🥤", level: 6 },
    { en: "Iced tea", fr: "Thé glacé", emoji: "🥤", level: 6 },
    { en: "Cocktail", fr: "Cocktail", emoji: "🍹", level: 6 },
    { en: "Sparkling water", fr: "Eau pétillante", emoji: "🫧", level: 6 },
    { en: "Still water", fr: "Eau plate", emoji: "💧", level: 6 },
    { en: "Cider", fr: "Cidre", emoji: "🍾", level: 6 },
    { en: "Champagne", fr: "Champagne", emoji: "🍾", level: 6 },
    { en: "Sirup", fr: "Sirop", emoji: "🧪", level: 6 },
    { en: "Energy drink", fr: "Boisson énergisante", emoji: "⚡", level: 6 },
    { en: "Coconut water", fr: "Eau de coco", emoji: "🥥", level: 6 },

    // NIVEAU 7 : Desserts, Sucreries & Pâtisseries (20 mots)
    { en: "Cake", fr: "Gâteau", emoji: "🍰", level: 7 },
    { en: "Cookie", fr: "Cookie / Biscuit", emoji: "🍪", level: 7 },
    { en: "Chocolate", fr: "Chocolat", emoji: "🍫", level: 7 },
    { en: "Ice cream", fr: "Glace / Crème glacée", emoji: "🍦", level: 7 },
    { en: "Pie", fr: "Tarte", emoji: "🥧", level: 7 },
    { en: "Candy", fr: "Bonbon", emoji: "🍬", level: 7 },
    { en: "Donut", fr: "Donut / Beignet", emoji: "🍩", level: 7 },
    { en: "Pastry", fr: "Pâtisserie / Viennoiserie", emoji: "🥮", level: 7 },
    { en: "Croissant", fr: "Croissant", emoji: "🥐", level: 7 },
    { en: "Muffin", fr: "Muffin", emoji: "🧁", level: 7 },
    { en: "Cupcake", fr: "Cupcake", emoji: "🧁", level: 7 },
    { en: "Pudding", fr: "Flan / Pudding", emoji: "🍮", level: 7 },
    { en: "Sweets", fr: "Sucreries", emoji: "🍭", level: 7 },
    { en: "Lollipop", fr: "Sucette", emoji: "🍭", level: 7 },
    { en: "Brownie", fr: "Brownie", emoji: "🍫", level: 7 },
    { en: "Macaron", fr: "Macaron", emoji: "🍪", level: 7 },
    { en: "Custard", fr: "Crème anglaise", emoji: "🥣", level: 7 },
    { en: "Syrup dessert", fr: "Nappage / Sirop", emoji: "🫗", level: 7 },
    { en: "Cheesecake", fr: "Gâteau au fromage", emoji: "🍰", level: 7 },
    { en: "Caramel", fr: "Caramel", emoji: "🍯", level: 7 },

    // NIVEAU 8 : Fast-Food, Snacks & Street Food (20 mots)
    { en: "Burger", fr: "Burger / Hamburger", emoji: "🍔", level: 8 },
    { en: "Pizza", fr: "Pizza", emoji: "🍕", level: 8 },
    { en: "French fries", fr: "Frites", emoji: "🍟", level: 8 },
    { en: "Hot dog", fr: "Hot-dog", emoji: "🌭", level: 8 },
    { en: "Sandwich", fr: "Sandwich", emoji: "🥪", level: 8 },
    { en: "Taco", fr: "Taco", emoji: "🌮", level: 8 },
    { en: "Nuggets", fr: "Nuggets / Croquettes", emoji: "🍗", level: 8 },
    { en: "Chips", fr: "Chips (Sachet)", emoji: "🥔", level: 8 },
    { en: "Popcorn", fr: "Pop-corn", emoji: "🍿", level: 8 },
    { en: "Pretzel", fr: "Bretzel", emoji: "Pret", level: 8 },
    { en: "Kebab", fr: "Kebab", emoji: "🥙", level: 8 },
    { en: "Burrito", fr: "Burrito", emoji: "🌯", level: 8 },
    { en: "Onion rings", fr: "Rondelles d'oignon frites", emoji: "🧅", level: 8 },
    { en: "Wings", fr: "Ailerons de poulet / Wings", emoji: "🍗", level: 8 },
    { en: "Panini", fr: "Panini", emoji: "🥪", level: 8 },
    { en: "Wrap", fr: "Wrap", emoji: "🌯", level: 8 },
    { en: "Nachos", fr: "Nachos / Tortillas", emoji: "📐", level: 8 },
    { en: "Snack", fr: "En-cas / Snack", emoji: "🍿", level: 8 },
    { en: "Takeout", fr: "Plat à emporter", emoji: "🛍️", level: 8 },
    { en: "Fast food", fr: "Restauration rapide", emoji: "🍔", level: 8 },

    // NIVEAU 9 : Ustensiles de Cuisine & Équipement (20 mots)
    { en: "Knife", fr: "Couteau", emoji: "🔪", level: 9 },
    { en: "Fork spoon", fr: "Fourchette", emoji: "🍴", level: 9 },
    { en: "Spoon", fr: "Cuillère", emoji: "🥄", level: 9 },
    { en: "Plate", fr: "Assiette", emoji: "🍽️", level: 9 },
    { en: "Pan", fr: "Poêle (À frire)", emoji: "🍳", level: 9 },
    { en: "Pot", fr: "Casserole / Faitout", emoji: "🍲", level: 9 },
    { en: "Glass cup", fr: "Verre (Contenant)", emoji: "🥛", level: 9 },
    { en: "Cup", fr: "Tasse", emoji: "☕", level: 9 },
    { en: "Bowl", fr: "Bol", emoji: "🥣", level: 9 },
    { en: "Oven", fr: "Four", emoji: "🔥", level: 9 },
    { en: "Stove", fr: "Plaque de cuisson / Cuisinière", emoji: "🔥", level: 9 },
    { en: "Microwave", fr: "Micro-ondes", emoji: "🖥️", level: 9 },
    { en: "Blender", fr: "Mixeur / Blender", emoji: "🌪️", level: 9 },
    { en: "Toaster", fr: "Grille-pain", emoji: "🍞", level: 9 },
    { en: "Cutting board", fr: "Planche à découper", emoji: "🔲", level: 9 },
    { en: "Whisk", fr: "Fouet de cuisine", emoji: "🪢", level: 9 },
    { en: "Ladle", fr: "Louche", emoji: "🥄", level: 9 },
    { en: "Grater", fr: "Rape", emoji: "📐", level: 9 },
    { en: "Colander", fr: "Passoire", emoji: "🕸️", level: 9 },
    { en: "Peeler", fr: "Économe / Éplucheur", emoji: "✂️", level: 9 },

    // NIVEAU 10 : Verbes de Cuisson & Préparation Pro (20 mots)
    { en: "Cook", fr: "Cuisiner / Cuire", emoji: "🍳", level: 10 },
    { en: "Bake", fr: "Cuire au four (Pâtisserie)", emoji: "🍰", level: 10 },
    { en: "Boil", fr: "Bouillir / Faire bouillir", emoji: "🫧", level: 10 },
    { en: "Fry", fr: "Frire / Faire frire", emoji: "🍳", level: 10 },
    { en: "Chop", fr: "Hacher / Couper en morceaux", emoji: "🔪", level: 10 },
    { en: "Slice", fr: "Trancher / Couper en rondelles", emoji: "🔪", level: 10 },
    { en: "Mix", fr: "Mélanger", emoji: "🔄", level: 10 },
    { en: "Stir", fr: "Remuer", emoji: "🥄", level: 10 },
    { en: "Grill", fr: "Griller", emoji: "🔥", level: 10 },
    { en: "Peel verb", fr: "Éplucher / Peler", emoji: "✂️", level: 10 },
    { en: "Pour", fr: "Verser", emoji: "🫗", level: 10 },
    { en: "Grate", fr: "Râper", emoji: "📐", level: 10 },
    { en: "Whisk verb", fr: "Fouetter / Battre", emoji: "🪢", level: 10 },
    { en: "Melt", fr: "Fondre / Faire fondre", emoji: "💧", level: 10 },
    { en: "Simmer", fr: "Mijoter", emoji: "🫧", level: 10 },
    { en: "Roast", fr: "Rôtir", emoji: "🍗", level: 10 },
    { en: "Steam", fr: "Cuire à la vapeur", emoji: "💨", level: 10 },
    { en: "Weigh", fr: "Peser", emoji: "⚖️", level: 10 },
    { en: "Squeeze", fr: "Presser (Un agrume)", emoji: "🍋", level: 10 },
    { en: "Spread verb", fr: "Étaler / Tartiner", emoji: "🍞", level: 10 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteIngredients = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES CULINAIRES ---
const badgesDatabase = [
    { id: "first_perfect", title: "Chef Étoilé ! 🎯", desc: "Un sans-faute de 10/10 en Service Brasserie. Dressage parfait.", icon: "🧑‍🍳", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Feu Sacré ! 🔥", desc: "Série légendaire de 15 assiettes envoyées à la suite sans aucune erreur.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Coup de Feu Éclair 🕒", desc: "20 commandes validées en mode Coup de Feu Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,243,255,0.4)]" },
    { id: "polyglotte", title: "Grand Maître Chef 🦾", desc: "Tu as ouvert l'accès aux techniques de cuisson du niveau 10.", icon: "🏆", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = foodData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_food', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-fire text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-fire text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0066', '#00F3FF', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ASSIETTES RETOURNÉES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_food', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_food', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTÈME DE GRADES EN BRIGADE ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Plongeur Stagiaire 🧼";
    if (pLevel >= 3) title = "Commis de Cuisine 🔪";
    if (pLevel >= 6) title = "Chef de Partie Spécialisé 🍳";
    if (pLevel >= 8) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Sous-Chef de Brigade 🥈";
    if (pLevel >= 12) title = "Chef de Cuisine Exécutif 🥇";
    if (pLevel >= 15) title = "Maître de la Gastronomie G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la rupture de ton contrat d'atelier et la perte de toutes tes étoiles de chef ?")) {
        const keysToRemove = ['oe_total_points_food', 'oe_high_quiz_food', 'oe_high_speak_food', 'oe_high_timeattack_food', 'oe_max_streak_food', 'oe_fav_food', 'oe_error_history_food', 'oe_unlocked_badges_food'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteIngredients = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Profil réinitialisé ! Retour à la plonge de pré-saison.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_food', totalPoints);
    localStorage.setItem('oe_high_quiz_food', highScores.quiz);
    localStorage.setItem('oe_high_speak_food', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_food', highScores.timeattack);
    localStorage.setItem('oe_max_streak_food', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_food')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_food')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_food')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_food')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_food')) || 0;
    favoriteIngredients = JSON.parse(localStorage.getItem('oe_fav_food')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_food')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_food')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}