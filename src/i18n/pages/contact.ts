import type { Lang } from '../index';

/** Role values are fixed (used by ?role= links); only the labels are translated. */
export const ROLES = ['fpc', 'farmer', 'provider', 'partner', 'investor', 'startup', 'ambassador', 'other'] as const;

const en = {
  meta: {
    title: 'Contact Farmwork | Partnerships, Collaboration & Inquiries',
    description: 'Get in touch with Farmwork to explore partnership opportunities, ambassador programs, investor conversations, or agritech collaboration.',
    keywords: ['contact Farmwork', 'agritech collaboration India', 'agriculture partnership inquiry', 'Farmwork partner inquiry', 'agriculture ambassador program'],
  },
  eyebrow: 'Get in touch',
  h1: ["Let's ", 'talk.'],
  lede: 'Partnership, investment, ambassador program, or just a question — we read every message.',
  general: 'General enquiries',
  partnerships: 'Partnerships',
  based: 'Based in India',
  alt: 'Bottle gourds hanging from a trellis over a field path',
  iam: 'I am a…',
  roles: ['FPC / Farmer Institution', 'Farmer', 'Service Provider', 'Partner', 'Investor', 'Startup', 'Ambassador', 'Other'],
  fields: { first: 'First Name', last: 'Last Name', email: 'Email', org: 'Organisation', message: 'Message' },
  send: 'Send Message',
};

export type ContactT = typeof en;

const hi: ContactT = {
  meta: {
    title: 'फार्मवर्क से संपर्क करें | साझेदारी, सहयोग और पूछताछ',
    description: 'साझेदारी, ग्राम दूत कार्यक्रम, निवेश या कृषि तकनीक में सहयोग के लिए फार्मवर्क से संपर्क करें।',
    keywords: ['फार्मवर्क संपर्क', 'कृषि साझेदारी', 'ग्राम दूत कार्यक्रम'],
  },
  eyebrow: 'संपर्क करें',
  h1: ['आइए, ', 'बात करें।'],
  lede: 'साझेदारी, निवेश, ग्राम दूत कार्यक्रम या बस कोई सवाल — हम हर संदेश पढ़ते हैं।',
  general: 'सामान्य पूछताछ',
  partnerships: 'साझेदारी',
  based: 'भारत में स्थित',
  alt: 'खेत के रास्ते पर मचान से लटकती लौकियाँ',
  iam: 'मैं हूँ…',
  roles: ['एफपीसी / किसान संस्था', 'किसान', 'सेवा प्रदाता', 'साझेदार', 'निवेशक', 'स्टार्टअप', 'ग्राम दूत', 'अन्य'],
  fields: { first: 'पहला नाम', last: 'उपनाम', email: 'ईमेल', org: 'संस्था', message: 'संदेश' },
  send: 'संदेश भेजें',
};

const mr: ContactT = {
  meta: {
    title: 'फार्मवर्कशी संपर्क साधा | भागीदारी, सहकार्य आणि चौकशी',
    description: 'भागीदारी, ग्रामदूत उपक्रम, गुंतवणूक किंवा कृषी तंत्रज्ञानातील सहकार्यासाठी फार्मवर्कशी संपर्क साधा.',
    keywords: ['फार्मवर्क संपर्क', 'कृषी भागीदारी', 'ग्रामदूत उपक्रम'],
  },
  eyebrow: 'संपर्क साधा',
  h1: ['चला, ', 'बोलूया.'],
  lede: 'भागीदारी, गुंतवणूक, ग्रामदूत उपक्रम किंवा फक्त एखादा प्रश्न — आम्ही प्रत्येक संदेश वाचतो.',
  general: 'सामान्य चौकशी',
  partnerships: 'भागीदारी',
  based: 'भारतात कार्यरत',
  alt: 'शेतातील वाटेवर मांडवावरून लटकणारे दुधी भोपळे',
  iam: 'मी आहे…',
  roles: ['एफपीसी / शेतकरी संस्था', 'शेतकरी', 'सेवा पुरवठादार', 'भागीदार', 'गुंतवणूकदार', 'स्टार्टअप', 'ग्रामदूत', 'इतर'],
  fields: { first: 'नाव', last: 'आडनाव', email: 'ईमेल', org: 'संस्था', message: 'संदेश' },
  send: 'संदेश पाठवा',
};

const or: ContactT = {
  meta: {
    title: 'ଫାର୍ମୱର୍କ ସହ ଯୋଗାଯୋଗ | ସହଭାଗିତା, ସହଯୋଗ ଓ ପଚାରିବା',
    description: 'ସହଭାଗିତା, ଗ୍ରାମ ଦୂତ କାର୍ଯ୍ୟକ୍ରମ, ନିବେଶ କିମ୍ବା କୃଷି ପ୍ରଯୁକ୍ତିରେ ସହଯୋଗ ପାଇଁ ଫାର୍ମୱର୍କ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
    keywords: ['ଫାର୍ମୱର୍କ ଯୋଗାଯୋଗ', 'କୃଷି ସହଭାଗିତା', 'ଗ୍ରାମ ଦୂତ'],
  },
  eyebrow: 'ଯୋଗାଯୋଗ କରନ୍ତୁ',
  h1: ['ଆସନ୍ତୁ, ', 'କଥା ହେବା।'],
  lede: 'ସହଭାଗିତା, ନିବେଶ, ଗ୍ରାମ ଦୂତ କାର୍ଯ୍ୟକ୍ରମ କିମ୍ବା କେବଳ ଗୋଟିଏ ପ୍ରଶ୍ନ — ଆମେ ପ୍ରତ୍ୟେକ ବାର୍ତ୍ତା ପଢ଼ୁ।',
  general: 'ସାଧାରଣ ପଚାରିବା',
  partnerships: 'ସହଭାଗିତା',
  based: 'ଭାରତରେ ଅବସ୍ଥିତ',
  alt: 'କ୍ଷେତ ରାସ୍ତା ଉପରେ ମଞ୍ଚାରୁ ଝୁଲୁଥିବା ଲାଉ',
  iam: 'ମୁଁ ଜଣେ…',
  roles: ['ଏଫପିସି / କୃଷକ ସଂସ୍ଥା', 'କୃଷକ', 'ସେବା ପ୍ରଦାନକାରୀ', 'ସହଭାଗୀ', 'ନିବେଶକ', 'ଷ୍ଟାର୍ଟଅପ୍', 'ଗ୍ରାମ ଦୂତ', 'ଅନ୍ୟ'],
  fields: { first: 'ନାମ', last: 'ସାଙ୍ଗିଆ', email: 'ଇମେଲ୍', org: 'ସଂସ୍ଥା', message: 'ବାର୍ତ୍ତା' },
  send: 'ବାର୍ତ୍ତା ପଠାନ୍ତୁ',
};

export const CONTACT: Record<Lang, ContactT> = { en, hi, mr, or };
