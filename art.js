/* Gambar SVG sederhana yang dipakai di seluruh game */
const STAR = 'M12 2l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 16.8 5.9 20.2l1.5-6.7L2.3 8.9l6.8-.7z';

const ART = {
  kucing: `<svg viewBox="0 0 132 120"><path d="M26 46 L22 8 L54 30 Z" fill="#FF9A6B"/><path d="M106 46 L110 8 L78 30 Z" fill="#FF9A6B"/><ellipse cx="66" cy="66" rx="50" ry="46" fill="#FFB38A"/><circle cx="48" cy="62" r="7" fill="#3A2E2A"/><circle cx="50" cy="59" r="2.4" fill="#fff"/><circle cx="84" cy="62" r="7" fill="#3A2E2A"/><circle cx="86" cy="59" r="2.4" fill="#fff"/><path d="M62 72 L70 72 L66 77 Z" fill="#D9534F"/><path d="M58 80 Q62 85 66 80 Q70 85 74 80" stroke="#3A2E2A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 72 H42 M18 82 H42 M90 72 H114 M90 82 H114" stroke="#3A2E2A" stroke-width="2" stroke-linecap="round"/></svg>`,

  sapi: `<svg viewBox="0 0 58 58"><path d="M10 18 L6 10 M48 18 L52 10" stroke="#3A2E2A" stroke-width="3" stroke-linecap="round"/><ellipse cx="29" cy="30" rx="22" ry="18" fill="#fff" stroke="#3A2E2A" stroke-width="2.5"/><circle cx="18" cy="24" r="5" fill="#3A2E2A"/><ellipse cx="38" cy="22" rx="6" ry="4" fill="#3A2E2A"/><circle cx="22" cy="28" r="2.4" fill="#3A2E2A"/><circle cx="36" cy="28" r="2.4" fill="#3A2E2A"/><ellipse cx="29" cy="40" rx="11" ry="7" fill="#FFB8C6"/><circle cx="25" cy="40" r="1.8" fill="#3A2E2A"/><circle cx="33" cy="40" r="1.8" fill="#3A2E2A"/></svg>`,

  mobil: `<svg viewBox="0 0 124 80"><path d="M10 50 V38 Q10 32 18 30 L34 28 L48 12 H84 L100 28 L112 32 Q116 34 116 40 V50 Z" fill="#E8603C"/><path d="M54 18 H70 V28 H44 Z M76 18 H82 L94 28 H76 Z" fill="#DDEFFC"/><circle cx="34" cy="54" r="12" fill="#3A2E2A"/><circle cx="34" cy="54" r="5" fill="#EFEAE4"/><circle cx="92" cy="54" r="12" fill="#3A2E2A"/><circle cx="92" cy="54" r="5" fill="#EFEAE4"/><rect x="108" y="36" width="8" height="5" rx="2" fill="#FFC93C"/></svg>`,

  bebek: `<svg viewBox="0 0 110 100"><ellipse cx="58" cy="68" rx="40" ry="24" fill="#FFC93C"/><circle cx="40" cy="36" r="22" fill="#FFC93C"/><path d="M14 36 Q4 40 14 46 L24 44 Z" fill="#FF8A3D"/><circle cx="36" cy="30" r="4" fill="#3A2E2A"/><path d="M56 64 Q72 54 84 66" stroke="#E8A800" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,

  anjing: `<svg viewBox="0 0 120 110"><ellipse cx="22" cy="50" rx="14" ry="28" fill="#8B5E3C" transform="rotate(15 22 50)"/><ellipse cx="98" cy="50" rx="14" ry="28" fill="#8B5E3C" transform="rotate(-15 98 50)"/><ellipse cx="60" cy="58" rx="40" ry="40" fill="#D9A066"/><ellipse cx="60" cy="78" rx="20" ry="15" fill="#F3D2A8"/><circle cx="45" cy="50" r="6" fill="#3A2E2A"/><circle cx="75" cy="50" r="6" fill="#3A2E2A"/><circle cx="47" cy="48" r="2" fill="#fff"/><circle cx="77" cy="48" r="2" fill="#fff"/><ellipse cx="60" cy="70" rx="8" ry="6" fill="#3A2E2A"/><path d="M52 82 Q60 88 68 82" stroke="#3A2E2A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 86 Q60 98 64 86" fill="#FF8C8C"/></svg>`,

  ayam: `<svg viewBox="0 0 110 110"><path d="M44 18 Q48 6 54 16 Q58 4 64 16 Q70 8 70 22 Z" fill="#E8463C"/><ellipse cx="58" cy="66" rx="38" ry="34" fill="#fff" stroke="#EADFD0" stroke-width="3"/><circle cx="58" cy="38" r="22" fill="#fff" stroke="#EADFD0" stroke-width="3"/><path d="M32 40 L20 45 L32 50 Z" fill="#FFB020"/><path d="M36 50 Q32 60 38 60 Q42 56 38 50 Z" fill="#E8463C"/><circle cx="48" cy="34" r="4" fill="#3A2E2A"/><path d="M70 66 Q84 58 90 72" stroke="#EADFD0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 98 V106 M66 98 V106" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></svg>`,

  balon: `<svg viewBox="0 0 58 62"><ellipse cx="29" cy="24" rx="18" ry="21" fill="#4BA3E3"/><ellipse cx="22" cy="16" rx="4" ry="7" fill="#fff" opacity=".5"/><path d="M26 45 L32 45 L29 50 Z" fill="#4BA3E3"/><path d="M29 50 Q24 55 30 60" stroke="#8A7A70" stroke-width="2" fill="none"/></svg>`,

  keluarga: `<svg viewBox="0 0 62 52"><circle cx="18" cy="16" r="9" fill="#5CC48A"/><path d="M4 48 Q18 26 32 48 Z" fill="#5CC48A"/><circle cx="44" cy="16" r="9" fill="#FF9A6B"/><path d="M30 48 Q44 26 58 48 Z" fill="#FF9A6B"/><circle cx="31" cy="30" r="6" fill="#FFC93C"/><path d="M22 50 Q31 36 40 50 Z" fill="#FFC93C"/></svg>`,

  bintang: `<svg viewBox="0 0 200 150"><path d="M100 10l8.7 18.6 20.4 2.1-15.3 13.8 4.5 20.1L100 54.4 81.7 64.6l4.5-20.1L70.9 30.7l20.4-2.1z" fill="#FFC93C"/><path d="M40 60l5.8 12.4 13.6 1.4-10.2 9.2 3 13.4L40 89.6 27.8 96.4l3-13.4-10.2-9.2 13.6-1.4z" fill="#FF9A6B"/><path d="M160 60l5.8 12.4 13.6 1.4-10.2 9.2 3 13.4L160 89.6l-12.2 6.8 3-13.4-10.2-9.2 13.6-1.4z" fill="#5CC48A"/><circle cx="70" cy="120" r="6" fill="#4BA3E3"/><circle cx="130" cy="125" r="5" fill="#E8603C"/><circle cx="100" cy="100" r="4" fill="#FF8CB4"/></svg>`,

  balloonBig(color) {
    return `<svg viewBox="0 0 190 300"><ellipse cx="95" cy="105" rx="85" ry="100" fill="${color}"/><ellipse cx="62" cy="62" rx="16" ry="30" fill="#fff" opacity=".45"/><circle cx="70" cy="100" r="8" fill="#3A2E2A"/><circle cx="120" cy="100" r="8" fill="#3A2E2A"/><ellipse class="mouth" cx="95" cy="135" rx="14" ry="16" fill="#3A2E2A"/><path d="M86 205 H104 L95 218 Z" fill="${color}"/><path d="M95 218 Q80 245 98 265 Q112 282 94 300" stroke="#6B5B52" stroke-width="3" fill="none"/></svg>`;
  },

  starIcon(on) {
    return `<svg viewBox="0 0 24 24"><path d="${STAR}" fill="${on ? '#FFC93C' : '#EADFD0'}"/></svg>`;
  }
};

/* Daftar hewan & benda: bunyi, kata, warna kartu, dan nada efek suara */
const ANIMALS = [
  { id: 'kucing', sound: 'Meong!', word: 'KUCING', bg: '#FFE1D4', color: '#E8603C', fx: 'meow' },
  { id: 'sapi',   sound: 'Mooo!',  word: 'SAPI',   bg: '#EFEAE4', color: '#6B5B52', fx: 'moo' },
  { id: 'mobil',  sound: 'Brum brum!', word: 'MOBIL', bg: '#DDEFFC', color: '#2F7FC1', fx: 'car' },
  { id: 'bebek',  sound: 'Kwek kwek!', word: 'BEBEK', bg: '#FFF0C2', color: '#B07800', fx: 'quack' },
  { id: 'anjing', sound: 'Guk guk!', word: 'ANJING', bg: '#F6E3CF', color: '#8B5E3C', fx: 'woof' },
  { id: 'ayam',   sound: 'Kukuruyuk!', word: 'AYAM', bg: '#FDE2E0', color: '#C8372D', fx: 'cluck' }
];
