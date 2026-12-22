import type { Lang } from '../index';

type Provider = { title: string; eyebrow: string; text: string; alt: string; points: string[] };

const en = {
  meta: {
    title: 'Farmwork for Service Providers | Labour Agents, Machinery & Input Shops',
    description: 'For labour agents, mechanisation agents and input shops: organise workers, manage bookings, record sales and grow your service network with Farmwork.',
    keywords: ['labour agent app', 'farm labour contractor app', 'tractor owner booking app', 'agri input shop billing app', 'mechanisation service provider India'],
  },
  hero: {
    eyebrow: 'Farmwork for Service Providers',
    h1: ['Run your agri-service business ', 'from your phone.'],
    lede: 'Organise workers, manage bookings, record sales and grow service networks.',
    jumpAria: 'Provider types',
  },
  providers: [
    {
      title: 'Labour Agents',
      eyebrow: 'For Labour Agents',
      text: 'Get nearby farm work based on demand — reduce idle time and build a digital track record.',
      alt: 'Women and men weeding young crop rows',
      points: [
        'Manage workers, assign jobs, and track completion easily.',
        'Maintain digital records of jobs and payments received.',
        'Build a verified reputation for consistent work opportunities.',
      ],
    },
    {
      title: 'Mechanisation Agents',
      eyebrow: 'For Mechanisation Agents',
      text: 'List machines, reach more farmers, and manage bookings — all in one place.',
      alt: 'A worker cutting a fodder crop with a brush cutter',
      points: [
        'Connect with geo-clustered farmers who need machinery.',
        'Track service requests and bookings in one dashboard.',
        'Share availability and pricing updates directly.',
      ],
    },
    {
      title: 'Input Shops',
      eyebrow: 'For Input Shops',
      text: 'Digitise your store — record sales, track balances, and reach more farmers.',
      alt: 'A village agri-input store with shelves of products',
      points: [
        'Record all sales digitally — no more manual registers.',
        'Monitor balances and send payment reminders easily.',
        'Connect with a wider farmer network through the platform.',
      ],
    },
  ] as Provider[],
  jobs: [
    ['Organise workers', 'Assign jobs to your crew and track completion.'],
    ['Manage bookings', 'Every labour and machinery request in one place.'],
    ['Record sales', 'Digital sales and balances instead of paper registers.'],
    ['Grow service networks', 'Reach more farmers and build a verified reputation.'],
  ],
  story: {
    aria: 'Illustration: a booking arrives on the phone, the tractor and crew leave the yard for the farm, plough the field and the payment comes in.',
    beats: [['A farmer books you', 'Requests from nearby farms land on your phone.'], ['Your crew and machines head out', 'Accept the job and the route is ready.'], ['Work done, tracked', 'Acres, hours and workers recorded as you go.'], ['Get paid, grow your name', 'Payment recorded, and a rating that brings the next booking.']],
    cards: { booking: 'New booking', job: 'Rotavator, 2 acres', place: 'Wadgaon, tomorrow 7 am', accept: 'Accept', way: 'On the way', waySub: '4 km, 12 min', work: 'Work in progress', workSub: '2 acres', paid: 'Payment received', amount: '₹2,400' },
  },
  band: {
    title: 'Bring your business onto Farmwork.',
    text: 'Join Farmwork as a labour agent, mechanisation agent or input shop, and connect with farmers near you.',
  },
};

export type ProvidersT = typeof en;

const hi: ProvidersT = {
  meta: {
    title: 'सेवा प्रदाताओं के लिए फार्मवर्क | मज़दूर एजेंट, मशीन सेवा और कृषि दुकानें',
    description: 'मज़दूर एजेंटों, मशीन सेवा एजेंटों और कृषि दुकानों के लिए: फार्मवर्क से मज़दूरों को संगठित करें, बुकिंग संभालें, बिक्री दर्ज करें और अपना सेवा नेटवर्क बढ़ाएँ।',
    keywords: ['मज़दूर एजेंट ऐप', 'खेत मज़दूर ठेकेदार', 'ट्रैक्टर मालिक बुकिंग', 'कृषि दुकान बिलिंग'],
  },
  hero: {
    eyebrow: 'सेवा प्रदाताओं के लिए फार्मवर्क',
    h1: ['अपना कृषि सेवा कारोबार चलाएँ ', 'अपने फ़ोन से।'],
    lede: 'मज़दूरों को संगठित करें, बुकिंग संभालें, बिक्री दर्ज करें और अपना सेवा नेटवर्क बढ़ाएँ।',
    jumpAria: 'सेवा प्रदाताओं के प्रकार',
  },
  providers: [
    {
      title: 'मज़दूर एजेंट',
      eyebrow: 'मज़दूर एजेंटों के लिए',
      text: 'माँग के हिसाब से आस-पास का खेती का काम पाएँ — खाली समय घटाएँ और अपना डिजिटल रिकॉर्ड बनाएँ।',
      alt: 'नई फ़सल की कतारों में निराई करती महिलाएँ और पुरुष',
      points: [
        'मज़दूरों को संभालें, काम सौंपें और काम पूरा होने पर नज़र रखें।',
        'काम और मिले भुगतान का डिजिटल रिकॉर्ड रखें।',
        'भरोसेमंद पहचान बनाएँ, ताकि लगातार काम मिलता रहे।',
      ],
    },
    {
      title: 'मशीन सेवा एजेंट',
      eyebrow: 'मशीन सेवा एजेंटों के लिए',
      text: 'अपनी मशीनें सूची में डालें, ज़्यादा किसानों तक पहुँचें और बुकिंग संभालें — सब एक ही जगह।',
      alt: 'ब्रश कटर से चारे की फ़सल काटता मज़दूर',
      points: [
        'आस-पास के उन किसानों से जुड़ें जिन्हें मशीनों की ज़रूरत है।',
        'सेवा अनुरोध और बुकिंग एक ही डैशबोर्ड पर देखें।',
        'उपलब्धता और किराये की जानकारी सीधे साझा करें।',
      ],
    },
    {
      title: 'कृषि दुकानें',
      eyebrow: 'कृषि दुकानों के लिए',
      text: 'अपनी दुकान को डिजिटल बनाएँ — बिक्री दर्ज करें, उधारी का हिसाब रखें और ज़्यादा किसानों तक पहुँचें।',
      alt: 'सामान से भरी अलमारियों वाली गाँव की कृषि दुकान',
      points: [
        'हर बिक्री डिजिटल रूप से दर्ज करें — हाथ से लिखे रजिस्टर की ज़रूरत नहीं।',
        'बकाया पर नज़र रखें और भुगतान की याद आसानी से दिलाएँ।',
        'प्लेटफ़ॉर्म के ज़रिए ज़्यादा किसानों से जुड़ें।',
      ],
    },
  ],
  jobs: [
    ['मज़दूरों को संगठित करें', 'अपनी टोली को काम सौंपें और काम पूरा होने पर नज़र रखें।'],
    ['बुकिंग संभालें', 'मज़दूरों और मशीनों का हर अनुरोध एक जगह।'],
    ['बिक्री दर्ज करें', 'काग़ज़ी रजिस्टर की जगह डिजिटल बिक्री और बकाया।'],
    ['सेवा नेटवर्क बढ़ाएँ', 'ज़्यादा किसानों तक पहुँचें और भरोसेमंद पहचान बनाएँ।'],
  ],
  story: {
    aria: 'चित्र: फ़ोन पर बुकिंग आती है, ट्रैक्टर और टोली खेत की ओर निकलते हैं, खेत जोतते हैं और भुगतान मिलता है।',
    beats: [['किसान आपको बुक करता है', 'आस-पास के खेतों से काम सीधे आपके फ़ोन पर।'], ['आपकी टोली और मशीनें रवाना', 'काम स्वीकार करें, रास्ता तैयार।'], ['काम पूरा, सब दर्ज', 'एकड़, घंटे और मज़दूर साथ-साथ दर्ज।'], ['भुगतान पाएँ, नाम बनाएँ', 'भुगतान दर्ज, और अच्छी रेटिंग से अगली बुकिंग।']],
    cards: { booking: 'नई बुकिंग', job: 'रोटावेटर, 2 एकड़', place: 'वडगाँव, कल सुबह 7 बजे', accept: 'स्वीकार करें', way: 'रास्ते में', waySub: '4 किमी, 12 मिनट', work: 'काम जारी', workSub: '2 एकड़', paid: 'भुगतान मिला', amount: '₹2,400' },
  },
  band: {
    title: 'अपना कारोबार फार्मवर्क पर लाएँ।',
    text: 'मज़दूर एजेंट, मशीन सेवा एजेंट या कृषि दुकान के रूप में फार्मवर्क से जुड़ें, और अपने आस-पास के किसानों तक पहुँचें।',
  },
};

const mr: ProvidersT = {
  meta: {
    title: 'सेवा पुरवठादारांसाठी फार्मवर्क | मजूर एजंट, यंत्र सेवा आणि कृषी सेवा केंद्रे',
    description: 'मजूर एजंट, यंत्र सेवा एजंट आणि कृषी सेवा केंद्रांसाठी: फार्मवर्कद्वारे मजुरांचे नियोजन करा, बुकिंग सांभाळा, विक्रीची नोंद ठेवा आणि तुमचे सेवा नेटवर्क वाढवा.',
    keywords: ['मजूर एजंट ॲप', 'शेतमजूर ठेकेदार', 'ट्रॅक्टर मालक बुकिंग', 'कृषी सेवा केंद्र बिलिंग'],
  },
  hero: {
    eyebrow: 'सेवा पुरवठादारांसाठी फार्मवर्क',
    h1: ['तुमचा कृषी सेवा व्यवसाय चालवा ', 'तुमच्या फोनवरून.'],
    lede: 'मजुरांचे नियोजन करा, बुकिंग सांभाळा, विक्रीची नोंद ठेवा आणि सेवा नेटवर्क वाढवा.',
    jumpAria: 'सेवा पुरवठादारांचे प्रकार',
  },
  providers: [
    {
      title: 'मजूर एजंट',
      eyebrow: 'मजूर एजंटांसाठी',
      text: 'मागणीनुसार जवळपासचे शेतीकाम मिळवा — रिकामा वेळ कमी करा आणि तुमची डिजिटल नोंद तयार करा.',
      alt: 'नव्या पिकाच्या ओळींमध्ये खुरपणी करणाऱ्या महिला आणि पुरुष',
      points: [
        'मजुरांचे व्यवस्थापन करा, कामे वाटून द्या आणि काम पूर्ण झाल्याचा मागोवा घ्या.',
        'कामांची आणि मिळालेल्या पैशांची डिजिटल नोंद ठेवा.',
        'विश्वासार्ह ओळख तयार करा, म्हणजे सातत्याने काम मिळत राहील.',
      ],
    },
    {
      title: 'यंत्र सेवा एजंट',
      eyebrow: 'यंत्र सेवा एजंटांसाठी',
      text: 'तुमची यंत्रे नोंदवा, अधिक शेतकऱ्यांपर्यंत पोहोचा आणि बुकिंग सांभाळा — सर्व एकाच ठिकाणी.',
      alt: 'ब्रश कटरने चाऱ्याचे पीक कापणारा मजूर',
      points: [
        'यंत्रांची गरज असलेल्या जवळपासच्या शेतकऱ्यांशी जोडा.',
        'सेवा विनंत्या आणि बुकिंग एकाच डॅशबोर्डवर पाहा.',
        'उपलब्धता आणि भाड्याची माहिती थेट शेअर करा.',
      ],
    },
    {
      title: 'कृषी सेवा केंद्रे',
      eyebrow: 'कृषी सेवा केंद्रांसाठी',
      text: 'तुमचे दुकान डिजिटल करा — विक्रीची नोंद ठेवा, उधारीचा हिशोब ठेवा आणि अधिक शेतकऱ्यांपर्यंत पोहोचा.',
      alt: 'मालाने भरलेल्या कपाटांचे गावातील कृषी सेवा केंद्र',
      points: [
        'प्रत्येक विक्रीची डिजिटल नोंद — हाताने लिहिलेल्या वह्यांची गरज नाही.',
        'थकबाकीवर लक्ष ठेवा आणि पैशांची आठवण सहज करून द्या.',
        'प्लॅटफॉर्मद्वारे अधिक शेतकऱ्यांशी जोडा.',
      ],
    },
  ],
  jobs: [
    ['मजुरांचे नियोजन', 'तुमच्या टोळीला कामे द्या आणि काम पूर्ण झाल्याचा मागोवा घ्या.'],
    ['बुकिंग व्यवस्थापन', 'मजूर आणि यंत्रांची प्रत्येक विनंती एकाच ठिकाणी.'],
    ['विक्रीची नोंद', 'कागदी वहीऐवजी डिजिटल विक्री आणि थकबाकी.'],
    ['सेवा नेटवर्क वाढवा', 'अधिक शेतकऱ्यांपर्यंत पोहोचा आणि विश्वासार्ह ओळख तयार करा.'],
  ],
  story: {
    aria: 'चित्र: फोनवर बुकिंग येते, ट्रॅक्टर आणि टोळी शेताकडे निघतात, शेत नांगरतात आणि पेमेंट मिळते.',
    beats: [['शेतकरी तुम्हाला बुक करतो', 'जवळच्या शेतांतून कामे थेट तुमच्या फोनवर.'], ['तुमची टोळी आणि यंत्रे निघाली', 'काम स्वीकारा, रस्ता तयार.'], ['काम पूर्ण, सगळे नोंदवलेले', 'एकर, तास आणि मजूर सोबतच नोंदवले जातात.'], ['पेमेंट मिळवा, नाव कमवा', 'पेमेंटची नोंद, आणि चांगल्या रेटिंगमुळे पुढची बुकिंग.']],
    cards: { booking: 'नवीन बुकिंग', job: 'रोटाव्हेटर, 2 एकर', place: 'वडगाव, उद्या सकाळी 7', accept: 'स्वीकारा', way: 'वाटेत', waySub: '4 किमी, 12 मिनिटे', work: 'काम सुरू', workSub: '2 एकर', paid: 'पेमेंट मिळाले', amount: '₹2,400' },
  },
  band: {
    title: 'तुमचा व्यवसाय फार्मवर्कवर आणा.',
    text: 'मजूर एजंट, यंत्र सेवा एजंट किंवा कृषी सेवा केंद्र म्हणून फार्मवर्कमध्ये सामील व्हा आणि जवळपासच्या शेतकऱ्यांशी जोडा.',
  },
};

const or: ProvidersT = {
  meta: {
    title: 'ସେବା ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କ | ଶ୍ରମିକ ଏଜେଣ୍ଟ, ଯନ୍ତ୍ର ସେବା ଓ କୃଷି ଦୋକାନ',
    description: 'ଶ୍ରମିକ ଏଜେଣ୍ଟ, ଯନ୍ତ୍ର ସେବା ଏଜେଣ୍ଟ ଓ କୃଷି ଦୋକାନ ପାଇଁ: ଫାର୍ମୱର୍କ ମାଧ୍ୟମରେ ଶ୍ରମିକଙ୍କୁ ସଂଗଠିତ କରନ୍ତୁ, ବୁକିଂ ପରିଚାଳନା କରନ୍ତୁ, ବିକ୍ରି ଲିପିବଦ୍ଧ କରନ୍ତୁ ଓ ସେବା ନେଟୱର୍କ ବଢ଼ାନ୍ତୁ।',
    keywords: ['ଶ୍ରମିକ ଏଜେଣ୍ଟ ଆପ୍', 'ଟ୍ରାକ୍ଟର ମାଲିକ ବୁକିଂ', 'କୃଷି ଦୋକାନ ହିସାବ'],
  },
  hero: {
    eyebrow: 'ସେବା ପ୍ରଦାନକାରୀଙ୍କ ପାଇଁ ଫାର୍ମୱର୍କ',
    h1: ['ଆପଣଙ୍କ କୃଷି ସେବା ବ୍ୟବସାୟ ଚଳାନ୍ତୁ ', 'ଆପଣଙ୍କ ଫୋନରୁ।'],
    lede: 'ଶ୍ରମିକଙ୍କୁ ସଂଗଠିତ କରନ୍ତୁ, ବୁକିଂ ପରିଚାଳନା କରନ୍ତୁ, ବିକ୍ରି ଲିପିବଦ୍ଧ କରନ୍ତୁ ଓ ସେବା ନେଟୱର୍କ ବଢ଼ାନ୍ତୁ।',
    jumpAria: 'ସେବା ପ୍ରଦାନକାରୀଙ୍କ ପ୍ରକାର',
  },
  providers: [
    {
      title: 'ଶ୍ରମିକ ଏଜେଣ୍ଟ',
      eyebrow: 'ଶ୍ରମିକ ଏଜେଣ୍ଟଙ୍କ ପାଇଁ',
      text: 'ଚାହିଦା ଅନୁଯାୟୀ ପାଖାପାଖି ଚାଷ କାମ ପାଆନ୍ତୁ — ବେକାର ସମୟ କମାନ୍ତୁ ଓ ଆପଣଙ୍କ ଡିଜିଟାଲ ପରିଚୟ ଗଢ଼ନ୍ତୁ।',
      alt: 'ନୂଆ ଫସଲ ଧାଡ଼ିରେ ଘାସ ବାଛୁଥିବା ମହିଳା ଓ ପୁରୁଷ',
      points: [
        'ଶ୍ରମିକଙ୍କୁ ପରିଚାଳନା କରନ୍ତୁ, କାମ ବାଣ୍ଟନ୍ତୁ ଓ କାମ ଶେଷ ହେବା ଉପରେ ନଜର ରଖନ୍ତୁ।',
        'କାମ ଓ ମିଳିଥିବା ଦେୟର ଡିଜିଟାଲ ହିସାବ ରଖନ୍ତୁ।',
        'ବିଶ୍ୱସ୍ତ ପରିଚୟ ଗଢ଼ନ୍ତୁ, ଯାହାଦ୍ୱାରା ନିୟମିତ କାମ ମିଳିବ।',
      ],
    },
    {
      title: 'ଯନ୍ତ୍ର ସେବା ଏଜେଣ୍ଟ',
      eyebrow: 'ଯନ୍ତ୍ର ସେବା ଏଜେଣ୍ଟଙ୍କ ପାଇଁ',
      text: 'ଆପଣଙ୍କ ଯନ୍ତ୍ରପାତି ତାଲିକାଭୁକ୍ତ କରନ୍ତୁ, ଅଧିକ କୃଷକଙ୍କ ପାଖେ ପହଞ୍ଚନ୍ତୁ ଓ ବୁକିଂ ପରିଚାଳନା କରନ୍ତୁ — ସବୁ ଗୋଟିଏ ସ୍ଥାନରେ।',
      alt: 'ବ୍ରଶ୍ କଟରରେ ଗୋଖାଦ୍ୟ ଫସଲ କାଟୁଥିବା ଶ୍ରମିକ',
      points: [
        'ଯନ୍ତ୍ରପାତି ଆବଶ୍ୟକ କରୁଥିବା ପାଖାପାଖି କୃଷକଙ୍କ ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ।',
        'ସେବା ଅନୁରୋଧ ଓ ବୁକିଂ ଗୋଟିଏ ଡ୍ୟାସବୋର୍ଡରେ ଦେଖନ୍ତୁ।',
        'ଉପଲବ୍ଧତା ଓ ଭଡ଼ା ସୂଚନା ସିଧାସଳଖ ଜଣାନ୍ତୁ।',
      ],
    },
    {
      title: 'କୃଷି ଦୋକାନ',
      eyebrow: 'କୃଷି ଦୋକାନ ପାଇଁ',
      text: 'ଆପଣଙ୍କ ଦୋକାନକୁ ଡିଜିଟାଲ କରନ୍ତୁ — ବିକ୍ରି ଲିପିବଦ୍ଧ କରନ୍ତୁ, ବାକି ହିସାବ ରଖନ୍ତୁ ଓ ଅଧିକ କୃଷକଙ୍କ ପାଖେ ପହଞ୍ଚନ୍ତୁ।',
      alt: 'ସାମଗ୍ରୀ ଭର୍ତ୍ତି ଥାକ ଥିବା ଗାଁର କୃଷି ଦୋକାନ',
      points: [
        'ସବୁ ବିକ୍ରି ଡିଜିଟାଲ ଭାବେ ଲିପିବଦ୍ଧ କରନ୍ତୁ — ହାତରେ ଲେଖା ଖାତାର ଆବଶ୍ୟକତା ନାହିଁ।',
        'ବାକି ଉପରେ ନଜର ରଖନ୍ତୁ ଓ ଦେୟ ପାଇଁ ସହଜରେ ମନେ ପକାନ୍ତୁ।',
        'ପ୍ଲାଟଫର୍ମ ମାଧ୍ୟମରେ ଅଧିକ କୃଷକଙ୍କ ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ।',
      ],
    },
  ],
  jobs: [
    ['ଶ୍ରମିକ ସଂଗଠନ', 'ଆପଣଙ୍କ ଦଳକୁ କାମ ଦିଅନ୍ତୁ ଓ କାମ ଶେଷ ହେବା ଉପରେ ନଜର ରଖନ୍ତୁ।'],
    ['ବୁକିଂ ପରିଚାଳନା', 'ଶ୍ରମିକ ଓ ଯନ୍ତ୍ରପାତିର ପ୍ରତ୍ୟେକ ଅନୁରୋଧ ଗୋଟିଏ ସ୍ଥାନରେ।'],
    ['ବିକ୍ରି ହିସାବ', 'କାଗଜ ଖାତା ବଦଳରେ ଡିଜିଟାଲ ବିକ୍ରି ଓ ବାକି ହିସାବ।'],
    ['ସେବା ନେଟୱର୍କ ବଢ଼ାନ୍ତୁ', 'ଅଧିକ କୃଷକଙ୍କ ପାଖେ ପହଞ୍ଚନ୍ତୁ ଓ ବିଶ୍ୱସ୍ତ ପରିଚୟ ଗଢ଼ନ୍ତୁ।'],
  ],
  story: {
    aria: 'ଚିତ୍ର: ଫୋନରେ ବୁକିଂ ଆସେ, ଟ୍ରାକ୍ଟର ଓ ଦଳ ଜମି ଆଡ଼କୁ ବାହାରନ୍ତି, ଜମି ଚାଷ କରନ୍ତି ଓ ଦେୟ ମିଳେ।',
    beats: [['କୃଷକ ଆପଣଙ୍କୁ ବୁକ୍ କରନ୍ତି', 'ପାଖ ଜମିରୁ କାମ ସିଧା ଆପଣଙ୍କ ଫୋନରେ।'], ['ଆପଣଙ୍କ ଦଳ ଓ ଯନ୍ତ୍ର ବାହାରିଲା', 'କାମ ଗ୍ରହଣ କରନ୍ତୁ, ରାସ୍ତା ପ୍ରସ୍ତୁତ।'], ['କାମ ଶେଷ, ସବୁ ଲେଖାଯାଇଛି', 'ଏକର, ଘଣ୍ଟା ଓ ଶ୍ରମିକ ସାଙ୍ଗେ ସାଙ୍ଗେ ଲେଖାଯାଏ।'], ['ଦେୟ ପାଆନ୍ତୁ, ନାମ କମାନ୍ତୁ', 'ଦେୟ ଲେଖାଯାଏ, ଆଉ ଭଲ ରେଟିଂରୁ ପରବର୍ତ୍ତୀ ବୁକିଂ।']],
    cards: { booking: 'ନୂଆ ବୁକିଂ', job: 'ରୋଟାଭେଟର, 2 ଏକର', place: 'ବଡ଼ଗାଁ, କାଲି ସକାଳ 7ଟା', accept: 'ଗ୍ରହଣ କରନ୍ତୁ', way: 'ବାଟରେ', waySub: '4 କିମି, 12 ମିନିଟ୍', work: 'କାମ ଚାଲିଛି', workSub: '2 ଏକର', paid: 'ଦେୟ ମିଳିଲା', amount: '₹2,400' },
  },
  band: {
    title: 'ଆପଣଙ୍କ ବ୍ୟବସାୟକୁ ଫାର୍ମୱର୍କକୁ ଆଣନ୍ତୁ।',
    text: 'ଶ୍ରମିକ ଏଜେଣ୍ଟ, ଯନ୍ତ୍ର ସେବା ଏଜେଣ୍ଟ କିମ୍ବା କୃଷି ଦୋକାନ ଭାବେ ଫାର୍ମୱର୍କରେ ଯୋଗ ଦିଅନ୍ତୁ ଓ ପାଖାପାଖି କୃଷକଙ୍କ ସହ ଯୋଡ଼ି ହୁଅନ୍ତୁ।',
  },
};

export const PROVIDERS: Record<Lang, ProvidersT> = { en, hi, mr, or };
