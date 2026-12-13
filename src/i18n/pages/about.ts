import type { Lang } from '../index';

const en = {
  meta: {
    title: "Vision | Farmwork — Building India's Agricultural Infrastructure",
    description: "140 million farm workers and millions of farmers operating in isolation — connected by nothing but word of mouth. Farmwork is building the digital infrastructure to connect every stakeholder in India's agricultural ecosystem.",
    keywords: [
      'India agriculture problem', 'agricultural infrastructure India', 'farm worker financial identity', 'digital record keeping farmers',
      'farm mechanisation service', 'agri input partner network', 'market linkage agriculture India', 'agricultural labour management',
      'farm operating system vision', 'real-time labour access farmers', 'rural economy digitisation', 'agricultural data platform India',
      'farmer cost of production', 'rural workforce formalisation', 'agritech vision India',
    ],
  },
  hero: {
    eyebrow: "We're building",
    h1: ['The digital infrastructure layer for ', 'farm work.'],
    lede: 'One platform connecting every agricultural stakeholder — recording every interaction as structured, valuable data.',
    alt: 'A farm worker tending young crop rows',
    noteK: 'SRAM',
    note: "Smart Rural Agri-ecosystem Management. A modern system for India's rural workforce.",
  },
  core: {
    eyebrow: 'The Core Issue',
    h2: ["Agriculture's Biggest Sector", 'Has No Operating System.'],
    line1: "The problem isn't effort.",
    line2: 'Everyone is working hard.',
    answer: 'The problem is the absence of a shared system that connects them.',
  },
  build: {
    eyebrow: 'What we build',
    h2: ['Six interconnected systems. ', 'One platform.'],
    aside: 'Each system works on its own. Together they form a shared record of farm work — the khata that agriculture never had.',
    items: [
      ['Real-Time Labour Access', 'Connect with verified worker agents for specific farm tasks — right when you need them.'],
      ['Mechanisation as a Service', 'Access tractors, harvesters, and equipment through crop-based clusters. No ownership needed.'],
      ['Input Partner Network', 'Check product availability from local retailers digitally. Retailers track sales and reach more farmers.'],
      ['Digital Record Keeping', 'Every farm activity recorded automatically — giving farmers cost-of-production intelligence.'],
      ['The Unified Agri-Community', 'Farmers, agents, and providers crowdsource crop health, weather, and resource data together.'],
      ['Market Linkage & Output Intelligence', 'Farmers connect with buyers early. Output players gain forward visibility on production.'],
    ],
  },
};

export type AboutT = typeof en;

const hi: AboutT = {
  meta: {
    title: 'हमारी सोच | फार्मवर्क — भारत की खेती का डिजिटल ढाँचा',
    description: '14 करोड़ खेतिहर मज़दूर और करोड़ों किसान अलग-थलग काम करते हैं — उन्हें जोड़ती है सिर्फ़ ज़ुबानी बात। फार्मवर्क भारत की खेती के हर हिस्सेदार को जोड़ने वाला डिजिटल ढाँचा बना रहा है।',
    keywords: ['भारतीय कृषि', 'खेतिहर मज़दूर', 'डिजिटल खेती', 'कृषि डेटा', 'ग्रामीण अर्थव्यवस्था'],
  },
  hero: {
    eyebrow: 'हम बना रहे हैं',
    h1: ['खेती के काम के लिए ', 'डिजिटल ढाँचा।'],
    lede: 'खेती से जुड़े हर हिस्सेदार को जोड़ने वाला एक प्लेटफ़ॉर्म — जो हर लेन-देन को व्यवस्थित और उपयोगी जानकारी के रूप में दर्ज करता है।',
    alt: 'नई फ़सल की कतारों की देखभाल करता खेतिहर मज़दूर',
    noteK: 'श्रम',
    note: 'स्मार्ट ग्रामीण कृषि-तंत्र प्रबंधन — भारत के ग्रामीण कार्यबल के लिए एक आधुनिक व्यवस्था।',
  },
  core: {
    eyebrow: 'असली समस्या',
    h2: ['खेती के सबसे बड़े क्षेत्र का', 'कोई ऑपरेटिंग सिस्टम नहीं।'],
    line1: 'समस्या मेहनत की नहीं है।',
    line2: 'हर कोई जी-तोड़ मेहनत कर रहा है।',
    answer: 'समस्या है एक ऐसे साझा सिस्टम की कमी, जो इन सबको जोड़े।',
  },
  build: {
    eyebrow: 'हम क्या बनाते हैं',
    h2: ['छह आपस में जुड़े सिस्टम। ', 'एक प्लेटफ़ॉर्म।'],
    aside: 'हर सिस्टम अपने-आप में काम करता है। साथ मिलकर ये खेती के काम का साझा रिकॉर्ड बनाते हैं — वह खाता जो खेती के पास कभी नहीं था।',
    items: [
      ['तुरंत मज़दूर उपलब्ध', 'खेत के ख़ास कामों के लिए भरोसेमंद मज़दूर एजेंटों से जुड़ें — ठीक उस वक़्त, जब ज़रूरत हो।'],
      ['सेवा के रूप में मशीनें', 'फ़सल आधारित समूहों के ज़रिए ट्रैक्टर, हार्वेस्टर और उपकरण पाएँ। ख़रीदने की ज़रूरत नहीं।'],
      ['कृषि सामग्री विक्रेता नेटवर्क', 'स्थानीय दुकानों में सामान की उपलब्धता ऑनलाइन देखें। दुकानदार बिक्री का हिसाब रखते हैं और ज़्यादा किसानों तक पहुँचते हैं।'],
      ['डिजिटल रिकॉर्ड', 'खेत का हर काम अपने-आप दर्ज होता है — जिससे किसान को अपनी लागत की पूरी समझ मिलती है।'],
      ['एकजुट कृषि समुदाय', 'किसान, एजेंट और सेवा प्रदाता मिलकर फ़सल की सेहत, मौसम और संसाधनों की जानकारी साझा करते हैं।'],
      ['बाज़ार से जुड़ाव और उपज की जानकारी', 'किसान पहले से ख़रीदारों से जुड़ते हैं। ख़रीदारों को आने वाली उपज की जानकारी पहले मिल जाती है।'],
    ],
  },
};

const mr: AboutT = {
  meta: {
    title: 'आमची दृष्टी | फार्मवर्क — भारतीय शेतीची डिजिटल पायाभूत रचना',
    description: '14 कोटी शेतमजूर आणि कोट्यवधी शेतकरी एकमेकांपासून वेगळे काम करतात — त्यांना जोडते फक्त तोंडी माहिती. फार्मवर्क भारतीय शेतीतील प्रत्येक घटकाला जोडणारी डिजिटल पायाभूत रचना उभारत आहे.',
    keywords: ['भारतीय शेती', 'शेतमजूर', 'डिजिटल शेती', 'कृषी माहिती', 'ग्रामीण अर्थव्यवस्था'],
  },
  hero: {
    eyebrow: 'आम्ही उभारत आहोत',
    h1: ['शेतीच्या कामासाठी ', 'डिजिटल पायाभूत रचना.'],
    lede: 'शेतीतील प्रत्येक घटकाला जोडणारा एक प्लॅटफॉर्म — जो प्रत्येक व्यवहाराची व्यवस्थित, उपयुक्त माहिती म्हणून नोंद ठेवतो.',
    alt: 'नव्या पिकाच्या ओळींची निगा राखणारा शेतमजूर',
    noteK: 'श्रम',
    note: 'स्मार्ट ग्रामीण कृषी-परिसंस्था व्यवस्थापन — भारताच्या ग्रामीण श्रमशक्तीसाठी एक आधुनिक प्रणाली.',
  },
  core: {
    eyebrow: 'मूळ समस्या',
    h2: ['शेती या सर्वांत मोठ्या क्षेत्राला', 'कोणतीही ऑपरेटिंग सिस्टम नाही.'],
    line1: 'समस्या मेहनतीची नाही.',
    line2: 'प्रत्येकजण जीव तोडून काम करत आहे.',
    answer: 'समस्या आहे या सर्वांना जोडणाऱ्या सामायिक प्रणालीच्या अभावाची.',
  },
  build: {
    eyebrow: 'आम्ही काय उभारतो',
    h2: ['एकमेकांशी जोडलेल्या सहा प्रणाली. ', 'एक प्लॅटफॉर्म.'],
    aside: 'प्रत्येक प्रणाली स्वतंत्रपणे काम करते. एकत्र येऊन त्या शेतीकामाची सामायिक नोंद तयार करतात — शेतीकडे कधीच नसलेली खतावणी.',
    items: [
      ['तात्काळ मजूर उपलब्धता', 'शेतीच्या विशिष्ट कामांसाठी विश्वासार्ह मजूर एजंटांशी जोडा — नेमकी गरज असेल तेव्हा.'],
      ['सेवा म्हणून यंत्रे', 'पीकनिहाय गटांद्वारे ट्रॅक्टर, हार्वेस्टर आणि उपकरणे मिळवा. विकत घेण्याची गरज नाही.'],
      ['कृषी निविष्ठा विक्रेता नेटवर्क', 'स्थानिक दुकानांतील मालाची उपलब्धता ऑनलाइन पाहा. दुकानदार विक्रीचा हिशोब ठेवतात आणि अधिक शेतकऱ्यांपर्यंत पोहोचतात.'],
      ['डिजिटल नोंदी', 'शेतातील प्रत्येक कामाची आपोआप नोंद — ज्यातून शेतकऱ्याला उत्पादन खर्चाची स्पष्ट कल्पना मिळते.'],
      ['एकत्रित कृषी समुदाय', 'शेतकरी, एजंट आणि सेवा पुरवठादार मिळून पिकांचे आरोग्य, हवामान आणि साधनांची माहिती शेअर करतात.'],
      ['बाजार जोडणी आणि उत्पादन माहिती', 'शेतकरी आधीच खरेदीदारांशी जोडले जातात. खरेदीदारांना येणाऱ्या उत्पादनाची आगाऊ माहिती मिळते.'],
    ],
  },
};

const or: AboutT = {
  meta: {
    title: 'ଆମ ଲକ୍ଷ୍ୟ | ଫାର୍ମୱର୍କ — ଭାରତୀୟ କୃଷିର ଡିଜିଟାଲ ଭିତ୍ତିଭୂମି',
    description: '14 କୋଟି କୃଷି ଶ୍ରମିକ ଓ କୋଟି କୋଟି କୃଷକ ଅଲଗା ଅଲଗା କାମ କରନ୍ତି — ସେମାନଙ୍କୁ କେବଳ ମୁହଁ କଥା ଯୋଡ଼େ। ଫାର୍ମୱର୍କ ଭାରତୀୟ କୃଷିର ପ୍ରତ୍ୟେକ ଅଂଶୀଦାରଙ୍କୁ ଯୋଡ଼ୁଥିବା ଡିଜିଟାଲ ଭିତ୍ତିଭୂମି ଗଢ଼ୁଛି।',
    keywords: ['ଭାରତୀୟ କୃଷି', 'କୃଷି ଶ୍ରମିକ', 'ଡିଜିଟାଲ ଚାଷ', 'ଗ୍ରାମୀଣ ଅର୍ଥନୀତି'],
  },
  hero: {
    eyebrow: 'ଆମେ ଗଢ଼ୁଛୁ',
    h1: ['ଚାଷ କାମ ପାଇଁ ', 'ଡିଜିଟାଲ ଭିତ୍ତିଭୂମି।'],
    lede: 'କୃଷିର ପ୍ରତ୍ୟେକ ଅଂଶୀଦାରଙ୍କୁ ଯୋଡ଼ୁଥିବା ଗୋଟିଏ ପ୍ଲାଟଫର୍ମ — ଯାହା ପ୍ରତ୍ୟେକ କାରବାରକୁ ସଜାଡ଼ା, ଉପଯୋଗୀ ତଥ୍ୟ ଭାବେ ଲିପିବଦ୍ଧ କରେ।',
    alt: 'ନୂଆ ଫସଲ ଧାଡ଼ିର ଯତ୍ନ ନେଉଥିବା କୃଷି ଶ୍ରମିକ',
    noteK: 'ଶ୍ରମ',
    note: 'ସ୍ମାର୍ଟ ଗ୍ରାମୀଣ କୃଷି-ବ୍ୟବସ୍ଥା ପରିଚାଳନା — ଭାରତର ଗ୍ରାମୀଣ ଶ୍ରମଶକ୍ତି ପାଇଁ ଏକ ଆଧୁନିକ ବ୍ୟବସ୍ଥା।',
  },
  core: {
    eyebrow: 'ମୂଳ ସମସ୍ୟା',
    h2: ['କୃଷି ପରି ସବୁଠୁ ବଡ଼ କ୍ଷେତ୍ରର', 'କୌଣସି ଅପରେଟିଂ ସିଷ୍ଟମ ନାହିଁ।'],
    line1: 'ସମସ୍ୟା ପରିଶ୍ରମର ନୁହେଁ।',
    line2: 'ସମସ୍ତେ କଠିନ ପରିଶ୍ରମ କରୁଛନ୍ତି।',
    answer: 'ସମସ୍ୟା ହେଉଛି ସମସ୍ତଙ୍କୁ ଯୋଡ଼ୁଥିବା ଏକ ସାଧାରଣ ବ୍ୟବସ୍ଥାର ଅଭାବ।',
  },
  build: {
    eyebrow: 'ଆମେ କ’ଣ ଗଢ଼ୁଛୁ',
    h2: ['ପରସ୍ପର ସହ ଯୋଡ଼ା ଛଅଟି ବ୍ୟବସ୍ଥା। ', 'ଗୋଟିଏ ପ୍ଲାଟଫର୍ମ।'],
    aside: 'ପ୍ରତ୍ୟେକ ବ୍ୟବସ୍ଥା ନିଜେ କାମ କରେ। ଏକାଠି ହୋଇ ସେଗୁଡ଼ିକ ଚାଷ କାମର ଏକ ସାଧାରଣ ହିସାବ ଗଢ଼ନ୍ତି — ଯେଉଁ ଖାତା କୃଷି ପାଖରେ କେବେ ନଥିଲା।',
    items: [
      ['ତୁରନ୍ତ ଶ୍ରମିକ ଉପଲବ୍ଧ', 'ନିର୍ଦ୍ଦିଷ୍ଟ ଚାଷ କାମ ପାଇଁ ବିଶ୍ୱସ୍ତ ଶ୍ରମିକ ଏଜେଣ୍ଟଙ୍କ ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ — ଠିକ୍ ଯେତେବେଳେ ଦରକାର।'],
      ['ସେବା ଭାବେ ଯନ୍ତ୍ରପାତି', 'ଫସଲ ଭିତ୍ତିକ ଗୋଷ୍ଠୀ ମାଧ୍ୟମରେ ଟ୍ରାକ୍ଟର, ହାର୍ଭେଷ୍ଟର ଓ ଉପକରଣ ପାଆନ୍ତୁ। କିଣିବାର ଆବଶ୍ୟକତା ନାହିଁ।'],
      ['କୃଷି ସାମଗ୍ରୀ ବିକ୍ରେତା ନେଟୱର୍କ', 'ସ୍ଥାନୀୟ ଦୋକାନରେ ସାମଗ୍ରୀ ଉପଲବ୍ଧତା ଅନଲାଇନରେ ଦେଖନ୍ତୁ। ଦୋକାନୀମାନେ ବିକ୍ରି ହିସାବ ରଖନ୍ତି ଓ ଅଧିକ କୃଷକଙ୍କ ପାଖେ ପହଞ୍ଚନ୍ତି।'],
      ['ଡିଜିଟାଲ ହିସାବ', 'ପ୍ରତ୍ୟେକ ଚାଷ କାମ ନିଜେ ନିଜେ ଲିପିବଦ୍ଧ ହୁଏ — ଯାହାଦ୍ୱାରା କୃଷକ ଉତ୍ପାଦନ ଖର୍ଚ୍ଚର ସ୍ପଷ୍ଟ ଧାରଣା ପାଆନ୍ତି।'],
      ['ସଂଯୁକ୍ତ କୃଷି ସମୁଦାୟ', 'କୃଷକ, ଏଜେଣ୍ଟ ଓ ସେବା ପ୍ରଦାନକାରୀ ମିଶି ଫସଲର ସ୍ୱାସ୍ଥ୍ୟ, ପାଣିପାଗ ଓ ସମ୍ବଳର ତଥ୍ୟ ବାଣ୍ଟନ୍ତି।'],
      ['ବଜାର ସଂଯୋଗ ଓ ଉତ୍ପାଦନ ସୂଚନା', 'କୃଷକମାନେ ଆଗରୁ କ୍ରେତାଙ୍କ ସହ ଯୋଡ଼ି ହୁଅନ୍ତି। କ୍ରେତାମାନେ ଆସୁଥିବା ଉତ୍ପାଦନର ଆଗୁଆ ସୂଚନା ପାଆନ୍ତି।'],
    ],
  },
};

export const ABOUT: Record<Lang, AboutT> = { en, hi, mr, or };
