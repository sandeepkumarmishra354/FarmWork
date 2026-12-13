import type { Lang } from '..';

const en = {
  title: 'Page not found',
  description: 'This page does not exist on Farmwork.',
  eyebrow: 'Error 404',
  h1: ['This field is ', 'empty.'],
  text: 'The page you were looking for has moved or never existed. Head back home, or pick where you want to go.',
  home: 'Back to home',
};

export const NOT_FOUND: Record<Lang, typeof en> = {
  en,
  hi: {
    title: 'पेज नहीं मिला',
    description: 'यह पेज फार्मवर्क पर मौजूद नहीं है।',
    eyebrow: '404',
    h1: ['यह खेत ', 'खाली है।'],
    text: 'आप जो पेज ढूँढ रहे थे, वह हटा दिया गया है या कभी था ही नहीं। होम पेज पर लौटें या नीचे से चुनें कि कहाँ जाना है।',
    home: 'होम पेज पर लौटें',
  },
  mr: {
    title: 'पान सापडले नाही',
    description: 'हे पान फार्मवर्कवर अस्तित्वात नाही.',
    eyebrow: '404',
    h1: ['हे शेत ', 'रिकामे आहे.'],
    text: 'तुम्ही शोधत असलेले पान हलवले गेले आहे किंवा अस्तित्वातच नव्हते. मुख्य पानावर परत जा किंवा खालीलपैकी कुठे जायचे ते निवडा.',
    home: 'मुख्य पानावर परत जा',
  },
  or: {
    title: 'ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ',
    description: 'ଏହି ପୃଷ୍ଠା ଫାର୍ମୱର୍କରେ ନାହିଁ।',
    eyebrow: '404',
    h1: ['ଏହି ଜମି ', 'ଖାଲି ଅଛି।'],
    text: 'ଆପଣ ଖୋଜୁଥିବା ପୃଷ୍ଠାଟି ହଟାଯାଇଛି କିମ୍ବା କେବେ ନଥିଲା। ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ କିମ୍ବା ତଳୁ ବାଛନ୍ତୁ କେଉଁଠିକୁ ଯିବେ।',
    home: 'ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ',
  },
};
