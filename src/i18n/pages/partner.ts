import type { Lang } from '../index';

const en = {
  meta: {
    title: 'Partner With Us | Ecosystem Collaboration - Farmwork',
    description: "Farmwork's community is a structured, growing network of farmers, workers, and service providers. Collaborate with us.",
    keywords: [
      'agritech partnership India', 'agriculture investor India', 'farm mechanisation partner', 'agri input distribution partner',
      'rural market access India', 'agri fintech partnership', 'agricultural insurance partner India', 'market linkage agriculture partner',
      'government agriculture data partner', 'agri research institution India', 'rural agri collaboration', 'agritech ecosystem India',
    ],
  },
  hero: {
    eyebrow: 'Partner with us',
    h1: ['Collaborate With ', 'Farmwork.'],
    lede: 'A structured network of farmers, workers, and service providers — built for organisations that want depth, not breadth.',
    alt: 'Rows of vegetable crops growing on raised beds',
    caption: 'Every row is a relationship — farmer, worker, machine, input.',
  },
  tabs: ['Ecosystem Partners', 'Village Ambassadors', 'Students & Researchers'],
  partners: [
    ['Agritech & Precision Farming', 'Test tech within active farmer pilots. Scale through our distribution network.'],
    ['Mechanisation Companies', 'Deploy machinery into geo-clustered demand. We handle aggregation and scheduling.'],
    ['Input & Agrochemical', 'Reach farmers at the point of need. Get visibility into crop cycles and adoption.'],
    ['Financial Institutions', 'Verifiable income records for 140M+ informal workers. Enable credit access.'],
    ['Insurance Companies', 'Structured agricultural data to design insurance for the historically uninsurable.'],
    ['Market Linkage Partners', 'Forward visibility on production — crop type, output, geography, and timelines.'],
    ['Government Agencies', 'Ground-level data on agricultural labour and livelihoods for better policy design.'],
    ['Research Institutions', 'Access structured, verified datasets from active farming communities across India.'],
    ['Investors', "Early-stage. Building the community, platform, and data layer. Let's build together."],
  ],
  amb: {
    eyebrow: 'Village Level Ambassadors',
    h2: ['Empower your village with ', 'Farmwork.'],
    lede: "We're looking for local agripreneurs to build and manage Farmwork clusters in their districts.",
  },
  stu: {
    eyebrow: 'For Agri Students & Young Professionals',
    h2: ['Your degree deserves a problem ', 'worth solving.'],
    lede: 'Farmwork is building at the intersection of technology, economics, and ground-level reality.',
    stat: { count: 230, suffix: 'M' },
    statText: "Untapped agricultural workforce. We're building systems to formalise their economy.",
    sramK: 'SRAM',
    sramStrong: 'Smart Rural Agri-ecosystem Management',
    sramRest: " — a modern system for India's rural workforce.",
    tracks: [
      ['Internship', 'Field & Community Research'],
      ['Fellowship', 'Product & Platform Building'],
      ['Research', 'Agri Economics & Labour'],
      ['Ambassador', 'Village Level Leadership'],
    ],
  },
  cta: {
    eyebrow: 'Get Involved',
    h2: ["India's agriculture needs systems,", 'not sympathy.'],
    partner: 'Partner With Us',
    ambassador: 'Become an Ambassador',
    write: 'Or write to us at',
  },
};

export type PartnerT = typeof en;

const hi: PartnerT = {
  meta: {
    title: 'साझेदारी करें | फार्मवर्क के साथ मिलकर काम करें',
    description: 'फार्मवर्क का समुदाय किसानों, मज़दूरों और सेवा प्रदाताओं का एक व्यवस्थित और बढ़ता नेटवर्क है। हमारे साथ मिलकर काम करें।',
    keywords: ['कृषि साझेदारी', 'कृषि निवेश', 'ग्राम दूत', 'कृषि शोध'],
  },
  hero: {
    eyebrow: 'साझेदारी करें',
    h1: ['मिलकर काम करें ', 'फार्मवर्क के साथ।'],
    lede: 'किसानों, मज़दूरों और सेवा प्रदाताओं का एक व्यवस्थित नेटवर्क — उन संस्थाओं के लिए, जो सिर्फ़ फैलाव नहीं, गहराई चाहती हैं।',
    alt: 'उठी हुई क्यारियों पर उगती सब्ज़ियों की कतारें',
    caption: 'हर कतार एक रिश्ता है — किसान, मज़दूर, मशीन और कृषि सामग्री का।',
  },
  tabs: ['कृषि-तंत्र साझेदार', 'ग्राम दूत', 'छात्र और शोधकर्ता'],
  partners: [
    ['कृषि तकनीक और सटीक खेती', 'सक्रिय किसान पायलटों में अपनी तकनीक परखें। हमारे वितरण नेटवर्क से उसे आगे बढ़ाएँ।'],
    ['मशीन कंपनियाँ', 'इलाक़ेवार जुटी माँग तक मशीनें पहुँचाएँ। माँग जुटाने और समय तय करने का काम हम संभालते हैं।'],
    ['कृषि सामग्री और कृषि रसायन', 'ज़रूरत के समय किसानों तक पहुँचें। फ़सल चक्र और अपनाने की दर की जानकारी पाएँ।'],
    ['वित्तीय संस्थाएँ', '14 करोड़ से ज़्यादा असंगठित मज़दूरों की आय का प्रमाणित रिकॉर्ड। उन्हें कर्ज़ तक पहुँच दिलाएँ।'],
    ['बीमा कंपनियाँ', 'व्यवस्थित कृषि डेटा, ताकि उनके लिए भी बीमा बन सके जिन्हें अब तक बीमा नहीं मिला।'],
    ['बाज़ार से जोड़ने वाले साझेदार', 'उपज की पहले से जानकारी — फ़सल का प्रकार, उत्पादन, इलाक़ा और समय।'],
    ['सरकारी एजेंसियाँ', 'बेहतर नीतियों के लिए खेतिहर मज़दूरों और आजीविका का ज़मीनी डेटा।'],
    ['शोध संस्थान', 'देश भर के सक्रिय किसान समुदायों के व्यवस्थित, प्रमाणित आँकड़े।'],
    ['निवेशक', 'शुरुआती दौर। समुदाय, प्लेटफ़ॉर्म और डेटा की नींव रख रहे हैं। आइए, साथ मिलकर बनाएँ।'],
  ],
  amb: {
    eyebrow: 'ग्राम स्तर के दूत',
    h2: ['फार्मवर्क से अपने ', 'गाँव को सशक्त बनाएँ।'],
    lede: 'हम ऐसे स्थानीय कृषि उद्यमियों की तलाश में हैं, जो अपने ज़िले में फार्मवर्क के समूह बनाएँ और चलाएँ।',
  },
  stu: {
    eyebrow: 'कृषि छात्रों और युवा पेशेवरों के लिए',
    h2: ['आपकी डिग्री को चाहिए ', 'हल करने लायक सवाल।'],
    lede: 'फार्मवर्क तकनीक, अर्थशास्त्र और ज़मीनी हक़ीक़त के संगम पर काम कर रहा है।',
    stat: { count: 23, suffix: ' करोड़' },
    statText: 'कृषि कार्यबल, जिसकी क्षमता का अभी पूरा उपयोग नहीं हुआ। हम उनकी अर्थव्यवस्था को संगठित करने वाले सिस्टम बना रहे हैं।',
    sramK: 'श्रम',
    sramStrong: 'स्मार्ट ग्रामीण कृषि-तंत्र प्रबंधन',
    sramRest: ' — भारत के ग्रामीण कार्यबल के लिए एक आधुनिक व्यवस्था।',
    tracks: [
      ['इंटर्नशिप', 'खेत और समुदाय पर शोध'],
      ['फ़ेलोशिप', 'प्रोडक्ट और प्लेटफ़ॉर्म निर्माण'],
      ['शोध', 'कृषि अर्थशास्त्र और श्रम'],
      ['ग्राम दूत', 'गाँव स्तर पर नेतृत्व'],
    ],
  },
  cta: {
    eyebrow: 'जुड़िए',
    h2: ['भारत की खेती को सहानुभूति नहीं,', 'व्यवस्था चाहिए।'],
    partner: 'साझेदारी करें',
    ambassador: 'ग्राम दूत बनें',
    write: 'या हमें लिखें:',
  },
};

const mr: PartnerT = {
  meta: {
    title: 'भागीदारी करा | फार्मवर्कसोबत एकत्र काम करा',
    description: 'फार्मवर्कचा समुदाय म्हणजे शेतकरी, मजूर आणि सेवा पुरवठादारांचे एक व्यवस्थित, वाढते नेटवर्क. आमच्यासोबत काम करा.',
    keywords: ['कृषी भागीदारी', 'कृषी गुंतवणूक', 'ग्रामदूत', 'कृषी संशोधन'],
  },
  hero: {
    eyebrow: 'भागीदारी करा',
    h1: ['एकत्र काम करूया ', 'फार्मवर्कसोबत.'],
    lede: 'शेतकरी, मजूर आणि सेवा पुरवठादारांचे एक व्यवस्थित नेटवर्क — केवळ विस्तार नव्हे, तर सखोलता हवी असलेल्या संस्थांसाठी.',
    alt: 'गादीवाफ्यांवर वाढणाऱ्या भाजीपाल्याच्या ओळी',
    caption: 'प्रत्येक ओळ म्हणजे एक नाते — शेतकरी, मजूर, यंत्र आणि निविष्ठांचे.',
  },
  tabs: ['कृषी परिसंस्थेतील भागीदार', 'ग्रामदूत', 'विद्यार्थी आणि संशोधक'],
  partners: [
    ['कृषी तंत्रज्ञान आणि अचूक शेती', 'सक्रिय शेतकरी प्रयोगांमध्ये तुमचे तंत्रज्ञान तपासा. आमच्या वितरण नेटवर्कद्वारे विस्तार करा.'],
    ['यंत्र कंपन्या', 'भागनिहाय एकत्र झालेल्या मागणीपर्यंत यंत्रे पोहोचवा. मागणी एकत्र करणे आणि वेळापत्रक आम्ही सांभाळतो.'],
    ['निविष्ठा आणि कृषी रसायने', 'गरजेच्या वेळी शेतकऱ्यांपर्यंत पोहोचा. पीकचक्र आणि वापराच्या प्रमाणाची माहिती मिळवा.'],
    ['वित्तीय संस्था', '14 कोटींहून अधिक असंघटित मजुरांच्या उत्पन्नाच्या पडताळणीयोग्य नोंदी. त्यांना कर्ज मिळवून द्या.'],
    ['विमा कंपन्या', 'व्यवस्थित कृषी माहिती, ज्यातून आजवर विम्यापासून वंचित राहिलेल्यांसाठी विमा तयार करता येईल.'],
    ['बाजार जोडणी भागीदार', 'उत्पादनाची आगाऊ माहिती — पिकाचा प्रकार, उत्पादन, भाग आणि वेळ.'],
    ['सरकारी संस्था', 'अधिक चांगल्या धोरणांसाठी शेतमजूर आणि उपजीविकेची प्रत्यक्ष माहिती.'],
    ['संशोधन संस्था', 'देशभरातील सक्रिय शेतकरी समुदायांची व्यवस्थित, पडताळलेली माहिती.'],
    ['गुंतवणूकदार', 'सुरुवातीचा टप्पा. समुदाय, प्लॅटफॉर्म आणि माहितीचा पाया उभारत आहोत. चला, एकत्र उभारूया.'],
  ],
  amb: {
    eyebrow: 'गाव पातळीवरील दूत',
    h2: ['फार्मवर्कद्वारे तुमच्या ', 'गावाला सक्षम करा.'],
    lede: 'आपल्या जिल्ह्यात फार्मवर्कचे गट उभारून चालवणाऱ्या स्थानिक कृषी उद्योजकांच्या आम्ही शोधात आहोत.',
  },
  stu: {
    eyebrow: 'कृषी विद्यार्थी आणि तरुण व्यावसायिकांसाठी',
    h2: ['तुमच्या पदवीला हवा ', 'सोडवण्याजोगा प्रश्न.'],
    lede: 'फार्मवर्क तंत्रज्ञान, अर्थशास्त्र आणि प्रत्यक्ष वास्तव यांच्या संगमावर काम करत आहे.',
    stat: { count: 23, suffix: ' कोटी' },
    statText: 'अद्याप पूर्ण क्षमतेने वापरात न आलेली कृषी श्रमशक्ती. त्यांची अर्थव्यवस्था संघटित करणाऱ्या प्रणाली आम्ही उभारत आहोत.',
    sramK: 'श्रम',
    sramStrong: 'स्मार्ट ग्रामीण कृषी-परिसंस्था व्यवस्थापन',
    sramRest: ' — भारताच्या ग्रामीण श्रमशक्तीसाठी एक आधुनिक प्रणाली.',
    tracks: [
      ['इंटर्नशिप', 'शेत आणि समुदाय संशोधन'],
      ['फेलोशिप', 'उत्पादन आणि प्लॅटफॉर्म निर्मिती'],
      ['संशोधन', 'कृषी अर्थशास्त्र आणि श्रम'],
      ['ग्रामदूत', 'गाव पातळीवरील नेतृत्व'],
    ],
  },
  cta: {
    eyebrow: 'सहभागी व्हा',
    h2: ['भारतीय शेतीला सहानुभूती नको,', 'व्यवस्था हवी.'],
    partner: 'भागीदारी करा',
    ambassador: 'ग्रामदूत व्हा',
    write: 'किंवा आम्हाला लिहा:',
  },
};

const or: PartnerT = {
  meta: {
    title: 'ସହଭାଗୀ ହୁଅନ୍ତୁ | ଫାର୍ମୱର୍କ ସହ ମିଶି କାମ କରନ୍ତୁ',
    description: 'ଫାର୍ମୱର୍କର ସମୁଦାୟ ହେଉଛି କୃଷକ, ଶ୍ରମିକ ଓ ସେବା ପ୍ରଦାନକାରୀଙ୍କ ଏକ ସଜାଡ଼ା, ବଢ଼ୁଥିବା ନେଟୱର୍କ। ଆମ ସହ ମିଶି କାମ କରନ୍ତୁ।',
    keywords: ['କୃଷି ସହଭାଗିତା', 'କୃଷି ନିବେଶ', 'ଗ୍ରାମ ଦୂତ', 'କୃଷି ଗବେଷଣା'],
  },
  hero: {
    eyebrow: 'ସହଭାଗୀ ହୁଅନ୍ତୁ',
    h1: ['ମିଶି କାମ କରନ୍ତୁ ', 'ଫାର୍ମୱର୍କ ସହ।'],
    lede: 'କୃଷକ, ଶ୍ରମିକ ଓ ସେବା ପ୍ରଦାନକାରୀଙ୍କ ଏକ ସଜାଡ଼ା ନେଟୱର୍କ — କେବଳ ବିସ୍ତାର ନୁହେଁ, ଗଭୀରତା ଚାହୁଁଥିବା ସଂସ୍ଥା ପାଇଁ।',
    alt: 'ଉଚ୍ଚ କିଆରୀରେ ବଢ଼ୁଥିବା ପନିପରିବାର ଧାଡ଼ି',
    caption: 'ପ୍ରତ୍ୟେକ ଧାଡ଼ି ଏକ ସମ୍ପର୍କ — କୃଷକ, ଶ୍ରମିକ, ଯନ୍ତ୍ର ଓ କୃଷି ସାମଗ୍ରୀର।',
  },
  tabs: ['କୃଷି ବ୍ୟବସ୍ଥାର ସହଭାଗୀ', 'ଗ୍ରାମ ଦୂତ', 'ଛାତ୍ର ଓ ଗବେଷକ'],
  partners: [
    ['କୃଷି ପ୍ରଯୁକ୍ତି ଓ ସଠିକ ଚାଷ', 'ସକ୍ରିୟ କୃଷକ ପରୀକ୍ଷଣରେ ଆପଣଙ୍କ ପ୍ରଯୁକ୍ତି ପରଖନ୍ତୁ। ଆମ ବଣ୍ଟନ ନେଟୱର୍କ ମାଧ୍ୟମରେ ବିସ୍ତାର କରନ୍ତୁ।'],
    ['ଯନ୍ତ୍ରପାତି କମ୍ପାନୀ', 'ଅଞ୍ଚଳ ଅନୁଯାୟୀ ଏକାଠି ହୋଇଥିବା ଚାହିଦା ପାଖକୁ ଯନ୍ତ୍ର ପଠାନ୍ତୁ। ଚାହିଦା ଏକାଠି କରିବା ଓ ସମୟ ସ୍ଥିର କରିବା ଆମେ ସମ୍ଭାଳୁ।'],
    ['କୃଷି ସାମଗ୍ରୀ ଓ କୃଷି ରସାୟନ', 'ଦରକାର ସମୟରେ କୃଷକଙ୍କ ପାଖେ ପହଞ୍ଚନ୍ତୁ। ଫସଲ ଚକ୍ର ଓ ବ୍ୟବହାର ହାରର ସୂଚନା ପାଆନ୍ତୁ।'],
    ['ଆର୍ଥିକ ସଂସ୍ଥା', '14 କୋଟିରୁ ଅଧିକ ଅସଂଗଠିତ ଶ୍ରମିକଙ୍କ ଯାଞ୍ଚଯୋଗ୍ୟ ଆୟ ହିସାବ। ସେମାନଙ୍କୁ ଋଣ ସୁବିଧା ଦିଅନ୍ତୁ।'],
    ['ବୀମା କମ୍ପାନୀ', 'ସଜାଡ଼ା କୃଷି ତଥ୍ୟ, ଯାହାଦ୍ୱାରା ଏଯାଏଁ ବୀମାରୁ ବଞ୍ଚିତ ଲୋକଙ୍କ ପାଇଁ ବୀମା ପ୍ରସ୍ତୁତ ହୋଇପାରିବ।'],
    ['ବଜାର ସଂଯୋଗ ସହଭାଗୀ', 'ଉତ୍ପାଦନର ଆଗୁଆ ସୂଚନା — ଫସଲର ପ୍ରକାର, ଉତ୍ପାଦନ, ଅଞ୍ଚଳ ଓ ସମୟ।'],
    ['ସରକାରୀ ସଂସ୍ଥା', 'ଉନ୍ନତ ନୀତି ପାଇଁ କୃଷି ଶ୍ରମିକ ଓ ଜୀବିକାର ମୂଳସ୍ତରୀୟ ତଥ୍ୟ।'],
    ['ଗବେଷଣା ସଂସ୍ଥା', 'ଦେଶସାରା ସକ୍ରିୟ କୃଷକ ସମୁଦାୟର ସଜାଡ଼ା, ଯାଞ୍ଚ ହୋଇଥିବା ତଥ୍ୟ।'],
    ['ନିବେଶକ', 'ପ୍ରାରମ୍ଭିକ ପର୍ଯ୍ୟାୟ। ସମୁଦାୟ, ପ୍ଲାଟଫର୍ମ ଓ ତଥ୍ୟର ମୂଳଦୁଆ ଗଢ଼ୁଛୁ। ଆସନ୍ତୁ, ମିଶି ଗଢ଼ିବା।'],
  ],
  amb: {
    eyebrow: 'ଗ୍ରାମ ସ୍ତରୀୟ ଦୂତ',
    h2: ['ଫାର୍ମୱର୍କ ସହ ଆପଣଙ୍କ ', 'ଗାଁକୁ ସଶକ୍ତ କରନ୍ତୁ।'],
    lede: 'ନିଜ ଜିଲ୍ଲାରେ ଫାର୍ମୱର୍କ ଗୋଷ୍ଠୀ ଗଢ଼ି ଚଳାଇପାରୁଥିବା ସ୍ଥାନୀୟ କୃଷି ଉଦ୍ୟୋଗୀଙ୍କୁ ଆମେ ଖୋଜୁଛୁ।',
  },
  stu: {
    eyebrow: 'କୃଷି ଛାତ୍ର ଓ ଯୁବ ବୃତ୍ତିଜୀବୀଙ୍କ ପାଇଁ',
    h2: ['ଆପଣଙ୍କ ଡିଗ୍ରୀ ପାଇଁ ଦରକାର ', 'ସମାଧାନ ଯୋଗ୍ୟ ପ୍ରଶ୍ନ।'],
    lede: 'ଫାର୍ମୱର୍କ ପ୍ରଯୁକ୍ତି, ଅର୍ଥନୀତି ଓ ମୂଳସ୍ତରୀୟ ବାସ୍ତବତାର ସଙ୍ଗମରେ କାମ କରୁଛି।',
    stat: { count: 23, suffix: ' କୋଟି' },
    statText: 'ଏଯାଏଁ ପୂର୍ଣ୍ଣ ବ୍ୟବହାର ହୋଇନଥିବା କୃଷି ଶ୍ରମଶକ୍ତି। ସେମାନଙ୍କ ଅର୍ଥନୀତିକୁ ସଂଗଠିତ କରିବା ପାଇଁ ଆମେ ବ୍ୟବସ୍ଥା ଗଢ଼ୁଛୁ।',
    sramK: 'ଶ୍ରମ',
    sramStrong: 'ସ୍ମାର୍ଟ ଗ୍ରାମୀଣ କୃଷି-ବ୍ୟବସ୍ଥା ପରିଚାଳନା',
    sramRest: ' — ଭାରତର ଗ୍ରାମୀଣ ଶ୍ରମଶକ୍ତି ପାଇଁ ଏକ ଆଧୁନିକ ବ୍ୟବସ୍ଥା।',
    tracks: [
      ['ଇଣ୍ଟର୍ନସିପ୍', 'କ୍ଷେତ ଓ ସମୁଦାୟ ଗବେଷଣା'],
      ['ଫେଲୋସିପ୍', 'ଉତ୍ପାଦ ଓ ପ୍ଲାଟଫର୍ମ ନିର୍ମାଣ'],
      ['ଗବେଷଣା', 'କୃଷି ଅର୍ଥନୀତି ଓ ଶ୍ରମ'],
      ['ଗ୍ରାମ ଦୂତ', 'ଗାଁ ସ୍ତରୀୟ ନେତୃତ୍ୱ'],
    ],
  },
  cta: {
    eyebrow: 'ଯୋଗ ଦିଅନ୍ତୁ',
    h2: ['ଭାରତୀୟ କୃଷିକୁ ସହାନୁଭୂତି ନୁହେଁ,', 'ବ୍ୟବସ୍ଥା ଦରକାର।'],
    partner: 'ସହଭାଗୀ ହୁଅନ୍ତୁ',
    ambassador: 'ଗ୍ରାମ ଦୂତ ହୁଅନ୍ତୁ',
    write: 'କିମ୍ବା ଆମକୁ ଲେଖନ୍ତୁ:',
  },
};

export const PARTNER: Record<Lang, PartnerT> = { en, hi, mr, or };
