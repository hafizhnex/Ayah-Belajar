import { EbookSeries, BonusItem, TestimonialItem, PricingPlan } from '../types';

export const EBOOK_META = {
  title: '33+ Obrolan Ayah dan Anak',
  tagline: 'Suatu Hari Nanti, Anak Akan Berhenti Bercerita...',
  subtitle: '33+ pertanyaan sederhana untuk membangun kedekatan hati, menumbuhkan iman, cinta Rasul, adab harian, dan empati bersama anak.',
  closingQuote: 'Kedekatan tidak dibangun dalam satu momen besar, tetapi dalam obrolan-obrolan kecil yang dilakukan berulang kali.',
  author: 'Elhafizh Rahmadhan Nasution',
  authorRole: 'Seorang Ayah yang Sedang Belajar',
  coverImageUrl: 'https://www.image2url.com/r2/default/images/1786979757087-23aa2817-bf7e-4ffc-af7a-d25015808655.png',
  isbn: '978-623-1234-56-7',
  totalPages: '33+ Obrolan Lengkap Full Color',
  format: 'E-Book Digital & E-PDF Siap Cetak',
  socialMedia: {
    instagram: '@elhafizhnasution',
    tiktok: '@elhafizhnasution',
    facebook: 'Elhafizh Nasution',
    instagramUrl: 'https://instagram.com/elhafizhnasution',
    tiktokUrl: 'https://tiktok.com/@elhafizhnasution',
    facebookUrl: 'https://facebook.com/elhafizh.nasution',
  },
  whatsappAdmin: '6282174530840', // Formats direct chat
  whatsappUrl: 'https://wa.me/6282174530840',
  checkoutUrl: 'http://lynk.id/banghafiz/7ez38zgpnpmm/checkout',
};

export const EBOOK_SERIES_DATA: EbookSeries[] = [
  {
    id: 'mengenal-allah',
    title: 'Seri 1: Mengenal Allah & Ciptaan-Nya',
    subtitle: 'Tafakkur Alam & Membangun Tauhid Sejak Dini',
    iconName: 'Moon',
    color: '#264634',
    description: 'Mengajak anak melihat dunia dengan rasa kagum, rasa ingin tahu yang sehat, dan kebiasaan berpikir tentang kebesaran Allah dari hal-hal di sekeliling mereka.',
    questionsCount: 10,
    items: [
      {
        id: 1,
        question: 'Nak, coba lihat awan di atas, menurutmu bagaimana cara Allah menahan awan itu biar nggak jatuh?',
        page: 1,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Cocok ditanyakan saat jalan sore atau melihat langit bersama anak.',
        parentTips: 'Dengarkan imajinasi anak terlebih dahulu. Setelah itu, jelaskan dengan lembut bahwa Allah mengatur gravitasi dan angin yang membuat awan melayang begitu indah.',
        idealMoment: 'Sore hari di teras / saat berjalan kaki di taman'
      },
      {
        id: 2,
        question: 'Buah mangga ini manis banget ya. Kira-kira siapa yang menaruh rasa manis di dalam buah ini?',
        page: 3,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Saat menikmati camilan buah atau makan bersama.',
        parentTips: 'Ajak anak menyadari bahwa rasa nikmat pada makanan adalah rezeki dan kasih sayang Allah (Ar-Rahman) yang disiapkan untuk kita.',
        idealMoment: 'Waktu makan buah / makan bersama keluarga'
      },
      {
        id: 3,
        question: 'Waktu adek tidur pulas semalaman, menurut adek siapa yang menjaga nafas adek tetap berjalan?',
        page: 5,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Momen hening sebelum tidur atau saat baru bangun pagi.',
        parentTips: 'Tanamkan rasa aman dalam hati anak bahwa Allah Al-Hafizh (Maha Menjaga) selalu mengawasi dan menjaganya kapan pun bahkan saat ia terlelap.',
        idealMoment: 'Bedtime talk / percakapan sebelum tidur'
      },
      {
        id: 4,
        question: 'Binatang apa yang paling adek suka? Tahu nggak kalau Allah yang mengajari mereka cari makan?',
        page: 7,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Saat melihat semut, burung terbang, atau kucing peliharaan.',
        parentTips: 'Jelaskan konsep Ar-Razzaq (Maha Pemberi Rezeki). Burung keluar pagi lapar dan pulang kenyang karena dituntun Allah.',
        idealMoment: 'Saat melihat hewan di sekitar rumah'
      },
      {
        id: 5,
        question: 'Kalau hujan turun, bumi jadi segar lagi ya. Ayah bersyukur banget, kalau adek gimana?',
        page: 9,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Saat gemericik hujan turun di jendela rumah.',
        parentTips: 'Bimbing anak membaca doa hujan dan melihat air hujan sebagai rahmat pembawa kesuburan, bukan penghalang bermain.',
        idealMoment: 'Saat hujan turun deras atau rintik-rintik'
      },
      {
        id: 6,
        question: 'Kenapa ya Allah ciptakan malam gelap dan siang terang? Ayah rasa biar kita bisa istirahat, setuju nggak?',
        page: 11,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Saat matahari mulai terbenam dan lampu mulai dinyalakan.',
        parentTips: 'Kenalkan ritme kehidupan yang seimbang dalam Islam: siang untuk berikhtiar dan malam untuk istirahat serta bermunajat.',
        idealMoment: 'Menjelang waktu Maghrib / malam hari'
      },
      {
        id: 7,
        question: 'Kalau kita minta sesuatu, mintanya ke siapa dulu ya sebelum ke Ayah atau Ibu?',
        page: 13,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Ketika anak menginginkan mainan baru atau impian tertentu.',
        parentTips: 'Ajarkan anak menengadahkan tangan berdoa kepada Allah terlebih dahulu, agar hatinya selalu bergantung pada Sang Pencipta.',
        idealMoment: 'Ketika anak menyampaikan suatu keinginan'
      },
      {
        id: 8,
        question: 'Adek tahu nggak, Allah itu Maha Melihat lho. Kira-kira Allah lihat nggak ya kalau kita lagi sembunyi di bawah selimut?',
        page: 15,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Momen bermain cilukba atau bercanda di tempat tidur.',
        parentTips: 'Bangun konsep muroqobah (merasa selalu diawasi Allah) dengan cara yang menenangkan hati, bukan menakut-nakuti.',
        idealMoment: 'Saat bermain santai di kamar'
      },
      {
        id: 9,
        question: 'Apa ciptaan Allah yang paling bikin adek kagum hari ini?',
        page: 17,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Refleksi sore hari setelah beraktivitas seharian.',
        parentTips: 'Berikan contoh ciptaan seperti pelangi, mata yang bisa berkedip, atau warna-warni bunga untuk memantik rasa syukur.',
        idealMoment: 'Saat santai sore di ruang keluarga'
      },
      {
        id: 10,
        question: 'Tadi pagi kita bangun tidur baca doa. Kenapa ya kita harus berterima kasih sama Allah setiap bangun?',
        page: 19,
        category: 'mengenal-allah',
        categoryTitle: 'Mengenal Allah dan Ciptaan-Nya',
        contextHint: 'Saat sarapan pagi atau mengawali hari.',
        parentTips: 'Ingatkan makna doa bangun tidur: Allah menghidupkan kita kembali setelah mati sesaat agar bisa beramal baik hari ini.',
        idealMoment: 'Pagi hari sebelum memulai hari'
      }
    ]
  },
  {
    id: 'cinta-rasulullah',
    title: 'Seri 2: Cinta Rasulullah & Keluarga',
    subtitle: 'Mahabbah Nabi & Menguatkan Ikatan Batin Rumah Tangga',
    iconName: 'HeartHandshake',
    color: '#8A5D3B',
    description: 'Menanamkan rasa cinta yang mendalam kepada baginda Nabi Muhammad ﷺ serta merekatkan kehangatan, empati, dan saling menghargai di antara anggota keluarga.',
    questionsCount: 10,
    items: [
      {
        id: 11,
        question: 'Nabi Muhammad ﷺ itu sayang banget lho sama anak kecil. Adek pengen nggak ketemu beliau di surga nanti?',
        page: 24,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Mendongeng sirah nabawiyah di waktu malam.',
        parentTips: 'Ceritakan kisah Rasulullah yang memangku cucunya Hasan dan Husain dengan penuh kasih sayang dan kelembutan.',
        idealMoment: 'Sebelum tidur malam'
      },
      {
        id: 12,
        question: 'Kalau kita pengen ketemu Rasulullah, kita harus rajin ngapain ya? Ayah sih lagi belajar rajin shalat, adek mau temenin?',
        page: 26,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Menjelang waktu shalat berjamaah di rumah atau masjid.',
        parentTips: 'Posisi ayah bukan memerintah, tetapi mengajak sebagai teman seperjalanan yang sama-sama ingin belajar taat.',
        idealMoment: 'Waktu persiapan shalat berjamaah'
      },
      {
        id: 13,
        question: 'Kenapa ya Allah suruh kita sayang banget sama Ibu?',
        page: 29,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Saat melihat Ibu sedang memasak atau beristirahat.',
        parentTips: 'Ingatkan pengorbanan Ibu saat mengandung, melahirkan, dan menyusui dengan penuh cinta tanpa pamrih.',
        idealMoment: 'Saat santai berdua dengan Ayah'
      },
      {
        id: 14,
        question: 'Kalau Ayah atau Ibu lagi capek, hal apa yang bisa adek lakuin biar capeknya hilang?',
        page: 32,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Saat Ayah baru pulang bekerja di petang hari.',
        parentTips: 'Sambut pelukan anak atau segelas air putih darinya dengan senyum hangat sebagai bentuk apresiasi terbesar.',
        idealMoment: 'Saat Ayah pulang ke rumah'
      },
      {
        id: 15,
        question: 'Ayah senang banget lho punya anak seperti adek. Adek senang nggak jadi bagian dari keluarga kita?',
        page: 35,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Momen intim berdua saat anak sedang merasa cemas atau butuh validasi.',
        parentTips: 'Katakan kalimat cinta ini sambil menatap matanya dan memeluknya erat. Anak butuh mendengar bahwa kehadirannya sangat berharga.',
        idealMoment: 'Momen dekap hangat / cuddle time'
      },
      {
        id: 16,
        question: 'Kalau kita lagi marah sama kakak/adik, Nabi Muhammad ajarin kita buat apa ya biar marahnya reda?',
        page: 38,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Setelah anak tenang dari pertengkaran kecil dengan saudaranya.',
        parentTips: 'Ajarkan sunnah saat marah: membaca ta’awwudz, diam, duduk jika berdiri, berbaring jika duduk, dan mengambil wudhu.',
        idealMoment: 'Setelah emosi anak mulai mereda'
      },
      {
        id: 17,
        question: 'Hal apa dari keluarga kita yang paling bikin adek merasa disayang?',
        page: 40,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Saat liburan akhir pekan atau makan malam santai.',
        parentTips: 'Dengarkan baik-baik bahasa kasih anak (apakah pelukan, waktu bersama, kata-kata pujian, atau bantuan kecil).',
        idealMoment: 'Waktu kumpul keluarga di akhir pekan'
      },
      {
        id: 18,
        question: 'Ayah suka lupa naruh barang. Boleh nggak adek ingetin Ayah kalau Ayah lupa, tapi dengan cara yang lembut?',
        page: 42,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Ketika Ayah mencari kunci atau kacamata.',
        parentTips: 'Tunjukkan kerendahan hati bahwa Ayah juga manusia yang punya kekurangan, sehingga melatih adab anak mengingatkan orang tua.',
        idealMoment: 'Aktivitas sehari-hari di rumah'
      },
      {
        id: 19,
        question: 'Apa doa yang paling sering adek ucapin buat Ayah dan Ibu?',
        page: 44,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Setelah selesai berdoa bersama.',
        parentTips: 'Bimbing kembali doa "Rabbighfirli waliwalidayya warhamhuma kama rabbayani shaghira" dan jelaskan artinya dengan menyentuh.',
        idealMoment: 'Ba’da shalat berjamaah'
      },
      {
        id: 20,
        question: 'Kalau di surga nanti kita bisa kumpul lagi sekeluarga, adek mau kita ngapain aja di sana?',
        page: 46,
        category: 'cinta-rasulullah',
        categoryTitle: 'Cinta Rasulullah dan Keluarga',
        contextHint: 'Momen berbaring bersama sebelum tidur.',
        parentTips: 'Bakar kerinduan akan jannah Allah di mana tidak ada rasa lelah, kesedihan, ataupun perpisahan sekeluarga selamanya.',
        idealMoment: 'Sebelum tidur malam'
      }
    ]
  },
  {
    id: 'adab-perasaan',
    title: 'Seri 3: Adab Harian & Perasaan',
    subtitle: 'Karakter Mulia, Regulasi Emosi & Kejujuran Hati',
    iconName: 'Sparkles',
    color: '#345A45',
    description: 'Membantu anak memahami kebiasaan-kebiasaan baik sunnah harian, mengenali ragam emosi, berani berkata jujur, dan berempati pada sesama.',
    questionsCount: 13,
    items: [
      {
        id: 21,
        question: 'Tadi waktu main ada yang bikin adek sedih nggak? Cerita dong sama Ayah.',
        page: 50,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Saat anak tampak murung sepulang sekolah atau bermain.',
        parentTips: 'Validasi perasaannya dulu tanpa langsung menghakimi atau memberi solusi kilat. Biarkan ia merasa aman bercerita.',
        idealMoment: 'Saat anak pulang ke rumah / sore hari'
      },
      {
        id: 22,
        question: 'Kalau teman adek nangis, apa yang biasa adek lakukan?',
        page: 53,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Diskusi tentang pertemanan di sekolah atau lingkungan rumah.',
        parentTips: 'Tumbuhkan jiwa penolong dan empati agar anak menjadi pribadi yang peduli dan penyejuk bagi sekitarnya.',
        idealMoment: 'Saat ngobrol santai di mobil / perjalanan'
      },
      {
        id: 23,
        question: 'Kenapa ya kita disunnahkan makan pakai tangan kanan dan duduk? Ayah perhatikan adek udah mulai pintar nih.',
        page: 56,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Di meja makan saat sarapan atau makan malam.',
        parentTips: 'Puji proses belajarnya dan jelaskan bahwa setan makan dengan tangan kiri, sedangkan umat Nabi makan dengan adab terbaik.',
        idealMoment: 'Waktu makan bersama di meja makan'
      },
      {
        id: 24,
        question: 'Waktu dengar azan, rasanya hati tenang ya. Adek ngerasa gitu juga nggak?',
        page: 58,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Saat kumandang adzan terdengar dari masjid dekat rumah.',
        parentTips: 'Ajak anak menghentikan sejenak aktivitas dan menyimak panggilan Allah dengan penuh penghayatan.',
        idealMoment: 'Saat adzan berkumandang'
      },
      {
        id: 25,
        question: 'Kalau kita punya makanan satu tapi temen kita minta, baiknya gimana ya menurut adek?',
        page: 60,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Saat anak memegang camilan favoritnya.',
        parentTips: 'Tanamkan nilai kedermawanan dan itsar (mendahulukan orang lain) yang merupakan ciri mulia para sahabat nabi.',
        idealMoment: 'Waktu santai ngemil bersama'
      },
      {
        id: 26,
        question: 'Hari ini ada hal yang bikin adek ketawa bahagia banget nggak?',
        page: 62,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Obrolan meja makan malam atau sebelum tidur.',
        parentTips: 'Ikut tertawa bersama anak dan syukuri setiap tawa ceria yang Allah berikan hari ini di rumah kita.',
        idealMoment: 'Makan malam / sesi santai keluarga'
      },
      {
        id: 27,
        question: 'Kalau adek berbuat salah, rasanya takut dimarahin nggak? Ayah juga suka salah kok, yang penting kita minta ampun sama Allah ya.',
        page: 64,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Ketika ada kejadian memecahkan gelas atau keliru melakukan sesuatu.',
        parentTips: 'Buka ruang pengampunan dan ajarkan istighfar, agar anak tidak tumbuh menjadi pembohong karena takut dimarahi.',
        idealMoment: 'Saat anak melakukan kekeliruan kecil'
      },
      {
        id: 28,
        question: 'Adek pernah ngerasa takut nggak kalau pas gelap? Kalau takut, kita baca apa ya biar Allah jaga?',
        page: 68,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Saat mematikan lampu kamar menjelang tidur.',
        parentTips: 'Ajarkan membaca Ayat Kursi dan 3 Qul (Al-Ikhlas, Al-Falaq, An-Nas) serta meniupkannya ke telapak tangan.',
        idealMoment: 'Menjelang lampu kamar dimatikan'
      },
      {
        id: 29,
        question: 'Waktu bantu Ibu tadi, adek ngerasa capek atau senang?',
        page: 71,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Setelah anak membantu merapikan piring atau menyapu lantai.',
        parentTips: 'Apresiasi bantuannya dan sampaikan bahwa membantu orang tua adalah salah satu pintu surga paling agung (birrul walidain).',
        idealMoment: 'Selesai bersih-bersih rumah bersama'
      },
      {
        id: 30,
        question: 'Menurut adek, kenapa sih kita harus jujur walau kadang rasanya berat?',
        page: 75,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Saat membahas situasi dilematis sehari-hari.',
        parentTips: 'Jelaskan bahwa kejujuran membawa ketenangan dan mengantarkan ke surga, sedangkan kebohongan membuat hati selalu gelisah.',
        idealMoment: 'Saat berdiskusi hangat santai'
      },
      {
        id: 31,
        question: 'Ayah lihat tadi adek rapihin mainan sendiri. Wah, malaikat pasti sibuk nyatet kebaikan adek tuh, senang nggak?',
        page: 79,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Melihat inisiatif anak merapikan mainannya tanpa disuruh.',
        parentTips: 'Berikan reward berupa pujian bermakna yang menghubungkannya dengan catatan amal kebaikan di sisi Allah.',
        idealMoment: 'Setelah bermain dan membereskan mainan'
      },
      {
        id: 32,
        question: 'Kalau ada yang ngasih hadiah, kalimat thoyyibah apa yang bagus kita ucapkan?',
        page: 81,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Saat anak menerima hadiah atau pertolongan.',
        parentTips: 'Biasakan mengucap "Jazakallahu khairan" (semoga Allah membalasmu dengan kebaikan) selain ucapan terima kasih biasa.',
        idealMoment: 'Momen menerima pemberian orang lain'
      },
      {
        id: 33,
        question: 'Hal baru apa yang adek pelajari hari ini yang pengen Ayah tahu?',
        page: 83,
        category: 'adab-perasaan',
        categoryTitle: 'Adab Harian dan Perasaan',
        contextHint: 'Penutup hari sebelum membaca doa tidur.',
        parentTips: 'Dengarkan antusiasme anak dengan kontak mata penuh. Tunjukkan bahwa Ayah sangat bangga pada perkembangannya setiap hari.',
        idealMoment: 'Penutup obrolan malam sebelum tidur'
      }
    ]
  }
];

export const AUTHOR_BIO = {
  name: 'Elhafizh Rahmadhan Nasution',
  title: 'Penulis & Penggagas Obrolan Ayah dan Anak',
  avatarUrl: 'https://www.image2url.com/r2/default/images/1787066106658-aaa671d0-90fd-49f2-bf48-e31a6474a03c.png',
  quote: 'Mendidik anak bukan tentang siapa yang paling banyak tahu, melainkan siapa yang paling mau terus belajar.',
  paragraphs: [
    'Bismillah... Halo Ayah dan Bunda yang hebat. Perkenalkan, saya Elhafizh Rahmadhan Nasution.',
    'Saya bukan ustadz. Bukan psikolog. Bukan ahli parenting. Saya juga bukan orang yang merasa sudah berhasil menjadi ayah terbaik. Saya hanyalah seorang ayah yang sedang belajar.',
    'Belajar memahami anak. Belajar mendengarkan lebih banyak daripada berbicara. Belajar menerima bahwa ternyata menjadi orang tua tidak datang dengan buku petunjuk yang lengkap.',
    'Seri eBook ini lahir dari perjalanan belajar tersebut. Kadang saya menemukan bahwa anak-anak sering mengajukan pertanyaan sederhana yang ternyata tidak mudah dijawab. Pertanyaan tentang langit, hewan, hujan, rasa takut, rasa sedih, rasa marah, hingga pertanyaan tentang hal-hal yang sering kita anggap biasa dalam kehidupan sehari-hari.',
    'eBook ini tidak dibuat untuk menggurui anak. Bahkan sebenarnya, eBook ini juga tidak dibuat untuk menggurui orang tua. Saya berharap buku ini bisa menjadi teman ngobrol. Sebuah jembatan kecil yang membantu ayah, ibu, dan anak memiliki lebih banyak percakapan bermakna di rumah.',
    'Karena sering kali, yang paling dibutuhkan anak bukan jawaban yang sempurna, melainkan seseorang yang mau mendengarkan pertanyaannya.'
  ]
};

export const CORE_PILLARS = [
  {
    id: 'allah-ciptaan',
    title: 'Mengenal Allah dan Ciptaan-Nya',
    subtitle: 'Tafakkur alam & menumbuhkan tauhid sejak dini lewat hal-hal di sekeliling anak',
    icon: 'Moon',
    color: '#264634',
  },
  {
    id: 'cinta-rasul',
    title: 'Cinta Rasulullah dan Keluarga',
    subtitle: 'Meneladani kasih sayang Nabi, berbakti kepada orang tua, dan kehangatan saudara',
    icon: 'Heart',
    color: '#8A5D3B',
  },
  {
    id: 'adab-harian',
    title: 'Adab Harian',
    subtitle: 'Membiasakan sunnah makan tangan kanan, bertutur kata santun, dan adab keseharian',
    icon: 'Sparkles',
    color: '#15803D',
  },
  {
    id: 'perasaan-kehidupan',
    title: 'Perasaan dan Kehidupan Sehari-hari',
    subtitle: 'Membantu anak mengenali emosi sedih, takut, marah, dan bercerita tanpa rasa terhakimi',
    icon: 'Smile',
    color: '#D97706',
  },
  {
    id: 'syukur-empati',
    title: 'Rasa Syukur, Empati, dan Kejujuran',
    subtitle: 'Menanamkan jiwa pemaaf, peduli sesama, berani jujur saat salah, dan bersyukur atas rezeki',
    icon: 'ShieldCheck',
    color: '#2563EB',
  },
];

export const BONUSES_DATA: BonusItem[] = [
  {
    id: 'epdf-siap-cetak',
    title: 'BONUS E-PDF SIAP CETAK',
    subtitle: 'Panduan Obrolan Harian Bersama Anak di Rumah',
    value: 49000,
    icon: 'BookOpenCheck',
    badge: 'Bonus Spesial 🎁',
    description: 'Bisa langsung dicetak dan digunakan sebagai panduan obrolan harian bersama anak di rumah. Tempel di meja belajar, ruang keluarga, atau jadikan aktivitas sebelum tidur.',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: 'Rian Pratama',
    role: 'Karyawan Swasta & Ayah 2 Anak',
    city: 'Tangerang Selatan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    childAge: 'Anak usia 6 & 4 tahun',
    rating: 5,
    story: 'Dulu kalau pulang kerja saya cuma tanya "udah mandi belum?". Rasanya kaku banget. Setelah nyoba obrolan tentang siapa yang jaga nafas saat tidur, anak saya yang umur 6 tahun matanya berbinar-binar. Sekarang dia yang tiap malam nagih obrolan berikutnya.',
    quote: 'Momen sebelum tidur yang dulunya sibuk nonton YouTube sekarang jadi sesi paling ditunggu sekeluarga.'
  },
  {
    id: 'testi-2',
    name: 'Bunda Sarah Meutia',
    role: 'Ibu Rumah Tangga',
    city: 'Surabaya',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    childAge: 'Anak usia 7 tahun',
    rating: 5,
    story: 'Suami saya tipe yang pendiam dan jarang banyak kata. Tapi pas saya belikan eBook ini dan kasih ke dia, Masya Allah... waktu dia mengajak ngobrol anak kami, anak kami langsung meluk sambil nangis terharu. Rasanya berkah banget rumah ini.',
    quote: 'Buku ini jembatan terbaik buat para suami yang bingung mau mulai ngomong apa ke anak.'
  },
  {
    id: 'testi-3',
    name: 'Dimas Handoko',
    role: 'Wirausaha',
    city: 'Bandung',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    childAge: 'Anak usia 5 tahun',
    rating: 5,
    story: 'Ilustrasi dan bahasanya sangat lembut, nggak kerasa menggurui sama sekali. Kita diajak belajar bareng anak. Harga 49 ribu terlalu murah untuk investasi kedekatan batin seumur hidup bersama darah daging kita sendiri.',
    quote: 'Investasi terbaik tahun ini untuk keluarga kecil kami.'
  },
  {
    id: 'testi-4',
    name: 'Fauzan Abdullah',
    role: 'Software Engineer',
    city: 'Yogyakarta',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    childAge: 'Anak usia 8 tahun',
    rating: 5,
    story: 'Pertanyaan di bagian Adab & Perasaan sangat powerful. Terutama saat bahas rasa takut berbuat salah. Anak saya jadi berani terbuka bercerita apa saja tanpa takut dihakimi.',
    quote: 'Menumbuhkan tauhid dan adab dengan cara paling natural tanpa ceramah membosankan.'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'paket-lengkap',
    name: 'Ebook 33+ Obrolan Ayah dan Anak',
    tagline: 'Mulai perjalanan sebagai Ayah yang sedang belajar',
    originalPrice: 149000,
    promoPrice: 49000,
    discountPercent: 67,
    isPopular: true,
    features: [
      '📖 Ebook "33+ Obrolan Ayah dan Anak" (Full Color Digital)',
      '🎁 BONUS E-PDF SIAP CETAK (Bisa Ditempel di Meja Belajar & Ruang Keluarga)',
      '✅ 33+ Pertanyaan Sederhana Penuh Makna',
      '✅ Pembahasan 5 Topik Inti (Tauhid, Cinta Rasul, Adab, Emosi, Syukur & Empati)',
      '✅ Format Universal (HP, Tablet, Laptop, & Siap Cetak Kapan Saja)',
      '✅ Akses Instan Selamanya (Lifetime Access)'
    ]
  }
];

export const FAQS_DATA = [
  {
    q: 'Buku ini cocok untuk anak usia berapa tahun?',
    a: 'Sangat ideal untuk anak usia 3 hingga 12 tahun (masa golden age hingga masa pra-remaja). Pertanyaan-pertanyaan di dalamnya disusun sangat fleksibel sehingga mudah dipahami anak balita dan tetap mengena untuk anak sekolah dasar.'
  },
  {
    q: 'Apakah buku ini berbentuk fisik atau digital?',
    a: 'Produk ini adalah E-Book Digital berformat PDF resolusi tinggi dan Full Color yang dirancang estetik. Anda bisa langsung membacanya di smartphone, iPad/tablet, laptop, ataupun mencetaknya sendiri di rumah jika ingin versi fisik.'
  },
  {
    q: 'Setelah bayar, bagaimana cara saya mendapatkan bukunya?',
    a: 'Sangat cepat dan instan! Setelah konfirmasi pembayaran, link download file eBook beserta seluruh bonusnya akan langsung dikirimkan ke WhatsApp & Email Anda secara otomatis dalam hitungan menit.'
  },
  {
    q: 'Apakah Ibu/Bunda juga bisa menggunakan buku ini?',
    a: 'Tentu saja! Meskipun judulnya "Obrolan Ayah dan Anak" karena mengangkat peran penting sosok Ayah yang sering kali sibuk, buku ini sangat disukai oleh para Bunda untuk mencairkan suasana dan membangun komunikasi hangat di rumah.'
  },
  {
    q: 'Saya seorang Ayah yang kaku dan jarang ngobrol, apakah saya bisa mempraktekkannya?',
    a: 'Justru buku ini dibuat khusus untuk Ayah yang bingung mau mulai dari mana! Setiap halaman sudah dilengkapi dengan contoh kalimat pembuka, momen yang pas untuk bertanya, dan tips cara menanggapi jawaban anak dengan hangat tanpa menghakimi.'
  },
  {
    q: 'Apakah ada garansi jika saya merasa tidak cocok?',
    a: 'Kami berkomitmen menghadirkan manfaat nyata untuk keluarga Anda. Jika dalam 30 hari Anda merasa eBook ini tidak memberikan inspirasi atau manfaat sama sekali untuk keluarga, silakan hubungi kami untuk klaim garansi kebaikan.'
  }
];
