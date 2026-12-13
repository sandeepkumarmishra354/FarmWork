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
  hero: {
    eyebrow: "India's agricultural operating system",
    h1: ["The OS for India's ", 'Agriculture.'],
    lede: 'Farmwork connects farmers, service providers and FPCs on one platform — labour, machinery, inputs, farm records and procurement.',
    getApp: 'Get the app',
    fpc: 'FPC dashboard',
  },
  props: {
    eyebrow: 'One platform',
    h2: ['Three ways Farmwork ', 'works.'],
    lede: 'For the farmer in the field, the people who serve them, and the institutions that bring them together.',
    explore: 'Explore',
    items: [
      {
        title: 'Farmwork for Farmers',
        sub: '',
        text: 'Access agricultural labour, machinery and local input services.',
        tags: ['Book services', 'Track costs', 'Sell to your FPC'],
        alt: 'A farmer tending crop rows',
      },
      {
        title: 'Farmwork for Service Providers',
        sub: 'Labour Agents, Mechanisation Agents and Input Shops',
        text: 'Organise workers, manage bookings, record sales and grow service networks.',
        tags: ['Labour agents', 'Machinery', 'Input shops'],
        alt: 'A power weeder working between mulched beds',
      },
      {
        title: 'Farmwork for FPCs and Farmer Institutions',
        sub: '',
        text: 'Digitise farmer networks, coordinate field teams and strengthen agricultural service delivery.',
        tags: ['FPC dashboard', 'Field teams', 'Procurement'],
        alt: 'Farmers gathered in a field',
      },
    ],
  },
  ground: {
    eyebrow: 'On the ground',
    h2: ['Built where the ', 'work happens.'],
    lede: 'Ploughing, sowing, spraying, harvesting, grading — every season runs on people, machines and inputs arriving at the right field at the right time.',
    figs: [
      ['A crate of freshly picked cucumbers between crop rows', 'Picked this morning'],
      ['Vineyard rows under a trellis canopy', 'Vineyard canopy'],
      ['Bottle gourds hanging from a trellis', 'Gourds on the trellis'],
      ['Rows of vegetable crops on raised beds', 'Rows on raised beds'],
    ],
  },
  cta: {
    h2: ['Ready to digitize ', 'agriculture?'],
    lede: "Whether you farm, run a crew, own machines, sell inputs or want to back the ecosystem — let's talk.",
    seeApp: 'See the app',
  },
};

export type HomeT = typeof en;

const hi: HomeT = {
  meta: {
    title: 'फार्मवर्क | भारत की खेती का ऑपरेटिंग सिस्टम',
    description: 'फार्मवर्क 14 करोड़ से ज़्यादा खेतिहर मज़दूरों, किसानों, मशीन मालिकों और कृषि सामग्री विक्रेताओं को एक डिजिटल प्लेटफ़ॉर्म पर जोड़ता है — समय पर मज़दूर, किराये पर मशीनें और बाज़ार से सीधा जुड़ाव।',
    keywords: ['किसान ऐप', 'खेती ऐप', 'कृषि मज़दूर', 'ट्रैक्टर बुकिंग', 'एफपीसी', 'कृषि तकनीक'],
  },
  hero: {
    eyebrow: 'भारत की खेती का ऑपरेटिंग सिस्टम',
    h1: ['भारत की खेती का ', 'डिजिटल आधार।'],
    lede: 'फार्मवर्क किसानों, सेवा प्रदाताओं और एफपीसी को एक प्लेटफ़ॉर्म पर जोड़ता है — मज़दूर, मशीनें, कृषि सामग्री, खेत का रिकॉर्ड और ख़रीद, सब एक जगह।',
    getApp: 'ऐप डाउनलोड करें',
    fpc: 'एफपीसी डैशबोर्ड',
  },
  props: {
    eyebrow: 'एक प्लेटफ़ॉर्म',
    h2: ['फार्मवर्क के ', 'तीन रूप।'],
    lede: 'खेत में काम करते किसान के लिए, उनकी सेवा करने वालों के लिए, और उन्हें एकजुट करने वाली संस्थाओं के लिए।',
    explore: 'और जानें',
    items: [
      {
        title: 'किसानों के लिए फार्मवर्क',
        sub: '',
        text: 'खेती के लिए मज़दूर, मशीनें और स्थानीय कृषि सामग्री सेवाएँ पाएँ।',
        tags: ['सेवाएँ बुक करें', 'खर्च का हिसाब', 'एफपीसी को बेचें'],
        alt: 'फ़सल की कतारों की देखभाल करता किसान',
      },
      {
        title: 'सेवा प्रदाताओं के लिए फार्मवर्क',
        sub: 'मज़दूर एजेंट, मशीन सेवा एजेंट और कृषि दुकानें',
        text: 'मज़दूरों को संगठित करें, बुकिंग संभालें, बिक्री दर्ज करें और अपना सेवा नेटवर्क बढ़ाएँ।',
        tags: ['मज़दूर एजेंट', 'मशीन सेवा', 'कृषि दुकानें'],
        alt: 'मल्च वाली क्यारियों के बीच निराई करती मशीन',
      },
      {
        title: 'एफपीसी और किसान संस्थाओं के लिए फार्मवर्क',
        sub: '',
        text: 'किसान नेटवर्क को डिजिटल बनाएँ, फ़ील्ड टीमों में तालमेल बिठाएँ और कृषि सेवाओं को मज़बूत करें।',
        tags: ['एफपीसी डैशबोर्ड', 'फ़ील्ड टीमें', 'ख़रीद'],
        alt: 'खेत में इकट्ठा किसान',
      },
    ],
  },
  ground: {
    eyebrow: 'ज़मीन पर',
    h2: ['वहीं बना, जहाँ ', 'काम होता है।'],
    lede: 'जुताई, बुवाई, छिड़काव, कटाई, छँटाई — हर मौसम लोगों, मशीनों और कृषि सामग्री के सही समय पर सही खेत तक पहुँचने पर चलता है।',
    figs: [
      ['फ़सल की कतारों के बीच ताज़ा तोड़े खीरों का क्रेट', 'आज सुबह की तुड़ाई'],
      ['मचान के नीचे अंगूर के बाग़ की कतारें', 'अंगूर का बाग़'],
      ['मचान से लटकती लौकियाँ', 'मचान पर लौकी'],
      ['उठी हुई क्यारियों पर सब्ज़ियों की कतारें', 'उठी क्यारियों पर कतारें'],
    ],
  },
  cta: {
    h2: ['खेती को डिजिटल बनाने के लिए ', 'तैयार हैं?'],
    lede: 'आप खेती करते हों, मज़दूरों की टोली चलाते हों, मशीनों के मालिक हों, कृषि सामग्री बेचते हों या इस बदलाव में साथ देना चाहते हों — आइए बात करें।',
    seeApp: 'ऐप देखें',
  },
};

const mr: HomeT = {
  meta: {
    title: 'फार्मवर्क | भारतीय शेतीची ऑपरेटिंग सिस्टम',
    description: 'फार्मवर्क 14 कोटींहून अधिक शेतमजूर, शेतकरी, यंत्रमालक आणि कृषी निविष्ठा विक्रेत्यांना एका डिजिटल प्लॅटफॉर्मवर जोडते — वेळेवर मजूर, भाड्याने यंत्रे आणि बाजाराशी थेट जोडणी.',
    keywords: ['शेतकरी ॲप', 'शेती ॲप', 'शेतमजूर', 'ट्रॅक्टर बुकिंग', 'एफपीसी', 'कृषी तंत्रज्ञान'],
  },
  hero: {
    eyebrow: 'भारतीय शेतीची ऑपरेटिंग सिस्टम',
    h1: ['भारतीय शेतीचा ', 'डिजिटल आधार.'],
    lede: 'फार्मवर्क शेतकरी, सेवा पुरवठादार आणि एफपीसींना एका प्लॅटफॉर्मवर जोडते — मजूर, यंत्रे, कृषी निविष्ठा, शेतीच्या नोंदी आणि खरेदी, सर्व एकाच ठिकाणी.',
    getApp: 'ॲप डाउनलोड करा',
    fpc: 'एफपीसी डॅशबोर्ड',
  },
  props: {
    eyebrow: 'एक प्लॅटफॉर्म',
    h2: ['फार्मवर्कचे ', 'तीन पैलू.'],
    lede: 'शेतात राबणाऱ्या शेतकऱ्यासाठी, त्यांना सेवा देणाऱ्यांसाठी आणि त्यांना एकत्र आणणाऱ्या संस्थांसाठी.',
    explore: 'अधिक जाणून घ्या',
    items: [
      {
        title: 'शेतकऱ्यांसाठी फार्मवर्क',
        sub: '',
        text: 'शेतीसाठी मजूर, यंत्रे आणि स्थानिक कृषी निविष्ठा सेवा मिळवा.',
        tags: ['सेवा बुक करा', 'खर्चाचा हिशोब', 'एफपीसीला विक्री'],
        alt: 'पिकांच्या ओळींची निगा राखणारा शेतकरी',
      },
      {
        title: 'सेवा पुरवठादारांसाठी फार्मवर्क',
        sub: 'मजूर एजंट, यंत्र सेवा एजंट आणि कृषी सेवा केंद्रे',
        text: 'मजुरांचे नियोजन करा, बुकिंग सांभाळा, विक्रीची नोंद ठेवा आणि सेवा नेटवर्क वाढवा.',
        tags: ['मजूर एजंट', 'यंत्र सेवा', 'कृषी सेवा केंद्रे'],
        alt: 'आच्छादन केलेल्या वाफ्यांमध्ये तण काढणारे यंत्र',
      },
      {
        title: 'एफपीसी आणि शेतकरी संस्थांसाठी फार्मवर्क',
        sub: '',
        text: 'शेतकरी नेटवर्क डिजिटल करा, क्षेत्रीय टीममध्ये समन्वय साधा आणि कृषी सेवा अधिक सक्षम करा.',
        tags: ['एफपीसी डॅशबोर्ड', 'क्षेत्रीय टीम', 'खरेदी'],
        alt: 'शेतात जमलेले शेतकरी',
      },
    ],
  },
  ground: {
    eyebrow: 'प्रत्यक्ष शेतात',
    h2: ['जिथे काम होते, ', 'तिथेच घडवलेले.'],
    lede: 'नांगरणी, पेरणी, फवारणी, काढणी, प्रतवारी — प्रत्येक हंगाम योग्य वेळी योग्य शेतात पोहोचणाऱ्या माणसांवर, यंत्रांवर आणि निविष्ठांवर चालतो.',
    figs: [
      ['पिकांच्या ओळींमध्ये ताज्या काकड्यांचे क्रेट', 'आज सकाळची तोडणी'],
      ['मांडवाखालील द्राक्षबागेच्या ओळी', 'द्राक्षबाग'],
      ['मांडवावर लटकणारे दुधी भोपळे', 'मांडवावर दुधी'],
      ['गादीवाफ्यांवरील भाजीपाल्याच्या ओळी', 'गादीवाफ्यावरील ओळी'],
    ],
  },
  cta: {
    h2: ['शेती डिजिटल करायला ', 'तयार आहात?'],
    lede: 'तुम्ही शेती करत असाल, मजुरांची टोळी चालवत असाल, यंत्रांचे मालक असाल, कृषी निविष्ठा विकत असाल किंवा या बदलात साथ द्यायची असेल — चला, बोलूया.',
    seeApp: 'ॲप पाहा',
  },
};

const or: HomeT = {
  meta: {
    title: 'ଫାର୍ମୱର୍କ | ଭାରତୀୟ କୃଷିର ଅପରେଟିଂ ସିଷ୍ଟମ',
    description: 'ଫାର୍ମୱର୍କ 14 କୋଟିରୁ ଅଧିକ କୃଷି ଶ୍ରମିକ, କୃଷକ, ଯନ୍ତ୍ର ମାଲିକ ଓ କୃଷି ସାମଗ୍ରୀ ବିକ୍ରେତାଙ୍କୁ ଗୋଟିଏ ଡିଜିଟାଲ ପ୍ଲାଟଫର୍ମରେ ଯୋଡ଼େ — ଠିକ୍ ସମୟରେ ଶ୍ରମିକ, ଭଡ଼ାରେ ଯନ୍ତ୍ରପାତି ଓ ବଜାର ସହ ସିଧା ସମ୍ପର୍କ।',
    keywords: ['କୃଷକ ଆପ୍', 'ଚାଷ ଆପ୍', 'କୃଷି ଶ୍ରମିକ', 'ଟ୍ରାକ୍ଟର ବୁକିଂ', 'ଏଫପିସି', 'କୃଷି ପ୍ରଯୁକ୍ତି'],
  },
  hero: {
    eyebrow: 'ଭାରତୀୟ କୃଷିର ଅପରେଟିଂ ସିଷ୍ଟମ',
    h1: ['ଭାରତୀୟ କୃଷିର ', 'ଡିଜିଟାଲ ମୂଳଦୁଆ।'],
    lede: 'ଫାର୍ମୱର୍କ କୃଷକ, ସେବା ପ୍ରଦାନକାରୀ ଓ ଏଫପିସିଙ୍କୁ ଗୋଟିଏ ପ୍ଲାଟଫର୍ମରେ ଯୋଡ଼େ — ଶ୍ରମିକ, ଯନ୍ତ୍ରପାତି, କୃଷି ସାମଗ୍ରୀ, ଚାଷର ହିସାବ ଓ କ୍ରୟ, ସବୁ ଗୋଟିଏ ସ୍ଥାନରେ।',
    getApp: 'ଆପ୍ ଡାଉନଲୋଡ୍ କରନ୍ତୁ',
    fpc: 'ଏଫପିସି ଡ୍ୟାସବୋର୍ଡ',
  },
  props: {
    eyebrow: 'ଗୋଟିଏ ପ୍ଲାଟଫର୍ମ',
    h2: ['ଫାର୍ମୱର୍କର ', 'ତିନୋଟି ରୂପ।'],
    lede: 'କ୍ଷେତରେ କାମ କରୁଥିବା କୃଷକଙ୍କ ପାଇଁ, ସେମାନଙ୍କୁ ସେବା ଦେଉଥିବା ଲୋକଙ୍କ ପାଇଁ, ଏବଂ ସେମାନଙ୍କୁ ଏକାଠି କରୁଥିବା ସଂସ୍ଥା ପାଇଁ।',
    explore: 'ଅଧିକ ଜାଣନ୍ତୁ',
    items: [
      {
        title: 'କୃଷକଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କ',
        sub: '',
        text: 'ଚାଷ ପାଇଁ ଶ୍ରମିକ, ଯନ୍ତ୍ରପାତି ଓ ସ୍ଥାନୀୟ କୃଷି ସାମଗ୍ରୀ ସେବା ପାଆନ୍ତୁ।',
        tags: ['ସେବା ବୁକ୍ କରନ୍ତୁ', 'ଖର୍ଚ୍ଚର ହିସାବ', 'ଏଫପିସିକୁ ବିକ୍ରି'],
        alt: 'ଫସଲ ଧାଡ଼ିର ଯତ୍ନ ନେଉଥିବା କୃଷକ',
      },
      {
        title: 'ସେବା ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କ',
        sub: 'ଶ୍ରମିକ ଏଜେଣ୍ଟ, ଯନ୍ତ୍ର ସେବା ଏଜେଣ୍ଟ ଓ କୃଷି ଦୋକାନ',
        text: 'ଶ୍ରମିକଙ୍କୁ ସଂଗଠିତ କରନ୍ତୁ, ବୁକିଂ ପରିଚାଳନା କରନ୍ତୁ, ବିକ୍ରି ଲିପିବଦ୍ଧ କରନ୍ତୁ ଓ ସେବା ନେଟୱର୍କ ବଢ଼ାନ୍ତୁ।',
        tags: ['ଶ୍ରମିକ ଏଜେଣ୍ଟ', 'ଯନ୍ତ୍ର ସେବା', 'କୃଷି ଦୋକାନ'],
        alt: 'ଧାଡ଼ି ମଝିରେ ଘାସ ବାଛୁଥିବା ଯନ୍ତ୍ର',
      },
      {
        title: 'ଏଫପିସି ଓ କୃଷକ ସଂସ୍ଥା ପାଇଁ ଫାର୍ମୱର୍କ',
        sub: '',
        text: 'କୃଷକ ନେଟୱର୍କକୁ ଡିଜିଟାଲ କରନ୍ତୁ, କ୍ଷେତ୍ର ଦଳ ମଧ୍ୟରେ ସମନ୍ୱୟ ରଖନ୍ତୁ ଓ କୃଷି ସେବାକୁ ମଜବୁତ କରନ୍ତୁ।',
        tags: ['ଏଫପିସି ଡ୍ୟାସବୋର୍ଡ', 'କ୍ଷେତ୍ର ଦଳ', 'କ୍ରୟ'],
        alt: 'କ୍ଷେତରେ ଏକାଠି ହୋଇଥିବା କୃଷକ',
      },
    ],
  },
  ground: {
    eyebrow: 'ମାଟି ଉପରେ',
    h2: ['ଯେଉଁଠି କାମ ହୁଏ, ', 'ସେଇଠି ଗଢ଼ା।'],
    lede: 'ହଳ କରିବା, ବୁଣିବା, ସିଞ୍ଚନ, ଅମଳ, ବାଛିବା — ପ୍ରତି ଋତୁ ଠିକ୍ ସମୟରେ ଠିକ୍ କ୍ଷେତରେ ପହଞ୍ଚୁଥିବା ଲୋକ, ଯନ୍ତ୍ର ଓ କୃଷି ସାମଗ୍ରୀ ଉପରେ ଚାଲେ।',
    figs: [
      ['ଫସଲ ଧାଡ଼ି ମଝିରେ ସତେଜ ତୋଳା କାକୁଡ଼ିର ଟୋକେଇ', 'ଆଜି ସକାଳର ତୋଳା'],
      ['ମଞ୍ଚା ତଳେ ଅଙ୍ଗୁର ବଗିଚାର ଧାଡ଼ି', 'ଅଙ୍ଗୁର ବଗିଚା'],
      ['ମଞ୍ଚାରୁ ଝୁଲୁଥିବା ଲାଉ', 'ମଞ୍ଚାରେ ଲାଉ'],
      ['ଉଚ୍ଚ କିଆରୀରେ ପନିପରିବାର ଧାଡ଼ି', 'ଉଚ୍ଚ କିଆରୀରେ ଧାଡ଼ି'],
    ],
  },
  cta: {
    h2: ['କୃଷିକୁ ଡିଜିଟାଲ କରିବାକୁ ', 'ପ୍ରସ୍ତୁତ କି?'],
    lede: 'ଆପଣ ଚାଷ କରନ୍ତୁ, ଶ୍ରମିକ ଦଳ ଚଳାନ୍ତୁ, ଯନ୍ତ୍ରର ମାଲିକ ହୁଅନ୍ତୁ, କୃଷି ସାମଗ୍ରୀ ବିକ୍ରି କରନ୍ତୁ କିମ୍ବା ଏହି ପରିବର୍ତ୍ତନରେ ସାଥ୍ ଦେବାକୁ ଚାହାନ୍ତୁ — ଆସନ୍ତୁ କଥା ହେବା।',
    seeApp: 'ଆପ୍ ଦେଖନ୍ତୁ',
  },
};

export const HOME: Record<Lang, HomeT> = { en, hi, mr, or };
