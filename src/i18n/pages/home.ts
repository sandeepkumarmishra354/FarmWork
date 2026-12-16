import type { Lang } from '../index';

const en = {
  meta: {
    title: "Farmwork | The Operating System for India's Agriculture",
    description: "Farmwork connects 140M+ farm workers, farmers, machinery providers, and input partners through one digital platform. India's agricultural operating system — real-time labour access, mechanisation as a service, and market linkage.",
    keywords: [
      'agricultural operating system India', 'farmer platform India', 'farm labour app', 'agritech startup India',
      'farm worker platform', 'mechanisation as a service India', 'agri input marketplace', 'connected farmer ecosystem',
      'rural workforce India', 'farm management platform', 'agri market linkage', 'India farm technology',
      'digital agriculture startup', 'farmer worker agent', 'agricultural supply chain India',
    ],
  },
  hero: { lines: ["From field", "to market."], sub: "India's agricultural operating system", getApp: "Get the app", scroll: "Scroll down" },
  worlds: {
    kicker: "One platform. Three worlds.",
    explore: "Explore",
    items: [
      { name: "Farmers", line: "Labour, machines and inputs, when the field needs them." },
      { name: "Providers", line: "Run your crew, machines or shop — and grow it." },
      { name: "FPCs", line: "Every member farmer, on one dashboard." },
    ],
  },
  bands: { a: ["Labour", "Tractors", "Seeds", "Drones", "Fertiliser", "Harvest", "Market"], b: ["Book", "Grow", "Track", "Sell", "Book", "Grow", "Track"] },
  season: {
    kicker: "A season, in four steps.",
    steps: [
      { name: "Book", line: "Crews, tractors, inputs — one tap away." },
      { name: "Grow", line: "Crews and machines reach your field on time." },
      { name: "Track", line: "Every rupee spent, recorded." },
      { name: "Sell", line: "Sell your harvest to your FPC in one click." },
    ],
  },
  cta: { h2: ["Let's grow ", "together."], lede: "Farmer, crew, machine, shop or FPC — there's a place for you.", seeApp: "See the app" },
};

export type HomeT = typeof en;

const hi: HomeT = {
  meta: {
    title: 'फार्मवर्क | भारत की खेती का ऑपरेटिंग सिस्टम',
    description: 'फार्मवर्क 14 करोड़ से ज़्यादा खेतिहर मज़दूरों, किसानों, मशीन मालिकों और कृषि सामग्री विक्रेताओं को एक डिजिटल प्लेटफ़ॉर्म पर जोड़ता है — समय पर मज़दूर, किराये पर मशीनें और बाज़ार से सीधा जुड़ाव।',
    keywords: ['किसान ऐप', 'खेती ऐप', 'कृषि मज़दूर', 'ट्रैक्टर बुकिंग', 'एफपीसी', 'कृषि तकनीक'],
  },
  hero: { lines: ["खेत से", "बाज़ार तक।"], sub: "भारत की खेती का ऑपरेटिंग सिस्टम", getApp: "ऐप डाउनलोड करें", scroll: "नीचे स्क्रॉल करें" },
  worlds: {
    kicker: "एक प्लेटफ़ॉर्म, तीन दुनिया।",
    explore: "और जानें",
    items: [
      { name: "किसान", line: "खेत को जब ज़रूरत हो, तब मज़दूर, मशीनें और खाद-बीज।" },
      { name: "सेवा प्रदाता", line: "अपनी टोली, मशीनें या दुकान चलाएँ — और बढ़ाएँ।" },
      { name: "एफपीसी", line: "हर सदस्य किसान, एक डैशबोर्ड पर।" },
    ],
  },
  bands: { a: ["मज़दूर", "ट्रैक्टर", "बीज", "ड्रोन", "खाद", "कटाई", "बाज़ार"], b: ["बुक करें", "उगाएँ", "हिसाब रखें", "बेचें", "बुक करें", "उगाएँ", "हिसाब रखें"] },
  season: {
    kicker: "एक मौसम, चार कदम।",
    steps: [
      { name: "बुक करें", line: "मज़दूर, ट्रैक्टर, खाद-बीज — बस एक टैप दूर।" },
      { name: "उगाएँ", line: "मज़दूर और मशीनें समय पर आपके खेत तक।" },
      { name: "हिसाब रखें", line: "खर्च हुआ हर रुपया, दर्ज।" },
      { name: "बेचें", line: "अपनी उपज एक क्लिक में अपने एफपीसी को बेचें।" },
    ],
  },
  cta: { h2: ["चलिए, साथ ", "उगाएँ।"], lede: "किसान हों, मज़दूरों की टोली हो, मशीन, दुकान या एफपीसी — आपके लिए जगह है।", seeApp: "ऐप देखें" },
};

const mr: HomeT = {
  meta: {
    title: 'फार्मवर्क | भारतीय शेतीची ऑपरेटिंग सिस्टम',
    description: 'फार्मवर्क 14 कोटींहून अधिक शेतमजूर, शेतकरी, यंत्रमालक आणि कृषी निविष्ठा विक्रेत्यांना एका डिजिटल प्लॅटफॉर्मवर जोडते — वेळेवर मजूर, भाड्याने यंत्रे आणि बाजाराशी थेट जोडणी.',
    keywords: ['शेतकरी ॲप', 'शेती ॲप', 'शेतमजूर', 'ट्रॅक्टर बुकिंग', 'एफपीसी', 'कृषी तंत्रज्ञान'],
  },
  hero: { lines: ["शेतापासून", "बाजारापर्यंत."], sub: "भारतीय शेतीची ऑपरेटिंग सिस्टम", getApp: "ॲप डाउनलोड करा", scroll: "खाली स्क्रोल करा" },
  worlds: {
    kicker: "एक प्लॅटफॉर्म, तीन जग.",
    explore: "अधिक जाणून घ्या",
    items: [
      { name: "शेतकरी", line: "शेताला गरज असेल तेव्हा मजूर, यंत्रे आणि खते-बियाणे." },
      { name: "सेवा पुरवठादार", line: "तुमची टोळी, यंत्रे किंवा दुकान चालवा — आणि वाढवा." },
      { name: "एफपीसी", line: "प्रत्येक सभासद शेतकरी, एका डॅशबोर्डवर." },
    ],
  },
  bands: { a: ["मजूर", "ट्रॅक्टर", "बियाणे", "ड्रोन", "खते", "कापणी", "बाजार"], b: ["बुक करा", "पिकवा", "हिशोब ठेवा", "विका", "बुक करा", "पिकवा", "हिशोब ठेवा"] },
  season: {
    kicker: "एक हंगाम, चार पावले.",
    steps: [
      { name: "बुक करा", line: "मजूर, ट्रॅक्टर, खते-बियाणे — फक्त एका टॅपवर." },
      { name: "पिकवा", line: "मजूर आणि यंत्रे वेळेवर तुमच्या शेतात." },
      { name: "हिशोब ठेवा", line: "खर्च झालेला प्रत्येक रुपया, नोंदवलेला." },
      { name: "विका", line: "तुमचे पीक एका क्लिकमध्ये तुमच्या एफपीसीला विका." },
    ],
  },
  cta: { h2: ["चला, एकत्र ", "पिकवूया."], lede: "शेतकरी, मजूर टोळी, यंत्र, दुकान किंवा एफपीसी — तुमच्यासाठी जागा आहे.", seeApp: "ॲप पाहा" },
};

const or: HomeT = {
  meta: {
    title: 'ଫାର୍ମୱର୍କ | ଭାରତୀୟ କୃଷିର ଅପରେଟିଂ ସିଷ୍ଟମ',
    description: 'ଫାର୍ମୱର୍କ 14 କୋଟିରୁ ଅଧିକ କୃଷି ଶ୍ରମିକ, କୃଷକ, ଯନ୍ତ୍ର ମାଲିକ ଓ କୃଷି ସାମଗ୍ରୀ ବିକ୍ରେତାଙ୍କୁ ଗୋଟିଏ ଡିଜିଟାଲ ପ୍ଲାଟଫର୍ମରେ ଯୋଡ଼େ — ଠିକ୍ ସମୟରେ ଶ୍ରମିକ, ଭଡ଼ାରେ ଯନ୍ତ୍ରପାତି ଓ ବଜାର ସହ ସିଧା ସମ୍ପର୍କ।',
    keywords: ['କୃଷକ ଆପ୍', 'ଚାଷ ଆପ୍', 'କୃଷି ଶ୍ରମିକ', 'ଟ୍ରାକ୍ଟର ବୁକିଂ', 'ଏଫପିସି', 'କୃଷି ପ୍ରଯୁକ୍ତି'],
  },
  hero: { lines: ["ଜମିରୁ", "ବଜାର ଯାଏଁ।"], sub: "ଭାରତୀୟ କୃଷିର ଅପରେଟିଂ ସିଷ୍ଟମ", getApp: "ଆପ୍ ଡାଉନଲୋଡ୍ କରନ୍ତୁ", scroll: "ତଳକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ" },
  worlds: {
    kicker: "ଗୋଟିଏ ପ୍ଲାଟଫର୍ମ, ତିନୋଟି ଦୁନିଆ।",
    explore: "ଅଧିକ ଜାଣନ୍ତୁ",
    items: [
      { name: "କୃଷକ", line: "ଜମିକୁ ଦରକାର ବେଳେ ଶ୍ରମିକ, ଯନ୍ତ୍ର ଓ ସାର-ବିହନ।" },
      { name: "ସେବା ପ୍ରଦାନକାରୀ", line: "ଆପଣଙ୍କ ଦଳ, ଯନ୍ତ୍ର କିମ୍ବା ଦୋକାନ ଚଲାନ୍ତୁ — ଓ ବଢ଼ାନ୍ତୁ।" },
      { name: "ଏଫପିସି", line: "ପ୍ରତ୍ୟେକ ସଦସ୍ୟ କୃଷକ, ଗୋଟିଏ ଡ୍ୟାସବୋର୍ଡରେ।" },
    ],
  },
  bands: { a: ["ଶ୍ରମିକ", "ଟ୍ରାକ୍ଟର", "ବିହନ", "ଡ୍ରୋନ୍", "ସାର", "ଅମଳ", "ବଜାର"], b: ["ବୁକ୍ କରନ୍ତୁ", "ଚାଷ କରନ୍ତୁ", "ହିସାବ ରଖନ୍ତୁ", "ବିକ୍ରି କରନ୍ତୁ", "ବୁକ୍ କରନ୍ତୁ", "ଚାଷ କରନ୍ତୁ", "ହିସାବ ରଖନ୍ତୁ"] },
  season: {
    kicker: "ଗୋଟିଏ ଋତୁ, ଚାରି ପାଦ।",
    steps: [
      { name: "ବୁକ୍ କରନ୍ତୁ", line: "ଶ୍ରମିକ, ଟ୍ରାକ୍ଟର, ସାର-ବିହନ — ମାତ୍ର ଗୋଟିଏ ଟ୍ୟାପ୍ ଦୂରରେ।" },
      { name: "ଚାଷ କରନ୍ତୁ", line: "ଶ୍ରମିକ ଓ ଯନ୍ତ୍ର ଠିକ୍ ସମୟରେ ଆପଣଙ୍କ ଜମିରେ।" },
      { name: "ହିସାବ ରଖନ୍ତୁ", line: "ଖର୍ଚ୍ଚ ହୋଇଥିବା ପ୍ରତିଟି ଟଙ୍କା, ଲେଖାଯାଇଛି।" },
      { name: "ବିକ୍ରି କରନ୍ତୁ", line: "ଆପଣଙ୍କ ଫସଲ ଗୋଟିଏ କ୍ଲିକରେ ଆପଣଙ୍କ ଏଫପିସିକୁ ବିକ୍ରି କରନ୍ତୁ।" },
    ],
  },
  cta: { h2: ["ଆସନ୍ତୁ, ଏକାଠି ", "ଆଗକୁ ବଢ଼ିବା।"], lede: "କୃଷକ, ଶ୍ରମିକ ଦଳ, ଯନ୍ତ୍ର, ଦୋକାନ କିମ୍ବା ଏଫପିସି — ଆପଣଙ୍କ ପାଇଁ ସ୍ଥାନ ଅଛି।", seeApp: "ଆପ୍ ଦେଖନ୍ତୁ" },
};

export const HOME: Record<Lang, HomeT> = { en, hi, mr, or };
