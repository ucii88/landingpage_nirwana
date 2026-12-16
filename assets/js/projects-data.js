/**
 * Data Portofolio Proyek — Nirwana Landscape (CV. Nirwana Jaya Sentosa)
 *
 * Struktur ini mendukung:
 * - Multi-foto (galeri slider & thumbnail) di dalam 1 klien/arsitek
 * - Pilihan beberapa proyek & lokasi spesifik untuk setiap Mitra Arsitek
 * - Kategori terpisah: "arsitek" (Mitra Arsitek), "hospitality" (Hotel, Hunian & Institusi),
 *   "korporasi" (Perusahaan / Industri), dan "kafe" (Kafe & Kuliner)
 *
 * Cara menambah/mengganti foto saat klien mengirim gambar baru:
 * 1. Konversi foto ke format .webp dan simpan di `assets/images/projects/`
 * 2. Masukkan path-nya ke array `images` pada proyek terkait di bawah ini.
 * 3. Untuk Mitra Arsitek, Anda bisa menambah/mengedit item di dalam array `projects`
 *    (nama proyek, lokasi, deskripsi, dan daftar foto).
 */
window.NIRWANA_PROJECTS = [
  /* ========================================================================
     MITRA ARSITEK (14 Studio & Arsitek)
     ======================================================================== */
  {
    id: "rakta-studio",
    title: "Rakta Studio",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Kolaborasi penataan taman tropis modern, dek kayu, kolam refleksi, dan pencahayaan malam terintegrasi.",
    image: "assets/images/projects/rakta-studio.webp",
    featured: true,
    projects: [
      {
        name: "Hunian Tropis & Dek Kayu",
        location: "Bandung",
        description:
          "Penataan lanskap fasad modern dengan jalur dek kayu, vegetasi tropis berlapis, dan pencahayaan malam hangat.",
        images: [
          "assets/images/projects/rakta-studio.webp",
          "assets/images/projects/rakta-studio-2.webp",
          "assets/images/projects/rakta-studio-3.webp"
        ]
      },
      {
        name: "Courtyard & Kolam Refleksi",
        location: "Bandung",
        description:
          "Integrasi courtyard beton ekspos dengan pohon aksen, vertical garden, dan kolam refleksi minimalis.",
        images: [
          "assets/images/projects/rakta-studio-2.webp",
          "assets/images/projects/rakta-studio-3.webp"
        ]
      }
    ]
  },
  {
    id: "pranala-asosiate",
    title: "Pranala Associates",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Lanskap hunian minimalis dengan hamparan rumput rapi, jalur kerikil batu alam, dan pohon peneduh tinggi.",
    image: "assets/images/projects/pranala-asosiate.webp",
    featured: false,
    projects: [
      {
        name: "Hunian Minimalis Courtyard",
        location: "Bandung",
        description:
          "Penataan halaman dalam dengan perpaduan rumput hijau, jalur kerikil batu alam, dan pohon peneduh arsitektural.",
        images: [
          "assets/images/projects/pranala-asosiate.webp",
          "assets/images/projects/pranala-asosiate-2.webp",
          "assets/images/projects/pranala-asosiate-3.webp"
        ]
      },
      {
        name: "Taman Koridor & Fasad Beton",
        location: "Bandung",
        description:
          "Penghijauan area masuk dengan palem arsitektural, planter box beton, dan semak tropis rendah perawatan.",
        images: [
          "assets/images/projects/pranala-asosiate-2.webp",
          "assets/images/projects/pranala-asosiate-3.webp"
        ]
      }
    ]
  },
  {
    id: "rdma-desain",
    title: "RDMA Design",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Integrasi vegetasi dataran tinggi, pakis pohon, dan tangga batu alam di kawasan berkontur Bandung.",
    image: "assets/images/projects/rdma-desain.webp",
    featured: false,
    projects: [
      {
        name: "Vila Kayu & Taman Tropis Berkontur",
        location: "Bandung Utara",
        description:
          "Penataan lanskap alami memadukan pakis pohon, tanaman tropis berdaun lebar, dan perkerasan batu alam.",
        images: [
          "assets/images/projects/rdma-desain.webp",
          "assets/images/projects/rdma-desain-2.webp",
          "assets/images/projects/rdma-desain-3.webp"
        ]
      },
      {
        name: "Penataan Lahan Perbukitan",
        location: "Bandung",
        description:
          "Pengolahan kontur tanah miring dengan terasering hijau dan jalur akses taman yang menyatu dengan alam sekitar.",
        images: [
          "assets/images/projects/rdma-desain-2.webp",
          "assets/images/projects/rdma-desain-3.webp"
        ]
      }
    ]
  },
  {
    id: "hartstudio-design",
    title: "Hart Studio",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Halaman dalam dengan kolam renang, perkerasan batu andesit kotak, dan tata cahaya senja yang hangat.",
    image: "assets/images/projects/hartstudio-design.webp",
    featured: false,
    projects: [
      {
        name: "Poolside & Perkerasan Andesit",
        location: "Bandung",
        description:
          "Penataan area kolam renang dengan pola batu andesit, deretan pohon peneduh ramping, dan pencahayaan malam.",
        images: [
          "assets/images/projects/hartstudio-design.webp",
          "assets/images/projects/hartstudio-design-2.webp",
          "assets/images/projects/hartstudio-design-3.webp"
        ]
      },
      {
        name: "Taman Kaca Indoor-Outdoor",
        location: "Bandung",
        description:
          "Taman hijau rimbun tepat di tepi dinding kaca terbuka yang menghadirkan suasana sejuk ke dalam ruangan.",
        images: [
          "assets/images/projects/hartstudio-design-2.webp",
          "assets/images/projects/hartstudio-design-3.webp"
        ]
      }
    ]
  },
  {
    id: "taka-project",
    title: "Taka Project",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Taman dalam ruangan dan teras kaca terbuka yang menyatukan ruang keluarga dengan vegetasi tropis.",
    image: "assets/images/projects/taka-project.webp",
    featured: false,
    projects: [
      {
        name: "Inner Court & Taman Kaca",
        location: "Bandung",
        description:
          "Penataan taman kering batu kerikil hitam dengan tanaman tropis rimbun dan pohon ramping di tengah hunian.",
        images: [
          "assets/images/projects/taka-project.webp",
          "assets/images/projects/taka-project-2.webp",
          "assets/images/projects/taka-project-3.webp"
        ]
      },
      {
        name: "Taman Depan & Pohon Peneduh",
        location: "Bandung",
        description:
          "Pengolahan kontur taman depan yang asri dengan pohon peneduh besar dan vegetasi tepi yang rimbun.",
        images: [
          "assets/images/projects/taka-project-2.webp",
          "assets/images/projects/taka-project-3.webp"
        ]
      }
    ]
  },
  {
    id: "tantjiangay",
    title: "Tantjiangay",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Penghijauan fasad bangunan, lereng rumput berpola, dan penanaman pohon pelindung di koridor utama.",
    image: "assets/images/projects/tantjiangay.webp",
    featured: false,
    projects: [
      {
        name: "Lanskap Bangunan & Lereng Hijau",
        location: "Bandung",
        description:
          "Penataan lereng rumput rapi, grass block pejalan kaki, serta pepohonan peneduh di area bangunan modern.",
        images: [
          "assets/images/projects/tantjiangay.webp",
          "assets/images/projects/tantjiangay-2.webp",
          "assets/images/projects/tantjiangay-3.webp"
        ]
      },
      {
        name: "Koridor Hijau & Streetscape",
        location: "Bandung",
        description:
          "Penanaman pohon pelindung teratur di sepanjang jalur depan kawasan hunian dan komersial.",
        images: [
          "assets/images/projects/tantjiangay-2.webp",
          "assets/images/projects/tantjiangay-3.webp"
        ]
      }
    ]
  },
  {
    id: "han-architect",
    title: "Han Architect",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Lanskap atrium dalam ruangan dengan pakis pohon, jembatan kayu, dan tata cahaya hangat yang menyatu dengan arsitektur.",
    image: "assets/images/projects/han-architect.webp",
    featured: true,
    projects: [
      {
        name: "Atrium Hijau & Jembatan Kayu",
        location: "Bandung",
        description:
          "Penataan taman atrium berkaca dengan pakis pohon tinggi, jalur jembatan kayu, dan pencahayaan arsitektural.",
        images: [
          "assets/images/projects/han-architect.webp",
          "assets/images/projects/han-architect-2.webp",
          "assets/images/projects/han-architect-3.webp"
        ]
      }
    ]
  },
  {
    id: "nelson-architect",
    title: "Nelson Architect",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung",
    description:
      "Penataan kontur rumput miring, tanaman semak perak di sepanjang tangga beton, dan pohon peneduh modern.",
    image: "assets/images/projects/nelson-architect.webp",
    featured: false,
    projects: [
      {
        name: "Hunian Modern & Kontur Rumput",
        location: "Bandung",
        description:
          "Kombinasi lereng rumput hijau rapi, tangga beton ekspos dengan semak hias, dan pohon peneduh.",
        images: [
          "assets/images/projects/nelson-architect.webp",
          "assets/images/projects/nelson-architect-2.webp",
          "assets/images/projects/nelson-architect-3.webp"
        ]
      }
    ]
  },
  {
    id: "tantiklam",
    title: "Tantiklam",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung & Sekitarnya",
    description:
      "Kolaborasi perencanaan dan pengerjaan lanskap bersama studio arsitek Tantiklam untuk proyek hunian dan ruang arsitektural.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Kolaborasi Proyek Lanskap",
        location: "Bandung & Sekitarnya",
        description:
          "Detail daftar proyek, lokasi spesifik, dan dokumentasi foto bersama Tantiklam sedang dalam tahap pembaruan.",
        images: []
      }
    ]
  },
  {
    id: "andi-buncay",
    title: "Andi Buncay",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung & Sekitarnya",
    description:
      "Kolaborasi desain serta eksekusi taman dan hardscape bersama arsitek Andi Buncay.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Kolaborasi Proyek Lanskap",
        location: "Bandung & Sekitarnya",
        description:
          "Detail daftar proyek, lokasi spesifik, dan dokumentasi foto bersama Andi Buncay sedang dalam tahap pembaruan.",
        images: []
      }
    ]
  },
  {
    id: "studio-avana",
    title: "Studio Avana",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung & Sekitarnya",
    description:
      "Kolaborasi pengerjaan ruang hijau dan vegetasi tropis bersama Studio Avana.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Kolaborasi Proyek Lanskap",
        location: "Bandung & Sekitarnya",
        description:
          "Detail daftar proyek, lokasi spesifik, dan dokumentasi foto bersama Studio Avana sedang dalam tahap pembaruan.",
        images: []
      }
    ]
  },
  {
    id: "axial-studio",
    title: "Axial Studio",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung & Sekitarnya",
    description:
      "Kolaborasi lanskap arsitektural dan penataan softscape/hardscape bersama Axial Studio.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Kolaborasi Proyek Lanskap",
        location: "Bandung & Sekitarnya",
        description:
          "Detail daftar proyek, lokasi spesifik, dan dokumentasi foto bersama Axial Studio sedang dalam tahap pembaruan.",
        images: []
      }
    ]
  },
  {
    id: "pmp-associates",
    title: "PMP Associates",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung & Sekitarnya",
    description:
      "Kolaborasi perancangan dan pembangunan taman modern bersama PMP Associates.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Kolaborasi Proyek Lanskap",
        location: "Bandung & Sekitarnya",
        description:
          "Detail daftar proyek, lokasi spesifik, dan dokumentasi foto bersama PMP Associates sedang dalam tahap pembaruan.",
        images: []
      }
    ]
  },
  {
    id: "studio-dinding",
    title: "Studio Dinding",
    group: "arsitek",
    category: "arsitek",
    homeCategory: "arsitek",
    badge: "Mitra Arsitek",
    location: "Bandung & Sekitarnya",
    description:
      "Kolaborasi penataan ruang terbuka hijau dan elemen taman bersama Studio Dinding.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Kolaborasi Proyek Lanskap",
        location: "Bandung & Sekitarnya",
        description:
          "Detail daftar proyek, lokasi spesifik, dan dokumentasi foto bersama Studio Dinding sedang dalam tahap pembaruan.",
        images: []
      }
    ]
  },

  /* ========================================================================
     PROYEK LUAR ARSITEK — HOTEL, HUNIAN & INSTITUSI (7 Proyek)
     ======================================================================== */
  {
    id: "hotel-indigo-dago",
    title: "Hotel Indigo Dago",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Hotel & Hospitality",
    location: "Dago Pakar, Bandung",
    description:
      "Penataan dan pengadaan lanskap kawasan hotel berbintang di dataran tinggi Dago Pakar, Bandung.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Lanskap Kawasan Hotel",
        location: "Dago Pakar, Bandung",
        description:
          "Penataan ruang terbuka hijau, vegetasi tropis dataran tinggi, dan elemen lanskap area hotel.",
        images: []
      }
    ]
  },
  {
    id: "hotel-voco-setiabudhi",
    title: "Hotel voco Setiabudhi",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Hotel & Hospitality",
    location: "Setiabudi, Bandung",
    description:
      "Pengerjaan lanskap dan penghijauan area eksterior serta taman hotel di koridor Setiabudi, Bandung.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Lanskap Area Hotel",
        location: "Setiabudi, Bandung",
        description:
          "Penataan taman eksterior dan vegetasi tropis untuk mendukung kenyamanan tamu hotel.",
        images: []
      }
    ]
  },
  {
    id: "hotel-hilton-kotabaru",
    title: "Hotel Hilton Kotabaru",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Hotel & Hospitality",
    location: "Kota Baru Parahyangan, Bandung Barat",
    description:
      "Penataan taman dan lanskap kawasan perhotelan di area Kota Baru Parahyangan, Bandung Barat.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Lanskap Kawasan Hotel",
        location: "Kota Baru Parahyangan, Bandung Barat",
        description:
          "Pengadaan tanaman pilihan dan penataan area hijau yang asri untuk kawasan perhotelan.",
        images: []
      }
    ]
  },
  {
    id: "ukri-bandung",
    title: "Universitas Kebangsaan Republik Indonesia",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Institusi Pendidikan",
    location: "Bandung",
    description:
      "Penataan ruang terbuka hijau dan lanskap lingkungan kampus Universitas Kebangsaan Republik Indonesia (UKRI).",
    image: "",
    featured: false,
    projects: [
      {
        name: "Lanskap Lingkungan Kampus",
        location: "Bandung",
        description:
          "Penghijauan area kampus, jalur pejalan kaki, serta pohon peneduh untuk menciptakan ruang belajar yang nyaman.",
        images: []
      }
    ]
  },
  {
    id: "cahaya-villa-garut",
    title: "Cahaya Villa Garut",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Hospitality & Resort",
    location: "Garut, Jawa Barat",
    description:
      "Penataan kawasan terbuka hijau, jalur pedestrian batu alam, dan pohon peneduh kawasan penginapan.",
    image: "assets/images/projects/cahaya-villa-garut.webp",
    featured: true,
    projects: [
      {
        name: "Lanskap Kawasan & Jalur Pedestrian",
        location: "Garut, Jawa Barat",
        description:
          "Penataan taman utama, hamparan rumput hijau, jalur batu alam, dan pohon peneduh kawasan penginapan.",
        images: [
          "assets/images/projects/cahaya-villa-garut.webp",
          "assets/images/projects/cahaya-villa-garut-2.webp",
          "assets/images/projects/cahaya-villa-garut-3.webp"
        ]
      }
    ]
  },
  {
    id: "louvin-apartement",
    title: "Louvin Apartement",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Hunian Vertikal",
    location: "Jatinangor, Sumedang",
    description:
      "Plaza pejalan kaki, taman lereng hijau, dan area parkir terbuka dengan tata vegetasi peneduh.",
    image: "assets/images/projects/louvin-apartement.webp",
    featured: false,
    projects: [
      {
        name: "Plaza & Taman Kawasan Apartemen",
        location: "Jatinangor, Sumedang",
        description:
          "Penataan plaza depan, lereng rumput hijau, dan pepohonan peneduh di area hunian vertikal.",
        images: [
          "assets/images/projects/louvin-apartement.webp",
          "assets/images/projects/louvin-apartement-2.webp",
          "assets/images/projects/louvin-apartement-3.webp"
        ]
      }
    ]
  },
  {
    id: "bungalow-homes",
    title: "Bungalow Homes",
    group: "non-arsitek",
    category: "hospitality",
    homeCategory: "komersial",
    badge: "Hunian Terpadu",
    location: "Bandung",
    description:
      "Lanskap halaman utama, grass block ramah resapan, dan taman komunal berkonsep asri.",
    image: "assets/images/projects/bungalow-homes.webp",
    featured: false,
    projects: [
      {
        name: "Taman Komunal & Grass Block",
        location: "Bandung",
        description:
          "Penataan halaman utama, area komunal, dan perkerasan ramah resapan air di kawasan hunian.",
        images: [
          "assets/images/projects/bungalow-homes.webp",
          "assets/images/projects/bungalow-homes-2.webp",
          "assets/images/projects/bungalow-homes-3.webp"
        ]
      }
    ]
  },

  /* ========================================================================
     PROYEK LUAR ARSITEK — KORPORASI & INDUSTRI (2 Proyek)
     ======================================================================== */
  {
    id: "pt-ultra-jaya",
    title: "PT. Ultra Jaya",
    group: "non-arsitek",
    category: "korporasi",
    homeCategory: "komersial",
    badge: "Korporasi & Industri",
    location: "Padalarang, Bandung Barat",
    description:
      "Penataan ruang terbuka hijau dan lanskap kawasan perkantoran serta pabrik PT. Ultra Jaya.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Penghijauan Kawasan Perusahaan",
        location: "Padalarang, Bandung Barat",
        description:
          "Penataan taman, pohon pelindung, dan area hijau lingkungan kerja kawasan industri.",
        images: []
      }
    ]
  },
  {
    id: "pt-nirwana-textile",
    title: "PT. Nirwana Textile",
    group: "non-arsitek",
    category: "korporasi",
    homeCategory: "komersial",
    badge: "Korporasi & Industri",
    location: "Bandung",
    description:
      "Penataan taman dan pemeliharaan area hijau lingkungan perusahaan PT. Nirwana Textile.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Lanskap Area Perusahaan",
        location: "Bandung",
        description:
          "Penghijauan dan penataan taman representatif di lingkungan perkantoran serta operasional perusahaan.",
        images: []
      }
    ]
  },

  /* ========================================================================
     PROYEK LUAR ARSITEK — KAFE & KULINER (6 Proyek)
     ======================================================================== */
  {
    id: "cafe-bergamot",
    title: "Cafe Bergamot",
    group: "non-arsitek",
    category: "kafe",
    homeCategory: "komersial",
    badge: "Kafe & Kuliner",
    location: "Bandung",
    description:
      "Konstruksi kolam alami dengan batu sungai, air terjun bertingkat, serta taman tropis di area makan luar.",
    image: "assets/images/projects/bermagot-bandung.webp",
    featured: false,
    projects: [
      {
        name: "Kolam Batu Alam & Area Outdoor",
        location: "Bandung",
        description:
          "Pembuatan fitur air terjun batu sungai, kolam alami, dan deretan pohon peneduh di area bersantai kafe.",
        images: [
          "assets/images/projects/bermagot-bandung.webp",
          "assets/images/projects/bermagot-bandung-2.webp",
          "assets/images/projects/bermagot-bandung-3.webp"
        ]
      }
    ]
  },
  {
    id: "cafe-dr-ells",
    title: "Cafe Dr. Ells",
    group: "non-arsitek",
    category: "kafe",
    homeCategory: "komersial",
    badge: "Kafe & Kuliner",
    location: "Bandung",
    description:
      "Penataan taman dan elemen hijau penunjang suasana hangat di area kafe Cafe Dr. Ells.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Penataan Taman Kafe",
        location: "Bandung",
        description:
          "Pengadaan tanaman hias dan penataan taman estetis untuk area bersantai pengunjung.",
        images: []
      }
    ]
  },
  {
    id: "cafe-bagi-kopi-dago",
    title: "Cafe Bagi Kopi Dago",
    group: "non-arsitek",
    category: "kafe",
    homeCategory: "komersial",
    badge: "Kafe & Kuliner",
    location: "Dago, Bandung",
    description:
      "Penataan lanskap dan vegetasi outdoor untuk area nongkrong yang sejuk di kawasan Dago, Bandung.",
    image: "",
    featured: false,
    projects: [
      {
        name: "Lanskap Area Outdoor Kafe",
        location: "Dago, Bandung",
        description:
          "Penataan ruang hijau dan tanaman tropis yang menyatu dengan area duduk luar ruangan.",
        images: []
      }
    ]
  },
  {
    id: "imago-hills-bandung",
    title: "Cafe Imago Hills Dago",
    group: "non-arsitek",
    category: "kafe",
    homeCategory: "komersial",
    badge: "Kafe & Wisata",
    location: "Dago, Bandung",
    description:
      "Penataan taman perbukitan dengan rumput hias, lampu taman bundar, dan dek bersantai menghadap lembah.",
    image: "assets/images/projects/imago-hills-bandung.webp",
    featured: false,
    projects: [
      {
        name: "Taman Perbukitan & Outdoor Lounge",
        location: "Dago, Bandung",
        description:
          "Penataan vegetasi perbukitan, rumput hias lembut, dan pencahayaan taman bundar menghadap lembah.",
        images: [
          "assets/images/projects/imago-hills-bandung.webp",
          "assets/images/projects/imago-hills-bandung-2.webp",
          "assets/images/projects/imago-hills-bandung-3.webp"
        ]
      }
    ]
  },
  {
    id: "twocents-bandung",
    title: "Twocents Bandung",
    group: "non-arsitek",
    category: "kafe",
    homeCategory: "komersial",
    badge: "Kafe & Kuliner",
    location: "Bandung",
    description:
      "Penataan taman fasad kafe, area duduk luar ruangan, dan pencahayaan arsitektural di malam hari.",
    image: "assets/images/projects/twocents-bandung.webp",
    featured: false,
    projects: [
      {
        name: "Lanskap Fasad & Pencahayaan Malam",
        location: "Bandung",
        description:
          "Penataan taman depan dan pencahayaan fasad bangunan komersial yang elegan pada malam hari.",
        images: [
          "assets/images/projects/twocents-bandung.webp",
          "assets/images/projects/twocents-bandung-2.webp"
        ]
      }
    ]
  },
  {
    id: "silk-thai-jakarta",
    title: "Silk Thai Jakarta",
    group: "non-arsitek",
    category: "kafe",
    homeCategory: "komersial",
    badge: "Restoran & Kuliner",
    location: "Jakarta",
    description:
      "Taman restoran bergaya tropis klasik dengan kolam refleksi memanjang dan pencahayaan malam yang intim.",
    image: "assets/images/projects/silk-thai-jakarta.webp",
    featured: false,
    projects: [
      {
        name: "Taman Restoran & Kolam Refleksi",
        location: "Jakarta",
        description:
          "Penataan taman restoran tropis lengkap dengan kolam refleksi memanjang dan lampu taman hangat.",
        images: [
          "assets/images/projects/silk-thai-jakarta.webp",
          "assets/images/projects/silk-thai-jakarta-2.webp",
          "assets/images/projects/silk-thai-jakarta-3.webp"
        ]
      }
    ]
  }
];
