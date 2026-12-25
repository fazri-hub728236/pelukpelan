// Every link of the site lives here. index.html gets them at build time through %TOKENS%.
const YOUTUBE = 'https://www.youtube.com/@pelukpelan';

export const LINKS = {
  YOUTUBE,
  // the YouTube button of the four channel links asks for a subscription right away
  YOUTUBE_IKUT: `${YOUTUBE}?sub_confirmation=1`,
  TIKTOK: 'https://www.tiktok.com/@pelukpelan',
  INSTAGRAM: 'https://www.instagram.com/pelukpelan_',
  SAWERIA: 'https://saweria.co/pelukpelan',
  // Real video pages, checked on the channel page.
  VIDEO_RUMAH: 'https://www.youtube.com/watch?v=vKvvd-20xbw',
  VIDEO_SEMUANYA: 'https://www.youtube.com/watch?v=h7FoW8gqoQg',
  VIDEO_UTAMA: 'https://www.youtube.com/watch?v=h7FoW8gqoQg', // the button "Tonton videonya": Cuma Kamu yang Membaca Semuanya
};

// Only used for the absolute address of the preview image, which chat apps need.
export const ALAMAT = 'https://fazri-hub728236.github.io/pelukpelan/';
