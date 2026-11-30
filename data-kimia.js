// DATA KISI-KISI & SOAL KIMIA KELAS XI (PAS GANJIL 2026/2027)
const KIMIA_SUMMARY = {
  title: "Ringkasan Kilat Kimia Kelas XI (PAS Ganjil)",
  sections: [
    {
      category: "1. Ikatan Kimia",
      points: [
        "**Ikatan ion**: serah terima elektron antara **logam** (golongan IA, IIA) dan **nonlogam** (VIIA, VIA). Logam menjadi kation (+), nonlogam menjadi anion (−). Contoh: Mg (2 8 2) + Cl (2 8 7) → MgCl₂.",
        "**Ikatan kovalen**: pemakaian bersama pasangan elektron antara **nonlogam dengan nonlogam**. Aturan oktet: 8 elektron valensi (duplet untuk H).",
        "**Kovalen koordinasi**: pasangan elektron ikatan berasal dari **satu atom saja** (atom donor yang punya PEB). Atom penerima harus kekurangan elektron / punya orbital kosong.",
        "  • Contoh: NH₄⁺ (NH₃ + H⁺), H₃O⁺ (H₂O + H⁺), SO₃, NH₃BF₃.",
        "**Sifat senyawa ion**: titik leleh & titik didih **tinggi**, padatan tidak menghantarkan listrik, **lelehan/larutan menghantarkan**, rapuh.",
        "**Sifat senyawa kovalen**: titik leleh & titik didih **rendah**, umumnya tidak menghantarkan listrik (kecuali yang terionisasi dalam air, mis. HCl).",
        "**Konfigurasi elektron ion**: kation melepas elektron, jumlah elektron = Z − muatan. Anion menerima elektron, jumlah elektron = Z + muatan. Contoh: ion X²⁻ dengan 18 elektron → Z = 16."
      ]
    },
    {
      category: "2. Persamaan Reaksi & Konsep Mol",
      points: [
        "**Menyetarakan reaksi**: jumlah tiap atom di kiri = di kanan. Mulai dari atom yang muncul paling sedikit, atom O/H terakhir. **Koefisien = perbandingan mol = perbandingan volume gas** (suhu & tekanan sama).",
        "**Konsep mol**: 1 mol = 6,02 × 10²³ partikel.",
        "  • mol = massa / Mr  •  mol = partikel / 6,02×10²³",
        "  • Volume gas **STP (0 °C, 1 atm)**: V = mol × 22,4 L.  **RTP (25 °C, 1 atm)**: V = mol × 24 L.",
        "**Hukum Avogadro**: pada P dan T sama, volume gas sebanding dengan jumlah molekulnya. V₁/V₂ = n₁/n₂.",
        "**Mr senyawa hidrat**: Mr garam anhidrat + x · Mr H₂O (Mr H₂O = 18). Contoh: CuSO₄·5H₂O = 159,5 + 90 = 249,5.",
        "**Menentukan x (air kristal)**: hitung mol garam anhidrat sisa pemanasan dan mol air yang hilang (selisih massa), lalu x = mol air / mol garam."
      ]
    },
    {
      category: "3. Stoikiometri & Pereaksi Pembatas",
      points: [
        "**Langkah umum**: (1) setarakan reaksi, (2) ubah data zat yang diketahui menjadi mol, (3) bandingkan dengan **koefisien**, (4) ubah mol zat yang ditanya menjadi massa / volume.",
        "**Menentukan Ar logam**: dari mol H₂ dan perbandingan koefisien, cari mol logam, lalu Ar = massa / mol.",
        "**Pereaksi pembatas** = pereaksi yang **habis lebih dulu**. Cara: bagi mol tiap pereaksi dengan koefisiennya; **hasil bagi terkecil** adalah pereaksi pembatas.",
        "  • Jumlah produk dan sisa pereaksi **selalu dihitung dari pereaksi pembatas**."
      ]
    },
    {
      category: "4. Termokimia",
      points: [
        "**Eksoterm**: sistem **melepas** kalor ke lingkungan, suhu lingkungan naik, ΔH < 0 (negatif). Contoh: pembakaran, respirasi, netralisasi, pelarutan NaOH.",
        "**Endoterm**: sistem **menyerap** kalor dari lingkungan, suhu lingkungan turun, ΔH > 0 (positif). Contoh: fotosintesis, pelarutan KNO₃ / NH₄NO₃, penguraian CaCO₃, cold pack.",
        "**Diagram tingkat energi**: produk lebih tinggi dari pereaksi → endoterm. Produk lebih rendah → eksoterm. ΔH = H produk − H pereaksi.",
        "**Persamaan termokimia**: ΔH berlaku sesuai koefisien reaksi (per mol seperti yang tertulis). Jika koefisien dikali n, ΔH dikali n. Jika reaksi dibalik, tanda ΔH dibalik.",
        "**Hukum Hess**: ΔH reaksi hanya bergantung pada keadaan awal dan akhir. Jumlahkan persamaan yang diketahui (balik / kalikan bila perlu) sampai menjadi reaksi target.",
        "**Energi ikatan**: ΔH = Σ energi ikatan **pereaksi** (diputus) − Σ energi ikatan **produk** (dibentuk).",
        "**Entalpi pembentukan standar (ΔHf°)**: ΔH reaksi = Σ ΔHf° produk − Σ ΔHf° pereaksi (dikali koefisien).",
        "**Kalor reaksi**: q = mol × |ΔH| (per mol zat yang diketahui, sesuaikan dengan koefisien persamaan termokimia)."
      ]
    },
    {
      category: "5. Laju Reaksi",
      points: [
        "**Laju reaksi** = perubahan konsentrasi pereaksi (berkurang) atau produk (bertambah) per satuan waktu. v = −Δ[pereaksi]/Δt = +Δ[produk]/Δt. Satuan: M/s.",
        "  • Perbandingan laju tiap zat = perbandingan koefisiennya.",
        "**Faktor yang mempercepat reaksi**: konsentrasi lebih besar, suhu lebih tinggi, luas permukaan lebih besar (serbuk > keping), dan katalis.",
        "  • Pada data percobaan, bandingkan dua percobaan yang **hanya berbeda satu variabel**.",
        "**Katalis**: mempercepat reaksi dengan **menurunkan energi aktivasi** (Ea), tidak ikut habis bereaksi, dan **tidak mengubah ΔH**.",
        "**Persamaan laju**: v = k[A]ˣ[B]ʸ. Orde ditentukan dari **data eksperimen**, bukan dari koefisien.",
        "  • Jika [A] naik 2× dan laju naik 4× → orde 2. Naik 2× dan laju naik 2× → orde 1. Laju tetap → orde 0.",
        "  • Orde total = x + y."
      ]
    },
    {
      category: "6. Kesetimbangan Kimia",
      points: [
        "**Kesetimbangan dinamis**: laju reaksi maju = laju reaksi balik; konsentrasi zat tetap (bukan berhenti bereaksi).",
        "**Asas Le Chatelier**: jika kesetimbangan diganggu, sistem bergeser untuk **mengurangi gangguan**.",
        "  • [Zat] ditambah → geser ke sisi lawan. Suhu naik → geser ke arah endoterm.",
        "  • Tekanan naik (volume turun) → geser ke sisi dengan **jumlah mol gas lebih kecil**. Jika jumlah mol gas sama, tidak bergeser.",
        "  • **Katalis tidak menggeser kesetimbangan**, hanya mempercepat tercapainya kesetimbangan.",
        "**Tetapan kesetimbangan (Kc)** = [produk] pangkat koefisien / [pereaksi] pangkat koefisien. Gunakan **konsentrasi (M = mol/volume)**. Zat padat dan cairan murni tidak dimasukkan."
      ]
    }
  ]
};

const KIMIA_QUESTIONS = [
  {
    id: 1, category: "Ikatan Kimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan rumus senyawa dan jenis ikatan dari nomor atom dua unsur",
    stimulus: "Unsur X memiliki nomor atom 12 dan unsur Y memiliki nomor atom 17.",
    question: "Rumus senyawa dan jenis ikatan yang terbentuk antara X dan Y adalah...",
    options: [
      { key: "A", text: "XY, ikatan ion" },
      { key: "B", text: "XY₂, ikatan ion" },
      { key: "C", text: "X₂Y, ikatan kovalen" },
      { key: "D", text: "XY₂, ikatan kovalen" }
    ],
    answer: "B",
    explanation: "X (Z = 12) = 2 8 2, melepas 2 elektron menjadi X²⁺ (logam). Y (Z = 17) = 2 8 7, menerima 1 elektron menjadi Y⁻ (nonlogam). Agar netral dibutuhkan 1 X²⁺ dan 2 Y⁻ → XY₂. Ikatan antara logam dan nonlogam adalah ikatan ion."
  },
  {
    id: 2, category: "Ikatan Kimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan ikatan kovalen koordinasi dari struktur Lewis",
    stimulus: "Struktur Lewis H₂O memperlihatkan atom O memiliki 2 pasang elektron bebas (PEB), sedangkan ion H⁺ tidak memiliki elektron sama sekali (orbital kosong).",
    question: "Berdasarkan struktur Lewis tersebut, spesi yang mengandung ikatan kovalen koordinasi adalah...",
    options: [
      { key: "A", text: "CH₄" },
      { key: "B", text: "H₃O⁺" },
      { key: "C", text: "HCl" },
      { key: "D", text: "H₂O" }
    ],
    answer: "B",
    explanation: "Pada H₃O⁺, satu PEB milik atom O dipakai bersama dengan H⁺ yang tidak punya elektron. Pasangan elektron ikatan berasal dari satu atom (O) saja, sehingga terbentuk ikatan kovalen koordinasi."
  },
  {
    id: 3, category: "Ikatan Kimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan jenis ikatan dari tabel titik leleh dan daya hantar listrik",
    stimulus: "Data sifat dua senyawa:\n\n| Senyawa | Titik leleh | Daya hantar padatan | Daya hantar lelehan |\n| :--- | :---: | :---: | :---: |\n| P | 801 °C | Tidak menghantar | Menghantar |\n| Q | −114 °C | Tidak menghantar | Tidak menghantar |",
    question: "Jenis ikatan yang terdapat pada senyawa P dan Q berturut-turut adalah...",
    options: [
      { key: "A", text: "Kovalen dan ion" },
      { key: "B", text: "Ion dan ion" },
      { key: "C", text: "Ion dan kovalen" },
      { key: "D", text: "Kovalen dan kovalen" }
    ],
    answer: "C",
    explanation: "P: titik leleh tinggi, lelehannya menghantarkan listrik (ada ion bebas) → senyawa ion. Q: titik leleh sangat rendah dan lelehannya tidak menghantarkan listrik (tidak ada ion) → senyawa kovalen."
  },
  {
    id: 4, category: "Ikatan Kimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan nomor atom unsur dari konfigurasi elektron ion",
    stimulus: "Ion X²⁻ memiliki konfigurasi elektron 2 8 8.",
    question: "Nomor atom unsur X adalah...",
    options: [
      { key: "A", text: "14" },
      { key: "B", text: "16" },
      { key: "C", text: "18" },
      { key: "D", text: "20" }
    ],
    answer: "B",
    explanation: "Konfigurasi 2 8 8 = 18 elektron. Ion X²⁻ telah menerima 2 elektron, sehingga atom netral X memiliki 18 − 2 = 16 elektron. Nomor atom = jumlah proton = 16."
  },
  {
    id: 5, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan perbandingan koefisien pada reaksi pembakaran etanol",
    stimulus: "Etanol (C₂H₅OH) dibakar sempurna dengan gas oksigen menghasilkan gas karbon dioksida dan uap air.",
    question: "Perbandingan koefisien C₂H₅OH : O₂ : CO₂ : H₂O pada persamaan reaksi setara adalah...",
    options: [
      { key: "A", text: "1 : 2 : 2 : 3" },
      { key: "B", text: "1 : 3 : 2 : 3" },
      { key: "C", text: "2 : 3 : 4 : 6" },
      { key: "D", text: "1 : 3 : 3 : 2" }
    ],
    answer: "B",
    explanation: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. C: 2 = 2, H: 6 = 6, O: 1 + 6 = 4 + 3 = 7. Perbandingan koefisien = 1 : 3 : 2 : 3."
  },
  {
    id: 6, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan koefisien zat hasil reaksi pada penyetaraan reaksi",
    stimulus: "Persamaan reaksi (belum setara):\nAl + H₂SO₄ → Al₂(SO₄)₃ + H₂",
    question: "Setelah disetarakan, koefisien reaksi H₂ adalah...",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" }
    ],
    answer: "C",
    explanation: "Reaksi setara: 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂. Al₂(SO₄)₃ butuh 3 SO₄, maka H₂SO₄ = 3, sehingga H = 6 dan H₂ = 3."
  },
  {
    id: 7, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan jumlah atom gas lain pada kondisi yang sama (Hukum Avogadro)",
    stimulus: "Pada suhu dan tekanan tertentu, 4 L gas CH₄ mengandung 3,01 × 10²² molekul.",
    question: "Pada suhu dan tekanan yang sama, jumlah atom dalam 6 L gas NH₃ adalah...",
    options: [
      { key: "A", text: "4,515 × 10²² atom" },
      { key: "B", text: "9,03 × 10²² atom" },
      { key: "C", text: "1,806 × 10²³ atom" },
      { key: "D", text: "2,709 × 10²³ atom" }
    ],
    answer: "C",
    explanation: "Volume sebanding dengan jumlah molekul: molekul NH₃ = 6/4 × 3,01 × 10²² = 4,515 × 10²². Setiap molekul NH₃ terdiri dari 4 atom (1 N + 3 H), jadi jumlah atom = 4 × 4,515 × 10²² = 1,806 × 10²³ atom."
  },
  {
    id: 8, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menghitung Mr garam hidrat",
    stimulus: "Garam terusi memiliki rumus kimia CuSO₄·5H₂O. (Ar H = 1; O = 16; S = 32; Cu = 63,5)",
    question: "Massa molekul relatif (Mr) garam tersebut adalah...",
    options: [
      { key: "A", text: "159,5" },
      { key: "B", text: "177,5" },
      { key: "C", text: "249,5" },
      { key: "D", text: "339,5" }
    ],
    answer: "C",
    explanation: "Mr CuSO₄ = 63,5 + 32 + 4(16) = 159,5. Mr 5H₂O = 5 × 18 = 90. Mr CuSO₄·5H₂O = 159,5 + 90 = 249,5."
  },
  {
    id: 9, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung volume gas CO₂ dari massa es kering",
    stimulus: "Es kering adalah CO₂ padat yang menyublim menjadi gas CO₂. Sebanyak 66 gram es kering menyublim seluruhnya. (Ar C = 12; O = 16)",
    question: "Volume gas CO₂ yang dihasilkan pada keadaan standar (STP) adalah...",
    options: [
      { key: "A", text: "22,4 L" },
      { key: "B", text: "33,6 L" },
      { key: "C", text: "44,8 L" },
      { key: "D", text: "67,2 L" }
    ],
    answer: "B",
    explanation: "Mr CO₂ = 44. mol = 66/44 = 1,5 mol. Volume STP = 1,5 × 22,4 = 33,6 L."
  },
  {
    id: 10, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan Mr gas dari data massa dan volume gas pembanding",
    stimulus: "Pada suhu dan tekanan yang sama:\n• 2 L gas X memiliki massa 14 gram\n• 1 L gas O₂ memiliki massa 4 gram\n(Ar O = 16)",
    question: "Massa molekul relatif (Mr) gas X adalah...",
    options: [
      { key: "A", text: "14" },
      { key: "B", text: "28" },
      { key: "C", text: "56" },
      { key: "D", text: "112" }
    ],
    answer: "C",
    explanation: "Pada P dan T sama, perbandingan mol = perbandingan volume. mol O₂ = 4/32 = 0,125 mol (1 L), maka 2 L gas X = 0,25 mol. Mr X = 14 / 0,25 = 56."
  },
  {
    id: 11, category: "Persamaan Reaksi & Mol", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan nilai x pada rumus senyawa hidrat dari data pemanasan",
    stimulus: "Sebanyak 24,6 gram kristal MgSO₄·xH₂O dipanaskan hingga semua air kristalnya menguap. Massa padatan MgSO₄ yang tersisa adalah 12 gram. (Ar H = 1; O = 16; Mg = 24; S = 32)",
    question: "Nilai x pada rumus hidrat tersebut adalah...",
    options: [
      { key: "A", text: "3" },
      { key: "B", text: "5" },
      { key: "C", text: "7" },
      { key: "D", text: "10" }
    ],
    answer: "C",
    explanation: "Mr MgSO₄ = 120, mol = 12/120 = 0,1 mol. Massa air = 24,6 − 12 = 12,6 g, mol air = 12,6/18 = 0,7 mol. x = 0,7 / 0,1 = 7."
  },
  {
    id: 12, category: "Stoikiometri", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung massa pereaksi dari massa produk",
    stimulus: "Logam magnesium dibakar menurut persamaan reaksi:\n2Mg + O₂ → 2MgO\n(Ar Mg = 24; O = 16)",
    question: "Massa magnesium yang diperlukan untuk menghasilkan 20 gram MgO adalah...",
    options: [
      { key: "A", text: "6 gram" },
      { key: "B", text: "12 gram" },
      { key: "C", text: "24 gram" },
      { key: "D", text: "40 gram" }
    ],
    answer: "B",
    explanation: "Mr MgO = 40, mol MgO = 20/40 = 0,5 mol. Perbandingan koefisien Mg : MgO = 2 : 2, maka mol Mg = 0,5 mol. Massa Mg = 0,5 × 24 = 12 gram."
  },
  {
    id: 13, category: "Stoikiometri", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan volume gas NH₃ dari persamaan reaksi",
    stimulus: "Amonia dibuat dengan proses Haber:\nN₂(g) + 3H₂(g) → 2NH₃(g)\nSebanyak 14 gram gas N₂ direaksikan dengan gas H₂ berlebih. (Ar N = 14)",
    question: "Volume gas NH₃ yang terbentuk pada keadaan standar (STP) adalah...",
    options: [
      { key: "A", text: "11,2 L" },
      { key: "B", text: "22,4 L" },
      { key: "C", text: "33,6 L" },
      { key: "D", text: "44,8 L" }
    ],
    answer: "B",
    explanation: "mol N₂ = 14/28 = 0,5 mol. Perbandingan N₂ : NH₃ = 1 : 2, maka mol NH₃ = 1 mol. Volume STP = 1 × 22,4 = 22,4 L."
  },
  {
    id: 14, category: "Stoikiometri", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan Ar logam dari massa logam dan mol gas hidrogen",
    stimulus: "Sebanyak 6,5 gram logam L (bervalensi 2) bereaksi dengan larutan HCl berlebih:\nL + 2HCl → LCl₂ + H₂\nGas H₂ yang dihasilkan sebanyak 0,1 mol.",
    question: "Massa atom relatif (Ar) logam L adalah...",
    options: [
      { key: "A", text: "32,5" },
      { key: "B", text: "65" },
      { key: "C", text: "130" },
      { key: "D", text: "6,5" }
    ],
    answer: "B",
    explanation: "Perbandingan koefisien L : H₂ = 1 : 1, maka mol L = 0,1 mol. Ar L = massa / mol = 6,5 / 0,1 = 65."
  },
  {
    id: 15, category: "Stoikiometri", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan pereaksi pembatas dan zat sisa dari jumlah mol pereaksi",
    stimulus: "Sebanyak 2 mol gas N₂ direaksikan dengan 3 mol gas H₂ menurut reaksi:\nN₂(g) + 3H₂(g) → 2NH₃(g)",
    question: "Pereaksi pembatas dan zat yang tersisa setelah reaksi adalah...",
    options: [
      { key: "A", text: "N₂ sebagai pembatas, sisa H₂ 3 mol" },
      { key: "B", text: "H₂ sebagai pembatas, sisa N₂ 1 mol" },
      { key: "C", text: "H₂ sebagai pembatas, sisa N₂ 0,5 mol" },
      { key: "D", text: "Keduanya habis bereaksi" }
    ],
    answer: "B",
    explanation: "Bagi mol dengan koefisien: N₂ = 2/1 = 2 dan H₂ = 3/3 = 1. Hasil bagi terkecil adalah H₂, jadi H₂ pereaksi pembatas. 3 mol H₂ bereaksi dengan 1 mol N₂, sehingga N₂ tersisa 2 − 1 = 1 mol."
  },
  {
    id: 16, category: "Stoikiometri", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan massa CO₂ yang terbentuk pada pembakaran metana dengan pereaksi pembatas",
    stimulus: "Sebanyak 16 gram CH₄ dibakar dengan 48 gram O₂:\nCH₄ + 2O₂ → CO₂ + 2H₂O\n(Ar H = 1; C = 12; O = 16)",
    question: "Massa CO₂ yang terbentuk adalah...",
    options: [
      { key: "A", text: "22 gram" },
      { key: "B", text: "33 gram" },
      { key: "C", text: "44 gram" },
      { key: "D", text: "66 gram" }
    ],
    answer: "B",
    explanation: "mol CH₄ = 16/16 = 1 mol; mol O₂ = 48/32 = 1,5 mol. Perbandingan: CH₄ = 1/1 = 1, O₂ = 1,5/2 = 0,75. O₂ adalah pereaksi pembatas. mol CO₂ = ½ × 1,5 = 0,75 mol. Massa CO₂ = 0,75 × 44 = 33 gram."
  },
  {
    id: 17, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan jenis reaksi dari perubahan suhu saat KNO₃ dilarutkan",
    stimulus: "Sebanyak 1 sendok KNO₃ dilarutkan dalam gelas berisi air bersuhu 28 °C. Setelah diaduk, termometer menunjukkan suhu air turun menjadi 22 °C.",
    question: "Peristiwa tersebut merupakan reaksi...",
    options: [
      { key: "A", text: "Eksoterm, kalor berpindah dari sistem ke lingkungan" },
      { key: "B", text: "Eksoterm, kalor berpindah dari lingkungan ke sistem" },
      { key: "C", text: "Endoterm, kalor berpindah dari lingkungan ke sistem" },
      { key: "D", text: "Endoterm, kalor berpindah dari sistem ke lingkungan" }
    ],
    answer: "C",
    explanation: "Suhu lingkungan (air) turun karena sistem (KNO₃ yang melarut) menyerap kalor dari lingkungan. Ini ciri reaksi endoterm dengan ΔH positif."
  },
  {
    id: 18, category: "Termokimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan jenis reaksi dan tanda ΔH dari diagram tingkat energi",
    stimulus: "Diagram tingkat energi suatu reaksi menunjukkan:\n\n| Keadaan | Entalpi (kJ) |\n| :--- | :---: |\n| Pereaksi | −200 |\n| Produk | −120 |",
    question: "Jenis reaksi dan perubahan entalpi (ΔH) reaksi tersebut adalah...",
    options: [
      { key: "A", text: "Eksoterm, ΔH = −80 kJ" },
      { key: "B", text: "Eksoterm, ΔH = +80 kJ" },
      { key: "C", text: "Endoterm, ΔH = +80 kJ" },
      { key: "D", text: "Endoterm, ΔH = −80 kJ" }
    ],
    answer: "C",
    explanation: "ΔH = H produk − H pereaksi = (−120) − (−200) = +80 kJ. Produk berada pada tingkat energi lebih tinggi dari pereaksi, sehingga reaksi menyerap kalor (endoterm) dan ΔH bertanda positif."
  },
  {
    id: 19, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi peristiwa endoterm dari fenomena yang disajikan",
    stimulus: "Perhatikan beberapa peristiwa berikut dalam kehidupan sehari-hari.",
    question: "Peristiwa yang termasuk reaksi endoterm adalah...",
    options: [
      { key: "A", text: "Pembakaran kertas" },
      { key: "B", text: "Fotosintesis pada daun" },
      { key: "C", text: "Respirasi pada sel" },
      { key: "D", text: "Pembentukan embun pada pagi hari" }
    ],
    answer: "B",
    explanation: "Fotosintesis membutuhkan energi cahaya matahari (menyerap energi) sehingga tergolong endoterm. Pembakaran dan respirasi melepas kalor (eksoterm), begitu pula pengembunan yang melepas kalor."
  },
  {
    id: 20, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menafsirkan makna perubahan entalpi pada persamaan termokimia",
    stimulus: "Persamaan termokimia pembakaran benzena:\nC₆H₆(l) + 15/2 O₂(g) → 6CO₂(g) + 3H₂O(l)    ΔH = −3.267 kJ",
    question: "Makna dari perubahan entalpi reaksi tersebut adalah...",
    options: [
      { key: "A", text: "Pembakaran 1 mol benzena melepaskan kalor 3.267 kJ" },
      { key: "B", text: "Pembakaran 1 mol benzena menyerap kalor 3.267 kJ" },
      { key: "C", text: "Pembentukan 1 mol CO₂ melepaskan kalor 3.267 kJ" },
      { key: "D", text: "Pembakaran 78 gram benzena menyerap kalor 3.267 kJ" }
    ],
    answer: "A",
    explanation: "ΔH negatif berarti reaksi eksoterm (melepas kalor). Koefisien benzena = 1, sehingga pembakaran 1 mol C₆H₆ melepaskan kalor sebesar 3.267 kJ."
  },
  {
    id: 21, category: "Termokimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menghitung ΔH reaksi target menggunakan Hukum Hess",
    stimulus: "Diketahui:\n(1) C(s) + O₂(g) → CO₂(g)    ΔH = −394 kJ\n(2) H₂(g) + ½O₂(g) → H₂O(l)    ΔH = −286 kJ\n(3) CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)    ΔH = −890 kJ",
    question: "Perubahan entalpi untuk reaksi C(s) + 2H₂(g) → CH₄(g) adalah...",
    options: [
      { key: "A", text: "−76 kJ" },
      { key: "B", text: "+76 kJ" },
      { key: "C", text: "−1.856 kJ" },
      { key: "D", text: "+1.856 kJ" }
    ],
    answer: "A",
    explanation: "Reaksi (1) tetap: −394. Reaksi (2) dikali 2: −572. Reaksi (3) dibalik: +890. Jumlah: −394 − 572 + 890 = −76 kJ."
  },
  {
    id: 22, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung ΔH berdasarkan data energi ikatan",
    stimulus: "Data energi ikatan rata-rata:\n\n| Ikatan | Energi (kJ/mol) |\n| :--- | :---: |\n| H–H | 436 |\n| Cl–Cl | 243 |\n| H–Cl | 432 |\n\nReaksi: H₂(g) + Cl₂(g) → 2HCl(g)",
    question: "Perubahan entalpi reaksi tersebut adalah...",
    options: [
      { key: "A", text: "+185 kJ" },
      { key: "B", text: "−185 kJ" },
      { key: "C", text: "−679 kJ" },
      { key: "D", text: "−864 kJ" }
    ],
    answer: "B",
    explanation: "ΔH = Σ energi ikatan pereaksi − Σ energi ikatan produk = (436 + 243) − (2 × 432) = 679 − 864 = −185 kJ."
  },
  {
    id: 23, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung entalpi pembakaran metana dari data entalpi pembentukan standar",
    stimulus: "Data ΔHf° (kJ/mol): CH₄(g) = −75; CO₂(g) = −394; H₂O(l) = −286.\nReaksi pembakaran: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)",
    question: "Entalpi pembakaran metana adalah...",
    options: [
      { key: "A", text: "−1.041 kJ/mol" },
      { key: "B", text: "−891 kJ/mol" },
      { key: "C", text: "−605 kJ/mol" },
      { key: "D", text: "+891 kJ/mol" }
    ],
    answer: "B",
    explanation: "ΔH = Σ ΔHf° produk − Σ ΔHf° pereaksi = [(−394) + 2(−286)] − [(−75) + 0] = −966 + 75 = −891 kJ/mol. (ΔHf° O₂ = 0 karena unsur bebas.)"
  },
  {
    id: 24, category: "Termokimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menghitung kalor yang dilepaskan pada penguraian NO berdasarkan persamaan termokimia",
    stimulus: "Persamaan termokimia penguraian gas NO:\n2NO(g) → N₂(g) + O₂(g)    ΔH = −180 kJ\n(Ar N = 14; O = 16)",
    question: "Kalor yang dilepaskan pada penguraian 30 gram NO adalah...",
    options: [
      { key: "A", text: "45 kJ" },
      { key: "B", text: "90 kJ" },
      { key: "C", text: "180 kJ" },
      { key: "D", text: "360 kJ" }
    ],
    answer: "B",
    explanation: "Mr NO = 30, mol NO = 30/30 = 1 mol. ΔH = −180 kJ untuk 2 mol NO, maka untuk 1 mol NO kalor yang dilepaskan = 180/2 = 90 kJ."
  },
  {
    id: 25, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi reaksi endoterm dalam kehidupan sehari-hari",
    stimulus: "Beberapa contoh peristiwa dalam industri dan rumah tangga.",
    question: "Peristiwa yang termasuk reaksi endoterm adalah...",
    options: [
      { key: "A", text: "Pembakaran minyak tanah pada kompor" },
      { key: "B", text: "Penguraian batu kapur (CaCO₃) menjadi kapur tohor (CaO) pada pembuatan semen" },
      { key: "C", text: "Reaksi kapur tohor dengan air pada pemadaman kapur" },
      { key: "D", text: "Pembakaran gas alam pada pembangkit listrik" }
    ],
    answer: "B",
    explanation: "Penguraian CaCO₃ membutuhkan pemanasan terus-menerus (menyerap kalor) sehingga bersifat endoterm. Pembakaran bahan bakar dan reaksi CaO dengan air melepas kalor (eksoterm)."
  },
  {
    id: 26, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan percobaan dengan laju paling cepat dari data reaksi FeS dengan HCl",
    stimulus: "Data percobaan reaksi 2 gram FeS dengan larutan HCl:\n\n| Percobaan | Bentuk FeS | [HCl] | Suhu |\n| :---: | :--- | :---: | :---: |\n| 1 | Keping | 1 M | 25 °C |\n| 2 | Serbuk | 1 M | 25 °C |\n| 3 | Keping | 2 M | 40 °C |\n| 4 | Serbuk | 2 M | 40 °C |",
    question: "Reaksi yang berlangsung paling cepat terjadi pada percobaan nomor...",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" }
    ],
    answer: "D",
    explanation: "Percobaan 4 memiliki luas permukaan terbesar (serbuk), konsentrasi tertinggi (2 M), dan suhu tertinggi (40 °C). Ketiga faktor tersebut sama-sama mempercepat reaksi."
  },
  {
    id: 27, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan faktor yang memengaruhi laju dari data percobaan CaCO₃ dengan HCl",
    stimulus: "Reaksi CaCO₃ dengan larutan HCl 0,1 M pada suhu 25 °C:\n\n| Percobaan | Bentuk CaCO₃ (1 g) | Waktu gas terbentuk |\n| :---: | :--- | :---: |\n| 1 | Keping | 120 detik |\n| 2 | Serbuk | 40 detik |",
    question: "Faktor yang memengaruhi laju reaksi berdasarkan data percobaan 1 dan 2 adalah...",
    options: [
      { key: "A", text: "Konsentrasi HCl" },
      { key: "B", text: "Suhu reaksi" },
      { key: "C", text: "Luas permukaan bidang sentuh" },
      { key: "D", text: "Penambahan katalis" }
    ],
    answer: "C",
    explanation: "Kedua percobaan hanya berbeda pada bentuk CaCO₃ (keping vs serbuk). Serbuk memiliki luas permukaan lebih besar sehingga tumbukan lebih banyak dan reaksi lebih cepat."
  },
  {
    id: 28, category: "Laju Reaksi", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan hubungan katalis dengan energi aktivasi",
    stimulus: "Dalam industri, katalis banyak digunakan untuk mempercepat reaksi, misalnya V₂O₅ pada pembuatan asam sulfat.",
    question: "Pernyataan yang benar tentang peran katalis adalah...",
    options: [
      { key: "A", text: "Menaikkan energi aktivasi dan mengubah ΔH reaksi" },
      { key: "B", text: "Menurunkan energi aktivasi tanpa mengubah ΔH reaksi" },
      { key: "C", text: "Menurunkan energi aktivasi dan menjadi produk reaksi" },
      { key: "D", text: "Menaikkan suhu reaksi sehingga tumbukan lebih banyak" }
    ],
    answer: "B",
    explanation: "Katalis menyediakan jalur reaksi dengan energi aktivasi lebih rendah sehingga reaksi lebih cepat. Katalis tidak ikut habis bereaksi dan tidak mengubah ΔH."
  },
  {
    id: 29, category: "Laju Reaksi", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan pengertian laju pembentukan produk",
    stimulus: "Pada reaksi:\nN₂(g) + 3H₂(g) → 2NH₃(g)",
    question: "Laju pembentukan NH₃ didefinisikan sebagai...",
    options: [
      { key: "A", text: "Berkurangnya konsentrasi NH₃ per satuan waktu" },
      { key: "B", text: "Bertambahnya konsentrasi NH₃ per satuan waktu" },
      { key: "C", text: "Berkurangnya konsentrasi N₂ per satuan waktu" },
      { key: "D", text: "Bertambahnya jumlah mol H₂ per satuan waktu" }
    ],
    answer: "B",
    explanation: "Laju reaksi dapat dinyatakan sebagai pengurangan konsentrasi pereaksi atau pertambahan konsentrasi produk per satuan waktu. NH₃ adalah produk, maka laju pembentukannya = bertambahnya [NH₃] per satuan waktu."
  },
  {
    id: 30, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan persamaan laju reaksi dari tabel konsentrasi dan laju",
    stimulus: "Data percobaan reaksi A + B → C:\n\n| Percobaan | [A] (M) | [B] (M) | Laju (M/s) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,1 | 0,1 | 2 |\n| 2 | 0,2 | 0,1 | 8 |\n| 3 | 0,1 | 0,2 | 4 |",
    question: "Persamaan laju reaksi tersebut adalah...",
    options: [
      { key: "A", text: "v = k[A][B]" },
      { key: "B", text: "v = k[A]²[B]" },
      { key: "C", text: "v = k[A][B]²" },
      { key: "D", text: "v = k[A]²[B]²" }
    ],
    answer: "B",
    explanation: "Percobaan 1 dan 2 ([B] tetap): [A] naik 2×, laju naik 4× = 2², maka orde A = 2. Percobaan 1 dan 3 ([A] tetap): [B] naik 2×, laju naik 2× = 2¹, maka orde B = 1. Jadi v = k[A]²[B]."
  },
  {
    id: 31, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan orde reaksi dan persamaan laju dari data H₂ dan NO",
    stimulus: "Data percobaan reaksi antara gas H₂ dan NO:\n\n| Percobaan | [H₂] (M) | [NO] (M) | Laju (M/s) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,1 | 0,1 | 3 |\n| 2 | 0,2 | 0,1 | 6 |\n| 3 | 0,1 | 0,3 | 27 |",
    question: "Persamaan laju reaksi tersebut adalah...",
    options: [
      { key: "A", text: "v = k[H₂][NO]" },
      { key: "B", text: "v = k[H₂]²[NO]" },
      { key: "C", text: "v = k[H₂][NO]²" },
      { key: "D", text: "v = k[H₂]²[NO]²" }
    ],
    answer: "C",
    explanation: "Percobaan 1 dan 2: [H₂] naik 2×, laju naik 2× → orde H₂ = 1. Percobaan 1 dan 3: [NO] naik 3×, laju naik 9× = 3² → orde NO = 2. Jadi v = k[H₂][NO]²."
  },
  {
    id: 32, category: "Laju Reaksi", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan hubungan laju antar zat berdasarkan persamaan reaksi",
    stimulus: "Pada reaksi pembentukan SO₃:\n2SO₂(g) + O₂(g) → 2SO₃(g)",
    question: "Pernyataan yang tepat mengenai laju reaksi tersebut adalah...",
    options: [
      { key: "A", text: "Laju berkurangnya SO₂ sama dengan laju berkurangnya O₂" },
      { key: "B", text: "Laju berkurangnya SO₂ sama dengan laju bertambahnya SO₃" },
      { key: "C", text: "Laju berkurangnya O₂ sama dengan laju bertambahnya SO₃" },
      { key: "D", text: "Laju bertambahnya SO₃ setengah kali laju berkurangnya SO₂" }
    ],
    answer: "B",
    explanation: "Perbandingan laju zat = perbandingan koefisien. SO₂ : O₂ : SO₃ = 2 : 1 : 2. Koefisien SO₂ dan SO₃ sama, sehingga laju berkurangnya SO₂ sama dengan laju bertambahnya SO₃. O₂ berkurang setengah kali lebih lambat."
  },
  {
    id: 33, category: "Kesetimbangan", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan faktor yang tidak memengaruhi posisi kesetimbangan",
    stimulus: "Perhatikan faktor-faktor yang dapat diubah pada sistem kesetimbangan kimia.",
    question: "Faktor yang TIDAK menggeser posisi kesetimbangan adalah...",
    options: [
      { key: "A", text: "Perubahan konsentrasi zat" },
      { key: "B", text: "Perubahan suhu" },
      { key: "C", text: "Penambahan katalis" },
      { key: "D", text: "Perubahan volume (pada reaksi dengan jumlah mol gas berbeda)" }
    ],
    answer: "C",
    explanation: "Katalis mempercepat reaksi maju dan reaksi balik sama besar sehingga hanya mempercepat tercapainya kesetimbangan, tanpa menggeser posisinya."
  },
  {
    id: 34, category: "Kesetimbangan", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung nilai Kc dari data mol dan volume pada keadaan setimbang",
    stimulus: "Pada reaksi N₂O₄(g) ⇌ 2NO₂(g), dalam bejana 2 liter pada kesetimbangan terdapat 0,2 mol N₂O₄ dan 0,4 mol NO₂.",
    question: "Nilai tetapan kesetimbangan (Kc) reaksi tersebut adalah...",
    options: [
      { key: "A", text: "0,2" },
      { key: "B", text: "0,4" },
      { key: "C", text: "0,8" },
      { key: "D", text: "2,5" }
    ],
    answer: "B",
    explanation: "[N₂O₄] = 0,2/2 = 0,1 M dan [NO₂] = 0,4/2 = 0,2 M. Kc = [NO₂]² / [N₂O₄] = (0,2)² / 0,1 = 0,04 / 0,1 = 0,4."
  },
  {
    id: 35, category: "Kesetimbangan", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan keadaan kesetimbangan setelah tekanan diperbesar dari gambaran partikel",
    stimulus: "Sistem kesetimbangan: 2NO₂(g) ⇌ N₂O₄(g)\nPada keadaan setimbang awal, gambaran partikel dalam wadah:\n\n| Partikel | Jumlah |\n| :--- | :---: |\n| NO₂ | 4 |\n| N₂O₄ | 3 |\n\nKemudian tekanan sistem diperbesar dengan memperkecil volume, dan sistem mencapai kesetimbangan baru.",
    question: "Gambaran partikel yang paling mungkin pada kesetimbangan baru adalah...",
    options: [
      { key: "A", text: "NO₂ = 4 dan N₂O₄ = 3 (tidak berubah)" },
      { key: "B", text: "NO₂ = 2 dan N₂O₄ = 4" },
      { key: "C", text: "NO₂ = 6 dan N₂O₄ = 2" },
      { key: "D", text: "NO₂ = 0 dan N₂O₄ = 5" }
    ],
    answer: "B",
    explanation: "Tekanan diperbesar → kesetimbangan bergeser ke sisi dengan jumlah mol gas lebih sedikit, yaitu ke kanan (1 mol N₂O₄ vs 2 mol NO₂). Setiap 2 NO₂ berubah menjadi 1 N₂O₄: NO₂ berkurang menjadi 2 dan N₂O₄ bertambah menjadi 4. Pilihan D tidak mungkin karena kesetimbangan masih mengandung kedua zat."
  }
];
