const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const vocabData = [
  // --- IELTS Writing Task 1 (Describing Trends, Diagrams, Comparisons) ---
  {
    word: "Fluctuate",
    meaning: "Berfluktuasi / Naik turun secara tidak teratur",
    partOfSpeech: "Verb",
    v1: "Fluctuate",
    v2: "Fluctuated",
    v3: "Fluctuated",
    pronunciation: "/ˈflʌktʃueɪt/",
    sentence: "The prices of consumer goods fluctuate wildly over the ten-year period.",
    sentenceTranslation: "Harga barang-barang konsumen berfluktuasi secara liar selama periode sepuluh tahun.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Plummets",
    meaning: "Anjlok / Turun tajam secara tiba-tiba",
    partOfSpeech: "Verb",
    v1: "Plummet",
    v2: "Plummeted",
    v3: "Plummeted",
    pronunciation: "/ˈplʌmɪt/",
    sentence: "The share value plummets to a record low in winter.",
    sentenceTranslation: "Nilai saham anjlok ke rekor terendah di musim dingin.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Soar",
    meaning: "Membubung tinggi / Naik sangat tajam",
    partOfSpeech: "Verb",
    v1: "Soar",
    v2: "Soared",
    v3: "Soared",
    pronunciation: "/sɔːr/",
    sentence: "Ticket sales soared dramatically after the summer promotion.",
    sentenceTranslation: "Penjualan tiket membubung tinggi secara dramatis setelah promosi musim panas.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Steady",
    meaning: "Stabil / Konstan / Mantap",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈstedi/",
    sentence: "There was a steady upward trend in the number of tourists.",
    sentenceTranslation: "Terdapat tren kenaikan yang stabil pada jumlah wisatawan.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Level off",
    meaning: "Mendatar / Stabil setelah naik atau turun",
    partOfSpeech: "Verb",
    v1: "Level off",
    v2: "Leveled off",
    v3: "Leveled off",
    pronunciation: "/ˈlevl ɔːf/",
    sentence: "The population figures are projected to level off by 2030.",
    sentenceTranslation: "Angka populasi diproyeksikan akan mendatar pada tahun 2030.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Substantial",
    meaning: "Besar / Signifikan",
    partOfSpeech: "Adjective",
    pronunciation: "/səbˈstænʃl/",
    sentence: "A substantial amount of budget is allocated to research.",
    sentenceTranslation: "Sejumlah besar anggaran dialokasikan untuk penelitian.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Plateaubed",
    meaning: "Mencapai titik mendatar atau stabil",
    partOfSpeech: "Verb",
    v1: "Plateau",
    v2: "Plateaued",
    v3: "Plateaued",
    pronunciation: "/ˈplætəʊ/",
    sentence: "Inflation rate plateaued throughout the second half of the year.",
    sentenceTranslation: "Tingkat inflasi mendatar sepanjang paruh kedua tahun tersebut.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Marginal",
    meaning: "Sangat sedikit / Kecil",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈmɑːrdʒɪnl/",
    sentence: "The graph shows a marginal increase in unemployment rates.",
    sentenceTranslation: "Grafik tersebut menunjukkan peningkatan yang sangat sedikit dalam tingkat pengangguran.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Respectively",
    meaning: "Masing-masing",
    partOfSpeech: "Adverb",
    pronunciation: "/rɪˈspektɪvli/",
    sentence: "Sweden and Denmark scored 12% and 15% respectively.",
    sentenceTranslation: "Swedia dan Denmark masing-masing mencetak skor 12% dan 15%.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Predominant",
    meaning: "Utama / Mendominasi",
    partOfSpeech: "Adjective",
    pronunciation: "/prɪˈdɒmɪnənt/",
    sentence: "Coal remained the predominant energy source during the period.",
    sentenceTranslation: "Batu bara tetap menjadi sumber energi utama selama periode tersebut.",
    difficulty: "Hard",
    category: "IELTS"
  },

  // --- IELTS Writing Task 2 (Opinion, Discussion, Solutions Essays) ---
  {
    word: "Detrimental",
    meaning: "Merugikan / Merusak",
    partOfSpeech: "Adjective",
    pronunciation: "/ˌdetrɪˈmentl/",
    sentence: "Excessive screen time has a detrimental impact on child development.",
    sentenceTranslation: "Waktu layar yang berlebihan memiliki dampak merugikan pada perkembangan anak.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Ameliorate",
    meaning: "Memperbaiki / Meningkatkan kondisi",
    partOfSpeech: "Verb",
    v1: "Ameliorate",
    v2: "Ameliorated",
    v3: "Ameliorated",
    pronunciation: "/əˈmiːliəreɪt/",
    sentence: "Government policies should aim to ameliorate poor living conditions.",
    sentenceTranslation: "Kebijakan pemerintah harus bertujuan untuk memperbaiki kondisi hidup yang buruk.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Advocate",
    meaning: "Mendukung / Menganjurkan",
    partOfSpeech: "Verb",
    v1: "Advocate",
    v2: "Advocated",
    v3: "Advocated",
    pronunciation: "/ˈædvəkeɪt/",
    sentence: "Many psychologists advocate for shorter working hours.",
    sentenceTranslation: "Banyak psikolog mendukung jam kerja yang lebih pendek.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Exacerbate",
    meaning: "Memperburuk (masalah/penyakit)",
    partOfSpeech: "Verb",
    v1: "Exacerbate",
    v2: "Exacerbated",
    v3: "Exacerbated",
    pronunciation: "/ɪɡˈzæsərbeɪt/",
    sentence: "Global warming will exacerbate the frequency of natural disasters.",
    sentenceTranslation: "Pemanasan global akan memperburuk frekuensi bencana alam.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Feasible",
    meaning: "Layak / Mungkin dilakukan",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈfiːzəbl/",
    sentence: "It is feasible to transition entirely to renewable energy.",
    sentenceTranslation: "Sangat mungkin dilakukan transisi sepenuhnya ke energi terbarukan.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Pivotal",
    meaning: "Sangat penting / Kunci utama",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈpɪvətl/",
    sentence: "Education plays a pivotal role in reducing poverty rates.",
    sentenceTranslation: "Pendidikan memainkan peran yang sangat penting dalam mengurangi tingkat kemiskinan.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Ubiquitous",
    meaning: "Ada di mana-mana",
    partOfSpeech: "Adjective",
    pronunciation: "/juːˈbɪkwɪtəs/",
    sentence: "Smartphones have become ubiquitous in modern society.",
    sentenceTranslation: "Ponsel pintar telah menjadi ada di mana-mana di masyarakat modern.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Mitigate",
    meaning: "Meringankan / Mengurangi dampak negatif",
    partOfSpeech: "Verb",
    v1: "Mitigate",
    v2: "Mitigated",
    v3: "Mitigated",
    pronunciation: "/ˈmɪtɪɡeɪt/",
    sentence: "Measures must be implemented to mitigate traffic congestion.",
    sentenceTranslation: "Tindakan harus diterapkan untuk mengurangi kemacetan lalu lintas.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Inherent",
    meaning: "Melekat / Inheren",
    partOfSpeech: "Adjective",
    pronunciation: "/ɪnˈhɪərənt/",
    sentence: "There are inherent dangers in introducing autonomous cars.",
    sentenceTranslation: "Ada bahaya yang melekat dalam memperkenalkan mobil otonom.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Paradigm",
    meaning: "Paradigma / Pola / Model berpikir",
    partOfSpeech: "Noun",
    pronunciation: "/ˈpærədaɪm/",
    sentence: "Remote work represents a paradigm shift in career structures.",
    sentenceTranslation: "Kerja jarak jauh mewakili pergeseran paradigma dalam struktur karier.",
    difficulty: "Hard",
    category: "IELTS"
  },

  // --- IELTS Writing Task 1 (Process Diagram Vocabularies) ---
  {
    word: "Manufacture",
    meaning: "Membuat / Memproduksi (dalam skala besar)",
    partOfSpeech: "Verb",
    v1: "Manufacture",
    v2: "Manufactured",
    v3: "Manufactured",
    pronunciation: "/ˌmænjuˈfæktʃər/",
    sentence: "The factory uses advanced machinery to manufacture plastic bottles.",
    sentenceTranslation: "Pabrik tersebut menggunakan mesin canggih untuk memproduksi botol plastik.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Extract",
    meaning: "Mengekstrak / Mengambil / Mengeluarkan",
    partOfSpeech: "Verb",
    v1: "Extract",
    v2: "Extracted",
    v3: "Extracted",
    pronunciation: "/ɪkˈstrækt/",
    sentence: "Coal is extracted from deep underground mines.",
    sentenceTranslation: "Batu bara diekstrak dari tambang bawah tanah yang dalam.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Mix",
    meaning: "Mencampur / Mencampurkan",
    partOfSpeech: "Verb",
    v1: "Mix",
    v2: "Mixed",
    v3: "Mixed",
    pronunciation: "/mɪks/",
    sentence: "The cement is mixed with sand and water to create concrete.",
    sentenceTranslation: "Semen dicampur dengan pasir dan air untuk membuat beton.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Cut",
    meaning: "Memotong",
    partOfSpeech: "Verb",
    v1: "Cut",
    v2: "Cut",
    v3: "Cut",
    pronunciation: "/kʌt/",
    sentence: "The clay is cut into rectangular blocks by a wire cutter.",
    sentenceTranslation: "Tanah liat dipotong menjadi balok-balok persegi panjang menggunakan pemotong kawat.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Mould",
    meaning: "Mencetak / Membentuk",
    partOfSpeech: "Verb",
    v1: "Mould",
    v2: "Moulded",
    v3: "Moulded",
    pronunciation: "/məʊld/",
    sentence: "The molten plastic is moulded into the shape of a bottle.",
    sentenceTranslation: "Plastik cair dicetak menjadi bentuk botol.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Press",
    meaning: "Menekan / Mengepres",
    partOfSpeech: "Verb",
    v1: "Press",
    v2: "Pressed",
    v3: "Pressed",
    pronunciation: "/pres/",
    sentence: "The metal sheets are pressed together under high pressure.",
    sentenceTranslation: "Lembaran-lembaran logam ditekan bersama di bawah tekanan tinggi.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Glaze",
    meaning: "Melapisi kaca / Memberi lapisan mengkilap",
    partOfSpeech: "Verb",
    v1: "Glaze",
    v2: "Glazed",
    v3: "Glazed",
    pronunciation: "/ɡleɪz/",
    sentence: "The clay pots are glazed before being placed in the kiln.",
    sentenceTranslation: "Pot-pot tanah liat dilapisi glasir sebelum dimasukkan ke dalam kiln/tungku.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Fire",
    meaning: "Membakar (keramik/tanah liat di tungku)",
    partOfSpeech: "Verb",
    v1: "Fire",
    v2: "Fired",
    v3: "Fired",
    pronunciation: "/ˈfaɪər/",
    sentence: "The bricks are fired in a high-temperature kiln to harden them.",
    sentenceTranslation: "Batu bata dibakar di dalam tungku bersuhu tinggi untuk mengeraskannya.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Transport",
    meaning: "Mengangkut / Memindahkan / Mentransportasikan",
    partOfSpeech: "Verb",
    v1: "Transport",
    v2: "Transported",
    v3: "Transported",
    pronunciation: "/trænˈspɔːrt/",
    sentence: "The raw materials are transported to the factory by trucks.",
    sentenceTranslation: "Bahan mentah diangkut ke pabrik menggunakan truk.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Conveyor belt",
    meaning: "Ban berjalan / Konveyor",
    partOfSpeech: "Noun",
    pronunciation: "/kənˈveɪər belt/",
    sentence: "The packages move along the conveyor belt to the packaging department.",
    sentenceTranslation: "Paket-paket bergerak di sepanjang ban berjalan menuju departemen pengemasan.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Hydraulic press",
    meaning: "Mesin kempa hidrolik / Mesin penekan hidrolik",
    partOfSpeech: "Noun",
    pronunciation: "/haɪˈdrɔːlɪk pres/",
    sentence: "The pieces of clay are shaped into plates using a hydraulic press.",
    sentenceTranslation: "Potongan-potongan tanah liat dibentuk menjadi piring menggunakan mesin kempa hidrolik.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Flatten",
    meaning: "Meratakan / Membuat menjadi rata atau pipih",
    partOfSpeech: "Verb",
    v1: "Flatten",
    v2: "Flattened",
    v3: "Flattened",
    pronunciation: "/ˈflætn/",
    sentence: "The heavy roller is used to flatten the road surface.",
    sentenceTranslation: "Penggilas berat digunakan untuk meratakan permukaan jalan.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Illustrate",
    meaning: "Mengilustrasikan / Menjelaskan (biasanya dengan gambar atau grafik)",
    partOfSpeech: "Verb",
    v1: "Illustrate",
    v2: "Illustrated",
    v3: "Illustrated",
    pronunciation: "/ˈɪləstreɪt/",
    sentence: "The graph illustrates the changes in population over the last decade.",
    sentenceTranslation: "Grafik tersebut mengilustrasikan perubahan populasi selama dekade terakhir.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Consequence",
    meaning: "Konsekuensi / Akibat / Dampak",
    partOfSpeech: "Noun",
    pronunciation: "/ˈkɒnsɪkwəns/",
    sentence: "The rise in global temperature is a direct consequence of greenhouse gas emissions.",
    sentenceTranslation: "Kenaikan suhu global adalah konsekuensi langsung dari emisi gas rumah kaca.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Precipitation",
    meaning: "Presipitasi / Curah hujan",
    partOfSpeech: "Noun",
    pronunciation: "/prɪˌsɪpɪˈteɪʃn/",
    sentence: "The weather forecast predicts a high level of precipitation tomorrow.",
    sentenceTranslation: "Prakiraan cuaca memprediksi tingkat presipitasi yang tinggi besok.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Rural",
    meaning: "Pedesaan / Daerah pedalaman",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈrʊərəl/",
    sentence: "Many people choose to move from urban areas to rural areas for a quieter life.",
    sentenceTranslation: "Banyak orang memilih pindah dari daerah perkotaan ke daerah pedesaan untuk kehidupan yang lebih tenang.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Urban",
    meaning: "Perkotaan / Urban",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈɜːrbən/",
    sentence: "The city plan aims to increase green spaces in urban areas.",
    sentenceTranslation: "Rencana kota bertujuan untuk meningkatkan ruang hijau di daerah perkotaan.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Swelled",
    meaning: "Membengkak / Bertambah besar",
    partOfSpeech: "Verb",
    v1: "Swell",
    v2: "Swelled",
    v3: "Swelled / Swollen",
    pronunciation: "/sweld/",
    sentence: "The number of visitors swelled to a record high in August.",
    sentenceTranslation: "Jumlah pengunjung membengkak ke rekor tertinggi di bulan Agustus.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Unprecedented",
    meaning: "Belum pernah terjadi sebelumnya",
    partOfSpeech: "Adjective",
    pronunciation: "/ʌnˈpresɪdentɪd/",
    sentence: "The company experienced an unprecedented growth in sales last year.",
    sentenceTranslation: "Perusahaan mengalami pertumbuhan penjualan yang belum pernah terjadi sebelumnya tahun lalu.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Inundating",
    meaning: "Membanjiri / Melimpahi",
    partOfSpeech: "Verb",
    v1: "Inundate",
    v2: "Inundated",
    v3: "Inundated",
    pronunciation: "/ˈɪnʌndeɪtɪŋ/",
    sentence: "The media is inundating the public with reports of the incident.",
    sentenceTranslation: "Media membanjiri publik dengan laporan tentang insiden tersebut.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Depiction",
    meaning: "Penggambaran / Deskripsi",
    partOfSpeech: "Noun",
    pronunciation: "/dɪˈpɪkʃn/",
    sentence: "The novel offers a realistic depiction of life in the 19th century.",
    sentenceTranslation: "Novel tersebut menawarkan penggambaran realistis tentang kehidupan di abad ke-19.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Blatantly",
    meaning: "Secara terang-terangan / Secara mencolok",
    partOfSpeech: "Adverb",
    pronunciation: "/ˈbleɪtəntli/",
    sentence: "The company blatantly ignored the safety regulations.",
    sentenceTranslation: "Perusahaan tersebut secara terang-terangan mengabaikan peraturan keselamatan.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Residents",
    meaning: "Penduduk / Warga",
    partOfSpeech: "Noun",
    pronunciation: "/ˈrezɪdənts/",
    sentence: "Local residents are protesting against the construction of the new highway.",
    sentenceTranslation: "Penduduk setempat memprotes pembangunan jalan tol baru.",
    difficulty: "Easy",
    category: "IELTS"
  },
  {
    word: "Capitalise",
    meaning: "Memanfaatkan / Mengambil keuntungan dari situasi",
    partOfSpeech: "Verb",
    v1: "Capitalise",
    v2: "Capitalised",
    v3: "Capitalised",
    pronunciation: "/ˈkæpɪtəlaɪz/",
    sentence: "We must capitalise on this opportunity to expand our market share.",
    sentenceTranslation: "Kita harus memanfaatkan kesempatan ini untuk memperluas pangsa pasar kita.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Exaggerated",
    meaning: "Berlebihan / Dilebih-lebihkan",
    partOfSpeech: "Adjective",
    pronunciation: "/ɪɡˈzædʒəreɪtɪd/",
    sentence: "The media reports about the storm were highly exaggerated.",
    sentenceTranslation: "Laporan media tentang badai tersebut sangat dilebih-lebihkan.",
    difficulty: "Medium",
    category: "IELTS"
  },
  {
    word: "Garner",
    meaning: "Mengumpulkan / Memperoleh (dukungan/informasi)",
    partOfSpeech: "Verb",
    v1: "Garner",
    v2: "Garnered",
    v3: "Garnered",
    pronunciation: "/ˈɡɑːrnər/",
    sentence: "The proposal failed to garner enough support from the committee.",
    sentenceTranslation: "Proposal tersebut gagal memperoleh cukup dukungan dari komite.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Fabricating",
    meaning: "Membuat-buat / Merekayasa (kebohongan/dokumen)",
    partOfSpeech: "Verb",
    v1: "Fabricate",
    v2: "Fabricated",
    v3: "Fabricated",
    pronunciation: "/ˈfæbrɪkeɪtɪŋ/",
    sentence: "He was accused of fabricating evidence to win the lawsuit.",
    sentenceTranslation: "Dia dituduh merekayasa barang bukti untuk memenangkan gugatan.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Bogus",
    meaning: "Palsu / Rekayasa",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈbəʊɡəs/",
    sentence: "The police arrested the man for using a bogus passport.",
    sentenceTranslation: "Polisi menangkap pria tersebut karena menggunakan paspor palsu.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Looming",
    meaning: "Mengancam / Mendekat (biasanya masalah/peristiwa buruk)",
    partOfSpeech: "Adjective",
    pronunciation: "/ˈluːmɪŋ/",
    sentence: "The government faces a looming economic crisis.",
    sentenceTranslation: "Pemerintah menghadapi krisis ekonomi yang mengancam.",
    difficulty: "Hard",
    category: "IELTS"
  },
  {
    word: "Sophisticated",
    meaning: "Canggih / Sangat kompleks",
    partOfSpeech: "Adjective",
    pronunciation: "/səˈfɪstɪkeɪtɪd/",
    sentence: "The security system uses highly sophisticated facial recognition software.",
    sentenceTranslation: "Sistem keamanan menggunakan perangkat lunak pengenalan wajah yang sangat canggih.",
    difficulty: "Medium",
    category: "IELTS"
  }
];



async function main() {
  console.log("Replacing database vocabularies with IELTS Writing vocabulary...");
  
  await prisma.vocabulary.deleteMany({});
  await prisma.statistics.deleteMany({});

  for (const item of vocabData) {
    await prisma.vocabulary.create({
      data: item
    });
  }

  await prisma.statistics.create({
    data: {
      id: 1,
      wordsLearned: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      currentStreak: 0,
      longestStreak: 0
    }
  });

  console.log(`Database updated successfully with ${vocabData.length} IELTS Writing vocabularies!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
