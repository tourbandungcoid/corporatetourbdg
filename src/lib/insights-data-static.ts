import { IMAGES } from "@/lib/drive-images";

export type InsightSection = {
  heading?: string;
  paragraphs: string[];
  /** Optional bullet list rendered after paragraphs */
  bullets?: string[];
  /** Optional numbered list */
  numbered?: string[];
  /** Optional callout style */
  callout?: { label: string; text: string };
};

export type Insight = {
  slug: string;
  title: string;
  /** Shorter <title>/OG title (≤55 chars) when the H1 is long. Falls back to title. */
  seoTitle?: string;
  excerpt: string;
  category: string;
  tldr: string[];
  metaDescription: string;
  heroImage: typeof IMAGES.heroMain;
  publishDate: string; // ISO date — articles with a future date stay hidden until that day (WIB)
  /** Last substantive content update (ISO date) — emitted as schema dateModified. */
  updatedDate?: string;
  readTimeMin: number;
  author: {
    name: string;
    role: string;
    initials: string;
  };
  sections: InsightSection[];
  relatedSlugs?: string[];
  /** Contextual links to money/service pages — rendered as "Layanan terkait" widget in article body */
  internalLinks?: { href: string; label: string; description: string }[];
  /** Optional HowTo schema data — emit HowTo rich result when article is a step-by-step guide */
  howTo?: {
    name: string;
    description: string;
    steps: { name: string; text: string }[];
  };
};

const INSIGHTS: Record<string, Insight> = {
  "dokumentasi-event-kantor-employer-branding": {
    slug: "dokumentasi-event-kantor-employer-branding",
    title: "Dokumentasi Event Kantor untuk Employer Branding",
    excerpt: "Foto outing biasanya berakhir di folder yang tidak pernah dibuka lagi. Ini cara merencanakan dokumentasi event kantor supaya hasilnya benar-benar kepakai untuk rekrutmen, LinkedIn, dan komunikasi internal.",
    metaDescription: "Dokumentasi event kantor untuk employer branding: cara brief fotografer, shot list, izin peserta, dan ide konten yang bisa dipakai setelah acara selesai.",
    category: "Planning Guide",
    tldr: [
      "Dokumentasi event kantor baru berguna untuk employer branding kalau tujuannya ditentukan sebelum acara, bukan setelah foto diterima.",
      "Beri fotografer shot list yang berisi momen kerja sama dan interaksi, bukan hanya foto panggung dan foto bersama.",
      "Minta izin peserta sejak registrasi dan sediakan cara mudah untuk yang tidak mau wajahnya dipublikasikan.",
      "Siapkan jadwal tayang: beberapa foto cepat di hari yang sama, sisanya dicicil untuk konten beberapa minggu."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2026-12-28",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Dokumentasi event kantor sering diperlakukan sebagai pelengkap: ada fotografer, ada foto bersama, lalu semua file masuk ke satu folder yang jarang dibuka lagi. Padahal satu hari outing atau gathering bisa menghasilkan bahan employer branding yang sulit dibuat di kantor — orang-orang yang tertawa lepas, saling bantu, dan terlihat apa adanya.",
          "Bedanya ada di perencanaan. Fotografer yang bagus tetap akan pulang dengan foto yang kurang kepakai kalau tidak tahu fotonya mau dipakai untuk apa. Jadi, mulailah dari sana."
        ]
      },
      {
        "heading": "Tentukan dulu: fotonya mau dipakai di mana?",
        "paragraphs": [
          "Sebelum bicara soal kamera dan drone, duduk sebentar dengan tim rekrutmen, komunikasi internal, dan siapa pun yang memegang media sosial perusahaan. Tanyakan bahan apa yang paling mereka butuhkan. Jawabannya akan menentukan format, orientasi gambar, dan momen yang harus ditangkap."
        ],
        "bullets": [
          "Halaman karier: foto horizontal, cahaya bersih, memperlihatkan orang sedang berinteraksi.",
          "LinkedIn perusahaan: kombinasi foto dan cerita singkat tentang apa yang dirayakan atau dipelajari tim.",
          "Instagram atau TikTok: video vertikal pendek, spontan, dan tidak terlalu dipoles.",
          "Internal: album lengkap untuk peserta, plus video rekap yang diputar di town hall berikutnya.",
          "Presentasi rekrutmen dan onboarding: beberapa foto terbaik yang menggambarkan suasana kerja."
        ]
      },
      {
        "heading": "Shot list: momen yang sebaiknya tidak terlewat",
        "paragraphs": [
          "Tanpa arahan, dokumentasi cenderung penuh dengan foto panggung dan foto bersama. Keduanya perlu, tapi calon karyawan lebih penasaran dengan pertanyaan lain: orang-orang di sini seperti apa, dan rasanya kerja bareng mereka bagaimana? Shot list sederhana ini membantu menjawabnya."
        ],
        "numbered": [
          "Kedatangan: sapaan pertama, registrasi, ekspresi saat bertemu rekan dari divisi atau kota lain.",
          "Kerja sama: kelompok yang sedang berdiskusi, menyusun strategi, atau saling membantu di tengah games.",
          "Reaksi: tawa, sorak, dan tepuk tangan penonton — sering lebih kuat daripada foto orang yang sedang tampil.",
          "Pimpinan yang berbaur: makan bersama atau ikut games, bukan hanya berdiri di podium.",
          "Detail: ID card, kaos, dekorasi, makanan, dan suasana venue sebagai foto pendukung.",
          "Keragaman tim: pastikan semua divisi, usia, dan level muncul, bukan orang yang itu-itu saja.",
          "Foto bersama: jadwalkan saat cahaya masih bagus dan semua peserta masih lengkap."
        ]
      },
      {
        "heading": "Cara memberi brief ke fotografer dan videografer",
        "paragraphs": [
          "Brief yang baik cukup satu halaman. Sertakan rundown, shot list, daftar orang penting yang harus terdokumentasi, dan contoh gaya foto yang disukai. Tunjuk juga satu orang panitia sebagai kontak di lapangan, supaya fotografer tahu harus bertanya ke siapa saat jadwal bergeser."
        ],
        "bullets": [
          "Tujuan pemakaian dan orientasi yang dibutuhkan: horizontal, vertikal, atau keduanya.",
          "Momen wajib beserta jamnya, misalnya sambutan direksi, penyerahan penghargaan, dan foto bersama.",
          "Hal yang tidak boleh terekam: layar presentasi berisi data internal, dokumen, atau sesi tertutup.",
          "Hasil akhir yang diharapkan: foto terpilih yang sudah diedit, video rekap, potongan video pendek, dan file mentah kalau diperlukan.",
          "Tenggat pengiriman, termasuk beberapa foto cepat untuk diunggah di hari yang sama."
        ]
      },
      {
        "heading": "Izin peserta: bagian yang paling sering dilupakan",
        "paragraphs": [
          "Tidak semua orang nyaman wajahnya muncul di iklan lowongan kerja. Ikut acara kantor tidak otomatis berarti setuju fotonya dipublikasikan. Karena itu, pisahkan dua hal: dokumentasi untuk internal, dan pemakaian untuk publik.",
          "Cara paling rapi adalah menambahkan pertanyaan izin di formulir registrasi, dengan penjelasan singkat fotonya akan dipakai di mana. Untuk peserta yang keberatan, sediakan penanda yang mudah dikenali, misalnya stiker warna di ID card, dan beri tahu fotografer artinya. Untuk acara yang melibatkan keluarga, minta izin orang tua sebelum memublikasikan foto anak."
        ],
        "callout": {
          "label": "Catatan",
          "text": "Formulir izin sebaiknya diperiksa tim legal atau HR Anda supaya sesuai dengan kebijakan perusahaan dan aturan pelindungan data pribadi. Siapkan juga cara bagi karyawan untuk meminta fotonya diturunkan di kemudian hari."
        }
      },
      {
        "heading": "Ubah satu acara jadi konten beberapa minggu",
        "paragraphs": [
          "Kesalahan umum berikutnya adalah mengunggah puluhan foto sekaligus, lalu selesai. Lebih baik dicicil, dengan satu cerita di setiap unggahan:"
        ],
        "numbered": [
          "Hari H: tiga sampai lima foto cepat dengan caption pendek.",
          "Minggu pertama: album lengkap dibagikan ke peserta, disusul ucapan terima kasih dari pimpinan.",
          "Minggu kedua: video rekap di LinkedIn dan kanal internal.",
          "Minggu ketiga: cerita dari satu atau dua karyawan tentang momen favorit mereka.",
          "Setelahnya: foto terbaik masuk ke halaman karier, materi onboarding, dan presentasi rekrutmen."
        ]
      },
      {
        "heading": "Perlu video dan drone juga?",
        "paragraphs": [
          "Tergantung pemakaiannya. Kalau kebutuhan utamanya halaman karier dan album internal, fotografer yang peka momen sudah sangat membantu. Video layak ditambah kalau memang ada kanal yang akan memakainya. Drone menarik untuk acara outdoor berskala besar, tapi perlu izin venue dan bergantung pada cuaca, jadi jangan dijadikan satu-satunya andalan.",
          "Cek juga apa yang sudah termasuk di paket Anda. Di struktur harga kami, foto dan video mulai termasuk di tier Elevated, sedangkan drone di tier Signature. Untuk tier Foundation, dokumentasi profesional dihitung terpisah."
        ]
      },
      {
        "heading": "Checklist sebelum hari H",
        "paragraphs": [],
        "bullets": [
          "Tujuan pemakaian foto dan video sudah disepakati dengan tim rekrutmen dan komunikasi.",
          "Shot list dan rundown sudah diterima fotografer.",
          "Izin peserta sudah dikumpulkan, dan penanda untuk yang keberatan sudah siap.",
          "Hak pakai foto untuk keperluan promosi tertulis di perjanjian dengan vendor.",
          "Tenggat pengiriman dan tempat penyimpanan file sudah jelas.",
          "Ada satu orang yang bertugas memilih foto dan menjadwalkan unggahan."
        ]
      },
      {
        "paragraphs": [
          "Employer branding yang terasa jujur lahir dari acara yang memang dinikmati pesertanya. Dokumentasi hanya menangkap apa yang benar-benar terjadi. Kalau Anda sedang menyiapkan outing atau gathering dan ingin dokumentasinya dirancang dari awal, ceritakan kebutuhannya — kami masukkan ke rundown dan proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering perusahaan dengan rundown yang memberi ruang untuk dokumentasi."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Aktivitas kelompok yang menghasilkan momen kerja sama apa adanya."
      },
      {
        "href": "/pricing",
        "label": "Pricing Transparan",
        "description": "Lihat tier mana yang sudah termasuk foto, video, dan drone."
      }
    ],
    relatedSlugs: ["family-day-perusahaan", "kaos-seragam-outing-kantor", "yang-termasuk-paket-outing-kantor"],
  },

  "outing-kantor-sebelum-atau-setelah-ramadan": {
    slug: "outing-kantor-sebelum-atau-setelah-ramadan",
    title: "Outing Kantor Sebelum atau Setelah Ramadan?",
    excerpt: "Awal 2027 terasa pendek karena Ramadan datang di bulan Februari. Ini cara memutuskan apakah outing kantor lebih pas digelar sebelum puasa, setelah Lebaran, atau diganti format buka bersama.",
    metaDescription: "Outing kantor sebelum atau setelah Ramadan 2027? Bandingkan kelebihan, risiko, dan waktu persiapannya, plus opsi buka bersama untuk tim Anda.",
    category: "Tanya Jawab",
    tldr: [
      "Outing kantor sebelum Ramadan cocok untuk kick-off dan aktivitas fisik, asal persiapan dimulai sekarang.",
      "Setelah Lebaran lebih longgar untuk persiapan dan bisa digabung dengan halal bihalal.",
      "Ramadan 2027 diperkirakan mulai sekitar minggu kedua Februari — tunggu penetapan resmi pemerintah.",
      "Kalau waktunya terlalu mepet, buka bersama lebih masuk akal daripada outing yang dipaksakan."
    ],
    heroImage: IMAGES.packageExecutiveOffsite,
    publishDate: "2026-12-29",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Pilih outing kantor sebelum Ramadan kalau tujuannya kick-off tahun baru atau banyak aktivitas fisik, dan tim Anda siap bergerak cepat. Pilih setelah Lebaran kalau rombongannya besar, anggarannya belum disetujui, atau Anda ingin sekalian halal bihalal.",
          "Ramadan 2027 diperkirakan mulai sekitar minggu kedua Februari, dan Idulfitri jatuh sekitar minggu kedua Maret. Tanggal pastinya menunggu penetapan pemerintah, jadi beri jarak beberapa hari dari perkiraan itu."
        ]
      },
      {
        "heading": "Kalau digelar sebelum Ramadan",
        "paragraphs": [
          "Energi awal tahun masih segar, dan target baru bisa langsung dibahas bersama. Tantangannya ada di waktu: jendelanya praktis hanya Januari sampai awal Februari."
        ],
        "bullets": [
          "Cocok untuk kelompok kecil sampai sedang dengan keputusan yang cepat.",
          "Bandung sedang musim hujan, jadi Plan B indoor wajib ada.",
          "Hindari hari-hari terakhir menjelang puasa, karena banyak karyawan ingin bersama keluarga atau pulang kampung."
        ]
      },
      {
        "heading": "Kalau digelar setelah Lebaran",
        "paragraphs": [
          "Persiapan jauh lebih leluasa, dan suasana saling memaafkan membuat acara terasa hangat. Beri jeda satu atau dua minggu setelah kantor buka lagi, supaya karyawan yang mudik atau memperpanjang cuti sudah kembali."
        ],
        "bullets": [
          "Cocok untuk rombongan besar atau acara menginap.",
          "Halal bihalal bisa jadi sesi pembuka, dilanjutkan aktivitas tim.",
          "Venue tetap perlu dipesan sebelum Ramadan, karena perusahaan lain sering punya ide yang sama."
        ]
      },
      {
        "heading": "Bagaimana kalau pas Ramadan?",
        "paragraphs": [
          "Bisa, tapi formatnya berubah: mulai sore, aktivitas ringan, lalu buka bersama sebagai puncak acara. Ini pilihan yang baik kalau tujuannya kebersamaan, bukan tantangan fisik. Pastikan juga ada waktu dan tempat yang cukup untuk Maghrib dan Tarawih, serta jam pulang yang tidak terlalu larut."
        ]
      },
      {
        "heading": "Cara memutuskan dalam satu rapat",
        "paragraphs": [],
        "numbered": [
          "Cek tujuan acara: kick-off, penyegaran, atau silaturahmi?",
          "Cek status anggaran: sudah disetujui atau masih diajukan?",
          "Hitung sisa minggu persiapan, lalu tanyakan ketersediaan venue di dua tanggal.",
          "Tanyakan jadwal sibuk tiap divisi, terutama tim finance dan sales.",
          "Kunci satu tanggal dan umumkan segera supaya karyawan bisa mengatur cuti."
        ]
      },
      {
        "paragraphs": [
          "Masih bimbang? Kirim dua opsi tanggal dan perkiraan jumlah peserta. Kami bantu cek venue dan susun perbandingannya di proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Pilihan outing 1 hari atau menginap untuk awal tahun dan setelah Lebaran."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Gathering karyawan yang bisa digabung dengan halal bihalal."
      }
    ],
    relatedSlugs: ["outing-kantor-ramah-muslim", "annual-kick-off-meeting-januari", "outing-kantor-hari-kerja-atau-akhir-pekan"],
  },

  "barang-bawaan-outing-kantor-bandung": {
    slug: "barang-bawaan-outing-kantor-bandung",
    title: "Barang Bawaan Outing Kantor ke Bandung: Apa Saja?",
    excerpt: "Peserta selalu bertanya harus bawa apa. Ini daftar barang bawaan outing kantor ke Bandung yang bisa langsung disalin HR ke grup chat, lengkap dengan pembagian mana yang dibawa peserta dan mana yang disiapkan panitia.",
    metaDescription: "Barang bawaan outing kantor ke Bandung: daftar siap salin untuk peserta, tambahan saat menginap atau outbound, dan perlengkapan yang disiapkan panitia.",
    category: "Tanya Jawab",
    tldr: [
      "Barang bawaan outing kantor yang paling sering terlupa: jaket, obat pribadi, dan baju ganti.",
      "Bedakan daftar untuk acara 1 hari, menginap, dan outbound supaya peserta tidak membawa terlalu banyak.",
      "Panitia menyiapkan perlengkapan bersama, seperti air minum, P3K, dan jas hujan cadangan.",
      "Kirim daftar beberapa hari sebelum acara, lalu ingatkan lagi sehari sebelum berangkat."
    ],
    heroImage: IMAGES.offroad3,
    publishDate: "2026-12-30",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Barang bawaan outing kantor ke Bandung tidak perlu banyak: jaket, sepatu nyaman, baju ganti, obat pribadi, dan perlengkapan hujan. Sisanya tergantung apakah acaranya menginap dan seberapa aktif kegiatannya. Venue di dataran tinggi seperti Lembang dan Ciwidey lebih dingin daripada pusat kota, apalagi malam hari, jadi jaket sebaiknya tidak ditawar."
        ]
      },
      {
        "heading": "Daftar dasar untuk semua peserta",
        "paragraphs": [
          "Bagian ini bisa langsung disalin ke grup chat:"
        ],
        "bullets": [
          "Kartu identitas dan ID card kantor.",
          "Jaket atau sweater.",
          "Sepatu tertutup yang nyaman dan tidak licin.",
          "Satu set baju ganti dan kaos kaki cadangan.",
          "Obat pribadi, termasuk obat antimabuk kalau perlu.",
          "Payung lipat atau jas hujan tipis.",
          "Botol minum, charger, dan power bank.",
          "Tas kecil untuk dibawa selama kegiatan."
        ]
      },
      {
        "heading": "Tambahan kalau menginap atau ada outbound",
        "paragraphs": [],
        "bullets": [
          "Menginap: baju tidur hangat, perlengkapan mandi, sandal, dan pakaian sesuai dress code malam.",
          "Outbound: celana yang leluasa bergerak, handuk kecil, dan kantong plastik untuk baju basah.",
          "Kegiatan air atau lumpur: baju ganti lengkap dan alas kaki yang boleh kotor.",
          "Perlengkapan ibadah pribadi bagi yang membutuhkan."
        ]
      },
      {
        "heading": "Yang disiapkan panitia, bukan peserta",
        "paragraphs": [
          "Tanyakan ke vendor dan venue apa saja yang sudah tersedia, terutama handuk, perlengkapan mandi, dan sajadah. Panitia lalu tinggal menutup kekurangannya."
        ],
        "bullets": [
          "Air minum dan snack perjalanan.",
          "Kotak P3K dan daftar kontak darurat.",
          "Jas hujan cadangan dan kantong sampah.",
          "Label nama untuk koper kalau rombongannya besar."
        ]
      },
      {
        "heading": "Sebaiknya ditinggal di rumah",
        "paragraphs": [
          "Perhiasan mahal, uang tunai berlebihan, dan koper besar lebih sering merepotkan. Laptop juga tidak perlu dibawa, kecuali memang ada sesi kerja. Kalau ada, sampaikan di pengumuman supaya tidak ada yang salah persiapan."
        ]
      },
      {
        "heading": "Kapan daftarnya dikirim?",
        "paragraphs": [
          "Kirim sekitar satu minggu sebelum acara supaya peserta sempat membeli yang kurang, lalu ulangi versi singkatnya sehari sebelum berangkat. Sertakan juga titik kumpul dan jam berangkat.",
          "Kalau outing Anda kami tangani, daftar bawaan bisa kami sesuaikan dengan venue dan aktivitasnya. Kirim brief acara Anda, proposalnya siap dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing 1 hari atau menginap, lengkap dengan info persiapan peserta."
      },
      {
        "href": "/outbound-perusahaan-bandung",
        "label": "Outbound Perusahaan Bandung",
        "description": "Aktivitas outdoor dengan briefing perlengkapan sebelum hari H."
      }
    ],
    relatedSlugs: ["outbound-perusahaan-checklist-keamanan", "transportasi-rombongan-jakarta-bandung", "pembagian-kamar-outing-kantor"],
  },

  "awarding-night-karyawan": {
    slug: "awarding-night-karyawan",
    title: "Awarding Night Karyawan: Ide Kategori & Alur Acara",
    excerpt: "Malam penghargaan bisa jadi momen paling diingat dalam setahun, atau dua jam yang bikin peserta melirik jam. Ini ide kategori, cara memilih pemenang yang adil, dan alur acara yang menjaga energi ruangan.",
    metaDescription: "Awarding night karyawan: ide kategori penghargaan, cara memilih pemenang yang adil, contoh alur acara malam, dan checklist teknis untuk panitia HR.",
    category: "Program Design",
    tldr: [
      "Awarding night karyawan yang berkesan punya kategori yang relevan, kriteria yang jelas, dan acara yang tidak bertele-tele.",
      "Campur kategori kinerja, perilaku, dan masa kerja supaya bukan hanya tim sales yang naik panggung.",
      "Umumkan cara memilih pemenang sebelum nominasi dibuka — transparansi lebih penting daripada besarnya hadiah.",
      "Bagi penghargaan ke beberapa blok pendek yang diselingi makan malam dan hiburan."
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-12-31",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Awarding night karyawan punya satu tugas sederhana: membuat orang merasa kerjanya dilihat. Tapi di lapangan, banyak malam penghargaan kehilangan tujuan itu. Kategorinya terlalu banyak, pemenangnya selalu dari divisi yang sama, atau acaranya terlalu panjang sampai penonton sibuk dengan ponselnya.",
          "Kabar baiknya, memperbaikinya tidak selalu butuh anggaran besar. Yang lebih menentukan adalah kategori yang dipikirkan matang, proses yang bisa dipercaya, dan alur acara yang menghargai waktu semua orang."
        ]
      },
      {
        "heading": "Mulai dari pertanyaan: perilaku apa yang ingin dirayakan?",
        "paragraphs": [
          "Setiap penghargaan adalah pesan. Kalau yang naik panggung hanya penjual terbaik, pesannya jelas: di sini yang dihitung cuma angka. Kalau ada penghargaan untuk orang yang paling sering membantu divisi lain, pesannya jadi berbeda.",
          "Jadi sebelum mengumpulkan ide nama kategori yang lucu, sepakati dengan pimpinan tiga sampai lima nilai yang ingin ditonjolkan tahun ini. Kategori tinggal mengikuti."
        ]
      },
      {
        "heading": "Ide kategori yang bisa dipakai",
        "paragraphs": [
          "Kategori kinerja — untuk hasil yang bisa diukur:"
        ],
        "bullets": [
          "Pencapaian Terbaik Tahun Ini, per divisi supaya perbandingannya adil.",
          "Proyek Terbaik, diberikan ke tim, bukan perorangan.",
          "Pendatang Baru Terbaik, untuk karyawan yang baru bergabung tahun ini."
        ]
      },
      {
        "paragraphs": [
          "Kategori perilaku dan budaya — untuk kontribusi yang sering tidak kelihatan di laporan:"
        ],
        "bullets": [
          "Kolaborator Terbaik, dipilih oleh rekan dari divisi lain.",
          "Pahlawan di Balik Layar, untuk peran pendukung yang jarang disorot.",
          "Mentor Favorit, dipilih oleh anggota tim yang lebih junior.",
          "Pemberi Solusi, untuk ide perbaikan yang benar-benar dijalankan."
        ]
      },
      {
        "paragraphs": [
          "Kategori masa kerja dan kategori seru — untuk kehangatan suasana:"
        ],
        "bullets": [
          "Penghargaan Masa Kerja, misalnya untuk kelipatan lima tahun.",
          "Pembuka Obrolan Terbaik, Raja atau Ratu Karaoke, atau Penyelamat Rapat.",
          "Tim Paling Kompak, dipilih lewat voting langsung di malam acara."
        ],
        "callout": {
          "label": "Hati-hati dengan kategori lucu",
          "text": "Hindari kategori yang menyinggung fisik, status pernikahan, kebiasaan terlambat, atau kehidupan pribadi. Tes sederhananya: apakah pemenangnya akan bangga bercerita ke keluarganya? Kalau ragu, ganti."
        }
      },
      {
        "heading": "Berapa jumlah kategori yang pas?",
        "paragraphs": [
          "Tidak ada angka baku, tapi hitungan waktunya mudah. Kalikan jumlah pemenang dengan waktu untuk memanggil nama, naik panggung, menerima trofi, dan berfoto. Kalau satu pemenang butuh sekitar dua menit, dua puluh pemenang sudah memakan empat puluh menit, belum termasuk sambutan dan hiburan.",
          "Kalau penerima masa kerja jumlahnya banyak, panggil mereka per kelompok dan lakukan satu foto bersama. Simpan momen perorangan untuk kategori utama."
        ]
      },
      {
        "heading": "Cara memilih pemenang supaya terasa adil",
        "paragraphs": [],
        "numbered": [
          "Tulis kriteria setiap kategori dalam satu atau dua kalimat yang bisa dipahami semua orang.",
          "Umumkan kriteria, periode penilaian, dan cara pemilihan sebelum nominasi dibuka.",
          "Buka nominasi untuk semua karyawan, dan minta satu contoh nyata sebagai alasan.",
          "Bentuk panel kecil lintas divisi untuk menilai, bukan hanya satu atasan.",
          "Minta anggota panel tidak menilai kategori yang calonnya berasal dari timnya sendiri.",
          "Cek sebaran pemenang: apakah ada divisi, lokasi, atau level yang sama sekali tidak terwakili?",
          "Rahasiakan hasilnya, tapi pastikan para pemenang hadir di malam acara."
        ]
      },
      {
        "heading": "Contoh alur awarding night",
        "paragraphs": [
          "Alur berikut cocok untuk malam puncak gathering menginap. Jamnya bisa digeser sesuai jadwal sore dan jam makan venue."
        ],
        "bullets": [
          "18.30 — Registrasi, foto di area masuk, dan musik santai.",
          "19.00 — Pembukaan oleh MC dan sambutan singkat pimpinan.",
          "19.15 — Makan malam dibuka.",
          "19.45 — Blok penghargaan 1: masa kerja dan kategori seru.",
          "20.05 — Hiburan atau penampilan antardivisi.",
          "20.25 — Blok penghargaan 2: kategori perilaku dan budaya.",
          "20.45 — Games singkat atau doorprize.",
          "21.00 — Blok penghargaan 3: kategori utama, ditutup foto semua pemenang.",
          "21.20 — Penutupan, musik, dan waktu bebas."
        ]
      },
      {
        "heading": "Detail kecil yang membuatnya berkesan",
        "paragraphs": [
          "Bacakan alasannya, bukan hanya namanya. Satu kalimat seperti 'dia yang menemani tim gudang sampai malam saat sistem bermasalah' jauh lebih membekas daripada daftar jabatan. Minta alasan ini dari formulir nominasi, lalu serahkan ke MC sebagai naskah."
        ],
        "bullets": [
          "Pastikan ejaan dan pelafalan nama pemenang sudah dicek langsung ke tim masing-masing.",
          "Atur tempat duduk pemenang agar mudah menuju panggung.",
          "Siapkan slide per kategori dan uji di layar venue sebelum acara dimulai.",
          "Beri tanda pada trofi atau sertifikat sesuai urutan pemanggilan.",
          "Tentukan titik foto dan satu orang yang mengarahkan pemenang turun panggung.",
          "Siapkan rencana untuk pemenang yang berhalangan hadir, misalnya diwakili rekan satu tim."
        ]
      },
      {
        "heading": "Hadiahnya harus mahal?",
        "paragraphs": [
          "Tidak. Trofi atau sertifikat yang dibuat rapi, ditambah alasan yang tulus, sudah berarti. Kalau ada anggaran lebih, tambahkan sesuatu yang bisa dinikmati, seperti voucher atau waktu libur tambahan yang sudah disetujui HR. Kalau hadiahnya uang atau barang bernilai besar, tanyakan perlakuan pajaknya ke tim finance lebih dulu."
        ]
      },
      {
        "heading": "Kesalahan yang sering bikin suasana turun",
        "paragraphs": [],
        "bullets": [
          "Semua penghargaan ditumpuk di akhir acara, saat peserta sudah lelah dan mulai kembali ke kamar.",
          "Sambutan terlalu panjang sebelum makan malam dibuka.",
          "Pemenang dipanggil tanpa penjelasan, sehingga penonton tidak tahu apa yang sedang dirayakan.",
          "Kategori dibuat mendadak supaya semua orang kebagian, sampai penghargaannya kehilangan arti.",
          "Tidak ada gladi singkat antara MC, operator layar, dan panitia pembawa trofi."
        ]
      },
      {
        "heading": "Butuh panggung seperti apa?",
        "paragraphs": [
          "Untuk kelompok kecil, ruang makan villa dengan sound system yang jelas dan sudut foto yang rapi sudah cukup. Untuk rombongan besar, Anda butuh panggung, layar, dan pencahayaan supaya barisan belakang tetap merasa ikut. Di struktur harga kami, segmen awarding dengan panggung dan lighting mulai termasuk di tier Elevated.",
          "Kalau Anda sedang menyiapkan malam penghargaan di Bandung, kirim jumlah peserta, perkiraan jumlah pemenang, dan tanggalnya. Kami susun alur acara, kebutuhan teknis, dan pilihan venue dalam proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering tahunan dengan malam penghargaan sebagai puncak acara."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Gathering karyawan untuk apresiasi yang lebih akrab."
      },
      {
        "href": "/annual-meeting-organizer",
        "label": "Annual Meeting Organizer",
        "description": "Rapat tahunan dan malam penghargaan dalam satu rangkaian."
      }
    ],
    relatedSlugs: ["mc-outing-kantor-vendor-atau-internal", "doorprize-outing-kantor", "dokumentasi-event-kantor-employer-branding"],
  },

  "contoh-undangan-outing-kantor": {
    slug: "contoh-undangan-outing-kantor",
    title: "Contoh Undangan Outing Kantor untuk Karyawan",
    excerpt: "Undangan yang jelas mengurangi pertanyaan berulang di grup chat. Ini isi yang wajib ada, contoh undangan outing kantor siap salin untuk WhatsApp dan email, serta waktu yang pas untuk mengirimnya.",
    metaDescription: "Contoh undangan outing kantor siap salin untuk WhatsApp dan email, lengkap dengan info yang wajib ada dan waktu kirim supaya karyawan cepat konfirmasi.",
    category: "Tanya Jawab",
    tldr: [
      "Contoh undangan outing kantor yang baik menjawab lima hal: kapan, di mana, untuk apa, biaya siapa, dan harus konfirmasi ke mana.",
      "Cukup satu layar ponsel; detail rundown dan barang bawaan menyusul.",
      "Cantumkan batas konfirmasi dan satu nama kontak.",
      "Kirim tiga kali: ajakan awal, pengingat konfirmasi, dan info final."
    ],
    heroImage: IMAGES.packageGlamping,
    publishDate: "2027-01-01",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Undangan outing kantor tidak perlu desain rumit. Yang penting, setelah membacanya karyawan tahu kapan harus mengosongkan jadwal, apa yang ditanggung perusahaan, dan cara konfirmasi. Contoh undangan outing kantor di bawah ini bisa Anda salin, lalu ganti bagian dalam kurung siku."
        ]
      },
      {
        "heading": "Info yang wajib ada",
        "paragraphs": [],
        "bullets": [
          "Tanggal, jam kumpul, dan perkiraan jam pulang.",
          "Lokasi acara dan titik kumpul.",
          "Tujuan acara dalam satu kalimat.",
          "Apa yang ditanggung perusahaan, dan apa yang tidak.",
          "Batas konfirmasi, tautan formulir, dan nama kontak."
        ]
      },
      {
        "heading": "Contoh untuk grup WhatsApp",
        "paragraphs": [
          "Halo semuanya! Tahun ini kita outing bareng ke [lokasi], [hari, tanggal].",
          "Kumpul di [titik kumpul] jam [jam], perkiraan sampai kembali jam [jam]. Transportasi, makan, dan kegiatan ditanggung perusahaan.",
          "Mohon isi formulir ini paling lambat [tanggal]: [tautan]. Di sana ada kolom untuk ukuran kaos, pantangan makanan, dan kondisi kesehatan yang perlu kami tahu.",
          "Ada pertanyaan? Hubungi [nama] di [nomor]. Sampai ketemu!"
        ]
      },
      {
        "heading": "Contoh untuk email resmi",
        "paragraphs": [
          "Subjek: Undangan Outing [Nama Perusahaan] — [tanggal]",
          "Rekan-rekan, sebagai apresiasi atas kerja keras kita bersama, perusahaan mengadakan outing pada [hari, tanggal] di [lokasi]. Acara ini menjadi waktu untuk [tujuan acara].",
          "Mohon konfirmasi kehadiran melalui [tautan] sebelum [tanggal]. Bagi yang berhalangan atau membutuhkan pengaturan khusus, silakan hubungi [nama kontak] secara pribadi. Rundown dan daftar barang bawaan akan kami kirim satu minggu sebelum acara."
        ]
      },
      {
        "heading": "Kapan dikirim?",
        "paragraphs": [],
        "numbered": [
          "Ajakan awal: segera setelah tanggal dan venue terkunci, supaya karyawan bisa mengatur jadwal.",
          "Pengingat: beberapa hari sebelum batas konfirmasi, cukup ke yang belum mengisi.",
          "Info final: sekitar satu minggu sebelum acara, berisi rundown ringkas, titik kumpul, dan barang bawaan."
        ]
      },
      {
        "heading": "Kesalahan yang bikin sepi konfirmasi",
        "paragraphs": [],
        "bullets": [
          "Tidak menyebut siapa yang membayar.",
          "Nada yang terasa mengancam, misalnya 'wajib hadir tanpa alasan'.",
          "Meminta data kesehatan di grup terbuka. Pakai formulir yang hanya bisa dilihat panitia."
        ]
      },
      {
        "paragraphs": [
          "Belum punya tanggal dan venue untuk ditulis di undangan? Kirim perkiraan jumlah peserta dan bulan incaran Anda, kami siapkan pilihannya dalam proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Pilihan venue dan format outing yang siap diumumkan ke tim."
      },
      {
        "href": "/proposal/request",
        "label": "Request Proposal",
        "description": "Kirim brief singkat, proposal custom dalam 24 jam."
      }
    ],
    relatedSlugs: ["barang-bawaan-outing-kantor-bandung", "karyawan-tidak-mau-ikut-outing-kantor", "panitia-internal-outing-kantor"],
  },

  "team-building-tim-hybrid-remote": {
    slug: "team-building-tim-hybrid-remote",
    title: "Team Building Tim Hybrid & Remote: Format yang Pas",
    excerpt: "Tim yang biasanya ketemu lewat layar butuh team building yang berbeda. Ini cara merancang pertemuan tatap muka yang langsung terasa manfaatnya — dari pilihan format sampai menjaga momentum setelah pulang.",
    metaDescription: "Team building tim hybrid dan remote: pilihan format, aktivitas yang bikin kenal beneran, logistik peserta dari banyak kota, dan cara menjaga momentum.",
    category: "Program Design",
    tldr: [
      "Team building tim hybrid bukan soal games paling seru, tapi memanfaatkan momen langka saat semua orang akhirnya ada di satu ruangan.",
      "Pilih satu tujuan utama: saling kenal, memperbaiki cara kerja jarak jauh, atau merayakan pencapaian — jangan semuanya sekaligus.",
      "Campur 'orang kantor' dan 'orang remote' di setiap kelompok, dan sisakan waktu ngobrol bebas yang cukup.",
      "Pulang membawa satu hasil konkret, misalnya kesepakatan cara kerja tim, supaya pertemuannya terasa di hari kerja berikutnya."
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-12-14",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Team building tim hybrid punya tantangan yang tidak dimiliki tim yang tiap hari ketemu di kantor. Sebagian anggota sudah kerja bareng berbulan-bulan tapi baru kenal wajah dari kotak kecil di layar. Sebagian lain ke kantor hampir tiap hari dan sudah punya geng makan siang sendiri. Begitu mereka dikumpulkan di satu tempat, rancangan acaranya menentukan: apakah jarak itu mengecil, atau malah makin kelihatan.",
          "Kabar baiknya, tim hybrid dan remote biasanya justru paling antusias dengan pertemuan tatap muka — karena jarang. Tugas Anda adalah memastikan momen langka itu tidak habis untuk presentasi panjang."
        ]
      },
      {
        "heading": "Kenapa tim hybrid butuh desain yang berbeda",
        "paragraphs": [
          "Di tim yang selalu bertemu, team building sering berfungsi sebagai penyegaran. Di tim hybrid, fungsinya lebih mendasar: membangun rasa percaya yang sulit tumbuh lewat chat dan video call. Orang lebih mudah menafsirkan pesan singkat dengan positif kalau pernah tertawa bareng pengirimnya.",
          "Ada juga jebakan yang khas: kelompok yang sering ke kantor cenderung berkumpul dengan sesamanya, sementara anggota remote merasa seperti tamu. Kalau acara tidak sengaja mencampur mereka, team building malah mempertegas sekat."
        ]
      },
      {
        "heading": "Mulai dari satu tujuan utama",
        "paragraphs": [
          "Tanyakan ke pimpinan tim: kalau acara ini berhasil, apa yang berubah di hari kerja berikutnya? Jawabannya biasanya jatuh ke salah satu dari tiga ini."
        ],
        "bullets": [
          "Saling kenal — cocok untuk tim yang banyak anggota baru atau baru dibentuk. Porsi terbesar untuk aktivitas kelompok kecil dan waktu ngobrol.",
          "Memperbaiki cara kerja — cocok untuk tim yang sering salah paham soal prioritas, jam respons, atau pembagian tugas. Ada sesi kerja terfasilitasi.",
          "Merayakan — cocok setelah proyek besar atau akhir tahun. Fokus ke apresiasi, makan malam, dan pengalaman yang menyenangkan."
        ]
      },
      {
        "heading": "Tiga format yang sering dipakai",
        "paragraphs": [],
        "numbered": [
          "Meetup 1 hari di Bandung — cocok kalau sebagian besar anggota tinggal di Jabodetabek atau Bandung. Pagi aktivitas tim, siang sesi kerja singkat, sore ditutup dengan makan bersama.",
          "Onsite 2 hari 1 malam — pilihan paling seimbang untuk tim yang datang dari banyak kota. Hari pertama dimulai siang supaya peserta sempat tiba, malamnya keakraban, hari kedua sesi kerja dan aktivitas outdoor.",
          "Pemanasan virtual + satu pertemuan tatap muka — beberapa sesi online ringan dijalankan tim internal sebelum acara (misalnya perkenalan atau pembagian kelompok), lalu puncaknya bertemu langsung di Bandung."
        ]
      },
      {
        "heading": "Aktivitas yang bikin kenal beneran",
        "paragraphs": [
          "Untuk tim hybrid, aktivitas terbaik adalah yang memaksa orang ngobrol, bukan sekadar adu fisik. Beberapa yang biasanya berhasil:"
        ],
        "bullets": [
          "Kelompok campuran yang sudah diatur panitia: setiap kelompok berisi anggota remote dan anggota yang sering ke kantor, dari divisi berbeda.",
          "Sistem buddy: setiap anggota remote dipasangkan dengan satu rekan sejak kedatangan sampai pulang.",
          "Tantangan kolaboratif yang butuh pembagian peran — misalnya membangun sesuatu bersama atau memecahkan teka-teki berantai — lalu didebrief singkat.",
          "Sesi cerita: tiap orang membawa satu foto meja kerjanya di rumah atau di kota asalnya. Ringan, tapi membuka percakapan.",
          "Sesi foto profil baru untuk aplikasi chat kantor. Kedengarannya sepele, tapi foto yang akrab membuat video call berikutnya terasa lebih dekat."
        ]
      },
      {
        "heading": "Hasil konkret: kesepakatan cara kerja tim",
        "paragraphs": [
          "Sisihkan satu sesi untuk menyusun kesepakatan cara kerja (working agreement). Topiknya praktis: kapan pakai chat dan kapan langsung call, jam berapa pesan boleh dibalas besok, bagaimana menandai hal yang mendesak, dan seberapa sering tim bertemu tatap muka.",
          "Sesi ini paling efektif dipandu fasilitator netral, bukan atasan langsung, supaya semua orang berani bicara. Hasilnya ditulis di satu halaman dan dibagikan sebelum semua orang pulang."
        ]
      },
      {
        "heading": "Logistik khusus untuk peserta dari banyak kota",
        "paragraphs": [
          "Peserta yang datang dari kota berbeda berarti jadwal tiba berbeda. Jangan taruh sesi penting di jam kedatangan; isi dengan registrasi santai dan makan siang. Tentukan titik penjemputan yang jelas — bandara, stasiun, atau titik kumpul di Jakarta — dan satu orang yang memegang daftar kedatangan.",
          "Bahas juga dari awal siapa yang menanggung biaya perjalanan ke Bandung, karena ini sering jadi pertanyaan peserta remote. Kalau ada yang tidak bisa hadir, siapkan cara agar mereka tetap merasa diikutkan, misalnya kiriman paket kecil atau rekaman pesan pimpinan."
        ]
      },
      {
        "heading": "Checklist persiapan",
        "paragraphs": [],
        "numbered": [
          "Sepakati satu tujuan utama dengan pimpinan tim.",
          "Tentukan format dan tanggal yang masuk akal untuk peserta dari kota terjauh.",
          "Kumpulkan data kedatangan, kebutuhan makan, dan kebutuhan khusus lewat satu formulir.",
          "Susun kelompok campuran dan pasangan buddy sebelum hari H.",
          "Batasi presentasi; prioritaskan aktivitas kelompok kecil dan waktu ngobrol bebas.",
          "Jadwalkan satu sesi kesepakatan cara kerja dengan fasilitator.",
          "Siapkan rencana tindak lanjut sebelum acara selesai."
        ]
      },
      {
        "heading": "Menjaga momentum setelah pulang",
        "paragraphs": [
          "Energi setelah bertemu langsung biasanya turun dalam beberapa minggu kalau tidak dirawat. Bagikan foto acara di kanal tim, tempel kesepakatan cara kerja di tempat yang mudah dilihat, dan jadwalkan satu sesi singkat untuk mengecek apakah kesepakatan itu dijalankan. Ritual kecil yang rutin — misalnya obrolan santai mingguan tanpa agenda — membantu rasa dekat bertahan sampai pertemuan berikutnya.",
          "Sedang merancang pertemuan tim hybrid atau remote di Bandung? Ceritakan jumlah peserta, kota asal mereka, dan tujuan utamanya. Kami kirim usulan format dan proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Aktivitas tim terfasilitasi untuk tim yang jarang bertemu langsung."
      },
      {
        "href": "/company-retreat-bandung",
        "label": "Company Retreat Bandung",
        "description": "Format menginap untuk tim yang datang dari banyak kota."
      },
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Meetup 1 hari di Bandung untuk tim Jabodetabek."
      }
    ],
    relatedSlugs: ["games-team-building-indoor", "karyawan-tidak-mau-ikut-outing-kantor", "raker-dan-outing-kantor-digabung"],
  },

  "pembagian-kamar-outing-kantor": {
    slug: "pembagian-kamar-outing-kantor",
    title: "Pembagian Kamar Outing Kantor Menginap, Gimana Adilnya?",
    excerpt: "Urusan siapa sekamar dengan siapa sering bikin panitia pusing. Ini aturan dasar pembagian kamar, pilihan metodenya, dan tips supaya tidak ada drama di hari H.",
    metaDescription: "Pembagian kamar outing kantor menginap: aturan dasar, pilih sendiri atau diacak, kamar untuk pimpinan, kebutuhan khusus, dan tips menyusun rooming list.",
    category: "Tanya Jawab",
    tldr: [
      "Tetapkan aturan pembagian kamar sejak pendaftaran, bukan menjelang berangkat.",
      "Aturan dasar: sekamar dengan sesama jenis kelamin, kecuali pasangan suami-istri yang sama-sama peserta.",
      "Pilih metodenya: peserta memilih teman sekamar, diacak lintas divisi, atau campuran keduanya.",
      "Tanyakan kebutuhan khusus lewat formulir dan tunjuk satu PIC untuk urusan tukar kamar."
    ],
    heroImage: IMAGES.packageExecutiveOffsite,
    publishDate: "2026-12-15",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Pembagian kamar outing kantor terasa adil kalau aturannya jelas dan diumumkan sejak awal. Masalah biasanya muncul bukan karena aturannya buruk, tapi karena aturannya baru diputuskan H-2 dan setiap orang punya ekspektasi sendiri."
        ]
      },
      {
        "heading": "Aturan dasar yang umum dipakai",
        "paragraphs": [],
        "bullets": [
          "Satu kamar diisi sesama jenis kelamin, kecuali pasangan suami-istri yang keduanya peserta.",
          "Jumlah orang per kamar mengikuti tipe kamar dan kapasitas tempat tidur — jangan memaksakan extra bed tanpa persetujuan venue.",
          "Kebijakan kamar untuk pimpinan (misalnya kamar sendiri untuk direksi) sebaiknya diputuskan dan dikomunikasikan terbuka, bukan diam-diam."
        ]
      },
      {
        "heading": "Tiga cara membagi kamar",
        "paragraphs": [],
        "numbered": [
          "Pilih sendiri — peserta menulis nama teman sekamar di formulir. Paling nyaman, tapi peserta baru atau yang pendiam bisa kesulitan mencari pasangan.",
          "Diacak lintas divisi — mendukung tujuan bonding, tapi beri tahu sejak awal supaya tidak ada yang kaget.",
          "Campuran — peserta boleh memilih satu teman, sisanya diatur panitia. Biasanya paling diterima."
        ]
      },
      {
        "heading": "Kebutuhan khusus yang perlu ditanyakan",
        "paragraphs": [
          "Tambahkan satu pertanyaan terbuka di formulir pendaftaran: ada kebutuhan khusus soal kamar? Jawaban yang sering muncul antara lain ibu menyusui yang butuh privasi, peserta dengan kondisi kesehatan tertentu, kesulitan naik tangga, atau peserta yang sadar dirinya mendengkur keras. Jawaban ini cukup diketahui panitia inti, tidak perlu diumumkan."
        ]
      },
      {
        "heading": "Kalau menginap di villa",
        "paragraphs": [
          "Kamar villa jarang seragam — ada kamar utama dengan kamar mandi dalam, ada kamar kecil yang berbagi kamar mandi. Supaya tidak ada yang merasa dianaktirikan, umumkan aturan pembagiannya: misalnya kamar terbaik untuk peserta tertentu yang disepakati, atau diundi secara terbuka."
        ]
      },
      {
        "heading": "Tips menyusun rooming list",
        "paragraphs": [],
        "bullets": [
          "Kumpulkan data kamar bersamaan dengan pendaftaran peserta.",
          "Kirim rooming list final ke venue sesuai tenggat yang mereka minta.",
          "Bagikan daftar kamar ke peserta sebelum berangkat supaya check-in cepat.",
          "Tunjuk satu PIC untuk permintaan tukar kamar; tukar kamar tanpa koordinasi bikin daftar kunci kacau."
        ]
      },
      {
        "paragraphs": [
          "Butuh bantuan menyusun rooming list atau memilih villa dengan komposisi kamar yang pas? Kirim jumlah peserta dan komposisinya — kami siapkan usulan venue dan proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/villa-gathering-bandung",
        "label": "Villa Gathering Bandung",
        "description": "Villa untuk gathering menginap dengan komposisi kamar yang sesuai tim."
      },
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering 2 hari 1 malam, termasuk pengaturan rooming list."
      }
    ],
    relatedSlugs: ["checklist-villa-gathering-kantor", "panitia-internal-outing-kantor", "jumlah-peserta-outing-berubah-setelah-dp"],
  },

  "menu-outing-kantor-vegetarian-alergi": {
    slug: "menu-outing-kantor-vegetarian-alergi",
    title: "Ada Peserta Vegetarian atau Alergi, Menu Outing Gimana?",
    excerpt: "Satu peserta vegetarian dan satu yang alergi kacang bisa bikin panitia deg-degan saat makan siang. Ini cara mengatur menu outing kantor supaya semua orang makan dengan tenang.",
    metaDescription: "Mengatur menu outing kantor untuk peserta vegetarian, vegan, dan alergi makanan: cara mendata, brief ke katering, label buffet, dan antisipasi di lokasi.",
    category: "Tanya Jawab",
    tldr: [
      "Data kebutuhan makan sejak formulir pendaftaran: vegetarian, vegan, alergi apa, dan pantangan lain.",
      "Serahkan daftarnya ke katering lengkap dengan nama peserta, bukan cuma jumlah.",
      "Peserta vegetarian butuh lauk utama sendiri, bukan sekadar sayur dari menu biasa.",
      "Untuk alergi berat, minta porsi terpisah atas nama peserta dan pastikan PIC tahu obat yang dibawa."
    ],
    heroImage: IMAGES.caseStudyExecutive,
    publishDate: "2026-12-16",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Bisa diatur, asal didata sejak awal. Menu outing kantor untuk peserta vegetarian atau yang punya alergi bukan hal rumit bagi katering yang berpengalaman — yang sering bermasalah justru datanya datang terlambat, tidak lengkap, atau hilang di tengah jalan antara HR, panitia, dan katering."
        ]
      },
      {
        "heading": "Langkah mengaturnya",
        "paragraphs": [],
        "numbered": [
          "Tambahkan pertanyaan kebutuhan makan di formulir pendaftaran: vegetarian, vegan, alergi (sebutkan bahan), dan pantangan lain.",
          "Rekap per nama, lalu kirim ke vendor atau katering bersama daftar peserta final.",
          "Minta katering mengonfirmasi menu pengganti secara tertulis sebelum hari H.",
          "Di lokasi, minta label nama hidangan di meja buffet, terutama yang mengandung kacang, seafood, susu, atau telur.",
          "Briefing satu PIC panitia yang memegang daftar peserta dengan alergi dan tahu siapa yang membawa obat pribadi."
        ]
      },
      {
        "heading": "Peserta vegetarian dan vegan",
        "paragraphs": [
          "Kesalahan paling umum: peserta vegetarian hanya kebagian nasi dan sayur dari menu buffet biasa. Minta katering menyiapkan lauk utama vegetarian, misalnya olahan tahu, tempe, atau jamur. Untuk peserta vegan, tegaskan juga soal telur, susu, dan kaldu hewani yang sering tersembunyi di bumbu."
        ]
      },
      {
        "heading": "Peserta dengan alergi makanan",
        "paragraphs": [
          "Untuk alergi ringan, label buffet biasanya cukup. Untuk alergi berat, mintalah porsi terpisah yang disiapkan atas nama peserta dan diantar langsung, bukan diambil dari buffet. Tanyakan juga ke katering soal risiko kontaminasi silang, misalnya minyak goreng yang dipakai bersama. Peserta tetap disarankan membawa obat pribadinya, dan panitia sebaiknya tahu lokasi fasilitas kesehatan terdekat dari venue."
        ]
      },
      {
        "heading": "Jangan lupa snack dan acara malam",
        "paragraphs": [
          "Perhatian sering hanya tertuju ke makan siang. Padahal coffee break, snack di bus, dan BBQ malam juga perlu versi pengganti. Untuk BBQ, siapkan pilihan sayur atau jagung bakar dan gunakan alat panggang terpisah untuk menu vegetarian. Kalau ada peserta yang membatasi gula, sediakan minuman tanpa gula di setiap sesi.",
          "Soal makanan halal dan waktu ibadah, kami sudah membahasnya di artikel outing kantor ramah muslim."
        ]
      },
      {
        "paragraphs": [
          "Punya peserta dengan kebutuhan makan beragam? Sertakan saja di brief Anda — kami teruskan ke katering dan cantumkan menu penggantinya di proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing kantor dengan pengaturan menu sesuai kebutuhan peserta."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Gathering karyawan skala besar, termasuk koordinasi katering."
      }
    ],
    relatedSlugs: ["outing-kantor-ramah-muslim", "yang-termasuk-paket-outing-kantor", "peserta-outing-tidak-kuat-aktivitas-fisik"],
  },

  "transportasi-rombongan-jakarta-bandung": {
    slug: "transportasi-rombongan-jakarta-bandung",
    title: "Transportasi Rombongan Jakarta–Bandung: Bus, Elf, Kereta?",
    excerpt: "Membawa satu kantor dari Jakarta ke Bandung bisa dengan bus pariwisata, Elf atau minibus, atau kereta. Ini kelebihan, kekurangan, dan cara memilih transportasi rombongan yang paling cocok untuk acara Anda.",
    metaDescription: "Transportasi rombongan Jakarta–Bandung untuk outing kantor: bus, Elf/minibus, atau kereta? Kelebihan, kekurangan, cara memilih, dan checklist perjalanan.",
    category: "Planning Guide",
    tldr: [
      "Bus pariwisata paling praktis untuk rombongan besar: berangkat dari kantor, langsung ke venue, dan bisa dipakai selama acara.",
      "Elf atau minibus cocok untuk rombongan kecil, tim eksekutif, atau venue dengan akses jalan sempit.",
      "Kereta membuat waktu tempuh lebih bisa diprediksi, tapi tetap butuh jemputan dari stasiun ke venue.",
      "Kombinasi sering jadi jawaban terbaik — dan apa pun pilihannya, tunjuk koordinator di setiap kendaraan."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2026-12-17",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Transportasi rombongan Jakarta–Bandung adalah bagian outing kantor yang paling sering diremehkan, padahal di situlah hari peserta dimulai dan diakhiri. Perjalanan yang molor atau bikin mabuk bisa menghabiskan energi sebelum acara dimulai. Sebaliknya, perjalanan yang lancar membuat peserta tiba di venue dalam mood yang bagus.",
          "Pilihannya pada dasarnya tiga: bus pariwisata, Elf atau minibus, dan kereta. Tidak ada yang selalu paling benar — semuanya tergantung jumlah peserta, lokasi venue, jadwal, dan anggaran."
        ]
      },
      {
        "heading": "Bus pariwisata: andalan rombongan besar",
        "paragraphs": [
          "Bus adalah pilihan paling umum untuk outing kantor. Peserta berkumpul di kantor, berangkat bersama, dan turun langsung di venue. Bus juga bisa dipakai untuk perpindahan antar-lokasi selama acara, dan bagasi yang banyak tidak jadi masalah. Perjalanannya sendiri bisa jadi bagian acara: games ringan, karaoke, atau perkenalan kelompok.",
          "Kekurangannya, bus tetap bergantung pada kondisi jalan tol dan jalan menuju venue. Akhir pekan dan musim libur bisa membuat perjalanan jauh lebih lama dari rencana. Selain itu, tidak semua venue di dataran tinggi Bandung bisa dimasuki bus besar — beberapa punya akses sempit atau menanjak sehingga peserta perlu pindah ke kendaraan yang lebih kecil di titik tertentu. Ini wajib dicek sebelum memesan."
        ]
      },
      {
        "heading": "Elf, Hiace, dan minibus: lincah untuk grup kecil",
        "paragraphs": [
          "Untuk rombongan kecil, tim manajemen, atau venue dengan jalan sempit, kendaraan seperti Elf, Hiace, atau minibus lebih fleksibel. Kendaraan kecil juga lebih mudah menyesuaikan titik jemput yang berbeda-beda.",
          "Kalau rombongannya besar, menggunakan banyak kendaraan kecil berarti konvoi yang lebih panjang dan koordinasi yang lebih rumit — lebih banyak sopir, lebih banyak titik yang bisa terpisah. Untuk tim eksekutif yang ingin perjalanan lebih nyaman dan privat, kendaraan premium sering jadi pilihan."
        ]
      },
      {
        "heading": "Kereta: waktu tempuh lebih bisa diprediksi",
        "paragraphs": [
          "Ada dua jenis layanan kereta Jakarta–Bandung: kereta cepat Whoosh yang berangkat dari Stasiun Halim, dan kereta reguler seperti Argo Parahyangan dari Gambir. Kelebihan utamanya, perjalanan tidak terpengaruh macet tol, sehingga jadwal acara lebih aman.",
          "Tapi stasiun bukan venue. Peserta tetap perlu dijemput dari stasiun di Bandung ke lokasi acara, dan dari kantor masing-masing ke stasiun di Jakarta. Tiket rombongan perlu dipesan jauh hari, terutama di musim libur, dan kursi bisa terpencar di beberapa gerbong. Bagasi besar dan perlengkapan acara juga sebaiknya dikirim terpisah."
        ]
      },
      {
        "heading": "Cara memilih dengan cepat",
        "paragraphs": [],
        "bullets": [
          "Pilih bus kalau rombongan besar, titik kumpul satu, venue bisa dimasuki bus, dan bus dibutuhkan juga selama acara.",
          "Pilih Elf atau minibus kalau rombongan kecil, titik jemput berbeda-beda, atau akses venue sempit.",
          "Pilih kereta kalau jadwal acara ketat, banyak peserta tidak suka perjalanan darat panjang, dan ada jemputan yang siap di stasiun Bandung.",
          "Pilih kombinasi kalau kebutuhannya campur — misalnya peserta naik kereta, sementara panitia dan perlengkapan berangkat lebih dulu dengan mobil."
        ]
      },
      {
        "heading": "Tips perjalanan rombongan yang lancar",
        "paragraphs": [
          "Apa pun moda yang dipilih, perjalanan rombongan butuh penanggung jawab yang jelas. Beberapa kebiasaan yang membuat perjalanan aman dan tidak bikin stres:"
        ],
        "numbered": [
          "Berangkat pagi dan hindari jam padat serta awal musim libur panjang.",
          "Tunjuk satu koordinator per kendaraan atau per gerbong yang memegang daftar penumpang dan nomor telepon peserta.",
          "Lakukan absensi sebelum berangkat, setelah setiap pemberhentian, dan sebelum perjalanan pulang.",
          "Rencanakan satu pemberhentian di rest area untuk toilet dan peregangan.",
          "Sediakan air minum, snack, kantong plastik, dan obat antimabuk di setiap kendaraan.",
          "Sepakati batas waktu menunggu peserta yang terlambat dan umumkan sejak awal.",
          "Simpan nomor sopir dan koordinator di satu grup chat panitia."
        ]
      },
      {
        "heading": "Yang perlu ditanyakan ke penyedia transport",
        "paragraphs": [],
        "bullets": [
          "Kondisi dan usia armada, serta dokumen kelaikan kendaraan (seperti KIR) yang masih berlaku.",
          "Apakah sopir sudah mengenal rute ke venue, termasuk jalan alternatif saat macet.",
          "Pengaturan sopir untuk perjalanan pulang-pergi di hari yang sama, supaya sopir tidak kelelahan.",
          "Biaya tambahan yang mungkin muncul: tol, parkir, makan sopir, atau lembur kalau acara molor.",
          "Kendaraan pengganti kalau ada armada yang bermasalah di jalan."
        ]
      },
      {
        "heading": "Pertanyaan yang sering muncul",
        "paragraphs": [],
        "bullets": [
          "Bolehkah peserta membawa kendaraan pribadi? Boleh, tapi absensi dan jadwal jadi lebih sulit dikontrol. Kalau diizinkan, minta mereka tetap lapor ke koordinator saat tiba dan saat pulang, dan pastikan venue punya parkir yang cukup.",
          "Perlu kendaraan standby di venue? Untuk acara menginap, satu kendaraan kecil yang siaga berguna untuk keperluan darurat, misalnya mengantar peserta yang sakit ke fasilitas kesehatan.",
          "Bagaimana dengan peserta dari kota lain? Tambahkan titik jemput di stasiun atau bandara, dan jadwalkan penjemputan sesuai jam tiba mereka."
        ]
      },
      {
        "heading": "Masukkan ke rundown, bukan hanya ke anggaran",
        "paragraphs": [
          "Transportasi sering dianggap urusan logistik terpisah, padahal sangat memengaruhi rundown. Beri buffer waktu untuk perjalanan berangkat, jangan menaruh sesi pembuka yang penting tepat di jam perkiraan tiba, dan tentukan jam pulang yang realistis supaya peserta sampai rumah tidak terlalu larut.",
          "Di proposal kami, transportasi lokal di Bandung umumnya sudah termasuk, sedangkan transportasi Jakarta–Bandung pulang-pergi biasanya dihitung terpisah sesuai moda yang dipilih. Ceritakan jumlah peserta, titik berangkat, dan venue incaran Anda — kami bantu bandingkan pilihannya dalam proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/corporate-outing-bandung",
        "label": "Corporate Outing Bandung",
        "description": "Outing perusahaan dari Jakarta ke Bandung, lengkap dengan pengaturan transport."
      },
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing 1 hari atau menginap dengan rundown yang memperhitungkan perjalanan."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Aktivitas tim di Bandung untuk rombongan dari luar kota."
      }
    ],
    relatedSlugs: ["outing-kantor-hari-kerja-atau-akhir-pekan", "outing-kantor-dibagi-beberapa-batch", "checklist-villa-gathering-kantor"],
  },

  "doorprize-outing-kantor": {
    slug: "doorprize-outing-kantor",
    title: "Doorprize Outing Kantor: Perlu Berapa dan Hadiah Apa?",
    excerpt: "Doorprize bukan kewajiban, tapi sering jadi alasan peserta bertahan sampai acara selesai. Ini cara menentukan jumlah hadiah, mekanisme undian yang adil, dan ide hadiah yang tidak membosankan.",
    metaDescription: "Doorprize outing kantor: perlu atau tidak, cara menentukan jumlah hadiah, mekanisme undian yang adil, waktu pembagian, dan ide hadiah yang disukai peserta.",
    category: "Tanya Jawab",
    tldr: [
      "Doorprize outing kantor tidak wajib, tapi efektif menjaga energi dan membuat peserta bertahan sampai penutupan.",
      "Tentukan jumlah dari anggaran: kombinasi beberapa hadiah utama yang berkesan dan banyak hadiah kecil biasanya terasa paling adil.",
      "Undi pakai nomor registrasi atau undian digital, dan umumkan aturannya sebelum diundi.",
      "Bagikan bertahap sepanjang acara, simpan hadiah utama untuk penutupan."
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-12-18",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Doorprize outing kantor tidak wajib, tapi hampir selalu disukai. Selain bikin seru, doorprize punya fungsi praktis: peserta datang tepat waktu untuk registrasi dan tidak pulang duluan sebelum acara ditutup. Kuncinya ada di jumlah yang masuk akal dan aturan yang transparan."
        ]
      },
      {
        "heading": "Perlu berapa hadiah?",
        "paragraphs": [
          "Tidak ada angka baku. Mulai dari anggaran yang tersedia, lalu bagi menjadi dua kelompok: beberapa hadiah utama yang benar-benar diincar, dan banyak hadiah kecil supaya peluang menang terasa nyata. Satu hadiah mahal untuk ratusan peserta biasanya kurang seru dibanding banyak hadiah sedang yang sering diumumkan."
        ]
      },
      {
        "heading": "Mekanisme undian yang adil",
        "paragraphs": [],
        "numbered": [
          "Gunakan nomor registrasi atau gelang peserta sebagai kupon — sekaligus mendorong semua orang registrasi.",
          "Pakai undian digital di layar supaya semua orang melihat prosesnya langsung.",
          "Umumkan aturan sebelum mulai: pemenang harus hadir saat namanya dipanggil, satu orang satu hadiah.",
          "Putuskan apakah panitia dan pimpinan ikut diundi. Banyak perusahaan memilih tidak, supaya tidak muncul kesan 'orang dalam'.",
          "Catat pemenang dan hadiahnya untuk laporan acara."
        ]
      },
      {
        "heading": "Kapan dibagikan",
        "paragraphs": [
          "Sebar doorprize kecil di beberapa jeda: setelah makan siang, saat coffee break, atau di sela malam keakraban. Hadiah utama disimpan untuk penutupan, supaya peserta tetap tinggal sampai foto bersama dan sambutan terakhir."
        ]
      },
      {
        "heading": "Ide hadiah yang disukai",
        "paragraphs": [],
        "bullets": [
          "Voucher belanja atau e-wallet — praktis dan tidak perlu dibawa pulang.",
          "Gadget kecil yang berguna sehari-hari, seperti earphone atau power bank.",
          "Pengalaman: voucher menginap, makan malam, atau spa.",
          "Tambahan cuti atau kerja dari rumah — cek dulu kebijakan HR sebelum dijanjikan.",
          "Produk lokal Bandung, dari kopi sampai kerajinan, sebagai hadiah kecil yang khas."
        ]
      },
      {
        "paragraphs": [
          "Hindari hadiah yang terlalu besar untuk dibawa pulang dengan bus. MC yang berpengalaman bisa membuat sesi undian jadi seru tanpa memakan waktu. Kami biasa mengatur sesi doorprize sebagai bagian rundown — kirim brief acara Anda, kami siapkan alurnya di proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Gathering karyawan lengkap dengan MC, undian, dan hiburan."
      },
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering perusahaan dengan rundown yang menjaga energi sampai akhir."
      }
    ],
    relatedSlugs: ["mc-outing-kantor-vendor-atau-internal", "kaos-seragam-outing-kantor", "games-team-building-indoor"],
  },

  "5-pillar-corporate-outing-design": {
    slug: "5-pillar-corporate-outing-design",
    title:
      "5-Pillar Corporate Outing Design™ — Framework dari 400+ Events",
    excerpt:
      "Methodology yang kami pakai untuk design corporate outing yang outcome-driven, bukan generic. 5 pilar — Objective, Audience, Venue, Activity, Measurement.",
    metaDescription:
      "5-Pillar Corporate Outing Design framework — methodology untuk corporate event yang outcome-driven. Dari 400+ events delivered oleh TourBandung Corporate.",
    category: "Methodology",
    tldr: [
      "Generic corporate outing fail karena tidak start dari objective. 70% perusahaan book vendor tanpa clear goal definition.",
      "5-Pillar framework: Objective → Audience → Venue & Logistics → Activity Architecture → Outcome Measurement. Sequential, bukan parallel.",
      "Pillar 1 (Objective) adalah yang paling underrated. Tanpa clear objective, 4 pillar lain jadi opinion.",
      "Pillar 5 (Measurement) adalah yang paling sering di-skip. Tanpa measurement, susah justify investment ke management.",
    ],
    heroImage: IMAGES.heroMain,
    publishDate: "2026-05-10",
    readTimeMin: 9,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Setelah deliver 400+ corporate events sejak 2018, kami notice pattern jelas: event yang outcome-nya impactful selalu di-design dari objective dulu — bukan dari venue, activity, atau budget. Event yang generic dan forgettable, selalu start dari pertanyaan salah: 'Mau outing dimana?' atau 'Activity apa yang seru?'",
          "Framework yang kami pakai untuk men-translate brief client jadi corporate event yang impactful — 5-Pillar Corporate Outing Design™. Sequential framework, bukan parallel. Setiap pillar adalah prerequisite untuk pillar berikutnya.",
        ],
      },
      {
        heading: "Pillar 1: Objective Alignment",
        paragraphs: [
          "Pertanyaan terbalik: apa team outcome yang mau dicapai? Bukan 'kita mau outing tanggal X', tapi 'kita butuh tim X melakukan Y dalam waktu Z'. Outcome bisa bonding pasca-merger, engagement boost, cultural reinforcement, strategic alignment, atau leadership development — masing-masing demand format yang berbeda.",
          "Dari 400+ event, kami consistently see: tim yang sebelum event punya specific articulated objective, post-event engagement score-nya naik signifikan dan retention impact bertahan 6+ bulan. Tim yang event-nya generic ('refresh + bonding casual'), impact rata-rata cuma 2-4 minggu.",
        ],
        callout: {
          label: "Insight",
          text: "70% perusahaan yang kami brief pertama kali tidak punya specific objective. Brief mereka 'we want outing' atau 'team need bonding'. Sebelum kami design, harus brief intensif 60-90 menit untuk articulate objective real.",
        },
      },
      {
        heading: "Pillar 2: Audience Mapping",
        paragraphs: [
          "Setelah objective clear, baru analisis audience. Demografi (umur range, gender mix, generational split), fitness/mobility level, religion + dietary needs, cultural diversity, dan first-timer vs repeat outing experience.",
          "Cross-generational outing demand parallel activity tracks (Gen-Z prefer high-energy + photo moments, Gen-X prefer pragmatic + comfort). First-timer outdoor demand Tier 1 Light activity dengan modification option. Religious mix demand parallel F&B station + prayer time accommodation.",
        ],
      },
      {
        heading: "Pillar 3: Venue & Logistics Curation",
        paragraphs: [
          "Venue di-pick berdasarkan objective + audience. Bonding intimate → villa private. Premium awarding → hotel ballroom premium. Adventure outbound → outdoor camp. Strategic retreat → eco-lodge atau private heritage villa.",
          "Logistics: pax capacity, dietary feasibility, accessibility (wheelchair, mobility-impaired), parking + transport logistics, medical proximity, dan safety standards. Untuk grup 200+ pax, multi-venue cluster setup adalah default.",
        ],
        bullets: [
          "Lembang area — accessible, premium villa density tinggi, ideal untuk 50-300 pax",
          "Ciwidey — adventure + glamping, lebih remote, ideal untuk team bonding deep",
          "Pangalengan — quiet, scenic, ideal untuk retreat reflektif",
          "Bandung kota — accessibility-first untuk hybrid event + MICE",
        ],
      },
      {
        heading: "Pillar 4: Activity Architecture",
        paragraphs: [
          "Activity di-frame untuk hit specific team outcome — bukan random fun. Activity mix di-design untuk balance energy curve (tidak boleh back-to-back high intensity), accommodate audience diversity, dan deliver shared moments yang memorable.",
          "Methodology framework yang kami pakai: Tuckman model untuk team development arc, DiSC profile untuk personality awareness session, Belbin team roles untuk role optimization. Pilihan framework di-match dengan goal dan team maturity level.",
        ],
      },
      {
        heading: "Pillar 5: Outcome Measurement",
        paragraphs: [
          "Pillar paling sering di-skip — dan paling impactful. Tanpa measurement, susah justify investment ke management dan susah improve next event.",
          "Framework standar yang kami integrate: (1) Pre-event baseline survey (engagement score, communication index, retention intent). (2) Post-event survey 1 minggu setelahnya. (3) Long-term retention check 6 bulan kemudian. Compare delta antara peserta vs non-peserta = data yang bisa di-translate ke financial outcome.",
        ],
        callout: {
          label: "Example",
          text: "Untuk 100 peserta event, kalau attrition reduction 10% × salary Rp 8 jt × 9 bulan turnover cost = Rp 720 jt retention saving. Event budget Rp 250 jt = ROI 2.9x. Itu angka yang CFO bisa relate.",
        },
      },
      {
        heading: "Sequential, bukan parallel",
        paragraphs: [
          "Implementasi framework ini sequential. Tidak bisa skip pillar 1 dan langsung ke pillar 3 (venue). Tidak bisa design activity (pillar 4) tanpa tahu objective dan audience. Sequential discipline ini yang membedakan vendor specialist dari travel agent retail yang nyambi corporate.",
          "Untuk perusahaan yang serius pertimbangin corporate outing sebagai strategic investment (bukan annual ritual generic), framework ini adalah starting point. Brief tim Anda lewat 5 pillar — apa objective, siapa audience, kenapa venue X, kenapa activity Y, bagaimana measurement-nya.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Apply 5-pillar framework ke outing kantor — dari planning hingga eksekusi." },
      { href: "/team-building-bandung", label: "Team Building Bandung", description: "Program team building dengan methodology outcome-driven untuk tim Anda." },
      { href: "/executive-offsite-bandung", label: "Executive Offsite Bandung", description: "Framework 5-pillar untuk C-suite strategic session yang high-impact." },
    ],
    relatedSlugs: ["bandung-outing-tier-system", "justify-outing-budget-to-finance"],
    howTo: {
      name: "Cara Menerapkan 5-Pillar Corporate Outing Design™",
      description: "Framework sequential untuk merancang corporate outing yang outcome-driven — dari objective hingga measurement.",
      steps: [
        { name: "Tentukan Objective", text: "Artikulasikan team outcome spesifik yang ingin dicapai: bonding pasca-merger, engagement boost, cultural reinforcement, strategic alignment, atau leadership development. Hindari objective generik seperti 'refreshing' atau 'bonding casual'." },
        { name: "Peta Audience", text: "Analisis demografi peserta: umur range, generational split, fitness level, kebutuhan dietary dan religi, serta pengalaman outing sebelumnya. Cross-generational group butuh parallel activity track." },
        { name: "Kurasi Venue & Logistik", text: "Pilih venue berdasarkan objective dan audience — bukan harga. Bonding intimate: villa private. Award night premium: hotel ballroom. Adventure outbound: outdoor camp. Pastikan kapasitas, aksesibilitas, dan kedekatan layanan medis terpenuhi." },
        { name: "Rancang Activity Architecture", text: "Frame setiap activity untuk hit specific team outcome. Desain energy curve yang seimbang (tidak back-to-back high intensity). Gunakan framework Tuckman, DiSC, atau Belbin yang sesuai goal dan maturitas tim." },
        { name: "Tetapkan Outcome Measurement", text: "Kirim pre-event baseline survey (eNPS, retention intent, communication index) 1 minggu sebelum event. Ulangi 1 minggu setelah event. Track attrition peserta vs non-peserta 6 bulan kemudian untuk membuktikan ROI ke Finance." },
      ],
    },
  },

  "bandung-outing-tier-system": {
    slug: "bandung-outing-tier-system",
    title: "Bandung Outing Tier System™ (BOTS) — 4 Tier Pricing & Quality",
    excerpt:
      "Framework klasifikasi corporate outing di Bandung dengan 4 tier: Foundation, Elevated, Signature, Bespoke. Investment range, vendor capability, dan use case per tier.",
    metaDescription:
      "Bandung Outing Tier System (BOTS) — framework pricing & quality classification untuk corporate outing di Bandung. 4 tier dengan investment range jelas.",
    category: "Framework",
    tldr: [
      "Corporate outing market Bandung tidak transparent soal tier. Vendor advertise 'paket murah' tanpa context — bandingin 'paket murah' yang Rp 1 jt/pax vs 'paket murah' yang Rp 2 jt/pax susah.",
      "BOTS adalah 4-tier classification kami: Foundation (Rp 1.5-2.5 jt/pax), Elevated (Rp 2.5-4.5 jt/pax), Signature (Rp 4.5-7 jt/pax), Bespoke (Rp 7 jt+/pax).",
      "Bukan tier = lebih baik. Tier yang fit kebutuhan = optimal. Foundation cocok untuk quarterly bonding 30-80 pax. Bespoke untuk C-suite offsite 8-15 pax.",
    ],
    heroImage: IMAGES.packageGlamping,
    publishDate: "2026-05-08",
    readTimeMin: 7,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Pertanyaan paling sering kami terima dari HR pertama kali: 'Berapa biaya outing kantor di Bandung?' Jawaban honest: tergantung. Tergantung apa? Tergantung tier. Tier apa? Itulah yang BOTS clarify.",
          "Bandung Outing Tier System (BOTS) adalah framework klasifikasi yang kami develop dari 400+ events delivered. 4 tier yang reflect different combinations of venue quality, activity sophistication, dan service level. Each tier punya use case yang specific.",
        ],
      },
      {
        heading: "Tier 1: Foundation (Rp 1.5–2.5 jt/pax)",
        paragraphs: [
          "Entry-level corporate outing dengan kualitas tetap baik. Venue: standard villa atau resort mid-tier. F&B: Indonesian buffet quality, dietary accommodation basic. Activity: outbound Tier 1 Light atau bonding informal. Facilitator: senior planner internal (bukan certified coach).",
          "Best for: quarterly bonding 30-80 pax, departmental outing, refresh casual. Cocok untuk perusahaan yang budget-conscious tapi tidak mau kompromi safety atau service.",
        ],
      },
      {
        heading: "Tier 2: Elevated (Rp 2.5–4.5 jt/pax)",
        paragraphs: [
          "Sweet spot untuk most annual outing. Venue: premium villa atau resort 4-star dengan ballroom kalau perlu. F&B: 50/50 buffet + plating premium untuk gala dinner. Activity: outbond Tier 2 Medium atau hybrid format dengan facilitator certified untuk team building.",
          "Best for: annual employee gathering 100-300 pax, team building cohort, mid-size company outing. Tier paling sering kami deliver — 60% dari portfolio kami di tier ini.",
        ],
      },
      {
        heading: "Tier 3: Signature (Rp 4.5–7 jt/pax)",
        paragraphs: [
          "Premium tier untuk marquee event. Venue: hotel bintang 5 atau heritage villa premium. F&B: fine-dining set menu atau live cooking buffet. Activity: bespoke design dengan facilitator senior + AV production untuk awarding night. Photo + video professional documentation full coverage.",
          "Best for: annual gala dinner premium, anniversary milestone (10+ tahun), post-IPO celebration, marquee leadership cohort.",
        ],
      },
      {
        heading: "Tier 4: Bespoke (Rp 7 jt+/pax)",
        paragraphs: [
          "Fully custom premium experience. Venue: private mountain estate, heritage villa exclusive, atau international destination. Service: dedicated concierge, customized everything (menu, decor, branding). Facilitator: certified executive coach senior (ICF MCC), strategy consultant level McKinsey/BCG alumni.",
          "Best for: C-suite executive offsite, founders ritual annual, M&A integration retreat. Smaller scale (5-25 pax), highly substantive substansi.",
        ],
        callout: {
          label: "Insight",
          text: "Tier choice harus di-base pada use case, bukan budget ceiling. Beberapa client kami memilih Tier 2 untuk 300 pax annual gathering dan Tier 4 untuk 8 pax founders ritual — total spend mereka untuk tahun itu Rp 900 juta dengan 2 event yang impact-nya complementary.",
        },
      },
      {
        heading: "Cara apply BOTS ke decision Anda",
        paragraphs: [
          "Brief tim Anda lewat 4 pertanyaan: (1) Apa use case event ini — bonding casual, annual celebration, strategic work, atau leadership development? (2) Berapa pax? (3) Bagaimana perceived value yang kami mau project ke peserta? (4) Apa budget total yang available?",
          "Match jawaban ini ke tier. Tier yang fit, bukan tier yang highest, adalah pilihan optimal. Vendor profesional akan honest soal tier yang fit kebutuhan Anda — kalau vendor selalu push tier tertinggi tanpa diagnosis, that's a red flag.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Pilih tier yang tepat untuk outing kantor — Foundation hingga Bespoke." },
      { href: "/executive-offsite-bandung", label: "Executive Offsite Bandung", description: "Tier 4 Bespoke: pilihan optimal untuk C-suite offsite 8-25 pax." },
      { href: "/company-retreat-bandung", label: "Company Retreat Bandung", description: "Tier 3–4 untuk multi-day strategic retreat dengan premium venue." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "justify-outing-budget-to-finance"],
    howTo: {
      name: "Cara Memilih Tier Corporate Outing yang Tepat dengan BOTS",
      description: "4 langkah untuk menentukan tier corporate outing Bandung yang optimal berdasarkan use case, skala, dan investment yang tersedia.",
      steps: [
        { name: "Identifikasi Use Case Event", text: "Tentukan kategori event: bonding casual (quarterly refresh), annual celebration, strategic work session, atau leadership development. Setiap use case punya tier yang ideal — Foundation untuk casual, Bespoke untuk leadership development intensif." },
        { name: "Hitung Jumlah Peserta", text: "Pax count sangat mempengaruhi tier realistis. Foundation (30–80 pax), Elevated (100–300 pax), Signature (50–200 pax untuk marquee event), Bespoke (5–25 pax). Grup 300+ pax butuh multi-venue setup yang hanya tersedia di Elevated ke atas." },
        { name: "Tentukan Perceived Value yang Ingin Diproyeksikan", text: "Tanyakan: apa sinyal yang ingin dikirim ke peserta? Annual gathering yang ingin proyeksikan 'company is growing premium' butuh minimal Tier 2 Elevated. C-suite offsite yang perlu privasi dan eksklusivitas butuh Tier 4 Bespoke." },
        { name: "Match ke Tier dan Alokasikan Budget", text: "Cocokkan tiga jawaban di atas ke tier yang fit. Foundation: Rp 1.5–2.5 jt/pax. Elevated: Rp 2.5–4.5 jt/pax. Signature: Rp 4.5–7 jt/pax. Bespoke: Rp 7 jt+/pax. Tier yang fit kebutuhan — bukan tier tertinggi — adalah pilihan optimal." },
      ],
    },
  },

  "justify-outing-budget-to-finance": {
    slug: "justify-outing-budget-to-finance",
    title: "Cara Justify Budget Outing ke Finance — ROI Framework untuk HR",
    excerpt:
      "HR sering struggle convince CFO untuk approve outing budget. Framework di artikel ini translate engagement outcome ke financial impact yang Finance team bisa relate.",
    metaDescription:
      "ROI framework untuk justify corporate outing budget ke CFO/Finance team. Translate engagement + retention outcome ke financial saving. Untuk HR Indonesia.",
    category: "HR Tactics",
    tldr: [
      "Finance team challenge budget outing karena no hard number — beda dengan marketing yang bisa show CAC/LTV.",
      "Framework: retention saving = attrition reduction × salary × turnover multiplier. Untuk 100 peserta event, typical saving Rp 700jt+ dari attrition reduction.",
      "Pre-event baseline + post-event measurement + 6-month retention check = data points yang bisa di-translate.",
      "Bonus: productivity improvement, internal referral rate, dan employee referral cost saving juga measurable kalau perlu push harder.",
    ],
    heroImage: IMAGES.caseStudyExecutive,
    publishDate: "2026-05-05",
    readTimeMin: 8,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Conversation paling sering kami dengar dari HR Manager: 'Kami sudah lock vendor, budget Rp 300 juta untuk 100 pax, tapi Finance push back. Mereka minta justify ROI.' Pertanyaan reasonable dari Finance perspective — budget itu bisa untuk hire 1 employee tambahan, atau spent di tools, atau diversify ke training program.",
          "Framework di artikel ini adalah yang kami share ke client kami untuk help mereka win Finance approval. Bukan magic — sequential measurement methodology yang translate intangible engagement outcome ke financial impact.",
        ],
      },
      {
        heading: "Step 1: Pre-event baseline survey",
        paragraphs: [
          "1 minggu sebelum event, kirim 10 pertanyaan ke peserta. Engagement score (eNPS), retention intent ('how likely you'd stay 12 months from now'), communication quality, leadership trust, role clarity, manager relationship.",
          "Hasil baseline ini critical — tanpa baseline, susah claim improvement post-event. Pre-event survey takes 5 minutes per peserta. 70%+ response rate normal kalau di-communicate properly.",
        ],
      },
      {
        heading: "Step 2: Post-event survey (1 minggu setelahnya)",
        paragraphs: [
          "Repeat 10 pertanyaan baseline + 5 reflection question specific event. Compare delta — typical improvement 15-30% pada engagement metric, 10-20% pada retention intent.",
          "Sample data dari 100 peserta event: eNPS naik dari 32 ke 58 (+26 points), retention intent 'definitely stay 12 mo' naik dari 62% ke 81% (+19 percentage points). Numbers yang bisa di-screenshot dan share ke Finance.",
        ],
      },
      {
        heading: "Step 3: Long-term retention check (6 bulan setelahnya)",
        paragraphs: [
          "Track voluntary attrition: peserta event vs non-peserta dalam role/department serupa. Untuk structured event, peserta event attrition turun 5-15% vs non-peserta dalam 6-12 bulan setelahnya.",
          "Catatan penting: retention saving adalah lagging indicator. Tidak bisa show pre-event. Tapi setelah event ke-2 atau ke-3, Anda punya track record yang konkret untuk justify subsequent budgets.",
        ],
      },
      {
        heading: "Step 4: Translate ke financial outcome",
        paragraphs: [
          "Formula sederhana: Retention saving = Attrition reduction × Salary × Turnover multiplier.",
          "Variable: Attrition reduction (5-15% based on event measurement). Salary (use average rolling salary per peserta). Turnover multiplier (industry standard 6-9 bulan salary untuk replace + ramp up new employee).",
        ],
        callout: {
          label: "Example calculation",
          text: "Event budget Rp 250 jt untuk 100 peserta. Attrition reduction 10% × 10 person × salary Rp 8 jt × 9 bulan turnover cost = Rp 720 juta retention saving. ROI = 720/250 = 2.9x. Itu angka yang concrete untuk Finance.",
        },
      },
      {
        heading: "Bonus: 3 additional impact yang juga measurable",
        paragraphs: [
          "Productivity improvement — measure project completion rate post-event vs pre-event baseline. Engagement boost typically correlate dengan 8-15% productivity improvement bertahan 3-6 bulan.",
          "Internal referral rate — engaged employee 4x lebih likely refer talent ke perusahaan. Saving on recruitment cost: avg Rp 25-50 jt per hire dari headhunter, vs referral bonus Rp 5-10 jt.",
          "Cross-team collaboration frequency — HR-measurable via project tagging. Engagement boost typically correlate dengan 20-30% improvement dalam cross-team initiative count.",
        ],
      },
      {
        heading: "Tips comms ke Finance",
        paragraphs: [
          "Frame budget request sebagai investment, bukan expense. Show baseline data + improvement target + measurement plan. Set explicit success criteria yang Finance bisa hold Anda accountable.",
          "Setelah event 1, share post-event report ke Finance head — bukan untuk brag, tapi build credibility untuk subsequent requests. Kalau dilakukan consistent, eventually Finance jadi advocate Anda untuk event budget (mereka punya data untuk justify ke CEO).",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Hitung ROI outing kantor dengan breakdown budget per pax yang transparan." },
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Annual gathering dengan post-event report lengkap — data siap untuk Finance." },
      { href: "/team-building-bandung", label: "Team Building Bandung", description: "Program team building dengan measurement framework pre & post event." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "cross-generational-team-building"],
  },

  "cross-generational-team-building": {
    slug: "cross-generational-team-building",
    title: "Cross-Generational Team Building: Gen-Z, Millennial, Gen-X",
    excerpt:
      "Workforce Indonesia sekarang mix 3 generasi. One-size-fits-all team building fail untuk semua. Framework design yang accommodate dan engage cross-generational.",
    metaDescription:
      "Framework team building untuk cross-generational workforce Indonesia (Gen-Z, Millennial, Gen-X). Parallel activity tracks, accommodate preferences berbeda.",
    category: "Team Design",
    tldr: [
      "3 generasi di workforce punya preferences sangat berbeda — Gen-Z prefer choice + photo moments, Millennial prefer experiential bonding, Gen-X prefer pragmatic + comfort.",
      "Single-stream team building fail untuk cross-generational. Solution: parallel activity tracks dimana peserta self-select.",
      "Mix tracks: high-energy outbound, reflective workshop, cultural session. Cross-mingling natural di lunch atau closing.",
    ],
    heroImage: IMAGES.caseStudyTeamBuilding,
    publishDate: "2026-05-03",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Generic team building di Indonesia masih default ke single-stream agenda — semua peserta lakukan activity yang sama, di waktu yang sama. Format ini works untuk era ketika workforce homogen. Sekarang? Workforce Indonesia mix 3 generasi yang punya preferences fundamentally berbeda.",
        ],
      },
      {
        heading: "Mapping the 3 generations",
        paragraphs: [
          "Gen-Z (born 1997+): grew up dengan smartphone dan social media. Prefer short blocks (max 60-90 min), high choice/variety, content yang photo-able. Avoid: long mandatory sessions, top-down talks, no autonomy.",
          "Millennial (born 1981-1996): generation yang most receptive to experiential bonding. Prefer meaningful, optional reflective time, premium quality. Avoid: forced fun, generic templates, infantilizing activity.",
          "Gen-X (born 1965-1980): pragmatic, outcome-driven, less performative. Prefer comfort, family-inclusive optional, dan less excessive performance demand. Avoid: late-night party, excessive social media expectation.",
        ],
      },
      {
        heading: "Design solution: parallel activity tracks",
        paragraphs: [
          "Format yang kami consistently rekomendasi untuk cross-generational team: Day 2 morning split jadi 3 simultaneous activity tracks — peserta self-select. Tracks:",
        ],
        numbered: [
          "Track A — High-Energy Outbound. Outbound Tier 2 (paintball, high ropes, ATV). Cocok Gen-Z + younger Millennial.",
          "Track B — Reflective Workshop. Cultural session (batik, angklung) atau strategic workshop. Cocok older Millennial + Gen-X.",
          "Track C — Bonding-Focused. Cooking competition, photo quest, atau low-impact games. Cocok mixed-age + family-inclusive.",
        ],
      },
      {
        heading: "Cross-mingling naturally di non-track time",
        paragraphs: [
          "Lunch + dinner = cross-track mingling. Hot drink station 24/7 (untuk informal small group conversation). Bonfire circle malam (all-track participation tapi optional). Result: deep bonding di track-nya masing-masing PLUS cross-track interaction natural.",
        ],
      },
      {
        heading: "Common mistakes yang harus dihindari",
        paragraphs: [
          "Force participation di high-intensity activity untuk Gen-X. Equivalent untuk Gen-Z: force long lecture-style content. Result: engagement turun, perception 'team building generic kaya' menguat.",
        ],
        bullets: [
          "Tidak buat opt-out mechanism — peserta yang punya physical limitation atau preference berbeda harus bisa opt-out tanpa stigma",
          "Single-stream 8 jam — engagement drop drastis setelah jam ke-4 untuk semua generation",
          "Forced fun — activity yang terasa 'mandatory enthusiasm' lebih hurt dari benefit",
          "Generic photo posting expectation — Gen-Z love sharing tapi mereka curate. Gen-X biasanya enggan",
        ],
      },
      {
        heading: "Cara apply untuk next team event Anda",
        paragraphs: [
          "Survey pre-event simple — 3 pertanyaan: physical activity preference (low/medium/high), prefer reflective vs energetic, family-inclusive event? Dari hasil ini, balance track allocation dan komunikasikan dengan jelas pre-event apa yang akan terjadi.",
          "Cross-generational design adalah investment kecil di planning yang berdampak besar di outcome. Most company yang implementasi ini consistently lihat engagement metric improvement 15-25% vs single-stream format mereka sebelumnya.",
        ],
      },
    ],
    internalLinks: [
      { href: "/team-building-bandung", label: "Team Building Bandung", description: "Program team building untuk lintas generasi — Gen-Z, Millennial, Gen-X dalam satu format." },
      { href: "/employee-gathering-bandung", label: "Employee Gathering Bandung", description: "Gathering inklusif yang accommodate semua profil demografis karyawan." },
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Outing dengan parallel activity track untuk cross-generational team." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "post-merger-cultural-bonding"],
  },

  "post-merger-cultural-bonding": {
    slug: "post-merger-cultural-bonding",
    title: "Post-Merger Cultural Bonding: 3-Day Integration Playbook",
    excerpt:
      "Post-merger atau acquisition demand cultural integration yang cepat. Tanpa structured intervention, friksi early signal jadi attrition risk. 3-day playbook dari 8+ post-merger events.",
    metaDescription:
      "Playbook untuk post-merger cultural integration via 3-day corporate event. Dari 8+ post-merger events yang kami handle untuk tech, banking, dan FMCG.",
    category: "Strategic Event",
    tldr: [
      "Post-merger / acquisition adalah moment paling fragile dalam company culture. Tanpa intervention deliberate, friksi early signal jadi attrition risk.",
      "3-day playbook: Day 1 cultural exchange (curiosity-driven), Day 2 alignment work (parallel strategy session), Day 3 commitment + celebration.",
      "Key principle: tidak boleh dominasi salah satu side. Awarding cross-team, F&B mix dari kedua side, dan leadership message harus reflect gabungan.",
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-04-30",
    readTimeMin: 8,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Dari 8 post-merger / acquisition integration events yang kami handle dalam 4 tahun terakhir, pattern paling consistent: company yang sukses integrate culturally selalu invest dalam structured intervention dalam 30-90 hari setelah deal close. Yang gagal? Mereka assume cultural integration akan happen organically.",
          "Spoiler: organic culture integration biasanya bias ke side yang lebih dominant (parent company atau larger team). Acquired team merasa identity-nya hilang. Result: attrition risk tinggi dalam 12-18 bulan post-deal — exactly what M&A is supposed to avoid.",
        ],
      },
      {
        heading: "Day 1: Cultural Exchange (Curiosity-Driven)",
        paragraphs: [
          "Goal: peserta dari dua side meet, get curious tentang each other, set tone bahwa kedua culture valued. Bukan workshop, bukan strategy work — pure exposure + curiosity.",
        ],
        numbered: [
          "Arrival + welcome session dengan video founder kedua side sharing visi gabungan. Bukan corporate spin — authentic vulnerability.",
          "Cultural exchange activity: peserta dipasangkan cross-team untuk 30-min casual conversation dengan prompt cards (e.g. 'what's a tradition in your previous company you'd miss?').",
          "Welcome dinner outdoor dengan booth makanan khas dari masing-masing kota / kantor asal. Symbolic gesture — both cultures di-acknowledge.",
          "Bonfire storytelling circle: peserta share moments yang shaped career mereka. Cross-team listening = empathy building natural.",
        ],
      },
      {
        heading: "Day 2: Alignment Work (Parallel Strategy Tracks)",
        paragraphs: [
          "Goal: dari empathy ke action. Cross-team work session dimana peserta dari dua side collaborate concretely.",
        ],
        numbered: [
          "Parallel strategy tracks per fungsi (Engineering, Product, Sales, Operations) — 3 jam working session. Each track mixed leadership dari kedua side untuk facilitate.",
          "Lunch + small group discussion (4 group of 6, randomly mixed).",
          "Olympic outbond multi-station — team baru cross-original-company. Forced cross-team mixing dalam low-stakes context.",
          "Closing reflection circle: 'what surprised you positively about the other side today?'",
        ],
      },
      {
        heading: "Day 3: Commitment + Celebration",
        paragraphs: [
          "Goal: lock the new culture publicly + celebrate the integration milestone.",
        ],
        numbered: [
          "Morning recap session — share what was learned from Day 1-2.",
          "Awarding cross-team. Kategori dirancang yang inclusive (e.g. 'Best Collaborator', 'Cultural Ambassador'). Awardee dipilih dari both sides.",
          "Closing CEO address — commit pada gabungan culture, bukan dominasi salah satu side. Public commitment matters.",
          "Group photo + departure.",
        ],
      },
      {
        heading: "Key principles yang non-negotiable",
        paragraphs: [
          "Pertama: tidak boleh dominasi salah satu side. F&B mix dari kedua side, awarding kategori inclusive, leadership message reflect gabungan.",
          "Kedua: psychological safety paramount. Day 1 set ground rules — semua opinions valid, perspectives berbeda di-honor.",
          "Ketiga: capture moments. Photographer + videographer profesional untuk hari memorable. Material untuk subsequent internal storytelling yang lock cultural narrative.",
        ],
        callout: {
          label: "Real outcome example",
          text: "Tech unicorn post-acquisition 800 pax (kami handle Q3 2024). Post-event survey: 95% peserta vote 'best company event' tahun itu. 6-month retention check: voluntary attrition di acquired team turun 40% vs pre-merger trajectory. Cross-team collaboration project initiation naik 28% dalam 3 bulan.",
        },
      },
      {
        heading: "When to do this — timing matters",
        paragraphs: [
          "Sweet spot: 30-90 hari setelah deal close. Sebelum 30 hari, operational integration masih chaos — peserta tidak punya bandwidth untuk cultural work. Setelah 90 hari, friksi early signal sudah jadi resistance entrenched — much harder to address.",
        ],
      },
    ],
    internalLinks: [
      { href: "/team-building-bandung", label: "Team Building Bandung", description: "Program cultural integration post-merger dengan certified facilitator dan Tuckman framework." },
      { href: "/company-retreat-bandung", label: "Company Retreat Bandung", description: "Multi-day immersive retreat untuk alignment pasca-merger dalam setting terpencil." },
      { href: "/executive-offsite-bandung", label: "Executive Offsite Bandung", description: "C-suite alignment session pasca-merger — discreet, NDA-ready, strategic facilitator." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "cross-generational-team-building"],
  },

  "force-majeure-contingency-corporate-outing": {
    slug: "force-majeure-contingency-corporate-outing",
    title: "Force Majeure & Contingency Planning untuk Corporate Outing Bandung",
    excerpt:
      "Hujan ekstrem, longsor, akses jalan tertutup, atau insiden medis — apa yang terjadi kalau worst case happen di tengah event lo? Framework risk tiering + contingency plan dari 400+ events.",
    metaDescription:
      "Framework force majeure + contingency planning untuk corporate outing Bandung. Risk register, backup indoor plan, evacuation protocol, insurance coverage breakdown.",
    category: "Risk Management",
    tldr: [
      "Bandung & Jawa Barat punya risk profile spesifik: hujan ekstrem Oktober–April, longsor di jalur Lembang/Ciwidey, kabut tebal di Pangalengan, dan area-area remote yang medical evacuation 45+ menit.",
      "Risk tiering 3 level: Likely (rain, traffic delay) — plan indoor backup mandatory. Moderate (sakit peserta, jadwal molor) — protokol standar. Rare-but-critical (kecelakaan, force majeure) — full evacuation + insurance.",
      "Setiap event 7Summits di-attach risk register + RS partner contact + crisis comm template. Bukan add-on premium — included di setiap tier.",
    ],
    heroImage: IMAGES.heroMain,
    publishDate: "2026-05-10",
    readTimeMin: 9,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Pertanyaan yang HR jarang tanya pre-kontrak, tapi paling regret kalau tidak tanya: \"Kalau hujan deras pas Day 2 morning outbound, plan B apa?\" Vendor yang jawab \"don't worry, nanti kita atur\" — itu red flag besar. Vendor specialist punya contingency plan terdokumentasi sebelum kontrak ditandatangan.",
          "Setelah 400+ event di Jawa Barat, kami consolidate framework risk management 3-tier yang jadi default semua engagement. Bukan dijual sebagai \"premium add-on\" — risk management adalah baseline.",
        ],
      },
      {
        heading: "Risk profile Bandung & Jawa Barat",
        paragraphs: [
          "Konteks geografis: Bandung & sekitarnya adalah dataran tinggi dengan beberapa karakteristik risk-specific yang harus di-plan, bukan di-deny.",
        ],
        bullets: [
          "Musim hujan Oktober–April: probabilitas hujan deras di Lembang/Ciwidey 60–80% setiap sore. Bukan \"mungkin hujan\" — \"hampir pasti hujan\"",
          "Jalur Lembang & Ciwidey: longsor occasional di musim hujan, akses bisa terputus 6–24 jam",
          "Pangalengan & area selatan: kabut tebal pagi (jarak pandang 5–20m), berpengaruh ke jadwal outdoor & transportasi",
          "Area remote (Cikidang, Rancabali): RS terdekat 30–45 menit. Untuk activity Tier 2 (high ropes, paintball, ATV), medical proximity adalah faktor venue selection",
        ],
      },
      {
        heading: "Tier 1: Likely risks — mandatory mitigation",
        paragraphs: [
          "Risk yang probabilitas terjadi >30% setiap event. Bukan \"if\", tapi \"when\". Mitigasi di-build-in ke design.",
        ],
        numbered: [
          "Hujan deras → setiap outdoor activity HARUS punya indoor backup version yang testable. Outbound games → indoor team building. BBQ dinner → ballroom dinner. Bonfire → indoor reflection circle. Non-negotiable.",
          "Traffic Jakarta–Bandung Friday & Sunday → ETA dengan buffer +90 menit. Plan tidak boleh assume \"normal traffic\".",
          "Jadwal molor → buffer 30 menit di transition antar activity. Compressed schedule yang back-to-back = recipe untuk crisis di hari-H.",
          "Peserta yang fatigue overload → break + opt-out station tersedia di setiap activity. Tidak ada peer pressure.",
        ],
        callout: {
          label: "Red flag",
          text: "Vendor yang quote outing 2D1N dengan 8+ activity slot tanpa rest buffer — itu unrealistic. Hampir pasti molor & burn-out peserta di Day 2 sore.",
        },
      },
      {
        heading: "Tier 2: Moderate risks — protokol standar",
        paragraphs: [
          "Probabilitas 5–20% per event. Tidak setiap event terjadi, tapi cukup sering sehingga harus punya protokol siap-pakai.",
        ],
        bullets: [
          "Peserta sakit (mual, demam, alergi makanan): first aid kit di setiap venue, P3K-certified field crew, kontak RS partner sudah pre-confirmed",
          "Vendor lokal terlambat / no-show (catering, MC, equipment): backup vendor stand-by, contract clause yang ada penalty + SLA",
          "Peserta hilang (di area outdoor luas, terutama di kawasan hutan): protokol headcount per activity, system buddy, radio communication untuk field crew",
          "Equipment failure (sound system mati, generator down): backup equipment on-site untuk event >100 pax",
        ],
      },
      {
        heading: "Tier 3: Rare-but-critical — full evacuation protocol",
        paragraphs: [
          "Probabilitas <2% per event, tapi impact maksimum kalau terjadi. Untuk Tier 3, ada full evacuation protocol + insurance + crisis comm template yang sudah di-test.",
        ],
        bullets: [
          "Kecelakaan peserta (cedera serius di outbound, jatuh dari high ropes): evacuation ke RS partner dalam <30 menit, tim P3K + ambulance stand-by untuk Tier 2 activity, asuransi event coverage Rp 100–500 jt per peserta",
          "Force majeure (gempa, longsor besar, banjir bandang): protokol evacuate ke titik kumpul pre-designated, koordinasi BPBD lokal, akomodasi alternative di Bandung kota",
          "Insiden keamanan (kecelakaan transportasi grup, kebakaran venue): contingency hotel kontrak emergency di Bandung kota, transport backup, asuransi perjalanan grup",
        ],
        callout: {
          label: "Crisis comm",
          text: "Setiap event punya pre-drafted crisis comm: SMS/WA template ke emergency contact, statement internal untuk management, dan briefing untuk peserta yang tidak terdampak. Bukan improvisasi di tengah krisis.",
        },
      },
      {
        heading: "Insurance: apa yang biasanya tidak di-cover",
        paragraphs: [
          "Insurance event = umumnya cover personal accident + medical untuk peserta. Yang sering tidak di-cover & harus di-cek explicitly:",
        ],
        bullets: [
          "Activity high-risk yang tidak di-declare upfront (extreme outbound, paragliding, scuba) — biasanya excluded",
          "Pre-existing medical condition peserta — perlu disclosure dan rider tambahan",
          "Force majeure act of God (gempa, gunung meletus) — kebanyakan polis exclude, perlu coverage khusus",
          "Loss/damage of personal belongings peserta — biasanya tidak di-cover, harus claim ke asuransi peserta sendiri",
        ],
      },
      {
        heading: "Cara HR validasi risk readiness vendor",
        paragraphs: [
          "Sebelum tandatangan kontrak, minta 4 dokumen ini ke vendor. Vendor yang serius akan kasih dalam 24 jam. Vendor yang generic akan stall atau kasih boilerplate generic.",
        ],
        numbered: [
          "Risk register event lo specific — bukan template universal. Harus mention venue & activity yang akan di-eksekusi.",
          "RS partner list per area + estimated evac time. Untuk area remote, ini bukan optional.",
          "Indoor backup plan terdokumentasi untuk setiap outdoor activity, lengkap dengan venue alternate.",
          "Insurance policy summary + coverage limit per peserta. Pastikan amount cukup vs salary band peserta lo.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Vendor outing dengan risk register & safety SOP terdokumentasi — siap untuk procurement." },
      { href: "/event-organizer-corporate-bandung", label: "EO Corporate Bandung", description: "Event organizer dengan protokol force majeure dan contingency plan tersertifikasi." },
      { href: "/b2b-corporate-event-specialist-bandung", label: "B2B Event Specialist", description: "7 kriteria vendor B2B termasuk verifikasi risk management dan liability coverage." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "indoor-vs-outdoor-corporate-outing"],
  },

  "indoor-vs-outdoor-corporate-outing": {
    slug: "indoor-vs-outdoor-corporate-outing",
    title: "Indoor vs Outdoor Corporate Outing: Decision Framework",
    excerpt:
      "Kapan indoor lebih tepat dari outdoor? Bukan soal musim atau preference saja — bergantung objective, audience profile, dan risk tolerance. Framework decision dari 400+ events.",
    metaDescription:
      "Framework decision indoor vs outdoor corporate outing Bandung. 6 faktor decision: objective, audience fitness, weather window, budget, brand image, risk tolerance.",
    category: "Format Design",
    tldr: [
      "Indoor vs outdoor bukan soal preference HR — soal fit dengan objective + audience + risk profile.",
      "6 faktor decision: objective type, audience fitness mix, weather window, budget tier, brand image, risk tolerance.",
      "Hybrid (mixed indoor-outdoor 70:30 atau 30:70) seringkali optimal untuk grup 80+ pax — accommodate diversity tanpa kompromi outcome.",
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-05-09",
    readTimeMin: 7,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Pertanyaan default HR di briefing pertama: \"Mendingan indoor atau outdoor ya?\" Jawaban honest: tergantung 6 faktor. Indoor cocok untuk objective tertentu, outdoor untuk objective lain. Hybrid seringkali optimal untuk grup besar dengan diversity audience.",
          "Framework decision yang kami pakai bukan vote preference HR — sequential check 6 faktor yang ujung-nya menghasilkan rekomendasi defensible.",
        ],
      },
      {
        heading: "Faktor 1: Objective type",
        paragraphs: [
          "Outdoor unggul untuk: bonding deep, ice-breaking untuk team baru, energy reset post-burnout, leadership challenge. Outdoor inherently demand collaboration + adaptasi — outcome bonding lebih dalam.",
          "Indoor unggul untuk: strategic alignment, training/upskilling, awarding & celebration, hybrid working session, multi-stakeholder formal meeting. Indoor kontrol environment 100% — focus tidak teralihkan oleh cuaca.",
        ],
        callout: {
          label: "Rule of thumb",
          text: "Bonding/emotional outcome → outdoor lean. Cognitive/strategic outcome → indoor lean. Hybrid outcome → mix dengan ratio sesuai weight objective.",
        },
      },
      {
        heading: "Faktor 2: Audience fitness mix",
        paragraphs: [
          "Audience yang 30%+ punya mobility/fitness limitation (umur 45+, pregnant peserta, recent recovery, disability) → pure outdoor adventure jadi exclusion problem. Solusi: indoor primary + optional outdoor track untuk yang interested.",
          "Audience predominantly muda + fit + first-timer outdoor → outdoor lean, dengan moderation activity Tier 1 (light). Audience executive (umur 40+, mostly desk-bound) → indoor primary dengan light outdoor element (jalan santai, cooking).",
        ],
      },
      {
        heading: "Faktor 3: Weather window",
        paragraphs: [
          "Bandung musim hujan (Oktober–April): probabilitas hujan sore >60%. Outdoor afternoon activity = risk indoor backup hampir pasti aktif. Plan ya indoor-primary atau scheduled morning untuk outdoor.",
          "Musim kemarau (Mei–September): outdoor full-day feasible. Tapi suhu Bandung kota bisa 32°C+ midday — outdoor heavy di siang hari demand canopy + hydration station.",
          "Untuk event yang scheduled fixed (annual gathering biasanya Desember atau awal tahun), check probabilitas musim. Tidak masuk akal force outdoor di puncak musim hujan.",
        ],
      },
      {
        heading: "Faktor 4: Budget tier",
        paragraphs: [
          "Foundation tier (Rp 1.5–2.5 jt/pax): outdoor base camp setting jauh lebih affordable dari hotel/ballroom rental. Outdoor lean.",
          "Elevated (Rp 2.5–4.5 jt/pax): hybrid feasible. Indoor di hotel/resort + outdoor activity di venue terdekat.",
          "Signature (Rp 4.5–7 jt/pax): premium indoor di hotel berbintang + curated outdoor experience. Hybrid 50:50 atau 70:30 (indoor lean untuk brand image).",
          "Bespoke (Rp 7 jt+/pax) executive offsite: indoor private heritage villa atau premium eco-lodge. Outdoor element optional & curated (nature walk, sunrise photography).",
        ],
      },
      {
        heading: "Faktor 5: Brand image & corporate culture",
        paragraphs: [
          "Brand premium banking, consulting, tech enterprise → ekspektasi peserta indoor refined. Outdoor adventure heavy bisa under-deliver perception.",
          "Brand startup, lifestyle, FMCG youth-targeted → outdoor adventure heavy align dengan brand energy. Indoor formal terasa stiff.",
          "Brand industrial, manufacturing, logistic → mixed reception. Older workforce prefer indoor comfort, younger workforce open ke outdoor.",
        ],
        callout: {
          label: "Insight",
          text: "Brand image bukan tentang \"yang penting peserta happy\" — tentang reinforcement nilai brand internal. Outing yang mismatch brand justru terasa awkward & costly.",
        },
      },
      {
        heading: "Faktor 6: Risk tolerance & insurance",
        paragraphs: [
          "Outdoor adventure (Tier 2 activity: high ropes, paintball, rafting) demand insurance coverage tinggi + waiver explicit. Untuk perusahaan dengan risk tolerance konservatif (regulated industry: banking, healthcare), indoor lean atau outdoor Tier 1 (light) saja.",
          "Indoor pure: insurance baseline cukup, waiver standar. Trade-off: kurang \"memorable\" untuk peserta younger generation yang expect Instagram-able moment.",
        ],
      },
      {
        heading: "Hybrid 70:30 atau 30:70: format optimal untuk grup besar",
        paragraphs: [
          "Untuk grup 80+ pax dengan audience diversity tinggi, hybrid jadi default rekomendasi:",
        ],
        numbered: [
          "Hybrid 70:30 (indoor-heavy): Day 1 strategic + awarding di ballroom, Day 2 morning outdoor activity (terbuka opt-out), Day 2 sore networking + closing indoor.",
          "Hybrid 30:70 (outdoor-heavy): Day 1 ice-breaking + outbound, Day 1 malam bonfire reflection circle, Day 2 morning workshop indoor, Day 2 sore farewell + photo.",
        ],
      },
      {
        heading: "Cara apply decision framework untuk next event",
        paragraphs: [
          "Step-by-step: (1) Articulate objective primary + secondary. (2) Audit audience fitness & mobility profile via survey 3-pertanyaan. (3) Check weather window event date. (4) Confirm budget tier. (5) Validate brand image fit. (6) Set risk tolerance threshold.",
          "Hasil 6 faktor ini = rekomendasi indoor/outdoor/hybrid dengan ratio defensible. Bukan opinion HR, bukan template generic — keputusan data-driven.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Indoor & outdoor outing dengan venue fleksibel — ballroom hingga private villa Lembang." },
      { href: "/outbound-perusahaan-bandung", label: "Outbound Perusahaan Bandung", description: "Program outdoor adventure dengan safety-certified instructor untuk tim Anda." },
      { href: "/villa-gathering-bandung", label: "Villa Gathering Bandung", description: "Gathering di villa private — semi-outdoor dengan privasi penuh." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "force-majeure-contingency-corporate-outing", "corporate-outing-theme-selection"],
  },

  "corporate-outing-theme-selection": {
    slug: "corporate-outing-theme-selection",
    title: "Corporate Outing Theme Selection: Avoiding Cringe, Hitting Brand",
    excerpt:
      "Tema generic kaya \"Bali Vibes\" atau \"Olympic Games\" sudah expired. Framework theme selection yang align dengan brand, objective, dan audience — dari 400+ events delivered.",
    metaDescription:
      "Framework pemilihan tema corporate outing yang relevant ke brand & objective. 4 jenis tema: narrative, aesthetic, mission, cultural. Plus 5 tema yang harus dihindari di 2026.",
    category: "Program Design",
    tldr: [
      "Tema generic (\"Bali Vibes\", \"Hawaiian Beach\", \"Olympic Games\") sudah expired — peserta perceive sebagai effort minimal vendor.",
      "4 kategori tema yang masih relevan 2026: narrative-driven, aesthetic-curated, mission-based, cultural-rooted.",
      "Tema yang work = align dengan brand identity + reinforce objective event + accommodate audience demographic. Bukan tema cantik di Pinterest yang ditempel ke event.",
    ],
    heroImage: IMAGES.packageGlamping,
    publishDate: "2026-05-07",
    readTimeMin: 8,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "\"Mau tema apa?\" — pertanyaan klasik yang HR sering tidak punya jawaban kuat. Default jadinya tema generic dari Pinterest atau katalog vendor: Bali Vibes, Hawaiian Beach, Olympic Games, Casino Night, Masquerade Ball. Di 2026, tema-tema ini sudah saturated dan perceive peserta sebagai \"effort minimal vendor\".",
          "Tema yang berhasil punya 3 karakteristik: (1) align dengan brand identity perusahaan, (2) reinforce objective primary event, dan (3) accommodate audience demographic & cultural mix. Tema yang gagal: dipick dari katalog vendor tanpa context.",
        ],
      },
      {
        heading: "Kategori 1: Narrative-Driven Theme",
        paragraphs: [
          "Tema berbentuk story arc yang peserta navigate sepanjang event. Memberikan rasa progress + memorable narrative spine.",
        ],
        bullets: [
          "\"Expedition\": peserta jadi explorer team yang lewatin misi-misi sepanjang event. Awarding malam = celebration \"summit reached\"",
          "\"Time Capsule\": opening = panggil masa lalu perusahaan (foto founding team, milestones). Day 2 = present focus. Closing = vision masa depan",
          "\"Detective / Heist\": cocok untuk grup creative & marketing — mystery solving sepanjang event, klimaks malam dengan reveal",
        ],
        callout: {
          label: "Pakai untuk",
          text: "Objective bonding deep + storytelling brand. Audience predominantly Millennial / Gen-Z yang appreciate narrative.",
        },
      },
      {
        heading: "Kategori 2: Aesthetic-Curated Theme",
        paragraphs: [
          "Tema yang focus visual + experience refinement, bukan story arc. Cocok untuk event premium / awarding dimana visual delivery jadi central piece.",
        ],
        bullets: [
          "\"Modernist Industrial\": estetika minimal + concrete + brushed metal. Match untuk tech / manufacturing brand",
          "\"Tropical Refined\": bukan cliche Hawaii — modern interpretation tropical (rattan, neutral palette, soft botanical). Premium feel",
          "\"Heritage Indonesia\": curated by region (Jawa elegant, Bali contemporary, Sumatra textiles). Local pride tanpa stereotype",
          "\"Garden Soirée\": elegant outdoor dining dengan refined lighting + curated florals. Cocok untuk grup executive premium",
        ],
        callout: {
          label: "Pakai untuk",
          text: "Brand premium (banking, consulting, professional services) + objective awarding atau celebration. Demand venue + F&B yang match aesthetic.",
        },
      },
      {
        heading: "Kategori 3: Mission-Based Theme",
        paragraphs: [
          "Tema yang attach event ke purpose-driven mission. Beyond bonding — peserta leave dengan rasa kontribusi.",
        ],
        bullets: [
          "\"Plant 1000 trees\": CSR-integrated outing. Peserta plant pohon di hutan rehab Jawa Barat. Sustainability brand alignment",
          "\"Community impact day\": 50% time outing, 50% volunteer di komunitas lokal (renovasi sekolah, gotong royong)",
          "\"Skill exchange\": peserta share skill ke komunitas (financial literacy, digital skill workshop)",
        ],
        callout: {
          label: "Pakai untuk",
          text: "Brand yang punya ESG / sustainability commitment. Audience Millennial / Gen-Z lebih engaged dengan mission-based theme dari generic fun.",
        },
      },
      {
        heading: "Kategori 4: Cultural-Rooted Theme",
        paragraphs: [
          "Tema yang root ke budaya lokal Sunda / Indonesia tanpa stereotype. Demand riset proper, bukan cosplay budaya.",
        ],
        bullets: [
          "\"Sundanese Pasar Malam\": pasar tradisional reimagined dengan curated F&B Sunda authentic + live music traditional + interactive booth kerajinan",
          "\"Tarian & Cerita\": opening dengan tari Jaipong oleh sanggar lokal + storytelling tentang nilai filosofi Sunda yang connect ke nilai perusahaan",
          "\"Petualangan Pasundan\": expedition narrative dengan elemen budaya Sunda (peta tradisional, makanan khas, bahasa daerah dalam game)",
        ],
        callout: {
          label: "Penting",
          text: "Hindari versi karikatur (\"costume Sunda costume\" yang stereotype). Engage konsultan budaya atau sanggar lokal untuk autentisitas. Budaya bukan dekorasi.",
        },
      },
      {
        heading: "5 tema yang harus dihindari di 2026",
        paragraphs: [
          "Tema-tema berikut sudah saturated atau punya implicit problem. Hindari kecuali ada twist signifikan:",
        ],
        numbered: [
          "\"Hawaiian / Bali Beach Vibes\": cliche, peserta perceive low-effort, tidak match Bandung context (dataran tinggi, bukan pantai).",
          "\"Olympic Games\": kompetisi heavy dengan winner-loser dynamic justru bisa hurt team cohesion. Plus terkesan kekanak-kanakan untuk audience profesional.",
          "\"Casino Night\": gambling theme problematic dari sisi compliance + brand image untuk banyak industri (regulated, family-oriented brand).",
          "\"Masquerade Ball\": cliche, costume requirement adds friction, jarang fit brand modern.",
          "\"Black-tie Gala\" (tanpa context): terlalu formal untuk most outing, costume requirement exclude peserta yang tidak comfortable.",
        ],
      },
      {
        heading: "Process pilih tema yang work",
        paragraphs: [
          "Sequential 5-step yang kami pakai:",
        ],
        numbered: [
          "Confirm objective primary event (bonding / strategic / celebration / mission).",
          "Audit brand identity — refined? playful? mission-driven? cultural?",
          "Map audience demographic + cultural mix.",
          "Shortlist 3 tema dari 4 kategori, evaluate fit dengan 3 faktor di atas.",
          "Validasi internal stakeholder (HR + brand/marketing) sebelum lock-in. Tema yang HR suka tapi brand reject = friction kemudian.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Eksekusi tema outing yang on-brand dengan vendor specialist Bandung." },
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Annual gathering dengan awarding ceremony — tema premium, production grade." },
      { href: "/employee-gathering-bandung", label: "Employee Gathering Bandung", description: "Tema gathering yang inklusif untuk semua level karyawan." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "indoor-vs-outdoor-corporate-outing"],
  },

  "contoh-rundown-outing-kantor-1-hari": {
    slug: "contoh-rundown-outing-kantor-1-hari",
    title: "Contoh Rundown Outing Kantor 1 Hari — Template Siap Pakai 2026",
    seoTitle: "Contoh Rundown Outing Kantor 1 Hari + Template 2026",
    excerpt:
      "3 template rundown outing kantor 1 hari lengkap: casual bonding, team building fokus, dan premium 1-day experience. Dengan breakdown waktu, PIC, dan catatan logistik.",
    metaDescription:
      "Contoh rundown outing kantor 1 hari siap pakai: 3 format (santai, team building, premium) lengkap dengan jam, logistik, dan tips memilih vendor.",
    category: "Planning Guide",
    tldr: [
      "Rundown 1-hari terbaik mulai 08.00 dan selesai maksimal 18.00 — hindari kelelahan dan kesan tidak profesional.",
      "3 format: casual bonding (santai, cocok semua demografi), team building fokus (dengan facilitator), premium 1-day (makan siang fine dining + dokumentasi).",
      "Buffer waktu 15-20 menit antar sesi adalah wajib — corporate outing selalu ada delay kecil di registration, F&B, dan perpindahan lokasi.",
      "Brief vendor tentang rundown minimal H-7. Brief ulang H-1. On-site briefing H-0 pagi.",
      "Rombongan dari Jakarta? Geser semua jam dan sisakan buffer perjalanan — jangan taruh sesi penting di jam perkiraan tiba.",
      "Sediakan slot ishoma di siang dan sore hari supaya peserta muslim bisa sholat tanpa terburu-buru.",
    ],
    heroImage: IMAGES.heroMain,
    publishDate: "2026-05-13",
    updatedDate: "2026-12-19",
    readTimeMin: 10,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Outing kantor 1 hari adalah format paling sering di-request HR dan GA Indonesia — cukup untuk recharge tim, tidak memakan budget besar, dan tidak butuh izin menginap dari management. Tapi tanpa rundown yang solid, 1 hari bisa terasa chaotic atau terlalu padat.",
          "Kami share 3 template rundown yang kami pakai dari 400+ events — bisa langsung dipakai sebagai starting point atau dikustom sesuai kebutuhan.",
        ],
      },
      {
        heading: "Format A: Casual Bonding 1 Hari (Cocok untuk semua demografi)",
        paragraphs: [
          "Format paling flexible, cocok untuk departmental outing atau grup dengan demografi campuran. Emphasis pada koneksi informal, bukan structured activity.",
        ],
        numbered: [
          "07.30 — Kumpul + keberangkatan dari titik meeting (bis chartered atau konvoi)",
          "09.00 — Arrival venue, registrasi, welcome snack",
          "09.30 — Ice breaker + welcome session (MC opens, quick intro games, energy setting)",
          "10.15 — Activity sesi 1: outdoor game light atau indoor creative challenge (sesuai venue)",
          "12.00 — Ishoma: makan siang (Indonesian buffet, dietary accommodation) + sholat Dzuhur",
          "13.00 — Break + free time (kolam renang, hammock area, foto)",
          "14.00 — Activity sesi 2: team challenge atau bonding workshop (lebih substantive dari sesi 1)",
          "15.30 — Coffee break + doorprize / games kecil (sekaligus jeda sholat Ashar)",
          "16.00 — Sharing & reflection circle (tiap tim share 1 highlight hari ini)",
          "16.30 — Closing ceremony, foto grup, ucapan terima kasih dari pimpinan",
          "17.00 — Persiapan pulang, loading bis",
          "17.30 — Keberangkatan kembali",
        ],
        callout: {
          label: "Tips",
          text: "Jaga 'dead time' minimal. Transisi antar sesi harus smooth — MC atau fasilitator selalu on-stage untuk fill gap. Silent gap lebih dari 5 menit = peserta mulai buka HP.",
        },
      },
      {
        heading: "Format B: Team Building Fokus 1 Hari (dengan Fasilitator)",
        paragraphs: [
          "Format untuk objective spesifik — membangun trust, improve komunikasi antar departemen, atau post-merger alignment. Butuh fasilitator team building, bukan MC biasa.",
        ],
        numbered: [
          "07.30 — Kumpul + keberangkatan",
          "09.00 — Arrival, welcome coffee, setup",
          "09.30 — Opening facilitation: kontrak belajar, objective sharing (fasilitator lead)",
          "10.00 — Modul 1: Trust-building exercise (blind walk, fall-and-catch, atau collaborative art)",
          "11.00 — Debrief Modul 1: fasilitator extract insight, connect ke workplace reality",
          "11.30 — Modul 2: Communication challenge (broken telephone advanced, atau LEGO® serious play)",
          "12.30 — Ishoma: makan siang + sholat Dzuhur",
          "13.30 — Energizer post-lunch (high energy, 15 menit)",
          "13.45 — Modul 3: Problem-solving challenge atau leadership simulation",
          "15.00 — Debrief akhir: action commitment dari tiap tim",
          "15.45 — Coffee break + jeda sholat Ashar",
          "16.00 — Closing: commitment wall, closing ritual, foto",
          "16.30 — Persiapan pulang",
        ],
        callout: {
          label: "Penting",
          text: "Format ini tidak bisa dijalankan oleh MC biasa atau panitia internal. Butuh fasilitator berpengalaman yang terbiasa memandu sesi debrief — menarik pelajaran dari permainan dan menghubungkannya ke situasi kerja. Tanpa ini, modul team building jadi game yang menyenangkan tapi tidak ada transfer ke workplace.",
        },
      },
      {
        heading: "Format C: Premium 1-Day Experience (Corporate + Fine Dining)",
        paragraphs: [
          "Format untuk perusahaan yang mau kesan premium dalam 1 hari — biasanya untuk tim kecil (20-60 pax) atau departemen senior. Budget Rp 3-5 jt/pax.",
        ],
        numbered: [
          "08.00 — Penjemputan dengan transport premium (minibus executive atau convoy sedan)",
          "10.00 — Arrival di private villa atau heritage property",
          "10.15 — Welcome drink + property tour + photo moment",
          "10.45 — Activity eksklusif: private cooking class, wine/coffee tasting, atau collaborative art session",
          "12.30 — Fine dining lunch (4-5 course set menu atau premium live cooking buffet)",
          "14.00 — Leisure time: kolam renang, nature walk, atau spa session add-on",
          "15.30 — Afternoon tea + sharing session informal (dipimpin senior leader / CEO)",
          "16.30 — Foto grup profesional (fotografer dedicated)",
          "17.00 — Persiapan pulang, souvenir premium per peserta",
          "17.30 — Keberangkatan dengan transport yang sama",
        ],
        callout: {
          label: "Cocok untuk",
          text: "Departemen C-suite atau senior manager, client appreciation event internal, atau milestone celebration tim kecil. Format ini tentang exclusivity dan curated experience — bukan tentang activity volume.",
        },
      },
      {
        heading: "Logistik yang sering terlupakan",
        paragraphs: ["5 detail logistik yang panitia sering skip dan jadi masalah di hari H:"],
        bullets: [
          "Titik kumpul yang jelas dengan koordinat Maps + petugas standby untuk guide peserta yang nyasar",
          "Handling peserta telat — siapa yang tunggu, berapa lama, kapan bis berangkat tanpa menunggu",
          "Medical kit on-site + nama kontak darurat + puskesmas / klinik terdekat dari venue",
          "Checkpoint dietary restriction — minta list dari HR H-7, serahkan ke catering H-3",
          "Power bank komunal + charging station untuk peserta yang perlu dokumentasi / live story",
        ],
      },
      {
        heading: "Penyesuaian kalau rombongan berangkat dari Jakarta",
        paragraphs: [
          "Ketiga template di atas mengasumsikan perjalanan ke venue tidak terlalu jauh. Kalau rombongan berangkat dari Jakarta, waktu tempuh sangat bergantung pada hari dan kondisi tol, jadi rundown perlu digeser — bukan dipadatkan.",
        ],
        bullets: [
          "Majukan jam kumpul dan berangkat sepagi mungkin; registrasi bisa dilakukan di bus supaya tidak makan waktu di venue.",
          "Jadikan sesi pertama di venue sesuatu yang fleksibel (welcome snack, ice breaker singkat), bukan sesi inti yang tidak boleh terpotong.",
          "Kurangi satu sesi aktivitas daripada memotong waktu makan dan istirahat.",
          "Tentukan jam pulang yang realistis supaya peserta tidak sampai rumah terlalu larut, terutama kalau keesokan harinya hari kerja.",
          "Kalau memakai kereta, hitung juga waktu penjemputan dari stasiun ke venue.",
        ],
      },
      {
        heading: "Plan B kalau hujan",
        paragraphs: [
          "Bandung di musim hujan sering cerah di pagi hari dan hujan di sore hari. Taruh aktivitas outdoor utama di pagi, sisakan sesi indoor untuk siang dan sore, dan pastikan venue punya ruang tertutup yang cukup untuk seluruh peserta. Tulis di rundown sesi mana yang pindah ke mana kalau hujan, dan siapa yang memutuskan perpindahannya.",
        ],
      },
      {
        heading: "FAQ rundown outing kantor 1 hari",
        paragraphs: [],
        bullets: [
          "Berapa sesi aktivitas yang ideal? Dua sesi utama (pagi dan siang) sudah cukup untuk format 1 hari. Lebih dari itu, peserta cenderung lelah dan sesi terakhir tidak maksimal.",
          "Perlu MC atau cukup panitia? Untuk grup kecil, panitia yang luwes bisa memandu. Untuk grup besar atau format dengan banyak transisi, MC membantu menjaga alur dan energi.",
          "Kapan rundown dibagikan ke peserta? Cukup versi ringkas (jam kumpul, jam pulang, dress code, barang bawaan) beberapa hari sebelum acara. Rundown detail untuk panitia dan vendor.",
          "Bagaimana kalau ada peserta yang tidak ikut aktivitas fisik? Siapkan peran alternatif seperti juri, pencatat skor, atau dokumentasi, supaya mereka tetap terlibat.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Gunakan rundown ini sebagai template dan serahkan eksekusinya ke kami." },
      { href: "/event-organizer-corporate-bandung", label: "EO Corporate Bandung", description: "EO yang bisa eksekusi rundown 1 hari dari A-Z dengan dedicated PM." },
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Template rundown 3D2N untuk event skala lebih besar." },
    ],
    relatedSlugs: ["games-team-building-indoor", "outing-kantor-ramah-muslim", "mc-outing-kantor-vendor-atau-internal"],
    howTo: {
      name: "Cara Membuat Rundown Outing Kantor 1 Hari",
      description: "Langkah-langkah membuat rundown outing kantor 1 hari yang efektif dan profesional",
      steps: [
        { name: "Tentukan format outing", text: "Pilih antara 3 format: casual bonding (santai semua demografi), team building fokus (dengan fasilitator), atau premium 1-day experience. Format menentukan kebutuhan SDM dan anggaran." },
        { name: "Tetapkan waktu mulai dan selesai", text: "Rundown 1 hari terbaik mulai 07.30–08.00 dan selesai maksimal 17.30–18.00. Hindari melebihi 10 jam untuk mencegah kelelahan peserta." },
        { name: "Susun sesi dengan buffer 15–20 menit", text: "Setiap transisi antar sesi butuh buffer 15–20 menit untuk perpindahan lokasi, keberangkatan yang terlambat, dan F&B. Jangan packing sesi terlalu rapat." },
        { name: "Assign PIC per sesi", text: "Setiap sesi harus ada nama penanggung jawab yang jelas — bukan hanya 'panitia'. PIC bertanggung jawab atas kesiapan venue, peserta, dan material per sesi." },
        { name: "Brief vendor minimal H-7", text: "Kirim rundown final ke semua vendor (venue, katering, fasilitator, dokumentasi) minimal 7 hari sebelum event. Review ulang H-1. Briefing pagi on-site H-0." },
        { name: "Siapkan contingency per sesi outdoor", text: "Setiap sesi outdoor harus punya Plan B indoor. Catat di rundown: 'Jika hujan → pindah ke [lokasi indoor]' dengan PIC yang sama." },
      ],
    },
  },

  "outing-lembang-vs-ciwidey": {
    slug: "outing-lembang-vs-ciwidey",
    title: "Outing Lembang vs Ciwidey — Mana yang Cocok untuk Tim Anda?",
    excerpt:
      "Dua destinasi outing terpopuler Bandung — Lembang dan Ciwidey — punya karakter sangat berbeda. Panduan komparasi venue, akses, aktivitas, dan harga per area.",
    metaDescription:
      "Lembang vs Ciwidey untuk outing kantor: perbandingan jarak, venue, aktivitas, dan harga. Panduan HR & GA memilih lokasi outing di Bandung.",
    category: "Destination Guide",
    tldr: [
      "Lembang: akses termudah dari Bandung kota (45-90 menit), venue paling beragam (villa, resort, hotel), cocok untuk grup campuran dan first-timer.",
      "Ciwidey: lebih jauh (90-150 menit dari kota), tapi punya unique attraction (Kawah Putih, Situ Patenggang, kebun teh), cocok untuk grup yang cari experience berbeda.",
      "Lembang = everyday corporate outing. Ciwidey = nature immersive experience. Pangalengan = quiet escape untuk retreat atau leadership.",
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-05-11",
    updatedDate: "2026-11-07",
    readTimeMin: 9,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Dua destinasi yang paling sering di-shortlist HR dan GA untuk outing kantor Bandung: Lembang dan Ciwidey. Keduanya di Jawa Barat, keduanya dataran tinggi berhawa sejuk, tapi karakter event-nya sangat berbeda.",
          "Artikel ini adalah comparative guide berdasarkan ratusan event yang sudah kami deliver di kedua area. Bukan untuk memenangkan satu area atas yang lain — tapi untuk membantu Anda match lokasi ke kebutuhan tim.",
        ],
      },
      {
        heading: "Lembang — Accessible Corporate Outing Hub",
        paragraphs: [
          "Lembang adalah destinasi default untuk corporate outing Bandung — bukan karena kurang inspiratif, tapi karena infrastrukturnya paling mature untuk corporate event.",
        ],
        bullets: [
          "Jarak dari Bandung kota: 30-45 km, 45-90 menit (tergantung traffic). Bisa dijangkau dari Jakarta dalam 3-3.5 jam",
          "Tipe venue: paling beragam di semua area Bandung — villa private, resort dengan ballroom, glamping farm, hotel butik, outdoor camp",
          "Aktivitas: outbound, team building, flying fox, ATV, paintball, cooking class, glamping, cycling, berkuda",
          "Kapasitas venue: dari 20 pax (villa intimate) sampai 500+ pax (resort ballroom)",
          "Sinyal komunikasi: umumnya baik — penting untuk event yang butuh live streaming atau hybrid",
          "Budget: paling flexible — dari Rp 1.5 jt/pax sampai Rp 7 jt+/pax tergantung venue",
        ],
        callout: {
          label: "Best for",
          text: "Annual outing standar 100-300 pax, team building 1 hari, gathering department, outing yang ada peserta dengan mobility issue (akses lebih mudah).",
        },
      },
      {
        heading: "Ciwidey — Nature Immersive Experience",
        paragraphs: [
          "Ciwidey menawarkan sesuatu yang Lembang tidak bisa replikasi: natural landmark yang dramatic — Kawah Putih (kawah belerang dengan pemandangan moonscape), Situ Patenggang (danau eksotis), kebun teh Malabar.",
        ],
        bullets: [
          "Jarak dari Bandung kota: 45-65 km, 90-150 menit (akses lebih challenging, terutama dari Jakarta — 4+ jam)",
          "Tipe venue: lebih terbatas — sebagian besar villa dan resort outdoor, glamping camp, eco-lodge. Ballroom besar jarang ada",
          "Aktivitas: trekking ke Kawah Putih, camping, glamping, outbound alam, perahu Situ Patenggang, petik teh, offroad",
          "Kapasitas venue: umumnya lebih kecil — optimal 30-150 pax. Di atas 200 pax logistik lebih kompleks",
          "Sinyal komunikasi: bisa terbatas di beberapa titik — consider ini untuk event hybrid",
          "Budget: mirip Lembang di range bawah, tapi opsi premium lebih terbatas",
        ],
        callout: {
          label: "Best for",
          text: "Tim yang sudah pernah outing ke Lembang dan mau experience berbeda. Grup 30-120 pax. Event dengan focus pada nature + adventure. Tim yang appreciate uniqueness atas convenience.",
        },
      },
      {
        heading: "Tabel Komparasi Cepat",
        paragraphs: [
          "Faktor-faktor decision utama side by side:",
        ],
        bullets: [
          "Akses: Lembang lebih mudah ✓ | Ciwidey lebih jauh",
          "Venue variety: Lembang lebih banyak ✓ | Ciwidey terbatas",
          "Natural drama: Lembang standar | Ciwidey lebih memorable ✓",
          "Grup besar (200+ pax): Lembang lebih feasible ✓ | Ciwidey challenging",
          "Hybrid event: Lembang lebih aman ✓ | Ciwidey sinyal terbatas",
          "Novelty factor: Lembang familiar | Ciwidey lebih fresh ✓",
          "First-timer group: Lembang lebih safe ✓ | Ciwidey learning curve",
        ],
      },
      {
        heading: "Area lain yang perlu dipertimbangkan",
        paragraphs: ["Dua area yang juga layak di-shortlist tergantung kebutuhan:"],
        bullets: [
          "Pangalengan: lebih remote dari Ciwidey, hawa dingin ekstrem, kebun teh Malabar. Cocok untuk retreat reflektif / leadership deep work. Bukan untuk grup yang cari fun aktif.",
          "Subang: arah berbeda dari Bandung (utara), akses lebih mudah dari Jakarta Timur / Bekasi. Geothermal landscape unik (Tangkuban Perahu area). Cocok untuk mix sightseeing + outbound.",
        ],
      },
      {
        heading: "Kalau acaranya di musim hujan (Oktober–April)",
        paragraphs: [
          "Kedua area sama-sama sering hujan di sore hari selama musim hujan. Bedanya ada di akses dan cadangan indoor.",
        ],
        bullets: [
          "Lembang: pilihan venue dengan ballroom atau aula indoor jauh lebih banyak, jadi plan B lebih mudah disiapkan. Tetap hitung tambahan waktu karena jalur ke Lembang padat saat hujan dan akhir pekan.",
          "Ciwidey: pemandangan justru sering paling dramatis saat berkabut, tapi jalur lebih panjang dan berliku. Jadwalkan aktivitas outdoor di pagi hari dan pastikan venue punya ruang indoor yang muat seluruh peserta.",
          "Untuk keduanya: siapkan versi indoor setiap aktivitas outdoor dan sepakati dengan vendor siapa yang memutuskan kapan beralih ke plan B.",
        ],
      },
      {
        heading: "Decision framework — pilih berdasarkan ini",
        paragraphs: ["3 pertanyaan untuk arrive di keputusan yang tepat:"],
        numbered: [
          "Berapa pax dan apakah ada peserta dengan keterbatasan mobilitas? → Lembang lebih safe untuk grup besar dan mobility issue.",
          "Apakah tim sudah pernah outing ke Lembang dan mau sesuatu berbeda? → Ciwidey atau Pangalengan untuk novelty.",
          "Apakah ada konten hybrid / live streaming yang penting? → Pilih Lembang — sinyal lebih reliable.",
        ],
      },
      {
        heading: "Pertanyaan yang sering muncul",
        paragraphs: [],
        bullets: [
          "Bisa digabung dalam satu acara? Bisa — misalnya menginap di Lembang lalu day trip ke Ciwidey. Tapi untuk rombongan besar, perjalanan antar-area makan waktu cukup lama, jadi biasanya lebih nyaman fokus di satu area.",
          "Mana yang lebih cocok untuk rombongan dari Jakarta? Lembang, karena aksesnya lebih singkat dan pilihan venue untuk grup besar lebih banyak.",
          "Mana yang lebih cocok untuk outing yang 'beda dari tahun lalu'? Ciwidey atau Pangalengan, terutama kalau tim sudah beberapa kali ke Lembang.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Eksplorasi venue Lembang & Ciwidey dengan dukungan 60+ vendor partnership langsung." },
      { href: "/villa-gathering-bandung", label: "Villa Gathering Bandung", description: "Villa private premium Lembang — eksklusif, 30-300 pax, non-shared." },
      { href: "/glamping-corporate-bandung", label: "Glamping Corporate Bandung", description: "Glamping di Lembang atau Ciwidey — outdoor premium untuk team bonding unik." },
      { href: "/corporate-event-lembang", label: "Corporate Event Lembang", description: "Venue dan paket acara perusahaan di kawasan Lembang." },
      { href: "/corporate-event-ciwidey", label: "Corporate Event Ciwidey", description: "Venue dan paket acara perusahaan di kawasan Ciwidey." },
    ],
    relatedSlugs: ["bandung-outing-tier-system", "contoh-rundown-outing-kantor-1-hari", "indoor-vs-outdoor-corporate-outing"],
  },

  "mice-vs-corporate-outing-perbedaan": {
    slug: "mice-vs-corporate-outing-perbedaan",
    title: "MICE vs Corporate Outing — Beda Definisi, Beda Vendor, Beda Budget",
    seoTitle: "MICE vs Corporate Outing: Beda Definisi & Budget",
    excerpt:
      "Banyak perusahaan salah pilih format karena tidak tahu beda MICE dan corporate outing. Panduan definitif untuk HR & GA yang sedang brief vendor.",
    metaDescription:
      "Perbedaan MICE dan corporate outing — definisi, format, vendor capability, budget, dan kapan pilih mana. Panduan untuk HR, GA, dan procurement Indonesia.",
    category: "Format Design",
    tldr: [
      "MICE = Meeting, Incentive, Conference, Exhibition. Format yang lebih structured, butuh AV production lebih kompleks, dan biasanya ada deliverable bisnis spesifik.",
      "Corporate Outing = format yang focus pada team bonding, refresh, dan employee engagement. Lebih relaxed, tidak harus ada formal presentation atau stage.",
      "Salah pilih format = budget terbuang. Hire EO yang strong di outing untuk MICE = mismatch. Hire travel agent untuk corporate gathering = disaster.",
    ],
    heroImage: IMAGES.heroMain,
    publishDate: "2026-05-10",
    updatedDate: "2026-11-28",
    readTimeMin: 7,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Perbedaan MICE dan corporate outing kelihatannya cuma soal istilah. Di lapangan, salah memilih format bisa berarti salah memilih vendor, salah menyusun budget, dan acara yang terasa 'nanggung' untuk semua pihak.",
          "Kami sering terima brief yang blur: 'Kami mau gathering tapi ada sesi presentation juga dan malam ada awarding.' Itu bukan outing biasa — itu hybrid MICE-Gathering yang butuh capability spesifik.",
          "Artikel ini untuk HR dan GA yang sedang dalam proses brief vendor dan perlu tahu format apa yang sesuai dengan kebutuhan perusahaan mereka.",
        ],
      },
      {
        heading: "MICE — Meeting, Incentive, Conference, Exhibition",
        paragraphs: [
          "MICE adalah kategori umbrella untuk 4 format corporate event yang punya satu kesamaan: ada deliverable bisnis yang terukur, bukan semata-mata employee experience.",
        ],
        bullets: [
          "Meeting: sesi kerja terstruktur — kick-off, strategy review, all-hands. Butuh AV profesional, breakout room, dan dokumentasi minuted.",
          "Incentive: program reward untuk top performer — trip atau experience sebagai motivasi. Butuh 'wow factor' dan exclusive feel.",
          "Conference: seminar, congress, atau gathering industri dengan speakers dan agenda formal. Butuh registration system, stage production, dan live streaming capability.",
          "Exhibition: showcase produk, trade show internal atau eksternal. Butuh booth design, floor plan management, dan operational support.",
        ],
        callout: {
          label: "Vendor yang Anda butuhkan",
          text: "EO dengan track record corporate conference dan AV production capability. Bukan semua travel agent atau event organizer bisa deliver MICE dengan kualitas yang expected.",
        },
      },
      {
        heading: "Corporate Outing — Employee Experience First",
        paragraphs: [
          "Corporate outing focus pada employee engagement: bonding, refresh, celebrate milestone, atau align culture. Output-nya tidak terukur lewat profit margin — tapi lewat employee satisfaction, engagement score, dan retention.",
        ],
        bullets: [
          "Company gathering: annual event celebration + awarding night + entertainment",
          "Team building: structured activity dengan facilitator untuk specific team outcome",
          "Employee outing: casual refresh 1-2 hari untuk bonding",
          "Glamping / villa retreat: experience-based program untuk small to medium group",
          "Leadership retreat: development-focused untuk senior cohort",
        ],
        callout: {
          label: "Vendor yang Anda butuhkan",
          text: "Specialist corporate outing yang paham adult learning principles, facilitation, dan experience design. Travel agent retail tidak punya ini.",
        },
      },
      {
        heading: "Kapan pilih MICE, kapan pilih outing?",
        paragraphs: ["Framework sederhana: tanya satu pertanyaan utama:"],
        bullets: [
          "Ada agenda formal / presentation / speaker / deliverable bisnis? → MICE format",
          "Focus pada bonding, refresh, celebration, atau team development? → Corporate outing",
          "Keduanya? → Hybrid format (gathering + conference) — butuh vendor yang bisa handle keduanya",
        ],
      },
      {
        heading: "Budget implication",
        paragraphs: [
          "MICE event umumnya lebih mahal per pax bukan karena mark-up vendor, tapi karena cost structure berbeda:",
        ],
        bullets: [
          "MICE: AV production (renting stage, sound, LED backdrop, live stream encoder) Rp 50-300 jt tergantung skala",
          "MICE: Speaker fee atau moderator profesional Rp 10-80 jt/session",
          "MICE: Registration system + badge + event app Rp 15-50 jt untuk conference formal",
          "Corporate outing: cost terbesar di venue + F&B + fasilitator + dokumentasi — predictable dan lebih linear dengan pax",
        ],
      },
      {
        heading: "Contoh brief yang sering membingungkan",
        paragraphs: [
          "Sebagian besar brief yang kami terima sebenarnya tidak murni MICE atau murni outing. Beberapa contoh yang sering muncul, dan cara kami membacanya:",
        ],
        bullets: [
          "'Kick-off tahunan, siangnya ada games.' → Meeting di pagi hari (butuh panggung, sound, dan presenter yang disiplin waktu), lalu team building di siang hari. Vendor harus kuat di dua sisi.",
          "'Trip untuk sales terbaik, plus sesi apresiasi.' → Incentive. Fokusnya pengalaman eksklusif dan momen pengakuan, bukan games massal.",
          "'Gathering 2 hari, malamnya awarding.' → Corporate gathering dengan elemen produksi. Kebutuhan AV di malam hari sering diremehkan saat budgeting.",
          "'Seminar untuk klien dan mitra, lalu makan malam.' → Conference. Butuh sistem registrasi, materi, dan manajemen tamu eksternal.",
        ],
        callout: {
          label: "Patokan cepat",
          text: "Tulis tujuan utama acara dalam satu kalimat sebelum brief ke vendor. Kalau kalimatnya tentang hasil bisnis, condong ke MICE. Kalau tentang kebersamaan dan semangat tim, condong ke outing.",
        },
      },
      {
        heading: "6 pertanyaan untuk vendor sebelum memilih",
        paragraphs: [
          "Pertanyaan ini membantu Anda menyaring vendor yang benar-benar cocok dengan format acara, bukan sekadar yang paling cepat mengirim penawaran.",
        ],
        numbered: [
          "Acara serupa apa yang pernah Anda tangani dalam setahun terakhir? Boleh lihat rundown atau dokumentasinya?",
          "Siapa yang memegang produksi panggung dan AV — tim sendiri atau subkontraktor?",
          "Siapa fasilitator untuk sesi team building, dan bagaimana sesinya dikaitkan dengan tujuan acara?",
          "Bagaimana pembagian peran project manager di hari H, terutama kalau ada sesi formal dan aktivitas outdoor sekaligus?",
          "Komponen apa saja yang sudah termasuk di penawaran, dan apa yang dihitung terpisah?",
          "Apa plan B kalau ada sesi yang molor atau cuaca tidak mendukung?",
        ],
      },
      {
        heading: "FAQ",
        paragraphs: [],
        bullets: [
          "Apakah outing kantor termasuk MICE? — Dalam pengertian luas, perjalanan kantor bisa beririsan dengan Incentive. Tapi outing yang fokusnya bonding dan refresh biasanya direncanakan dengan pendekatan berbeda dari MICE formal.",
          "Bisakah satu vendor menangani MICE sekaligus outing? — Bisa, asalkan punya tim produksi dan tim fasilitasi. Minta bukti pengalaman di kedua jenis acara, jangan hanya salah satunya.",
          "Format hybrid pasti lebih mahal? — Tidak selalu. Biaya naik terutama karena kebutuhan produksi (panggung, sound, LED). Kalau sesi formalnya cukup di meeting room dengan proyektor, selisihnya bisa jauh lebih kecil.",
          "Kapan sebaiknya brief ke vendor? — Untuk acara dengan produksi panggung atau peserta besar, makin awal makin baik karena venue dan vendor AV di musim ramai cepat penuh.",
        ],
      },
      {
        heading: "Penutup",
        paragraphs: [
          "Belum yakin acara Anda masuk MICE, outing, atau hybrid? Ceritakan tujuan dan jumlah pesertanya. Tim kami bantu memetakan formatnya dan mengirim proposal lengkap dalam 24 jam.",
        ],
      },
    ],
    internalLinks: [
      { href: "/mice-organizer-bandung", label: "MICE Organizer Bandung", description: "Full-stack MICE production — meeting, incentive, conference, exhibition di Bandung." },
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Corporate gathering dengan format annual event production — bukan sekadar outing." },
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Outing kantor sebagai alternatif MICE yang lebih kasual namun tetap impactful." },
    ],
    relatedSlugs: ["annual-kick-off-meeting-januari", "cara-memilih-vendor-corporate-event-bandung", "5-pillar-corporate-outing-design"],
  },

  "cara-pilih-venue-corporate-gathering-bandung": {
    slug: "cara-pilih-venue-corporate-gathering-bandung",
    title: "Cara Pilih Venue Corporate Gathering Bandung — 8 Faktor yang Sering Diabaikan",
    seoTitle: "Cara Pilih Venue Corporate Gathering di Bandung",
    excerpt:
      "Venue yang salah bisa merusak event yang planning-nya sempurna. 8 faktor evaluasi yang sering diabaikan HR & GA, cara site visit yang efektif, dan FAQ memilih venue gathering di Bandung.",
    metaDescription:
      "8 faktor memilih venue corporate gathering di Bandung yang sering terlewat: kapasitas real, akustik, akses, plan B, dan fleksibilitas F&B.",
    category: "Venue Guide",
    tldr: [
      "Kapasitas di brosur venue biasanya dihitung untuk setup paling padat. Untuk setup corporate (stage, AV, catering island) kapasitas realnya lebih kecil — minta floor plan.",
      "Akustik buruk adalah deal-breaker untuk sesi formal — tapi sering baru ketahuan di hari H. Kunjungi venue saat event lain berlangsung untuk test.",
      "F&B flexibility (bawa catering sendiri vs harus pakai venue) bisa ngaruh signifikan ke budget. Tanyakan dulu sebelum site visit.",
      "Site visit paling berguna kalau dilakukan di jam yang sama dengan acara Anda, membawa daftar pertanyaan, dan mengecek akses bus — terutama untuk venue di Lembang dan dataran tinggi.",
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-05-08",
    updatedDate: "2026-12-12",
    readTimeMin: 10,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Venue adalah keputusan yang paling sulit diubah dalam planning corporate event — begitu DP masuk dan tanggal terkunci, pindah venue hampir selalu berarti kehilangan uang dan waktu. Tapi banyak HR dan GA terburu-buru lock venue hanya berdasarkan foto Instagram atau rekomendasi rekan kerja tanpa site visit yang proper.",
          "8 faktor ini adalah yang paling sering terlewat dalam evaluasi — dan paling sering jadi masalah di hari H.",
        ],
      },
      {
        heading: "1. Kapasitas real, bukan kapasitas di brosur",
        paragraphs: [
          "Brosur venue sering menulis kapasitas untuk posisi berdiri. Tapi untuk setup corporate (theater style dengan stage, AV rack, catering island, meja registrasi) kapasitas realnya bisa turun cukup jauh, karena semua elemen itu memakan ruang.",
          "Selalu minta floor plan + tanyakan setup apa yang pernah dilakukan untuk event corporate terakhir mereka.",
        ],
      },
      {
        heading: "2. Akustik dan noise pollution",
        paragraphs: [
          "Plafon rendah, dinding keras, dan layout L-shape adalah resep akustik buruk. Speech dari podium terdengar echoey, peserta di belakang tidak jelas dengar.",
          "Test: kunjungi venue saat event lain (conference atau gathering) sedang berlangsung. Kalau tidak bisa, bawa mic portable dan test di tengah ruangan saat venue kosong.",
        ],
      },
      {
        heading: "3. Akses loading untuk vendor AV dan catering",
        paragraphs: [
          "Vendor AV membawa equipment besar (speaker, LED panel, truss). Catering membawa puluhan box dan peralatan. Kalau loading area sempit atau lift kecil, waktu setup bisa molor berjam-jam.",
          "Cek: lebar pintu loading, kapasitas lift barang, dan parking untuk kendaraan vendor.",
        ],
      },
      {
        heading: "4. F&B policy — exclusive atau flexible?",
        paragraphs: [
          "Venue exclusive F&B artinya Anda wajib pakai catering mereka (tidak bisa bawa dari luar). Ini tidak selalu buruk — tapi harga F&B venue bisa jauh lebih mahal dibanding catering eksternal dengan kualitas setara.",
          "Tanyakan dulu: apakah boleh bawa catering sendiri? Kalau ya, ada corkage fee? Berapa? Hitung total cost comparison sebelum commit.",
        ],
      },
      {
        heading: "5. Backup space untuk cuaca / contingency",
        paragraphs: [
          "Event yang ada outdoor component butuh backup indoor yang jelas. Bukan sekadar 'bisa pindah ke lobby kalau hujan' — tapi designated backup space dengan kapasitas yang cukup dan sudah disepakati di kontrak.",
        ],
        callout: {
          label: "Penting",
          text: "Minta venue untuk confirm backup space secara tertulis di contract. 'Kita bisa atur nanti kalau hujan' adalah jawaban yang tidak acceptable.",
        },
      },
      {
        heading: "6. Sinyal dan konektivitas internet",
        paragraphs: [
          "Untuk event dengan hybrid component, live streaming, atau heavy documentation — test sinyal di dalam ruangan, bukan di luar. Gedung dengan dinding tebal atau basement sering mati sinyal.",
          "Minta dedicated WiFi SSID + password untuk event Anda (bukan shared guest WiFi). Bandwidth shared bisa tumbang saat ratusan peserta connect bersamaan.",
        ],
      },
      {
        heading: "7. Waktu setup dan breakdown yang diizinkan",
        paragraphs: [
          "Setup AV dan catering butuh beberapa jam sebelum acara, begitu juga breakdown setelahnya. Tanyakan: mulai jam berapa vendor boleh masuk? Sampai jam berapa harus keluar? Ada overtime charge kalau melebihi waktu?",
          "Venue yang tight dengan waktu setup sering bikin event mulai terlambat atau tanpa sound check proper.",
        ],
      },
      {
        heading: "8. Track record corporate event, bukan wedding",
        paragraphs: [
          "Venue yang populer untuk wedding punya sensibility yang berbeda dari corporate event — dekorasi, lighting default, F&B presentation, dan service style. Tanyakan event corporate apa saja yang pernah mereka tangani, dan minta contoh setup-nya.",
          "Venue yang lebih sering menangani wedding tetap bisa deliver corporate gathering dengan baik — tapi perlu brief yang lebih intensif supaya suasananya pas untuk acara kantor.",
        ],
      },
      {
        heading: "Cara melakukan site visit yang efektif",
        paragraphs: [
          "Delapan faktor di atas baru benar-benar teruji saat site visit. Supaya kunjungan tidak berakhir jadi tur foto, lakukan langkah berikut:",
        ],
        numbered: [
          "Datang di hari dan jam yang mirip dengan acara Anda. Lalu lintas, cahaya, dan keramaian venue di Sabtu pagi bisa sangat berbeda dengan Selasa siang.",
          "Bawa floor plan dan simulasikan alur peserta: turun dari bus, registrasi, ruang utama, toilet, area makan, mushola, sampai titik kumpul.",
          "Ajak perwakilan vendor AV atau EO, supaya pertanyaan teknis (daya listrik, titik rigging, loading) langsung terjawab.",
          "Foto dan catat kondisi yang tidak tampak di brosur: tangga tanpa ramp, toilet yang sedikit, area parkir yang sempit.",
          "Minta semua janji lisan dikonfirmasi tertulis setelah kunjungan — backup space, jam setup, dan aturan F&B.",
        ],
      },
      {
        heading: "Catatan khusus venue di Lembang & dataran tinggi",
        paragraphs: [
          "Banyak venue gathering favorit ada di Lembang dan kawasan dataran tinggi Bandung. Suasananya juara, tapi ada beberapa hal yang perlu dicek ekstra:",
        ],
        bullets: [
          "Akses bus besar: sebagian jalan menuju villa atau resort sempit dan menanjak. Pastikan bus bisa masuk sampai venue, atau siapkan kendaraan shuttle dari titik drop.",
          "Lalu lintas akhir pekan dan musim liburan: jalur menuju Lembang sering padat. Hitung waktu tempuh dengan jujur dan beri buffer di rundown.",
          "Suhu malam yang dingin: informasikan ke peserta untuk membawa jaket, dan pastikan area acara malam punya penutup atau ruang indoor.",
          "Hujan dan kabut di sore hari, terutama di musim hujan: backup indoor bukan opsional.",
          "Sinyal di beberapa titik dataran tinggi bisa lemah — cek kalau acara Anda butuh live streaming atau presentasi online.",
        ],
      },
      {
        heading: "Yang wajib tertulis di kontrak venue",
        paragraphs: [],
        bullets: [
          "Tanggal, jam akses vendor untuk setup, jam acara, dan batas waktu breakdown.",
          "Ruang yang disewa, termasuk designated backup space.",
          "Aturan F&B: wajib catering venue atau boleh dari luar, serta biaya tambahan jika ada.",
          "Rincian biaya per item, jadwal pembayaran, dan biaya overtime.",
          "Klausul pembatalan, reschedule, dan force majeure.",
        ],
      },
      {
        heading: "FAQ memilih venue corporate gathering di Bandung",
        paragraphs: [
          "Hotel ballroom atau villa, mana yang lebih cocok? Hotel ballroom unggul untuk acara formal dengan panggung, AV, dan peserta banyak. Villa unggul untuk suasana akrab dan grup yang lebih kecil. Untuk villa, kami punya checklist terpisah sebelum membayar DP.",
          "Perlu site visit sendiri kalau sudah pakai EO? Sangat disarankan, minimal sekali bersama EO. Anda yang paling tahu kebutuhan peserta — misalnya peserta lansia, kebutuhan ibadah, atau kebiasaan tim.",
          "Kapan sebaiknya mulai mencari venue? Secepat mungkin setelah tanggal dan jumlah peserta kira-kira jelas, terutama untuk akhir pekan, Desember, dan musim liburan ketika venue populer cepat penuh.",
          "Boleh pakai satu venue untuk meeting dan aktivitas outdoor? Boleh, dan sering lebih efisien. Pastikan ruang meeting dan area outdoor berdekatan supaya transisi antar-sesi tidak memakan waktu.",
        ],
      },
    ],
    internalLinks: [
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Annual corporate gathering dengan kurasi venue sesuai 8 faktor di artikel ini." },
      { href: "/villa-gathering-bandung", label: "Villa Gathering Bandung", description: "Villa private Lembang & Bandung — venue gathering eksklusif dengan kapasitas fleksibel." },
      { href: "/venue-gathering-bandung", label: "Venue Gathering Bandung", description: "Direktori venue gathering Bandung — hotel ballroom, villa cluster, resort premium." },
    ],
    relatedSlugs: ["checklist-villa-gathering-kantor", "outing-lembang-vs-ciwidey", "indoor-vs-outdoor-corporate-outing"],
    howTo: {
      name: "Cara Memilih Venue Corporate Gathering Bandung",
      description: "8 faktor evaluasi venue yang sering diabaikan saat memilih venue gathering perusahaan di Bandung",
      steps: [
        { name: "Cek kapasitas real, bukan kapasitas di brosur", text: "Minta floor plan venue dan tanyakan setup event corporate terakhir. Kapasitas di brosur biasanya lebih besar dari kapasitas real untuk setup corporate dengan stage, AV, dan catering island." },
        { name: "Test akustik ruangan sebelum booking", text: "Kunjungi venue saat event lain berlangsung untuk test akustik. Plafon rendah, dinding keras, dan layout L-shape adalah resep akustik buruk yang baru ketahuan di hari H." },
        { name: "Periksa akses loading AV dan katering", text: "Cek lebar pintu loading, kapasitas lift barang, dan parkir kendaraan vendor. Akses loading yang sempit bisa membuat setup molor berjam-jam." },
        { name: "Klarifikasi kebijakan F&B", text: "Tanyakan apakah boleh bawa katering sendiri atau harus pakai venue (exclusive F&B). Hitung perbandingan biaya total sebelum commit — harga F&B venue bisa jauh lebih mahal." },
        { name: "Konfirmasi backup space untuk contingency", text: "Pastikan ada designated indoor backup space dengan kapasitas cukup, dikonfirmasi secara tertulis di kontrak. 'Bisa diatur nanti kalau hujan' bukan jawaban yang acceptable." },
        { name: "Test sinyal dan bandwidth internet", text: "Test sinyal di dalam ruangan (bukan di luar), terutama untuk event hybrid. Minta dedicated WiFi SSID — bukan shared guest WiFi yang bisa tumbang saat ratusan peserta connect bersamaan." },
        { name: "Verifikasi waktu setup dan breakdown yang diizinkan", text: "Tanyakan jam berapa vendor boleh masuk untuk setup dan sampai jam berapa harus selesai breakdown. Setup AV butuh beberapa jam sebelum acara." },
        { name: "Periksa track record event corporate mereka", text: "Tanyakan event corporate apa saja yang pernah ditangani venue ini. Venue yang dominan wedding butuh brief lebih intensif untuk deliver corporate vibe yang proper." },
      ],
    },
  },

  "biaya-team-building-bandung": {
    slug: "biaya-team-building-bandung",
    title: "Biaya Team Building Bandung 2026: Breakdown Lengkap dari Half-Day sampai 2D1N",
    seoTitle: "Biaya Team Building Bandung 2026: Rincian Lengkap",
    excerpt:
      "Budget lengkap team building di Bandung — dari half-day Rp 1,2 jt/pax sampai program 2D1N Rp 4,5 jt/pax. Breakdown per komponen, hidden cost, dan tips negosiasi vendor.",
    metaDescription:
      "Biaya team building Bandung 2026: Rp 1,2–4,5 jt/pax tergantung format. Rincian venue, fasilitator, F&B, transport, dan biaya tersembunyi.",
    category: "Budget Guide",
    tldr: [
      "Team building Bandung half-day: Rp 1,2–2 jt/pax. Full-day: Rp 1,5–2,5 jt/pax. 2D1N: Rp 2,5–4,5 jt/pax. Angka ini mencakup venue, facilitator, F&B, dan transport lokal.",
      "Komponen biaya terbesar yang sering disembunyikan vendor: PM fee (8–15%), contingency (5–8%), dan dokumentasi video (Rp 5–15 jt/hari).",
      "Tim 50 pax vs 150 pax tidak linear — economies of scale nyata di venue dan F&B. Tim lebih besar = biaya per pax lebih murah.",
      "Red flag vendor yang quote murah: no PM fee terpisah, no contingency, facilitator external tanpa certified credentials.",
    ],
    heroImage: IMAGES.caseStudyTeamBuilding,
    publishDate: "2026-05-20",
    readTimeMin: 9,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Pertanyaan paling sering kami terima dari HRD: 'Berapa biaya team building di Bandung?' Jawaban pendek: Rp 1,2–4,5 juta per orang, tergantung format dan tier. Tapi angka itu tidak berguna tanpa konteks — apa yang included, apa yang tidak, dan kenapa ada vendor yang quote Rp 800 ribu/pax.",
          "Artikel ini breakdown komponen biaya team building secara jujur — berdasarkan 400+ event yang kami deliver sejak 2018. Tidak ada hidden cost yang kami sembunyikan, dan kami jelaskan kenapa vendor yang quote sangat murah hampir pasti missing beberapa komponen kritis.",
        ],
      },
      {
        heading: "Range biaya team building Bandung 2026",
        paragraphs: [
          "Ada 3 format utama dengan range biaya yang berbeda signifikan:",
          "Half-day team building (4–5 jam): Rp 1,2–2 juta per pax. Cocok untuk departmental bonding, quarterly refresh, atau team building yang bukan program utama. Venue: outdoor camp atau meeting room. Activity: outbound ringan atau indoor workshop. Sudah include: venue, activity, F&B coffee break + makan siang, transport lokal, fasilitator.",
          "Full-day team building (7–8 jam): Rp 1,5–2,5 juta per pax. Format paling populer — cukup waktu untuk multi-phase activity tanpa harus menginap. Biasanya: morning activity + siang break + afternoon activity + refleksi penutup. Include semua half-day plus dokumentasi foto dan certificate peserta.",
          "2D1N team building: Rp 2,5–4,5 juta per pax. Format intensif dengan overnight di villa atau resort. Deep bonding yang lebih lasting — peserta interaksi 36+ jam, bukan hanya 8 jam. Biaya tambahan: akomodasi (Rp 300–800 ribu/orang/malam), makan malam, dan program malam hari.",
        ],
        callout: {
          label: "Benchmark Harga",
          text: "Tim 50 pax vs tim 150 pax: biaya per pax tim 150 bisa 15–25% lebih murah karena economies of scale di venue dan F&B. Pastikan Anda dapat quote untuk skala pax aktual, bukan estimasi saja.",
        },
      },
      {
        heading: "Breakdown komponen biaya team building",
        paragraphs: [
          "Inilah breakdown per komponen yang kami pakai dalam semua proposal — transparan dan bisa Anda bandingkan dengan vendor lain:",
          "1. Venue / lokasi (20–35% dari total): Tergantung tipe — outdoor camp Ciwidey/Lembang Rp 300–600 ribu/pax/hari. Villa privat Lembang Rp 500 ribu–1,2 jt/pax/malam. Meeting room hotel Rp 150–400 ribu/pax/hari. Perbedaan besar ada di exclusivity dan fasilitas.",
          "2. Fasilitator / trainer (15–25%): Range Rp 1–5 juta per fasilitator per sesi (bukan per pax). Tim 100 pax butuh 2–3 fasilitator untuk parallel track. Certified coach (ICF, DISC) lebih mahal tapi output jauh lebih terukur.",
          "3. Activity & equipment (10–20%): Outbound equipment (flying fox, high-rope, water activity): Rp 100–250 ribu/pax. Indoor board game atau simulation: Rp 80–150 ribu/pax. Custom branded activity: Rp 200–500 ribu/pax.",
          "4. F&B (20–30%): Coffee break x2 + makan siang = Rp 150–350 ribu/pax untuk full-day. Kalau menginap tambah makan malam Rp 100–250 ribu/pax. Dietary accommodation (halal, vegan, alergi) tidak add cost kalau di-brief dari awal.",
          "5. Transport (8–15%): Bus pariwisata Jakarta–Bandung PP: Rp 80–150 ribu/pax. Shuttle lokal: Rp 50–80 ribu/pax. Kalau tidak dari Jakarta, komponen ini bisa lebih kecil.",
          "6. Dokumentasi (5–10%): Foto profesional: Rp 2–5 juta per event. Video highlight 3–5 menit: Rp 5–15 juta. Drone footage (kalau outdoor): Rp 2–4 juta tambahan.",
          "7. PM fee / jasa penyelenggara (8–15%): Fee project manager yang coordinate semua vendor, present di hari-H, dan kirim post-event report. Vendor yang tidak charge PM fee terpisah — artinya PM fee sudah di-blend ke komponen lain tanpa transparansi.",
          "8. Contingency (5–8%): Buffer untuk kebutuhan tak terduga — cuaca, pax tambahan last-minute, equipment fail. Vendor profesional selalu include dan declare contingency. Vendor yang tidak include ini, bayarnya nanti muncul di luar proposal.",
        ],
      },
      {
        heading: "Hidden cost yang jarang diungkap vendor murah",
        paragraphs: [
          "Kenapa ada vendor yang quote Rp 800 ribu/pax untuk full-day team building? Karena mereka skip atau underprice beberapa komponen:",
          "No PM fee: Coordinator harian adalah freelancer yang baru kenal di hari-H — tidak ada continuity, tidak ada accountability.",
          "No contingency: Budget pas-pasan. Kalau ada tambahan pax atau cuaca buruk, biaya muncul di luar agreement.",
          "Facilitator tidak certified: Outbound yang dipandu 'kakak outbound' tanpa training fasilitasi formal — activity jalan tapi tidak ada learning outcome yang terukur.",
          "Dokumentasi tidak include: Foto dan video 'nanti bisa dibeli tambahan' — tapi 'harga tambahan' itu sering tidak jelas dan bisa lebih mahal dari yang bundled.",
          "Venue kapasitas tidak match: Quote untuk pax X, tapi venue sesungguhnya kapasitas setengahnya — event jadi penuh sesak.",
        ],
      },
      {
        heading: "Tips negosiasi dan optimasi budget",
        paragraphs: [
          "4 cara efektif optimasi budget tanpa korbankan kualitas:",
          "Pilih lokasi lebih dekat: Venue Lembang vs Ciwidey — Lembang umumnya lebih mahal karena aksesnya lebih mudah. Ciwidey lebih murah tapi transport 30–45 menit lebih lama.",
          "Kurangi dokumentasi video, keep foto: Foto profesional full-day Rp 2–3 juta. Video highlight bisa skip untuk budget event — foto sudah cukup untuk dokumentasi internal.",
          "Gabung tim untuk scale: Tim 30 pax vs tim 60 pax dari departemen berbeda — biaya per pax turun 15–20% karena venue dan fasilitator cost dibagi lebih banyak peserta.",
          "Booking 8–12 minggu sebelumnya: Harga venue terbaik di Bandung naik 20–30% kalau booking 2–3 minggu sebelum event. Lead time panjang = negosiasi lebih baik.",
        ],
      },
      {
        heading: "Perbandingan cepat: team building half-day vs full-day vs 2D1N",
        paragraphs: [
          "Pilih format berdasarkan tujuan, bukan budget semata. Half-day works kalau tujuannya refresh ringan atau ice-breaker untuk project baru. Full-day optimal untuk departmental bonding atau team building rutin. 2D1N untuk post-merger integration, cross-generational deep bonding, atau leadership cohort yang butuh waktu lebih panjang untuk impact lasting.",
          "Dari 400+ events kami, format 2D1N biasanya jauh lebih membekas dibanding full-day — bukan karena durasinya, tapi karena momen malam hari (informal, relax, tanpa hierarki) yang paling banyak membangun koneksi personal.",
        ],
      },
    ],
    internalLinks: [
      { href: "/team-building-bandung", label: "Team Building Bandung", description: "Program team building outcome-driven dengan facilitator bersertifikat." },
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Outing kantor 2D1N — termasuk team building sebagai salah satu agenda." },
      { href: "/pricing", label: "Pricing Lengkap", description: "Pricing 4-tier untuk semua format corporate event Bandung." },
    ],
    relatedSlugs: ["bandung-outing-tier-system", "justify-outing-budget-to-finance", "5-pillar-corporate-outing-design"],
    howTo: {
      name: "Cara Hitung Budget Team Building Bandung yang Akurat",
      description: "5 langkah untuk menghitung dan mengalokasikan budget team building Bandung secara akurat sebelum kirim RFP ke vendor.",
      steps: [
        { name: "Tentukan format dan durasi", text: "Half-day (Rp 1,2–2 jt/pax), full-day (Rp 1,5–2,5 jt/pax), atau 2D1N (Rp 2,5–4,5 jt/pax). Format ditentukan oleh objective — refresh ringan = half-day, deep bonding = 2D1N." },
        { name: "Hitung pax aktual dan bukan estimasi", text: "Budget berubah signifikan antara 30, 60, dan 120 pax — karena venue fixed cost dibagi berbeda. Gunakan angka pax yang paling likely hadir, bukan kapasitas maksimum tim." },
        { name: "Breakdown 8 komponen biaya", text: "Venue (20–35%), facilitator (15–25%), activity & equipment (10–20%), F&B (20–30%), transport (8–15%), dokumentasi (5–10%), PM fee (8–15%), contingency (5–8%). Total angka-angka ini adalah budget minimum yang realistis." },
        { name: "Tambahkan buffer 10–15%", text: "Di luar contingency yang ada di proposal, sisakan 10–15% budget pribadi untuk kebutuhan last-minute yang legitimate (tambahan pax mendekati hari H, upgrade venue kalau ada yang cancel, kebutuhan khusus peserta)." },
        { name: "Evaluasi vendor dengan 5 pertanyaan kritis", text: "Apakah PM fee dibreak terpisah? Berapa contingency-nya? Siapa fasilitatornya dan apa credentials-nya? Dokumentasi termasuk atau not? Bisa kasih sample proposal dari event serupa? Vendor yang tidak bisa jawab dengan jelas — skip." },
      ],
    },
  },

  "cara-memilih-vendor-corporate-event-bandung": {
    slug: "cara-memilih-vendor-corporate-event-bandung",
    title: "Cara Memilih Vendor Corporate Event Bandung: 10 Kriteria dari Senior Planner",
    seoTitle: "Cara Memilih Vendor Corporate Event di Bandung",
    excerpt:
      "Panduan seleksi vendor corporate event Bandung yang tidak buang waktu. 10 kriteria evaluasi dari senior planner dengan 400+ event experience — dari RFP sampai kontrak.",
    metaDescription:
      "Cara memilih vendor corporate event Bandung yang tepat — 10 kriteria evaluasi, red flags, checklist RFP, dan pertanyaan wajib sebelum tanda tangan kontrak.",
    category: "Procurement Guide",
    tldr: [
      "Banyak masalah event berakar dari pemilihan vendor yang salah — bukan dari hari-H. Proses seleksi yang teliti di depan menghemat lebih banyak dari yang Anda bayangkan.",
      "10 kriteria: track record scale, proposal format, certified facilitator, physical office, discovery brief, risk register, insurance, post-event deliverables, payment terms, dan referensi langsung.",
      "Red flag paling sering diabaikan: vendor yang quote tanpa brief mendalam, tidak punya PM fee terpisah, dan tidak bisa tunjukkan sample proposal.",
      "Minta 3 referensi klien — hubungi langsung, bukan baca testimoni di website. Pertanyaan yang paling revealing: 'Apa yang tidak berjalan sesuai rencana dan bagaimana vendor handle-nya?'",
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-05-20",
    readTimeMin: 10,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Seleksi vendor corporate event adalah keputusan yang impact-nya jauh lebih besar dari angka budget. Vendor yang salah bisa destroy kesan satu annual gathering yang sudah di-anticipate seluruh tim selama setahun. Vendor yang tepat bisa transform corporate event jadi turning point cultural perusahaan.",
          "Artikel ini adalah criteria framework yang kami pakai saat audit vendor sebelum partnership — dari perspektif senior planner yang sudah 8 tahun di industri ini. Gunakan ini untuk evaluasi vendor Anda, termasuk kami.",
        ],
      },
      {
        heading: "Kriteria 1: Track record di skala yang mirip",
        paragraphs: [
          "Bukan hanya 'pernah handle 500 pax' — tapi 'pernah handle 500 pax dengan format yang mirip dengan kebutuhan Anda'. Vendor yang dominan handle 50 pax outing casual akan struggle di AGM 300 pax dengan multiple speaker dan hybrid setup.",
          "Yang harus ditanya: 'Boleh minta 3 case study event dengan pax dan format paling mirip dengan kebutuhan kami? Termasuk yang tidak berjalan 100% sesuai rencana?' Vendor yang tidak bisa atau tidak mau tunjukkan — red flag.",
        ],
      },
      {
        heading: "Kriteria 2: Format proposal — line-item vs lump-sum",
        paragraphs: [
          "Vendor profesional kirim proposal dengan breakdown per komponen: venue, F&B, activity, PM fee, dokumentasi, transport, contingency, dan margin. Anda bisa evaluasi setiap item.",
          "Vendor amatir atau yang tidak transparan kirim lump-sum: 'Total paket Rp 200 juta untuk 100 orang.' Tidak ada cara untuk tahu apakah angka itu wajar atau di-inflate di bagian tertentu.",
          "Rule of thumb: kalau vendor tidak bisa kasih breakdown per komponen setelah diminta, jangan lanjutkan diskusi.",
        ],
      },
      {
        heading: "Kriteria 3: Discovery brief sebelum quote",
        paragraphs: [
          "Vendor yang langsung kirim harga tanpa briefing — tidak pernah bisa deliver event yang benar-benar sesuai kebutuhan Anda. Mereka quote berdasarkan asumsi, bukan pemahaman.",
          "Discovery brief yang proper: 60–90 menit call/meeting untuk align objective, pax, timeline, budget range, unique requirements (dietary, accessibility, religious), dan expected outcome. Brief yang baik seharusnya membuat proposal yang keluar jauh lebih spesifik dan relevan.",
        ],
      },
      {
        heading: "Kriteria 4: Facilitator credentials",
        paragraphs: [
          "Untuk team building yang berbasis metodologi (Tuckman, DiSC, Belbin, experiential learning) — facilitator credentials sangat penting. Perbedaan antara facilitator bersertifikat dengan 'kakak outbound' biasa adalah perbedaan antara event yang mengubah team dynamics vs event yang hanya menghibur.",
          "Credentials yang relevan: ICF (International Coaching Federation), DISC certified practitioner, atau sertifikat dari institusi facilitasi terkemuka (ATD, IAF). Untuk outbound fisik: SOP keselamatan, first aid training, dan asuransi aktivitas.",
        ],
      },
      {
        heading: "Kriteria 5: Physical office dan tim tetap",
        paragraphs: [
          "Di Bandung, ada ratusan 'event organizer' yang hanya punya Instagram dan WhatsApp. Tidak ada kantor tetap, tidak ada tim tetap — mereka mobilize freelancer sesuai proyek.",
          "Risiko: tidak ada accountability kalau ada masalah, tidak ada continuity kalau PIC-nya ganti, dan tidak ada jaminan kualitas crew yang di-assign ke event Anda.",
          "Cek: alamat kantor yang bisa diverifikasi di Maps, tim full-time yang bisa ditemui, dan struktur organisasi yang jelas.",
        ],
      },
      {
        heading: "Kriteria 6: Risk register dan contingency plan",
        paragraphs: [
          "Event profesional punya risk register: daftar risiko yang teridentifikasi (cuaca, vendor gagal, pax naik last-minute, AV breakdown) dengan mitigation plan per item.",
          "Tanda vendor yang mature: mereka proaktif tunjukkan contingency plan tanpa diminta. Tanda vendor yang hanya bisa kerja kalau semua berjalan lancar: tidak ada dokumen risk register.",
          "Minimal yang harus ada: backup venue indoor kalau event outdoor, backup vendor AV, dan protokol kalau pax naik 20% dari agreed number.",
        ],
      },
      {
        heading: "Kriteria 7: Insurance peserta",
        paragraphs: [
          "Event dengan aktivitas fisik (outbound, hiking, water sports, high ropes) wajib punya accident insurance untuk peserta. Ini bukan opsional — ini obligation hukum dan etika.",
          "Yang harus ditanyakan: nama insurance provider, nomor polis, coverage amount per peserta, dan apakah include medical evac untuk event di lokasi terpencil.",
          "Vendor yang tidak bisa tunjukkan coverage ini — jangan sign kontrak.",
        ],
      },
      {
        heading: "Kriteria 8: Post-event deliverables",
        paragraphs: [
          "Event selesai bukan berarti pekerjaan vendor selesai. Deliverables post-event yang professional: highlight video dalam 48 jam (bukan 2 minggu kemudian), foto dokumentasi full event, attendance report, survey peserta, dan post-event debrief call.",
          "Tanpa deliverables ini, Anda tidak punya data untuk justify budget ke management tahun depan, tidak punya konten untuk komunikasi internal, dan tidak punya baseline untuk improve event berikutnya.",
        ],
      },
      {
        heading: "Kriteria 9: Payment terms yang wajar",
        paragraphs: [
          "Standard industri: 30% deposit setelah proposal disetujui, 70% sisa bayar 3–7 hari sebelum event execution. Ini melindungi kedua pihak.",
          "Red flag: vendor yang minta 100% di muka jauh sebelum event (risiko tinggi kalau vendor tidak deliver), atau vendor yang tidak minta deposit sama sekali (mungkin tidak punya modal kerja untuk book venue).",
          "Pastikan semua terms ada di kontrak tertulis — bukan hanya WhatsApp agreement.",
        ],
      },
      {
        heading: "Kriteria 10: Referensi — hubungi langsung, bukan baca testimoni",
        paragraphs: [
          "Testimoni di website diseleksi vendor — Anda hanya baca yang positif. Referensi langsung adalah ground truth.",
          "Minta minimal 3 referensi dari event dengan pax dan format mirip. Pertanyaan paling revealing: 'Apa yang tidak berjalan sesuai rencana di event itu, dan bagaimana vendor menanganinya?' Vendor yang baik punya cerita honest tentang masalah dan solusinya. Vendor yang hanya punya cerita sempurna — kemungkinan besar menyembunyikan sesuatu.",
        ],
      },
      {
        heading: "Dua hal yang sering lupa dicek",
        paragraphs: [
          "Di luar 10 kriteria di atas, ada dua hal yang jarang ditanyakan HR/GA tapi sering jadi sumber masalah:",
        ],
        numbered: [
          "Beban kerja PM Anda. Tanyakan siapa project manager yang akan pegang event Anda dan berapa event lain yang dia pegang di periode yang sama. Vendor besar kadang pitching dengan tim senior, lalu eksekusi diserahkan ke tim junior.",
          "Red flag di kontrak: deposit 100% non-refundable untuk semua skenario pembatalan, klausul 'perubahan sewaktu-waktu tanpa pemberitahuan', tidak ada SLA tertulis, dan tidak ada mekanisme penyelesaian sengketa.",
        ],
      },
      {
        heading: "Checklist RFP singkat untuk vendor corporate event",
        paragraphs: [
          "Kirimkan 5 pertanyaan ini sebelum invitation tender formal: (1) Boleh kirim 2 case study event dengan format dan pax mirip kami? (2) Proposal Anda breakdown per komponen atau lump-sum? (3) Siapa PM yang akan di-assign ke event kami dan apa credentials-nya? (4) Apakah ada asuransi peserta, dan apa coveragenya? (5) Apa deliverables post-event yang Anda berikan?",
          "Dari respons 5 pertanyaan ini, Anda bisa mencoret sebagian besar vendor yang tidak qualified sebelum masuk ke proses brief yang lebih dalam.",
        ],
      },
    ],
    internalLinks: [
      { href: "/event-organizer-corporate-bandung", label: "Event Organizer Corporate Bandung", description: "Lihat bagaimana kami measure up terhadap 10 kriteria ini." },
      { href: "/corporate-event-bandung", label: "Corporate Event Bandung", description: "Overview layanan corporate event B2B kami — 9 format untuk 20–1.500 pax." },
      { href: "/specialist-vs-generic-eo", label: "Specialist vs Generic EO", description: "12 perbedaan kritis antara specialist B2B dan generic event organizer." },
    ],
    relatedSlugs: ["5-pillar-corporate-outing-design", "biaya-team-building-bandung", "corporate-event-timeline-planning-checklist"],
    howTo: {
      name: "Cara Memilih Vendor Corporate Event Bandung yang Tepat",
      description: "Proses seleksi 5 tahap untuk menemukan vendor corporate event Bandung yang capable sebelum tanda tangan kontrak.",
      steps: [
        { name: "Kirim RFI dengan 5 pertanyaan kualifikasi", text: "Sebelum RFP formal, kirim 5 pertanyaan: track record skala serupa, format proposal, credentials PM dan fasilitator, asuransi peserta, dan post-event deliverables. Eliminasi vendor yang tidak bisa jawab dengan konkret." },
        { name: "Evaluasi proposal format", text: "Hanya lanjutkan dengan vendor yang kasih breakdown line-item per komponen — bukan lump-sum. Bandingkan apel dengan apel: pastikan semua vendor quote komponen yang sama." },
        { name: "Lakukan discovery brief dengan minimum 2 finalis", text: "Brief call 60–90 menit dengan 2 vendor terbaik. Evaluasi kualitas pertanyaan yang mereka ajukan — vendor yang bagus akan tanya tentang objective, audience, dan constraint, bukan hanya budget." },
        { name: "Hubungi 2 referensi langsung per vendor", text: "Telepon langsung — bukan email. Tanya satu pertanyaan ini: 'Apa yang tidak berjalan sesuai rencana dan bagaimana mereka handle-nya?' Jawaban honest = tanda vendor yang mature dan accountable." },
        { name: "Review kontrak sebelum sign", text: "Pastikan tertulis: scope pekerjaan yang jelas, payment terms (30/70%), deliverables post-event dengan deadline, force majeure clause, dan kebijakan pembatalan. Kontrak yang ambigu adalah risiko yang Anda tanggung sendiri." },
      ],
    },
  },

  "corporate-gathering-vs-outing-kantor": {
    slug: "corporate-gathering-vs-outing-kantor",
    title: "Corporate Gathering vs Outing Kantor: Mana yang Perusahaan Anda Butuhkan?",
    seoTitle: "Corporate Gathering vs Outing Kantor: Pilih Mana?",
    excerpt:
      "Banyak HR mix up corporate gathering dan outing kantor — format, budget, dan outcome-nya sangat berbeda. Panduan decision framework dari 400+ events.",
    metaDescription:
      "Perbedaan corporate gathering vs outing kantor — format, budget, tujuan, venue, dan kapan memilih masing-masing. Decision framework dari senior planner.",
    category: "Format Guide",
    tldr: [
      "Corporate gathering = event formal perusahaan (awarding, gala dinner, company update) — biasanya 2–3 hari di hotel berbintang. Budget Rp 3,5–7 jt/pax.",
      "Outing kantor = refresh dan bonding informal (villa, outdoor camp) — biasanya 1–2 hari. Budget Rp 1,5–5 jt/pax.",
      "Memilih format yang salah = budget lebih besar dari yang dibutuhkan ATAU outcome yang tidak tercapai.",
      "Decision criteria: kalau ada elemen seremonial (awarding, CEO speech, annual review) → gathering. Kalau tujuan utama refresh dan bonding → outing.",
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-05-20",
    updatedDate: "2027-01-02",
    readTimeMin: 8,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Dari 400+ event yang kami deliver, ada satu misconception yang konsisten: banyak HR menggunakan istilah 'gathering' dan 'outing' secara interchangeable. Padahal dua format ini sangat berbeda dari sisi objective, venue requirement, production, dan budget.",
          "Memilih format yang salah punya konsekuensi konkret: Anda bayar premium untuk production gathering tapi yang dibutuhkan sebenarnya hanya refresh outing — atau sebaliknya, event gagal deliver karena format outing casual tidak cukup structured untuk company update yang penting.",
        ],
      },
      {
        heading: "Definisi dan karakteristik utama",
        paragraphs: [
          "Corporate Gathering adalah event tahunan formal perusahaan dengan elemen ceremonial. Komponen standar: opening ceremony, CEO/direktur address, company update (business review, target tahun depan), awarding night, gala dinner, dan entertainment. Biasanya berlangsung 2–3 hari di hotel berbintang atau resort premium.",
          "Outing Kantor adalah program refresh dan team bonding yang lebih informal. Fokus: istirahat dari rutinitas kantor, membangun koneksi personal antar kolega. Komponen: activities leisure (outbound ringan, hiking, workshop seru), makan bersama, dan waktu bebas. Biasanya 1–2 hari di villa atau outdoor venue.",
        ],
      },
      {
        heading: "Perbedaan 7 dimensi kritis",
        paragraphs: [
          "1. Tujuan utama: Gathering → komunikasi company update + recognition karyawan + celebration milestone. Outing → refresh, decompression, team bonding informal.",
          "2. Formalitas: Gathering → formal, ada dress code, protokol MC, susunan acara ketat. Outing → casual, bebas, tidak ada protokol ceremonial.",
          "3. Venue: Gathering → hotel bintang 4–5 dengan ballroom dan stage production. Outing → villa privat, resort, outdoor camp, atau glamping.",
          "4. Produksi event: Gathering → AV stage profesional, dekorasi, lighting, MC formal, live band untuk gala. Outing → sound system sederhana, dekorasi minimal, MC informal.",
          "5. Budget: Gathering → Rp 3,5–7 juta per pax untuk program premium. Outing → Rp 1,5–5 juta per pax.",
          "6. Timeline persiapan: Gathering → 8–12 minggu minimum. Outing → 3–6 minggu cukup untuk kebanyakan kasus.",
          "7. Ukuran optimal: Gathering → 100–800 pax. Outing → 20–500 pax (lebih intimate lebih efektif).",
        ],
      },
      {
        heading: "Framework keputusan: pilih yang mana?",
        paragraphs: [
          "Jawab 4 pertanyaan ini untuk tentukan format yang tepat:",
          "Pertanyaan 1: Apakah ada elemen ceremonial yang tidak bisa di-skip? (CEO speech, awarding, company update resmi) → Jika ya, ini GATHERING. Elemen ceremonial tidak efektif di format outing yang casual.",
          "Pertanyaan 2: Apakah tujuan utama adalah refresh dan bonding personal antar peserta? → Jika ya, ini OUTING. Gathering yang terlalu formal justru mengurangi natural bonding.",
          "Pertanyaan 3: Berapa pax dan berapa budget per pax yang realistic? → Di bawah 100 pax dengan budget Rp 2–3 jt/pax → lebih cocok outing. 150+ pax dengan budget Rp 4 jt+/pax → gathering bisa fully executed.",
          "Pertanyaan 4: Apakah ini event tahunan utama perusahaan? → Jika ya, dan ada multiple stakeholder (direksi, seluruh karyawan), gathering memberikan impact komunikasional yang outing tidak bisa.",
        ],
        callout: {
          label: "Decision Matrix",
          text: "Format hybrid juga exist: gathering 2D1N di mana siang Day 1 diisi program outing bonding, lalu malamnya ceremony formal dan awarding. Format ini sweet spot untuk perusahaan yang mau maximize kedua objective — tapi budget-nya lebih tinggi daripada outing biasa karena ada dua kebutuhan produksi sekaligus.",
        },
      },
      {
        heading: "Kapan harus hybrid?",
        paragraphs: [
          "Format hybrid gathering + outing optimal kalau: (1) Anda punya agenda ceremonial SEKALIGUS ingin bonding yang deep — tidak mau sacrifice salah satunya. (2) Budget Rp 4–7 jt/pax dan 150+ pax — skala yang support dua hari program penuh. (3) Timeline persiapan 10+ minggu — hybrid butuh koordinasi lebih kompleks.",
          "Contoh timeline hybrid 2D1N: Day 1 tiba pagi menjelang siang, team building atau outing activities sampai sore, lalu gala dinner + awarding di malam hari. Day 2 pagi aktivitas ringan, company update singkat, makan siang, lalu pulang. Awarding sengaja ditaruh di malam pertama karena di Day 2 peserta sudah bersiap check-out.",
        ],
      },
      {
        heading: "Kesalahan paling sering: format tidak cocok dengan tujuan",
        paragraphs: [
          "Mismatch yang paling sering kami temui: budget dan logistik level gathering dipakai untuk tujuan yang sebenarnya cukup dengan outing. Hasilnya overspend — tim tidak butuh ballroom dan awarding, mereka butuh bonding santai.",
          "Kebalikannya juga sering: acara tahunan utama yang seharusnya jadi momen besar perusahaan dieksekusi dengan format outing minimalis. Tim merasa kurang diapresiasi dan manajemen menilai acaranya 'kurang berkesan'.",
          "Patokan cepat: kalau tujuan acaranya mengandung kata 'perayaan', 'milestone', 'alignment', atau 'awarding' — pilih gathering. Kalau isinya 'refresh', 'bonding', atau 'recharge' — outing sudah cukup.",
        ],
      },
      {
        heading: "Budget realistis per format",
        paragraphs: [
          "Outing kantor Bandung: Half-day Rp 1,2–2 jt/pax, 1 hari penuh Rp 1,5–2,5 jt/pax, 2D1N Rp 2,5–5 jt/pax.",
          "Corporate gathering Bandung: 2D1N hotel bintang 4–5 Rp 3,5–6 jt/pax. 3D2N premium Rp 5–8 jt/pax. Penambahan elemen (live band, dekorasi custom, awarding trophy premium) bisa tambah Rp 500 ribu–1 jt/pax.",
          "Format hybrid: 2D1N outing + ceremony Rp 4–7 jt/pax, 3D2N hybrid premium Rp 6–9 jt/pax.",
        ],
      },
      {
        heading: "Contoh: tiga situasi, tiga pilihan",
        paragraphs: [
          "Supaya lebih kebayang, ini tiga situasi umum (ilustrasi, bukan klien tertentu) dan format yang kami sarankan:",
        ],
        bullets: [
          "Satu divisi berisi 40 orang baru menyelesaikan proyek panjang dan butuh jeda. Tidak ada pengumuman resmi. → Outing 1 hari atau 2D1N di villa.",
          "Perusahaan 200 orang ingin menyampaikan arah tahun depan dan memberi penghargaan masa kerja. → Gathering di hotel atau resort dengan ballroom.",
          "Perusahaan 150 orang dari beberapa cabang jarang bertemu, tapi direksi juga ingin ada malam penghargaan. → Hybrid 2D1N: bonding di siang hari, awarding di malam hari.",
        ],
      },
      {
        heading: "Checklist brief sebelum menghubungi vendor",
        paragraphs: [
          "Apa pun formatnya, proposal akan jauh lebih akurat kalau informasi ini sudah ada:",
        ],
        numbered: [
          "Satu kalimat tujuan acara yang sudah disetujui pimpinan.",
          "Daftar sesi yang wajib ada, misalnya sambutan direksi atau awarding.",
          "Perkiraan jumlah peserta dan kota asal mereka.",
          "Dua pilihan tanggal dan durasi yang memungkinkan.",
          "Rentang budget per orang, termasuk apakah transportasi sudah dihitung.",
          "Nama satu orang yang berhak mengambil keputusan akhir.",
        ],
      },
      {
        heading: "Pertanyaan yang sering muncul",
        paragraphs: [],
        bullets: [
          "Apakah gathering harus menginap? Tidak. Gathering satu hari tetap bisa jalan kalau agendanya ringkas. Menginap lebih pas kalau ada malam penghargaan atau peserta datang dari luar kota.",
          "Bolehkah ada awarding kecil di acara outing? Boleh. Beberapa penghargaan santai saat makan malam tidak mengubah outing jadi gathering. Yang mengubahnya adalah kebutuhan panggung, layar, dan susunan acara resmi.",
          "Apa bedanya employee gathering dan corporate gathering? Employee gathering berfokus pada karyawan dan suasananya lebih akrab. Corporate gathering biasanya lebih seremonial dan bisa melibatkan mitra atau tamu perusahaan.",
          "Bagaimana kalau direksi dan karyawan ingin format berbeda? Kembali ke tujuan acaranya. Kalau keduanya sama penting, pakai format hybrid dan pisahkan sesi formal dari sesi santai dengan jelas di rundown.",
        ],
      },
      {
        paragraphs: [
          "Masih ragu memilih antara corporate gathering dan outing kantor? Kirim tujuan acara, jumlah peserta, dan perkiraan budget. Kami bantu bandingkan kedua formatnya dalam proposal 24 jam.",
        ],
      },
    ],
    internalLinks: [
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Annual gathering formal — awarding night, gala dinner, opening ceremony." },
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Outing kantor 1–2 hari: villa, resort, outdoor Bandung area." },
      { href: "/employee-gathering-bandung", label: "Employee Gathering Bandung", description: "Gathering karyawan yang lebih intimate — departemen atau cross-team." },
    ],
    relatedSlugs: ["cara-pilih-venue-corporate-gathering-bandung", "raker-dan-outing-kantor-digabung", "biaya-team-building-bandung"],
    howTo: {
      name: "Cara Memutuskan Antara Corporate Gathering atau Outing Kantor",
      description: "4 pertanyaan untuk menentukan format event perusahaan yang tepat — gathering formal atau outing informal.",
      steps: [
        { name: "Identifikasi ada tidaknya elemen ceremonial", text: "Apakah ada CEO speech, awarding karyawan, atau company update resmi yang harus disampaikan? Kalau ya → gathering. Elemen ini tidak efektif di format outing casual." },
        { name: "Tentukan tujuan utama", text: "Tujuan utama refresh dan bonding personal antar kolega? → Outing. Tujuan utama komunikasi company direction + recognition? → Gathering. Keduanya sekaligus? → Hybrid 2D1N." },
        { name: "Cocokkan dengan pax dan budget", text: "Di bawah 100 pax dengan budget Rp 2–3 jt/pax → outing optimal. 150+ pax dengan budget Rp 4 jt+/pax → gathering bisa fully executed. Hybrid butuh Rp 4–7 jt/pax untuk 2D1N." },
        { name: "Tentukan timeline dan persiapan", text: "Gathering butuh 8–12 minggu persiapan minimum. Outing bisa 3–6 minggu. Kalau timeline sempit → outing lebih realistis." },
      ],
    },
  },



  "incentive-trip-perusahaan-panduan-lengkap": {
    slug: "incentive-trip-perusahaan-panduan-lengkap",
    title: "Incentive Trip Perusahaan: Panduan Lengkap Budget, Destinasi & ROI 2026",
    seoTitle: "Incentive Trip Perusahaan: Budget, Destinasi & Tips",
    excerpt:
      "Incentive travel bukan sekadar liburan gratis karyawan — ini strategic tool untuk boost performance dan retensi. Panduan komprehensif dari planning hingga ROI measurement.",
    metaDescription:
      "Panduan incentive trip perusahaan 2026: budget per pax, destinasi Indonesia & Asia, alur perencanaan, dan cara mengukur dampaknya.",
    category: "Incentive Travel",
    tldr: [
      "Incentive trip berbeda dari outing biasa — ini reward terstruktur untuk top performer berdasarkan KPI, bukan company-wide gathering.",
      "Budget realistic: Rp 5–12 juta/pax untuk domestic premium (Bali, Lombok). Rp 15–35 juta/pax untuk internasional (Singapura, Bangkok, Tokyo).",
      "Incentive trip bekerja sebagai motivator karena hadiahnya berupa pengalaman dan pengakuan — sesuatu yang lebih diingat dibanding bonus tunai yang cepat habis.",
      "Threshold peserta ideal: 15–80 pax. Di atas 100 pax, rasa exclusivity menurun dan logistik jadi kompleks.",
    ],
    heroImage: IMAGES.heroMain,
    publishDate: "2026-06-02",
    readTimeMin: 11,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Incentive trip adalah salah satu employee reward program dengan ROI tertinggi yang ada — tapi juga salah satu yang paling sering dieksekusi dengan cara yang salah. Banyak perusahaan memperlakukan incentive trip seperti outing massal biasa, kehilangan semua elemen yang membuat program ini efektif sebagai motivasi tool.",
          "Dari pengalaman kami mendesain dan mengeksekusi incentive program untuk 50+ perusahaan Indonesia, ada pattern jelas antara program yang berhasil boost performance jangka panjang dan yang hanya jadi liburan satu kali tanpa impact.",
        ],
      },
      {
        heading: "Apa Itu Incentive Trip dan Bedanya dari Outing Biasa?",
        paragraphs: [
          "Incentive trip adalah perjalanan reward yang diberikan secara selective kepada karyawan yang mencapai threshold performa tertentu — bukan company-wide event untuk semua. Ini yang membedakannya dari outing kantor atau corporate gathering.",
          "Komponen utama program incentive yang efektif: (1) Threshold KPI yang jelas dan dipublikasikan jauh sebelumnya — minimal 6 bulan sebelum trip. (2) Eksklusivitas yang terasa — peserta 15–80 pax maksimal. (3) Experience level di atas standar outing biasa — destinasi aspirasional, hotel bintang 5, experience premium. (4) Recognition moment selama trip — awarding, shoutout personal, foto kenangan.",
        ],
        callout: {
          label: "Key Difference",
          text: "Outing kantor = reward untuk semua karyawan. Incentive trip = reward untuk top performer berdasarkan KPI. Mencampur keduanya menghilangkan efek motivasi dari incentive program.",
        },
      },
      {
        heading: "Budget Incentive Trip: Domestic vs Internasional",
        paragraphs: [
          "Kesalahan umum: budget incentive trip sama dengan outing biasa. Incentive trip harus terasa 'lebih' dari pengalaman biasa agar efektif sebagai motivasi tool. Rule of thumb: budget incentive minimum 1.5–2× outing standar.",
        ],
        numbered: [
          "Domestic Premium (Bali 3D2N): Rp 5–8 jt/pax untuk 30–60 pax. Include: direct flight PP, hotel bintang 5, private activities (sea walking, private dinner, spa), recognition dinner.",
          "Domestic Bespoke (Labuan Bajo 4D3N): Rp 8–14 jt/pax untuk 20–40 pax. Include: charter flight atau business class, private liveaboard atau resort Komodo, exclusive guided experience.",
          "Internasional Budget (Singapura/Kuala Lumpur 3D2N): Rp 12–18 jt/pax. Include: penerbangan business class, hotel bintang 5, private city experience, recognition gala.",
          "Internasional Premium (Bangkok/Tokyo 4D3N): Rp 18–28 jt/pax. Include: business class, luxury hotel, private experiences (cooking class dengan chef berbintang, private temple tour), merchandise premium.",
          "Internasional Prestige (Paris/Dubai 5D4N): Rp 35–60 jt/pax untuk President's Club tier. Full VIP treatment dari departure sampai return.",
        ],
      },
      {
        heading: "Destinasi Incentive Trip Paling Populer 2026",
        paragraphs: [
          "Pilihan destinasi harus aspirasional tapi realistis dari sisi travel document untuk karyawan Indonesia (visa on arrival atau visa-free jadi pertimbangan penting).",
        ],
        bullets: [
          "Bali — perennial favorite, no visa, direct flight dari semua kota besar. Sweet spot antara premium experience dan familiarity.",
          "Lombok/Labuan Bajo — lebih ekslusif dari Bali, cocok untuk tim yang sering ke Bali dan butuh differentiator.",
          "Singapura — cosmopolitan, no visa, 2 jam dari Jakarta. Shopping + fine dining + F1 race experience populer.",
          "Bangkok — visa-free, value-for-money tinggi, culture experience kaya. Thai culinary experience + Chao Phraya cruise jadi highlight.",
          "Tokyo/Osaka — Jepang tetap aspirasional. Japan Approved Destination mendorong visa on arrival untuk grup terorganisasi.",
          "Dubai — untuk President's Club tier. Luxury positioning, Burj Khalifa, desert safari premium.",
        ],
      },
      {
        heading: "Incentive trip vs annual company trip: jangan dicampur",
        paragraphs: [
          "Annual company trip itu inklusif — semua karyawan ikut, tujuannya perayaan dan bonding. Incentive trip itu eksklusif — hanya untuk yang mencapai target, tujuannya apresiasi dan motivasi. Mencampur keduanya justru merusak dua-duanya:",
        ],
        bullets: [
          "Karyawan yang tidak diajak ke 'annual trip' merasa tersisih, walaupun alasannya performa",
          "Incentive trip yang pesertanya terlalu banyak kehilangan rasa spesialnya",
          "Manajemen sulit menjelaskan budget ke Finance karena tujuan programnya tidak jelas",
        ],
      },
      {
        heading: "Cara Mengukur Dampak Incentive Trip",
        paragraphs: [
          "Dampak incentive trip memang tidak muncul di laporan keuangan bulan depan — tapi bisa diukur kalau disiapkan dari awal. Empat indikator yang kami sarankan dipantau HRD:",
        ],
        numbered: [
          "Retensi top performer: bandingkan tingkat resign peserta incentive trip vs top performer yang tidak ikut, 6–12 bulan setelah trip. Biaya mengganti satu top performer biasanya jauh di atas biaya trip-nya.",
          "Performa menjelang threshold: pantau pencapaian target di bulan-bulan sebelum batas kualifikasi, dibanding periode yang sama tahun lalu tanpa program.",
          "Repeat performance: berapa banyak peserta tahun ini yang kembali mencapai threshold tahun berikutnya.",
          "Daya tarik program: survei singkat ke karyawan yang belum lolos — apakah trip ini jadi motivasi, dibanding bentuk reward lain.",
        ],
      },
      {
        heading: "Timeline Planning Incentive Trip",
        paragraphs: [
          "Incentive trip membutuhkan planning lebih panjang dari outing biasa karena: (1) koordinasi visa internasional, (2) penyesuaian peak season destinasi, (3) announcement program ke karyawan harus jauh di awal agar ada cukup waktu untuk motivasi effect.",
        ],
        bullets: [
          "12 bulan sebelum trip: announce program, set KPI threshold, komunikasikan destinasi (create excitement)",
          "9 bulan: vendor selection, preliminary venue booking untuk peak season",
          "6 bulan: finalize vendor, mulai proses visa (untuk destinasi yang butuh visa)",
          "3 bulan: confirm qualified winners, personalized communication ke peserta",
          "6–8 minggu: finalize logistics, dietary, flight arrangements, recognition program design",
          "2 minggu: briefing pack ke peserta, last-minute logistics lock",
        ],
      },
    ],
    internalLinks: [
      { href: "/incentive-trip-bandung", label: "Incentive Trip Bandung", description: "Paket incentive trip premium di Bandung & Jawa Barat." },
      { href: "/executive-offsite-bandung", label: "Executive Offsite Bandung", description: "Format premium untuk C-suite team." },
      { href: "/pricing", label: "Pricing Guide", description: "BOTS™ pricing tiers — Foundation sampai Bespoke." },
    ],
    relatedSlugs: ["justify-outing-budget-to-finance", "executive-offsite-perusahaan-panduan"],
  },

  "executive-offsite-perusahaan-panduan": {
    slug: "executive-offsite-perusahaan-panduan",
    title: "Executive Offsite Perusahaan: Format, Budget & Cara Mengeksekusinya dengan Benar",
    seoTitle: "Executive Offsite Perusahaan: Format & Budget",
    excerpt:
      "Executive offsite bukan sekadar rapat di luar kantor — kalau didesain benar, ini adalah accelerator keputusan strategis dan alignment C-suite yang tidak bisa digantikan oleh Zoom meeting.",
    metaDescription:
      "Panduan executive offsite: format sesi, budget Rp 5–15 jt/pax, venue terbaik di Bandung, dan cara membuat sesi C-level menghasilkan keputusan.",
    category: "Executive Events",
    tldr: [
      "Executive offsite yang efektif bukan sekadar rapat di luar kota — ada agenda, fasilitasi, dan tindak lanjutnya dirancang supaya sesi itu berakhir dengan keputusan konkret.",
      "Kisaran budget 2D1N: Rp 5–9 jt/pax tanpa fasilitator eksternal, Rp 9–15 jt/pax dengan fasilitator strategi.",
      "Sweet spot peserta: 8–25 orang. Lebih kecil lebih baik — setiap eksekutif harus punya voice yang bermakna.",
      "5 output yang wajib ada: clarity on top 3 strategic priorities, assigned accountability, 90-day commitment, follow-up mechanism, dan documented decisions.",
    ],
    heroImage: IMAGES.caseStudyExecutive,
    publishDate: "2026-06-03",
    updatedDate: "2027-01-09",
    readTimeMin: 9,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Berapa banyak executive offsite yang Anda hadiri di mana pada akhirnya tidak ada yang berubah? Rapat berjalan 2 hari, presentasi bagus, energi tinggi di hari terakhir — tapi 3 bulan kemudian business as usual kembali.",
          "Masalahnya bukan niatnya. Masalahnya adalah design-nya. Offsite yang gagal menghasilkan alignment biasanya jatuh ke salah satu dari tiga jebakan: agenda yang terlalu padat (tidak ada ruang untuk explorasi), tidak ada facilitator yang netral (dominasi satu atau dua suara), atau tidak ada commitment mechanism post-offsite.",
        ],
      },
      {
        heading: "Apa yang Membuat Executive Offsite Berbeda dari Meeting Biasa?",
        paragraphs: [
          "Ada tiga hal yang membuat diskusi di luar kantor terasa berbeda: suasana baru (jauh dari meja kerja dan rapat lain yang menunggu), hierarki yang lebih cair (orang lebih leluasa bicara di luar ruang rapat direksi), dan komitmen waktu (memblokir 2 hari menandakan bahwa agenda ini serius).",
          "Tapi ketiganya hanya aktif kalau offsite didesain dengan benar. Venue mewah tanpa agenda yang terstruktur hanya menghasilkan bonding tanpa clarity. Agenda padat tanpa waktu untuk percakapan informal kehilangan insight yang sering muncul di luar sesi formal.",
        ],
      },
      {
        heading: "Format Executive Offsite yang Kami Rekomendasikan",
        paragraphs: [
          "Untuk executive offsite 2 hari 1 malam, ini kerangka yang kami sarankan. Sesuaikan durasinya dengan jumlah keputusan yang harus diambil:",
        ],
        numbered: [
          "Pre-work (2 minggu sebelum): setiap peserta submit 1-page strategic brief — 3 prioritas utama mereka dan 1 keputusan yang perlu team alignment. Fasilitator synthesize jadi pre-read material.",
          "Day 1 Morning — Context Setting (3 jam): landscape review, data-driven, bukan opini. Apa yang berubah dari last offsite? Apa yang expected dalam 12–18 bulan? Facilitator-led, tidak ada PowerPoint dari satu peserta.",
          "Day 1 Afternoon — Strategic Options (3 jam): 3–5 strategic options dipaparkan dan di-debate. Structured disagreement — setiap peserta harus berikan 1 challenge per option. Tulis, bukan verbal, untuk menghindari groupthink.",
          "Day 1 Evening — Informal Setting: dinner informal, tidak ada agenda, conversation organik. Sering kali insight terbaik muncul di sini.",
          "Day 2 Morning — Prioritization + Commitment (3 jam): narrow ke top 3 priorities, assign champion per priority, define 90-day milestones. Setiap keputusan harus punya nama pemilik.",
          "Day 2 Afternoon — Close + Follow-up Mechanism (2 jam): document decisions, schedule 30-day check-in, set accountability structure. CEO close dengan commitment statement.",
        ],
      },
      {
        heading: "Budget Executive Offsite: Breakdown Realistis",
        paragraphs: [
          "Executive offsite memiliki komponen biaya yang berbeda dari outing regular — facilitator dan venue privacy adalah dua yang paling signifikan.",
        ],
        bullets: [
          "Venue exclusive (villa private atau resort suite): Rp 15–40 jt/malam untuk kapasitas 15–25 orang di Lembang atau Pangalengan premium",
          "F&B premium (all-day working meal): Rp 500–800 ribu/orang/hari termasuk coffee break, lunch, dinner",
          "External strategy facilitator (opsional): Rp 30–80 jt/hari untuk certified senior strategist",
          "Pre-work design + material: Rp 5–15 jt untuk synthesis brief, visual summary, decision documentation",
          "AV minimal (projector, whiteboard premium, printing): Rp 3–8 jt",
          "Total estimasi 2D1N tanpa facilitator: Rp 5–9 jt/pax. Dengan facilitator: Rp 9–15 jt/pax",
        ],
      },
      {
        heading: "Venue Executive Offsite Terbaik di Bandung & Jawa Barat",
        paragraphs: [
          "Tidak semua venue premium cocok untuk executive offsite. Yang kami cari: privacy (bukan resort yang campur dengan tamu retail), acoustic yang baik untuk working session, dan suasana yang mendorong focus tanpa distraksi.",
        ],
        bullets: [
          "Pangalengan area — paling remote dan quiet di Jawa Barat. Perkebunan teh dengan private villa. Cocok untuk refleksi strategis mendalam.",
          "Lembang hillside private villas — lebih mudah dijangkau dari Jakarta dibanding Pangalengan, privacy tinggi, scenic. Waktu tempuh sangat tergantung lalu lintas, jadi hindari jam padat akhir pekan. Banyak villa dengan dedicated meeting space.",
          "Ciwidey — natural setting, fresh air, cocok untuk full-day working session yang butuh 'fresh eyes'.",
          "Bandung kota boutique hotel — untuk offsite yang butuh urban accessibility (tamu internasional, COO dari luar kota). Pilih hotel butik bukan chain besar untuk atmosphere yang lebih private.",
        ],
      },
      {
        heading: "5 Output yang Harus Ada dari Executive Offsite",
        paragraphs: [
          "Keberhasilan executive offsite tidak diukur dari betapa enaknya venue atau betapa serunya diskusinya — diukur dari keputusan konkret yang terimplementasi setelahnya. Lima deliverable yang wajib ada:",
        ],
        numbered: [
          "Top 3 Strategic Priorities — terdefinisi dengan jelas, tidak boleh lebih dari 3 (lebih dari 3 artinya tidak ada prioritas).",
          "Accountability Map — setiap priority punya satu nama pemilik (champion), bukan committee.",
          "90-Day Milestone — concrete output apa yang expected dari setiap priority dalam 90 hari pertama.",
          "Decision Log — semua keputusan yang dibuat selama offsite didokumentasikan: apa keputusannya, siapa yang memutuskan, apa pertimbangannya. Bisa dijadikan referensi saat ada ambiguitas.",
          "Follow-up Mechanism — jadwal 30-day check-in yang sudah dimasukkan ke kalender sebelum offsite selesai. Accountability tidak terjadi otomatis.",
        ],
      },
      {
        heading: "Kapan offsite belum perlu diadakan?",
        paragraphs: [
          "Kadang jawaban paling jujur adalah: belum sekarang. Tunda dulu kalau salah satu dari kondisi ini masih berlaku:",
        ],
        bullets: [
          "Keputusannya sudah dibuat dan offsite hanya dipakai untuk mengumumkan. Cukup adakan rapat singkat yang jelas.",
          "Orang yang memegang keputusan tidak bisa hadir penuh. Lebih baik geser tanggal daripada mengulang diskusi.",
          "Data dasarnya belum siap. Tanpa angka yang disepakati, sesi strategi mudah berubah jadi debat soal data siapa yang benar.",
          "Ada konflik pribadi yang belum dibicarakan. Selesaikan dulu lewat percakapan terpisah, jangan di depan seluruh tim direksi.",
        ],
      },
      {
        heading: "Checklist kerahasiaan sebelum berangkat",
        paragraphs: [
          "Offsite direksi sering membahas hal yang belum boleh keluar ruangan: perubahan struktur, rencana akuisisi, atau angka kinerja. Pastikan hal ini beres sebelum hari H:",
        ],
        numbered: [
          "Minta venue tidak memasang nama perusahaan atau judul acara di papan informasi.",
          "Pastikan ruang rapat tidak berdinding tipis atau bersebelahan dengan acara lain.",
          "Sepakati NDA dengan vendor, fasilitator, dan kru yang masuk ke ruangan.",
          "Tentukan sesi mana yang boleh difoto dan mana yang tidak.",
          "Tunjuk satu orang untuk mengumpulkan catatan, kertas flipchart, dan file presentasi setelah selesai.",
        ],
      },
      {
        heading: "FAQ executive offsite perusahaan",
        paragraphs: [
          "Berapa hari yang ideal? — Satu hari cukup kalau hanya ada satu keputusan besar. Untuk rencana tahunan, 2 hari 1 malam memberi waktu untuk berpikir ulang sebelum berkomitmen.",
          "Apakah perlu fasilitator dari luar? — Tidak selalu. Fasilitator eksternal paling terasa manfaatnya kalau CEO ingin ikut berdiskusi penuh, atau kalau ada topik sensitif yang butuh pihak netral.",
          "Boleh ditambah aktivitas santai? — Boleh, asal tidak memakan waktu sesi utama. Jalan pagi di kebun teh atau makan malam panjang biasanya lebih cocok daripada games kompetitif.",
          "Apa bedanya dengan leadership retreat? — Executive offsite berfokus pada keputusan perusahaan. Leadership retreat berfokus pada pengembangan para pemimpinnya.",
          "Kapan waktu yang tepat di 2027? — Hindari pekan libur Idulfitri di bulan Maret dan masa tutup buku. Kalau hasilnya dipakai untuk menyusun rencana 2028, jadwalkan sebelum proses budgeting dimulai.",
        ],
      },
      {
        paragraphs: [
          "Sedang menyiapkan executive offsite? Ceritakan jumlah peserta dan keputusan yang ingin dihasilkan. Kami siapkan opsi venue privat di Bandung dan sekitarnya, lengkap dengan proposal dalam 24 jam.",
        ],
      },
    ],
    internalLinks: [
      { href: "/executive-offsite-bandung", label: "Executive Offsite Bandung", description: "Paket executive offsite dengan venue premium di Bandung." },
      { href: "/leadership-retreat-jawa-barat", label: "Leadership Retreat Jawa Barat", description: "Format retreat untuk leadership development." },
      { href: "/methodology", label: "Methodology Kami", description: "5-Pillar framework yang kami terapkan di setiap executive session." },
    ],
    relatedSlugs: ["leadership-retreat-format-sesi", "5-pillar-corporate-outing-design", "post-merger-cultural-bonding"],
  },

  "corporate-event-timeline-planning-checklist": {
    slug: "corporate-event-timeline-planning-checklist",
    title: "Timeline Persiapan Event Kantor: Checklist 12 Minggu dari Brief sampai Laporan",
    seoTitle: "Timeline Persiapan Event Kantor: Checklist 12 Minggu",
    excerpt:
      "Event kantor yang mulus hampir selalu disiapkan dari jauh hari. Ini timeline 12 minggu yang kami pakai — apa yang harus beres di tiap fase, dan apa yang bisa dikompromikan kalau waktunya mepet.",
    metaDescription:
      "Timeline persiapan event kantor 12 minggu: checklist per fase dari brief, venue, kontrak, logistik, sampai laporan. Plus versi kilat 4–6 minggu.",
    category: "Planning Guide",
    tldr: [
      "Idealnya 8–12 minggu untuk outing atau gathering 1–2 hari. Gathering besar dengan gala/awarding atau 200+ pax: mulai 12–16 minggu sebelumnya.",
      "Fase paling menentukan ada di 6 minggu pertama: brief jelas, venue terkunci, kontrak ditandatangani. Sisanya eksekusi.",
      "Kunci tanggal venue dulu, baru detail acara. Di Bandung, akhir pekan musim liburan dan Desember cepat penuh.",
      "Waktu mepet (4–6 minggu) masih bisa — asal scope dipangkas dan keputusan diambil cepat.",
    ],
    heroImage: IMAGES.caseStudyTeamBuilding,
    publishDate: "2026-05-29",
    updatedDate: "2026-12-05",
    readTimeMin: 7,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        paragraphs: [
          "Hampir semua event kantor yang berantakan di hari-H punya pola yang sama: persiapannya dikejar-kejar. Venue dipilih dari yang tersisa, rundown baru jadi H-3, dan daftar peserta masih berubah di grup WhatsApp malam sebelum berangkat.",
          "Timeline di bawah ini adalah kerangka 12 minggu yang kami pakai untuk outing, gathering, dan team building 1–2 hari. Pakai sebagai checklist — centang tiap poin, dan Anda tahu persis apa yang belum beres.",
        ],
      },
      {
        heading: "Berapa lama waktu persiapan yang ideal?",
        paragraphs: [
          "Patokan kasar berdasarkan jenis acara:",
        ],
        bullets: [
          "Outing atau team building 1 hari, di bawah 100 pax: 6–8 minggu",
          "Gathering 2D1N, 50–200 pax: 8–12 minggu",
          "Gathering besar dengan gala/awarding atau 200+ pax: 12–16 minggu",
          "Musim ramai (Desember, libur sekolah, long weekend): tambah 2–4 minggu supaya aman",
        ],
        callout: {
          label: "Kenapa selama itu?",
          text: "Bukan karena acaranya rumit, tapi karena approval internal. Budget perlu disetujui, tanggal harus cocok dengan kalender direksi, dan peserta perlu konfirmasi. Bagian inilah yang paling sering makan waktu.",
        },
      },
      {
        heading: "Minggu 1–2: Brief & approval budget",
        paragraphs: [],
        numbered: [
          "Tulis tujuan acara dalam satu kalimat — misalnya 'apresiasi akhir tahun sekaligus kick-off target tahun depan'. Kalimat ini jadi patokan semua keputusan berikutnya.",
          "Kunci angka kasar: jumlah peserta, durasi (1 hari atau 2D1N), dan range budget per pax.",
          "Siapkan 2–3 opsi tanggal, jangan cuma satu.",
          "Brief vendor. Kalau tujuan, pax, dan budget sudah jelas, 15–30 menit cukup.",
          "Ajukan budget ke atasan atau direksi lengkap dengan tujuan acaranya — bukan sekadar angka.",
        ],
      },
      {
        heading: "Minggu 3–4: Venue & tanggal dikunci",
        paragraphs: [],
        numbered: [
          "Shortlist 2–3 venue berdasarkan jumlah peserta real, bukan kapasitas di brosur.",
          "Site visit — atau minimal video call walkthrough — untuk venue yang belum pernah dipakai.",
          "Pastikan ada ruang indoor untuk plan B, terutama Oktober–April saat musim hujan.",
          "Kunci tanggal dengan DP venue. Tanpa DP, tanggal itu belum benar-benar milik Anda.",
        ],
      },
      {
        heading: "Minggu 5–6: Konsep, rundown draft & kontrak",
        paragraphs: [],
        numbered: [
          "Pilih konsep atau tema dan aktivitas utama.",
          "Buat draft rundown pertama — cukup blok waktu, belum perlu detail per menit.",
          "Review proposal final: rincian per item, apa yang termasuk dan apa yang tidak.",
          "Tanda tangan kontrak dan bayar deposit. Cek klausul pembatalan, reschedule, dan force majeure.",
        ],
        callout: {
          label: "Titik aman",
          text: "Kalau di akhir minggu ke-6 venue sudah DP, kontrak sudah ditandatangani, dan draft rundown sudah ada — event Anda ada di jalur aman. Enam minggu sisanya tinggal eksekusi.",
        },
      },
      {
        heading: "Minggu 7–8: Peserta & logistik",
        paragraphs: [],
        numbered: [
          "Buka konfirmasi peserta dengan deadline yang jelas.",
          "Kumpulkan kebutuhan khusus: alergi, makanan halal atau vegetarian, kondisi kesehatan, dan kebutuhan ibadah.",
          "Tentukan transportasi — bus, elf, atau kendaraan pribadi — lengkap dengan titik kumpul dan jam berangkat.",
          "Susun rooming list kalau acaranya menginap.",
        ],
      },
      {
        heading: "Minggu 9–10: Finalisasi & plan B",
        paragraphs: [],
        numbered: [
          "Kirim headcount final ke vendor (biasanya H-14).",
          "Rundown detail per 15–30 menit, termasuk buffer waktu perjalanan.",
          "Plan B tertulis untuk setiap aktivitas outdoor.",
          "Pelunasan sesuai termin di kontrak.",
          "Siapkan material: name tag, doorprize, banner, dan atribut tim.",
        ],
      },
      {
        heading: "Minggu 11–12: Briefing, hari-H & laporan",
        paragraphs: [],
        numbered: [
          "Technical meeting dengan vendor dan PIC internal (H-7 sampai H-3).",
          "Kirim info final ke peserta: jadwal, titik kumpul, dresscode, dan barang bawaan.",
          "Di hari-H, tunjuk satu PIC internal sebagai penghubung ke vendor — jangan semua orang ikut koordinasi.",
          "Setelah acara: survei singkat ke peserta, terima dokumentasi, dan minta laporan pasca-event untuk evaluasi tahun depan.",
        ],
      },
      {
        heading: "Kalau waktunya cuma 4–6 minggu?",
        paragraphs: [
          "Masih bisa, dengan tiga kompromi: pilih venue yang masih tersedia (bukan yang paling diinginkan), pakai format yang sudah teruji alih-alih konsep custom, dan kumpulkan keputusan di satu orang supaya approval tidak bolak-balik.",
          "Yang tidak boleh dipangkas: plan B cuaca, data kebutuhan khusus peserta, dan briefing vendor. Tiga hal ini paling sering bikin masalah di hari-H kalau dilewati.",
        ],
      },
      {
        heading: "Contoh: menghitung mundur dari tanggal acara",
        paragraphs: [
          "Cara paling gampang memakai timeline ini: mulai dari tanggal acara, lalu hitung mundur. Misalnya Anda merencanakan gathering 2D1N untuk sekitar 80 orang di pertengahan Maret. Hitungannya kira-kira begini:",
        ],
        bullets: [
          "Awal Desember (±14 minggu sebelumnya): brief internal dan pengajuan budget. Ada libur akhir tahun di tengah jalan, jadi mulai lebih awal.",
          "Awal Januari: venue terkunci dengan DP — sebelum kalender kick-off dan acara kuartal pertama perusahaan lain mengisi tanggal yang sama.",
          "Akhir Januari: kontrak ditandatangani, draft rundown jadi.",
          "Februari: konfirmasi peserta, data kebutuhan khusus, transportasi, dan rooming list.",
          "Akhir Februari sampai awal Maret: headcount final, rundown detail, plan B, pelunasan.",
          "Seminggu sebelum acara: technical meeting dan info final ke peserta.",
        ],
        callout: {
          label: "Hari libur ikut dihitung",
          text: "Libur Natal–Tahun Baru, Lebaran, dan cuti bersama membuat approval dan konfirmasi peserta melambat. Kalau ada libur panjang di tengah timeline, tambahkan satu sampai dua minggu.",
        },
      },
      {
        heading: "Siapa yang memegang timeline?",
        paragraphs: [
          "Timeline hanya jalan kalau ada pemiliknya. Di sisi perusahaan, tunjuk satu PIC yang memantau checklist ini dan mengejar keputusan internal. Di sisi vendor, project manager yang memegang progres teknis dan mengingatkan tenggat. Keduanya sebaiknya punya satu dokumen yang sama — bukan versi masing-masing.",
          "Bagi tugasnya sejak minggu pertama: data peserta, keuangan, dan komunikasi ke karyawan masing-masing punya satu pemegang. Tim kecil pun bisa, asal perannya jelas.",
        ],
      },
      {
        heading: "FAQ seputar timeline persiapan event kantor",
        paragraphs: [],
        bullets: [
          "Kurang dari 4 minggu, masih bisa? Untuk outing 1 hari dengan format yang sudah teruji, sering kali masih bisa diusahakan — tergantung ketersediaan venue dan kecepatan keputusan internal. Untuk acara menginap di musim ramai, peluangnya jauh lebih kecil.",
          "Kapan sebaiknya mulai menyiapkan acara akhir tahun atau kick-off Januari? Semakin awal semakin baik, karena di Bandung akhir pekan Desember cepat penuh. Kunci tanggal dan venue lebih dulu, detail acara bisa menyusul.",
          "Kapan DP dan pelunasan dibayar? DP biasanya untuk mengunci tanggal di minggu 3–6, dan pelunasan menjelang hari H sesuai termin di kontrak. Detailnya kami bahas di artikel tentang DP outing kantor.",
          "Kapan headcount final dikirim ke vendor? Umumnya sekitar dua minggu sebelum acara, tapi ikuti tanggal yang tertulis di kontrak. Perubahan setelah tanggal itu ruang geraknya makin sempit.",
          "Apakah site visit wajib? Tidak selalu. Untuk venue yang belum pernah Anda pakai, site visit atau video call walkthrough sangat disarankan — terutama untuk mengecek ruang plan B dan akses kendaraan.",
        ],
      },
      {
        heading: "Mulai dari mana?",
        paragraphs: [
          "Kalau baru punya tanggal kasar dan jumlah peserta, itu sudah cukup untuk mulai. Kirim brief singkat ke kami — tim kami bantu cek venue yang masih tersedia, hitung mundur timeline-nya, dan kirim proposal dalam 24 jam.",
        ],
      },
    ],
    internalLinks: [
      { href: "/outing-kantor-bandung", label: "Outing Kantor Bandung", description: "Paket outing kantor 1 hari sampai 2D1N — timeline persiapan kami yang pegang." },
      { href: "/corporate-gathering-bandung", label: "Corporate Gathering Bandung", description: "Gathering tahunan dengan gala dan awarding, untuk 50–800 pax." },
      { href: "/proposal/request", label: "Request Proposal", description: "Kirim brief, proposal custom dalam 24 jam." },
    ],
    relatedSlugs: ["contoh-rundown-outing-kantor-1-hari", "berapa-dp-outing-kantor", "cara-memilih-vendor-corporate-event-bandung"],
  },
  "kalender-event-kantor-2027": {
    slug: "kalender-event-kantor-2027",
    title: "Kalender Event Kantor 2027: Cara Susun Rencana Setahun",
    excerpt: "Daripada tiap acara dikejar mendadak, susun kalender event kantor 2027 dari sekarang. Ini cara memilih acara yang benar-benar perlu, menghindari tanggal rawan, dan membagi budget setahun.",
    metaDescription: "Cara menyusun kalender event kantor 2027: tanggal libur yang perlu dicek, contoh rencana per kuartal, cara membagi budget, dan checklist untuk HR dan GA.",
    category: "Planning Guide",
    tldr: [
      "Kalender event kantor 2027 sebaiknya dimulai dari tujuan tim, bukan dari daftar acara tahun lalu.",
      "Kuartal pertama pendek: Ramadan diperkirakan mulai sekitar 8 Februari dan libur Idulfitri ada di pertengahan Maret.",
      "Pilih satu acara utama setahun, lalu lengkapi dengan acara kecil yang lebih ringan di budget dan tenaga panitia.",
      "Kunci tanggal acara utama dan ajukan budget setahun sekaligus, supaya tidak mengulang approval dari nol setiap kali."
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2027-01-04",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Kalender event kantor 2027 mungkin belum ada di daftar kerja Anda minggu ini. Wajar, kantor baru buka lagi dan inbox masih penuh. Tapi justru sekarang waktu yang enak untuk menyusunnya: budget tahun ini masih segar, target tim baru dibahas, dan kebanyakan tanggal masih kosong.",
          "Tanpa kalender, polanya biasanya berulang. Direksi minta outing di bulan September, HR mencari venue di bulan yang sama, lalu tanggalnya bentrok dengan tutup buku. Dengan satu halaman rencana, sebagian besar drama itu bisa dihindari. Ini cara menyusunnya, tanpa harus jadi dokumen puluhan halaman."
        ]
      },
      {
        "heading": "Mulai dari kebutuhan tim, bukan daftar acara lama",
        "paragraphs": [
          "Godaan terbesarnya adalah menyalin daftar tahun lalu dan mengganti angka tahunnya. Sebelum itu, ajak dua atau tiga kepala divisi ngobrol sebentar dan tanyakan apa yang paling dibutuhkan timnya tahun ini."
        ],
        "bullets": [
          "Banyak orang baru? Tim butuh acara yang bikin saling kenal, seperti team building satu hari.",
          "Target atau struktur berubah? Prioritaskan kick-off atau sesi kerja bersama di luar kantor.",
          "Habis melewati periode berat? Acara apresiasi yang santai lebih tepat daripada games kompetitif.",
          "Jajaran pimpinan belum satu suara? Mulai dari retreat kecil sebelum mengumpulkan semua karyawan."
        ],
        "callout": {
          "label": "Tes sederhana",
          "text": "Tulis satu kalimat tujuan untuk setiap acara. Kalau kalimatnya cuma 'karena tiap tahun ada', acara itu boleh digabung, dikecilkan, atau dilewati."
        }
      },
      {
        "heading": "Tandai tanggal rawan di 2027",
        "paragraphs": [
          "Langkah berikutnya adalah menandai tanggal yang sebaiknya dihindari, atau justru dimanfaatkan. Berdasarkan SKB 3 Menteri tentang libur nasional dan cuti bersama 2027, ini yang paling berpengaruh untuk acara kantor:"
        ],
        "bullets": [
          "5–7 Februari: akhir pekan panjang Imlek. Cuti bersama hari Jumat, libur nasional hari Sabtu.",
          "Februari sampai awal Maret: Ramadan. Muhammadiyah menetapkan awal puasa 8 Februari, sedangkan penetapan pemerintah menunggu sidang isbat.",
          "8–15 Maret: Nyepi, libur Idulfitri 10–11 Maret, dan cuti bersamanya. Jalan dan tempat wisata ramai, banyak karyawan mudik.",
          "25–28 Maret: akhir pekan panjang Wafat Yesus Kristus dan Paskah.",
          "17–20 Mei: Iduladha, Waisak, dan cuti bersama yang berurutan dari Senin sampai Kamis.",
          "24–26 Desember: Natal, bertepatan dengan musim gathering akhir tahun."
        ]
      },
      {
        "paragraphs": [
          "Tambahkan juga tanggal internal: tutup buku, audit, peluncuran produk, dan musim puncak penjualan. Tanggal seperti ini tidak ada di kalender nasional, tapi paling sering membuat setengah peserta batal ikut."
        ]
      },
      {
        "heading": "Contoh kalender event kantor per kuartal",
        "paragraphs": [
          "Contoh di bawah ini bisa jadi titik awal. Anda tidak perlu mengambil semuanya. Untuk banyak kantor, satu acara utama ditambah satu atau dua acara kecil sudah cukup."
        ],
        "numbered": [
          "Januari–Maret: kick-off di bulan Januari, lalu buka puasa bersama saat Ramadan. Hindari acara fisik yang berat menjelang dan selama puasa.",
          "April–Juni: halal bihalal di awal April, lalu team building atau outing per divisi. Musim hujan di Bandung biasanya mulai mereda di periode ini, jadi aktivitas outdoor lebih leluasa, tetap dengan rencana cadangan.",
          "Juli–September: waktu yang nyaman untuk acara utama, misalnya outing seluruh karyawan atau family day. Cek jadwal libur sekolah, karena venue dan jalan ke Lembang lebih padat di masa itu.",
          "Oktober–Desember: retreat pimpinan untuk membahas rencana tahun berikutnya, lalu gathering dan malam penghargaan akhir tahun. Venue cepat terisi, jadi pesan lebih awal."
        ]
      },
      {
        "heading": "Bagi budget: satu acara utama, sisanya ringan",
        "paragraphs": [
          "Budget setahun lebih mudah disetujui kalau terlihat prioritasnya. Tentukan dulu satu acara utama, lalu sisanya mengikuti. Sebagai gambaran dari halaman harga kami, acara satu hari di tier Foundation ada di kisaran Rp 1,5–2,5 juta per orang, sedangkan gathering 2 hari 1 malam di tier Elevated ada di kisaran Rp 2,5–4,5 juta per orang, belum termasuk PPN.",
          "Tidak semua acara harus keluar kota. Halal bihalal di kantor atau games indoor satu sore juga bisa hangat kalau dirancang dengan niat. Simpan tenaga dan biaya terbesar untuk momen yang paling ingin diingat tim."
        ],
        "bullets": [
          "Tulis perkiraan jumlah peserta per acara, bukan hanya total karyawan.",
          "Pisahkan biaya tetap seperti venue dan produksi dari biaya per orang seperti makan dan kaos.",
          "Sisakan dana cadangan untuk perubahan jumlah peserta atau cuaca.",
          "Catat kapan DP dan pelunasan jatuh tempo, supaya tim finance bisa menyiapkan arus kasnya."
        ]
      },
      {
        "heading": "Kapan harus mulai memesan?",
        "paragraphs": [
          "Hitung mundur dari tanggal acara. Patokan yang kami pakai: 6–8 minggu untuk outing satu hari di bawah 100 orang, 8–12 minggu untuk gathering menginap, dan 12–16 minggu untuk acara besar dengan panggung. Kalau tanggalnya jatuh di musim ramai, tambahkan 2–4 minggu.",
          "Artinya, gathering menginap di pertengahan Juli sebaiknya sudah mulai dibahas dengan vendor paling lambat di bulan April atau Mei. Masukkan tanggal mulai persiapan ini ke kalender yang sama, bukan hanya tanggal acaranya."
        ]
      },
      {
        "heading": "Checklist: selesai dalam satu rapat",
        "paragraphs": [
          "Siapkan kalender kosong, daftar libur nasional, dan perwakilan HR, GA, serta finance. Lalu kerjakan berurutan:"
        ],
        "numbered": [
          "Tandai libur nasional, cuti bersama, dan masa sibuk tiap divisi.",
          "Pilih satu acara utama beserta tujuan satu kalimatnya.",
          "Tambahkan maksimal tiga acara pendukung yang lebih ringan.",
          "Beri dua opsi tanggal untuk acara utama, jangan hanya satu.",
          "Isi perkiraan peserta dan kisaran budget per acara.",
          "Tunjuk satu penanggung jawab untuk setiap acara.",
          "Ajukan semuanya sebagai satu paket ke direksi, lalu umumkan tanggal yang sudah disetujui."
        ]
      },
      {
        "heading": "Tinjau ulang setiap kuartal",
        "paragraphs": [
          "Kalender ini bukan kontrak mati. Luangkan setengah jam di akhir setiap kuartal untuk mengecek tiga hal: acara mana yang berjalan baik, apa yang berubah di tim, dan apakah acara berikutnya masih relevan. Kalau ada yang perlu digeser, lebih baik diputuskan sebelum DP dibayar.",
          "Sudah punya bayangan acara utamanya? Kirim perkiraan bulan, jumlah peserta, dan tujuannya. Kami bantu cek opsi venue di Bandung dan menyusun proposalnya dalam 24 jam, jadi satu kotak terbesar di kalender Anda langsung terisi."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/corporate-event-bandung",
        "label": "Corporate Event Bandung",
        "description": "Pilihan format acara kantor untuk mengisi kalender setahun."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Kandidat kuat untuk acara utama seluruh karyawan."
      },
      {
        "href": "/pricing",
        "label": "Pricing Transparan",
        "description": "Kisaran harga per tier untuk menyusun budget tahunan."
      }
    ],
    relatedSlugs: ["corporate-event-timeline-planning-checklist", "annual-kick-off-meeting-januari", "outing-kantor-hari-kerja-atau-akhir-pekan"],
  },

  "hotel-atau-villa-outing-kantor": {
    slug: "hotel-atau-villa-outing-kantor",
    title: "Outing Kantor Menginap: Pilih Hotel atau Villa?",
    excerpt: "Hotel lebih praktis, villa lebih akrab. Tapi untuk outing kantor menginap, jawabannya tergantung jumlah peserta, agenda, dan seberapa banyak yang mau diurus panitia.",
    metaDescription: "Hotel atau villa untuk outing kantor menginap? Bandingkan suasana, kamar, ruang meeting, makan, dan biaya, plus cara cepat memutuskan untuk tim Anda.",
    category: "Tanya Jawab",
    tldr: [
      "Pilih villa kalau tujuan outing kantor adalah keakraban dan seluruh peserta muat di satu lokasi.",
      "Pilih hotel kalau agendanya banyak sesi kerja, pesertanya besar, atau panitia ingin urusan teknis lebih sederhana.",
      "Bandingkan total biaya, bukan harga kamar: villa sering belum termasuk makan, perlengkapan acara, dan kebersihan tambahan.",
      "Resort atau beberapa villa yang berdekatan bisa jadi jalan tengah."
    ],
    heroImage: IMAGES.packageExecutiveOffsite,
    publishDate: "2027-01-05",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Hotel atau villa untuk outing kantor? Kalau yang dicari suasana akrab dan obrolan sampai malam, villa biasanya menang. Kalau agendanya padat sesi kerja, pesertanya banyak, atau panitianya sedikit, hotel lebih aman. Dua-duanya bisa seru, asal cocok dengan tujuan acaranya."
        ]
      },
      {
        "heading": "Kapan villa lebih pas",
        "paragraphs": [],
        "bullets": [
          "Semua peserta muat di satu villa atau beberapa villa yang berdekatan.",
          "Agenda utamanya bonding: barbeku, api unggun, games santai, atau masak bareng.",
          "Tim ingin tempat privat tanpa bercampur dengan tamu lain.",
          "Peserta tidak keberatan berbagi kamar dan kamar mandi.",
          "Ada panitia atau vendor yang siap mengurus makan dan perlengkapan, karena villa tidak selalu punya staf lengkap."
        ]
      },
      {
        "heading": "Kapan hotel lebih pas",
        "paragraphs": [],
        "bullets": [
          "Ada presentasi atau workshop yang butuh ruang meeting, layar, dan sound system.",
          "Rombongan besar dan pembagian kamarnya harus seragam.",
          "Sebagian peserta butuh lift, kamar mandi pribadi, atau akses yang lebih mudah.",
          "Panitia ingin sarapan, kebersihan, dan resepsionis sudah ada yang mengurus."
        ]
      },
      {
        "heading": "Jangan tertipu harga per malam",
        "paragraphs": [
          "Harga villa per orang bisa terlihat lebih murah karena dibagi banyak kepala. Tapi hitung juga katering, sewa kursi dan sound system, extra bed, serta deposit kerusakan. Di hotel, sarapan dan fasilitas dasar biasanya sudah menyatu, tapi sewa ballroom atau jam tambahan bisa dihitung terpisah. Tanyakan juga jumlah kamar minimum yang harus dipesan.",
          "Minta dua penawaran dengan jumlah peserta dan rundown yang sama. Baru setelah itu perbandingannya adil."
        ]
      },
      {
        "heading": "Putuskan dengan lima pertanyaan",
        "paragraphs": [],
        "numbered": [
          "Berapa peserta yang benar-benar menginap?",
          "Lebih banyak sesi kerja atau waktu santai?",
          "Apakah ada acara malam dengan musik? Cek aturan suaranya.",
          "Siapa yang mengurus makan, kunci kamar, dan kebersihan?",
          "Kalau hujan, di mana semua orang bisa berkumpul?"
        ]
      },
      {
        "heading": "Masih di tengah-tengah?",
        "paragraphs": [
          "Coba lihat resort dengan ruang meeting, atau tidur di hotel lalu makan malam di venue yang suasananya lebih santai. Anda dapat kamar yang rapi tanpa kehilangan momen kumpulnya.",
          "Kalau mau dibantu membandingkan, kirim jumlah peserta dan gambaran agendanya. Kami siapkan opsi venue lengkap dengan rincian biayanya di proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/villa-gathering-bandung",
        "label": "Villa Gathering Bandung",
        "description": "Pilihan villa privat untuk acara kantor menginap."
      },
      {
        "href": "/venue-gathering-bandung",
        "label": "Venue Gathering Bandung",
        "description": "Bandingkan tipe venue untuk berbagai ukuran tim."
      }
    ],
    relatedSlugs: ["checklist-villa-gathering-kantor", "pembagian-kamar-outing-kantor", "glamping-corporate-kapan-cocok"],
  },

  "survei-setelah-outing-kantor": {
    slug: "survei-setelah-outing-kantor",
    title: "Survei Setelah Outing Kantor: Apa yang Perlu Ditanyakan?",
    excerpt: "Outing sudah selesai, fotonya sudah dibagikan. Sekarang, acaranya berhasil atau tidak? Ini contoh pertanyaan survei singkat yang jawabannya bisa langsung dipakai untuk acara berikutnya.",
    metaDescription: "Contoh survei setelah outing kantor: 8 pertanyaan siap salin, kapan mengirimnya, cara membuat karyawan mau mengisi, dan cara memakai hasilnya.",
    category: "Tanya Jawab",
    tldr: [
      "Survei setelah outing kantor cukup 6–8 pertanyaan dan bisa selesai dalam beberapa menit.",
      "Kirim satu atau dua hari kerja setelah acara, saat ingatan peserta masih segar.",
      "Tanyakan apakah tujuan acaranya tercapai, bukan hanya apakah makanannya enak.",
      "Bagikan ringkasan hasilnya dan sebutkan satu atau dua hal yang akan diubah."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2027-01-06",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Survei setelah outing kantor sebaiknya menjawab tiga hal: apakah tujuan acara tercapai, bagian mana yang paling terasa manfaatnya, dan apa yang harus diperbaiki. Cukup 6–8 pertanyaan. Lebih dari itu, orang mulai mengisi asal selesai. Susun pertanyaannya sebelum acara, supaya cocok dengan tujuan yang sudah disepakati."
        ]
      },
      {
        "heading": "Contoh pertanyaan siap salin",
        "paragraphs": [
          "Pakai skala 1–5 untuk pertanyaan 1 sampai 5, dan isian bebas untuk sisanya:"
        ],
        "numbered": [
          "Secara keseluruhan, seberapa puas Anda dengan outing ini?",
          "Setelah acara, apakah Anda lebih mengenal rekan dari tim lain?",
          "Apakah aktivitasnya nyaman diikuti oleh Anda?",
          "Bagaimana rundown-nya? (1 = terlalu longgar, 3 = pas, 5 = terlalu padat)",
          "Seberapa puas Anda dengan makanan, transportasi, dan tempatnya?",
          "Momen apa yang paling Anda ingat?",
          "Satu hal apa yang harus diperbaiki?",
          "Untuk acara berikutnya, Anda lebih suka format seperti apa?"
        ]
      },
      {
        "heading": "Kapan dan bagaimana mengirimnya?",
        "paragraphs": [],
        "bullets": [
          "Kirim satu atau dua hari kerja setelah acara, bareng link album foto.",
          "Buat anonim, dan sampaikan itu di kalimat pembuka.",
          "Beri batas waktu yang jelas, misalnya sampai Jumat sore.",
          "Pastikan bisa diisi dari ponsel.",
          "Ingatkan sekali saja. Terlalu sering malah bikin malas."
        ]
      },
      {
        "heading": "Cara membaca hasilnya",
        "paragraphs": [
          "Jangan berhenti di nilai rata-rata. Lihat apakah ada kelompok yang pengalamannya berbeda, misalnya karyawan baru atau tim dari cabang lain. Kalau pesertanya sedikit, hindari pertanyaan identitas yang terlalu detail supaya jawabannya tetap anonim.",
          "Baca juga isian bebasnya. Satu keluhan bisa jadi selera pribadi, tapi keluhan yang muncul berulang adalah catatan untuk panitia berikutnya. Kelompokkan komentar ke beberapa tema, misalnya makanan, jadwal, dan aktivitas, lalu pilih dua yang paling sering muncul untuk ditindaklanjuti."
        ]
      },
      {
        "heading": "Setelah itu, tutup lingkarannya",
        "paragraphs": [
          "Bagikan ringkasan singkat ke karyawan: apa yang disukai, apa yang kurang, dan apa yang akan diubah. Orang lebih mau mengisi survei berikutnya kalau tahu jawabannya dibaca. Ringkasan yang sama bisa dilampirkan saat mengajukan budget tahun depan.",
          "Sedang merencanakan acara berikutnya? Kirim catatan dari outing terakhir Anda, sekasar apa pun. Kami pakai itu sebagai bahan menyusun proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Rancang outing berikutnya dari masukan peserta."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Program dengan tujuan yang jelas sejak awal, jadi lebih mudah dievaluasi."
      }
    ],
    relatedSlugs: ["karyawan-tidak-mau-ikut-outing-kantor", "justify-outing-budget-to-finance", "panitia-internal-outing-kantor"],
  },

  "buka-puasa-bersama-kantor": {
    slug: "buka-puasa-bersama-kantor",
    title: "Buka Puasa Bersama Kantor: Konsep, Rundown & Checklist",
    excerpt: "Bukber kantor sering berakhir jadi antre makan lalu pulang. Dengan persiapan yang pas, satu sore di bulan Ramadan bisa jadi momen paling hangat tahun ini. Ini konsep, rundown, dan checklist-nya.",
    metaDescription: "Panduan buka puasa bersama kantor: pilihan konsep, contoh rundown dari sore sampai Tarawih, checklist venue dan menu, plus tips supaya semua nyaman ikut.",
    category: "Planning Guide",
    tldr: [
      "Buka puasa bersama kantor yang berhasil punya dua kunci: takjil siap sebelum azan dan waktu Maghrib yang tidak terburu-buru.",
      "Pilih konsep dari tujuannya: makan bersama, berbagi dengan warga sekitar, atau gathering sore dengan aktivitas ringan.",
      "Pilih tanggal di minggu kedua atau ketiga Ramadan, dan hindari hari-hari terakhir saat karyawan mulai mudik.",
      "Tempat sholat, alur antrean makanan, dan jam pulang lebih menentukan suasana daripada dekorasi."
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2027-01-07",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Buka puasa bersama kantor kelihatannya acara paling gampang: pesan tempat, kumpul, makan, selesai. Kenyataannya, waktunya sangat ketat. Semua orang butuh makan di menit yang sama, sholat di waktu yang sama, lalu pulang di jam yang sama. Sedikit saja meleset, yang diingat orang adalah antreannya.",
          "Ramadan 2027 datang cepat. Muhammadiyah menetapkan awal puasa pada 8 Februari, sedangkan penetapan pemerintah menunggu sidang isbat. Kalau ingin tempat yang enak untuk tim Anda, sekarang waktu yang pas untuk mulai menyusun rencananya."
        ]
      },
      {
        "heading": "Pilih konsep dari tujuannya",
        "paragraphs": [
          "Sebelum mencari restoran, tentukan dulu apa yang ingin dirasakan tim. Empat konsep ini bisa jadi titik awal:"
        ],
        "bullets": [
          "Makan bersama di kantor: paling hemat waktu perjalanan dan cocok untuk tim yang pulangnya ke arah berbeda-beda. Pesan katering, tata ulang ruangan, dan siapkan area sholat.",
          "Buka bersama di restoran atau hotel: panitia lebih ringan karena makanan dan tempat sudah diurus. Pastikan Anda dapat area sendiri, bukan meja yang terpencar.",
          "Gathering sore di venue: mulai dengan sesi ringan, lanjut buka bersama. Pas untuk tim yang jarang bertemu atau sekalian ingin membahas hal penting.",
          "Buka bersama sambil berbagi: ajak karyawan menyiapkan paket takjil atau berbagi dengan panti dan warga sekitar. Koordinasikan kebutuhan mereka lebih dulu, dan jangan jadikan penerima sebagai bahan konten."
        ]
      },
      {
        "heading": "Tentukan tanggal: jangan terlalu awal atau terlalu akhir",
        "paragraphs": [
          "Minggu pertama puasa biasanya dipakai orang untuk menyesuaikan ritme dan berbuka bersama keluarga. Minggu terakhir sudah masuk masa ibadah yang lebih intens dan persiapan mudik. Jadi, minggu kedua dan ketiga umumnya paling nyaman.",
          "Pilih hari kerja supaya akhir pekan karyawan tidak terpakai. Kalau besoknya hari kerja juga, jaga jam pulangnya. Jangan lupa, orang masih harus bangun untuk sahur. Cek juga kalender divisi, karena Februari dan Maret bisa bertepatan dengan masa laporan tahunan di sebagian kantor."
        ]
      },
      {
        "heading": "Contoh rundown buka puasa bersama kantor",
        "paragraphs": [
          "Karena waktu Maghrib bergeser sedikit setiap hari, susun rundown dengan patokan azan, bukan jam tetap. Cocokkan dengan jadwal sholat resmi untuk kota dan tanggal acara Anda."
        ],
        "numbered": [
          "120 menit sebelum azan: panitia mengecek ruangan, sound system, area wudhu, dan jumlah porsi.",
          "90 menit sebelum azan: peserta mulai datang, registrasi, dan duduk santai.",
          "60 menit sebelum azan: sambutan singkat, lalu games ringan atau sesi berbagi cerita. Semuanya sambil duduk.",
          "20 menit sebelum azan: tausiyah singkat atau doa bersama.",
          "10 menit sebelum azan: takjil dan air minum sudah ada di setiap meja.",
          "Azan Maghrib: berbuka dengan takjil, lalu sholat Maghrib berjemaah, bergantian kalau tempatnya terbatas.",
          "30 menit setelah azan: makan malam dan ngobrol bebas.",
          "Menjelang Isya: penutup, foto bersama, lalu pulang atau lanjut Tarawih bagi yang ingin."
        ],
        "callout": {
          "label": "Aturan emas",
          "text": "Jangan ada sambutan setelah azan Maghrib. Kalau acara molor, potong games atau sambutannya, bukan waktu berbuka dan sholat."
        }
      },
      {
        "heading": "Aktivitas yang tidak menguras tenaga",
        "paragraphs": [
          "Sore hari di bulan puasa bukan waktunya estafet. Pilih kegiatan yang bisa diikuti sambil duduk dan tidak butuh banyak bicara keras."
        ],
        "bullets": [
          "Tebak foto masa kecil rekan kerja.",
          "Kuis ringan tentang cerita di balik perusahaan atau tim.",
          "Kartu terima kasih: setiap orang menulis satu pesan untuk rekan dari divisi lain.",
          "Merangkai bingkisan bersama untuk dibagikan setelah acara."
        ]
      },
      {
        "heading": "Checklist venue dan makanan",
        "paragraphs": [
          "Di jam berbuka, dapur dan pelayan bekerja di bawah tekanan yang sama untuk semua tamu. Tanyakan hal-hal ini sebelum membayar DP:"
        ],
        "bullets": [
          "Apakah area kita terpisah dari tamu lain, dan sampai jam berapa bisa dipakai?",
          "Berapa orang yang muat di tempat sholat, dan berapa keran wudhu yang tersedia?",
          "Apakah takjil diantar ke meja, atau peserta harus antre?",
          "Untuk prasmanan, ada berapa jalur makanan untuk jumlah peserta kita?",
          "Apakah bahan dan dapurnya jelas halal?",
          "Bagaimana menu untuk peserta dengan alergi atau pantangan makanan?",
          "Berapa kapasitas parkir, dan bagaimana kondisi lalu lintas menjelang berbuka?"
        ]
      },
      {
        "heading": "Supaya semua orang nyaman ikut",
        "paragraphs": [
          "Undang seluruh tim, termasuk rekan yang tidak berpuasa, dan jelaskan alur acaranya di undangan. Tidak perlu menanyakan alasan seseorang tidak berpuasa. Untuk yang tidak bisa hadir karena urusan keluarga atau jarak rumah, jangan sampai ketidakhadirannya jadi bahan omongan.",
          "Pikirkan juga jalan pulangnya. Acara yang selesai sebelum terlalu larut, dekat transportasi umum, atau dilengkapi kendaraan bersama akan lebih mudah diikuti banyak orang.",
          "Terakhir, sampaikan sejak awal bahwa acara ini sukarela. Bukber yang dihadiri karena ingin ikut selalu terasa lebih hangat daripada bukber yang dihadiri karena absennya dicatat."
        ]
      },
      {
        "heading": "Timeline persiapan",
        "paragraphs": [],
        "numbered": [
          "4–5 minggu sebelumnya: tentukan konsep, perkiraan peserta, dan dua opsi tanggal. Mulai hubungi venue.",
          "3 minggu sebelumnya: kunci tempat dan menu, lalu kirim undangan.",
          "1 minggu sebelumnya: tutup pendaftaran, pastikan jumlah porsi, dan cek ulang jadwal Maghrib.",
          "H-1: kirim lokasi, jam kedatangan, dan info parkir ke peserta.",
          "Hari H: satu orang khusus memegang waktu, satu orang khusus memegang makanan."
        ]
      },
      {
        "heading": "Bukber atau halal bihalal?",
        "paragraphs": [
          "Kalau waktunya terlalu mepet, tidak apa-apa memilih halal bihalal setelah Lebaran. Persiapannya lebih longgar, acaranya bisa siang hari, dan aktivitasnya lebih bebas. Buka bersama lebih pas kalau Anda ingin suasana yang tenang dan akrab di tengah ritme kerja.",
          "Mau bikin buka puasa bersama kantor di Bandung? Kirim jumlah peserta, dua opsi tanggal, dan konsep yang Anda bayangkan. Kami bantu cari tempat, menyusun rundown, dan mengirim proposalnya dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering sore yang ditutup dengan buka bersama."
      },
      {
        "href": "/venue-gathering-bandung",
        "label": "Venue Gathering Bandung",
        "description": "Cari tempat yang cukup untuk makan dan sholat bersama."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Opsi acara karyawan setelah Lebaran, termasuk halal bihalal."
      }
    ],
    relatedSlugs: ["outing-kantor-ramah-muslim", "menu-outing-kantor-vegetarian-alergi", "games-team-building-indoor"],
  },

  "data-minta-penawaran-outing-kantor": {
    slug: "data-minta-penawaran-outing-kantor",
    title: "Minta Penawaran Outing Kantor, Siapkan Data Apa Saja?",
    seoTitle: "Minta Penawaran Outing Kantor: Data yang Disiapkan",
    excerpt: "Chat 'minta pricelist outing dong' biasanya dibalas dengan banyak pertanyaan balik. Dengan tujuh data ini, penawaran yang Anda terima lebih cepat, lebih akurat, dan mudah dibandingkan.",
    metaDescription: "Mau minta penawaran outing kantor? Siapkan 7 data ini supaya harga dari vendor akurat dan mudah dibandingkan, lengkap dengan contoh pesan siap kirim.",
    category: "Tanya Jawab",
    tldr: [
      "Minimal siapkan tujuan acara, jumlah peserta, tanggal, durasi, dan kisaran budget sebelum minta penawaran outing kantor.",
      "Data yang belum pasti boleh ditulis sebagai kisaran, asal diberi keterangan.",
      "Menyebut budget membantu vendor mengusulkan format yang masuk akal sejak awal.",
      "Kirim brief yang sama ke semua vendor supaya penawarannya bisa dibandingkan."
    ],
    heroImage: IMAGES.packageGlamping,
    publishDate: "2027-01-08",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Sebelum minta penawaran outing kantor, siapkan tujuan, jumlah peserta, tanggal, durasi, kota keberangkatan, kisaran budget, dan kebutuhan khusus. Tidak harus sempurna. Perkiraan yang jujur jauh lebih berguna daripada menunggu semua data final."
        ]
      },
      {
        "heading": "Tujuh data yang perlu disiapkan",
        "paragraphs": [],
        "numbered": [
          "Tujuan: apresiasi, bonding, kick-off, atau gabungan rapat dan rekreasi.",
          "Jumlah peserta: tulis kisarannya, misalnya 60–70 orang.",
          "Tanggal: dua opsi lebih baik daripada satu.",
          "Durasi: satu hari atau menginap.",
          "Kota keberangkatan, dan apakah transportasi perlu dihitung.",
          "Kisaran budget per orang atau total, termasuk atau belum termasuk PPN.",
          "Kebutuhan khusus: makanan, ibadah, peserta lansia, ruang rapat, atau acara malam."
        ]
      },
      {
        "heading": "Perlu menyebut budget?",
        "paragraphs": [
          "Sebaiknya iya. Banyak HR khawatir harganya akan dipaskan ke angka itu. Cara mengatasinya sederhana: minta rincian per item, lalu bandingkan isinya. Tanpa kisaran budget, Anda bisa menerima usulan yang bagus tapi jauh di luar kemampuan. Akhirnya semua pihak harus mengulang dari awal.",
          "Belum punya angka? Lihat dulu halaman harga kami sebagai patokan awal."
        ]
      },
      {
        "heading": "Contoh pesan siap kirim",
        "paragraphs": [
          "Salin, lalu sesuaikan dengan kebutuhan Anda:"
        ],
        "callout": {
          "label": "Contoh brief",
          "text": "Halo, kami berencana outing kantor ke Bandung untuk sekitar 60–70 orang dari Jakarta. Opsi tanggal 23–24 atau 30 April–1 Mei 2027, 2 hari 1 malam. Tujuannya mengakrabkan tim setelah penggabungan dua divisi. Budget sekitar Rp 3 juta per orang, belum termasuk PPN. Ada tiga peserta vegetarian, dan kami butuh ruang rapat setengah hari. Mohon penawaran dengan rincian per item. Terima kasih."
        }
      },
      {
        "heading": "Supaya penawaran mudah dibandingkan",
        "paragraphs": [],
        "bullets": [
          "Kirim brief yang sama persis ke semua vendor.",
          "Minta daftar yang termasuk dan yang tidak termasuk.",
          "Tanyakan masa berlaku harga dan sampai kapan tanggalnya bisa ditahan.",
          "Sebutkan kapan keputusan akan diambil dan siapa yang menyetujui.",
          "Kalau ada data yang berubah, kabari semua vendor di hari yang sama supaya hitungannya tetap setara."
        ]
      },
      {
        "paragraphs": [
          "Sudah punya lima dari tujuh data di atas? Itu cukup untuk mulai. Kirim ke kami lewat form atau WhatsApp, dan proposal lengkap dengan rincian biayanya kami siapkan dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/proposal/request",
        "label": "Request Proposal",
        "description": "Isi brief singkat dan terima proposal dalam 24 jam."
      },
      {
        "href": "/pricing",
        "label": "Pricing Transparan",
        "description": "Patokan harga per tier sebelum menentukan budget."
      },
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Lihat pilihan format outing satu hari dan menginap."
      }
    ],
    relatedSlugs: ["yang-termasuk-paket-outing-kantor", "cara-memilih-vendor-corporate-event-bandung", "berapa-dp-outing-kantor"],
  },

  "annual-kick-off-meeting-januari": {
    slug: "annual-kick-off-meeting-januari",
    title: "Annual Kick-off Meeting Januari: Format, Rundown & Persiapan",
    excerpt: "Kick-off Januari menentukan nada kerja setahun ke depan — tapi sering berakhir jadi maraton slide yang dilupakan seminggu kemudian. Ini panduan memilih format, contoh rundown, dan cara bikin target tahunan benar-benar nempel di tim.",
    metaDescription: "Panduan annual kick-off meeting Januari: 3 pilihan format, contoh rundown 1 hari, cara menyampaikan target tahunan, dan timeline persiapan dari November.",
    category: "Planning Guide",
    tldr: [
      "Kick-off Januari sebaiknya disiapkan sejak November. Desember sudah penuh acara akhir tahun dan libur, sementara venue untuk pertengahan Januari cepat terisi.",
      "Tiga format umum: half-day di hotel, full-day kick-off plus aktivitas tim, atau kick-off retreat 2 hari 1 malam. Pilih berdasarkan seberapa besar perubahan yang mau disampaikan.",
      "Kesalahan paling sering: terlalu banyak presentasi, terlalu sedikit interaksi. Batasi tiap presenter maksimal 20–25 menit dan sisakan waktu untuk breakout per divisi.",
      "Target tahunan baru 'nempel' kalau tiap tim menerjemahkannya sendiri di hari itu — dan ditindaklanjuti 30 hari kemudian."
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-11-02",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Kenapa kick-off Januari perlu disiapkan dari sekarang",
        "paragraphs": [
          "Di atas kertas, Januari terasa masih jauh. Kenyataannya, waktu efektif untuk persiapan tinggal sedikit: Desember habis untuk tutup buku, acara akhir tahun, dan libur Natal–Tahun Baru. Begitu kantor aktif lagi di minggu pertama Januari, kick-off idealnya sudah tinggal eksekusi.",
          "Ada juga faktor venue. Pertengahan sampai akhir Januari adalah musim kick-off untuk banyak perusahaan sekaligus, jadi ballroom dan meeting room yang bagus di Bandung cepat dipesan. Mengunci tanggal di November memberi Anda pilihan, bukan sisa."
        ]
      },
      {
        "heading": "Tiga format kick-off yang paling sering dipakai",
        "paragraphs": [
          "Tidak ada format yang paling benar. Yang ada adalah format yang cocok dengan pesan yang mau disampaikan tahun ini."
        ],
        "numbered": [
          "Half-day di hotel atau meeting venue (4–5 jam). Cocok kalau arah perusahaan relatif sama dengan tahun lalu dan fokusnya update target. Efisien, mudah diatur, dan minim izin kerja.",
          "Full-day: kick-off pagi, aktivitas tim siang. Format paling seimbang. Pagi untuk arah dan target, siang untuk team building ringan yang menerjemahkan pesan pagi ke kerja sama tim. Cocok untuk 50–300 peserta.",
          "Kick-off retreat 2 hari 1 malam. Cocok kalau ada perubahan besar: struktur baru, merger, strategi baru, atau target yang naik signifikan. Malam hari memberi ruang diskusi informal yang tidak muncul di ruang meeting."
        ],
        "callout": {
          "label": "Patokan cepat",
          "text": "Kalau pesan utamanya bisa dirangkum dalam satu slide, half-day cukup. Kalau tim perlu waktu mencerna dan menyesuaikan cara kerja, pertimbangkan full-day atau retreat."
        }
      },
      {
        "heading": "Contoh rundown full-day kick-off",
        "paragraphs": [
          "Contoh untuk 100–200 peserta di venue Bandung. Sesuaikan jamnya kalau rombongan datang dari luar kota."
        ],
        "numbered": [
          "08.00–08.45 — Registrasi dan coffee morning. Putar recap foto/video tahun lalu di layar sambil peserta datang.",
          "08.45–09.15 — Pembukaan dan refleksi tahun lalu: apa yang berhasil, apa pelajarannya. Singkat dan jujur.",
          "09.15–10.00 — Arah dan target tahun ini dari pimpinan. Satu narasi besar, bukan daftar 30 KPI.",
          "10.00–10.15 — Coffee break.",
          "10.15–11.15 — Sesi per bagian (sales, operasional, dll.), masing-masing maksimal 20 menit, diikuti tanya jawab.",
          "11.15–12.15 — Breakout per divisi: terjemahkan target perusahaan jadi 3 prioritas tim.",
          "12.15–13.15 — Makan siang dan ishoma.",
          "13.15–15.30 — Aktivitas tim lintas divisi yang terhubung dengan tema tahun ini.",
          "15.30–16.30 — Presentasi singkat hasil breakout, commitment wall, dan penutupan.",
          "16.30 — Foto bersama dan pulang."
        ]
      },
      {
        "heading": "Bagian yang paling sering gagal (dan cara memperbaikinya)",
        "bullets": [
          "Maraton slide. Setelah presenter ketiga, perhatian peserta turun drastis. Batasi durasi tiap presenter dan minta mereka fokus pada 'apa yang berubah' dibanding 'semua yang kami kerjakan'.",
          "Target tanpa cerita. Angka target lebih mudah diingat kalau dibungkus satu tema atau tagline tahunan yang konsisten dipakai sepanjang acara.",
          "Satu arah saja. Sediakan slot tanya jawab sungguhan, atau pertanyaan anonim lewat formulir online kalau budaya kantor masih sungkan bertanya langsung.",
          "Aktivitas yang tidak nyambung. Team building setelah kick-off sebaiknya punya benang merah dengan pesan pagi, bukan sekadar games acak."
        ],
        "paragraphs": []
      },
      {
        "heading": "Cara bikin target tahunan benar-benar nempel",
        "paragraphs": [
          "Target yang hanya disampaikan dari panggung biasanya terlupakan dalam hitungan minggu. Yang membuatnya bertahan adalah keterlibatan tim dalam menerjemahkannya.",
          "Karena itu sesi breakout per divisi adalah bagian paling penting dari kick-off, bukan pelengkap. Minta tiap tim pulang dengan tiga prioritas tertulis, satu nama penanggung jawab, dan satu indikator yang bisa dicek. Tempel hasilnya di commitment wall, foto, lalu bagikan ke semua peserta.",
          "Tutup siklusnya 30 hari kemudian: satu email atau sesi singkat yang mengecek progres prioritas tadi. Langkah kecil ini yang membedakan kick-off yang berdampak dari acara seremonial tahunan."
        ]
      },
      {
        "heading": "Timeline persiapan dari November",
        "bullets": [
          "Awal November — tentukan tujuan, format, jumlah peserta, dan range budget. Ajukan approval.",
          "Pertengahan November — kunci tanggal dan venue dengan DP.",
          "Akhir November — tetapkan tema tahunan, susun draft rundown, dan tentukan siapa saja presenter.",
          "Desember — presenter menyiapkan materi (beri template dan batas durasi), vendor menyiapkan aktivitas dan produksi.",
          "Minggu pertama Januari — gladi singkat dengan presenter, finalisasi peserta, technical meeting dengan vendor."
        ],
        "paragraphs": [
          "Untuk checklist persiapan yang lebih rinci per minggu, lihat panduan timeline persiapan event kantor 12 minggu kami."
        ]
      },
      {
        "heading": "Kesimpulan",
        "paragraphs": [
          "Kick-off Januari yang efektif bukan yang paling megah, tapi yang membuat setiap tim pulang dengan pemahaman yang sama: ke mana perusahaan bergerak tahun ini, dan apa peran mereka di dalamnya.",
          "Kalau Anda sedang menyiapkan kick-off di Bandung — half-day, full-day, atau retreat — tim kami bisa menyusun rundown dan proposal lengkap dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/annual-meeting-organizer",
        "label": "Annual Meeting Organizer",
        "description": "Kick-off dan annual meeting di Bandung — dari rundown sampai produksi panggung."
      },
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering tahunan dengan sesi target dan malam apresiasi."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Aktivitas tim yang menyambung dengan tema tahunan Anda."
      }
    ],
    relatedSlugs: ["corporate-event-timeline-planning-checklist", "rundown-gathering-2-hari-1-malam", "corporate-gathering-vs-outing-kantor"],
  },

  "berapa-dp-outing-kantor": {
    slug: "berapa-dp-outing-kantor",
    title: "Berapa DP Outing Kantor dan Kapan Harus Dilunasi?",
    excerpt: "Pertanyaan yang hampir selalu muncul di sales call: berapa persen DP untuk outing kantor, kapan pelunasan, dan apa yang terjadi kalau acara batal. Ini jawaban singkatnya.",
    metaDescription: "Skema pembayaran outing kantor: DP saat proposal disetujui, pelunasan beberapa hari sebelum acara, plus hal yang wajib dicek di klausul pembatalan.",
    category: "Tanya Jawab",
    tldr: [
      "Skema yang umum: DP sekitar 30% setelah proposal disetujui, sisanya dilunasi 3–7 hari sebelum acara.",
      "DP dipakai vendor untuk mengunci venue dan tanggal — tanpa DP, tanggal Anda belum aman.",
      "Waspadai vendor yang minta 100% jauh sebelum acara, atau yang sama sekali tidak minta DP.",
      "Sebelum transfer, baca klausul pembatalan, reschedule, dan force majeure di kontrak."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2026-11-03",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Skema pembayaran yang paling umum untuk outing kantor adalah dua tahap: DP sekitar 30% setelah proposal dan kontrak disetujui, lalu pelunasan 70% sekitar 3–7 hari sebelum acara. Skema ini melindungi dua pihak: perusahaan tidak membayar penuh untuk sesuatu yang belum berjalan, dan vendor punya modal untuk mengunci venue serta pemasok."
        ]
      },
      {
        "heading": "Kenapa DP diperlukan",
        "paragraphs": [
          "Venue di Bandung — terutama di Lembang saat akhir pekan dan Desember — biasanya baru mau menahan tanggal setelah ada pembayaran. Vendor meneruskan sebagian DP Anda ke venue, catering, dan transportasi. Jadi selama DP belum masuk, tanggal acara Anda sebenarnya belum terkunci."
        ]
      },
      {
        "heading": "Yang perlu dicek sebelum transfer",
        "paragraphs": [],
        "bullets": [
          "Kontrak tertulis dengan rincian per item, bukan hanya total.",
          "Klausul pembatalan: berapa yang kembali kalau batal 30 hari, 14 hari, atau 7 hari sebelum acara.",
          "Aturan reschedule: apakah DP bisa dipindah ke tanggal lain, dan berapa kali.",
          "Force majeure: kejadian apa saja yang termasuk (bencana, cuaca ekstrem, kebijakan pemerintah) dan bagaimana penyelesaiannya.",
          "Rekening atas nama perusahaan vendor, lengkap dengan invoice resmi."
        ]
      },
      {
        "heading": "Tanda bahaya",
        "paragraphs": [],
        "bullets": [
          "Vendor minta pembayaran 100% berminggu-minggu sebelum acara — risikonya besar kalau vendor tidak deliver.",
          "Vendor tidak minta DP sama sekali — bisa jadi mereka belum benar-benar memesan venue.",
          "Transfer ke rekening pribadi tanpa invoice."
        ]
      },
      {
        "heading": "Untuk tim Finance",
        "paragraphs": [
          "Kalau proses pencairan di kantor Anda butuh waktu (PO, approval berlapis), sampaikan ke vendor sejak awal. Vendor yang profesional biasanya bisa menyesuaikan jadwal termin selama tanggal acara masih cukup jauh.",
          "Ingin tahu rincian biaya sebelum bicara termin? Minta estimasi cepat atau proposal lengkap — kami kirim dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/pricing",
        "label": "Transparansi Harga",
        "description": "Rincian 4 tier harga outing dan gathering kami."
      },
      {
        "href": "/proposal/quick-quote",
        "label": "Estimasi Biaya Cepat",
        "description": "Dapatkan perkiraan biaya sesuai jumlah peserta."
      }
    ],
    relatedSlugs: ["cara-memilih-vendor-corporate-event-bandung", "biaya-team-building-bandung", "corporate-event-timeline-planning-checklist"],
  },

  "outing-kantor-hari-kerja-atau-akhir-pekan": {
    slug: "outing-kantor-hari-kerja-atau-akhir-pekan",
    title: "Outing Kantor Sebaiknya Hari Kerja atau Akhir Pekan?",
    excerpt: "Hari kerja atau akhir pekan — pertanyaan sederhana yang sering bikin HR, direksi, dan karyawan beda pendapat. Ini pertimbangan dari sisi biaya, kehadiran, dan suasana acara.",
    metaDescription: "Outing kantor di hari kerja atau akhir pekan? Perbandingan biaya venue, kemacetan, tingkat kehadiran, dan suasana — plus kapan masing-masing lebih tepat.",
    category: "Tanya Jawab",
    tldr: [
      "Hari kerja: venue lebih mudah didapat dan sering lebih murah, jalan lebih lengang, dan kehadiran karyawan tinggi karena dihitung jam kerja.",
      "Akhir pekan: operasional kantor tidak terganggu, tapi venue lebih rebutan, macet lebih parah, dan sebagian karyawan merasa waktu pribadinya terpakai.",
      "Format 2D1N yang sering dipakai: Jumat–Sabtu. Satu hari kerja, satu hari libur — kompromi yang biasanya diterima semua pihak.",
      "Apa pun pilihannya, umumkan tanggal sejak jauh hari supaya karyawan bisa mengatur urusan keluarga."
    ],
    heroImage: IMAGES.heroMain,
    publishDate: "2026-11-04",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Kalau operasional kantor memungkinkan, hari kerja biasanya lebih menguntungkan: venue lebih banyak pilihan, perjalanan lebih lancar, dan karyawan tidak merasa akhir pekannya diambil. Akhir pekan lebih cocok kalau bisnis Anda tidak bisa berhenti sehari, misalnya layanan pelanggan, retail, atau produksi."
        ]
      },
      {
        "heading": "Kelebihan hari kerja",
        "paragraphs": [],
        "bullets": [
          "Venue dan villa di Bandung lebih mudah dipesan, dan harga weekday sering lebih rendah dibanding akhir pekan.",
          "Jalur Jakarta–Bandung dan kawasan Lembang lebih lengang dibanding Sabtu–Minggu.",
          "Tingkat kehadiran lebih tinggi karena acara dihitung sebagai hari kerja.",
          "Karyawan tidak merasa waktu pribadinya terpakai — dampaknya terasa ke suasana acara."
        ]
      },
      {
        "heading": "Kelebihan akhir pekan",
        "paragraphs": [],
        "bullets": [
          "Tidak ada hari kerja yang hilang — penting untuk bisnis dengan layanan yang harus jalan terus.",
          "Lebih mudah kalau acara melibatkan keluarga, seperti family day.",
          "Tidak perlu mengatur tim piket atau penutupan layanan sementara."
        ]
      },
      {
        "heading": "Kompromi yang paling sering dipakai",
        "paragraphs": [
          "Untuk acara menginap, format Jumat–Sabtu adalah jalan tengah yang paling sering kami jumpai: berangkat Jumat pagi sebagai hari kerja, pulang Sabtu siang, dan karyawan masih punya Minggu untuk istirahat.",
          "Untuk outing satu hari, pertimbangkan Jumat. Energi tim biasanya sudah 'mode santai', dan Senin mereka kembali dengan segar."
        ]
      },
      {
        "heading": "Checklist sebelum memutuskan",
        "paragraphs": [],
        "bullets": [
          "Apakah ada layanan yang harus tetap berjalan? Siapkan tim piket bergilir.",
          "Bagaimana aturan perusahaan soal lembur atau pengganti hari libur kalau acara di akhir pekan?",
          "Apakah tanggalnya bentrok dengan long weekend, libur sekolah, atau tutup buku?",
          "Sudahkah tanggal diumumkan minimal 4–6 minggu sebelumnya?"
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Belum yakin tanggal mana yang paling masuk akal untuk tim Anda? Kirim brief singkat — kami bantu cek ketersediaan venue di beberapa opsi tanggal sekaligus."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Paket outing 1 hari sampai 2D1N, hari kerja maupun akhir pekan."
      },
      {
        "href": "/villa-gathering-bandung",
        "label": "Villa Gathering Bandung",
        "description": "Villa privat untuk format Jumat–Sabtu."
      }
    ],
    relatedSlugs: ["corporate-event-timeline-planning-checklist", "contoh-rundown-outing-kantor-1-hari", "outing-lembang-vs-ciwidey"],
  },

  "games-team-building-indoor": {
    slug: "games-team-building-indoor",
    title: "Games Team Building Indoor yang Seru & Nggak Bikin Canggung",
    excerpt: "Games indoor sering jadi bagian yang paling ditakuti peserta: disuruh joget, ditunjuk maju sendirian, atau dihukum di depan atasan. Padahal games yang dipilih dengan benar bisa jadi momen paling cair di seluruh acara. Ini 10 ide plus cara memilihnya.",
    metaDescription: "10 ide games team building indoor untuk kantor: ice breaker, kolaborasi, kompetisi ringan, dan sesi apresiasi. Plus games yang sebaiknya dihindari.",
    category: "Program Design",
    tldr: [
      "Games indoor terasa canggung bukan karena indoor-nya, tapi karena peserta dipaksa tampil sendirian, dipermalukan, atau tidak tahu tujuan permainannya.",
      "Pilih games yang dimainkan berkelompok, campur lintas divisi, berdurasi 15–30 menit, dan ditutup dengan debrief singkat.",
      "Hindari hukuman memalukan, kontak fisik berlebihan, dan games yang menyinggung SARA atau gender — sekalipun 'cuma bercanda'.",
      "Games indoor juga jadi plan B terbaik untuk outing di musim hujan Bandung. Siapkan dari awal, bukan improvisasi di hari-H."
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-11-05",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Kenapa games indoor sering terasa cringe",
        "paragraphs": [
          "Masalahnya hampir selalu sama: peserta merasa tidak punya pilihan. Disuruh maju ke depan sendirian, diminta joget di depan direksi, atau kalah lalu kena hukuman yang bikin malu. Orang dewasa tidak suka dipermalukan, apalagi di depan rekan kerja yang akan mereka temui lagi Senin pagi.",
          "Masalah kedua: games tanpa tujuan. Kalau peserta tidak tahu kenapa mereka bermain, games terasa seperti pengisi waktu. Games yang sama bisa terasa seru atau garing, tergantung bagaimana dibuka dan ditutup."
        ]
      },
      {
        "heading": "4 prinsip memilih games indoor",
        "numbered": [
          "Main berkelompok, bukan sendirian. Biarkan kelompok yang tampil, bukan individu. Orang yang pemalu tetap bisa berkontribusi tanpa jadi pusat perhatian.",
          "Campur lintas divisi. Bentuk kelompok acak atau campuran. Kalau tiap divisi main dengan timnya sendiri, tidak ada koneksi baru yang terbentuk.",
          "Singkat dan bertahap. 15–30 menit per games sudah cukup. Mulai dari yang ringan, naik ke yang butuh kerja sama lebih dalam.",
          "Selalu ada debrief. Lima sampai sepuluh menit setelah games untuk membahas apa yang terjadi. Di sinilah games berubah jadi pelajaran tim."
        ],
        "paragraphs": []
      },
      {
        "heading": "Ice breaker (10–15 menit)",
        "bullets": [
          "Human Bingo — kartu bingo berisi fakta seperti 'pernah tinggal di luar Jawa' atau 'punya kucing'. Peserta mencari rekan yang cocok. Cocok untuk tim yang belum saling kenal, butuh ruang untuk berjalan.",
          "Dua Fakta Satu Bohong versi kelompok — tiap kelompok menyusun tiga fakta tentang anggotanya, kelompok lain menebak mana yang bohong. Lebih aman dibanding versi individu."
        ],
        "paragraphs": []
      },
      {
        "heading": "Kolaborasi (20–30 menit)",
        "bullets": [
          "Tower Challenge — bangun menara tertinggi dari bahan sederhana (spageti kering, selotip, tali, marshmallow) dalam waktu terbatas. Bagus untuk melihat cara tim merencanakan dan membagi peran.",
          "Gambar Tanpa Melihat — satu orang mendeskripsikan gambar, satu orang menggambar tanpa melihat aslinya. Pelajaran langsung tentang cara memberi instruksi yang jelas.",
          "Escape Box — kelompok memecahkan rangkaian teka-teki untuk membuka gembok. Bisa dikustom dengan nilai atau sejarah perusahaan.",
          "Puzzle Estafet Antar-tim — tiap tim memegang potongan puzzle tim lain, jadi mereka harus bernegosiasi. Cocok untuk tim yang sering 'bekerja di silo'."
        ],
        "paragraphs": []
      },
      {
        "heading": "Kompetisi ringan (15–20 menit)",
        "bullets": [
          "Kuis Kantor — pertanyaan seputar perusahaan, produk, dan momen lucu sepanjang tahun. Pakai aplikasi kuis di ponsel supaya semua bisa ikut.",
          "Tebak Kata Istilah Kantor — versi charades dengan istilah internal ('meeting yang harusnya email', 'revisi final final'). Biasanya paling banyak memancing tawa."
        ],
        "paragraphs": []
      },
      {
        "heading": "Penutup & apresiasi (15–20 menit)",
        "bullets": [
          "Kartu Apresiasi — tiap orang menulis satu kalimat terima kasih untuk rekan di kelompoknya. Kartu dibawa pulang. Sederhana, tapi sering jadi momen paling berkesan.",
          "Lingkaran Refleksi — kelompok kecil berbagi satu hal yang mereka pelajari tentang rekan kerja hari itu. Cocok sebagai penutup sesi."
        ],
        "paragraphs": []
      },
      {
        "heading": "Games yang sebaiknya dihindari",
        "bullets": [
          "Hukuman yang mempermalukan (dicoret wajahnya, disuruh joget sendirian, dll.).",
          "Games dengan kontak fisik berlebihan atau yang membuat sebagian peserta tidak nyaman.",
          "Games yang menuntut satu orang tampil sendirian di depan semua peserta tanpa pilihan untuk menolak.",
          "Lelucon atau tema yang menyinggung SARA, gender, atau kondisi fisik — sekalipun niatnya bercanda."
        ],
        "paragraphs": []
      },
      {
        "heading": "Menyesuaikan dengan jumlah peserta",
        "paragraphs": [
          "Untuk di bawah 30 orang, hampir semua games di atas bisa dimainkan bersamaan dengan satu fasilitator. Untuk 30–100 orang, bagi peserta ke kelompok berisi 6–8 orang dan siapkan asisten fasilitator. Di atas 100 orang, pakai sistem pos bergilir: beberapa games berjalan paralel dan kelompok berpindah sesuai jadwal, supaya tidak ada yang menunggu terlalu lama.",
          "Pastikan juga ruangannya mendukung: meja yang bisa dipindah, sound system yang jelas, dan cukup ruang kosong untuk games yang butuh bergerak."
        ]
      },
      {
        "heading": "Games indoor sebagai plan B outing musim hujan",
        "paragraphs": [
          "Oktober sampai April, hujan sore di Lembang dan Ciwidey hampir jadi rutinitas. Daripada peserta menunggu hujan reda di aula tanpa kegiatan, siapkan dua atau tiga games indoor dari daftar di atas sebagai cadangan resmi.",
          "Sepakati dengan vendor sejak awal: ruangan mana yang dipakai, perlengkapan apa yang dibawa, dan siapa yang memutuskan kapan beralih ke plan B. Dengan begitu, perpindahan ke indoor terasa seperti bagian dari acara — bukan acara yang batal."
        ]
      },
      {
        "heading": "Debrief 10 menit yang bikin games bermakna",
        "paragraphs": [
          "Setelah games kolaborasi, ajukan tiga pertanyaan ini ke tiap kelompok:"
        ],
        "numbered": [
          "Apa yang terjadi? (Apa yang berjalan lancar, apa yang macet.)",
          "Apa miripnya dengan cara kita bekerja sehari-hari?",
          "Satu hal apa yang mau kita lakukan berbeda mulai minggu depan?"
        ]
      },
      {
        "heading": "Kesimpulan",
        "paragraphs": [
          "Games indoor yang baik membuat orang tertawa bersama, bukan menertawakan satu orang. Kuncinya ada di kelompok yang dicampur, durasi yang singkat, dan debrief yang menghubungkan games dengan pekerjaan.",
          "Butuh sesi team building indoor yang sudah dirancang lengkap dengan fasilitator — atau plan B indoor untuk outing di musim hujan? Tim kami bisa menyiapkan proposalnya dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Sesi team building indoor dan outdoor dengan fasilitator."
      },
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing lengkap dengan plan B indoor untuk musim hujan."
      }
    ],
    relatedSlugs: ["indoor-vs-outdoor-corporate-outing", "outing-kantor-musim-hujan-bandung", "cross-generational-team-building"],
  },

  "minimal-peserta-outing-kantor": {
    slug: "minimal-peserta-outing-kantor",
    title: "Minimal Berapa Orang untuk Outing Kantor atau Team Building?",
    excerpt: "Tim Anda cuma 10–15 orang — masih masuk akal ikut outing atau team building yang terorganisir? Jawabannya bisa, asal formatnya disesuaikan. Ini panduan singkatnya.",
    metaDescription: "Minimal peserta outing kantor dan team building: format yang cocok untuk tim kecil, menengah, dan besar, plus kenapa biaya per orang tim kecil lebih mahal.",
    category: "Tanya Jawab",
    tldr: [
      "Tidak ada jumlah minimum yang baku — tim 10 orang pun bisa outing yang terorganisir dengan format yang tepat.",
      "Tim kecil (di bawah 20 orang) cocok dengan villa privat, aktivitas yang lebih personal, dan diskusi yang lebih dalam.",
      "Biaya per orang untuk tim kecil biasanya lebih tinggi, karena biaya tetap (fasilitator, transport, dokumentasi) dibagi ke lebih sedikit peserta.",
      "Mau lebih hemat? Gabungkan beberapa divisi atau pilih format half-day."
    ],
    heroImage: IMAGES.caseStudyTeamBuilding,
    publishDate: "2026-11-06",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Tidak ada batas minimum yang baku. Yang berubah dengan jumlah peserta adalah format yang cocok dan biaya per orangnya. Tim 10–15 orang justru sering mendapat pengalaman yang lebih personal dibanding rombongan ratusan orang."
        ]
      },
      {
        "heading": "Format yang cocok per ukuran tim",
        "paragraphs": [],
        "bullets": [
          "Di bawah 20 orang — villa privat, workshop atau diskusi tim, aktivitas yang bisa diikuti semua orang bersamaan, makan malam santai. Cocok untuk tim manajemen atau startup.",
          "20–100 orang — team building dengan beberapa kelompok, outbound, atau gathering 2D1N di villa/resort. Ukuran yang paling fleksibel.",
          "Di atas 100 orang — butuh sistem pos bergilir, beberapa fasilitator, venue dengan ruang besar, dan koordinator per bus atau kelompok."
        ]
      },
      {
        "heading": "Kenapa biaya per orang tim kecil lebih tinggi",
        "paragraphs": [
          "Sebagian biaya acara bersifat tetap, berapa pun pesertanya: fasilitator, sewa kendaraan, sound system, dokumentasi, dan project manager. Untuk tim kecil, biaya tetap ini dibagi ke lebih sedikit orang, sehingga angka per orangnya naik. Sebaliknya, makin besar tim, makin efisien biaya per orangnya."
        ]
      },
      {
        "heading": "Tiga cara menghemat untuk tim kecil",
        "paragraphs": [],
        "numbered": [
          "Gabungkan beberapa divisi atau cabang dalam satu acara.",
          "Pilih half-day atau full-day di dekat kota, tanpa menginap.",
          "Fokus pada satu aktivitas utama yang berkualitas, bukan banyak aktivitas sekaligus."
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Untuk gambaran biaya sesuai jumlah peserta Anda, cek halaman transparansi harga kami atau minta estimasi cepat. Tim berapa pun bisa kami bantu rancang."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Format team building untuk tim kecil sampai ratusan orang."
      },
      {
        "href": "/pricing",
        "label": "Transparansi Harga",
        "description": "Gambaran biaya per tier dan per jumlah peserta."
      }
    ],
    relatedSlugs: ["biaya-team-building-bandung", "contoh-rundown-outing-kantor-1-hari", "games-team-building-indoor"],
  },

  "checklist-villa-gathering-kantor": {
    slug: "checklist-villa-gathering-kantor",
    title: "Villa untuk Gathering Kantor: Checklist Sebelum Bayar DP",
    excerpt: "Foto villanya cakep, harganya masuk, admin-nya cepat balas. Tapi sebelum transfer DP, ada belasan hal kecil yang menentukan gathering kantor Anda lancar atau penuh drama. Ini checklist-nya.",
    metaDescription: "Checklist villa untuk gathering kantor sebelum bayar DP: kamar & kasur, akses bus, ruang serbaguna, aturan suara, air panas, listrik, dan isi kontrak.",
    category: "Venue Guide",
    tldr: [
      "Villa gathering kantor dipilih bukan dari foto, tapi dari hitungan kasur, akses kendaraan, dan ruang kumpul untuk seluruh peserta.",
      "Cek akses jalan untuk bus atau elf sampai ke depan villa. Kalau bus harus parkir jauh, siapkan shuttle dan hitung waktunya.",
      "Tanyakan aturan suara dan jam malam sejak awal — banyak villa di area perumahan membatasi musik setelah jam tertentu.",
      "Sebelum DP: minta semua kesepakatan tertulis, termasuk jumlah kasur, fasilitas yang termasuk, deposit kerusakan, dan aturan reschedule."
    ],
    heroImage: IMAGES.packageExecutiveOffsite,
    publishDate: "2026-11-23",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Villa gathering kantor itu formatnya paling 'kekeluargaan': satu atap, masak-masak, ngobrol sampai malam, tanpa suasana hotel yang kaku. Wajar kalau banyak HR dan GA di Jakarta dan Bandung melirik villa di Lembang, Ciater, atau Ciwidey untuk acara 2 hari 1 malam.",
          "Masalahnya, villa juga format yang paling sering bikin kejutan di hari H. Kasur ternyata kurang, bus tidak bisa masuk gang, air panas cuma cukup untuk lima orang pertama. Hampir semua kejutan itu sebenarnya bisa ketahuan sebelum DP — asal tahu apa yang ditanyakan. Checklist di bawah ini kami susun dari pertanyaan yang biasa kami ajukan ke pemilik villa sebelum mengunci tanggal untuk klien."
        ]
      },
      {
        "heading": "1. Kamar dan kasur: hitung orang, bukan kamar",
        "paragraphs": [
          "Iklan villa biasanya menulis '10 kamar, kapasitas 40 orang'. Angka kapasitas itu sering sudah termasuk extra bed dan kasur lantai. Untuk acara kantor, yang penting adalah siapa tidur di mana dengan nyaman."
        ],
        "bullets": [
          "Minta denah kamar beserta jenis kasur per kamar (single, double, bunk bed, extra bed).",
          "Pisahkan kamar laki-laki dan perempuan, lalu cek apakah pembagiannya masuk akal dengan jumlah kamar mandi.",
          "Tanyakan apakah extra bed dan kasur lantai sudah termasuk harga atau dihitung per unit.",
          "Siapkan kamar terpisah untuk direksi atau tamu VIP kalau memang ada yang ikut menginap.",
          "Hitung rasio kamar mandi per orang. Pagi hari sebelum sesi pertama adalah jam paling rawan antre."
        ]
      },
      {
        "heading": "2. Akses jalan untuk bus atau elf",
        "paragraphs": [
          "Ini poin yang paling sering terlewat karena tidak kelihatan di foto. Banyak villa bagus di Lembang dan Dago Atas ada di jalan kecil atau tanjakan curam yang tidak bisa dilewati bus besar.",
          "Tanyakan langsung: kendaraan terbesar apa yang pernah sampai ke depan villa? Kalau jawabannya hanya mobil pribadi atau elf, berarti rombongan dengan bus perlu titik turun lain dan shuttle. Itu menambah biaya dan waktu, jadi masukkan ke perhitungan sejak awal, bukan di hari H."
        ],
        "callout": {
          "label": "Tips cepat",
          "text": "Minta pemilik villa mengirim titik lokasi dan foto jalan masuk. Lebih bagus lagi kalau ada site visit — cek jalannya dengan kendaraan, bukan cuma lewat Street View."
        }
      },
      {
        "heading": "3. Ruang kumpul untuk semua peserta",
        "paragraphs": [
          "Gathering kantor butuh satu ruang yang bisa menampung semua orang sekaligus: untuk pembukaan, sesi diskusi, games malam, atau makan bersama. Ruang tamu villa yang terlihat luas di foto belum tentu muat untuk semua peserta duduk."
        ],
        "bullets": [
          "Ada aula, pendopo, atau ruang serbaguna? Berapa orang yang muat dengan posisi duduk?",
          "Kalau acara utama di area terbuka (taman, pinggir kolam), di mana plan B saat hujan? Musim hujan di Bandung biasanya berlangsung sekitar November sampai Maret.",
          "Apakah boleh pasang tenda tambahan, panggung kecil, atau sound system dari vendor luar?",
          "Ada area untuk games atau team building yang aman dan tidak licin?"
        ]
      },
      {
        "heading": "4. Aturan suara, jam malam, dan tetangga",
        "paragraphs": [
          "Banyak villa berada di kompleks perumahan atau dekat permukiman warga. Wajar kalau ada batas jam musik, larangan kembang api, atau aturan soal api unggun.",
          "Tanyakan sebelum DP, karena aturan ini menentukan rundown malam Anda. Kalau rencananya ada awarding night dengan live music sampai larut, villa dengan batas suara ketat jelas bukan pilihan. Lebih baik tahu sekarang daripada didatangi pengurus RT di tengah acara."
        ]
      },
      {
        "heading": "5. Fasilitas dasar yang sering dianggap pasti ada",
        "paragraphs": [
          "Hal-hal kecil ini jarang ditulis di iklan, padahal paling terasa kalau tidak ada."
        ],
        "bullets": [
          "Air panas: pakai pemanas apa dan cukup untuk berapa orang mandi berurutan? Di dataran tinggi yang dingin, ini krusial.",
          "Listrik: berapa kapasitas daya villa? Sound system, proyektor, dan peralatan masak bersamaan bisa bikin listrik turun. Tanyakan apakah ada genset atau perlu sewa.",
          "Sinyal dan WiFi: penting kalau ada sesi presentasi atau peserta yang tetap harus standby kerjaan.",
          "Dapur dan alat makan: boleh dipakai catering luar? Ada biaya kebersihan tambahan?",
          "Parkir: muat berapa kendaraan, termasuk mobil pribadi peserta yang datang terpisah?",
          "Mushola atau ruang ibadah, serta arah kiblat."
        ]
      },
      {
        "heading": "6. Makan: catering villa atau dari luar?",
        "paragraphs": [
          "Sebagian villa menyediakan paket makan sendiri, sebagian membebaskan Anda membawa catering luar, sebagian lagi mengenakan biaya tambahan kalau pakai catering luar. Pastikan kebijakannya jelas, lalu bandingkan total biayanya.",
          "Jangan lupa kebutuhan khusus peserta: menu halal, vegetarian, alergi makanan. Kumpulkan datanya lewat formulir pendaftaran supaya catering bisa menyiapkan sejak awal."
        ]
      },
      {
        "heading": "7. Isi kesepakatan sebelum transfer DP",
        "paragraphs": [
          "Bagian ini yang paling sering diabaikan karena chat dengan admin villa terasa santai. Padahal semua yang dijanjikan lewat chat sebaiknya masuk ke dokumen tertulis sebelum uang berpindah."
        ],
        "numbered": [
          "Tanggal dan jam check-in serta check-out. Bisa early check-in untuk rombongan yang tiba pagi?",
          "Jumlah kasur dan fasilitas yang sudah termasuk harga.",
          "Biaya tambahan: extra bed, kebersihan, pemakaian aula, genset, atau overtime.",
          "Deposit kerusakan: berapa, dan kapan dikembalikan.",
          "Aturan pembatalan dan reschedule, termasuk kalau terjadi cuaca ekstrem atau kejadian di luar kendali.",
          "Nama penanggung jawab di lokasi yang bisa dihubungi saat hari H.",
          "Pembayaran ke rekening resmi, lengkap dengan invoice atau kuitansi."
        ]
      },
      {
        "heading": "Checklist ringkas yang bisa Anda forward ke tim",
        "paragraphs": [],
        "bullets": [
          "Denah kamar + jenis kasur sudah diterima",
          "Rasio kamar mandi per orang sudah dihitung",
          "Akses bus atau elf sudah dikonfirmasi (atau shuttle sudah direncanakan)",
          "Ruang kumpul muat semua peserta + plan B hujan jelas",
          "Aturan suara dan jam malam cocok dengan rundown",
          "Air panas, listrik, sinyal, dan parkir sudah dicek",
          "Kebijakan catering dan data kebutuhan makan peserta siap",
          "Semua kesepakatan tertulis, DP ke rekening resmi"
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Villa yang tepat bikin gathering kantor terasa hangat dan beda dari rutinitas. Villa yang salah bikin panitia sibuk memadamkan masalah dan tidak sempat menikmati acaranya sendiri.",
          "Kalau Anda tidak sempat mengecek semua poin ini satu per satu, tim kami bisa bantu kurasi villa gathering di Bandung sesuai jumlah peserta dan rundown Anda — lengkap dengan proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/villa-gathering-bandung",
        "label": "Villa Gathering Bandung",
        "description": "Villa privat di Lembang dan sekitarnya, dikurasi untuk rombongan kantor."
      },
      {
        "href": "/venue-gathering-bandung",
        "label": "Venue Gathering Bandung",
        "description": "Pilihan villa, resort, dan hotel untuk gathering perusahaan."
      },
      {
        "href": "/corporate-event-lembang",
        "label": "Corporate Event Lembang",
        "description": "Gathering dan outing kantor di kawasan Lembang."
      }
    ],
    relatedSlugs: ["cara-pilih-venue-corporate-gathering-bandung", "berapa-dp-outing-kantor", "outing-lembang-vs-ciwidey"],
  },

  "jumlah-peserta-outing-berubah-setelah-dp": {
    slug: "jumlah-peserta-outing-berubah-setelah-dp",
    title: "Jumlah Peserta Outing Berubah Setelah DP, Gimana?",
    excerpt: "Sudah bayar DP, lalu ada yang batal, ada divisi yang mau ikut, atau ada karyawan baru. Jumlah peserta outing kantor berubah itu normal — yang penting tahu batas waktunya.",
    metaDescription: "Jumlah peserta outing kantor berubah setelah DP? Kapan masih bisa ditambah atau dikurangi, apa dampaknya ke biaya, dan cara mengatur data peserta.",
    category: "Tanya Jawab",
    tldr: [
      "Perubahan jumlah peserta setelah DP itu wajar dan umumnya masih bisa diakomodasi — selama dikabari sebelum batas final headcount.",
      "Menambah peserta bergantung pada ketersediaan kamar, kursi kendaraan, dan kapasitas venue.",
      "Mengurangi peserta tidak selalu menurunkan biaya, karena sebagian biaya sudah dibayarkan ke venue atau bersifat tetap.",
      "Sepakati tanggal final headcount di kontrak dan pakai satu daftar peserta yang dipegang satu PIC."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2026-11-24",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Bisa. Jumlah peserta outing kantor yang berubah setelah DP itu hal yang sangat biasa — ada yang sakit, ada yang tugas luar kota, ada karyawan baru yang bergabung. Kuncinya ada di satu tanggal: batas final headcount. Sebelum tanggal itu, perubahan biasanya masih fleksibel. Setelahnya, ruang geraknya makin sempit."
        ]
      },
      {
        "heading": "Kalau peserta bertambah",
        "paragraphs": [
          "Tambahan peserta hampir selalu bisa diusahakan, asal kapasitasnya masih ada. Yang dicek vendor:"
        ],
        "bullets": [
          "Kamar atau kasur di venue — terutama untuk acara menginap di akhir pekan atau Desember.",
          "Kursi kendaraan. Tambah lima orang bisa berarti tambah satu kendaraan.",
          "Kapasitas ruang dan peralatan aktivitas.",
          "Konsumsi, kaos, ID card, dan merchandise yang mungkin sudah diproduksi."
        ]
      },
      {
        "heading": "Kalau peserta berkurang",
        "paragraphs": [
          "Di sini sering ada salah paham. Mengurangi peserta tidak otomatis mengurangi tagihan secara proporsional. Sebagian biaya bersifat tetap (fasilitator, sound system, dokumentasi, sewa kendaraan), dan sebagian lagi mungkin sudah dibayarkan vendor ke venue sesuai jumlah awal.",
          "Makin dekat ke hari H, makin kecil bagian yang bisa disesuaikan. Karena itu, kabari pengurangan peserta secepat mungkin, jangan menunggu daftar benar-benar final."
        ]
      },
      {
        "heading": "Cara supaya perubahan tidak jadi drama",
        "paragraphs": [],
        "numbered": [
          "Tulis tanggal final headcount di kontrak, lengkap dengan aturan penambahan dan pengurangan.",
          "Tunjuk satu PIC yang memegang daftar peserta. Jangan sampai vendor menerima revisi dari tiga orang berbeda.",
          "Pakai formulir pendaftaran online untuk mengumpulkan nama, ukuran kaos, kebutuhan makan, dan kontak darurat.",
          "Siapkan cadangan kecil di budget untuk tambahan peserta mendadak.",
          "Kirim daftar final dalam satu file, lengkap dengan pembagian kamar dan kendaraan."
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Jumlah peserta Anda belum pasti? Tidak apa-apa. Kirim perkiraan range-nya — misalnya 60 sampai 80 orang — dan kami susun estimasi biaya yang memperhitungkan kemungkinan itu, sekaligus usulan tanggal final headcount yang realistis."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing kantor 1 hari sampai 2D1N, dengan perencanaan peserta yang rapi."
      },
      {
        "href": "/proposal/quick-quote",
        "label": "Estimasi Biaya Cepat",
        "description": "Dapatkan perkiraan biaya untuk range jumlah peserta Anda."
      }
    ],
    relatedSlugs: ["berapa-dp-outing-kantor", "minimal-peserta-outing-kantor", "cara-memilih-vendor-corporate-event-bandung"],
  },

  "peserta-outing-tidak-kuat-aktivitas-fisik": {
    slug: "peserta-outing-tidak-kuat-aktivitas-fisik",
    title: "Peserta Outing Tidak Kuat Aktivitas Fisik, Gimana?",
    excerpt: "Ada karyawan yang sedang hamil, baru pulih dari cedera, punya kondisi jantung, atau memang tidak suka aktivitas berat. Apakah mereka harus absen dari outing kantor? Tidak harus.",
    metaDescription: "Peserta outing kantor yang tidak kuat aktivitas fisik tetap bisa ikut. Cara mendata kondisi kesehatan, menyiapkan peran alternatif, dan memilih aktivitas.",
    category: "Tanya Jawab",
    tldr: [
      "Peserta yang tidak bisa ikut aktivitas fisik tetap bisa ikut outing kantor — asalkan programnya dirancang dengan peran alternatif.",
      "Kumpulkan info kondisi kesehatan lewat formulir pendaftaran secara tertutup, bukan diumumkan di grup.",
      "Siapkan peran yang tetap bermakna: strategist tim, juri, pencatat skor, atau dokumentasi — bukan sekadar 'duduk di pinggir'.",
      "Campur aktivitas fisik dengan aktivitas berbasis strategi dan komunikasi supaya semua orang punya momen berkontribusi."
    ],
    heroImage: IMAGES.offroad3,
    publishDate: "2026-11-25",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Tetap ajak mereka. Peserta outing kantor yang tidak kuat aktivitas fisik — karena hamil, cedera, kondisi medis, usia, atau sekadar tidak nyaman — bukan alasan untuk absen. Yang perlu diubah adalah desain programnya, supaya ada peran yang tetap seru dan bermakna untuk semua orang."
        ]
      },
      {
        "heading": "Langkah yang kami sarankan",
        "paragraphs": [],
        "numbered": [
          "Tambahkan pertanyaan kesehatan di formulir pendaftaran: kondisi medis, cedera, kehamilan, obat rutin, dan alergi. Sampaikan bahwa datanya hanya dipakai panitia dan tim fasilitator.",
          "Bagikan gambaran aktivitas sebelum acara, supaya peserta bisa menilai sendiri bagian mana yang nyaman untuk diikuti.",
          "Minta fasilitator menyiapkan peran alternatif di setiap aktivitas, lalu jelaskan di briefing bahwa memilih peran itu hal biasa.",
          "Pastikan ada area teduh, tempat duduk, air minum, dan petugas yang tahu kondisi peserta tersebut.",
          "Untuk perjalanan, pikirkan juga jarak jalan kaki dari parkir ke lokasi dan akses tangga."
        ]
      },
      {
        "heading": "Peran alternatif yang tetap seru",
        "paragraphs": [
          "Kesalahan yang sering terjadi: peserta yang tidak ikut aktivitas fisik hanya jadi penonton. Lebih baik beri mereka peran yang memengaruhi hasil tim."
        ],
        "bullets": [
          "Strategist atau navigator — menyusun rencana dan memberi arahan ke anggota tim yang bergerak.",
          "Juri atau pencatat skor — memegang aturan main dan menentukan pemenang.",
          "Pemegang 'kunci' teka-teki — menyimpan informasi yang dibutuhkan tim untuk menyelesaikan misi.",
          "Tim dokumentasi — merekam momen untuk recap acara."
        ]
      },
      {
        "heading": "Pilih campuran aktivitas yang seimbang",
        "paragraphs": [
          "Tidak semua team building harus lari-lari dan basah-basahan. Campurkan aktivitas fisik dengan games berbasis strategi, komunikasi, kreativitas, atau memasak bersama. Dengan begitu, peserta yang kuat fisik dan yang tidak sama-sama punya momen untuk bersinar — dan tim belajar saling mengandalkan.",
          "Kalau komposisi tim Anda beragam, ceritakan saat brief ke vendor. Kami akan menyusun program yang bisa diikuti semua orang tanpa terasa ada yang 'dikecualikan'."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Program team building dengan peran yang bisa diikuti semua peserta."
      },
      {
        "href": "/outbound-perusahaan-bandung",
        "label": "Outbound Perusahaan Bandung",
        "description": "Outbound dengan pilihan tingkat aktivitas sesuai kondisi tim."
      }
    ],
    relatedSlugs: ["games-team-building-indoor", "cross-generational-team-building", "indoor-vs-outdoor-corporate-outing"],
  },

  "family-day-perusahaan": {
    slug: "family-day-perusahaan",
    title: "Family Day Perusahaan: Konsep, Rundown & Tips Seru",
    excerpt: "Family day perusahaan itu bukan sekadar outing kantor plus anak-anak. Pesertanya beragam umur, kebutuhannya beda-beda, dan ekspektasinya tinggi. Ini cara menyusun konsep dan rundown yang bikin semua anggota keluarga betah.",
    metaDescription: "Panduan family day perusahaan: pilihan konsep, contoh rundown 1 hari, aktivitas untuk anak & dewasa, keamanan, dan hal yang wajib disiapkan panitia.",
    category: "Planning Guide",
    tldr: [
      "Family day perusahaan melibatkan karyawan beserta pasangan dan anak, jadi programnya harus jalan paralel: aktivitas anak, aktivitas dewasa, dan momen bersama.",
      "Rundown ideal tidak terlalu padat dan memperhitungkan jam tidur siang anak, waktu makan, dan perjalanan pulang yang tidak kemalaman.",
      "Prioritas teknis: kids zone yang diawasi, petugas medis, menu ramah anak, dan sistem penjemputan anak yang jelas.",
      "Umumkan aturan peserta sejak awal: siapa saja yang boleh ikut dan apakah ada biaya tambahan untuk anggota keluarga."
    ],
    heroImage: IMAGES.packageAnnualGathering,
    publishDate: "2026-11-26",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Family day perusahaan punya satu keunggulan yang tidak dimiliki outing biasa: keluarga karyawan ikut merasakan tempat kerja pasangan atau orang tuanya. Buat karyawan, ini cara perusahaan bilang 'kami juga menghargai orang-orang di rumah Anda'. Buat perusahaan, ini momen employer branding yang terasa paling tulus.",
          "Tapi menyiapkan family day berbeda dari outing kantor. Pesertanya mulai dari balita sampai kakek-nenek, energi tiap kelompok umur berbeda, dan satu anak yang rewel bisa membuat orang tuanya tidak menikmati acara. Panduan ini membahas pilihan konsep, contoh rundown, dan hal teknis yang sering terlupa."
        ]
      },
      {
        "heading": "Tiga konsep family day yang paling sering dipilih",
        "paragraphs": [],
        "numbered": [
          "Fun day di resort atau taman wisata. Paling populer. Ada area outdoor luas, wahana atau aktivitas untuk anak, dan ruang makan bersama. Cocok untuk jumlah peserta besar.",
          "Family festival bertema. Satu tema besar (misalnya karnaval, olimpiade keluarga, atau budaya Sunda) yang menyatukan dekorasi, games, kostum, dan pembagian hadiah. Lebih berkesan di foto dan cerita.",
          "Gathering + family day. Hari pertama khusus karyawan untuk sesi kerja atau team building, hari kedua keluarga menyusul. Pas kalau perusahaan ingin menggabungkan agenda internal dan apresiasi keluarga dalam satu perjalanan."
        ]
      },
      {
        "heading": "Contoh rundown family day 1 hari",
        "paragraphs": [
          "Contoh untuk venue di Bandung dengan peserta yang datang pagi. Geser jamnya kalau rombongan berangkat dari Jakarta."
        ],
        "numbered": [
          "08.00–09.00 — Registrasi keluarga, pembagian gelang atau ID, welcome snack. Anak langsung diarahkan ke kids zone supaya orang tua bisa registrasi dengan tenang.",
          "09.00–09.30 — Pembukaan singkat dan sambutan pimpinan. Maksimal 10 menit sambutan — anak-anak tidak akan sabar lebih lama.",
          "09.30–11.30 — Aktivitas paralel: games keluarga di area utama, aktivitas anak di kids zone, dan pilihan aktivitas santai untuk lansia.",
          "11.30–13.00 — Makan siang keluarga dan ishoma.",
          "13.00–14.30 — Lomba atau games antar-keluarga (estafet keluarga, tebak-tebakan, lomba kreasi). Waktu santai untuk keluarga dengan balita yang perlu tidur siang.",
          "14.30–15.30 — Pertunjukan atau hiburan, pembagian hadiah, door prize.",
          "15.30–16.00 — Foto keluarga dan penutupan. Pulang sebelum sore supaya tidak kemalaman di jalan."
        ]
      },
      {
        "heading": "Aktivitas untuk tiap kelompok umur",
        "paragraphs": [
          "Kunci family day adalah semua kelompok umur punya sesuatu untuk dikerjakan pada waktu yang sama."
        ],
        "bullets": [
          "Balita dan anak kecil: mewarnai, face painting, permainan tradisional sederhana, pertunjukan boneka atau sulap.",
          "Anak usia sekolah: games kompetisi ringan, mini outbound yang aman, workshop kreasi.",
          "Remaja: aktivitas yang lebih menantang atau berbasis tim — remaja biasanya enggan ikut games 'anak kecil'.",
          "Dewasa: games pasangan, lomba antar-divisi, atau sesi santai sambil ngopi.",
          "Lansia: area duduk yang teduh, aktivitas yang tidak menuntut fisik, dan akses yang mudah dari parkir."
        ]
      },
      {
        "heading": "Hal teknis yang wajib disiapkan",
        "paragraphs": [
          "Bagian ini yang membedakan family day yang lancar dari yang membuat panitia pusing."
        ],
        "bullets": [
          "Kids zone yang diawasi petugas, dengan sistem titip dan jemput anak yang jelas (misalnya gelang bernomor yang cocok dengan kartu orang tua).",
          "Petugas medis standby yang siap menangani anak-anak.",
          "Menu ramah anak, pilihan halal, vegetarian, dan penanda alergen di meja makan.",
          "Ruang menyusui dan area ganti popok.",
          "Titik kumpul dan prosedur kalau ada anak terpisah dari orang tua — umumkan saat pembukaan.",
          "Plan B area indoor kalau hujan, terutama untuk acara di musim hujan."
        ]
      },
      {
        "heading": "Aturan peserta dan biaya",
        "paragraphs": [
          "Sebelum undangan disebar, tentukan siapa saja yang termasuk 'keluarga': pasangan dan anak saja, atau orang tua juga boleh ikut? Apakah ada kuota per karyawan? Aturan ini memengaruhi biaya dan kapasitas venue, jadi sebaiknya jelas sejak awal.",
          "Sebagai patokan, paket Family Day Corporate 1-Day kami mulai dari Rp 1,5 juta per karyawan, dengan biaya anggota keluarga dihitung terpisah. Rincian lengkapnya bisa Anda lihat di halaman transparansi harga."
        ]
      },
      {
        "heading": "Kesalahan yang sering terjadi",
        "paragraphs": [],
        "bullets": [
          "Sambutan terlalu panjang. Anak-anak mulai gelisah, orang tua sibuk menenangkan, dan pesan pimpinan justru tidak terdengar.",
          "Semua aktivitas dibuat untuk karyawan. Pasangan dan anak akhirnya hanya menonton dari pinggir.",
          "Jadwal terlalu padat tanpa jeda. Keluarga dengan balita butuh waktu istirahat, makan, dan ganti baju.",
          "Hadiah hanya untuk karyawan. Hadiah kecil untuk setiap anak sering jadi bagian yang paling diingat keluarga.",
          "Pulang terlalu sore. Perjalanan malam dengan anak yang lelah membuat kesan akhir acara jadi kurang menyenangkan."
        ]
      },
      {
        "heading": "Checklist panitia family day",
        "paragraphs": [],
        "bullets": [
          "Konsep dan tema sudah disepakati",
          "Aturan peserta (siapa boleh ikut, kuota, biaya) sudah diumumkan",
          "Formulir pendaftaran mencatat umur anak, alergi, dan kebutuhan khusus",
          "Kids zone, petugas medis, dan ruang menyusui sudah dikonfirmasi venue",
          "Rundown memberi jeda untuk anak kecil dan pulang tidak kemalaman",
          "Hadiah dan door prize cukup untuk anak-anak, bukan hanya karyawan",
          "Plan B hujan dan prosedur anak terpisah sudah disiapkan"
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Family day yang berhasil biasanya terlihat dari hal sederhana: anak-anak pulang tertidur kelelahan di mobil, dan orang tuanya masih membicarakan acaranya keesokan harinya di kantor.",
          "Kalau Anda sedang merencanakan family day perusahaan di Bandung, ceritakan jumlah karyawan dan perkiraan anggota keluarganya. Tim kami susun konsep, rundown, dan proposal lengkapnya dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Gathering karyawan dan family day dengan program untuk semua umur."
      },
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering tahunan yang bisa digabung dengan hari keluarga."
      },
      {
        "href": "/pricing",
        "label": "Transparansi Harga",
        "description": "Rincian biaya per tier, termasuk format family day."
      }
    ],
    relatedSlugs: ["outing-kantor-hari-kerja-atau-akhir-pekan", "games-team-building-indoor", "peserta-outing-tidak-kuat-aktivitas-fisik"],
  },

  "leadership-retreat-format-sesi": {
    slug: "leadership-retreat-format-sesi",
    title: "Leadership Retreat: Format Sesi yang Dipakai Setelah Pulang",
    seoTitle: "Leadership Retreat: Format Sesi yang Berdampak",
    excerpt: "Leadership retreat sering terasa produktif di hari H, lalu hilang begitu semua kembali ke kantor. Ini format sesi yang hasilnya benar-benar terbawa pulang — plus cara menjaga follow-up 30 hari setelahnya.",
    metaDescription: "Format sesi leadership retreat yang hasilnya dipakai setelah pulang: persiapan pra-retreat, struktur sesi, aturan keputusan, dan follow-up 30 hari.",
    category: "Executive Events",
    tldr: [
      "Leadership retreat gagal bukan karena diskusinya jelek, tapi karena tidak ada yang menerjemahkan hasilnya jadi keputusan, pemilik, dan tenggat.",
      "Kerjakan pra-retreat: kirim 3–5 pertanyaan ke peserta seminggu sebelumnya supaya hari pertama langsung masuk ke inti, bukan pemanasan.",
      "Setiap sesi kerja harus ditutup dengan 'decision log': apa yang diputuskan, siapa pemiliknya, kapan dicek lagi.",
      "Jadwalkan check-in 30 hari sebelum retreat berakhir — kalau tidak masuk kalender saat itu, biasanya tidak akan terjadi."
    ],
    heroImage: IMAGES.packageExecutiveOffsite,
    publishDate: "2026-12-07",
    readTimeMin: 6,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Leadership retreat yang bagus terasa luar biasa di hari H: diskusi jujur, ide segar, suasana Lembang yang dingin bikin kepala lebih jernih. Masalahnya muncul dua minggu kemudian — ketika semua orang kembali ke rapat rutin dan hasil retreat tinggal foto di grup WhatsApp.",
          "Artikel ini membahas format sesi leadership retreat yang dirancang supaya hasilnya dipakai setelah pulang. Bukan soal venue atau budget (itu sudah kami bahas di panduan executive offsite), tapi soal isi: bagaimana menyusun sesi, menutupnya, dan menjaganya tetap hidup."
        ]
      },
      {
        "heading": "Kenapa hasil retreat sering hilang",
        "paragraphs": [
          "Dari pengalaman tim kami mendampingi sesi leadership, polanya hampir selalu sama:"
        ],
        "bullets": [
          "Agenda terlalu padat, sehingga tidak ada waktu untuk benar-benar memutuskan sesuatu.",
          "Diskusi berakhir dengan 'nanti kita follow-up' tanpa nama dan tanggal.",
          "Tidak ada satu orang yang memegang catatan keputusan.",
          "Peserta pulang dengan pemahaman yang berbeda-beda tentang apa yang disepakati.",
          "Tidak ada momen terjadwal untuk mengecek progres."
        ]
      },
      {
        "heading": "1. Pra-retreat: datang dengan pikiran yang sudah dipanaskan",
        "paragraphs": [
          "Seminggu sebelum berangkat, kirim 3–5 pertanyaan reflektif ke setiap peserta. Contohnya: 'Satu keputusan yang selama ini kita tunda dan harus dibereskan tahun depan?' atau 'Apa yang paling menghambat tim Anda bergerak cepat?'",
          "Kumpulkan jawabannya, kelompokkan jadi tema, dan bawa ke sesi pembuka. Hasilnya: hari pertama tidak habis untuk pemanasan, dan peserta yang biasanya pendiam punya jalur untuk menyampaikan pendapat."
        ]
      },
      {
        "heading": "2. Struktur sesi yang kami rekomendasikan",
        "paragraphs": [
          "Untuk retreat 2 hari 1 malam, alur berikut biasanya bekerja dengan baik. Silakan sesuaikan dengan tujuan tim Anda:"
        ],
        "numbered": [
          "Pembuka — CEO atau pimpinan menyampaikan konteks: kenapa kita di sini dan keputusan apa yang harus pulang bersama kita.",
          "Cermin — paparan tema dari jawaban pra-retreat. Tidak ada presentasi panjang, cukup tema dan kutipan anonim.",
          "Sesi kerja per tema — kelompok kecil membahas satu tema, lalu mempresentasikan rekomendasi singkat ke forum.",
          "Aktivitas di luar ruangan — memberi jeda dari meja rapat dan membuka percakapan informal yang sering lebih jujur.",
          "Malam reflektif — obrolan santai di api unggun atau makan malam tanpa agenda formal.",
          "Sesi keputusan — forum memilih dan mengunci keputusan dari rekomendasi kemarin.",
          "Penutup — setiap peserta menyebutkan satu komitmen pribadi di depan forum."
        ]
      },
      {
        "heading": "3. Format sesi yang hasilnya 'terbawa pulang'",
        "paragraphs": [
          "Beberapa format diskusi lebih mudah diterjemahkan jadi tindakan dibanding yang lain:"
        ],
        "bullets": [
          "Start–Stop–Continue: setiap tim menyebutkan apa yang mulai dilakukan, dihentikan, dan dilanjutkan. Sederhana, konkret, dan mudah dicek bulan depan.",
          "Pre-mortem: bayangkan target tahun depan gagal, lalu daftar penyebabnya. Lebih aman secara psikologis dibanding menunjuk masalah yang sedang terjadi.",
          "Satu halaman per prioritas: setiap prioritas ditulis di satu halaman — tujuan, ukuran keberhasilan, pemilik, risiko. Kalau tidak muat satu halaman, belum cukup jelas.",
          "Silent brainstorming: peserta menulis ide di kertas dulu sebelum diskusi, supaya suara paling keras tidak otomatis menang."
        ]
      },
      {
        "heading": "4. Decision log: kebiasaan kecil yang paling berdampak",
        "paragraphs": [
          "Tunjuk satu orang sebagai pencatat keputusan — idealnya bukan peserta inti, misalnya chief of staff atau fasilitator. Di akhir setiap sesi kerja, pencatat membacakan ulang tiga hal: apa yang diputuskan, siapa pemiliknya, dan kapan dicek lagi.",
          "Butuh dua menit per sesi, tapi efeknya besar: semua orang mendengar versi yang sama, dan tidak ada ruang untuk 'oh, saya kira maksudnya bukan begitu' minggu depannya."
        ],
        "callout": { "label": "Aturan praktis", "text": "Tidak ada keputusan tanpa nama pemilik dan tanggal. Kalau belum bisa diputuskan, catat sebagai 'pertanyaan terbuka' lengkap dengan siapa yang harus membawa jawabannya." }
      },
      {
        "heading": "5. Peran fasilitator",
        "paragraphs": [
          "Saat CEO sekaligus memimpin diskusi, peserta cenderung menunggu arah dari atas. Fasilitator — internal yang netral atau eksternal — membebaskan pimpinan untuk ikut berpikir, bukan sekadar mengatur jalannya rapat.",
          "Fasilitator yang baik menjaga waktu, memastikan semua suara masuk, dan berani menghentikan diskusi yang berputar-putar untuk memaksa keputusan."
        ]
      },
      {
        "heading": "6. Follow-up 30 hari setelah retreat",
        "paragraphs": [
          "Bagian ini yang paling sering dilewatkan, padahal paling menentukan:"
        ],
        "numbered": [
          "H+1 sampai H+3 — decision log dirapikan dan dikirim ke semua peserta.",
          "Minggu pertama — setiap pemilik keputusan menyampaikan hasil retreat ke timnya masing-masing.",
          "H+30 — check-in 60–90 menit: progres tiap keputusan, hambatan, dan apa yang perlu diubah.",
          "Kuartal berikutnya — tinjau ulang apakah prioritas retreat masih relevan."
        ]
      },
      {
        "paragraphs": [
          "Kuncinya: undangan check-in H+30 dikirim sebelum retreat berakhir. Saat semua orang masih di ruangan yang sama, menyepakati tanggal jauh lebih mudah."
        ]
      },
      {
        "heading": "Checklist singkat sebelum berangkat",
        "paragraphs": [],
        "bullets": [
          "Tujuan retreat ditulis dalam satu kalimat dan disepakati pimpinan.",
          "Pertanyaan pra-retreat sudah dikirim dan jawabannya dirangkum.",
          "Ada fasilitator dan pencatat keputusan yang jelas.",
          "Agenda menyisakan waktu kosong — jangan diisi penuh dari pagi sampai malam.",
          "Venue punya ruang breakout yang tenang, bukan hanya satu ballroom.",
          "Tanggal check-in H+30 sudah disiapkan."
        ]
      },
      {
        "heading": "Kesimpulan",
        "paragraphs": [
          "Leadership retreat yang berhasil diukur dari apa yang berubah sebulan setelahnya, bukan dari seberapa seru hari H-nya. Siapkan pra-retreat, tutup setiap sesi dengan keputusan, dan kunci follow-up sebelum pulang.",
          "Sedang menyiapkan leadership retreat di Bandung atau Jawa Barat? Tim kami bisa menyusun format sesi, venue yang tenang, dan aktivitas pendukungnya — proposal lengkap kami kirim dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/leadership-retreat-jawa-barat",
        "label": "Leadership Retreat Jawa Barat",
        "description": "Retreat untuk tim pimpinan — venue tenang, fasilitasi, dan follow-up."
      },
      {
        "href": "/executive-offsite-bandung",
        "label": "Executive Offsite Bandung",
        "description": "Offsite strategis untuk direksi dan manajemen senior."
      },
      {
        "href": "/company-retreat-bandung",
        "label": "Company Retreat Bandung",
        "description": "Retreat perusahaan dengan kombinasi sesi kerja dan aktivitas tim."
      }
    ],
    relatedSlugs: ["executive-offsite-perusahaan-panduan", "annual-kick-off-meeting-januari", "checklist-villa-gathering-kantor"],
  },

  "outing-kantor-dibagi-beberapa-batch": {
    slug: "outing-kantor-dibagi-beberapa-batch",
    title: "Outing Kantor Dibagi Beberapa Batch, Perlu Nggak?",
    excerpt: "Operasional tidak bisa berhenti sehari penuh? Outing kantor bisa dibagi beberapa batch. Ini kapan batch masuk akal, kapan sebaiknya dihindari, dan cara menjaga semua batch tetap adil.",
    metaDescription: "Outing kantor dibagi beberapa batch: kapan perlu, kelebihan dan risikonya, plus tips supaya setiap batch dapat pengalaman yang sama.",
    category: "Tanya Jawab",
    tldr: [
      "Batch masuk akal kalau operasional tidak boleh berhenti: toko, pabrik, layanan pelanggan, atau tim shift.",
      "Kelebihannya: bisnis tetap jalan dan venue tidak perlu sebesar untuk seluruh karyawan sekaligus.",
      "Risikonya: pengalaman antar-batch berbeda dan rasa 'satu perusahaan' berkurang kalau batch dibagi per divisi.",
      "Kunci desain yang sama untuk semua batch, campur divisi di tiap batch, dan sediakan satu momen bersama."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2026-12-08",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Perlu, kalau operasional Anda memang tidak bisa berhenti. Outing kantor dibagi beberapa batch adalah solusi umum untuk perusahaan dengan layanan yang harus tetap buka — retail, manufaktur, rumah sakit, call center, atau tim yang bekerja dengan sistem shift. Tapi batch punya konsekuensi yang perlu dirancang sejak awal."
        ]
      },
      {
        "heading": "Kapan batch masuk akal",
        "paragraphs": [],
        "bullets": [
          "Ada layanan yang tidak boleh tutup, bahkan satu hari.",
          "Jumlah karyawan terlalu besar untuk venue yang Anda incar.",
          "Karyawan tersebar di beberapa kota atau cabang dengan jadwal berbeda.",
          "Anda ingin kelompok yang lebih kecil supaya aktivitas tim lebih intens."
        ]
      },
      {
        "heading": "Risiko yang sering tidak disadari",
        "paragraphs": [
          "Batch kedua sering mendapat cerita dari batch pertama — termasuk soal games-nya — sehingga kejutan berkurang. Cuaca dan kondisi venue bisa berbeda antar-tanggal. Dan kalau batch dibagi per divisi, outing justru memperkuat sekat antartim, padahal tujuannya sering kebalikannya."
        ]
      },
      {
        "heading": "Tips supaya semua batch adil",
        "paragraphs": [],
        "numbered": [
          "Kunci rundown, menu, dan aktivitas yang sama untuk semua batch — tuliskan di kontrak dengan vendor.",
          "Campur divisi di setiap batch, bukan satu batch satu divisi.",
          "Usahakan jarak antar-batch berdekatan supaya kondisi venue dan musim tidak jauh berbeda.",
          "Minta tim vendor yang sama (MC, fasilitator) memegang semua batch.",
          "Siapkan satu momen bersama — misalnya pesan video pimpinan yang sama di setiap batch, atau foto gabungan di akhir.",
          "Minta peserta batch awal tidak membocorkan detail games; sedikit misteri membuat batch berikutnya tetap seru."
        ]
      },
      {
        "heading": "Soal biaya",
        "paragraphs": [
          "Beberapa komponen biasanya dihitung per batch — misalnya transport, MC, dan setup venue — sehingga total biaya bisa berbeda dibanding satu acara besar. Minta vendor merinci mana biaya per peserta dan mana biaya per batch, supaya perbandingannya jelas.",
          "Kami bisa merancang outing beberapa batch dengan desain yang sama. Ceritakan jumlah karyawan dan pola shift tim Anda — kami kirim usulan pembagian batch beserta proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing kantor 1 hari atau menginap, termasuk format beberapa batch."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Aktivitas tim yang bisa diulang konsisten di setiap batch."
      }
    ],
    relatedSlugs: ["minimal-peserta-outing-kantor", "outing-kantor-hari-kerja-atau-akhir-pekan", "jumlah-peserta-outing-berubah-setelah-dp"],
  },

  "raker-dan-outing-kantor-digabung": {
    slug: "raker-dan-outing-kantor-digabung",
    title: "Raker dan Outing Kantor Digabung, Bisa Efektif?",
    excerpt: "Banyak perusahaan menggabungkan rapat kerja (raker) dengan outing supaya hemat waktu dan biaya. Bisa efektif — asal urutannya benar dan kedua bagian tidak saling makan waktu.",
    metaDescription: "Raker dan outing kantor digabung dalam satu acara? Bisa, asal urutan sesi tepat. Ini format yang kami sarankan dan kesalahan yang perlu dihindari.",
    category: "Tanya Jawab",
    tldr: [
      "Raker dan outing kantor bisa digabung, dan sering lebih efisien karena peserta, venue, dan transport sudah satu paket.",
      "Taruh sesi raker di pagi hari saat energi masih penuh; aktivitas outing setelahnya.",
      "Format paling nyaman: 2 hari 1 malam — hari pertama raker plus aktivitas ringan, hari kedua outing penuh.",
      "Jangan biarkan raker molor dan memotong jatah outing; peserta akan pulang merasa 'dikerjai'."
    ],
    heroImage: IMAGES.caseStudyTeamBuilding,
    publishDate: "2026-12-09",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Bisa, dan cukup sering dilakukan. Menggabungkan raker dan outing kantor dalam satu acara menghemat waktu perjalanan, biaya venue, dan energi panitia. Syaratnya, kedua bagian punya porsi yang jelas dan dijaga ketat — raker tetap fokus, outing tetap terasa sebagai apresiasi."
        ]
      },
      {
        "heading": "Pilihan format",
        "paragraphs": [],
        "bullets": [
          "1 hari: raker pagi sampai makan siang, lalu aktivitas tim di sore hari. Cocok untuk raker dengan agenda ringkas.",
          "2 hari 1 malam: hari pertama raker plus aktivitas ringan sore, malam keakraban, hari kedua outing penuh. Pilihan paling seimbang.",
          "Raker khusus manajemen + outing seluruh karyawan: manajemen datang sehari lebih awal untuk raker, karyawan lain menyusul untuk outing."
        ]
      },
      {
        "heading": "Kenapa raker sebaiknya duluan",
        "paragraphs": [
          "Setelah outbound atau games fisik, peserta lelah dan sulit fokus. Kalau raker ditaruh setelah aktivitas, diskusi cenderung pendek dan dangkal. Sebaliknya, outing setelah raker berfungsi sebagai 'hadiah' dan ruang untuk mencairkan suasana setelah diskusi yang mungkin alot."
        ]
      },
      {
        "heading": "Kesalahan yang sering terjadi",
        "paragraphs": [],
        "numbered": [
          "Agenda raker terlalu banyak presentasi sehingga molor dan memotong waktu outing.",
          "Venue punya ruang meeting bagus tapi area outdoor-nya sempit — atau sebaliknya.",
          "Tidak ada jeda untuk ganti baju antara sesi formal dan aktivitas lapangan.",
          "Seluruh karyawan diwajibkan ikut raker padahal materinya hanya relevan untuk manajemen."
        ]
      },
      {
        "heading": "Tips praktis",
        "paragraphs": [
          "Tetapkan batas waktu tiap presenter dan tunjuk satu orang sebagai penjaga waktu. Pilih venue yang punya ruang meeting dan area aktivitas berdekatan supaya transisi cepat. Kalau memungkinkan, hubungkan tema outing dengan hasil raker — misalnya games yang memakai istilah target tahun depan.",
          "Ingin menggabungkan raker dan outing di Bandung? Kirim agenda raker Anda, kami susun rundown gabungan dan rekomendasi venue dalam proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/annual-meeting-organizer",
        "label": "Annual Meeting Organizer",
        "description": "Raker dan annual meeting di Bandung — dari ruang meeting sampai produksi."
      },
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Aktivitas outing setelah sesi kerja."
      },
      {
        "href": "/venue-gathering-bandung",
        "label": "Venue Gathering Bandung",
        "description": "Venue dengan ruang meeting dan area aktivitas dalam satu lokasi."
      }
    ],
    relatedSlugs: ["annual-kick-off-meeting-januari", "contoh-rundown-outing-kantor-1-hari", "games-team-building-indoor"],
  },

  "outing-kantor-ramah-muslim": {
    slug: "outing-kantor-ramah-muslim",
    title: "Outing Kantor Ramah Muslim: Ibadah, Halal, Ruang Sholat",
    excerpt: "Outing kantor ramah Muslim bukan cuma soal makanan halal. Ini panduan menyusun rundown yang memberi ruang ibadah, memilih venue dan katering, sampai merancang aktivitas yang nyaman untuk semua peserta.",
    metaDescription: "Panduan outing kantor ramah Muslim: rundown yang memberi waktu sholat, cek makanan halal, mushola di venue, dan aktivitas yang nyaman untuk semua.",
    category: "Planning Guide",
    tldr: [
      "Masukkan waktu sholat ke rundown sejak awal, jangan berharap peserta 'menyelip' sendiri di sela games.",
      "Hari Jumat butuh blok khusus di tengah hari untuk sholat Jumat — atau pilih hari lain.",
      "Untuk makanan, tanyakan status halal katering dan restoran secara spesifik, termasuk untuk acara malam dan BBQ.",
      "Cek mushola, tempat wudhu, dan arah kiblat di setiap lokasi — venue utama dan lokasi aktivitas.",
      "Rancang aktivitas dan dresscode yang nyaman untuk peserta berhijab, dan sediakan alternatif untuk games dengan kontak fisik."
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-12-10",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Sebagian besar peserta outing kantor di Indonesia adalah Muslim, tapi rundown outing sering disusun seolah ibadah urusan masing-masing. Hasilnya: peserta buru-buru sholat di sela games, ada yang melewatkan waktu sholat, atau makan malam di restoran yang membuat sebagian orang ragu.",
          "Outing kantor ramah Muslim artinya merancang acara yang memberi ruang ibadah dan kepastian halal sejak awal — tanpa membuat acara terasa kaku, dan tetap nyaman untuk rekan yang beragama lain."
        ]
      },
      {
        "heading": "1. Waktu sholat masuk rundown, bukan disisipkan",
        "paragraphs": [
          "Untuk outing 1 hari, minimal ada dua waktu sholat di tengah acara: Zuhur dan Ashar. Untuk acara menginap, tambahkan Maghrib, Isya, dan Subuh."
        ],
        "bullets": [
          "Sediakan blok 20–30 menit untuk setiap waktu sholat, bukan 10 menit yang pasti molor.",
          "Gabungkan Zuhur dengan makan siang supaya alurnya natural: sholat dulu, lalu makan, atau sebaliknya.",
          "Hindari menaruh aktivitas puncak tepat di waktu Maghrib — misalnya games penutup yang mepet senja.",
          "Cek jadwal sholat harian untuk Bandung di tanggal acara dan sesuaikan rundown."
        ]
      },
      {
        "heading": "2. Hari Jumat butuh perhatian khusus",
        "paragraphs": [
          "Kalau outing jatuh di hari Jumat, peserta laki-laki Muslim perlu waktu untuk sholat Jumat di tengah hari. Pastikan ada masjid yang terjangkau dari venue atau lokasi aktivitas, sediakan transport kalau jaraknya jauh, dan siapkan aktivitas ringan untuk peserta lain selama blok tersebut.",
          "Kalau rundown Anda padat dengan aktivitas di lokasi terpencil, pertimbangkan memilih hari lain. Pertimbangan hari kerja atau akhir pekan sudah kami bahas di artikel tanya jawab terpisah."
        ]
      },
      {
        "heading": "3. Makanan halal: tanyakan spesifik",
        "paragraphs": [
          "Jangan berhenti di pertanyaan 'halal kan, ya?'. Beberapa hal yang perlu dicek:"
        ],
        "bullets": [
          "Apakah katering atau restoran punya sertifikat halal, atau setidaknya tidak menyajikan babi dan minuman beralkohol.",
          "Menu BBQ dan acara malam — bumbu, saus, dan daging yang dipakai sering luput dari pengecekan.",
          "Snack dan coffee break dari pihak ketiga, bukan hanya makan utama.",
          "Kalau makan malam di restoran umum, pilih tempat yang aman untuk seluruh rombongan, bukan hanya sebagian."
        ]
      },
      {
        "paragraphs": [
          "Masukkan kebutuhan makanan khusus — halal, vegetarian, alergi — di form pendaftaran peserta, lalu teruskan ke vendor. Lebih mudah diatur di awal dibanding mencari pengganti di hari H."
        ]
      },
      {
        "heading": "4. Mushola, wudhu, dan arah kiblat di setiap lokasi",
        "paragraphs": [
          "Venue utama biasanya punya mushola. Yang sering terlupa adalah lokasi aktivitas: area outbound, kebun teh, atau lokasi offroad yang jauh dari bangunan."
        ],
        "numbered": [
          "Saat survei lokasi, catat letak mushola dan tempat wudhu di setiap titik acara.",
          "Kalau mushola kecil, tanyakan apakah ada ruang lain yang bisa dipakai untuk sholat berjamaah.",
          "Siapkan beberapa sajadah dan mukena cadangan — tidak semua peserta membawa sendiri.",
          "Tandai arah kiblat di kamar atau ruang yang dipakai sholat, terutama di villa.",
          "Untuk lokasi aktivitas tanpa mushola, tentukan titik terdekat dan alokasikan waktu perjalanannya."
        ]
      },
      {
        "heading": "5. Aktivitas dan dresscode yang nyaman",
        "paragraphs": [
          "Aktivitas outing yang baik bisa diikuti semua orang tanpa ada yang merasa canggung."
        ],
        "bullets": [
          "Dresscode: sarankan pakaian yang longgar dan sopan untuk aktivitas lapangan, supaya peserta berhijab tetap leluasa bergerak.",
          "Kaos acara: sediakan pilihan lengan panjang kalau Anda membuat kaos seragam.",
          "Games dengan kontak fisik — misalnya menggendong atau berpegangan erat — sebaiknya punya versi alternatif, atau kelompok dibagi dengan mempertimbangkan kenyamanan peserta.",
          "Aktivitas air: sediakan opsi bagi peserta yang memilih tidak basah-basahan.",
          "Hiburan malam: pastikan konsepnya cocok untuk seluruh peserta."
        ]
      },
      {
        "heading": "6. Kalau outing jatuh di bulan Ramadan",
        "paragraphs": [
          "Sebagian perusahaan tetap mengadakan acara tim saat Ramadan, biasanya dalam format yang lebih ringan. Kalau ini rencana Anda, ubah logikanya: aktivitas fisik berat dipindah atau diganti, acara utama digeser ke sore menjelang berbuka, dan buka bersama menjadi momen puncaknya.",
          "Pastikan takjil dan makanan berbuka siap tepat waktu, ada jeda untuk sholat Maghrib sebelum makan besar, dan rundown tidak berlanjut terlalu malam supaya peserta masih bisa tarawih dan sahur dengan nyaman."
        ]
      },
      {
        "heading": "7. Inklusif untuk semua",
        "paragraphs": [
          "Ramah Muslim tidak berarti mengabaikan peserta lain. Selama blok sholat, sediakan kopi, ngobrol santai, atau aktivitas ringan untuk peserta non-Muslim, supaya tidak ada yang menunggu tanpa kegiatan. Hal yang sama berlaku sebaliknya: tanyakan juga kebutuhan ibadah atau makanan peserta dari agama lain."
        ],
        "callout": { "label": "Prinsip sederhana", "text": "Ibadah dan makanan bukan 'urusan pribadi peserta' saat acara dirancang perusahaan. Kalau perusahaan yang menyusun jadwal, perusahaan juga yang memberi ruangnya." }
      },
      {
        "heading": "Checklist outing kantor ramah Muslim",
        "paragraphs": [],
        "bullets": [
          "Waktu sholat ada di rundown dengan durasi yang realistis.",
          "Rencana khusus kalau acara jatuh di hari Jumat.",
          "Status halal katering, restoran, dan snack sudah dikonfirmasi.",
          "Mushola dan tempat wudhu tercatat di setiap lokasi.",
          "Sajadah dan mukena cadangan tersedia.",
          "Alternatif untuk aktivitas dengan kontak fisik dan aktivitas air.",
          "Form pendaftaran menanyakan kebutuhan makanan dan ibadah."
        ]
      },
      {
        "heading": "Kesimpulan",
        "paragraphs": [
          "Outing kantor yang ramah Muslim terasa lebih tenang untuk semua orang: tidak ada yang terburu-buru, tidak ada yang ragu dengan makanannya, dan acara tetap berjalan sesuai jadwal. Kuncinya ada di perencanaan, bukan di hari H.",
          "Tim kami menyusun rundown dengan waktu ibadah, mengecek venue dan katering, dan merancang aktivitas yang nyaman untuk semua peserta. Ceritakan rencana outing Anda — proposal lengkap kami kirim dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing kantor dengan rundown yang memberi ruang ibadah."
      },
      {
        "href": "/outbound-perusahaan-bandung",
        "label": "Outbound Perusahaan Bandung",
        "description": "Aktivitas outbound dengan opsi yang nyaman untuk semua peserta."
      },
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering menginap dengan katering dan venue yang sudah dicek."
      }
    ],
    relatedSlugs: ["contoh-rundown-outing-kantor-1-hari", "peserta-outing-tidak-kuat-aktivitas-fisik", "family-day-perusahaan"],
  },

  "kaos-seragam-outing-kantor": {
    slug: "kaos-seragam-outing-kantor",
    title: "Perlu Bikin Kaos Seragam untuk Outing Kantor?",
    excerpt: "Kaos seragam outing kantor bisa bikin foto lebih kompak dan rombongan gampang dikenali — tapi tidak selalu wajib. Ini kapan perlu, kapan bisa dilewati, dan tips supaya kaosnya dipakai lagi setelah acara.",
    metaDescription: "Kaos seragam outing kantor: kapan perlu, kapan tidak, dan tips memilih bahan, ukuran, serta desain supaya kaosnya tetap dipakai setelah acara.",
    category: "Tanya Jawab",
    tldr: [
      "Kaos seragam outing kantor tidak wajib, tapi berguna untuk rombongan besar, lokasi ramai, dan foto bersama.",
      "Bisa dilewati kalau pesertanya sedikit, budget terbatas, atau acaranya lebih formal.",
      "Kumpulkan ukuran lewat form pendaftaran dan kunci datanya jauh sebelum tenggat produksi vendor kaos.",
      "Desain yang tidak terlalu 'kantor' lebih mungkin dipakai lagi setelah acara."
    ],
    heroImage: IMAGES.offroad1,
    publishDate: "2026-12-11",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Tidak wajib, tapi sering berguna. Kaos seragam outing kantor membantu panitia mengenali rombongan di lokasi ramai, membuat foto bersama terlihat kompak, dan memberi kesan acara yang disiapkan serius. Untuk outing kecil atau acara semi-formal, anggaran kaos bisa dialihkan ke hal lain."
        ]
      },
      {
        "heading": "Kapan kaos seragam layak dibuat",
        "paragraphs": [],
        "bullets": [
          "Rombongan besar yang bergerak di tempat umum — tempat wisata, kebun teh, area outbound.",
          "Ada games antartim: kaos beda warna per tim memudahkan fasilitator dan peserta.",
          "Acara punya tema atau momen penting, misalnya ulang tahun perusahaan.",
          "Dokumentasi akan dipakai untuk konten media sosial atau employer branding."
        ]
      },
      {
        "heading": "Kapan bisa dilewati",
        "paragraphs": [],
        "bullets": [
          "Peserta sedikit dan aktivitasnya di satu venue tertutup.",
          "Budget terbatas — lebih baik dialihkan ke makanan atau aktivitas.",
          "Acara formal seperti gala dinner atau rapat kerja di hotel."
        ]
      },
      {
        "heading": "Tips supaya kaosnya tidak berakhir di lemari",
        "paragraphs": [],
        "numbered": [
          "Kumpulkan ukuran lewat form pendaftaran, sertakan tabel ukuran dari vendor kaos supaya peserta tidak menebak.",
          "Kunci data ukuran sebelum tenggat produksi yang diminta vendor kaos — perubahan mendadak paling sering bikin kaos telat.",
          "Pilih bahan sesuai aktivitas: yang nyaman dan cepat kering untuk outbound, katun yang adem untuk acara santai.",
          "Sediakan opsi lengan panjang untuk peserta yang membutuhkannya.",
          "Buat desain yang enak dipakai sehari-hari: logo kecil, warna netral, kalimat yang relate dengan tim — bukan logo besar di dada.",
          "Siapkan beberapa kaos cadangan berbagai ukuran untuk peserta yang salah ukuran atau mendaftar belakangan."
        ]
      },
      {
        "heading": "Sudah termasuk paket atau belum?",
        "paragraphs": [
          "Tergantung paketnya. Di struktur harga kami, kaos dan merchandise tidak termasuk di tier Foundation dan Elevated, sedangkan tier Signature sudah mencakup kaos premium dan tas. Rinciannya bisa dilihat di halaman Transparansi Harga. Kalau perusahaan sudah punya vendor kaos sendiri, kami tinggal menyesuaikan warna tim dengan konsep games.",
          "Ingin outing kantor yang kompak dari kaos sampai rundown? Kirim rencana Anda, kami siapkan proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/pricing",
        "label": "Transparansi Harga",
        "description": "Lihat tier mana yang sudah termasuk kaos dan merchandise."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Games antartim dengan pembagian warna tim."
      },
      {
        "href": "/outbound-perusahaan-bandung",
        "label": "Outbound Perusahaan Bandung",
        "description": "Aktivitas lapangan yang butuh pakaian nyaman."
      }
    ],
    relatedSlugs: ["yang-termasuk-paket-outing-kantor", "jumlah-peserta-outing-berubah-setelah-dp", "games-team-building-indoor"],
  },
  "yang-termasuk-paket-outing-kantor": {
    slug: "yang-termasuk-paket-outing-kantor",
    title: "Apa Saja yang Sudah Termasuk di Paket Outing Kantor?",
    excerpt: "Dua penawaran dengan harga per orang yang mirip bisa berisi hal yang sangat berbeda. Ini komponen yang biasanya ada di paket outing kantor, dan yang perlu Anda tanyakan sebelum membandingkan harga.",
    metaDescription: "Apa saja yang termasuk di paket outing kantor: venue, makan, transport, fasilitator, dokumentasi, dan biaya yang sering muncul di luar paket.",
    category: "Tanya Jawab",
    tldr: [
      "Paket outing kantor umumnya mencakup venue, makan, program atau fasilitator, dan tim pelaksana — tapi detailnya beda di setiap vendor.",
      "Transportasi, penginapan, dokumentasi, dan merchandise sering jadi pembeda harga antar-penawaran.",
      "Tanyakan biaya yang sering ada di luar paket: tiket masuk tambahan, overtime, tips kru, dan pengeluaran pribadi.",
      "Bandingkan penawaran per komponen, bukan hanya harga per orang."
    ],
    heroImage: IMAGES.caseStudyLarge,
    publishDate: "2026-11-27",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Isi paket outing kantor berbeda-beda di setiap vendor, dan di situlah jebakannya. Penawaran A dan B bisa sama-sama tertulis 'per orang', tapi yang satu sudah termasuk bus dan dokumentasi, yang lain belum. Karena itu, sebelum membandingkan harga, samakan dulu isi paketnya."
        ]
      },
      {
        "heading": "Komponen yang biasanya ada di paket",
        "paragraphs": [],
        "bullets": [
          "Venue atau lokasi aktivitas, termasuk tiket masuk area utama.",
          "Makan dan snack sesuai jumlah sesi (misalnya makan siang plus dua kali coffee break).",
          "Program: fasilitator, peralatan games atau outbound, dan sound system dasar.",
          "Tim pelaksana: project manager dan koordinator lapangan.",
          "Untuk acara menginap: kamar sesuai pembagian yang disepakati."
        ]
      },
      {
        "heading": "Komponen yang sering jadi pembeda harga",
        "paragraphs": [
          "Bagian ini yang perlu Anda cek satu per satu di setiap penawaran:"
        ],
        "bullets": [
          "Transportasi pulang-pergi — bus, elf, atau peserta datang sendiri?",
          "Dokumentasi — foto saja, atau juga video recap dan drone?",
          "Merchandise dan atribut — kaos, ID card, banner.",
          "Asuransi perjalanan atau kegiatan.",
          "MC, hiburan, atau pertunjukan malam.",
          "Laporan pasca-acara."
        ]
      },
      {
        "heading": "Biaya yang sering muncul di luar paket",
        "paragraphs": [],
        "numbered": [
          "Tiket wahana atau atraksi tambahan di luar program utama.",
          "Overtime kalau acara molor dari jadwal yang disepakati.",
          "Tol, parkir, dan makan sopir — pastikan sudah termasuk atau belum.",
          "Tips untuk kru atau guide, kalau budaya kantor Anda biasa memberi.",
          "Pengeluaran pribadi peserta: minibar, laundry, belanja oleh-oleh."
        ]
      },
      {
        "heading": "Cara membandingkan penawaran",
        "paragraphs": [
          "Minta setiap vendor mengirim rincian per komponen, lalu taruh berdampingan dalam satu tabel. Penawaran termurah belum tentu paling hemat kalau banyak komponen penting yang belum masuk.",
          "Di proposal kami, setiap komponen ditulis terpisah — mana yang termasuk, mana yang opsional. Lihat contoh paketnya di halaman packages, atau minta proposal lengkap dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/packages",
        "label": "Paket Corporate Outing",
        "description": "Contoh paket lengkap dengan daftar inklusi per format."
      },
      {
        "href": "/pricing",
        "label": "Transparansi Harga",
        "description": "Rincian 4 tier harga dan apa yang membedakannya."
      },
      {
        "href": "/proposal/sample",
        "label": "Contoh Proposal",
        "description": "Lihat format proposal dengan rincian per komponen."
      }
    ],
    relatedSlugs: ["biaya-team-building-bandung", "berapa-dp-outing-kantor", "jumlah-peserta-outing-berubah-setelah-dp"],
  },

  "outbound-perusahaan-checklist-keamanan": {
    slug: "outbound-perusahaan-checklist-keamanan",
    title: "Outbound Perusahaan: Checklist Keamanan & Asuransi",
    excerpt: "Outbound perusahaan seharusnya bikin tim deg-degan karena tantangannya, bukan karena alatnya meragukan. Ini checklist keamanan dan asuransi yang perlu HR cek sebelum tanda tangan kontrak.",
    metaDescription: "Checklist keamanan outbound perusahaan: instruktur, alat, briefing, tim medis, asuransi peserta, dan pertanyaan yang wajib diajukan HR ke vendor.",
    category: "Planning Guide",
    tldr: [
      "Keamanan outbound perusahaan ditentukan sebelum hari H: instruktur, kondisi alat, data kesehatan peserta, dan asuransi.",
      "Minta vendor menunjukkan bukti, bukan janji — sertifikat instruktur, catatan inspeksi alat, dan polis asuransi.",
      "Asuransi personal accident harus atas nama peserta yang benar-benar ikut, dengan aktivitas outbound tidak masuk pengecualian.",
      "Sepakati aturan stop: kapan aktivitas dihentikan karena cuaca, kondisi peserta, atau alat yang tidak layak."
    ],
    heroImage: IMAGES.offroad1,
    publishDate: "2026-11-30",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Outbound perusahaan itu paling seru kalau peserta merasa tertantang tapi tetap aman. Flying fox, rafting, atau high rope memang bikin adrenalin naik — dan justru di situ momen tim saling menyemangati muncul. Masalahnya, dari sisi HR, satu insiden kecil saja bisa menghapus semua cerita seru itu.",
          "Kabar baiknya, sebagian besar risiko outbound bisa dikendalikan jauh sebelum hari H. Artikel ini merangkum checklist keamanan dan asuransi yang kami sarankan untuk dicek panitia sebelum memilih vendor dan menandatangani kontrak."
        ]
      },
      {
        "heading": "1. Instruktur: siapa yang benar-benar memegang tali",
        "paragraphs": [
          "Fasilitator games dan instruktur aktivitas berisiko itu dua peran berbeda. Fasilitator memandu permainan dan debrief, sedangkan instruktur bertanggung jawab atas teknis keselamatan: memasang harness, mengecek simpul, dan memutuskan kapan peserta boleh mulai."
        ],
        "bullets": [
          "Tanyakan sertifikasi instruktur untuk tiap aktivitas (misalnya ketinggian, arus air, atau pertolongan pertama), lalu minta salinannya.",
          "Tanyakan rasio instruktur per peserta di setiap pos aktivitas, bukan hanya jumlah kru secara total.",
          "Pastikan ada satu orang yang ditunjuk sebagai safety officer di lokasi, terpisah dari MC atau fasilitator.",
          "Instruktur sebaiknya orang yang memang rutin bertugas di lokasi itu, sehingga paham medan dan kondisi alatnya."
        ]
      },
      {
        "heading": "2. Alat dan lokasi: minta bukti, bukan janji",
        "paragraphs": [
          "Helm, harness, carabiner, tali, pelampung — semua punya umur pakai. Vendor yang serius biasanya punya catatan inspeksi alat dan tidak keberatan menunjukkannya."
        ],
        "numbered": [
          "Minta catatan inspeksi alat terakhir dan tanyakan seberapa sering alat diperiksa.",
          "Pastikan ukuran helm, harness, dan pelampung tersedia untuk semua postur peserta.",
          "Cek apakah lokasi punya jalur evakuasi yang bisa dilalui kendaraan.",
          "Tanyakan rumah sakit atau klinik terdekat dari lokasi dan berapa lama perjalanannya.",
          "Untuk aktivitas air, tanyakan bagaimana kondisi arus dipantau di hari H."
        ]
      },
      {
        "heading": "3. Data kesehatan peserta",
        "paragraphs": [
          "Instruktur hanya bisa menjaga peserta kalau tahu kondisinya. Tambahkan pertanyaan kesehatan di formulir pendaftaran — riwayat jantung, asma, cedera, kehamilan, alergi, dan obat rutin — lalu bagikan secara tertutup hanya ke tim medis dan instruktur.",
          "Dari data itu, vendor bisa menyiapkan pilihan tingkat aktivitas. Peserta yang tidak ikut aktivitas berat tetap bisa mengambil peran lain, jadi tidak ada yang merasa ditinggal."
        ]
      },
      {
        "heading": "4. Tim medis dan briefing keselamatan",
        "paragraphs": [],
        "bullets": [
          "Petugas medis standby di lokasi selama aktivitas berlangsung, lengkap dengan kotak P3K yang memadai.",
          "Kendaraan yang siap dipakai untuk evakuasi kalau dibutuhkan.",
          "Briefing keselamatan sebelum setiap aktivitas: cara memakai alat, aba-aba, dan apa yang dilakukan kalau peserta panik.",
          "Larangan ikut aktivitas berisiko setelah minum alkohol atau kalau kurang tidur — sampaikan sejak malam sebelumnya."
        ]
      },
      {
        "heading": "5. Asuransi peserta: yang perlu dibaca di polis",
        "paragraphs": [
          "Banyak penawaran menulis 'termasuk asuransi', tapi detailnya jarang ditanyakan. Padahal di situlah bedanya. Ini yang sebaiknya Anda cek:"
        ],
        "numbered": [
          "Jenis asuransinya: umumnya personal accident yang menanggung kecelakaan selama kegiatan.",
          "Siapa tertanggungnya. Asuransi biasanya didaftarkan per nama, jadi vendor butuh data peserta final sebelum acara. Peserta pengganti yang mendadak ikut perlu didaftarkan juga.",
          "Periode perlindungan: hanya saat aktivitas, atau termasuk perjalanan berangkat dan pulang?",
          "Pengecualian. Beberapa polis mengecualikan aktivitas tertentu. Pastikan aktivitas di rundown Anda tidak termasuk di dalamnya.",
          "Prosedur klaim: siapa yang mengurus, dokumen apa yang perlu disiapkan, dan siapa yang menalangi biaya awal di rumah sakit."
        ],
        "callout": {
          "label": "Tips",
          "text": "Minta salinan polis atau sertifikat asuransi beserta daftar nama tertanggung beberapa hari sebelum acara. Kalau vendor tidak bisa menunjukkannya, anggap asuransinya belum ada."
        }
      },
      {
        "heading": "6. Aturan stop yang disepakati di awal",
        "paragraphs": [
          "Keputusan menghentikan aktivitas sebaiknya tidak diambil sambil berdebat di lapangan. Sepakati sejak awal bahwa instruktur berhak menunda atau membatalkan aktivitas kalau hujan deras, petir, arus sungai naik, atau ada peserta yang kondisinya tidak memungkinkan — dan bahwa plan B sudah disiapkan, bukan dikarang di tempat.",
          "Di Bandung, musim hujan membuat aturan ini makin penting untuk acara outdoor. Pastikan rundown punya alternatif aktivitas di area tertutup."
        ]
      },
      {
        "heading": "7. Peran panitia internal di hari H",
        "paragraphs": [
          "Vendor memegang teknis keselamatan, tapi panitia internal tetap punya peran penting. Tunjuk satu orang yang memegang daftar peserta lengkap dengan kontak darurat dan catatan kesehatan, dan pastikan dia selalu bisa dihubungi tim medis.",
          "Panitia juga perlu memastikan peserta datang dengan persiapan yang benar: sepatu yang layak, pakaian ganti, obat pribadi, dan cukup tidur. Kirim pengingat ini sehari sebelum berangkat, jangan hanya di awal pendaftaran."
        ],
        "bullets": [
          "Pegang daftar peserta, kontak darurat keluarga, dan catatan kesehatan dalam satu dokumen.",
          "Cek kehadiran setiap selesai pindah pos atau pindah lokasi.",
          "Jangan menekan peserta yang ragu untuk tetap ikut aktivitas berisiko demi 'kekompakan'.",
          "Catat kejadian kecil sekalipun, supaya bisa dilaporkan ke vendor dan asuransi kalau dibutuhkan."
        ]
      },
      {
        "heading": "Checklist singkat sebelum tanda tangan kontrak",
        "paragraphs": [],
        "bullets": [
          "Sertifikat instruktur per aktivitas sudah diterima",
          "Rasio instruktur per peserta di tiap pos sudah jelas",
          "Catatan inspeksi alat sudah dilihat",
          "Petugas medis, kendaraan evakuasi, dan rumah sakit terdekat sudah tercatat",
          "Formulir kesehatan peserta sudah disiapkan",
          "Polis asuransi: jenis, periode, pengecualian, dan prosedur klaim sudah dibaca",
          "Aturan stop dan plan B cuaca tertulis di rundown"
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Outbound yang aman bukan berarti outbound yang membosankan. Justru ketika peserta percaya pada instruktur dan alatnya, mereka lebih berani mencoba — dan cerita serunya jadi bahan obrolan di kantor berminggu-minggu.",
          "Sedang menyiapkan outbound perusahaan di Bandung? Ceritakan jumlah peserta dan aktivitas yang Anda incar. Tim kami susun program, detail keselamatan, dan rincian asuransinya dalam proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outbound-perusahaan-bandung",
        "label": "Outbound Perusahaan Bandung",
        "description": "Program outbound dengan standar keselamatan, instruktur, dan asuransi peserta."
      },
      {
        "href": "/team-building-bandung",
        "label": "Team Building Bandung",
        "description": "Alternatif team building dengan tingkat aktivitas yang bisa disesuaikan."
      },
      {
        "href": "/pricing",
        "label": "Transparansi Harga",
        "description": "Lihat komponen biaya per tier, termasuk asuransi."
      }
    ],
    relatedSlugs: ["peserta-outing-tidak-kuat-aktivitas-fisik", "force-majeure-contingency-corporate-outing", "cara-memilih-vendor-corporate-event-bandung"],
  },

  "karyawan-tidak-mau-ikut-outing-kantor": {
    slug: "karyawan-tidak-mau-ikut-outing-kantor",
    title: "Karyawan Tidak Mau Ikut Outing Kantor, Harus Gimana?",
    excerpt: "Undangan sudah disebar, tapi ada karyawan yang terang-terangan bilang malas ikut. Sebelum buru-buru mewajibkan, coba cari tahu dulu alasannya — sering kali jawabannya ada di desain acara.",
    metaDescription: "Karyawan tidak mau ikut outing kantor? Cari tahu alasannya, sesuaikan acaranya, dan cara mengajak tanpa memaksa supaya outing tetap seru untuk semua.",
    category: "Tanya Jawab",
    tldr: [
      "Karyawan yang enggan ikut outing kantor biasanya punya alasan konkret: urusan keluarga, takut aktivitas fisik, acara di hari libur, atau pengalaman outing sebelumnya yang membosankan.",
      "Tanyakan alasannya lewat survei singkat sebelum acara, bukan menebak-nebak.",
      "Banyak penolakan bisa diselesaikan lewat desain acara: jadwal, pilihan aktivitas, dan durasi.",
      "Mewajibkan boleh saja sesuai kebijakan perusahaan, tapi acara yang dirancang dengan baik membuat orang ingin datang, bukan merasa terpaksa."
    ],
    heroImage: IMAGES.offroad2,
    publishDate: "2026-12-01",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Jangan langsung dipaksa, jangan juga langsung dibiarkan. Karyawan yang tidak mau ikut outing kantor hampir selalu punya alasan, dan alasan itu sering bisa diatasi. Langkah pertama: cari tahu kenapa."
        ]
      },
      {
        "heading": "Alasan yang paling sering muncul",
        "paragraphs": [],
        "bullets": [
          "Acara di akhir pekan, padahal itu satu-satunya waktu bersama keluarga.",
          "Takut atau tidak nyaman dengan aktivitas fisik, ketinggian, atau air.",
          "Acara menginap, sementara ada anak kecil atau orang tua yang harus diurus.",
          "Pengalaman outing sebelumnya: games yang memalukan, sambutan panjang, atau acara malam yang terlalu larut.",
          "Merasa tidak dekat dengan rekan kerja, terutama karyawan baru atau yang biasa bekerja remote.",
          "Pekerjaan menumpuk dan khawatir tertinggal setelah pulang."
        ]
      },
      {
        "heading": "Yang bisa dilakukan panitia",
        "paragraphs": [],
        "numbered": [
          "Kirim survei singkat sebelum menentukan konsep: pilihan tanggal, preferensi aktivitas, dan kendala untuk ikut. Bisa anonim supaya jawabannya jujur.",
          "Kalau banyak yang keberatan dengan akhir pekan, pertimbangkan acara di hari kerja.",
          "Sediakan pilihan aktivitas dengan tingkat intensitas berbeda, dan sampaikan sejak awal bahwa semua orang boleh memilih peran.",
          "Bagikan gambaran rundown sebelum acara. Ketidakjelasan sering membuat orang memilih tidak ikut.",
          "Minta atasan langsung ikut mengajak timnya — ajakan personal biasanya lebih didengar daripada pengumuman di grup.",
          "Atur supaya pekerjaan mendesak ditangani sebelum acara, sehingga peserta bisa benar-benar hadir."
        ]
      },
      {
        "heading": "Perlu diwajibkan atau tidak?",
        "paragraphs": [
          "Itu keputusan kebijakan internal perusahaan, dan sebaiknya dikonsultasikan dengan HR atau pimpinan, terutama kalau acaranya di luar jam kerja. Yang kami lihat di lapangan: acara yang dirancang dengan mendengarkan peserta jarang perlu dipaksa. Orang datang karena memang ingin.",
          "Kalau tetap ada yang tidak bisa ikut karena alasan pribadi, hormati keputusannya. Satu atau dua orang absen tidak membuat acara gagal — yang membuat gagal adalah peserta yang hadir tapi merasa terpaksa."
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Sedang merancang outing kantor dan ingin semua orang antusias ikut? Ceritakan komposisi tim Anda. Kami bantu susun konsep dan rundown yang ramah untuk berbagai tipe karyawan, lengkap dalam proposal 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Outing kantor dengan pilihan aktivitas untuk berbagai tipe peserta."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Gathering karyawan yang dirancang supaya semua orang mau datang."
      }
    ],
    relatedSlugs: ["outing-kantor-hari-kerja-atau-akhir-pekan", "peserta-outing-tidak-kuat-aktivitas-fisik", "games-team-building-indoor"],
  },

  "mc-outing-kantor-vendor-atau-internal": {
    slug: "mc-outing-kantor-vendor-atau-internal",
    title: "MC Outing Kantor: Pakai MC Vendor atau Karyawan Sendiri?",
    excerpt: "Ada karyawan yang jago ngomong dan sudah biasa jadi MC acara kantor. Perlu tetap pakai MC dari vendor? Jawabannya tergantung format acara dan peran yang mau Anda berikan ke karyawan itu.",
    metaDescription: "MC outing kantor sebaiknya dari vendor atau karyawan sendiri? Kelebihan masing-masing, kapan perlu MC profesional, dan cara menggabungkan keduanya.",
    category: "Tanya Jawab",
    tldr: [
      "MC internal unggul di kedekatan: tahu nama orang, inside joke, dan budaya kantor.",
      "MC dari vendor unggul di kendali acara: menjaga waktu, membaca suasana, dan berkoordinasi dengan kru teknis.",
      "Untuk acara besar, menginap, atau ada awarding, kombinasi keduanya sering jadi pilihan paling aman.",
      "Apa pun pilihannya, MC harus ikut technical meeting dan memegang rundown terbaru."
    ],
    heroImage: IMAGES.groupShot1,
    publishDate: "2026-12-02",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Dua-duanya bisa. MC outing kantor dari karyawan sendiri bikin suasana cair karena semua orang sudah kenal. MC dari vendor bikin acara lebih terkendali karena dia fokus penuh pada alur acara. Pilihan terbaik bergantung pada skala acara dan seberapa banyak bagian teknisnya."
        ]
      },
      {
        "heading": "Kapan MC internal sudah cukup",
        "paragraphs": [],
        "bullets": [
          "Acara setengah hari atau satu hari dengan rundown sederhana.",
          "Peserta tidak terlalu banyak dan sudah saling kenal.",
          "Ada karyawan yang memang nyaman di depan banyak orang dan mau menyiapkan diri.",
          "Sesi games dan aktivitas dipandu fasilitator, jadi MC hanya membuka, menutup, dan menghubungkan sesi."
        ]
      },
      {
        "heading": "Kapan sebaiknya pakai MC dari vendor",
        "paragraphs": [],
        "bullets": [
          "Acara menginap dengan banyak sesi, perpindahan lokasi, dan acara malam.",
          "Ada awarding, sambutan direksi, atau tamu penting yang urutannya harus rapi.",
          "Banyak elemen teknis: musik, video, lighting, dan hiburan yang harus pas waktunya.",
          "Anda ingin semua karyawan, termasuk yang biasa jadi MC, ikut menikmati acara sebagai peserta."
        ]
      },
      {
        "heading": "Opsi tengah: duet MC",
        "paragraphs": [
          "Banyak perusahaan memilih kombinasi. MC dari vendor memegang alur dan waktu, sementara karyawan menjadi co-host yang membawakan bagian yang butuh sentuhan internal — memperkenalkan divisi, membacakan nominasi, atau memandu kuis tentang kantor. Hasilnya acara tetap rapi, tapi rasanya tetap 'acara kita'."
        ]
      },
      {
        "heading": "Yang perlu disiapkan, siapa pun MC-nya",
        "paragraphs": [],
        "numbered": [
          "Rundown terbaru dengan durasi tiap sesi dan nama penanggung jawabnya.",
          "Daftar nama dan jabatan yang akan disebut, termasuk cara pengucapan yang benar.",
          "Ikut technical meeting bersama vendor sebelum acara.",
          "Kesepakatan soal batasan candaan — hindari humor yang menyinggung fisik, agama, atau jabatan.",
          "Rencana cadangan kalau sesi molor: bagian mana yang bisa dipersingkat."
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Belum yakin perlu MC dari vendor atau tidak? Ceritakan format acaranya, dan kami sarankan susunan MC dan fasilitator yang paling pas — termasuk opsi duet dengan karyawan Anda. Proposal lengkap dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/corporate-gathering-bandung",
        "label": "Corporate Gathering Bandung",
        "description": "Gathering dengan MC, hiburan, dan alur acara yang rapi."
      },
      {
        "href": "/employee-gathering-bandung",
        "label": "Employee Gathering Bandung",
        "description": "Acara karyawan yang terasa dekat dan tetap terkendali."
      }
    ],
    relatedSlugs: ["yang-termasuk-paket-outing-kantor", "annual-kick-off-meeting-januari", "games-team-building-indoor"],
  },

  "glamping-corporate-kapan-cocok": {
    slug: "glamping-corporate-kapan-cocok",
    title: "Glamping Corporate: Kapan Cocok, Kapan Tidak?",
    excerpt: "Tenda safari, api unggun, dan kabut pagi memang menggoda. Tapi glamping corporate tidak cocok untuk semua acara kantor. Ini cara menilai apakah glamping pas untuk tim Anda — sebelum terlanjur jatuh cinta pada fotonya.",
    metaDescription: "Glamping corporate cocok untuk acara apa, dan kapan sebaiknya pilih villa atau hotel? Cek ukuran tim, profil peserta, fasilitas, dan pertanyaan ke venue.",
    category: "Venue Guide",
    tldr: [
      "Glamping corporate paling cocok untuk tim kecil sampai menengah yang ingin bonding lebih dekat: leadership retreat, apresiasi tim, atau gathering yang ingin terasa beda.",
      "Kurang cocok untuk acara besar dengan panggung, awarding formal, atau sesi kerja panjang yang butuh ruang meeting lengkap.",
      "Profil peserta menentukan: lansia, peserta dengan keterbatasan gerak, atau yang tidak nyaman dengan udara dingin perlu dipertimbangkan.",
      "Sebelum DP, cek kamar mandi, suhu malam, akses kendaraan, area tertutup untuk hujan, dan aturan api unggun."
    ],
    heroImage: IMAGES.packageGlamping,
    publishDate: "2026-12-03",
    readTimeMin: 5,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "paragraphs": [
          "Glamping corporate sedang jadi incaran banyak HR. Alasannya masuk akal: tim tidur di tenda yang nyaman, makan malam di sekitar api unggun, lalu bangun dengan pemandangan pegunungan. Suasananya beda dari hotel atau villa, dan percakapan yang terjadi di sekitar api unggun sering lebih jujur daripada di ruang meeting.",
          "Tapi glamping bukan jawaban untuk semua acara kantor. Ada format yang justru jadi repot kalau dipaksakan ke glamping. Panduan ini membantu Anda menilai kapan glamping corporate cocok, kapan tidak, dan apa yang perlu dicek sebelum membayar DP."
        ]
      },
      {
        "heading": "Kapan glamping corporate cocok",
        "paragraphs": [],
        "bullets": [
          "Tim kecil sampai menengah. Paket glamping kami dirancang untuk sekitar 30–80 peserta — skala yang membuat semua orang masih bisa berkumpul di satu api unggun.",
          "Tujuan acaranya bonding dan refleksi, bukan presentasi. Leadership retreat, apresiasi tim yang baru menyelesaikan proyek besar, atau penyatuan tim baru.",
          "Tim yang sudah sering ke hotel atau villa dan ingin pengalaman berbeda.",
          "Acara menginap satu malam dengan rundown santai: sore aktivitas, malam api unggun, pagi sesi refleksi atau memasak bersama.",
          "Peserta umumnya nyaman dengan suasana alam dan udara dingin pegunungan."
        ]
      },
      {
        "heading": "Kapan sebaiknya pilih villa, resort, atau hotel",
        "paragraphs": [],
        "bullets": [
          "Peserta sangat banyak. Area glamping umumnya terbatas, sehingga rombongan besar bisa terpencar atau butuh beberapa lokasi.",
          "Ada awarding formal, panggung besar, atau produksi acara dengan sound dan lighting lengkap.",
          "Agendanya didominasi sesi kerja panjang yang butuh ruang meeting, proyektor, dan koneksi internet stabil.",
          "Banyak peserta lansia, peserta dengan keterbatasan gerak, atau keluarga dengan balita — jalan setapak dan jarak antar-tenda bisa merepotkan.",
          "Acara jatuh di puncak musim hujan dan lokasi tidak punya area tertutup yang cukup untuk semua peserta."
        ]
      },
      {
        "heading": "Hal yang sering luput saat memilih glamping",
        "paragraphs": [
          "Foto glamping di media sosial biasanya diambil saat cuaca cerah. Hari H tidak selalu begitu. Beberapa hal yang sebaiknya dipikirkan dari awal:"
        ],
        "numbered": [
          "Suhu malam. Kawasan glamping di dataran tinggi sekitar Bandung bisa cukup dingin di malam hari. Ingatkan peserta membawa jaket, dan tanyakan apakah tenda punya selimut tebal atau pemanas.",
          "Kamar mandi. Ada di dalam tenda, atau kamar mandi bersama? Ini sering jadi keluhan nomor satu kalau tidak dijelaskan sejak awal.",
          "Pembagian tenda. Berapa orang per tenda, dan bagaimana pembagian untuk peserta pria dan wanita, atasan dan staf.",
          "Akses kendaraan. Apakah bus besar bisa sampai ke lokasi, atau perlu pindah ke kendaraan kecil? Berapa jauh berjalan kaki dengan membawa barang?",
          "Listrik dan sinyal. Colokan di tenda, dan apakah sinyal cukup untuk peserta yang tetap harus siaga pekerjaan.",
          "Aturan api unggun dan suara. Beberapa lokasi membatasi jam api unggun atau musik di malam hari."
        ]
      },
      {
        "heading": "Rundown glamping yang biasanya berhasil",
        "paragraphs": [
          "Glamping paling terasa manfaatnya kalau rundown-nya tidak terlalu padat. Pola yang sering kami pakai:"
        ],
        "bullets": [
          "Siang: tiba, check-in tenda, makan siang, lalu aktivitas tim ringan di sekitar area.",
          "Sore: sesi team building atau outdoor cooking competition.",
          "Malam: makan malam dan sesi api unggun — momen sharing, apresiasi, atau cerita perjalanan tim.",
          "Pagi: sesi refleksi saat matahari terbit, sarapan, lalu satu sesi penutup sebelum pulang."
        ],
        "callout": {
          "label": "Tips",
          "text": "Jangan isi malam api unggun dengan presentasi slide. Momen terbaik glamping justru muncul saat agenda formal dikurangi dan orang punya waktu ngobrol."
        }
      },
      {
        "heading": "Glamping atau villa? Perbandingan singkat",
        "paragraphs": [
          "Dua opsi ini paling sering dibandingkan untuk acara menginap. Bukan soal mana yang lebih bagus, tapi mana yang lebih pas dengan tujuan acara Anda."
        ],
        "bullets": [
          "Suasana: glamping menawarkan pengalaman alam yang lebih terasa; villa lebih privat dan terasa seperti 'rumah bersama'.",
          "Kenyamanan: villa umumnya lebih mudah untuk peserta yang butuh kamar tertutup, kamar mandi pribadi, dan dapur.",
          "Sesi kerja: villa lebih fleksibel untuk ruang meeting dadakan; glamping lebih cocok untuk sesi santai dan refleksi.",
          "Cuaca: villa lebih aman di musim hujan karena aktivitas mudah dipindah ke dalam ruangan.",
          "Kesan: glamping biasanya lebih 'beda' untuk tim yang sudah sering gathering di villa atau hotel."
        ]
      },
      {
        "heading": "Plan B kalau hujan",
        "paragraphs": [
          "Musim hujan di Bandung biasanya berlangsung sekitar Oktober sampai April, jadi plan B wajib ada untuk glamping di periode itu. Pastikan lokasi punya area tertutup yang muat untuk semua peserta — untuk makan, sesi, dan api unggun pengganti. Susun juga dua versi rundown: versi cerah dan versi hujan, supaya keputusan di hari H tinggal memilih, bukan menyusun ulang."
        ]
      },
      {
        "heading": "Pertanyaan yang wajib diajukan ke venue sebelum DP",
        "paragraphs": [],
        "bullets": [
          "Berapa kapasitas maksimal, dan berapa orang per tenda?",
          "Kamar mandi di dalam tenda atau bersama? Ada air panas?",
          "Fasilitas penghangat apa yang tersedia di tenda?",
          "Area tertutup untuk hujan muat berapa orang?",
          "Kendaraan apa yang bisa masuk sampai area parkir?",
          "Jam berapa api unggun dan musik harus selesai?",
          "Bisa menyediakan menu halal dan vegetarian?"
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Glamping corporate bisa jadi acara yang paling diingat tim Anda — asalkan formatnya cocok dan detailnya disiapkan. Kalau ragu memilih antara glamping dan villa, ceritakan jumlah peserta, tujuan acara, dan profil tim Anda. Kami bandingkan opsinya dan kirim proposal dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/glamping-corporate-bandung",
        "label": "Glamping Corporate Bandung",
        "description": "Glamping untuk team bonding, leadership retreat, dan apresiasi tim."
      },
      {
        "href": "/villa-gathering-bandung",
        "label": "Villa Gathering Bandung",
        "description": "Alternatif menginap untuk rombongan yang lebih besar."
      },
      {
        "href": "/packages",
        "label": "Paket Corporate Outing",
        "description": "Lihat paket Glamping 1D2N beserta inklusinya."
      }
    ],
    relatedSlugs: ["checklist-villa-gathering-kantor", "indoor-vs-outdoor-corporate-outing", "outing-lembang-vs-ciwidey"],
  },

  "panitia-internal-outing-kantor": {
    slug: "panitia-internal-outing-kantor",
    title: "Panitia Internal Outing Kantor: Perlu Berapa Orang?",
    excerpt: "Sudah pakai vendor, masih perlu bentuk panitia internal? Perlu — tapi tidak harus besar. Yang penting setiap peran jelas siapa pemegangnya.",
    metaDescription: "Panitia internal outing kantor perlu berapa orang? Peran yang wajib ada, pembagian tugas dengan vendor, dan cara supaya panitia tetap bisa menikmati acara.",
    category: "Tanya Jawab",
    tldr: [
      "Meski sudah memakai vendor, panitia internal outing kantor tetap dibutuhkan untuk keputusan, data peserta, dan komunikasi ke karyawan.",
      "Jumlahnya tidak perlu banyak. Yang penting peran inti terisi: ketua atau PIC, pemegang data peserta, keuangan, dan komunikasi.",
      "Satu PIC tunggal sebagai penghubung ke vendor mencegah instruksi yang saling bertabrakan.",
      "Serahkan urusan teknis lapangan ke vendor supaya panitia juga bisa ikut menikmati acara."
    ],
    heroImage: IMAGES.caseStudyExecutive,
    publishDate: "2026-12-04",
    readTimeMin: 3,
    author: { name: "Senior Planning Team", role: "TourBandung Corporate", initials: "TC" },
    sections: [
      {
        "heading": "Jawaban singkat",
        "paragraphs": [
          "Tidak ada angka baku. Panitia internal outing kantor bisa cukup beberapa orang saja, asal setiap peran inti punya satu pemegang yang jelas. Kalau vendor sudah menangani teknis lapangan, panitia yang terlalu besar justru sering membuat keputusan jadi lambat."
        ]
      },
      {
        "heading": "Peran inti yang wajib ada",
        "paragraphs": [],
        "numbered": [
          "Ketua atau PIC utama — satu-satunya penghubung resmi ke vendor dan pengambil keputusan harian.",
          "Pemegang data peserta — mengelola pendaftaran, ukuran kaos, kebutuhan makan, kondisi kesehatan, pembagian kamar dan kendaraan.",
          "Keuangan — mengurus approval budget, termin pembayaran, dan dokumen tagihan.",
          "Komunikasi — mengirim pengumuman, pengingat, dan info final ke peserta.",
          "Opsional: koordinator acara yang menyiapkan sambutan pimpinan, awarding, atau hadiah."
        ],
        "callout": {
          "label": "Catatan",
          "text": "Untuk tim kecil, satu orang bisa memegang dua peran sekaligus. Yang penting jangan ada peran yang tidak jelas pemiliknya."
        }
      },
      {
        "heading": "Pembagian tugas dengan vendor",
        "paragraphs": [
          "Supaya tidak ada pekerjaan dobel, sepakati sejak awal siapa mengurus apa. Umumnya:"
        ],
        "bullets": [
          "Panitia internal: tujuan acara, approval budget, data peserta, undangan, dan bagian acara yang melibatkan pimpinan.",
          "Vendor: venue, transportasi, konsumsi, program dan fasilitator, rundown teknis, serta koordinasi kru di hari H.",
          "Bersama: rundown final, plan B, dan technical meeting sebelum acara."
        ]
      },
      {
        "heading": "Kesalahan yang sering terjadi",
        "paragraphs": [],
        "bullets": [
          "Vendor menerima revisi dari beberapa orang panitia yang berbeda — akhirnya bingung mana yang final.",
          "Daftar peserta tersebar di beberapa file dan grup chat.",
          "Panitia sibuk mengurus teknis di hari H sampai tidak sempat ikut acara sama sekali.",
          "Keputusan penting menunggu rapat panitia yang susah dijadwalkan."
        ]
      },
      {
        "heading": "Penutup",
        "paragraphs": [
          "Panitia yang ramping dan jelas perannya membuat persiapan lebih cepat dan hari H lebih santai. Kalau Anda sedang membentuk panitia outing kantor, kami bisa bantu memetakan pembagian tugas dengan tim kami — dan menyiapkan proposal lengkapnya dalam 24 jam."
        ]
      }
    ],
    internalLinks: [
      {
        "href": "/outing-kantor-bandung",
        "label": "Outing Kantor Bandung",
        "description": "Vendor yang memegang teknis lapangan, panitia tinggal memutuskan."
      },
      {
        "href": "/proposal/request",
        "label": "Request Proposal",
        "description": "Kirim brief singkat, proposal custom dalam 24 jam."
      }
    ],
    relatedSlugs: ["jumlah-peserta-outing-berubah-setelah-dp", "corporate-event-timeline-planning-checklist", "cara-memilih-vendor-corporate-event-bandung"],
  },

};

/** Today's date in Bandung (WIB) as YYYY-MM-DD. */
function todayWib(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
}

/** Scheduled publishing: an article is live from 00:00 WIB on its publish date. */
export function isInsightLive(publishDate: string): boolean {
  return publishDate.slice(0, 10) <= todayWib();
}

export function getAllInsightSlugsStatic(): string[] {
  return Object.values(INSIGHTS).filter((i) => isInsightLive(i.publishDate)).map((i) => i.slug);
}

export function getInsightStatic(slug: string): Insight | undefined {
  const insight = INSIGHTS[slug];
  return insight && isInsightLive(insight.publishDate) ? insight : undefined;
}

export function getInsightsListStatic(): Insight[] {
  return Object.values(INSIGHTS)
    .filter((i) => isInsightLive(i.publishDate))
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}
