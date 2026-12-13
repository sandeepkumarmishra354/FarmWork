/**
 * Farmwork mobile app — single place to update launch details.
 *
 * - PLAY_STORE_URL: paste the Google Play listing URL. The download button and
 *   QR code appear automatically once it is set.
 * - SCREENSHOTS: put image files in public/media/app/ and list them here
 *   (portrait phone screenshots, ideally 1080x1920 or similar).
 * - DEMO_VIDEO: an .mp4 in public/media/app/ (e.g. '/media/app/demo.mp4'),
 *   or a YouTube embed URL (https://www.youtube.com/embed/<id>).
 */

export const APP_STATUS = {
  /** Short badge text shown on the product page and home page. */
  label: 'Now on Google Play',
  /** true once the Android app is publicly downloadable. */
  androidLive: true,
  /** iOS availability note, or '' to hide. */
  iosNote: '',
};

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.app.farmwork';

export const SCREENSHOTS: { src: string; caption: string }[] = [
  { src: '/media/app/welcome.jpg', caption: 'Choose your language and sign in' },
  { src: '/media/app/join.jpg', caption: 'Your professional partner' },
  { src: '/media/app/book-services.jpg', caption: 'Weather, plots, expenses and bookings on one home screen' },
  { src: '/media/app/expenses.jpg', caption: 'Track expenses by service' },
  { src: '/media/app/community.jpg', caption: 'Community and organisation feed' },
];

export const DEMO_VIDEO = '';
/** Optional poster image for the demo video. */
export const DEMO_POSTER = '/media/img-4.jpeg';
