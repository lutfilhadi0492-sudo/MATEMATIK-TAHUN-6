const CHAPTERS = [
  {
    id: "t6_bab1",
    title: "Tajuk 1: Nombor dan Operasi (Hingga 10 Juta)",
    guided: [
      {
        sp: "1.1.1",
        visual: {
          type: "million_grid",
          digits: ["2", "4", "5", "0", "3", "1", "8"],
          caption: "Rajah 1: Carta Nilai Tempat (2 450 318)"
        },
        question: "Berdasarkan carta nilai tempat di atas, apakah nilai digit bagi angka 4 dalam nombor 2 450 318?",
        steps: [
          "Lihat kedudukan angka 4 pada carta: ia berada di lajur Ratus Ribu.",
          "1 ratus ribu = 100 000.",
          "Maka, nilai digit bagi 4 ialah 4 × 100 000 = 400 000."
        ],
        options: ["40 000", "400 000", "4 000 000", "4 000"],
        answer: 1,
        explanation: "Angka 4 berada di nilai tempat Ratus Ribu, jadi nilai digitnya ialah 400 000."
      },
      {
        sp: "1.1.2",
        visual: {
          type: "bar_model",
          topLabel: "1 Juta = 1 000 000",
          part1: "0.5 Juta = 500 000",
          part2: "0.25 Juta = 250 000",
          splitPct: 50,
          formula: "Perpuluhan Juta → Nombor Bulat: Darab (×) 1 000 000",
          caption: "Nota Bergambar: Menukar Perpuluhan Juta kepada Nombor Bulat"
        },
        question: "Tukarkan 1.35 juta kepada nombor bulat.",
        steps: [
          "Gunakan rumus: 1 juta = 1 000 000.",
          "Gerakkan titik perpuluhan 6 langkah ke kanan: 1.35 × 1 000 000.",
          "1.35 juta = 1 350 000."
        ],
        options: ["135 000", "1 350 000", "13 500 000", "1 035 000"],
        answer: 1,
        explanation: "1.35 × 1 000 000 = 1 350 000."
      },
      {
        sp: "1.1.2",
        visual: {
          type: "bar_model",
          topLabel: "1 Juta = 1 000 000",
          part1: "1/2 Juta = 500 000",
          part2: "1/4 Juta = 250 000",
          splitPct: 50,
          formula: "Pecahan Juta → Nombor Bulat: Darab (×) 1 000 000",
          caption: "Nota Bergambar: Pecahan Juta Asas yang Wajib Dihafal"
        },
        question: "Nyatakan 2 3/4 juta dalam nombor bulat.",
        steps: [
          "Cerakinkan nombor bercampur: 2 juta + 3/4 juta.",
          "2 juta = 2 000 000. Bagi 3/4 juta = 3 × 250 000 = 750 000.",
          "Jumlahkan: 2 000 000 + 750 000 = 2 750 000."
        ],
        options: ["2 250 000", "2 500 000", "2 750 000", "2 340 000"],
        answer: 2,
        explanation: "2 juta (2 000 000) + 3/4 juta (750 000) = 2 750 000."
      },
      {
        sp: "1.1.2",
        visual: {
          type: "million_grid",
          digits: ["3", "6", "0", "0", "0", "0", "0"],
          caption: "Rajah: Nombor Bulat 3 600 000 → Bahagi (÷) 1 000 000"
        },
        question: "Tukarkan 3 600 000 kepada perpuluhan juta.",
        steps: [
          "Untuk menukar nombor bulat kepada juta, bahagi dengan 1 000 000.",
          "Gerakkan titik perpuluhan 6 langkah ke kiri dari hujung kanan.",
          "3 600 000 ÷ 1 000 000 = 3.6 juta."
        ],
        options: ["0.36 juta", "3.6 juta", "36 juta", "3.06 juta"],
        answer: 1,
        explanation: "3 600 000 ÷ 1 000 000 = 3.6 juta."
      },
      {
        sp: "1.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Keseluruhan (?)",
          part1: "Kilang A: 1.2 juta",
          part2: "Kilang B: 850 000",
          splitPct: 58,
          formula: "Samakan unit dahulu: 1.2 juta = 1 200 000",
          caption: "Model Bar Operasi Tambah Melibatkan Perpuluhan Juta"
        },
        question: "Hitung jumlah bagi 1.2 juta dan 850 000.",
        steps: [
          "Tukarkan 1.2 juta kepada nombor bulat: 1.2 × 1 000 000 = 1 200 000.",
          "Susun dalam bentuk lazim mengikut nilai tempat.",
          "1 200 000 + 850 000 = 2 050 000."
        ],
        options: ["1 285 000", "2 050 000", "2 500 000", "970 000"],
        answer: 1,
        explanation: "1 200 000 + 850 000 = 2 050 000."
      },
      {
        sp: "1.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Stok Awal: 3 1/5 juta (3 200 000)",
          part1: "Dijual: 1 450 000",
          part2: "Baki Stok (?)",
          splitPct: 45,
          formula: "Baki = Stok Awal - Dijual",
          caption: "Model Bar Operasi Tolak (Mencari Baki)"
        },
        question: "Sebuah gudang menyimpan 3 1/5 juta kotak. Sebanyak 1 450 000 kotak telah dijual. Berapakah baki kotak?",
        steps: [
          "Tukarkan 3 1/5 juta: 1/5 juta = 200 000, jadi 3 1/5 juta = 3 200 000.",
          "Tolakkan jumlah yang dijual: 3 200 000 - 1 450 000.",
          "Baki = 1 750 000 kotak."
        ],
        options: ["1 750 000", "1 850 000", "2 250 000", "1 650 000"],
        answer: 0,
        explanation: "3 200 000 - 1 450 000 = 1 750 000."
      },
      {
        sp: "1.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Operasi Bergabung: Ikut Tertib KU-DA-BA-TA-TO",
          part1: "1. Kurungan ( )",
          part2: "2. Darab/Bahagi → Tambah/Tolak",
          splitPct: 45,
          formula: "Selesaikan dalam kurungan atau darab/bahagi dahulu!",
          caption: "Nota Bergambar Tertib Operasi Bergabung"
        },
        question: "Hitung: 450 000 + 0.3 juta × 4 =",
        steps: [
          "Tukarkan 0.3 juta = 300 000.",
          "Ikut tertib operasi: selesaikan darab dahulu → 300 000 × 4 = 1 200 000.",
          "Kemudian tambah: 450 000 + 1 200 000 = 1 650 000."
        ],
        options: ["3 000 000", "1 650 000", "1 245 000", "1 950 000"],
        answer: 1,
        explanation: "Darab dahulu: 300 000 × 4 = 1 200 000, kemudian + 450 000 = 1 650 000."
      },
      {
        sp: "1.3.1",
        visual: {
          type: "bar_model",
          topLabel: "Nombor Perdana (Hanya 2 Pembahagi: 1 dan Diri Sendiri)",
          part1: "Contoh Perdana: 2, 3, 5, 7, 11",
          part2: "Nombor Gubahan: 4, 6, 8, 9, 10",
          splitPct: 50,
          formula: "Nombor 1 BUKAN nombor perdana dan BUKAN nombor gubahan!",
          caption: "Perbandingan Nombor Perdana vs Nombor Gubahan"
        },
        question: "Antara berikut, yang manakah merupakan NOMBOR PERDANA?",
        steps: [
          "Nombor perdana lebih besar daripada 1 dan hanya boleh dibahagi tepat dengan 1 dan dirinya sendiri.",
          "51 boleh dibahagi 3 (51 ÷ 3 = 17), 57 boleh dibahagi 3 (19), 63 boleh dibahagi 7 (9).",
          "53 hanya boleh dibahagi dengan 1 dan 53. Jadi 53 ialah nombor perdana."
        ],
        options: ["51", "53", "57", "63"],
        answer: 1,
        explanation: "53 hanya mempunyai dua faktor iaitu 1 dan 53."
      },
      {
        sp: "1.3.1",
        visual: {
          type: "bar_model",
          topLabel: "Nombor Gubahan (> 1 dan Mempunyai Lebih daripada 2 Faktor)",
          part1: "Faktor 9: 1, 3, 9 (3 faktor)",
          part2: "Faktor 15: 1, 3, 5, 15 (4 faktor)",
          splitPct: 50,
          formula: "Jika boleh dibahagi nombor lain selain 1 & diri sendiri = Gubahan",
          caption: "Nota Bergambar: Mengenal Pasti Nombor Gubahan"
        },
        question: "Manakah antara nombor berikut ialah NOMBOR GUBAHAN?",
        steps: [
          "Semak setiap nombor: 13, 17, dan 19 adalah nombor perdana (hanya 2 faktor).",
          "21 boleh dibahagi tepat dengan 1, 3, 7, dan 21 (4 faktor).",
          "Maka, 21 ialah nombor gubahan."
        ],
        options: ["13", "17", "19", "21"],
        answer: 3,
        explanation: "21 mempunyai lebih daripada dua faktor (1, 3, 7, 21), maka ia nombor gubahan."
      },
      {
        sp: "1.4.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Pengeluaran: 2.4 juta (2 400 000)",
          part1: "Eksport: 1 3/4 juta (1 750 000)",
          part2: "Pasaran Tempatan (?)",
          splitPct: 65,
          formula: "Pasaran Tempatan = 2 400 000 - 1 750 000",
          caption: "Model Bar Penyelesaian Masalah (KBAT)"
        },
        question: "Sebuah kilang menghasilkan 2.4 juta sarung tangan. Sebanyak 1 3/4 juta dieksport dan bakinya untuk pasaran tempatan. Hitung bilangan sarung tangan untuk pasaran tempatan.",
        steps: [
          "Tukarkan kedua-dua nilai kepada nombor bulat: 2.4 juta = 2 400 000 dan 1 3/4 juta = 1 750 000.",
          "Tolakkan: 2 400 000 - 1 750 000 = 650 000.",
          "Jawapan = 650 000 (atau 0.65 juta)."
        ],
        options: ["650 000", "750 000", "1 350 000", "550 000"],
        answer: 0,
        explanation: "2 400 000 - 1 750 000 = 650 000."
      }
    ],
    quiz: [
      {
        visual: {
          type: "million_grid",
          digits: ["5", "0", "8", "4", "1", "9", "0"],
          caption: "Rajah 1: Carta Nilai Tempat"
        },
        question: "Nyatakan nombor yang diwakili oleh carta nilai tempat di atas dalam perkataan.",
        options: [
          "Lima juta lapan puluh empat ribu seratus sembilan puluh",
          "Lima juta lapan ratus empat ribu seratus sembilan puluh",
          "Lima juta lapan puluh empat ribu sembilan belas",
          "Lima puluh juta lapan puluh empat ribu seratus sembilan puluh"
        ],
        answer: 0,
        explanation: "5 084 190 dibaca sebagai lima juta lapan puluh empat ribu seratus sembilan puluh."
      },
      {
        visual: {
          type: "million_grid",
          digits: ["7", "6", "2", "9", "3", "0", "5"],
          caption: "Rajah 2: 7 629 305"
        },
        question: "Apakah nilai tempat bagi digit 6 dalam nombor 7 629 305?",
        options: ["Juta", "Ratus ribu", "Puluh ribu", "Ribu"],
        answer: 1,
        explanation: "Digit 6 berada di kedudukan keenam dari kanan, iaitu nilai tempat Ratus ribu."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "1 Juta = 1 000 000",
          part1: "4.08 Juta",
          part2: "4.08 × 1 000 000",
          splitPct: 45,
          formula: "Gerakkan titik perpuluhan 6 langkah ke kanan",
          caption: "Rajah 3: Penukaran Perpuluhan Juta"
        },
        question: "Tukarkan 4.08 juta kepada nombor bulat.",
        options: ["408 000", "4 080 000", "4 800 000", "40 800 000"],
        answer: 1,
        explanation: "4.08 × 1 000 000 = 4 080 000."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "1 Juta = 1 000 000",
          part1: "3 Juta = 3 000 000",
          part2: "1/8 Juta = 125 000",
          splitPct: 60,
          formula: "3 1/8 juta = 3 000 000 + 125 000",
          caption: "Rajah 4: Penukaran Pecahan Juta"
        },
        question: "Nyatakan 3 1/8 juta dalam nombor bulat.",
        options: ["3 125 000", "3 180 000", "3 250 000", "3 500 000"],
        answer: 0,
        explanation: "1/8 juta = 125 000, maka 3 1/8 juta = 3 125 000."
      },
      {
        visual: {
          type: "million_grid",
          digits: ["6", "7", "5", "0", "0", "0", "0"],
          caption: "Rajah 5: 6 750 000"
        },
        question: "Tukarkan 6 750 000 kepada pecahan juta dalam bentuk termudah.",
        options: ["6 3/4 juta", "6 1/2 juta", "6 7/5 juta", "6 1/4 juta"],
        answer: 0,
        explanation: "750 000 ÷ 1 000 000 = 3/4, jadi 6 750 000 = 6 3/4 juta."
      },
      {
        question: "Bundarkan 4 862 910 kepada ratus ribu yang terdekat.",
        options: ["4 800 000", "4 860 000", "4 900 000", "5 000 000"],
        answer: 2,
        explanation: "Digit di puluh ribu ialah 6 (≥ 5), maka ratus ribu 8 bertambah 1 menjadi 9 → 4 900 000."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Jumlah (?)",
          part1: "2.35 juta (2 350 000)",
          part2: "1 420 000",
          splitPct: 55,
          formula: "2 350 000 + 1 420 000",
          caption: "Rajah 6"
        },
        question: "2.35 juta + 1 420 000 =",
        options: ["3 770 000", "3 670 000", "2 492 000", "3 870 000"],
        answer: 0,
        explanation: "2 350 000 + 1 420 000 = 3 770 000."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "5 1/2 juta (5 500 000)",
          part1: "1.85 juta (1 850 000)",
          part2: "Beza (?)",
          splitPct: 38,
          formula: "5 500 000 - 1 850 000",
          caption: "Rajah 7"
        },
        question: "5 1/2 juta - 1.85 juta =",
        options: ["3.35 juta", "3.65 juta", "4.35 juta", "3.75 juta"],
        answer: 1,
        explanation: "5.50 juta - 1.85 juta = 3.65 juta."
      },
      {
        question: "0.48 juta × 6 =",
        options: ["2 880 000", "288 000", "2 480 000", "2 800 000"],
        answer: 0,
        explanation: "0.48 × 6 = 2.88 juta = 2 880 000."
      },
      {
        question: "4 4/5 juta ÷ 8 =",
        options: ["600 000", "60 000", "550 000", "650 000"],
        answer: 0,
        explanation: "4 4/5 juta = 4 800 000. 4 800 000 ÷ 8 = 600 000."
      },
      {
        question: "Hitung: 2 100 000 - 0.35 juta × 4 =",
        options: ["7 000 000", "700 000", "1 750 000", "800 000"],
        answer: 1,
        explanation: "Darab dahulu: 350 000 × 4 = 1 400 000. Kemudian 2 100 000 - 1 400 000 = 700 000."
      },
      {
        question: "(1.6 juta + 800 000) ÷ 12 =",
        options: ["200 000", "20 000", "180 000", "240 000"],
        answer: 0,
        explanation: "Selesaikan dalam kurungan: 1 600 000 + 800 000 = 2 400 000. 2 400 000 ÷ 12 = 200 000."
      },
      {
        question: "Antara nombor berikut, yang manakah NOMBOR PERDANA?",
        options: ["71", "72", "75", "77"],
        answer: 0,
        explanation: "71 hanya boleh dibahagi tepat dengan 1 dan 71. (72, 75, 77 adalah nombor gubahan)."
      },
      {
        question: "Berapakah bilangan nombor perdana yang terdapat di antara 10 hingga 20?",
        options: ["3", "4", "5", "6"],
        answer: 1,
        explanation: "Nombor perdana antara 10 hingga 20 ialah 11, 13, 17, dan 19 (4 nombor)."
      },
      {
        question: "Manakah antara berikut merupakan NOMBOR GUBAHAN?",
        options: ["29", "31", "33", "37"],
        answer: 2,
        explanation: "33 mempunyai faktor 1, 3, 11, dan 33 (lebih daripada 2 faktor), maka ia nombor gubahan."
      },
      {
        question: "Apakah hasil tambah bagi nombor perdana terkecil dengan nombor gubahan terkecil?",
        options: ["3", "5", "6", "7"],
        answer: 2,
        explanation: "Nombor perdana terkecil = 2; nombor gubahan terkecil = 4. 2 + 4 = 6."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Penduduk: 1.5 juta (1 500 000)",
          part1: "Dewasa: 920 000",
          part2: "Kanak-kanak (?)",
          splitPct: 60,
          formula: "1 500 000 - 920 000",
          caption: "Rajah 8: Model Bar Masalah"
        },
        question: "Jumlah penduduk di sebuah negeri ialah 1.5 juta orang. Jika 920 000 orang ialah dewasa, hitung bilangan kanak-kanak.",
        options: ["580 000", "680 000", "480 000", "520 000"],
        answer: 0,
        explanation: "1 500 000 - 920 000 = 580 000 orang."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Bata: 1 1/4 juta (1 250 000)",
          part1: "5 buah lori (sama banyak)",
          part2: "1 lori = ?",
          splitPct: 50,
          formula: "1 250 000 ÷ 5",
          caption: "Rajah 9: Model Bar Pembahagian"
        },
        question: "Sebanyak 1 1/4 juta biji bata diagihkan sama banyak kepada 5 buah lori. Berapakah biji bata yang dimuatkan ke dalam sebuah lori?",
        options: ["225 000", "250 000", "275 000", "300 000"],
        answer: 1,
        explanation: "1 250 000 ÷ 5 = 250 000 biji bata."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Pola Nombor: 1 200 000 → 1 450 000 → P → 1 950 000",
          part1: "Beza setiap langkah: + 250 000",
          part2: "P = 1 450 000 + 250 000",
          splitPct: 50,
          formula: "Tertib menaik 250 000 (0.25 juta)",
          caption: "Rajah 10: Pola Nombor"
        },
        question: "Cari nilai P dalam pola nombor: 1 200 000, 1 450 000, P, 1 950 000.",
        options: ["1 650 000", "1 700 000", "1 750 000", "1 800 000"],
        answer: 1,
        explanation: "Pola menaik 250 000: 1 450 000 + 250 000 = 1 700 000."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Baki Akhir = 3 200 000 - 1 800 000 + 650 000",
          part1: "Asal: 3.2 juta | Jual: 1 4/5 juta",
          part2: "Tambah Stok Baharu: 650 000",
          splitPct: 55,
          formula: "3 200 000 - 1 800 000 + 650 000",
          caption: "Rajah 11: Penyelesaian Masalah Dua Langkah"
        },
        question: "Sebuah syarikat mempunyai 3.2 juta helai baju. Setelah menjual 1 4/5 juta helai, syarikat itu menghasilkan 650 000 helai lagi. Berapakah jumlah baju sekarang?",
        options: ["2 050 000", "2 150 000", "1 950 000", "2 250 000"],
        answer: 0,
        explanation: "3 200 000 - 1 800 000 = 1 400 000. Kemudian 1 400 000 + 650 000 = 2 050 000."
      }
    ]
  },
];
  {
    id: "t6_bab2",
    title: "Tajuk 2: Pecahan, Perpuluhan dan Peratus",
    guided: [
      {
        sp: "2.1.1",
        visual: {
          type: "bar_model",
          topLabel: "3/4 ÷ 3  (3 bahagian daripada 4 dibahagi 3)",
          part1: "1/4",
          part2: "1/4 + 1/4",
          splitPct: 33,
          formula: "3/4 ÷ 3 = 3/4 × 1/3 = 1/4",
          caption: "Nota Bergambar 1: Bahagi Pecahan Wajar dengan Nombor Bulat"
        },
        question: "Hitung: 3/4 ÷ 3 =",
        steps: [
          "Tukar tanda bahagi (÷) kepada darab (×) dan songsangkan nombor bulat 3 menjadi 1/3.",
          "3/4 × 1/3 = 3/12.",
          "Permudahkan dengan membahagi 3: 3/12 = 1/4."
        ],
        options: ["1/4", "1/12", "9/4", "3/7"],
        answer: 0,
        explanation: "3/4 ÷ 3 = 3/4 × 1/3 = 1/4."
      },
      {
        sp: "2.1.1",
        visual: {
          type: "bar_model",
          topLabel: "1 1/2 = 3/2 (Tukar kepada Pecahan Tak Wajar dahulu)",
          part1: "1/2",
          part2: "1/2 + 1/2",
          splitPct: 33,
          formula: "1 1/2 ÷ 3 = 3/2 × 1/3 = 1/2",
          caption: "Nota Bergambar 2: Bahagi Nombor Bercampur dengan Nombor Bulat"
        },
        question: "Cari hasil bahagi bagi 1 1/2 ÷ 3.",
        steps: [
          "Tukarkan nombor bercampur 1 1/2 kepada pecahan tak wajar: (1 × 2 + 1)/2 = 3/2.",
          "Darab dengan songsangan 3: 3/2 × 1/3 = 3/6.",
          "Permudahkan: 3/6 = 1/2."
        ],
        options: ["1/6", "1/2", "3/5", "2/3"],
        answer: 1,
        explanation: "1 1/2 = 3/2. Kemudian 3/2 × 1/3 = 1/2."
      },
      {
        sp: "2.1.1",
        visual: {
          type: "bar_model",
          topLabel: "4/5 ÷ 2/5  (Berapa kumpulan 2/5 ada dalam 4/5?)",
          part1: "Kumpulan 1 (2/5)",
          part2: "Kumpulan 2 (2/5)",
          splitPct: 50,
          formula: "4/5 ÷ 2/5 = 4/5 × 5/2 = 2",
          caption: "Nota Bergambar 3: Bahagi Pecahan dengan Pecahan"
        },
        question: "Hitung: 4/5 ÷ 2/5 =",
        steps: [
          "Kekalkan pecahan pertama (4/5), tukar ÷ kepada ×, dan songsangkan 2/5 menjadi 5/2.",
          "4/5 × 5/2 = 20/10.",
          "20 ÷ 10 = 2."
        ],
        options: ["8/25", "1/2", "2", "4"],
        answer: 2,
        explanation: "4/5 × 5/2 = 20/10 = 2."
      },
      {
        sp: "2.1.1",
        visual: {
          type: "bar_model",
          topLabel: "2 1/4 = 9/4",
          part1: "3/4",
          part2: "3/4 + 3/4 (3 kumpulan)",
          splitPct: 33,
          formula: "2 1/4 ÷ 3/4 = 9/4 × 4/3 = 3",
          caption: "Nota Bergambar 4: Bahagi Nombor Bercampur dengan Pecahan"
        },
        question: "Selesaikan: 2 1/4 ÷ 3/4 =",
        steps: [
          "Tukar 2 1/4 kepada pecahan tak wajar: 9/4.",
          "Songsangkan pecahan kedua: 9/4 × 4/3.",
          "Mansuhkan 4, dan bahagi 9 ÷ 3 = 3."
        ],
        options: ["2", "3", "27/16", "4"],
        answer: 1,
        explanation: "9/4 × 4/3 = 36/12 = 3."
      },
      {
        sp: "2.2.1",
        visual: {
          type: "bar_model",
          topLabel: "2.4 × 1.5  (2 tempat perpuluhan dalam jawapan)",
          part1: "2.4 × 1 = 2.4",
          part2: "2.4 × 0.5 = 1.2",
          splitPct: 66,
          formula: "24 × 15 = 360 → Gerak 2 titik perpuluhan = 3.60",
          caption: "Nota Bergambar 5: Darab Perpuluhan dengan Perpuluhan"
        },
        question: "Hitung: 2.4 × 1.5 =",
        steps: [
          "Darab seperti nombor bulat: 24 × 15 = 360.",
          "Kira jumlah tempat perpuluhan: 2.4 (1 tempat) + 1.5 (1 tempat) = 2 tempat perpuluhan.",
          "Letakkan titik perpuluhan: 3.60 atau 3.6."
        ],
        options: ["0.36", "3.6", "36.0", "3.06"],
        answer: 1,
        explanation: "24 × 15 = 360 dengan 2 tempat perpuluhan menjadi 3.6."
      },
      {
        sp: "2.2.2",
        visual: {
          type: "bar_model",
          topLabel: "4.8 ÷ 0.4  (Gerakkan titik perpuluhan 1 langkah ke kanan)",
          part1: "4.8 → 48",
          part2: "0.4 → 4",
          splitPct: 50,
          formula: "4.8 ÷ 0.4 = 48 ÷ 4 = 12",
          caption: "Nota Bergambar 6: Bahagi Perpuluhan dengan Perpuluhan"
        },
        question: "Cari hasil bahagi: 4.8 ÷ 0.4 =",
        steps: [
          "Jadikan pembahagi (0.4) sebagai nombor bulat dengan mendarab 10 → 4.",
          "Darabkan juga 4.8 dengan 10 → 48.",
          "Bahagi seperti biasa: 48 ÷ 4 = 12."
        ],
        options: ["1.2", "12", "0.12", "120"],
        answer: 1,
        explanation: "4.8 ÷ 0.4 = 48 ÷ 4 = 12."
      },
      {
        sp: "2.3.1",
        visual: {
          type: "bar_model",
          topLabel: "1.25  (Tukar Perpuluhan kepada Peratus: Darab 100%)",
          part1: "1 = 100%",
          part2: "0.25 = 25%",
          splitPct: 80,
          formula: "1.25 × 100% = 125%",
          caption: "Nota Bergambar 7: Peratus Lebih daripada 100%"
        },
        question: "Tukarkan perpuluhan 1.25 kepada peratus.",
        steps: [
          "Untuk menukar perpuluhan kepada peratus, darab dengan 100%.",
          "Gerakkan titik perpuluhan 2 langkah ke kanan: 1.25 × 100%.",
          "Jawapan = 125%."
        ],
        options: ["12.5%", "125%", "1.25%", "25%"],
        answer: 1,
        explanation: "1.25 × 100% = 125%."
      },
      {
        sp: "2.3.2",
        visual: {
          type: "bar_model",
          topLabel: "140% daripada RM50",
          part1: "100% = RM50",
          part2: "40% = RM20",
          splitPct: 71,
          formula: "140/100 × RM50 = RM70",
          caption: "Nota Bergambar 8: Mengira Nilai Peratus Melebihi 100%"
        },
        question: "Hitung 140% daripada RM50.",
        steps: [
          "Tukarkan 140% kepada pecahan: 140/100.",
          "Darab dengan RM50: (140/100) × 50.",
          "Permudahkan: 140 ÷ 2 = RM70."
        ],
        options: ["RM60", "RM65", "RM70", "RM75"],
        answer: 2,
        explanation: "140/100 × RM50 = RM70."
      },
      {
        sp: "2.4.1",
        visual: {
          type: "bar_model",
          topLabel: "Tepung gandum: 3 kg",
          part1: "Gula (3/5 kg = 0.6 kg) + Serbuk penaik (0.03 kg)",
          part2: "Berapakah lebihnya? (?)",
          splitPct: 25,
          formula: "3 kg - (0.60 kg + 0.03 kg) = 2.37 kg",
          caption: "Nota Bergambar 9: Model Bar Resipi Pau (Buku Teks m/s 104)"
        },
        question: "Mak Jah menggunakan 3 kg tepung gandum, 3/5 kg gula dan 0.03 kg serbuk penaik. Berapakah lebihnya jisim tepung gandum daripada jumlah jisim gula dan serbuk penaik?",
        steps: [
          "Tukar 3/5 kg gula kepada perpuluhan: 3/5 = 6/10 = 0.6 kg.",
          "Jumlah jisim gula dan serbuk penaik: 0.60 kg + 0.03 kg = 0.63 kg.",
          "Tolakkan daripada tepung gandum: 3.00 kg - 0.63 kg = 2.37 kg."
        ],
        options: ["2.37 kg", "2.43 kg", "2.63 kg", "2.07 kg"],
        answer: 0,
        explanation: "3 kg - (0.60 kg + 0.03 kg) = 3.00 kg - 0.63 kg = 2.37 kg."
      },
      {
        sp: "2.5.1",
        visual: {
          type: "bar_model",
          topLabel: "Isi Padu Susu Soya: 8.4 ℓ",
          part1: "1 gelas = 0.35 ℓ",
          part2: "Bilangan gelas = 8.4 ÷ 0.35",
          splitPct: 35,
          formula: "8.4 ÷ 0.35 = 840 ÷ 35 = 24 gelas",
          caption: "Nota Bergambar 10: Penyelesaian Masalah Bahagi Perpuluhan (Buku Teks m/s 105)"
        },
        question: "Puan Nita membeli 8.4 ℓ susu soya dan menuangkannya ke dalam beberapa biji gelas berisi 0.35 ℓ setiap satu. Berapakah biji gelas yang diperlukan?",
        steps: [
          "Ayat matematik: 8.4 ℓ ÷ 0.35 ℓ.",
          "Gerakkan titik perpuluhan 2 langkah ke kanan pada kedua-dua nombor: 840 ÷ 35.",
          "840 ÷ 35 = 24 biji gelas."
        ],
        options: ["20", "22", "24", "28"],
        answer: 2,
        explanation: "8.4 ÷ 0.35 = 840 ÷ 35 = 24 biji gelas."
      }
    ],
    quiz: [
      {
        visual: {
          type: "bar_model",
          topLabel: "4/7 ÷ 2",
          part1: "2/7",
          part2: "2/7",
          splitPct: 50,
          formula: "4/7 × 1/2",
          caption: "Rajah 1"
        },
        question: "Hitung: 4/7 ÷ 2 =",
        options: ["2/7", "8/7", "2/14", "4/14"],
        answer: 0,
        explanation: "4/7 × 1/2 = 4/14 = 2/7."
      },
      {
        question: "5/6 ÷ 5 =",
        options: ["25/6", "1/6", "5/30", "1/5"],
        answer: 1,
        explanation: "5/6 × 1/5 = 5/30 = 1/6."
      },
      {
        question: "2 2/5 ÷ 4 =",
        options: ["3/5", "6/5", "2/5", "4/5"],
        answer: 0,
        explanation: "2 2/5 = 12/5. Kemudian 12/5 × 1/4 = 12/20 = 3/5."
      },
      {
        question: "6/7 ÷ 3/7 =",
        options: ["18/49", "1/2", "2", "3"],
        answer: 2,
        explanation: "6/7 × 7/3 = 6/3 = 2."
      },
      {
        question: "3 1/3 ÷ 5/6 =",
        options: ["2", "3", "4", "5"],
        answer: 2,
        explanation: "3 1/3 = 10/3. Kemudian 10/3 × 6/5 = 60/15 = 4."
      },
      {
        question: "1.6 × 0.8 =",
        options: ["12.8", "1.28", "0.128", "1.08"],
        answer: 1,
        explanation: "16 × 8 = 128 dengan 2 tempat perpuluhan menjadi 1.28."
      },
      {
        question: "3.25 × 2.4 =",
        options: ["7.8", "78", "0.78", "7.5"],
        answer: 0,
        explanation: "325 × 24 = 7800 dengan 3 tempat perpuluhan menjadi 7.800 = 7.8."
      },
      {
        question: "6.3 ÷ 0.7 =",
        options: ["0.9", "9", "90", "0.09"],
        answer: 1,
        explanation: "6.3 ÷ 0.7 = 63 ÷ 7 = 9."
      },
      {
        question: "5.44 ÷ 1.6 =",
        options: ["3.4", "34", "0.34", "3.2"],
        answer: 0,
        explanation: "54.4 ÷ 16 = 3.4."
      },
      {
        question: "Tukarkan 2.35 kepada peratus.",
        options: ["23.5%", "235%", "2.35%", "35%"],
        answer: 1,
        explanation: "2.35 × 100% = 235%."
      },
      {
        question: "Tukarkan 180% kepada perpuluhan.",
        options: ["0.18", "1.8", "18.0", "1.08"],
        answer: 1,
        explanation: "180% = 180 ÷ 100 = 1.8."
      },
      {
        question: "Hitung 125% daripada 80.",
        options: ["90", "100", "105", "120"],
        answer: 1,
        explanation: "(125/100) × 80 = 100."
      },
      {
        question: "Berapakah peratusan bagi 45 daripada 30?",
        options: ["120%", "135%", "150%", "160%"],
        answer: 2,
        explanation: "(45/30) × 100% = 1.5 × 100% = 150%."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Beras: 62 1/2 kg (62.5 kg)",
          part1: "12 kampit sama banyak",
          part2: "1 kampit = ?",
          splitPct: 50,
          formula: "62 1/2 kg ÷ 12 = 125/2 × 1/12",
          caption: "Rajah 2: Masalah Beras (Buku Teks m/s 105)"
        },
        question: "Sebanyak 62 1/2 kg beras diisikan sama banyak ke dalam 12 kampit. Berapakah jisim beras dalam satu kampit?",
        options: ["5 5/24 kg", "5 1/12 kg", "5 1/6 kg", "5 1/4 kg"],
        answer: 0,
        explanation: "125/2 ÷ 12 = 125/24 = 5 5/24 kg."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Reben Merah: 2 3/4 m (2.75 m)",
          part1: "Kuning (1 m) + Biru (0.5 m) = 1.5 m",
          part2: "Lebihnya (?)",
          splitPct: 55,
          formula: "2.75 m - 1.50 m = 1.25 m",
          caption: "Rajah 3: Masalah Tiga Gulung Reben (Buku Teks m/s 105)"
        },
        question: "Panjang reben merah ialah 2 3/4 m, reben kuning 1 m dan reben biru 0.5 m. Berapakah lebihnya panjang reben merah daripada jumlah dua reben yang lain?",
        options: ["1 1/4 m", "1 1/2 m", "1 3/4 m", "2 1/4 m"],
        answer: 0,
        explanation: "2.75 m - (1 m + 0.5 m) = 1.25 m = 1 1/4 m."
      },
      {
        question: "Tempoh ceramah di bandar A ialah 1.8 jam. Ceramah di bandar B mengambil masa 105% daripada tempoh di bandar A. Hitung tempoh ceramah di bandar B.",
        options: ["1.85 jam", "1.89 jam", "1.95 jam", "2.05 jam"],
        answer: 1,
        explanation: "1.05 × 1.8 jam = 1.89 jam."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Pengeluaran Akhir: 1.815 juta",
          part1: "Sasaran Awal: 1.1 juta (100%)",
          part2: "Peratus = (1.815 ÷ 1.1) × 100%",
          splitPct: 60,
          formula: "1.815 ÷ 1.1 = 1.65 → 165%",
          caption: "Rajah 4: Pengeluaran Sarung Tangan (Buku Teks m/s 105)"
        },
        question: "Sasaran awal pengeluaran ialah 1.1 juta pasang dan akhirnya mencapai 1.815 juta pasang. Berapakah peratus pengeluaran akhir berbanding sasaran awal?",
        options: ["155%", "160%", "165%", "175%"],
        answer: 2,
        explanation: "(1.815 ÷ 1.1) × 100% = 1.65 × 100% = 165%."
      },
      {
        question: "Hitung: 3/4 × 2.4 + 1.2 =",
        options: ["2.8", "3.0", "3.2", "3.6"],
        answer: 1,
        explanation: "3/4 × 2.4 = 1.8. Kemudian 1.8 + 1.2 = 3.0."
      },
      {
        question: "(4.5 - 1 1/4) ÷ 0.5 =",
        options: ["5.5", "6.0", "6.5", "7.0"],
        answer: 2,
        explanation: "4.5 - 1.25 = 3.25. Kemudian 3.25 ÷ 0.5 = 6.5."
      },
      {
        question: "Sebuah tangki berisi 15.6 ℓ air. Sebanyak 25% daripada air itu digunakan. Berapakah isi padu air yang tinggal?",
        options: ["3.9 ℓ", "11.7 ℓ", "12.1 ℓ", "13.2 ℓ"],
        answer: 1,
        explanation: "Baki = 75% × 15.6 ℓ = 0.75 × 15.6 = 11.7 ℓ."
      }
    ]
  }
];
