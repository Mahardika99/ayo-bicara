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

  kambing: `<svg viewBox="0 0 120 110"><path d="M38 30 Q26 8 14 20 Q26 18 32 36 Z M82 30 Q94 8 106 20 Q94 18 88 36 Z" fill="#B8A48C"/><ellipse cx="26" cy="46" rx="16" ry="7" fill="#EFE7DC" transform="rotate(20 26 46)"/><ellipse cx="94" cy="46" rx="16" ry="7" fill="#EFE7DC" transform="rotate(-20 94 46)"/><ellipse cx="60" cy="56" rx="30" ry="36" fill="#F7F2EA" stroke="#D8CBB8" stroke-width="3"/><circle cx="48" cy="50" r="5" fill="#3A2E2A"/><circle cx="72" cy="50" r="5" fill="#3A2E2A"/><ellipse cx="60" cy="74" rx="13" ry="9" fill="#F3C9C9"/><circle cx="55" cy="73" r="2" fill="#3A2E2A"/><circle cx="65" cy="73" r="2" fill="#3A2E2A"/><path d="M52 90 Q60 108 68 90 Z" fill="#D8CBB8"/></svg>`,

  burung: `<svg viewBox="0 0 120 110"><ellipse cx="58" cy="62" rx="38" ry="32" fill="#4BA3E3"/><path d="M40 60 Q58 88 82 66 Q66 70 40 60 Z" fill="#2F7FC1"/><ellipse cx="62" cy="72" rx="20" ry="14" fill="#DDEFFC"/><path d="M92 54 L112 60 L92 66 Z" fill="#FFB020"/><circle cx="80" cy="48" r="6" fill="#3A2E2A"/><circle cx="82" cy="46" r="2" fill="#fff"/><path d="M22 56 L6 48 L10 66 Z" fill="#2F7FC1"/><path d="M50 94 V104 M66 94 V104" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/></svg>`,

  kereta: `<svg viewBox="0 0 130 90"><rect x="10" y="30" width="72" height="38" rx="8" fill="#5CC48A"/><rect x="70" y="14" width="40" height="54" rx="8" fill="#2E8A57"/><rect x="78" y="22" width="24" height="18" rx="4" fill="#DDEFFC"/><rect x="20" y="38" width="20" height="14" rx="3" fill="#DDEFFC"/><rect x="46" y="38" width="20" height="14" rx="3" fill="#DDEFFC"/><rect x="24" y="8" width="14" height="24" rx="3" fill="#3A2E2A"/><circle cx="30" cy="4" r="6" fill="#D8D8D8"/><circle cx="28" cy="74" r="10" fill="#3A2E2A"/><circle cx="62" cy="74" r="10" fill="#3A2E2A"/><circle cx="96" cy="74" r="10" fill="#3A2E2A"/><rect x="112" y="56" width="10" height="10" rx="2" fill="#FFC93C"/></svg>`,

  pesawat: `<svg viewBox="0 0 130 90"><path d="M8 50 Q8 38 24 38 H104 Q124 38 124 48 Q124 58 104 58 H24 Q8 58 8 50 Z" fill="#fff" stroke="#BCDDF5" stroke-width="3"/><path d="M52 40 L76 6 H88 L76 40 Z" fill="#E8603C"/><path d="M52 56 L76 86 H88 L76 56 Z" fill="#E8603C"/><path d="M10 46 L4 22 H14 L28 40 Z" fill="#E8603C"/><circle cx="96" cy="46" r="4" fill="#4BA3E3"/><circle cx="84" cy="46" r="4" fill="#4BA3E3"/><circle cx="72" cy="46" r="4" fill="#4BA3E3"/><circle cx="60" cy="46" r="4" fill="#4BA3E3"/><path d="M112 42 Q120 44 120 50 H110 Z" fill="#4BA3E3"/></svg>`,

  apel: `<svg viewBox="0 0 100 100"><path d="M50 30 Q52 14 62 8" stroke="#6B4A2E" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 22 Q70 10 80 22 Q66 30 54 22 Z" fill="#5CC48A"/><path d="M50 32 Q30 20 18 40 Q8 62 26 84 Q38 96 50 88 Q62 96 74 84 Q92 62 82 40 Q70 20 50 32 Z" fill="#E8463C"/><ellipse cx="32" cy="48" rx="6" ry="12" fill="#fff" opacity=".4"/></svg>`,

  pisang: `<svg viewBox="0 0 110 100"><path d="M14 30 Q20 86 86 80 Q96 78 92 70 Q40 72 28 26 Z" fill="#FFC93C"/><path d="M28 26 Q40 72 92 70" stroke="#E8A800" stroke-width="3" fill="none"/><path d="M12 22 L20 20 L28 26 L16 32 Z" fill="#6B4A2E"/><path d="M90 70 L98 74 L94 80 Z" fill="#6B4A2E"/></svg>`,

  susu: `<svg viewBox="0 0 90 110"><path d="M26 30 H64 L72 46 V100 Q72 106 66 106 H24 Q18 106 18 100 V46 Z" fill="#fff" stroke="#BCDDF5" stroke-width="4"/><path d="M26 30 L34 10 H56 L64 30 Z" fill="#4BA3E3"/><rect x="18" y="56" width="54" height="30" fill="#DDEFFC"/><circle cx="36" cy="70" r="6" fill="#3A2E2A"/><circle cx="54" cy="70" r="6" fill="#3A2E2A"/><ellipse cx="45" cy="80" rx="6" ry="3" fill="#FFB8C6"/></svg>`,

  roti: `<svg viewBox="0 0 110 100"><path d="M14 46 Q14 16 55 16 Q96 16 96 46 Q96 56 86 58 V86 Q86 92 80 92 H30 Q24 92 24 86 V58 Q14 56 14 46 Z" fill="#E0A85E"/><path d="M28 48 Q26 30 55 28 Q84 30 82 48 V82 H28 Z" fill="#FBE3BC"/><circle cx="44" cy="54" r="4" fill="#3A2E2A"/><circle cx="66" cy="54" r="4" fill="#3A2E2A"/><path d="M46 66 Q55 74 64 66" stroke="#3A2E2A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,

  bola: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#fff" stroke="#3A2E2A" stroke-width="3"/><path d="M50 8 A42 42 0 0 1 92 50 H50 Z" fill="#E8603C"/><path d="M50 92 A42 42 0 0 1 8 50 H50 Z" fill="#4BA3E3"/><circle cx="50" cy="50" r="12" fill="#FFC93C" stroke="#3A2E2A" stroke-width="3"/></svg>`,

  boneka: `<svg viewBox="0 0 110 110"><circle cx="28" cy="26" r="14" fill="#B07A4C"/><circle cx="82" cy="26" r="14" fill="#B07A4C"/><circle cx="28" cy="26" r="7" fill="#E8C29A"/><circle cx="82" cy="26" r="7" fill="#E8C29A"/><circle cx="55" cy="50" r="34" fill="#C88B5A"/><ellipse cx="55" cy="64" rx="16" ry="12" fill="#E8C29A"/><circle cx="43" cy="44" r="5" fill="#3A2E2A"/><circle cx="67" cy="44" r="5" fill="#3A2E2A"/><ellipse cx="55" cy="58" rx="6" ry="4" fill="#3A2E2A"/><path d="M49 68 Q55 73 61 68" stroke="#3A2E2A" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="55" cy="100" rx="26" ry="14" fill="#C88B5A"/><path d="M44 90 L55 96 L66 90 L66 102 L55 96 L44 102 Z" fill="#E8463C"/></svg>`,

  pilih: `<svg viewBox="0 0 64 52"><circle cx="18" cy="24" r="15" fill="#E8463C"/><path d="M18 10 Q20 4 24 2" stroke="#6B4A2E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 14 Q40 46 60 42 Q62 40 60 38 Q46 38 42 12 Z" fill="#FFC93C"/></svg>`,

  tirai: `<svg viewBox="0 0 64 56"><rect x="4" y="4" width="56" height="48" rx="8" fill="#FFD98A"/><circle cx="32" cy="30" r="10" fill="#FFB38A"/><circle cx="28" cy="28" r="2" fill="#3A2E2A"/><circle cx="36" cy="28" r="2" fill="#3A2E2A"/><path d="M4 8 Q4 4 8 4 H24 Q22 30 26 52 H8 Q4 52 4 48 Z" fill="#D64545"/><path d="M60 8 Q60 4 56 4 H40 Q42 30 38 52 H56 Q60 52 60 48 Z" fill="#D64545"/><rect x="4" y="4" width="56" height="7" rx="3" fill="#8E2323"/></svg>`,

  gelembung: `<svg viewBox="0 0 64 56"><circle cx="22" cy="32" r="16" fill="#FF6F61"/><circle cx="44" cy="20" r="12" fill="#4BA3E3"/><circle cx="46" cy="44" r="9" fill="#FFC93C"/><circle cx="17" cy="27" r="4" fill="#fff" opacity=".8"/><circle cx="40" cy="16" r="3" fill="#fff" opacity=".8"/><circle cx="43" cy="41" r="2.4" fill="#fff" opacity=".8"/></svg>`,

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
  { id: 'ayam',   sound: 'Kukuruyuk!', word: 'AYAM', bg: '#FDE2E0', color: '#C8372D', fx: 'cluck' },
  { id: 'kambing', sound: 'Embeek!', word: 'KAMBING', bg: '#F3EEE6', color: '#8A6F4E', fx: 'baa' },
  { id: 'burung', sound: 'Cuit cuit!', word: 'BURUNG', bg: '#DDEFFC', color: '#2F7FC1', fx: 'tweet' },
  { id: 'kereta', sound: 'Tut tut!', word: 'KERETA', bg: '#DDF4E6', color: '#2E8A57', fx: 'train' },
  { id: 'pesawat', sound: 'Ngiiing!', word: 'PESAWAT', bg: '#E6F3FC', color: '#C84A2C', fx: 'plane' }
];

/* Warna untuk game "Gelembung Warna" */
const COLORS_ID = [
  { id: 'merah',  word: 'Merah',  c: '#F0483E' },
  { id: 'biru',   word: 'Biru',   c: '#3B8FE0' },
  { id: 'kuning', word: 'Kuning', c: '#FFC93C' },
  { id: 'hijau',  word: 'Hijau',  c: '#3DBA6F' },
  { id: 'ungu',   word: 'Ungu',   c: '#9B6BE0' },
  { id: 'oranye', word: 'Oranye', c: '#FF8A3D' },
  { id: 'pink',   word: 'Merah muda', c: '#FF8CB4' }
];

/* Benda untuk game "Mau Yang Mana?" */
const CHOICES = [
  { id: 'apel',   word: 'APEL',   bg: '#FDE2E0' },
  { id: 'pisang', word: 'PISANG', bg: '#FFF0C2' },
  { id: 'susu',   word: 'SUSU',   bg: '#DDEFFC' },
  { id: 'roti',   word: 'ROTI',   bg: '#F6E3CF' },
  { id: 'bola',   word: 'BOLA',   bg: '#E6F3FC' },
  { id: 'boneka', word: 'BONEKA', bg: '#F1E4FB' }
];
