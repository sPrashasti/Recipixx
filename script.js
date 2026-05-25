const featured = [
  {
    id: "r1",
    image: "r1.png",
    titles: { en: "Masala Chicken Curry", hi: "मसाला चिकन करी", ta: "மசாலா சிக்கன் करी", te: "మసాలా చికెన్ కర్రీ", kn: "ಮಸಾಲೆ ಚಿಕನ್ ಕರ್ರಿ", mr: "मसाला चिकन करी", bn: "মসাला চিকেন কারী" },
    summary: { en: "A rich, spiced chicken curry with layered flavors and aromatic masalas.", hi: "मसालेदार और सुगंधित चिकन करी।", ta: "சுவைமிகு மசாலா சிக்கன் கிரீ.", te: "సువాసన గల మసాలా చికెన్ కర్రీ.", kn: "ಸುಗ್ಗಿ ಮಸಾಲೆ ಚಿಕನ್ ಕರಿ.", mr: "सुगंधी मसाल्यांची चिकन करी.", bn: "মশলাদার সুগন্ধি চিকেন কারি।" },
    cuisine: "Indian",
    ingredients: [
      "1 kg chicken (cut)",
      "3 onions, finely sliced",
      "2 tomatoes, pureed",
      "2 tbsp ginger-garlic paste",
      "2 tsp red chili powder",
      "1 tsp turmeric",
      "2 tsp garam masala",
      "Salt to taste",
      "Coriander leaves"
    ],
    instructions: [
      "Heat oil; fry onions until golden-brown. Remove half for garnish.",
      "Add ginger-garlic paste and sauté 2 mins.",
      "Add tomato puree and cook until oil separates.",
      "Add spices (chili, turmeric), then add chicken; cook till browned.",
      "Add water, simmer 25–30 mins until chicken is tender.",
      "Adjust salt, sprinkle garam masala and coriander. Serve hot."
    ]
  },
  {
    id: "r2",
    image: "r2.png",
    titles: { en: "Paneer Butter Masala", hi: "पनीर बटर मसाला", ta: "பனீர்பட்டர் மசாலா", te: "Paneer Butter Masala", kn: "Paneer Butter Masala", mr: "पनीर बटर मसाला", bn: "পনির বাটার মাসালা" },
    summary: { en: "Creamy tomato gravy with soft paneer cubes — comfort classic.", hi: "क्रीमी टमाटर ग्रेवी में नरम पनीर।", ta: "க்ரீமி தக்காளி சாஸ் மற்றும் மெல்லிய பனீர்.", te: "క్రీమి టమాటో గ్రేవీతో నెమలి పన్నీర్.", kn: "ಕ್ರೀಮಿ ಟೊಮೆಟೊ ಗ್ರೇವಿ ಮತ್ತು ಪನೀರ್.", mr: "क्रीमी टोमॅटो ग्रेवी व नरम पनीर.", bn: "ক্রিমি টমেটো গ্রেভি ও পনির।" },
    cuisine: "Indian (North)",
    ingredients: [
      "250g paneer, cubes",
      "3 tbsp butter",
      "2 onions, chopped",
      "3 tomatoes, pureed",
      "1/2 cup cream",
      "1 tsp garam masala",
      "Kasuri methi, salt"
    ],
    instructions: [
      "Sauté onions in butter till translucent.",
      "Add tomato puree and cook; add spices.",
      "Gently add paneer cubes and simmer 5–7 mins.",
      "Stir in cream, kasuri methi; garnish and serve."
    ]
  },
  {
    id: "r3",
    image: "r3.png",
    titles: { en: "Classic Italian Pasta Carbonara", hi: "पास्ता कार्बोनारा", ta: "பாஸ்தா கார்பனாரா", te: "పాస్తా కార్బోనారా", kn: "ಪಾಸ್ತಾ ಕಾರ್ಬೊನಾರಾ", mr: "पास्ता कार्बोनारा", bn: "পাস্তা কার্বোনারা" },
    summary: { en: "Creamy egg-cheese sauce with pancetta (or bacon) & black pepper.", hi: "क्रीमी अंडे-चीज़ सॉस के साथ।", ta: "க்ரீமி முட்டை-சீஸ் சாஸ்.", te: "క్రీమి ఎగ్-చీజ్ సాస్.", kn: "ಕ್ರೀಮ್ಟೆ ಎಗ್-ಚೀಸ್ ಸಾಸ್.", mr: "क्रीमी अंडी-चीज सॉस.", bn: "ক্রিমি এগ-চিজ সস।" },
    cuisine: "Continental",
    ingredients: [
      "250g spaghetti",
      "100g pancetta or bacon",
      "2 large eggs + 1 yolk",
      "1/2 cup grated Parmesan",
      "Freshly ground black pepper",
      "Salt"
    ],
    instructions: [
      "Cook spaghetti until al dente; reserve pasta water.",
      "Fry pancetta until crisp. Mix eggs, yolk and cheese in bowl.",
      "Toss hot pasta with pancetta off heat, add egg-cheese mix quickly using pasta water to create glossy sauce.",
      "Season with black pepper and serve immediately."
    ]
  },
  {
    id: "r4",
    image: "r4.png",
    titles: { en: "Hyderabadi Biryani", hi: "हैदराबादी बिरयानी", ta: "ஹைதராபாதி பிரியாணி", te: "హైదరాబాది బిర్యానీ", kn: "ಹೈದರಾಬಾದ್ ಬಿರಿಯಾನಿ", mr: "हैदराबादी बिर्याणी", bn: "হায়দ্রাবাদি বিরিয়ানি" },
    summary: { en: "Aromatic layered rice & marinated meat with saffron notes.", hi: "खुशबूदार परतदार बिरयानी।", ta: "அரங்காரமான கலவை அரிசி.", te: "సువాసన గల బిర్యానీ.", kn: "ಮುವ್ವೆ ಸುವಾಸನೆ ಬಿರಿಯಾನಿ.", mr: "सुगंधी स्तरित बिर्याणी.", bn: "সুগন্ধি স্তরযুক্ত বিরিয়ানি।" },
    cuisine: "Indian (Hyderabadi)",
    ingredients: [
      "Basmati rice 500g",
      "Chicken 1 kg (marinated)",
      "Yogurt, fried onions, mint, coriander",
      "Saffron soaked in milk",
      "Biryani masala"
    ],
    instructions: [
      "Parboil rice with whole spices.",
      "Layer marinated chicken and rice, garnish with fried onions and saffron milk.",
      "Dum cook on low heat 25–30 mins until aromatic.",
      "Serve with raita and salad."
    ]
  },
  {
    id: "r5",
    image: "r5.png",
    titles: { en: "Korean Bibimbap", hi: "कोरियन बिबिंबाप", ta: "கொரியன் பிடிம்பாப்", te: "కొరియన్ బిబింబాప్", kn: "ಕೊರಿಯನ್ ಬಿಬಿಂಬಾಪ್", mr: "कोरियन बिबिंबाप", bn: "কোরিয়ান বিবিমবাপ" },
    summary: { en: "Mixed rice bowl with seasoned veggies, egg and gochujang.", hi: "मिश्रित चावल कटोरा।", ta: "இடைநிலையர் சாதம்.", te: "మిక్స్ రైస్ బౌల్.", kn: "ಮಿಶ್ರಿತ ಅನ್ನ ಬೌಲ್.", mr: "मिश्रित भात डिश.", bn: "মিশ্রিত ভাত পাত্র।" },
    cuisine: "Asian",
    ingredients: [
      "Cooked rice",
      "Assorted veggies: spinach, carrots, bean sprouts",
      "Gochujang (chili paste)",
      "Fried egg",
      "Soy sauce, sesame oil"
    ],
    instructions: [
      "Sauté each vegetable separately with mild seasoning.",
      "Assemble warm rice in a bowl; arrange veggies, place egg on top.",
      "Add gochujang, sesame oil; mix well before eating."
    ]
  },
  {
    id: "r6",
    image: "r6.png",
    titles: { en: "Sushi — Salmon Maki", hi: "सुषि सलमन माकी", ta: "சுஷி சால்மன் மாகி", te: "సుషి సాల్మన్ మాకి", kn: "ಸುಶಿ ಸ್ಯಾಲ್ಮನ್ ಮಾಕಿ", mr: "सुशी सॅल्मन माकी", bn: "সুশি স্যালমন মাকি" },
    summary: { en: "Classic salmon maki rolls with seasoned sushi rice & nori.", hi: "क्लासिक सलमन रोल्स।", ta: "சாமன் மாக்கி ரோல்ஸ்.", te: "సాల్మన్ మాకి రోల్స్.", kn: "ಸಾಮನ್ ರೋಲ್ಸ್.", mr: "सॅल्मन रोल्स.", bn: "স্যালমন রোলস।" },
    cuisine: "Continental / Asian",
    ingredients: [
      "Sushi rice",
      "Nori sheets",
      "Fresh salmon slices",
      "Rice vinegar, sugar, salt",
      "Soy sauce, wasabi"
    ],
    instructions: [
      "Prepare sushi rice with vinegar seasoning.",
      "Place nori on bamboo mat, spread rice thinly, add salmon and roll tightly.",
      "Slice into pieces; serve with soy and wasabi."
    ]
  },
  {
    id: "r7",
    image: "r7.png",
    titles: { en: "Methi Thepla (Gujarati)", hi: "मेथी थेपला", ta: "மெத்தி தேப்பிளா", te: "మెథి తీంపలు", kn: "ಮೆಥಿ ತೇಪ್ಲಾ", mr: "मेथी थेपला", bn: "মেথি থেপলা" },
    summary: { en: "Spiced fenugreek flatbreads — travel friendly and flavorful.", hi: "मसालेदार मेथी फ्लैटब्रेड।", ta: "मसாலான மெத்து ரொட்டி.", te: "रुచికరమైన మెంతి రొట్టె.", kn: "ಚಟ್ಕಿನ ಮೆಂತಿ ರೊಟ್ಟಿ.", mr: "मसालेदार मेथी पराठा.", bn: "গন্ধিত মেথি রুটি।" },
    cuisine: "Indian (Gujarati)",
    ingredients: [
      "Whole wheat flour 2 cups",
      "Fresh methi leaves 1 cup finely chopped",
      "Turmeric, red chili, carom seeds, salt",
      "Yogurt or oil to knead"
    ],
    instructions: [
      "Mix flour, methi, spices and knead into soft dough.",
      "Roll into thin rotis and pan cook with ghee/oil until golden.",
      "Serve with pickles or yogurt."
    ]
  },
  {
    id: "r8",
    image: "r8.png",
    titles: { en: "Pav Bhaji", hi: "पाव भाजी", ta: "பாவ் பாஜி", te: "పావ్ భాజీ", kn: "ಪಾವ್ ಭಾಜಿ", mr: "पाव भाजी", bn: "পাভ ভাজি" },
    summary: { en: "Mumbai's streetfood — spiced mixed vegetable mash with buttery pav.", hi: "मशहूर मंबई स्ट्रीट फूड।", ta: "மும்பை ஸ்ட்ரீट உணவு.", te: "ముంబై స్ట్రీట్ ఫుడ్.", kn: "ಮುಂಬೈ స్ట్రీట్ ఫుడ్.", mr: "मुंबई स्ट्रीट फूड.", bn: "মুম্বাই স্ট্রিট ফুড।" },
    cuisine: "Indian (Streetfood)",
    ingredients: [
      "Mixed vegetables (potato, peas, cauliflower)",
      "Pav bhaji masala",
      "Butter, onions, tomatoes, lemon"
    ],
    instructions: [
      "Boil vegetables and mash coarsely.",
      "Prepare tadka: sauté onions, tomatoes, add bhaji masala and vegetables; simmer.",
      "Serve with buttered pav and chopped onions."
    ]
  },
  {
    id: "r9",
    image: "r9.png",
    titles: { en: "Rogan Josh", hi: "रोगन जोश", ta: "ரோகம் ஜோஷ்", te: "రోగన్ జోష్", kn: "ರೋಗನ್ ಜೋಶ್", mr: "रोगन जोश", bn: "রোগান জশ" },
    summary: { en: "Kashmiri lamb curry with rich spice and yogurt base.", hi: "कश्मीरी लाख करी।", ta: "காஷ்மிரி மட்டன் ரசம்.", te: "కాష్మీర్ మటన్ కర్రీ.", kn: "ಕಾಶ್ಮೀರ್ ಮೆಟನ್ ಕರಿ.", mr: "काश्मीरी मटण करी.", bn: "কাশ্মিরি মাটন কারি।" },
    cuisine: "Indian (Kashmiri)",
    ingredients: [
      "Lamb pieces 1 kg",
      "Yogurt, Kashmiri red chili, fennel powder",
      "Ginger-garlic, ghee"
    ],
    instructions: [
      "Marinate lamb in yogurt and spices.",
      "Slow cook in ghee with aromatic spices until tender.",
      "Finish with saffron and serve with steamed rice."
    ]
  },
  {
    id: "r10",
    image: "r10.png",
    titles: { en: "Shakshuka", hi: "शक्शुका", ta: "ஷாக்ஷூகா", te: "శక్సూకా", kn: "ಶಾಕ್ಷುಕಾ", mr: "शक्शुका", bn: "শাকশুকা" },
    summary: { en: "Poached eggs in a spiced tomato-pepper stew — Mediterranean favorite.", hi: "टमाटर और मिर्च का सॉस में अंडे।", ta: "தக்காளி மிலகாய் சோஸில் முட்டை.", te: "తమోటా మిరప కూరలో ఉడుక్కొన్న గుడ్లు.", kn: "ಟೊಮೇಟೊ ಮಿಲಗಾ ಶೋಸ್‌ನಲ್ಲಿ ಮೊಟ್ಟೆಗಳು.", mr: "टमाटर मिरची स्ट्यूमध्ये अंडी.", bn: "টমেটো-মরিচ স্ট্যুতে ডিম।" },
    cuisine: "Mediterranean",
    ingredients: [
      "Tomatoes, bell peppers, onions",
      "Spices: cumin, paprika",
      "Eggs, parsley, olive oil"
    ],
    instructions: [
      "Sauté peppers and onions; add tomatoes and spices and simmer.",
      "Crack eggs into the stew; cover and cook until eggs set.",
      "Garnish with parsley and serve with crusty bread."
    ]
  },
  {
    id: "r11",
    image: "r11.png",
    titles: { en: "Miso Soup with Tofu", hi: "मिसो सूप विथ टोफू", ta: "மிசோ சூப்", te: "మిసో సూప్", kn: "ಮಿಸೋ ಸೂಪ್", mr: "मिसो सूप", bn: "মিসো সূপ" },
    summary: { en: "Comforting Japanese broth with tofu, seaweed & scallions.", hi: "जापानी ब्रॉथ टोफू के साथ।", ta: "ஜாபனீஸ் ஸ்டாக்.", te: "జపనీస్ సూప్.", kn: "ಜಪಾನೀಸ್ ಸೂಪ್.", mr: "जपानी सूप.", bn: "জাপানিজ সূপ।" },
    cuisine: "Asian",
    ingredients: [
      "Dashi or vegetable stock",
      "Miso paste",
      "Tofu cubes, wakame seaweed, spring onions"
    ],
    instructions: [
      "Heat stock; dissolve miso paste in a little stock and return to pot.",
      "Add tofu and wakame; warm gently without boiling.",
      "Serve garnished with scallions."
    ]
  },
  {
    id: "r12",
    image: "r12.png",
    titles: { en: "Chocolate Lava Cake", hi: "चॉकलेट लावा केक", ta: "சாக்லேட் லாவா கேக்", te: "చాకొలెట్ లావా கேக்", kn: "ಚಾಕೊಲೇಟ್ ಲಾವಾ ಕೇಕ್", mr: "चॉकलेट लावा केक", bn: "চকলেট লাভা কেক" },
    summary: { en: "Molten center chocolate cake — indulgent dessert for all cuisines.", hi: "गलन केंद्र चॉकलेट केक।", ta: "மினிதிரு மைய சாக்லேट கேக்.", te: "ద్రవ కేంద్ర చాక్లెట్ కేక్.", kn: "ಮುಖ್ಯ ದ್ರವ ಚಾಕಲೆಟ್ ಕೇಕ್.", mr: "मोल्टन केंद्र चॉकलेट केक.", bn: "গলো কেন্দ্রীয় চকলেট কেক।" },
    cuisine: "Dessert",
    ingredients: [
      "Dark chocolate 150g",
      "Butter 100g",
      "Sugar 100g",
      "Eggs 3",
      "Flour 50g"
    ],
    instructions: [
      "Melt chocolate and butter together.",
      "Whisk eggs and sugar until pale; fold in chocolate and flour.",
      "Pour into ramekins and bake 10–12 mins at high heat until edges set and center soft."
    ]
  }
];

/* ========== UI translations for static labels ========== */
const uiText = {
  en: {
    featured: "Featured recipes",
    searchResults: "Search results",
    heroTitle: "Discover recipes from across India & the world",
    heroSub: "Search by dish name or ingredient. Explore curated featured recipes below — click Read more to see ingredients & step-by-step instructions.",
    readMore: "Read more",
    readLess: "Read less",
    viewFull: "View full recipe",
    tryThese: "Try these:",
    heroEyebrow: "World Cuisine Explorer",
    quickTipsTitle: "Quick tips",
    quickTips1: "Try ingredient search: chicken, potato, paneer",
    quickTips2: "Featured recipes include continental and regional Indian dishes",
    quickTips3: "Click on a recipe card to view full details"
  },
  hi: {
    featured: "विशेष व्यंजन",
    searchResults: "खोज परिणाम",
    heroTitle: "भारत और दुनिया भर से व्यंजन खोजें",
    heroSub: "डिश नाम या सामग्री से खोजें। नीचे दिए गए व्यंजनों को एक्सप्लोर करें — सामग्री और विधि के लिए 'Read more' पर क्लिक करें।",
    readMore: "और पढ़ें",
    readLess: "कम पढ़ें",
    viewFull: "पूरा नुस्खा देखें",
    tryThese: "इन्हें आज़माएं:",
    heroEyebrow: "\u0935\u093f\u0936\u094d\u0935 \u0935\u094d\u092f\u0902\u091c\u0928 \u0916\u094b\u091c\u0915\u0930\u094d\u0924\u093e",
    quickTipsTitle: "त्वरित सुझाव",
    quickTips1: "सामग्री खोजें: chicken, potato, paneer (चिकन, आलू, पनीर)",
    quickTips2: "विशेष व्यंजनों में महाद्वीपीय और क्षेत्रीय भारतीय व्यंजन शामिल हैं",
    quickTips3: "पूरा विवरण देखने के लिए किसी भी व्यंजन कार्ड पर क्लिक करें"
  },
  ta: { featured: "முகம்", searchResults: "தேடல் முடிவுகள்", heroTitle: "உலகம் முழுவதும் சமையல் கண்டுபிடிக்கவும்", heroSub: "வகை பெயர் அல்லது பொருள் மூலம் தேடவும்.", readMore: "மேலும் படிக்க", readLess: "குறைந்த படி", viewFull: "முழு சமையல் காண்க", tryThese: "இவற்றை முயற்சிக்கவும்:", quickTipsTitle: "விரைவு குறிப்புகள்", quickTips1: "தேடல்: chicken, potato, paneer", quickTips2: "உள்நாட்டு மற்றும் உலகளாவிய உணவுகள் உள்ளன", quickTips3: "மேலும் தகவலுக்கு கார்டில் கிளிக் செய்யவும்" },
  te: { featured: "ఫీచర్ రెసిపీలు", searchResults: "శోధన ఫలితాలు", heroTitle: "భారతదేశం మరియు ప్రపంచం నుంచి వంటకాలు కనుగొనండి", heroSub: "వంటకం పేరు లేదా పదార్థం ద్వారా శోధించండి.", readMore: "మరింత చదవండి", readLess: "తక్కువ", viewFull: "పూర్తి రెసిపీ చూడండి", tryThese: "ఇవి ప్రయత్నించండి:", quickTipsTitle: "చిట్కాలు", quickTips1: "శోధన: chicken, potato, paneer", quickTips2: "స్థానిక మరియు అంతర్జాతీయ వంటకాలు ఉన్నాయి", quickTips3: "వివరాల కోసం కార్డ్ క్లిక్ చేయండి" },
  kn: { featured: "ವೈಶಿಷ್ಟ್ಯಗೊಳಿಸಿದ ವಾಟಿಕೆ", searchResults: "ಶೋಧನೆ ಫಲಿತಾಂಶಗಳು", heroTitle: "ಭಾರತ ಮತ್ತು ಜಾಗತಿಕ ರುಚಿಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ", heroSub: "ವಿಧಾನದ ಹೆಸರು ಅಥವಾ ಪದಾರ್ಥದಿಂದ ಹುಡುಕಿ.", readMore: "ಮುಂದೆ ಓದು", readLess: "ಕಮ್ಮಿ ಓದು", viewFull: "ಪೂರ್ಣ ಪಾಕವಿಧಾನ ನೋಡಿ", tryThese: "ಇವುಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ:", quickTipsTitle: "ತ್ವರಿತ ಸಲಹೆಗಳು", quickTips1: "ಹುಡುಕಿ: chicken, potato, paneer", quickTips2: "ಪ್ರಾದೇಶಿಕ ಮತ್ತು ವಿದೇಶಿ ತಿನಿಸುಗಳು ಲಭ್ಯವಿದೆ", quickTips3: "ಸಂಪೂರ್ಣ ಮಾಹಿತಿಗಾಗಿ ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ" },
  mr: { featured: "विशेष पाक", searchResults: "शोध परिणाम", heroTitle: "भारत व जगभरातील पाककृती शोधा", heroSub: "डिश नाव किंवा घटकांनी शोधा.", readMore: "अधिक वाचा", readLess: "कमी वाचा", viewFull: "पूर्ण पाककृती पहा", tryThese: "हे करून पहा:", quickTipsTitle: "त्वरित टिप्स", quickTips1: "शोधून पहा: chicken, potato, paneer", quickTips2: "विशेष पाककृतींमध्ये भारतीय व जागतिक पदार्थ आहेत", quickTips3: "अधिक माहितीसाठी कार्डवर क्लिक करा" },
  bn: { featured: "বৈশিষ্ট্যপ্রাপ্ত রেসিপি", searchResults: "সার্চ ফলাফল", heroTitle: "ভারত ও বিশ্বজুড়ে রেসিপি খুঁজুন", heroSub: "ডিশ নাম বা উপাদান দিয়ে খুঁজুন.", readMore: "আরও পড়ুন", readLess: "কম পড়ুন", viewFull: "সম্পূর্ণ রেসিপি দেখুন", tryThese: "এগুলো চেষ্টা করুন:", quickTipsTitle: "চটজলদি টিপস", quickTips1: "খুঁজুন: chicken, potato, paneer", quickTips2: "আঞ্চলিক ও আন্তর্জাতিক উভয় রেসিপি রয়েছে", quickTips3: "বিস্তারিত দেখতে কার্ডে ক্লিক করুন" }
};

// Dynamic assignments for eyebrow translations using unicode escape characters to avoid UTF-8 API issues
uiText.ta.heroEyebrow = "\u0b89\u0bb2\u0b95 \u0b89\u0ba3\u0bb5\u0bc1 \u0b86\u0baf\u0bcd\u0bb5\u0bbe\u0bb3\u0bb0\u0bcd";
uiText.te.heroEyebrow = "\u0c2a\u0c4d\u0c30\u0c2a\u0c02\u0c1a \u0c35\u0c02\u0c1f\u0c15\u0c3e\u0c32 \u0c05\u0c28\u0c4d\u0c35\u0c47\u0c37\u0c15\u0c41\u0c21\u0c41";
uiText.kn.heroEyebrow = "\u0cb5\u0cbf\u0cb6\u0ccd\u0cb5 \u0c85\u0ca1\u0cc1\u0c97\u0cc6 \u0cb8\u0c82\u0cb6\u0ccb\u0ca7\u0c95";
uiText.mr.heroEyebrow = "\u091c\u093e\u0917\u0924\u093f\u0915 \u092a\u093e\u0915\u0915\u0943\u0924\u0940 \u0936\u094b\u0927\u0915";
uiText.bn.heroEyebrow = "\u09ac\u09bf\u09b6\u09cd\u09ac \u09b0\u09a8\u09cd\u09a7\u09a8\u09b6\u09c8\u09b2\u09c0 \u0985\u09a8\u09c1\u09b8\u09a8\u09cd\u09a7\u09be\u09a8\u0995\u09be\u09b0\u09c0";

/* ========== Render featured grid into DOM ========== */
const featuredGrid = document.getElementById("featuredGrid");
const langSelect = document.getElementById("langSelect");
const uiHeroTitle = document.getElementById("uiHeroTitle");
const uiHeroSub = document.getElementById("uiHeroSub");
const featuredTitle = document.getElementById("featuredTitle");

function renderFeatured(language = "en") {
  featuredGrid.innerHTML = "";

  // Show shimmer skeletons while translating
  if (language !== "en") {
    featuredGrid.innerHTML = featured.map(() => `
      <div class="shimmer-card">
        <div class="shimmer-elem w-full h-44 rounded-2xl"></div>
        <div class="shimmer-elem w-2/3 h-5 mt-3 rounded"></div>
        <div class="shimmer-elem w-full h-4 mt-2 rounded"></div>
        <div class="shimmer-elem w-1/2 h-4 mt-2 rounded"></div>
        <div class="shimmer-elem w-24 h-8 rounded-full mt-auto"></div>
      </div>
    `).join("");
  }

  // Translate all cards in parallel, then render
  Promise.all(featured.map(async (r) => {
    let ingredients = r.ingredients;
    let instructions = r.instructions;

    if (language !== "en") {
      [ingredients, instructions] = await Promise.all([
        Promise.all(r.ingredients.map(i => translateText(i, language))),
        Promise.all(r.instructions.map(s => translateText(s, language)))
      ]);
    }

    return { r, ingredients, instructions };
  })).then((cards) => {
    featuredGrid.innerHTML = "";
    cards.forEach(({ r, ingredients, instructions }) => {
      const card = document.createElement("article");
      card.className = "card-blob p-5 flex flex-col justify-between";

      card.innerHTML = `
        <div>
          <div class="overflow-hidden rounded-2xl mb-4 shadow-sm relative group">
            <img src="${r.image}" alt="${r.titles[language] || r.titles.en}" class="feature-img mb-0" onerror="this.onerror=null;this.style.filter='grayscale(30%)';this.src='https://via.placeholder.com/400x240?text=Image+Coming+Soon'"/>
            <span class="absolute top-3 right-3 cuisine-tag text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">${r.cuisine}</span>
          </div>
          <h4 class="text-[17px] font-serif font-bold text-[#2D1A12] mb-1.5 leading-snug">${r.titles[language] || r.titles.en}</h4>
          <p class="text-xs text-[#7E6C62] leading-relaxed mb-4 line-clamp-2 h-9 overflow-hidden">${r.summary[language] || r.summary.en}</p>
        </div>
        
        <div>
          <div class="flex items-center justify-end pt-1">
            <button class="read-btn btn-luxe btn-luxe-secondary w-full">${uiText[language].readMore}</button>
          </div>
          <div class="card-details text-xs">
            <hr class="my-4 border-[#EBDCD0]/60"/>
            <h5 class="font-bold font-serif text-[#2D1A12] mb-2.5 text-xs uppercase tracking-wider">Ingredients</h5>
            <ul class="ingredient-list space-y-1.5 pl-1 mb-4 text-[#7E6C62] text-[11px] leading-relaxed">
              ${ingredients.map(i => `<li class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-[#B26A4A] shrink-0"></span><span>${i}</span></li>`).join("")}
            </ul>
            <h5 class="font-bold font-serif text-[#2D1A12] mb-2.5 text-xs uppercase tracking-wider">Method</h5>
            <ol class="step-list list-decimal ml-4 pl-1 text-[#7E6C62] text-[11px] leading-relaxed space-y-2">
              ${instructions.map(s => `<li>${s}</li>`).join("")}
            </ol>
          </div>
        </div>
      `;

      featuredGrid.appendChild(card);

      // wire up read more toggle for this card
      const readBtn = card.querySelector(".read-btn");
      const details = card.querySelector(".card-details");
      readBtn.addEventListener("click", () => {
        const open = details.classList.toggle("open");
        readBtn.textContent = open ? (uiText[language].readLess || "Read less") : (uiText[language].readMore || "Read more");
        if (open) card.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  });
}

/* initial render */
let currentLang = "en";
let lastSearchResults = null;
renderFeatured(currentLang);

/* language switch: update UI labels and re-render featured short titles/summaries */
langSelect.addEventListener("change", (e) => {
  currentLang = e.target.value;
  updateUILanguage(currentLang);
  renderFeatured(currentLang);
  if (lastSearchResults) {
    renderSearchResults(lastSearchResults);
  }
});

/* ========== SEARCH (uses TheMealDB public API) ========== */
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsSection = document.getElementById("resultsSection");
const resultsGrid = document.getElementById("resultsGrid");

/* Free translation API helper (translates English text to selected target language in real-time) */
async function translateText(text, targetLang) {
  if (!text || !targetLang || targetLang === "en") return text;
  try {
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`);
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText) {
      return data.responseData.translatedText;
    }
  } catch (err) {
    console.error("Translation API error:", err);
  }
  return text;
}

async function searchRecipes(query) {
  // Shimmer skeleton loaders during fetch for premium feel
  resultsGrid.innerHTML = Array(3).fill(0).map(() => `
    <div class="shimmer-card">
      <div class="shimmer-elem w-full h-44 rounded-2xl"></div>
      <div class="shimmer-elem w-2/3 h-5 mt-2 rounded"></div>
      <div class="shimmer-elem w-full h-4 mt-1 rounded"></div>
      <div class="shimmer-elem w-1/2 h-4 mt-1 rounded"></div>
      <div class="flex justify-between items-center mt-auto">
        <div class="shimmer-elem w-20 h-4 rounded"></div>
        <div class="shimmer-elem w-20 h-8 rounded-full"></div>
      </div>
    </div>
  `).join("");
  
  resultsSection.classList.remove("hidden");
  try {
    const byName = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`).then(r => r.json());
    if (byName.meals) {
      lastSearchResults = byName.meals;
      renderSearchResults(byName.meals);
      return;
    }
    // If not found by name, try filtering by ingredient
    const byIng = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(query)}`).then(r => r.json());
    if (byIng.meals) {
      // filter.php returns limited fields; fetch full meal details per id
      const mealsFull = await Promise.all(byIng.meals.slice(0, 12).map(async m => {
        const full = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`).then(r => r.json());
        return full.meals ? full.meals[0] : m;
      }));
      lastSearchResults = mealsFull;
      renderSearchResults(mealsFull);
      return;
    }
    lastSearchResults = null;
    resultsGrid.innerHTML = `<div class="col-span-full text-[#7E6C62]">No results found for "${query}". Try other keywords (e.g., \"chicken\", \"paneer\", \"pasta\").</div>`;
  } catch (err) {
    console.error(err);
    resultsGrid.innerHTML = `<div class="col-span-full text-red-500">An error occurred searching. Check console.</div>`;
  }
}

async function renderSearchResults(meals) {
  resultsGrid.innerHTML = "";
  const targetLang = currentLang; // capture target language

  // Translate all card titles, categories, and areas in parallel
  const cardsData = await Promise.all(meals.map(async meal => {
    const [translatedTitle, translatedCategory, translatedArea] = await Promise.all([
      translateText(meal.strMeal, targetLang),
      translateText(meal.strCategory || 'Recipe', targetLang),
      translateText(meal.strArea, targetLang)
    ]);

    // Extract ingredients
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const qty = meal[`strMeasure${i}`];
      if (ing && ing.trim()) ingredients.push(`${qty ? qty.trim() : ""} ${ing.trim()}`.trim());
    }

    return {
      meal,
      translatedTitle,
      translatedCategory,
      translatedArea,
      ingredients
    };
  }));

  cardsData.forEach(({ meal, translatedTitle, translatedCategory, translatedArea, ingredients }) => {
    const card = document.createElement("article");
    card.className = "card-blob p-5 flex flex-col justify-between";

    card.innerHTML = `
      <div>
        <div class="overflow-hidden rounded-2xl mb-4 shadow-sm relative group">
          <img src="${meal.strMealThumb || 'https://via.placeholder.com/400x240?text=Image'}" alt="${translatedTitle}" class="feature-img mb-0 transition-transform duration-700 ease-out group-hover:scale-105" />
          ${translatedArea ? `<span class="absolute top-3 right-3 cuisine-tag text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">${translatedArea}</span>` : ''}
        </div>
        <h4 class="text-[17px] font-serif font-bold text-[#2D1A12] mb-1.5 leading-snug">${translatedTitle}</h4>
        <p class="text-xs text-[#7E6C62] leading-relaxed mb-4">${translatedCategory}</p>
      </div>
      
      <div>
        <div class="flex items-center justify-between pt-1">
          <div class="text-[10px] text-[#B26A4A] font-bold tracking-widest uppercase">${meal.strTags ? meal.strTags.split(',')[0] : ''}</div>
          <button class="open-btn btn-luxe btn-luxe-primary">Open Recipe</button>
        </div>
      </div>
    `;

    resultsGrid.appendChild(card);

    const openBtn = card.querySelector(".open-btn");
    openBtn.addEventListener("click", () => openRecipeModal({
      title: translatedTitle,
      image: meal.strMealThumb,
      ingredients,
      instructions: meal.strInstructions ? meal.strInstructions.split('\n').filter(Boolean) : [],
      targetLang
    }));
  });
}

/* Simple modal to show full recipe details */
const recipeModal = document.getElementById("recipeModal");
const modalContent = document.getElementById("modalContent");
document.getElementById("closeModal").addEventListener("click", () => recipeModal.classList.add("hidden"));
document.querySelector('[data-close="true"]').addEventListener("click", () => recipeModal.classList.add("hidden"));

async function openRecipeModal({ title, image, ingredients, instructions, targetLang }) {
  // Show the modal with a gorgeous loading spinner instantly while translation runs
  recipeModal.classList.remove("hidden");
  modalContent.innerHTML = `
    <div class="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div class="w-12 h-12 rounded-full border-4 border-[#EBDCD0] border-t-[#B26A4A] animate-spin"></div>
      <div>
        <p class="text-sm font-semibold text-[#2D1A12]">Translating Recipe Details...</p>
        <p class="text-xs text-[#7E6C62] mt-1">Fetching translations into your selected language</p>
      </div>
    </div>
  `;

  let displayTitle = title;
  let displayIngredients = ingredients;
  let displayInstructions = instructions;

  // Perform parallel translation of all dynamic recipe items if targetLang is not English
  if (targetLang && targetLang !== "en") {
    try {
      const [translatedTitle, translatedIngs, translatedInsts] = await Promise.all([
        translateText(title, targetLang),
        Promise.all(ingredients.map(ing => translateText(ing, targetLang))),
        Promise.all(instructions.map(inst => translateText(inst, targetLang)))
      ]);
      displayTitle = translatedTitle;
      displayIngredients = translatedIngs;
      displayInstructions = translatedInsts;
    } catch (e) {
      console.error("Modal translation failed:", e);
    }
  }

  modalContent.innerHTML = `
    <div class="flex flex-col md:flex-row gap-8 md:gap-12 animate-fadeInUp">
      <!-- Left side: Image and details -->
      <div class="flex-1">
        ${image ? `
          <div class="overflow-hidden rounded-2xl shadow-md mb-6 relative group">
            <img src="${image}" alt="${displayTitle}" class="w-full h-80 object-cover transform duration-700 group-hover:scale-103" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
          </div>
        ` : ''}
        
        <h2 class="text-3xl font-serif font-bold text-[#2D1A12] leading-tight mb-4 tracking-tight">${displayTitle}</h2>
        
        <h4 class="text-xs font-bold tracking-widest text-[#B26A4A] uppercase mb-4 border-b border-[#EBDCD0] pb-2">Ingredients Checklist</h4>
        <ul class="space-y-3 mb-6">
          ${displayIngredients.map((it, idx) => `
            <li class="flex items-start gap-3 cursor-pointer select-none group" onclick="const chk = this.querySelector('input'); chk.checked = !chk.checked; chk.dispatchEvent(new Event('change'));">
              <input type="checkbox" id="ing-${idx}" class="mt-1 accent-[#B26A4A] w-4 h-4 rounded border-gray-300 text-[#B26A4A] focus:ring-[#B26A4A]" onclick="event.stopPropagation();" onchange="this.nextElementSibling.classList.toggle('line-through', this.checked); this.nextElementSibling.classList.toggle('text-[#7E6C62]/50', this.checked);"/>
              <span class="text-sm text-[#3D2C24] transition-all duration-200">${it}</span>
            </li>
          `).join("")}
        </ul>
      </div>
      
      <!-- Right side: Timeline Instructions -->
      <div class="flex-1 md:border-l md:border-[#EBDCD0] md:pl-10">
        <h4 class="text-xs font-bold tracking-widest text-[#B26A4A] uppercase mb-6 border-b border-[#EBDCD0] pb-2">Method / Timeline</h4>
        <div class="relative border-l border-dashed border-[#EBDCD0]/60 pl-6 ml-3 space-y-8">
          ${displayInstructions.length ? displayInstructions.map((s, idx) => `
            <div class="relative">
              <!-- Timeline node number -->
              <span class="absolute -left-10 top-0.5 w-7 h-7 rounded-full bg-[#F4EAE1] text-[#B26A4A] font-bold text-[10px] flex items-center justify-center border border-[#EBDCD0] shadow-sm">
                ${String(idx + 1).padStart(2, '0')}
              </span>
              <p class="text-sm text-[#3D2C24] leading-relaxed pt-0.5">${s.trim()}</p>
            </div>
          `).join("") : `
            <p class="text-sm text-[#7E6C62] italic">Preparation details not available.</p>
          `}
        </div>
      </div>
    </div>
    
    <div class="mt-8 flex justify-end gap-3 border-t border-[#EBDCD0]/60 pt-6">
      <button id="closeModalBtn" class="btn-luxe btn-luxe-primary">Done</button>
    </div>
  `;
  document.getElementById("closeModalBtn").addEventListener("click", () => recipeModal.classList.add("hidden"));
}

/* wire search controls */
searchBtn.addEventListener("click", () => {
  const q = searchInput.value.trim();
  if (!q) return alert("Please type a dish name or ingredient.");
  searchRecipes(q);
});
searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") searchBtn.click(); });

/* Unified UI translation updater with existence guards */
function updateUILanguage(language) {
  // Update document language attribute for correct font-rendering of other scripts (like Hindi Devanagari)
  document.documentElement.lang = language;

  const elements = {
    resultsTitle: uiText[language].searchResults || uiText.en.searchResults,
    featuredTitle: uiText[language].featured || uiText.en.featured,
    uiHeroTitle: uiText[language].heroTitle || uiText.en.heroTitle,
    uiHeroSub: uiText[language].heroSub || uiText.en.heroSub,
    uiTryThese: uiText[language].tryThese || uiText.en.tryThese,
    uiHeroEyebrow: uiText[language].heroEyebrow || uiText.en.heroEyebrow,
    uiQuickTipsTitle: uiText[language].quickTipsTitle || uiText.en.quickTipsTitle,
    uiQuickTipsItem1: uiText[language].quickTips1 || uiText.en.quickTips1,
    uiQuickTipsItem2: uiText[language].quickTips2 || uiText.en.quickTips2,
    uiQuickTipsItem3: uiText[language].quickTips3 || uiText.en.quickTips3,
  };

  for (const [id, val] of Object.entries(elements)) {
    const el = document.getElementById(id);
    if (el) {
      if (id === "uiQuickTipsItem1") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  }

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.placeholder = language === "en" ? "Search recipes by name or ingredient..." :
      language === "hi" ? "डिश नाम या सामग्री से व्यंजन खोजें..." :
      language === "ta" ? "வகை பெயர் அல்லது பொருள் மூலம் சமையல் தேடவும்..." : "Search recipes...";
  }

  const searchBtn = document.getElementById("searchBtn");
  if (searchBtn) {
    searchBtn.textContent = language === "en" ? "Search" :
      language === "hi" ? "खोजें" :
      language === "ta" ? "தேடு" : "Search";
  }

  // Guarded translations for elements that may or may not exist in the DOM
  const modalTitle = document.getElementById("modalTitle");
  if (modalTitle) {
    modalTitle.textContent = language === "en" ? "Recipe Details" :
      language === "hi" ? "पाक विधि विवरण" :
      language === "ta" ? "சமையல் விவரங்கள்" : "Recipe Details";
  }

  const closeModal = document.getElementById("closeModal");
  if (closeModal) {
    closeModal.textContent = language === "en" ? "Close" :
      language === "hi" ? "बंद करें" :
      language === "ta" ? "மூடு" : "Close";
  }

  const modalCloseHint = document.getElementById("modalCloseHint");
  if (modalCloseHint) {
    modalCloseHint.textContent = language === "en" ? "(or press Esc)" :
      language === "hi" ? "(या Esc दबाएँ)" :
      language === "ta" ? "(அல்லது Esc அழுத்தவும்)" : "(or press Esc)";
  }

  const noResultsText = document.getElementById("noResultsText");
  if (noResultsText) {
    noResultsText.textContent = language === "en" ? "No results found. Try other keywords (e.g., \"chicken\", \"paneer\", \"pasta\")." :
      language === "hi" ? "कोई परिणाम नहीं मिला। अन्य कीवर्ड आज़माएँ (जैसे, \"चिकन\", \"पनीर\", \"पास्ता\")." :
      language === "ta" ? "எந்தவொரு முடிவும் கிடைக்கவில்லை. பிற முக்கிய வார்த்தைகளை முயற்சிக்கவும் (எ.கா., \"சிக்கன்\", \"பனீர்\", \"பாஸ்தா\")." : "No results found.";
  }

  const searchingText = document.getElementById("searchingText");
  if (searchingText) {
    searchingText.textContent = language === "en" ? "Searching for" :
      language === "hi" ? "के लिए खोज रहे हैं" :
      language === "ta" ? "தேடுகிறது" : "Searching for";
  }

  const errorText = document.getElementById("errorText");
  if (errorText) {
    errorText.textContent = language === "en" ? "An error occurred searching. Check console." :
      language === "hi" ? "खोज में त्रुटि हुई। कंसोल जांचें।" :
      language === "ta" ? "தேடலில் ஒரு பிழை ஏற்பட்டது. கன்சோலை சரிபார்க்கவும்." : "An error occurred searching.";
  }
}

/* initial UI label translations */
updateUILanguage(currentLang);
searchInput.value = "";
