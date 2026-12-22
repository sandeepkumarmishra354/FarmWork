import type { Lang } from '../index';

type Feature = { title: string; text: string; alt: string; points: string[] };

const en = {
  short: ['Book services', 'Track costs', 'Community', 'Your FPC', 'Sell produce'],
  meta: {
    title: 'Farmwork for Farmers | Book Labour, Machinery & Inputs',
    description: 'Find and book farm labour, tractors, machinery and agricultural inputs, track farm costs, connect with your farming community and FPC, and sell your produce with one click.',
    keywords: ['farmer app India', 'book farm labour', 'tractor booking app', 'farm expense tracker', 'FPC app for farmers', 'sell crop to FPC'],
  },
  hero: {
    eyebrow: 'Farmwork for Farmers',
    h1: ['Everything your farm needs, ', 'one app away.'],
    lede: 'Access agricultural labour, machinery and local input services.',
    alt: 'A farmer looking over his staked tomato field',
  },
  list: {
    eyebrow: 'What you can do',
    h2: ['Five ways Farmwork ', 'works for you.'],
    lede: 'From booking a tractor to selling your harvest — the whole season, on your phone.',
  },
  features: [
    {
      title: 'Access Agricultural Services',
      text: 'Find and book farm labour, tractors, machinery and agricultural inputs—all in one place.',
      alt: 'A farmer using a power weeder between mulched beds',
      points: ['Farm labour', 'Tractors & machinery', 'Agricultural inputs'],
    },
    {
      title: 'Manage Your Farm & Track Costs',
      text: 'Organise farm records and automatically track expenses for services booked through Farmwork.',
      alt: 'Farmwork app screen showing expenditure analysis by service',
      points: ['Plot-wise farm records', 'Automatic expense tracking', 'Labour, machinery and input costs'],
    },
    {
      title: 'Connect with Your Farming Community',
      text: 'Share farm updates, photos and videos, and learn from fellow farmers.',
      alt: 'Farmers sitting together in a vineyard',
      points: ['Farm updates', 'Photos & videos', 'Learn from fellow farmers'],
    },
    {
      title: 'Stay Connected with Your FPC',
      text: 'Get FPC announcements, procurement updates and the latest crop rates directly on your phone.',
      alt: 'Farmers gathered in a field',
      points: ['FPC announcements', 'Procurement updates', 'Latest crop rates'],
    },
    {
      title: 'Sell Your Produce with One Click',
      text: 'Send crop-sale requests to your connected FPC with crop details and expected harvest information.',
      alt: 'Women grading a harvest of onions',
      points: ['Crop details', 'Expected harvest information', 'Sent straight to your FPC'],
    },
  ] as Feature[],
  band: 'Start with Farmwork today.',
};

export type FarmersT = typeof en;

const hi: FarmersT = {
  short: ['सेवाएँ बुक करें', 'खर्च का हिसाब', 'किसान समुदाय', 'आपका एफपीसी', 'उपज बेचें'],
  meta: {
    title: 'किसानों के लिए फार्मवर्क | मज़दूर, मशीनें और कृषि सामग्री बुक करें',
    description: 'खेती के लिए मज़दूर, ट्रैक्टर, मशीनें और कृषि सामग्री ढूँढें और बुक करें, खेती का खर्च दर्ज करें, किसान समुदाय और अपने एफपीसी से जुड़ें, और एक क्लिक में अपनी उपज बेचें।',
    keywords: ['किसान ऐप', 'खेत मज़दूर बुकिंग', 'ट्रैक्टर बुकिंग ऐप', 'खेती खर्च हिसाब', 'एफपीसी ऐप'],
  },
  hero: {
    eyebrow: 'किसानों के लिए फार्मवर्क',
    h1: ['आपके खेत की हर ज़रूरत, ', 'बस एक ऐप में।'],
    lede: 'खेती के लिए मज़दूर, मशीनें और स्थानीय कृषि सामग्री सेवाएँ पाएँ।',
    alt: 'सहारा दिए टमाटर के खेत को देखता किसान',
  },
  list: {
    eyebrow: 'आप क्या कर सकते हैं',
    h2: ['आपके लिए फार्मवर्क के ', 'पाँच फ़ायदे।'],
    lede: 'ट्रैक्टर बुक करने से लेकर फ़सल बेचने तक — पूरा मौसम, आपके फ़ोन पर।',
  },
  features: [
    {
      title: 'खेती की सेवाएँ पाएँ',
      text: 'खेत के लिए मज़दूर, ट्रैक्टर, मशीनें और कृषि सामग्री — सब एक ही जगह ढूँढें और बुक करें।',
      alt: 'मल्च वाली क्यारियों के बीच निराई मशीन चलाता किसान',
      points: ['खेतिहर मज़दूर', 'ट्रैक्टर और मशीनें', 'कृषि सामग्री'],
    },
    {
      title: 'खेत का प्रबंधन और खर्च का हिसाब',
      text: 'खेत का रिकॉर्ड व्यवस्थित रखें; फार्मवर्क से बुक की गई सेवाओं का खर्च अपने-आप दर्ज होता है।',
      alt: 'सेवा के अनुसार खर्च का ब्योरा दिखाती फार्मवर्क ऐप की स्क्रीन',
      points: ['हर खेत का अलग रिकॉर्ड', 'खर्च अपने-आप दर्ज', 'मज़दूरी, मशीन और सामग्री का खर्च'],
    },
    {
      title: 'अपने किसान समुदाय से जुड़ें',
      text: 'खेत की ख़बरें, फ़ोटो और वीडियो साझा करें, और दूसरे किसानों से सीखें।',
      alt: 'अंगूर के बाग़ में साथ बैठे किसान',
      points: ['खेत की ख़बरें', 'फ़ोटो और वीडियो', 'दूसरे किसानों से सीखें'],
    },
    {
      title: 'अपने एफपीसी से जुड़े रहें',
      text: 'एफपीसी की सूचनाएँ, ख़रीद की जानकारी और फ़सलों के ताज़ा भाव सीधे अपने फ़ोन पर पाएँ।',
      alt: 'खेत में इकट्ठा किसान',
      points: ['एफपीसी की सूचनाएँ', 'ख़रीद की जानकारी', 'फ़सलों के ताज़ा भाव'],
    },
    {
      title: 'एक क्लिक में अपनी उपज बेचें',
      text: 'फ़सल की जानकारी और अनुमानित कटाई के ब्योरे के साथ अपने एफपीसी को बिक्री अनुरोध भेजें।',
      alt: 'कटाई के बाद प्याज़ की छँटाई करती महिलाएँ',
      points: ['फ़सल की जानकारी', 'अनुमानित कटाई का ब्योरा', 'सीधे आपके एफपीसी तक'],
    },
  ],
  band: 'आज ही फार्मवर्क से शुरुआत करें।',
};

const mr: FarmersT = {
  short: ['सेवा बुक करा', 'खर्चाचा हिशोब', 'शेतकरी समुदाय', 'तुमची एफपीसी', 'माल विका'],
  meta: {
    title: 'शेतकऱ्यांसाठी फार्मवर्क | मजूर, यंत्रे आणि कृषी निविष्ठा बुक करा',
    description: 'शेतीसाठी मजूर, ट्रॅक्टर, यंत्रे आणि कृषी निविष्ठा शोधा व बुक करा, शेतीखर्चाचा हिशोब ठेवा, शेतकरी समुदाय व तुमच्या एफपीसीशी जोडलेले राहा, आणि एका क्लिकवर तुमचा शेतमाल विका.',
    keywords: ['शेतकरी ॲप', 'शेतमजूर बुकिंग', 'ट्रॅक्टर बुकिंग ॲप', 'शेतीखर्च हिशोब', 'एफपीसी ॲप'],
  },
  hero: {
    eyebrow: 'शेतकऱ्यांसाठी फार्मवर्क',
    h1: ['तुमच्या शेताची प्रत्येक गरज, ', 'एकाच ॲपमध्ये.'],
    lede: 'शेतीसाठी मजूर, यंत्रे आणि स्थानिक कृषी निविष्ठा सेवा मिळवा.',
    alt: 'आधार दिलेल्या टोमॅटोच्या शेताकडे पाहणारा शेतकरी',
  },
  list: {
    eyebrow: 'तुम्ही काय करू शकता',
    h2: ['तुमच्यासाठी फार्मवर्कचे ', 'पाच फायदे.'],
    lede: 'ट्रॅक्टर बुक करण्यापासून शेतमाल विकण्यापर्यंत — संपूर्ण हंगाम, तुमच्या फोनवर.',
  },
  features: [
    {
      title: 'शेतीच्या सेवा मिळवा',
      text: 'शेतमजूर, ट्रॅक्टर, यंत्रे आणि कृषी निविष्ठा — सर्व एकाच ठिकाणी शोधा आणि बुक करा.',
      alt: 'आच्छादन केलेल्या वाफ्यांमध्ये तण काढणारे यंत्र चालवणारा शेतकरी',
      points: ['शेतमजूर', 'ट्रॅक्टर आणि यंत्रे', 'कृषी निविष्ठा'],
    },
    {
      title: 'शेतीचे व्यवस्थापन आणि खर्चाचा हिशोब',
      text: 'शेतीच्या नोंदी व्यवस्थित ठेवा; फार्मवर्कवरून बुक केलेल्या सेवांचा खर्च आपोआप नोंदवला जातो.',
      alt: 'सेवेनुसार खर्चाचा तपशील दाखवणारी फार्मवर्क ॲपची स्क्रीन',
      points: ['प्रत्येक प्लॉटच्या नोंदी', 'खर्चाची आपोआप नोंद', 'मजुरी, यंत्र आणि निविष्ठांचा खर्च'],
    },
    {
      title: 'शेतकरी समुदायाशी जोडलेले राहा',
      text: 'शेतीतील घडामोडी, फोटो आणि व्हिडिओ शेअर करा, आणि इतर शेतकऱ्यांकडून शिका.',
      alt: 'द्राक्षबागेत एकत्र बसलेले शेतकरी',
      points: ['शेतीतील घडामोडी', 'फोटो आणि व्हिडिओ', 'इतर शेतकऱ्यांकडून शिका'],
    },
    {
      title: 'तुमच्या एफपीसीशी जोडलेले राहा',
      text: 'एफपीसीच्या सूचना, खरेदीची माहिती आणि पिकांचे ताजे भाव थेट तुमच्या फोनवर मिळवा.',
      alt: 'शेतात जमलेले शेतकरी',
      points: ['एफपीसीच्या सूचना', 'खरेदीची माहिती', 'पिकांचे ताजे भाव'],
    },
    {
      title: 'एका क्लिकवर शेतमाल विका',
      text: 'पिकाची माहिती आणि अपेक्षित काढणीच्या तपशिलासह तुमच्या एफपीसीला विक्री विनंती पाठवा.',
      alt: 'काढणीनंतर कांद्याची प्रतवारी करणाऱ्या महिला',
      points: ['पिकाची माहिती', 'अपेक्षित काढणीचा तपशील', 'थेट तुमच्या एफपीसीकडे'],
    },
  ],
  band: 'आजच फार्मवर्कसोबत सुरुवात करा.',
};

const or: FarmersT = {
  short: ['ସେବା ବୁକ୍ କରନ୍ତୁ', 'ଖର୍ଚ୍ଚର ହିସାବ', 'କୃଷକ ସମାଜ', 'ଆପଣଙ୍କ ଏଫପିସି', 'ଫସଲ ବିକ୍ରି'],
  meta: {
    title: 'କୃଷକଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କ | ଶ୍ରମିକ, ଯନ୍ତ୍ରପାତି ଓ କୃଷି ସାମଗ୍ରୀ ବୁକ୍ କରନ୍ତୁ',
    description: 'ଚାଷ ପାଇଁ ଶ୍ରମିକ, ଟ୍ରାକ୍ଟର, ଯନ୍ତ୍ରପାତି ଓ କୃଷି ସାମଗ୍ରୀ ଖୋଜି ବୁକ୍ କରନ୍ତୁ, ଚାଷ ଖର୍ଚ୍ଚର ହିସାବ ରଖନ୍ତୁ, କୃଷକ ସମୁଦାୟ ଓ ଆପଣଙ୍କ ଏଫପିସି ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ, ଏବଂ ଗୋଟିଏ କ୍ଲିକରେ ଫସଲ ବିକ୍ରି କରନ୍ତୁ।',
    keywords: ['କୃଷକ ଆପ୍', 'ଶ୍ରମିକ ବୁକିଂ', 'ଟ୍ରାକ୍ଟର ବୁକିଂ ଆପ୍', 'ଚାଷ ଖର୍ଚ୍ଚ ହିସାବ', 'ଏଫପିସି ଆପ୍'],
  },
  hero: {
    eyebrow: 'କୃଷକଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କ',
    h1: ['ଆପଣଙ୍କ ଚାଷର ସବୁ ଆବଶ୍ୟକତା, ', 'ଗୋଟିଏ ଆପରେ।'],
    lede: 'ଚାଷ ପାଇଁ ଶ୍ରମିକ, ଯନ୍ତ୍ରପାତି ଓ ସ୍ଥାନୀୟ କୃଷି ସାମଗ୍ରୀ ସେବା ପାଆନ୍ତୁ।',
    alt: 'ଖୁଣ୍ଟି ଦିଆଯାଇଥିବା ଟମାଟୋ ଜମିକୁ ଦେଖୁଥିବା କୃଷକ',
  },
  list: {
    eyebrow: 'ଆପଣ କ’ଣ କରିପାରିବେ',
    h2: ['ଆପଣଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କର ', 'ପାଞ୍ଚଟି ସୁବିଧା।'],
    lede: 'ଟ୍ରାକ୍ଟର ବୁକିଂଠାରୁ ଫସଲ ବିକ୍ରି ପର୍ଯ୍ୟନ୍ତ — ପୂରା ଋତୁ, ଆପଣଙ୍କ ଫୋନରେ।',
  },
  features: [
    {
      title: 'କୃଷି ସେବା ପାଆନ୍ତୁ',
      text: 'ଚାଷ ପାଇଁ ଶ୍ରମିକ, ଟ୍ରାକ୍ଟର, ଯନ୍ତ୍ରପାତି ଓ କୃଷି ସାମଗ୍ରୀ — ସବୁ ଗୋଟିଏ ସ୍ଥାନରେ ଖୋଜନ୍ତୁ ଓ ବୁକ୍ କରନ୍ତୁ।',
      alt: 'ଧାଡ଼ି ମଝିରେ ଘାସ ବାଛିବା ଯନ୍ତ୍ର ଚଳାଉଥିବା କୃଷକ',
      points: ['କୃଷି ଶ୍ରମିକ', 'ଟ୍ରାକ୍ଟର ଓ ଯନ୍ତ୍ରପାତି', 'କୃଷି ସାମଗ୍ରୀ'],
    },
    {
      title: 'ଚାଷ ପରିଚାଳନା ଓ ଖର୍ଚ୍ଚର ହିସାବ',
      text: 'ଚାଷର ହିସାବ ସଜାଡ଼ି ରଖନ୍ତୁ; ଫାର୍ମୱର୍କରେ ବୁକ୍ ହୋଇଥିବା ସେବାର ଖର୍ଚ୍ଚ ନିଜେ ନିଜେ ଲେଖା ହୋଇଯାଏ।',
      alt: 'ସେବା ଅନୁଯାୟୀ ଖର୍ଚ୍ଚର ବିବରଣୀ ଦେଖାଉଥିବା ଫାର୍ମୱର୍କ ଆପ୍ ସ୍କ୍ରିନ',
      points: ['ପ୍ରତ୍ୟେକ ଜମିର ଅଲଗା ହିସାବ', 'ଖର୍ଚ୍ଚ ନିଜେ ନିଜେ ଲିପିବଦ୍ଧ', 'ମଜୁରି, ଯନ୍ତ୍ର ଓ ସାମଗ୍ରୀର ଖର୍ଚ୍ଚ'],
    },
    {
      title: 'କୃଷକ ସମୁଦାୟ ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ',
      text: 'ଚାଷର ଖବର, ଫଟୋ ଓ ଭିଡିଓ ବାଣ୍ଟନ୍ତୁ, ଏବଂ ଅନ୍ୟ କୃଷକଙ୍କଠାରୁ ଶିଖନ୍ତୁ।',
      alt: 'ଅଙ୍ଗୁର ବଗିଚାରେ ଏକାଠି ବସିଥିବା କୃଷକ',
      points: ['ଚାଷର ଖବର', 'ଫଟୋ ଓ ଭିଡିଓ', 'ଅନ୍ୟ କୃଷକଙ୍କଠାରୁ ଶିଖନ୍ତୁ'],
    },
    {
      title: 'ଆପଣଙ୍କ ଏଫପିସି ସହ ଯୋଡ଼ି ରହନ୍ତୁ',
      text: 'ଏଫପିସିର ସୂଚନା, କ୍ରୟ ଖବର ଓ ଫସଲର ସଦ୍ୟତମ ଦର ସିଧା ଆପଣଙ୍କ ଫୋନରେ ପାଆନ୍ତୁ।',
      alt: 'କ୍ଷେତରେ ଏକାଠି ହୋଇଥିବା କୃଷକ',
      points: ['ଏଫପିସିର ସୂଚନା', 'କ୍ରୟ ଖବର', 'ଫସଲର ସଦ୍ୟତମ ଦର'],
    },
    {
      title: 'ଗୋଟିଏ କ୍ଲିକରେ ଫସଲ ବିକ୍ରି କରନ୍ତୁ',
      text: 'ଫସଲର ବିବରଣୀ ଓ ଆନୁମାନିକ ଅମଳ ତଥ୍ୟ ସହ ଆପଣଙ୍କ ଏଫପିସିକୁ ବିକ୍ରି ଅନୁରୋଧ ପଠାନ୍ତୁ।',
      alt: 'ଅମଳ ପରେ ପିଆଜ ବାଛୁଥିବା ମହିଳା',
      points: ['ଫସଲର ବିବରଣୀ', 'ଆନୁମାନିକ ଅମଳ ତଥ୍ୟ', 'ସିଧା ଆପଣଙ୍କ ଏଫପିସିକୁ'],
    },
  ],
  band: 'ଆଜି ହିଁ ଫାର୍ମୱର୍କ ସହ ଆରମ୍ଭ କରନ୍ତୁ।',
};

export const FARMERS: Record<Lang, FarmersT> = { en, hi, mr, or };
