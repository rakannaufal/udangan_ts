/**
 * Konfigurasi terpusat data undangan pernikahan Teza & Caca.
 * Ubah data acara, alamat presisi, media opsional, serta rekening di file ini
 * tanpa perlu menyentuh file komponen Vue.
 */
export const invitationConfig = {
  couple: {
    monogram: 'T & C',
    title: 'Teza & Caca',
    subtitle: 'Undangan Pernikahan',
    eventDateShort: 'Ahad, 24 Januari 2027',
    // Opsional: isi dengan path WebP foto pasangan untuk ditampilkan di Cover
    // Contoh: '/images/pasangan-cover.webp'
    // Jika dikosongkan (''), monogram ornamen "T & S" ditampilkan sebagai fallback.
    coverPhoto: '',
  },

  groom: {
    fullName: 'Muhammad Teza Taufik, S.E.',
    shortName: 'Teza',
    relationLabel: 'Putra dari',
    father: 'Bapak Anajmi',
    mother: 'Ibu Tengku Marsuyetni',
    // Opsional: foto mempelai pria (format WebP disarankan)
    // Contoh: '/images/teza.webp'
    photo: '',
  },

  bride: {
    fullName: 'Salsabila Zahira, S.E.',
    shortName: 'Caca',
    relationLabel: 'Putri dari',
    father: 'Bapak Syamsuri',
    mother: 'Ibu Rasimah',
    // Opsional: foto mempelai wanita (format WebP disarankan)
    // Contoh: '/images/caca.webp'
    photo: '',
  },

  opening: {
    basmalahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
    basmalahLatin: 'Bismillahirrahmanirrahim',
    salam: "Assalamu'alaikum Wa Rahmatullahi Wa Barakatuh",
    message:
      'Dengan memohon rahmat dan ridho Allah Subhanahu wa Ta’ala, kami bermaksud menyelenggarakan akad nikah dan resepsi pernikahan putra-putri kami. Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.',
  },

  ayat: {
    // PENTING: Mohon verifikasi kembali teks Arab dan tanda baca (harakat) di bawah ini
    // terhadap mushaf Al-Qur'an cetak standar (Mushaf Standar Indonesia / Kemenag RI) sebelum disebarkan.
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ',
    translation:
      'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.',
    source: 'QS. Ar-Rum: 21',
  },

  countdown: {
    targetIso: '2027-01-24T09:00:00+07:00',
    heading: 'Menuju Hari Bahagia',
    subheading: 'Ahad, 24 Januari 2027 • 09.00 WIB',
    finishedTitle: 'Alhamdulillah, Hari Bahagia Telah Tiba',
    finishedMessage:
      'Terima kasih atas kehadiran serta doa restu Bapak/Ibu/Saudara/i bagi pernikahan kami.',
  },

  events: {
    akad: {
      id: 'akad',
      title: 'Akad Nikah',
      day: 'Ahad',
      date: '24 Januari 2027',
      time: '09.00 WIB s.d. selesai',
      startIso: '2027-01-24T09:00:00+07:00',
      endIso: '2027-01-24T11:00:00+07:00',
      venueName: 'Gedung Poltekkes',
      address:
        'Gedung Poltekkes, Jalan Melur No.102, Harjosari, Sukajadi, Pekanbaru, Riau',
      calendarDescription:
        'Akad Nikah Muhammad Teza Taufik & Salsabila Zahira di Gedung Poltekkes, Pekanbaru.',
    },
    resepsi: {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      day: 'Ahad',
      date: '24 Januari 2027',
      // Alternatif awal sebelum penyesuaian Zuhur: '12.30 s.d. 15.30 WIB'
      time: '13.00 s.d. 16.00 WIB',
      startIso: '2027-01-24T13:00:00+07:00',
      endIso: '2027-01-24T16:00:00+07:00',
      venueName: 'Gedung Poltekkes',
      address:
        'Gedung Poltekkes, Jalan Melur No.102, Harjosari, Sukajadi, Pekanbaru, Riau',
      calendarDescription:
        'Resepsi Pernikahan Muhammad Teza Taufik & Salsabila Zahira di Gedung Poltekkes, Pekanbaru.',
    },
  },

  location: {
    venueName: 'Gedung Poltekkes',
    street: 'Jalan Melur No.102, Harjosari, Sukajadi',
    city: 'Pekanbaru, Riau',
    fullAddress:
      'Gedung Poltekkes, Jalan Melur No.102, Harjosari, Sukajadi, Pekanbaru, Riau',
    // Ganti dengan tautan Google Maps share presisi agar navigasi tepat ke pin gedung.
    // Contoh: 'https://maps.app.goo.gl/xxxxxxxxxxxx'
    // Jika dibiarkan kosong (''), sistem otomatis memakai tautan pencarian alamat di Google Maps.
    mapsShareUrl: '',
    // Opsional: URL iframe embed presisi dari Google Maps (Bagikan -> Sematkan peta).
    // Jika dibiarkan kosong (''), otomatis memakai embed query alamat tanpa API key.
    mapsEmbedUrl: '',
  },

  // Opsional: Galeri Foto (section otomatis tersembunyi jika array kosong []).
  // Gunakan foto WebP terkompresi beserta ukuran width & height eksplisit agar bebas CLS.
  gallery: [
    // {
    //   src: '/images/galeri-1.webp',
    //   alt: 'Suasana persiapan majelis pernikahan bernuansa Islami',
    //   width: 800,
    //   height: 1000,
    // },
    // {
    //   src: '/images/galeri-2.webp',
    //   alt: 'Detail dekorasi floral dan ornamen akad nikah',
    //   width: 800,
    //   height: 1000,
    // },
  ],

  // Opsional: Amplop Digital (section otomatis tersembunyi jika accounts [] dan qris null).
  gift: {
    intro:
      'Doa restu serta kehadiran Bapak/Ibu/Saudara/i merupakan karunia yang amat berarti bagi kami. Namun, apabila hendak menyampaikan tanda kasih secara digital, dapat melalui tautan berikut dengan segala kerendahan hati:',
    accounts: [
      // {
      //   bankName: 'Bank Syariah Indonesia (BSI)',
      //   accountNumber: '7123456789',
      //   accountHolder: 'Muhammad Teza Taufik',
      // },
      // {
      //   bankName: 'Bank Riau Kepri Syariah',
      //   accountNumber: '1012345678',
      //   accountHolder: 'Salsabila Zahira',
      // },
    ],
    // Opsional QRIS: isi objek seperti contoh di bawah jika menggunakan QRIS.
    // qris: {
    //   image: '/images/qris-amplop.webp',
    //   label: 'QRIS a.n. Teza & Caca',
    //   width: 600,
    //   height: 600,
    // },
    qris: null,
  },

  // Opsional: Kontak WhatsApp konfirmasi/informasi (tombol tersembunyi jika number kosong '').
  whatsapp: {
    // Gunakan format internasional tanpa tanda +, contoh: '6281234567890'
    number: '',
    buttonLabel: 'Hubungi Keluarga via WhatsApp',
    defaultMessage:
      "Assalamu'alaikum, saya ingin mengonfirmasi kehadiran pada pernikahan Teza & Caca.",
  },

  // Opsional: Musik latar (tombol musik & autoplay pasca-klik tersembunyi jika src kosong '').
  audio: {
    // Murottal QS. Ar-Rum ayat 21, Mishary Rashid Alafasy.
    // Stream directly from EveryAyah; do not redistribute the recording.
    // https://everyayah.com/data/Alafasy_128kbps/030021.mp3
    src: 'https://www.everyayah.com/data/Alafasy_128kbps/030021.mp3',
    title: 'QS. Ar-Rum: 21 — Mishary Alafasy',
  },

  turutMengundang: [
    'Keluarga Tengku Zaikamar (Rahimahullah)',
    'Keluarga M. Yunus Aceh (Rahimahullah)',
    'Keluarga Muhammad (Rahimahullah)',
    'Keluarga Masudi (Rahimahullah)',
  ],

  closing: {
    message:
      'Atas kehadiran serta doa restu yang telah Bapak/Ibu/Saudara/i berikan, kami haturkan terima kasih yang sebesar-besarnya. Semoga Allah Subhanahu wa Ta’ala membalas kebaikan Anda dengan keberkahan yang melimpah.',
    prayerArabic:
      ' بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْر ',
    prayerLatin:
      "Bārakallāhu laka wa bāraka ‘alaika wa jama‘a bainakumā fī khair",
    prayerTranslation:
      'Semoga Allah memberkahi kalian berdua, melimpahkan keberkahan atas kalian, dan menyatukan kalian berdua dalam kebaikan.',
    prayerIndo:'HR. Abu Dawud dan At-Tirmidzi',  
    salamArabic: "جَزَاكُمُ اللهُ خَيْرًا",  
    salam: "Assalamu'alaikum Wa Rahmatullahi Wa Barakatuh",
    signOffPrefix: 'Kami yang berbahagia,',
    signOffCouple: 'Teza & Caca',
    signOffSuffix: 'beserta keluarga',
  },

  wishes: {
    pageSize: 10,
    cooldownSeconds: 60,
    opensAt: '2027-01-17T00:00:00+07:00',
    opensAtLabel: 'Ahad, 17 Januari 2027 pukul 00.00 WIB (H-7)',
  },

  credit: {
    label: 'Dibuat oleh',
    handle: '@rakandev',
    instagramUrl: 'https://instagram.com/rakandev',
  },
}

/**
 * Helper pembantu URL Google Maps dari konfigurasi.
 */
export function getMapsSearchUrl() {
  if (invitationConfig.location.mapsShareUrl?.trim()) {
    return invitationConfig.location.mapsShareUrl.trim()
  }
  const encoded = encodeURIComponent(invitationConfig.location.fullAddress)
  return `https://www.google.com/maps/search/?api=1&query=${encoded}`
}

export function getMapsEmbedUrl() {
  if (invitationConfig.location.mapsEmbedUrl?.trim()) {
    return invitationConfig.location.mapsEmbedUrl.trim()
  }
  const encoded = encodeURIComponent(invitationConfig.location.fullAddress)
  return `https://www.google.com/maps?q=${encoded}&output=embed`
}
