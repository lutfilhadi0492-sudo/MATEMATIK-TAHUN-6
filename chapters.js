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
  },
];
  {
    id: "t6_bab3",
    title: "Tajuk 3: Wang (Perniagaan & Celik Kewangan)",
    guided: [
      {
        sp: "3.1.1",
        visual: {
          type: "bar_model",
          topLabel: "Harga Jual: RM180",
          part1: "Harga Kos (Modal): RM135",
          part2: "Untung: RM180 - RM135 = RM45",
          splitPct: 75,
          formula: "Untung = Harga Jual - Harga Kos",
          caption: "Nota Bergambar 1: Konsep Harga Kos, Harga Jual dan Untung"
        },
        question: "Seorang peniaga membeli sebuah basikal pada harga kos RM135 dan menjualnya pada harga RM180. Hitung keuntungan yang diperoleh.",
        steps: [
          "Kenal pasti Harga Kos = RM135 dan Harga Jual = RM180.",
          "Kerana Harga Jual lebih tinggi daripada Harga Kos, peniaga mendapat UNTUNG.",
          "Untung = RM180 - RM135 = RM45."
        ],
        options: ["RM35", "RM45", "RM55", "RM315"],
        answer: 1,
        explanation: "Untung = Harga Jual (RM180) - Harga Kos (RM135) = RM45."
      },
      {
        sp: "3.1.1",
        visual: {
          type: "bar_model",
          topLabel: "Harga Kos (Modal): RM420",
          part1: "Harga Jual: RM350",
          part2: "Rugi: RM420 - RM350 = RM70",
          splitPct: 83,
          formula: "Rugi = Harga Kos - Harga Jual",
          caption: "Nota Bergambar 2: Konsep Kerugian dalam Jual Beli"
        },
        question: "Harga kos sebuah telefon pintar terpakai ialah RM420. Peniaga terpaksa menjualnya pada harga RM350. Berapakah kerugiannya?",
        steps: [
          "Bandingkan Harga Kos (RM420) dan Harga Jual (RM350).",
          "Kerana Harga Jual lebih rendah daripada Harga Kos, peniaga mengalami RUGI.",
          "Rugi = RM420 - RM350 = RM70."
        ],
        options: ["RM60", "RM70", "RM80", "RM170"],
        answer: 1,
        explanation: "Rugi = Harga Kos (RM420) - Harga Jual (RM350) = RM70."
      },
      {
        sp: "3.1.2",
        visual: {
          type: "bar_model",
          topLabel: "Harga Asal: RM200 (100%)",
          part1: "Harga Selepas Diskaun (80% = RM160)",
          part2: "Diskaun 20% (RM40)",
          splitPct: 80,
          formula: "Diskaun = 20% × RM200 = RM40 | Harga Baharu = RM160",
          caption: "Nota Bergambar 3: Pengiraan Diskaun"
        },
        question: "Harga asal sepasang kasut ialah RM200. Sempena jualan murah, diskaun sebanyak 20% diberikan. Hitung harga kasut itu selepas diskaun.",
        steps: [
          "Kira nilai diskaun: 20% × RM200 = (20/100) × 200 = RM40.",
          "Tolakkan diskaun daripada harga asal: RM200 - RM40 = RM160.",
          "Atau terus darab 80% × RM200 = RM160."
        ],
        options: ["RM40", "RM140", "RM160", "RM180"],
        answer: 2,
        explanation: "Diskaun = RM40. Harga selepas diskaun = RM200 - RM40 = RM160."
      },
      {
        sp: "3.1.2",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Belian: RM250",
          part1: "Bayaran Sebenar: RM250 - RM30 = RM220",
          part2: "Rebat / Baucar: RM30",
          splitPct: 88,
          formula: "Rebat & Baucar = Potongan wang terus daripada jumlah bil",
          caption: "Nota Bergambar 4: Penggunaan Rebat dan Baucar"
        },
        question: "Aina membeli barang berjumlah RM250 dan menggunakan baucar rebat bernilai RM30. Berapakah wang yang perlu dibayar oleh Aina?",
        steps: [
          "Rebat dan baucar mengurangkan jumlah bayaran secara terus.",
          "Jumlah perlu dibayar = RM250 - RM30.",
          "Jawapan = RM220."
        ],
        options: ["RM210", "RM220", "RM230", "RM280"],
        answer: 1,
        explanation: "RM250 - RM30 = RM220."
      },
      {
        sp: "3.1.3",
        visual: {
          type: "bar_model",
          topLabel: "Resit (Bukti Tunai) vs Invois (Belian Kredit/Hutang)",
          part1: "Resit: Sudah dibayar penuh",
          part2: "Invois: Senarai barang & harga untuk dibayar",
          splitPct: 50,
          formula: "Invois = Sebelum bayar | Resit = Bukti selepas bayar",
          caption: "Nota Bergambar 5: Perbezaan Invois dan Resit"
        },
        question: "Dokumen perniagaan manakah yang dikeluarkan oleh penjual kepada pembeli sebagai bukti pembayaran telah diterima?",
        steps: [
          "Invois dikeluarkan sebelum bayaran dibuat untuk memaklumkan jumlah hutang.",
          "Resit dikeluarkan selepas pembeli membuat pembayaran sebagai bukti sah.",
          "Maka, jawapannya ialah Resit."
        ],
        options: ["Invois", "Resit", "Sebut harga", "Baucar"],
        answer: 1,
        explanation: "Resit ialah dokumen bukti penerimaan bayaran."
      },
      {
        sp: "3.1.4",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Bil Akhir: RM100 + RM6 = RM106",
          part1: "Harga Makanan: RM100",
          part2: "Cukai Perkhidmatan (6%): RM6",
          splitPct: 90,
          formula: "Cukai Perkhidmatan = 6% × RM100 = RM6 (Ditambah pada bil)",
          caption: "Nota Bergambar 6: Pengiraan Cukai Perkhidmatan (6%)"
        },
        question: "Harga makanan di sebuah restoran ialah RM100. Jika cukai perkhidmatan sebanyak 6% dikenakan, berapakah jumlah bil yang perlu dibayar?",
        steps: [
          "Kira cukai perkhidmatan: 6% × RM100 = RM6.",
          "Cukai ditambahkan kepada harga makanan: RM100 + RM6.",
          "Jumlah bil = RM106."
        ],
        options: ["RM94", "RM100", "RM106", "RM160"],
        answer: 2,
        explanation: "Cukai 6% × RM100 = RM6. Jumlah bil = RM100 + RM6 = RM106."
      },
      {
        sp: "3.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Wang Selepas 1 Tahun: RM5 000 + RM150 = RM5 150",
          part1: "Simpanan Pokok: RM5 000",
          part2: "Faedah (3% setahun): RM150",
          splitPct: 85,
          formula: "Faedah = Kadar % × Simpanan Pokok",
          caption: "Nota Bergambar 7: Faedah Simpanan Bank"
        },
        question: "Encik Lim menyimpan RM5 000 di dalam bank dengan kadar faedah 3% setahun. Hitung jumlah faedah yang diterimanya selepas 1 tahun.",
        steps: [
          "Faedah setahun = 3% × RM5 000.",
          "(3/100) × 5 000 = 3 × 50 = RM150.",
          "Jumlah faedah selepas 1 tahun ialah RM150."
        ],
        options: ["RM15", "RM150", "RM300", "RM5 150"],
        answer: 1,
        explanation: "3% × RM5 000 = RM150."
      },
      {
        sp: "3.2.2",
        visual: {
          type: "bar_model",
          topLabel: "Aset (Harta Dimiliki) vs Liabiliti (Hutang Perlu Dibayar)",
          part1: "Aset: Wang tunai, rumah, simpanan",
          part2: "Liabiliti: Pinjaman kereta, hutang kad kredit",
          splitPct: 50,
          formula: "Aset = Harta yang memberi nilai | Liabiliti = Tanggungan hutang",
          caption: "Nota Bergambar 8: Aset dan Liabiliti"
        },
        question: "Antara berikut, yang manakah merupakan LIABILITI?",
        steps: [
          "Aset ialah harta yang dimiliki seperti wang simpanan, rumah dan barang kemas.",
          "Liabiliti ialah tanggungan hutang yang wajib dibayar seperti pinjaman kereta.",
          "Maka, pinjaman perumahan ialah liabiliti."
        ],
        options: ["Wang simpanan bank", "Barang kemas", "Pinjaman perumahan", "Wang tunai di tangan"],
        answer: 2,
        explanation: "Pinjaman perumahan ialah tanggungan hutang (liabiliti)."
      },
      {
        sp: "3.3.1",
        visual: {
          type: "bar_model",
          topLabel: "Insurans & Takaful (Perlindungan Risiko Kewangan)",
          part1: "Tujuan: Melindungi diri & harta",
          part2: "Contoh: Kemalangan, kebakaran, perubatan",
          splitPct: 50,
          formula: "Insurans Konvensional | Takaful (Patuh Syariah - bantu-membantu)",
          caption: "Nota Bergambar 9: Kepentingan Insurans dan Takaful"
        },
        question: "Apakah tujuan utama seseorang membeli polisi insurans perubatan atau takaful?",
        steps: [
          "Insurans dan takaful memberi perlindungan kewangan apabila berlaku musibah.",
          "Ia membantu menampung kos rawatan hospital yang tinggi.",
          "Maka, ia mengurangkan beban kewangan semasa kecemasan."
        ],
        options: [
          "Mendapat keuntungan saham setiap hari",
          "Melindungi diri daripada beban kos rawatan apabila sakit atau kemalangan",
          "Mengelakkan daripada membayar cukai jalan",
          "Menggandakan wang simpanan dalam sebulan"
        ],
        answer: 1,
        explanation: "Insurans dan takaful melindungi pemegang polisi daripada beban kewangan akibat risiko kesihatan atau kemalangan."
      },
      {
        sp: "3.4.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Jualan: 10 baju × RM45 = RM450",
          part1: "Modal (Kos): 10 × RM30 = RM300",
          part2: "Untung Bersih: RM450 - RM300 = RM150",
          splitPct: 66,
          formula: "Untung = Jumlah Jualan - Jumlah Kos",
          caption: "Nota Bergambar 10: Penyelesaian Masalah Jual Beli (KBAT)"
        },
        question: "Puan Sara membeli 10 helai tudung dengan jumlah kos RM300. Dia menjual kesemuanya pada harga RM45 sehelai. Berapakah jumlah keuntungannya?",
        steps: [
          "Hitung jumlah hasil jualan: 10 × RM45 = RM450.",
          "Tolakkan jumlah kos: RM450 - RM300 = RM150.",
          "Keuntungan bersih = RM150."
        ],
        options: ["RM15", "RM150", "RM255", "RM750"],
        answer: 1,
        explanation: "Jumlah jualan = RM450. Untung = RM450 - RM300 = RM150."
      }
    ],
    quiz: [
      {
        visual: {
          type: "bar_model",
          topLabel: "Harga Jual: RM95",
          part1: "Harga Kos: RM68",
          part2: "Untung (?)",
          splitPct: 70,
          formula: "RM95 - RM68",
          caption: "Rajah 1"
        },
        question: "Harga kos sebuah beg ialah RM68 dan dijual pada harga RM95. Hitung keuntungan.",
        options: ["RM27", "RM33", "RM37", "RM163"],
        answer: 0,
        explanation: "RM95 - RM68 = RM27."
      },
      {
        question: "Harga kos sebuah jam tangan ialah RM240. Peniaga menjualnya dengan kerugian RM35. Berapakah harga jual jam itu?",
        options: ["RM205", "RM215", "RM275", "RM285"],
        answer: 0,
        explanation: "Harga Jual = RM240 - RM35 = RM205."
      },
      {
        question: "Sebuah meja dijual pada harga RM320 dengan keuntungan RM75. Hitung harga kos meja tersebut.",
        options: ["RM245", "RM255", "RM395", "RM235"],
        answer: 0,
        explanation: "Harga Kos = RM320 - RM75 = RM245."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Harga Asal: RM150",
          part1: "Harga Jual: RM120",
          part2: "Diskaun = RM30 (?%)",
          splitPct: 80,
          formula: "(RM30 ÷ RM150) × 100%",
          caption: "Rajah 2"
        },
        question: "Harga asal sehelai jaket ialah RM150 dan dijual pada harga RM120 selepas diskaun. Hitung peratus diskaun yang diberikan.",
        options: ["15%", "20%", "25%", "30%"],
        answer: 1,
        explanation: "Diskaun = RM30. Peratus diskaun = (30 ÷ 150) × 100% = 20%."
      },
      {
        question: "Harga sebuah ketuhar ialah RM400. Jika diskaun 15% diberikan, berapakah harga selepas diskaun?",
        options: ["RM60", "RM340", "RM360", "RM385"],
        answer: 1,
        explanation: "Diskaun = 15% × RM400 = RM60. Harga baharu = RM400 - RM60 = RM340."
      },
      {
        question: "Farah membeli dua pasang baju bernilai RM180 dan menggunakan baucar rebat RM25. Berapakah baki yang perlu dibayar?",
        options: ["RM145", "RM155", "RM165", "RM205"],
        answer: 1,
        explanation: "RM180 - RM25 = RM155."
      },
      {
        question: "Antara berikut, yang manakah ialah ASET?",
        options: ["Pinjaman pendidikan", "Hutang kad kredit", "Rumah kediaman milik sendiri", "Pinjaman kereta"],
        answer: 2,
        explanation: "Rumah milik sendiri ialah harta (aset), manakala pinjaman dan hutang ialah liabiliti."
      },
      {
        question: "Harga seunit telefon ialah RM1 200. Cukai jualan sebanyak 10% dikenakan. Hitung jumlah harga termasuk cukai.",
        options: ["RM1 080", "RM1 210", "RM1 320", "RM1 400"],
        answer: 2,
        explanation: "Cukai = 10% × RM1 200 = RM120. Jumlah = RM1 200 + RM120 = RM1 320."
      },
      {
        question: "Encik Tan menyimpan RM8 000 dengan kadar faedah 4% setahun. Berapakah jumlah wangnya selepas 1 tahun?",
        options: ["RM320", "RM8 032", "RM8 320", "RM8 400"],
        answer: 2,
        explanation: "Faedah = 4% × RM8 000 = RM320. Jumlah wang = RM8 000 + RM320 = RM8 320."
      },
      {
        question: "Dividen sebanyak 5% diisytiharkan ke atas pelaburan RM6 000. Hitung nilai dividen tersebut.",
        options: ["RM30", "RM300", "RM500", "RM6 300"],
        answer: 1,
        explanation: "5% × RM6 000 = RM300."
      },
      {
        question: "Manakah antara berikut menunjukkan situasi RUGI?",
        options: [
          "Harga kos RM50, Harga jual RM65",
          "Harga kos RM120, Harga jual RM120",
          "Harga kos RM90, Harga jual RM78",
          "Harga kos RM200, Harga jual RM240"
        ],
        answer: 2,
        explanation: "Apabila Harga Jual (RM78) kurang daripada Harga Kos (RM90), peniaga mengalami kerugian."
      },
      {
        question: "Sebuah kedai memberi rebat RM15 bagi setiap pembelian RM100. Jika Amir berbelanja RM300, berapakah jumlah rebat yang diperoleh?",
        options: ["RM15", "RM30", "RM45", "RM60"],
        answer: 2,
        explanation: "RM300 mengandungi 3 kali RM100, maka rebat = 3 × RM15 = RM45."
      },
      {
        question: "Harga asal kamera ialah RM800. Selepas diskaun 25%, berapakah wang yang dapat dijimatkan?",
        options: ["RM150", "RM200", "RM250", "RM600"],
        answer: 1,
        explanation: "Wang yang dijimatkan = nilai diskaun = 25% × RM800 = RM200."
      },
      {
        question: "Apakah perbezaan utama antara Takaful dengan Insurans konvensional?",
        options: [
          "Takaful berdasarkan konsep syariah dan saling membantu",
          "Takaful hanya untuk kenderaan sahaja",
          "Insurans tidak mempunyai polisi bertulis",
          "Takaful tidak memerlukan caruman"
        ],
        answer: 0,
        explanation: "Takaful beroperasi berlandaskan prinsip syariah melalui konsep kerjasama dan saling membantu."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Jualan 20 kotak × RM18 = RM360",
          part1: "Kos Belian: RM250",
          part2: "Untung (?)",
          splitPct: 69,
          formula: "RM360 - RM250",
          caption: "Rajah 3"
        },
        question: "Seorang penjaja membeli 20 kotak air mineral dengan harga RM250 dan menjual semuanya pada harga RM18 sekotak. Hitung keuntungannya.",
        options: ["RM90", "RM110", "RM130", "RM150"],
        answer: 1,
        explanation: "Jumlah jualan = 20 × RM18 = RM360. Untung = RM360 - RM250 = RM110."
      },
      {
        question: "Harga bil makan malam ialah RM80. Jika dikenakan cukai perkhidmatan 6%, berapakah nilai cukai tersebut?",
        options: ["RM4.80", "RM6.00", "RM8.00", "RM84.80"],
        answer: 0,
        explanation: "6% × RM80 = (6/100) × 80 = RM4.80."
      },
      {
        question: "Puan Mei ada aset bernilai RM45 000 dan liabiliti bernilai RM18 500. Hitung nilai harta bersihnya.",
        options: ["RM26 500", "RM27 500", "RM63 500", "RM25 500"],
        answer: 0,
        explanation: "Harta bersih = Aset (RM45 000) - Liabiliti (RM18 500) = RM26 500."
      },
      {
        question: "Sebuah basikal berharga RM500 diberi diskaun 10% dan kemudian rebat RM20. Berapakah harga akhir basikal itu?",
        options: ["RM430", "RM450", "RM470", "RM480"],
        answer: 0,
        explanation: "Selepas diskaun 10%: RM500 - RM50 = RM450. Selepas rebat RM20: RM450 - RM20 = RM430."
      },
      {
        question: "Dokumen manakah yang menyenaraikan kuantiti dan harga barang yang dipesan secara kredit sebelum bayaran dibuat?",
        options: ["Resit", "Invois", "Penyata bank", "Cek"],
        answer: 1,
        explanation: "Invois ialah penyata tuntutan bayaran bagi barang yang dibeli secara kredit."
      },
      {
        question: "Modal perniagaan Ali ialah RM1 200. Pada hari pertama dia mendapat jualan RM750 dan hari kedua RM680. Hitung keuntungan bersih Ali.",
        options: ["RM130", "RM230", "RM330", "RM1 430"],
        answer: 1,
        explanation: "Jumlah jualan = RM750 + RM680 = RM1 430. Untung = RM1 430 - RM1 200 = RM230."
      }
    ]
  },
];
  {
    id: "t6_bab4",
    title: "Tajuk 4: Masa dan Waktu (Zon Masa Dunia)",
    guided: [
      {
        sp: "4.1.1",
        visual: {
          type: "earth_time",
          caption: "Nota Bergambar 1: Putaran Bumi di atas Paksinya (Buku Teks m/s 148)"
        },
        question: "Berdasarkan rajah di atas, apakah yang menyebabkan berlakunya kejadian siang dan malam serta perbezaan waktu di dunia?",
        steps: [
          "Bumi berputar di atas paksinya dari arah barat ke timur.",
          "Bahagian Bumi yang menghadap Matahari menjadi terang (waktu siang).",
          "Bahagian Bumi yang membelakangi Matahari menjadi gelap (waktu malam)."
        ],
        options: [
          "Peredaran Bulan mengelilingi Bumi",
          "Putaran Bumi di atas paksinya",
          "Perubahan musim sejuk dan panas",
          "Jarak Bumi dengan bintang lain"
        ],
        answer: 1,
        explanation: "Putaran Bumi di atas paksinya selama 24 jam menyebabkan bahagian berbeza menerima cahaya Matahari pada masa berlainan."
      },
      {
        sp: "4.1.1",
        visual: {
          type: "timezone",
          west: { city: "New York", gmt: "GMT -5", time: "Waktu Lebih Lewat" },
          center: { city: "Greenwich", gmt: "GMT 0", time: "Garisan Rujukan" },
          east: { city: "Kuala Lumpur", gmt: "GMT +8", time: "Waktu Lebih Awal" },
          caption: "Nota Bergambar 2: Meridian Greenwich (GMT 0) sebagai Rujukan Zon Masa"
        },
        question: "Negara manakah yang akan mengalami waktu siang LEBIH AWAL berbanding London (GMT 0)?",
        steps: [
          "Bumi berputar dari barat ke timur, jadi kawasan di sebelah TIMUR menerima cahaya Matahari lebih awal.",
          "Kuala Lumpur (GMT +8) terletak di sebelah timur London (GMT 0).",
          "Maka, Kuala Lumpur mengalami waktu lebih awal (8 jam lebih awal) daripada London."
        ],
        options: [
          "Kuala Lumpur (GMT +8)",
          "New York (GMT -5)",
          "Mexico City (GMT -6)",
          "Los Angeles (GMT -8)"
        ],
        answer: 0,
        explanation: "Bandar di sebelah timur Meridian Greenwich (GMT +) mempunyai waktu lebih awal."
      },
      {
        sp: "4.1.2",
        visual: {
          type: "timezone",
          west: { city: "London", gmt: "GMT 0", time: "2:00 a.m. (Selasa)" },
          center: { city: "Beza = 8 jam", gmt: "8 - 0 = 8", time: "Tambah (+) 8 jam" },
          east: { city: "Kuala Lumpur", gmt: "GMT +8", time: "10:00 a.m. (Selasa)" },
          caption: "Nota Bergambar 3: Menentukan Waktu di Sebelah Timur (Tambah Jam)"
        },
        question: "Kuala Lumpur (GMT +8) berada 8 jam lebih awal daripada London (GMT 0). Jika waktu di London ialah 2:00 a.m. hari Selasa, pukul berapakah waktu di Kuala Lumpur?",
        steps: [
          "Kuala Lumpur berada di sebelah timur London, jadi waktu lebih awal (TAMBAH 8 jam).",
          "2:00 a.m. + 8 jam = 10:00 a.m.",
          "Hari masih sama iaitu hari Selasa."
        ],
        options: [
          "6:00 p.m. (Isnin)",
          "10:00 a.m. (Selasa)",
          "10:00 p.m. (Selasa)",
          "6:00 a.m. (Selasa)"
        ],
        answer: 1,
        explanation: "2:00 a.m. + 8 jam = 10:00 a.m. hari Selasa."
      },
      {
        sp: "4.1.2",
        visual: {
          type: "timezone",
          west: { city: "Mexico City", gmt: "GMT -6", time: "8:12 p.m. (Isnin)" },
          center: { city: "Greenwich", gmt: "GMT 0", time: "2:12 a.m. (Selasa)" },
          east: { city: "Beza = 6 jam", gmt: "Tolak 6 jam", time: "Undur ke hari Isnin" },
          caption: "Nota Bergambar 4: Menentukan Waktu di Sebelah Barat (Buku Teks m/s 149)"
        },
        question: "Waktu di Greenwich (GMT 0) ialah 2:12 a.m. hari Selasa. Mexico City (GMT -6) berada 6 jam lebih lewat. Pukul berapakah waktu di Mexico City?",
        steps: [
          "Mexico City berada di sebelah barat, jadi waktu lebih lewat (TOLAK 6 jam).",
          "Tolak 2 jam 12 minit dahulu untuk sampai ke 12:00 tengah malam (Isnin).",
          "Baki tolak 3 jam 48 minit lagi → 8:12 p.m. hari Isnin."
        ],
        options: [
          "8:12 a.m. (Selasa)",
          "8:12 p.m. (Isnin)",
          "8:12 p.m. (Selasa)",
          "9:12 p.m. (Isnin)"
        ],
        answer: 1,
        explanation: "2:12 a.m. Selasa tolak 6 jam menjadi 8:12 p.m. hari Isnin."
      },
      {
        sp: "4.1.2",
        visual: {
          type: "timezone",
          west: { city: "Kaherah", gmt: "GMT +2", time: "6:00 a.m." },
          center: { city: "Beza = 6 jam", gmt: "8 - 2 = 6", time: "Kedua-duanya Timur" },
          east: { city: "Kuala Lumpur", gmt: "GMT +8", time: "12:00 tengah hari" },
          caption: "Nota Bergambar 5: Beza Masa Dua Bandar di Zon Timur (GMT +)"
        },
        question: "Kaherah berada di GMT +2 manakala Kuala Lumpur berada di GMT +8. Berapakah beza masa antara kedua-dua bandar ini?",
        steps: [
          "Kedua-dua bandar berada di zon timur (tanda + yang sama).",
          "Tolakkan nilai zon masa: 8 - 2 = 6 jam.",
          "Kuala Lumpur 6 jam lebih awal daripada Kaherah."
        ],
        options: ["4 jam", "6 jam", "8 jam", "10 jam"],
        answer: 1,
        explanation: "Kedua-duanya di zon GMT +, jadi beza masa = 8 - 2 = 6 jam."
      },
      {
        sp: "4.1.2",
        visual: {
          type: "timezone",
          west: { city: "New York", gmt: "GMT -5", time: "Barat (5 jam)" },
          center: { city: "Greenwich", gmt: "GMT 0", time: "5 + 8 = 13 jam" },
          east: { city: "Kuala Lumpur", gmt: "GMT +8", time: "Timur (8 jam)" },
          caption: "Nota Bergambar 6: Beza Masa Merentasi GMT 0 (Barat & Timur)"
        },
        question: "New York berada di zon GMT -5 manakala Kuala Lumpur berada di zon GMT +8. Hitung beza masa antara New York dengan Kuala Lumpur.",
        steps: [
          "New York (GMT -5) di sebelah barat Greenwich, Kuala Lumpur (GMT +8) di sebelah timur.",
          "Apabila berlainan arah (Barat & Timur), TAMBAHKAN kedua-dua angka: 5 + 8.",
          "Beza masa = 13 jam."
        ],
        options: ["3 jam", "8 jam", "13 jam", "15 jam"],
        answer: 2,
        explanation: "Berlainan arah dari GMT 0: 5 jam + 8 jam = 13 jam."
      },
      {
        sp: "4.1.2",
        visual: {
          type: "timezone",
          west: { city: "Kuala Lumpur", gmt: "GMT +8", time: "3:30 p.m." },
          center: { city: "Beza = +1 jam", gmt: "9 - 8 = 1", time: "Tokyo lebih awal" },
          east: { city: "Tokyo", gmt: "GMT +9", time: "4:30 p.m." },
          caption: "Nota Bergambar 7: Kuala Lumpur (GMT +8) dan Tokyo (GMT +9)"
        },
        question: "Waktu di Kuala Lumpur (GMT +8) ialah jam 1530. Pukul berapakah waktu di Tokyo (GMT +9) dalam sistem 24 jam?",
        steps: [
          "Tokyo (GMT +9) berada 1 jam lebih awal daripada Kuala Lumpur (GMT +8).",
          "Tambahkan 1 jam kepada jam 1530.",
          "Jam 1530 + 1 jam = Jam 1630."
        ],
        options: ["Jam 1430", "Jam 1630", "Jam 1730", "Jam 0430"],
        answer: 1,
        explanation: "Tokyo 1 jam lebih awal: Jam 1530 + 1 jam = Jam 1630."
      },
      {
        sp: "4.1.2",
        visual: {
          type: "timezone",
          west: { city: "Riyadh", gmt: "GMT +3", time: "10:15 a.m." },
          center: { city: "Beza = 5 jam", gmt: "8 - 3 = 5", time: "Riyadh lebih lewat" },
          east: { city: "Kuala Lumpur", gmt: "GMT +8", time: "3:15 p.m." },
          caption: "Nota Bergambar 8: Menentukan Waktu di Riyadh (GMT +3)"
        },
        question: "Waktu di Kuala Lumpur (GMT +8) ialah 3:15 p.m. Hitung waktu di Riyadh (GMT +3).",
        steps: [
          "Beza masa antara Kuala Lumpur (+8) dan Riyadh (+3) ialah 8 - 3 = 5 jam.",
          "Riyadh terletak lebih ke barat daripada Kuala Lumpur, jadi waktunya lebih lewat (TOLAK 5 jam).",
          "3:15 p.m. - 5 jam = 10:15 a.m."
        ],
        options: ["8:15 p.m.", "10:15 a.m.", "10:15 p.m.", "11:15 a.m."],
        answer: 1,
        explanation: "3:15 p.m. tolak 5 jam = 10:15 a.m."
      },
      {
        sp: "4.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Waktu Tiba di Tokyo = Waktu Berlepas + Tempoh Penerbangan + Beza Zon Masa",
          part1: "Berlepas KL: 8:00 a.m. + 7 jam terbang = 3:00 p.m. (waktu KL)",
          part2: "Tukar ke waktu Tokyo (+1 jam): 4:00 p.m.",
          splitPct: 60,
          formula: "8:00 a.m. + 7 jam + 1 jam = 4:00 p.m.",
          caption: "Nota Bergambar 9: Masalah Penerbangan Merentasi Zon Masa"
        },
        question: "Sebuah kapal terbang berlepas dari Kuala Lumpur (GMT +8) pada pukul 8:00 a.m. menuju ke Tokyo (GMT +9). Tempoh penerbangan ialah 7 jam. Pukul berapakah waktu tempatan Tokyo semasa kapal terbang itu mendarat?",
        steps: [
          "Kira waktu mendarat mengikut waktu Kuala Lumpur: 8:00 a.m. + 7 jam = 3:00 p.m.",
          "Tukarkan kepada waktu tempatan Tokyo (GMT +9, iaitu +1 jam lebih awal).",
          "3:00 p.m. + 1 jam = 4:00 p.m."
        ],
        options: ["2:00 p.m.", "3:00 p.m.", "4:00 p.m.", "5:00 p.m."],
        answer: 2,
        explanation: "Waktu KL semasa tiba = 3:00 p.m., tambah 1 jam beza zon Tokyo = 4:00 p.m."
      },
      {
        sp: "4.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Penerbangan KL (GMT +8) ke London (GMT 0)",
          part1: "Berlepas KL: 11:00 p.m. + 13 jam terbang = 12:00 t/hari (KL)",
          part2: "Waktu London (-8 jam): 4:00 a.m. (hari berikutnya)",
          splitPct: 55,
          formula: "11:00 p.m. (Isnin) + 13 jam - 8 jam = 4:00 a.m. (Selasa)",
          caption: "Nota Bergambar 10: Penerbangan ke Barat (Tolak Beza Zon Masa)"
        },
        question: "Aiman berlepas dari Kuala Lumpur (GMT +8) pada pukul 11:00 p.m. hari Isnin ke London (GMT 0). Penerbangan mengambil masa 13 jam. Nyatakan waktu dan hari dia tiba di London.",
        steps: [
          "Waktu KL semasa tiba: 11:00 p.m. (Isnin) + 13 jam = 12:00 tengah hari (Selasa).",
          "London (GMT 0) adalah 8 jam lebih lewat daripada KL (GMT +8).",
          "12:00 tengah hari (Selasa) - 8 jam = 4:00 a.m. hari Selasa."
        ],
        options: [
          "4:00 a.m. (Selasa)",
          "8:00 p.m. (Selasa)",
          "4:00 p.m. (Isnin)",
          "12:00 a.m. (Selasa)"
        ],
        answer: 0,
        explanation: "Tiba pada 12:00 tengah hari Selasa waktu KL, tolak 8 jam = 4:00 a.m. hari Selasa waktu London."
      }
    ],
    quiz: [
      {
        visual: {
          type: "earth_time",
          caption: "Rajah 1"
        },
        question: "Bumi berputar lengkap di atas paksinya dalam tempoh berapa jam?",
        options: ["12 jam", "24 jam", "30 jam", "365 jam"],
        answer: 1,
        explanation: "Bumi mengambil masa 24 jam untuk melengkapkan satu putaran penuh."
      },
      {
        question: "Garisan longitud rujukan utama bagi zon masa dunia dikenali sebagai...",
        options: ["Garisan Khatulistiwa", "Meridian Greenwich (GMT 0)", "Garisan Sartan", "Kutub Utara"],
        answer: 1,
        explanation: "Meridian Greenwich (GMT 0) menjadi rujukan utama zon masa antarabangsa."
      },
      {
        visual: {
          type: "timezone",
          west: { city: "London", gmt: "GMT 0", time: "9:00 a.m." },
          center: { city: "Beza = +8 jam", gmt: "GMT +8", time: "Tambah 8 jam" },
          east: { city: "Kuala Lumpur", gmt: "GMT +8", time: "?" },
          caption: "Rajah 2"
        },
        question: "Jika waktu di London (GMT 0) ialah 9:00 a.m., pukul berapakah waktu di Kuala Lumpur (GMT +8)?",
        options: ["1:00 a.m.", "5:00 p.m.", "4:00 p.m.", "6:00 p.m."],
        answer: 1,
        explanation: "9:00 a.m. + 8 jam = 5:00 p.m."
      },
      {
        question: "Waktu di Kuala Lumpur (GMT +8) ialah 6:00 p.m. Hitung waktu di London (GMT 0).",
        options: ["10:00 a.m.", "2:00 a.m.", "11:00 a.m.", "9:00 a.m."],
        answer: 0,
        explanation: "6:00 p.m. tolak 8 jam = 10:00 a.m."
      },
      {
        question: "Bandar P berada di zon GMT +3 dan Bandar Q berada di zon GMT +9. Berapakah beza masa antara kedua-dua bandar itu?",
        options: ["3 jam", "6 jam", "9 jam", "12 jam"],
        answer: 1,
        explanation: "9 - 3 = 6 jam."
      },
      {
        visual: {
          type: "timezone",
          west: { city: "Chicago", gmt: "GMT -6", time: "Barat" },
          center: { city: "GMT 0", gmt: "6 + 8", time: "Merentas GMT 0" },
          east: { city: "Singapura", gmt: "GMT +8", time: "Timur" },
          caption: "Rajah 3"
        },
        question: "Hitung beza masa antara Chicago (GMT -6) dengan Singapura (GMT +8).",
        options: ["2 jam", "8 jam", "14 jam", "16 jam"],
        answer: 2,
        explanation: "6 + 8 = 14 jam."
      },
      {
        question: "Waktu di Sydney (GMT +10) ialah 11:30 a.m. Pukul berapakah waktu di Kuala Lumpur (GMT +8)?",
        options: ["9:30 a.m.", "1:30 p.m.", "10:30 a.m.", "8:30 a.m."],
        answer: 0,
        explanation: "Kuala Lumpur 2 jam lebih lewat daripada Sydney: 11:30 a.m. - 2 jam = 9:30 a.m."
      },
      {
        question: "Waktu di Kuala Lumpur (GMT +8) ialah jam 2100. Nyatakan waktu di Seoul (GMT +9) dalam sistem 24 jam.",
        options: ["Jam 2000", "Jam 2200", "Jam 2300", "Jam 1000"],
        answer: 1,
        explanation: "Seoul 1 jam lebih awal: Jam 2100 + 1 jam = Jam 2200."
      },
      {
        question: "Waktu di Greenwich (GMT 0) ialah 1:30 a.m. hari Rabu. New York berada di zon GMT -5. Nyatakan waktu dan hari di New York.",
        options: [
          "8:30 p.m. (Selasa)",
          "6:30 a.m. (Rabu)",
          "8:30 a.m. (Selasa)",
          "7:30 p.m. (Selasa)"
        ],
        answer: 0,
        explanation: "1:30 a.m. Rabu tolak 5 jam = 8:30 p.m. hari Selasa."
      },
      {
        question: "Antara bandar berikut, yang manakah mengalami waktu PALING AWAL?",
        options: [
          "Dubai (GMT +4)",
          "Bangkok (GMT +7)",
          "Tokyo (GMT +9)",
          "Auckland (GMT +12)"
        ],
        answer: 3,
        explanation: "Auckland (GMT +12) mempunyai nilai positif paling besar di sebelah timur, maka waktunya paling awal."
      },
      {
        question: "Waktu di Jakarta (GMT +7) ialah 4:45 p.m. Hitung waktu di Makkah (GMT +3).",
        options: ["12:45 p.m.", "8:45 p.m.", "1:45 p.m.", "11:45 a.m."],
        answer: 0,
        explanation: "Beza masa = 7 - 3 = 4 jam. 4:45 p.m. - 4 jam = 12:45 p.m."
      },
      {
        question: "Jika waktu di Los Angeles (GMT -8) ialah 3:00 p.m. hari Ahad, pukul berapakah waktu di Greenwich (GMT 0)?",
        options: [
          "7:00 a.m. (Ahad)",
          "11:00 p.m. (Ahad)",
          "11:00 a.m. (Isnin)",
          "7:00 p.m. (Ahad)"
        ],
        answer: 1,
        explanation: "Greenwich 8 jam lebih awal daripada Los Angeles: 3:00 p.m. + 8 jam = 11:00 p.m. hari Ahad."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Penerbangan KL (GMT +8) → Dubai (GMT +4)",
          part1: "Berlepas KL: 2:00 p.m. + 7 jam terbang = 9:00 p.m. (KL)",
          part2: "Waktu Dubai (-4 jam): 5:00 p.m.",
          splitPct: 55,
          formula: "2:00 p.m. + 7 jam - 4 jam = 5:00 p.m.",
          caption: "Rajah 4: Penerbangan ke Dubai"
        },
        question: "Penerbangan dari Kuala Lumpur (GMT +8) ke Dubai (GMT +4) mengambil masa 7 jam. Jika pesawat berlepas pada pukul 2:00 p.m. waktu KL, pukul berapakah ia tiba mengikut waktu Dubai?",
        options: ["5:00 p.m.", "9:00 p.m.", "1:00 a.m.", "6:00 p.m."],
        answer: 0,
        explanation: "Tiba waktu KL = 9:00 p.m., tolak 4 jam beza zon Dubai = 5:00 p.m."
      },
      {
        question: "Perlawanan bola sepak di Madrid (GMT +1) bermula pada pukul 8:00 p.m. Pukul berapakah penonton di Kuala Lumpur (GMT +8) menonton siaran langsung itu?",
        options: [
          "1:00 a.m. (hari berikutnya)",
          "3:00 a.m. (hari berikutnya)",
          "1:00 p.m. (hari sama)",
          "4:00 a.m. (hari berikutnya)"
        ],
        answer: 1,
        explanation: "Beza masa = 8 - 1 = 7 jam. 8:00 p.m. + 7 jam = 3:00 a.m. hari berikutnya."
      },
      {
        question: "Beza masa antara Bandar X dengan Bandar Y (GMT +8) ialah 5 jam. Jika Bandar X lebih lewat daripada Bandar Y, apakah zon masa Bandar X?",
        options: ["GMT +3", "GMT +13", "GMT -5", "GMT +5"],
        answer: 0,
        explanation: "Lebih lewat 5 jam daripada GMT +8: 8 - 5 = GMT +3."
      },
      {
        question: "Sebuah kapal terbang berlepas dari Singapura (GMT +8) pada jam 0930 dan tiba di Perth (GMT +8) pada jam 1445. Hitung tempoh penerbangan itu.",
        options: ["4 jam 15 minit", "5 jam 15 minit", "5 jam 45 minit", "6 jam 15 minit"],
        answer: 1,
        explanation: "Zon masa sama (GMT +8), jadi tempoh = 1445 - 0930 = 5 jam 15 minit."
      },
      {
        question: "Waktu di Paris (GMT +1) ialah 10:20 a.m. Pukul berapakah waktu di Istanbul (GMT +3)?",
        options: ["8:20 a.m.", "12:20 p.m.", "1:20 p.m.", "11:20 a.m."],
        answer: 1,
        explanation: "Istanbul 2 jam lebih awal daripada Paris: 10:20 a.m. + 2 jam = 12:20 p.m."
      },
      {
        question: "Mesyuarat dalam talian diadakan pada pukul 9:00 a.m. waktu London (GMT 0). Jika mesyuarat itu berlangsung selama 2 jam 30 minit, pukul berapakah ia tamat mengikut waktu Malaysia (GMT +8)?",
        options: ["5:00 p.m.", "7:30 p.m.", "6:30 p.m.", "8:30 p.m."],
        answer: 1,
        explanation: "Mula waktu Malaysia = 9:00 a.m. + 8 jam = 5:00 p.m. Tamat = 5:00 p.m. + 2 jam 30 minit = 7:30 p.m."
      },
      {
        question: "Mengapakah waktu di sebelah timur lebih awal berbanding waktu di sebelah barat?",
        options: [
          "Kerana Bumi berputar dari arah timur ke barat",
          "Kerana Bumi berputar dari arah barat ke timur",
          "Kerana Matahari bergerak mengelilingi Bumi",
          "Kerana tarikan graviti Bulan"
        ],
        answer: 1,
        explanation: "Putaran Bumi dari barat ke timur menyebabkan kawasan timur menghadap Matahari terlebih dahulu."
      },
      {
        question: "Waktu di Tokyo (GMT +9) ialah 1:00 a.m. hari Jumaat. Hitung waktu dan hari di Kuala Lumpur (GMT +8).",
        options: [
          "12:00 tengah malam (Khamis)",
          "2:00 a.m. (Jumaat)",
          "12:00 tengah hari (Khamis)",
          "11:00 p.m. (Khamis)"
        ],
        answer: 0,
        explanation: "Kuala Lumpur 1 jam lebih lewat daripada Tokyo: 1:00 a.m. Jumaat - 1 jam = 12:00 tengah malam Khamis."
      }
    ]
  },
];
  {
    id: "t6_bab5",
    title: "Tajuk 5: Ukuran dan Sukatan (Kaedah Unitari)",
    guided: [
      {
        sp: "5.1.1",
        visual: {
          type: "bar_model",
          topLabel: "Buku A: Tebal = 2 cm + 4 cm = 6 cm (3 kali tebal Buku B)",
          part1: "Buku B: Tebal 2 cm → Jisim 500 g",
          part2: "Buku A (6 cm): 3 × 500 g = 1 500 g = 1.5 kg",
          splitPct: 35,
          formula: "6 cm ÷ 2 cm = 3 kali ganda → 3 × 500 g = 1 500 g = 1.5 kg",
          caption: "Nota Bergambar 1: Hubungan Panjang & Jisim (Buku Teks m/s 163)"
        },
        question: "Buku B mempunyai ketebalan 2 cm dan jisim 500 g. Buku A mempunyai panjang dan lebar yang sama tetapi tebalnya lebih 4 cm daripada Buku B. Hitung jisim, dalam kg, bagi Buku A.",
        steps: [
          "Cari ketebalan Buku A: 2 cm + 4 cm = 6 cm.",
          "Bandingkan ketebalan: 6 cm ialah 3 kali ketebalan Buku B (6 ÷ 2 = 3).",
          "Hitung jisim Buku A: 3 × 500 g = 1 500 g. Tukar ke kg: 1 500 ÷ 1 000 = 1.5 kg."
        ],
        options: ["1.0 kg", "1.5 kg", "2.0 kg", "2.5 kg"],
        answer: 1,
        explanation: "Tebal Buku A = 6 cm (3 × 2 cm). Jisim = 3 × 500 g = 1 500 g = 1.5 kg."
      },
      {
        sp: "5.1.1",
        visual: {
          type: "bar_model",
          topLabel: "Rod Besi 12 m dipotong kepada A (3 m), B (5 m) dan C (4 m)",
          part1: "Langkah 1 (1 m): 2.664 kg ÷ 3 = 0.888 kg",
          part2: "Langkah 2 (Rod B, 5 m): 5 × 0.888 kg = 4.44 kg",
          splitPct: 48,
          formula: "Kaedah Unitari: Cari nilai 1 unit (1 m) dahulu!",
          caption: "Nota Bergambar 2: Masalah Rod Besi (Buku Teks m/s 163)"
        },
        question: "Sebatang rod besi 12 m dipotong kepada 3 bahagian: A (3 m), B (5 m) dan C (4 m). Jisim rod besi A ialah 2.664 kg. Berapakah jisim bagi rod besi yang terpanjang?",
        steps: [
          "Langkah 1: Cari jisim untuk 1 m rod besi → 2.664 kg ÷ 3 = 0.888 kg.",
          "Langkah 2: Rod terpanjang ialah rod B (5 m).",
          "Hitung jisim rod B: 5 × 0.888 kg = 4.440 kg (atau 4.44 kg)."
        ],
        options: ["3.552 kg", "4.44 kg", "5.328 kg", "0.888 kg"],
        answer: 1,
        explanation: "1 m = 2.664 ÷ 3 = 0.888 kg. Rod terpanjang (5 m) = 5 × 0.888 kg = 4.44 kg."
      },
      {
        sp: "5.1.2",
        visual: {
          type: "bar_model",
          topLabel: "Jarak 100 km menggunakan 8 ℓ petrol",
          part1: "1 ℓ petrol = 100 km ÷ 8 = 12.5 km",
          part2: "20 ℓ petrol = 20 × 12.5 km = 250 km",
          splitPct: 45,
          formula: "Cari jarak untuk 1 ℓ dahulu, kemudian darab 20 ℓ",
          caption: "Nota Bergambar 3: Hubungan Panjang & Isi Padu Cecair"
        },
        question: "Sebuah kereta memerlukan 8 ℓ petrol untuk bergerak sejauh 100 km. Berapakah jarak yang dapat dilalui dengan 20 ℓ petrol?",
        steps: [
          "Cari jarak bagi 1 ℓ petrol: 100 km ÷ 8 = 12.5 km.",
          "Darabkan dengan 20 ℓ: 20 × 12.5 km = 250 km.",
          "Jawapan = 250 km."
        ],
        options: ["200 km", "225 km", "250 km", "280 km"],
        answer: 2,
        explanation: "1 ℓ = 12.5 km, maka 20 ℓ = 20 × 12.5 km = 250 km."
      },
      {
        sp: "5.1.3",
        visual: {
          type: "bar_model",
          topLabel: "500 g gula melarut dalam 2.5 ℓ air",
          part1: "1 ℓ air = 500 g ÷ 2.5 = 200 g gula",
          part2: "4 ℓ air = 4 × 200 g = 800 g gula",
          splitPct: 45,
          formula: "500 g ÷ 2.5 ℓ = 200 g setiap 1 ℓ",
          caption: "Nota Bergambar 4: Hubungan Jisim & Isi Padu Cecair"
        },
        question: "Sebanyak 500 g gula dilarutkan ke dalam 2.5 ℓ air untuk membuat air sirap. Berapakah jisim gula yang diperlukan untuk 4 ℓ air dengan kepekatan yang sama?",
        steps: [
          "Cari jisim gula bagi 1 ℓ air: 500 g ÷ 2.5 = 5 000 ÷ 25 = 200 g.",
          "Darabkan dengan 4 ℓ air: 4 × 200 g = 800 g.",
          "Jawapan = 800 g (atau 0.8 kg)."
        ],
        options: ["600 g", "750 g", "800 g", "1 000 g"],
        answer: 2,
        explanation: "1 ℓ air perlukan 200 g gula. Untuk 4 ℓ = 4 × 200 g = 800 g."
      },
      {
        sp: "5.1.1",
        visual: {
          type: "bar_model",
          topLabel: "6 m kain berjisim 1.44 kg",
          part1: "1 m kain = 1.44 kg ÷ 6 = 0.24 kg (240 g)",
          part2: "2.5 m kain = 2.5 × 240 g = 600 g",
          splitPct: 50,
          formula: "1.44 kg = 1 440 g → 1 440 g ÷ 6 = 240 g/m",
          caption: "Nota Bergambar 5: Kaedah Unitari Melibatkan Perpuluhan"
        },
        question: "Jisim bagi 6 m gulung kain ialah 1.44 kg. Hitung jisim, dalam g, bagi 2.5 m kain yang sama.",
        steps: [
          "Tukar 1.44 kg kepada gram: 1.44 × 1 000 = 1 440 g.",
          "Cari jisim 1 m kain: 1 440 g ÷ 6 = 240 g.",
          "Hitung jisim 2.5 m: 2.5 × 240 g = 600 g."
        ],
        options: ["480 g", "540 g", "600 g", "720 g"],
        answer: 2,
        explanation: "1 m = 240 g. Maka 2.5 m = 2.5 × 240 g = 600 g."
      },
      {
        sp: "5.1.2",
        visual: {
          type: "bar_model",
          topLabel: "Panjang Paip: 15 m | Isi Padu Air: 450 ℓ",
          part1: "1 m paip menampung: 450 ℓ ÷ 15 = 30 ℓ",
          part2: "8 m paip = 8 × 30 ℓ = 240 ℓ",
          splitPct: 53,
          formula: "450 ℓ ÷ 15 m = 30 ℓ/m",
          caption: "Nota Bergambar 6: Isi Padu Air Mengikut Panjang Paip"
        },
        question: "Sebatang paip sepanjang 15 m dapat menampung 450 ℓ air. Berapakah isi padu air di dalam bahagian paip sepanjang 8 m?",
        steps: [
          "Cari isi padu bagi 1 m paip: 450 ℓ ÷ 15 = 30 ℓ.",
          "Darabkan dengan 8 m: 8 × 30 ℓ = 240 ℓ.",
          "Jawapan = 240 ℓ."
        ],
        options: ["210 ℓ", "240 ℓ", "270 ℓ", "300 ℓ"],
        answer: 1,
        explanation: "1 m = 30 ℓ. Untuk 8 m = 8 × 30 ℓ = 240 ℓ."
      },
      {
        sp: "5.1.3",
        visual: {
          type: "bar_model",
          topLabel: "3 botol minyak = 4.5 ℓ (Jisim = 4.05 kg)",
          part1: "1 botol (1.5 ℓ) = 4.05 kg ÷ 3 = 1.35 kg",
          part2: "5 botol = 5 × 1.35 kg = 6.75 kg",
          splitPct: 45,
          formula: "Cari jisim 1 botol dahulu: 4.05 kg ÷ 3 = 1.35 kg",
          caption: "Nota Bergambar 7: Perbandingan Bilangan Botol, Isi Padu & Jisim"
        },
        question: "Jisim bagi 3 botol minyak masak yang setiap satunya berisi 1.5 ℓ ialah 4.05 kg. Hitung jisim bagi 5 botol minyak masak yang sama.",
        steps: [
          "Cari jisim 1 botol minyak masak: 4.05 kg ÷ 3 = 1.35 kg.",
          "Darabkan dengan 5 botol: 5 × 1.35 kg = 6.75 kg.",
          "Jawapan = 6.75 kg."
        ],
        options: ["5.40 kg", "6.25 kg", "6.75 kg", "7.50 kg"],
        answer: 2,
        explanation: "1 botol = 1.35 kg, maka 5 botol = 5 × 1.35 kg = 6.75 kg."
      },
      {
        sp: "5.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Tali Asal: 10 m | Jisim Asal: 800 g",
          part1: "Dipotong & Digunakan: 3.5 m (280 g)",
          part2: "Baki Tali: 6.5 m → 6.5 × 80 g = 520 g",
          splitPct: 35,
          formula: "1 m = 80 g | Baki = 10 m - 3.5 m = 6.5 m",
          caption: "Nota Bergambar 8: Masalah Melibatkan Baki Panjang & Jisim"
        },
        question: "Segulung tali sepanjang 10 m mempunyai jisim 800 g. Jika 3.5 m daripada tali itu dipotong, berapakah jisim, dalam g, baki tali yang tinggal?",
        steps: [
          "Cari jisim 1 m tali: 800 g ÷ 10 = 80 g.",
          "Cari baki panjang tali: 10 m - 3.5 m = 6.5 m.",
          "Hitung jisim baki tali: 6.5 × 80 g = 520 g."
        ],
        options: ["280 g", "480 g", "520 g", "560 g"],
        answer: 2,
        explanation: "1 m = 80 g. Baki tali = 6.5 m × 80 g = 520 g."
      },
      {
        sp: "5.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Jus Oren: 3.6 ℓ (3 600 mℓ)",
          part1: "4 biji jag = 3 600 mℓ → 1 jag = 900 mℓ",
          part2: "1 jag diisi ke dalam 6 gelas = 900 ÷ 6 = 150 mℓ",
          splitPct: 50,
          formula: "3 600 mℓ ÷ 4 ÷ 6 = 150 mℓ setiap gelas",
          caption: "Nota Bergambar 9: Pembahagian Berturut-turut Isi Padu Cecair"
        },
        question: "Sebanyak 3.6 ℓ jus oren dituang sama banyak ke dalam 4 biji jag. Setiap jag pula dituang sama banyak ke dalam 6 biji gelas. Berapakah isi padu, dalam mℓ, jus di dalam sebiji gelas?",
        steps: [
          "Tukar 3.6 ℓ kepada mℓ: 3.6 × 1 000 = 3 600 mℓ.",
          "Isi padu 1 jag: 3 600 mℓ ÷ 4 = 900 mℓ.",
          "Isi padu 1 gelas: 900 mℓ ÷ 6 = 150 mℓ."
        ],
        options: ["120 mℓ", "150 mℓ", "180 mℓ", "225 mℓ"],
        answer: 1,
        explanation: "3 600 mℓ ÷ 4 = 900 mℓ; kemudian 900 mℓ ÷ 6 = 150 mℓ."
      },
      {
        sp: "5.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Jarak Rumah ke Sekolah: 2.4 km (Pergi & Balik = 4.8 km/hari)",
          part1: "5 hari persekolahan = 5 × 4.8 km = 24 km",
          part2: "Petrol (1 km = 0.08 ℓ): 24 × 0.08 ℓ = 1.92 ℓ",
          splitPct: 50,
          formula: "Jarak 5 hari = 24 km → Petrol = 24 × 0.08 ℓ = 1.92 ℓ",
          caption: "Nota Bergambar 10: Masalah Harian Jarak & Petrol (KBAT)"
        },
        question: "Jarak dari rumah Encik Hadi ke sekolah ialah 2.4 km. Dia memandu pergi dan balik setiap hari selama 5 hari. Jika keretanya menggunakan 0.08 ℓ petrol bagi setiap 1 km, hitung jumlah isi padu petrol yang digunakan.",
        steps: [
          "Jarak pergi dan balik sehari: 2.4 km × 2 = 4.8 km.",
          "Jumlah jarak selama 5 hari: 4.8 km × 5 = 24 km.",
          "Jumlah petrol digunakan: 24 × 0.08 ℓ = 1.92 ℓ."
        ],
        options: ["0.96 ℓ", "1.44 ℓ", "1.92 ℓ", "2.40 ℓ"],
        answer: 2,
        explanation: "Jumlah jarak = 2.4 × 2 × 5 = 24 km. Petrol = 24 × 0.08 ℓ = 1.92 ℓ."
      }
    ],
    quiz: [
      {
        visual: {
          type: "bar_model",
          topLabel: "Dawai 4 m berjisim 320 g",
          part1: "1 m = 80 g",
          part2: "7 m = ?",
          splitPct: 40,
          formula: "(320 g ÷ 4) × 7",
          caption: "Rajah 1"
        },
        question: "Jisim bagi 4 m dawai ialah 320 g. Hitung jisim bagi 7 m dawai yang sama.",
        options: ["480 g", "560 g", "640 g", "720 g"],
        answer: 1,
        explanation: "1 m = 320 ÷ 4 = 80 g. Maka 7 m = 7 × 80 g = 560 g."
      },
      {
        question: "Sebuah kereta bergerak sejauh 180 km menggunakan 15 ℓ petrol. Berapakah jarak yang dapat dilalui dengan 1 ℓ petrol?",
        options: ["10 km", "12 km", "15 km", "18 km"],
        answer: 1,
        explanation: "180 km ÷ 15 ℓ = 12 km."
      },
      {
        question: "Jisim 5 bungkus garam yang sama ialah 2.25 kg. Berapakah jisim, dalam g, bagi 2 bungkus garam itu?",
        options: ["450 g", "850 g", "900 g", "1 125 g"],
        answer: 2,
        explanation: "1 bungkus = 2 250 g ÷ 5 = 450 g. Maka 2 bungkus = 900 g."
      },
      {
        question: "Sebanyak 1.8 ℓ air sirap dibahagikan sama banyak ke dalam 9 biji cawan. Hitung isi padu, dalam mℓ, air sirap dalam 4 biji cawan.",
        options: ["200 mℓ", "600 mℓ", "800 mℓ", "900 mℓ"],
        answer: 2,
        explanation: "1 cawan = 1 800 mℓ ÷ 9 = 200 mℓ. Maka 4 cawan = 4 × 200 mℓ = 800 mℓ."
      },
      {
        visual: {
          type: "bar_model",
          topLabel: "Kayu P (2 m) = 1.4 kg | Kayu Q = 3 kali panjang Kayu P",
          part1: "Kayu P: 2 m (1.4 kg)",
          part2: "Kayu Q: 6 m (? kg)",
          splitPct: 33,
          formula: "3 × 1.4 kg",
          caption: "Rajah 2"
        },
        question: "Panjang kayu P ialah 2 m dan jisimnya 1.4 kg. Panjang kayu Q ialah 3 kali panjang kayu P. Hitung jisim kayu Q.",
        options: ["2.8 kg", "4.2 kg", "4.8 kg", "5.6 kg"],
        answer: 1,
        explanation: "Jisim kayu Q = 3 × 1.4 kg = 4.2 kg."
      },
      {
        question: "Seorang pelari berlari sejauh 2.5 km dalam masa 10 minit. Dengan kelajuan yang sama, berapakah jarak yang dilaluinya dalam 24 minit?",
        options: ["5.0 km", "5.5 km", "6.0 km", "6.5 km"],
        answer: 2,
        explanation: "1 minit = 0.25 km. Dalam 24 minit = 24 × 0.25 km = 6.0 km."
      },
      {
        question: "Sebanyak 350 g tepung digunakan untuk membuat 14 biji kuih. Berapakah jisim tepung, dalam kg, untuk membuat 40 biji kuih yang sama?",
        options: ["0.8 kg", "1.0 kg", "1.2 kg", "1.4 kg"],
        answer: 1,
        explanation: "1 biji kuih = 350 g ÷ 14 = 25 g. 40 biji = 40 × 25 g = 1 000 g = 1.0 kg."
      },
      {
        question: "Isi padu 6 tin cat ialah 15 ℓ dan jumlah jisimnya ialah 18.6 kg. Hitung jisim bagi 1 tin cat.",
        options: ["2.5 kg", "3.1 kg", "3.6 kg", "4.2 kg"],
        answer: 1,
        explanation: "18.6 kg ÷ 6 = 3.1 kg."
      },
      {
        question: "Sebatang paip bocor menitis 45 mℓ air setiap 3 minit. Berapakah isi padu air, dalam ℓ, yang menitis dalam masa 1 jam?",
        options: ["0.45 ℓ", "0.9 ℓ", "1.35 ℓ", "2.7 ℓ"],
        answer: 1,
        explanation: "1 minit = 15 mℓ. 1 jam (60 minit) = 60 × 15 mℓ = 900 mℓ = 0.9 ℓ."
      },
      {
        question: "Panjang reben biru ialah 4.5 m dan jisimnya 90 g. Reben merah daripada jenis yang sama berjisim 150 g. Berapakah panjang reben merah?",
        options: ["6.0 m", "6.5 m", "7.5 m", "8.0 m"],
        answer: 2,
        explanation: "1 m = 90 g ÷ 4.5 = 20 g. Panjang reben merah = 150 g ÷ 20 g = 7.5 m."
      },
      {
        question: "Sebanyak 2.4 kg gula dibungkus sama banyak ke dalam 8 paket. Berapakah jisim, dalam g, bagi 3 paket gula itu?",
        options: ["300 g", "600 g", "900 g", "1 200 g"],
        answer: 2,
        explanation: "1 paket = 2 400 g ÷ 8 = 300 g. 3 paket = 900 g."
      },
      {
        question: "Sebuah mesin mencetak 120 helai kertas dalam 4 minit. Berapa lama masa diambil untuk mencetak 450 helai kertas?",
        options: ["12 minit", "15 minit", "18 minit", "20 minit"],
        answer: 1,
        explanation: "1 minit = 30 helai. 450 ÷ 30 = 15 minit."
      },
      {
        question: "Jarak 12 km pada peta diwakili oleh 3 cm. Berapakah jarak sebenar bagi 7.5 cm pada peta itu?",
        options: ["24 km", "28 km", "30 km", "32 km"],
        answer: 2,
        explanation: "1 cm = 12 km ÷ 3 = 4 km. Maka 7.5 cm = 7.5 × 4 km = 30 km."
      },
      {
        question: "Sebanyak 4.2 ℓ susu segar dicampur dengan 1.8 ℓ air. Campuran itu dituang sama banyak ke dalam 12 botol. Hitung isi padu, dalam mℓ, setiap botol.",
        options: ["450 mℓ", "500 mℓ", "550 mℓ", "600 mℓ"],
        answer: 1,
        explanation: "Jumlah = 6.0 ℓ = 6 000 mℓ. 6 000 mℓ ÷ 12 = 500 mℓ."
      },
      {
        question: "Jisim 8 biji epal yang sama saiz ialah 1.28 kg. Hitung jisim bagi 5 biji epal tersebut.",
        options: ["0.64 kg", "0.75 kg", "0.80 kg", "0.96 kg"],
        answer: 2,
        explanation: "1 biji = 1.28 kg ÷ 8 = 0.16 kg. 5 biji = 5 × 0.16 kg = 0.80 kg."
      },
      {
        question: "Sebatang tiang sepanjang 9 m berjisim 27.9 kg. Jika 2 m dipotong daripada tiang itu, berapakah jisim bahagian yang tinggal?",
        options: ["6.2 kg", "18.6 kg", "21.7 kg", "24.8 kg"],
        answer: 2,
        explanation: "1 m = 27.9 ÷ 9 = 3.1 kg. Baki 7 m = 7 × 3.1 kg = 21.7 kg."
      },
      {
        question: "Untuk membuat 500 mℓ air teh, 15 g serbuk teh digunakan. Berapakah serbuk teh yang diperlukan untuk 2.5 ℓ air teh?",
        options: ["60 g", "75 g", "90 g", "105 g"],
        answer: 1,
        explanation: "2.5 ℓ = 2 500 mℓ (5 kali ganda 500 mℓ). 5 × 15 g = 75 g."
      },
      {
        question: "Panjang langkah Amin ialah 0.65 m. Berapakah jarak, dalam m, yang dilaluinya selepas mengambil 40 langkah?",
        options: ["24 m", "26 m", "28 m", "30 m"],
        answer: 1,
        explanation: "40 × 0.65 m = 26 m."
      },
      {
        question: "Sebuah tangki diisi penuh dengan 48 ℓ air dalam masa 6 minit. Berapakah isi padu air di dalam tangki selepas 4 minit 30 saat?",
        options: ["32 ℓ", "36 ℓ", "40 ℓ", "42 ℓ"],
        answer: 1,
        explanation: "1 minit = 8 ℓ. Dalam 4.5 minit = 4.5 × 8 ℓ = 36 ℓ."
      },
      {
        question: "Sebanyak 3 gulung tali setiap satunya 4.2 m digabungkan dan dipotong kepada 7 bahagian sama panjang. Hitung panjang setiap bahagian.",
        options: ["1.6 m", "1.8 m", "2.1 m", "2.4 m"],
        answer: 1,
        explanation: "Jumlah panjang = 3 × 4.2 m = 12.6 m. 12.6 m ÷ 7 = 1.8 m."
      }
    ]
  },
];
  {
    id: "t6_bab6",
    title: "Tajuk 6: Ruang (Poligon Sekata & Bulatan)",
    guided: [
      {
        sp: "6.1.1",
        visual: {
          type: "polygon",
          sides: 3,
          angle: "60°",
          side: "4 cm",
          caption: "Nota Bergambar 1: Segi Tiga Sama Sisi (Buku Teks m/s 174-176)"
        },
        question: "Rajah di atas menunjukkan sebuah segi tiga sama sisi dengan panjang sisi 4 cm. Berapakah nilai setiap sudut pedalamannya apabila diukur dengan protraktor?",
        steps: [
          "Segi tiga sama sisi mempunyai 3 sisi yang sama panjang.",
          "Ketiga-tiga sudut pedalamannya juga sama besar (180° ÷ 3).",
          "Setiap sudut pedalaman segi tiga sama sisi ialah 60°."
        ],
        options: ["45°", "60°", "90°", "120°"],
        answer: 1,
        explanation: "Setiap sudut pedalaman bagi segi tiga sama sisi ialah 60°."
      },
      {
        sp: "6.1.1",
        visual: {
          type: "polygon",
          sides: 4,
          angle: "90°",
          side: "5 unit",
          caption: "Nota Bergambar 2: Segi Empat Sama pada Kertas Grid (Buku Teks m/s 178)"
        },
        question: "Apakah nilai setiap sudut pedalaman bagi sebuah segi empat sama?",
        steps: [
          "Segi empat sama mempunyai 4 sisi sama panjang dan 4 bucu bersudut tegak.",
          "Hasil tambah sudut pedalaman segi empat ialah 360° (360° ÷ 4).",
          "Setiap sudut pedalamannya ialah 90°."
        ],
        options: ["60°", "90°", "108°", "135°"],
        answer: 1,
        explanation: "Setiap sudut pedalaman segi empat sama ialah sudut tegak 90°."
      },
      {
        sp: "6.1.1",
        visual: {
          type: "polygon",
          sides: 5,
          angle: "108°",
          side: "5 cm",
          caption: "Nota Bergambar 3: Pentagon Sekata (Buku Teks m/s 179)"
        },
        question: "Untuk melukis sebuah pentagon sekata menggunakan pembaris dan protraktor, berapakah nilai sudut pedalaman yang perlu diukur pada setiap bucu?",
        steps: [
          "Pentagon sekata mempunyai 5 sisi sama panjang.",
          "Hasil tambah sudut pedalamannya ialah 540°.",
          "Nilai setiap sudut pedalaman = 540° ÷ 5 = 108°."
        ],
        options: ["90°", "108°", "120°", "135°"],
        answer: 1,
        explanation: "Setiap sudut pedalaman bagi pentagon sekata ialah 108°."
      },
      {
        sp: "6.1.1",
        visual: {
          type: "polygon",
          sides: 6,
          angle: "120°",
          side: "4 cm",
          caption: "Nota Bergambar 4: Heksagon Sekata (Buku Teks m/s 180)"
        },
        question: "Rajah di atas menunjukkan sebuah heksagon sekata. Nyatakan nilai bagi setiap sudut pedalamannya.",
        steps: [
          "Heksagon sekata mempunyai 6 sisi yang sama panjang.",
          "Hasil tambah sudut pedalamannya ialah 720°.",
          "Setiap sudut pedalaman = 720° ÷ 6 = 120°."
        ],
        options: ["108°", "120°", "128.5°", "135°"],
        answer: 1,
        explanation: "Setiap sudut pedalaman bagi heksagon sekata ialah 120°."
      },
      {
        sp: "6.1.1",
        visual: {
          type: "polygon",
          sides: 8,
          angle: "135°",
          side: "4 cm",
          caption: "Nota Bergambar 5: Oktagon Sekata (Buku Teks m/s 183)"
        },
        question: "Sebuah oktagon sekata mempunyai 8 sisi sama panjang. Berapakah nilai setiap sudut pedalamannya?",
        steps: [
          "Oktagon sekata mempunyai 8 sisi sama panjang (heptagon 7 sisi = 128.5°).",
          "Hasil tambah sudut pedalaman oktagon ialah 1 080°.",
          "Setiap sudut pedalaman = 1 080° ÷ 8 = 135°."
        ],
        options: ["120°", "128.5°", "135°", "140°"],
        answer: 2,
        explanation: "Setiap sudut pedalaman bagi oktagon sekata ialah 135°."
      },
      {
        sp: "6.2.1",
        visual: {
          type: "circle",
          p1: "P",
          p2: "Q",
          p3: "T",
          info: "O = Pusat | PQ = Diameter | OT = Jejari",
          caption: "Nota Bergambar 6: Ciri-ciri Bulatan (Buku Teks m/s 186 & 189)"
        },
        question: "Berdasarkan rajah bulatan di atas, garis lurus PQ menghubungkan dua titik pada lilitan dan melalui pusat bulatan O. Apakah nama garis lurus PQ?",
        steps: [
          "Titik O di tengah-tengah ialah Pusat Bulatan.",
          "Garis OT dari pusat ke lilitan ialah Jejari.",
          "Garis PQ yang merentasi pusat bulatan dari lilitan ke lilitan ialah Diameter."
        ],
        options: ["Jejari", "Diameter", "Lilitan", "Perentas"],
        answer: 1,
        explanation: "Garis lurus yang menghubungkan dua titik pada lilitan dan melalui pusat bulatan O ialah Diameter."
      },
      {
        sp: "6.2.2",
        visual: {
          type: "circle",
          p1: "P",
          p2: "T",
          p3: "H",
          info: "Jejari OH = 3.5 cm → Diameter PT = 2 × 3.5 cm = 7 cm",
          caption: "Nota Bergambar 7: Hubungan Jejari dan Diameter (Buku Teks m/s 189)"
        },
        question: "O ialah pusat bulatan. Panjang jejari OH ialah 3.5 cm. Hitung panjang diameter PT.",
        steps: [
          "Gunakan rumus hubungan: Diameter = 2 × Jejari.",
          "Panjang OH = 3.5 cm.",
          "Diameter PT = 2 × 3.5 cm = 7 cm."
        ],
        options: ["1.75 cm", "3.5 cm", "7 cm", "10.5 cm"],
        answer: 2,
        explanation: "Diameter adalah dua kali panjang jejari: 2 × 3.5 cm = 7 cm."
      },
      {
        sp: "6.2.2",
        visual: {
          type: "circle",
          p1: "A",
          p2: "B",
          p3: "C",
          info: "Jejari Bulatan Asal = 12 cm | Bulatan Baharu = 1/3 × 12 cm",
          caption: "Nota Bergambar 8: Soalan Cerdas Minda (Buku Teks m/s 189)"
        },
        question: "Sebuah bulatan mempunyai jejari 12 cm. Sebuah bulatan lain dilukis dengan jejari berukuran satu pertiga (1/3) daripada jejari bulatan itu. Berapakah jejari bulatan baharu?",
        steps: [
          "Jejari bulatan asal = 12 cm.",
          "Kira 1/3 daripada 12 cm: (1/3) × 12 cm = 4 cm.",
          "Jejari bulatan baharu ialah 4 cm (dan diameternya 8 cm)."
        ],
        options: ["3 cm", "4 cm", "6 cm", "8 cm"],
        answer: 1,
        explanation: "1/3 × 12 cm = 4 cm."
      },
      {
        sp: "6.3.1",
        visual: {
          type: "bar_model",
          topLabel: "Perimeter Bingkai Heksagon Sekata (6 sisi sama) = 120 cm",
          part1: "6 sisi sama panjang",
          part2: "1 sisi = 120 cm ÷ 6 = 20 cm",
          splitPct: 50,
          formula: "Panjang 1 sisi = Perimeter ÷ Bilangan Sisi = 120 ÷ 6 = 20 cm",
          caption: "Nota Bergambar 9: Soalan Celik Minda No. 3 (Buku Teks m/s 192)"
        },
        question: "Anding hendak menghasilkan sebuah bingkai gambar berbentuk heksagon sekata (6 sisi sama panjang). Perimeter bingkai gambar itu ialah 120 cm. Berapakah panjang setiap sisi bingkai gambar itu?",
        steps: [
          "Heksagon sekata mempunyai 6 sisi yang sama panjang.",
          "Bahagikan jumlah perimeter dengan 6: 120 cm ÷ 6.",
          "Panjang setiap sisi = 20 cm."
        ],
        options: ["15 cm", "20 cm", "24 cm", "30 cm"],
        answer: 1,
        explanation: "120 cm ÷ 6 sisi = 20 cm setiap sisi."
      },
      {
        sp: "6.3.1",
        visual: {
          type: "circle",
          p1: "M",
          p2: "N",
          p3: "R",
          info: "Jejari = 8 cm → Diameter = 16 cm (Muat dalam papan 25 cm × 25 cm)",
          caption: "Nota Bergambar 10: Masalah Chee Cheong (Buku Teks m/s 192)"
        },
        question: "Chee Cheong hendak menghasilkan bentuk bulatan berjejari 8 cm daripada sekeping papan berukuran 25 cm × 25 cm. Berapakah lebar penuh (diameter) bulatan itu?",
        steps: [
          "Lebar penuh sebuah bulatan ialah diameternya.",
          "Diameter = 2 × Jejari = 2 × 8 cm = 16 cm.",
          "Kerana 16 cm lebih kecil daripada 25 cm, bulatan itu muat dipotong daripada papan tersebut."
        ],
        options: ["8 cm", "12 cm", "16 cm", "32 cm"],
        answer: 2,
        explanation: "Diameter = 2 × 8 cm = 16 cm."
      }
    ],
    quiz: [
      {
        visual: {
          type: "polygon",
          sides: 5,
          angle: "108°",
          side: "6.5 cm",
          caption: "Rajah 1"
        },
        question: "Poligon sekata dalam Rajah 1 mempunyai 5 sisi sama panjang berukuran 6.5 cm. Berapakah nilai setiap sudut pedalamannya?",
        options: ["90°", "108°", "120°", "135°"],
        answer: 1,
        explanation: "Pentagon sekata (5 sisi) mempunyai sudut pedalaman 108°."
      },
      {
        question: "Alat geometri yang digunakan untuk mengukur nilai sudut pedalaman poligon sekata ialah...",
        options: ["Jangka lukis", "Protraktor (jangka sudut)", "Sesiku set", "Pembaris meter"],
        answer: 1,
        explanation: "Protraktor digunakan untuk mengukur dan menandakan sudut dalam unit darjah (°)."
      },
      {
        visual: {
          type: "polygon",
          sides: 7,
          angle: "128.5°",
          side: "4 cm",
          caption: "Rajah 2 (Buku Teks m/s 182)"
        },
        question: "Apakah nama poligon sekata yang mempunyai 7 sisi sama panjang dan sudut pedalaman 128.5°?",
        options: ["Heksagon sekata", "Heptagon sekata", "Oktagon sekata", "Pentagon sekata"],
        answer: 1,
        explanation: "Poligon 7 sisi ialah Heptagon sekata dengan sudut pedalaman 128.5°."
      },
      {
        question: "Setiap sudut pedalaman bagi sebuah oktagon sekata ialah 135°. Berapakah bilangan sisi oktagon sekata?",
        options: ["6", "7", "8", "9"],
        answer: 2,
        explanation: "Oktagon mempunyai 8 sisi sama panjang."
      },
      {
        question: "Sebuah segi tiga sama sisi mempunyai panjang sisi 5 cm. Berapakah nilai setiap sudut pedalamannya?",
        options: ["50°", "60°", "90°", "180°"],
        answer: 1,
        explanation: "Sudut pedalaman segi tiga sama sisi sentiasa 60°."
      },
      {
        visual: {
          type: "circle",
          p1: "A",
          p2: "B",
          p3: "C",
          info: "O ialah pusat bulatan",
          caption: "Rajah 3"
        },
        question: "Berdasarkan Rajah 3, titik O yang terletak tepat di tengah-tengah bulatan dikenali sebagai...",
        options: ["Lilitan bulatan", "Pusat bulatan", "Jejari", "Diameter"],
        answer: 1,
        explanation: "Titik tetap di tengah-tengah bulatan ialah pusat bulatan."
      },
      {
        question: "Garis lurus yang menghubungkan pusat bulatan dengan sebarang titik pada lilitan bulatan ialah...",
        options: ["Diameter", "Jejari", "Lilitan", "Sudut"],
        answer: 1,
        explanation: "Jejari menghubungkan pusat bulatan ke lilitan bulatan."
      },
      {
        question: "Lengkungan tertutup yang merupakan sempadan luar suatu bentuk bulatan dipanggil...",
        options: ["Jejari", "Diameter", "Lilitan bulatan", "Pusat bulatan"],
        answer: 2,
        explanation: "Sempadan luar bulatan ialah lilitan bulatan."
      },
      {
        question: "Panjang diameter sebuah bulatan ialah 18 cm. Hitung panjang jejarinya.",
        options: ["6 cm", "9 cm", "18 cm", "36 cm"],
        answer: 1,
        explanation: "Jejari = Diameter ÷ 2 = 18 cm ÷ 2 = 9 cm."
      },
      {
        question: "Panjang jejari sebuah bulatan ialah 4.7 cm. Berapakah panjang diameternya?",
        options: ["2.35 cm", "8.4 cm", "9.4 cm", "14.1 cm"],
        answer: 2,
        explanation: "Diameter = 2 × 4.7 cm = 9.4 cm."
      },
      {
        question: "Cikgu Awang melukis satu bulatan di tengah padang berjejari 0.3 m. Nyatakan diameter bulatan itu dalam cm.",
        options: ["30 cm", "60 cm", "15 cm", "300 cm"],
        answer: 1,
        explanation: "0.3 m = 30 cm. Diameter = 2 × 30 cm = 60 cm."
      },
      {
        question: "Encik Gopal menyusun batu-bata membentuk sempadan pentagon sekata. Panjang satu sisi ialah 5 m. Hitung jumlah panjang sempadan (perimeter) taman itu.",
        options: ["15 m", "20 m", "25 m", "30 m"],
        answer: 2,
        explanation: "Pentagon ada 5 sisi: 5 × 5 m = 25 m."
      },
      {
        question: "Bapa Halina membina kolam renang berbentuk bulatan dengan jejari 3 m. Berapakah jarak merentasi tengah kolam itu dari hujung ke hujung?",
        options: ["1.5 m", "3 m", "6 m", "9 m"],
        answer: 2,
        explanation: "Jarak merentasi tengah melalui pusat = diameter = 2 × 3 m = 6 m."
      },
      {
        question: "Sebuah ruang rehat berbentuk oktagon sekata mempunyai panjang setiap sisi 5 m. Hitung perimeter ruang rehat itu.",
        options: ["30 m", "35 m", "40 m", "45 m"],
        answer: 2,
        explanation: "Oktagon ada 8 sisi: 8 × 5 m = 40 m."
      },
      {
        question: "Perimeter sebuah segi empat sama ialah 36 cm. Berapakah panjang satu sisinya?",
        options: ["6 cm", "8 cm", "9 cm", "12 cm"],
        answer: 2,
        explanation: "36 cm ÷ 4 sisi = 9 cm."
      },
      {
        question: "Antara pernyataan berikut, yang manakah BENAR tentang bulatan?",
        options: [
          "Panjang jejari adalah dua kali panjang diameter",
          "Semua jejari dalam satu bulatan mempunyai panjang yang sama",
          "Diameter tidak melalui pusat bulatan",
          "Bulatan mempunyai 4 bucu"
        ],
        answer: 1,
        explanation: "Semua jejari yang dilukis dari pusat ke lilitan bulatan adalah sama panjang."
      },
      {
        question: "Ibu Mei Hwa hendak meletakkan kek bulat berdiameter 22 cm di atas papan pelapik kek. Saiz papan manakah yang paling sesuai?",
        options: ["15 cm × 15 cm", "20 cm × 20 cm", "25 cm × 25 cm", "18 cm × 18 cm"],
        answer: 2,
        explanation: "Papan mesti lebih besar daripada diameter kek (22 cm), maka 25 cm × 25 cm paling sesuai."
      },
      {
        question: "Sebuah heksagon sekata dilukis dengan panjang setiap sisi 5.3 cm. Hitung jumlah panjang kesemua sisinya.",
        options: ["26.5 cm", "31.8 cm", "37.1 cm", "42.4 cm"],
        answer: 1,
        explanation: "6 × 5.3 cm = 31.8 cm."
      },
      {
        question: "Bulatan P berjejari 10 cm manakala Bulatan Q mempunyai diameter 16 cm. Hitung beza panjang jejari kedua-dua bulatan itu.",
        options: ["2 cm", "4 cm", "6 cm", "8 cm"],
        answer: 0,
        explanation: "Jejari Bulatan Q = 16 ÷ 2 = 8 cm. Beza jejari = 10 cm - 8 cm = 2 cm."
      },
      {
        question: "Berapakah hasil tambah semua sudut pedalaman bagi sebuah pentagon sekata?",
        options: ["360°", "540°", "720°", "900°"],
        answer: 1,
        explanation: "5 sudut × 108° = 540°."
      }
    ]
  },
];
  {
    id: "t6_bab7",
    title: "Tajuk 7: Koordinat, Nisbah dan Kadaran",
    guided: [
      {
        sp: "7.1.1",
        visual: {
          type: "coord",
          max: 6,
          showDistance: true,
          points: [
            { label: "Rumah Khairil", x: 1, y: 4 },
            { label: "Perhentian Bas", x: 4, y: 2 }
          ],
          caption: "Nota Bergambar 1: Satah Cartes | Skala: 1 unit mewakili 1 km (Buku Teks m/s 196)"
        },
        question: "Berdasarkan Satah Cartes di atas (Skala: 1 unit = 1 km), nyatakan jarak mengufuk dan jarak mencancang sebenar dari Rumah Khairil (1, 4) ke Perhentian Bas (4, 2).",
        steps: [
          "Koordinat Rumah Khairil = (1, 4) dan Perhentian Bas = (4, 2).",
          "Jarak mengufuk (beza paksi-x): 4 unit - 1 unit = 3 unit = 3 km.",
          "Jarak mencancang (beza paksi-y): 4 unit - 2 unit = 2 unit = 2 km."
        ],
        options: [
          "3 km mengufuk, 2 km mencancang",
          "2 km mengufuk, 3 km mencancang",
          "4 km mengufuk, 2 km mencancang",
          "5 km mengufuk, 6 km mencancang"
        ],
        answer: 0,
        explanation: "Mengufuk = 4 - 1 = 3 km; Mencancang = 4 - 2 = 2 km."
      },
      {
        sp: "7.1.1",
        visual: {
          type: "coord",
          max: 7,
          showDistance: true,
          points: [
            { label: "Taman C", x: 1, y: 1 },
            { label: "Taman A", x: 6, y: 5 }
          ],
          caption: "Nota Bergambar 2: Skala 1 : 100 000 (1 cm = 100 000 cm = 1 km) (Buku Teks m/s 195)"
        },
        question: "Satah Cartes di atas menggunakan Skala 1 : 100 000 (1 unit = 1 km). Hitung jarak mengufuk dan jarak mencancang sebenar Taman A (6, 5) dari Taman C (1, 1).",
        steps: [
          "Skala 1 : 100 000 bermaksud 1 cm pada grid = 100 000 cm = 1 000 m = 1 km.",
          "Jarak mengufuk: 6 - 1 = 5 unit → 5 × 1 km = 5 km.",
          "Jarak mencancang: 5 - 1 = 4 unit → 4 × 1 km = 4 km."
        ],
        options: [
          "4 km mengufuk, 5 km mencancang",
          "5 km mengufuk, 4 km mencancang",
          "6 km mengufuk, 5 km mencancang",
          "7 km mengufuk, 6 km mencancang"
        ],
        answer: 1,
        explanation: "Mengufuk = 6 - 1 = 5 km; Mencancang = 5 - 1 = 4 km."
      },
      {
        sp: "7.1.1",
        visual: {
          type: "coord",
          max: 6,
          showDistance: true,
          points: [
            { label: "Rumah Farid", x: 1, y: 1 },
            { label: "Masjid", x: 6, y: 1 }
          ],
          caption: "Nota Bergambar 3: Jarak Mengufuk Sahaja | Skala 1 unit = 1 km (Buku Teks m/s 194)"
        },
        question: "Rumah Farid terletak di (1, 1) dan Masjid terletak di (6, 1). Dengan skala 1 unit mewakili 1 km, berapakah jarak mengufuk Masjid dari Rumah Farid?",
        steps: [
          "Kedua-dua lokasi berada pada aras paksi-y yang sama (y = 1), jadi jarak mencancang ialah 0 km.",
          "Kira jarak mengufuk pada paksi-x: 6 unit - 1 unit = 5 unit.",
          "5 unit × 1 km = 5 km."
        ],
        options: ["4 km", "5 km", "6 km", "7 km"],
        answer: 1,
        explanation: "6 - 1 = 5 unit × 1 km = 5 km."
      },
      {
        sp: "7.2.1",
        visual: {
          type: "ratio",
          a: 2,
          b: 3,
          labelA: "12 unit (÷ 6 = 2)",
          labelB: "18 unit (÷ 6 = 3)",
          caption: "Nota Bergambar 4: Mempermudah Nisbah 12 : 18 = 2 : 3 (Buku Teks m/s 200)"
        },
        question: "Nyatakan nisbah 12 : 18 dalam bentuk termudah.",
        steps: [
          "Cari pembahagi sepunya terbesar bagi 12 dan 18, iaitu 6.",
          "Bahagi kedua-dua nombor dengan 6: (12 ÷ 6) : (18 ÷ 6).",
          "Nisbah dalam bentuk termudah ialah 2 : 3."
        ],
        options: ["6 : 9", "4 : 6", "2 : 3", "3 : 2"],
        answer: 2,
        explanation: "12 ÷ 6 = 2 dan 18 ÷ 6 = 3, maka bentuk termudah ialah 2 : 3."
      },
      {
        sp: "7.2.1",
        visual: {
          type: "ratio",
          a: 2,
          b: 6,
          labelA: "Ayam: 2 kg",
          labelB: "Jumlah (Ayam + Kambing): 6 kg",
          caption: "Nota Bergambar 5: Samakan Unit Dahulu! 2 kg : 6 kg = 1 : 3 (Buku Teks m/s 201)"
        },
        question: "Ravi membeli 2 kg daging ayam dan 4 000 g daging kambing. Nyatakan nisbah jisim daging ayam kepada JUMLAH jisim daging ayam dan daging kambing.",
        steps: [
          "Samakan unit dahulu: 4 000 g = 4 kg.",
          "Jumlah jisim = 2 kg + 4 kg = 6 kg.",
          "Nisbah ayam kepada jumlah = 2 : 6, permudahkan (÷ 2) = 1 : 3."
        ],
        options: ["1 : 2", "1 : 3", "2 : 3", "1 : 4"],
        answer: 1,
        explanation: "2 kg : (2 kg + 4 kg) = 2 : 6 = 1 : 3."
      },
      {
        sp: "7.2.1",
        visual: {
          type: "ratio",
          a: 5,
          b: 2,
          labelA: "Jumlah Harga: RM60 (÷ 12 = 5)",
          labelB: "Kemeja-T: RM24 (÷ 12 = 2)",
          caption: "Nota Bergambar 6: Nisbah Jumlah Harga kepada Harga Kemeja-T (Buku Teks m/s 201)"
        },
        question: "Harga sehelai kemeja-T ialah RM24 dan sehelai kemeja lengan panjang ialah RM36. Nyatakan nisbah jumlah harga kedua-dua baju kepada harga kemeja-T.",
        steps: [
          "Hitung jumlah harga: RM24 + RM36 = RM60.",
          "Tulis nisbah jumlah harga kepada harga kemeja-T: 60 : 24.",
          "Bahagi kedua-dua nombor dengan 12: (60 ÷ 12) : (24 ÷ 12) = 5 : 2."
        ],
        options: ["2 : 3", "3 : 2", "5 : 2", "2 : 5"],
        answer: 2,
        explanation: "Jumlah harga = RM60. Nisbah 60 : 24 dipermudahkan (÷ 12) menjadi 5 : 2."
      },
      {
        sp: "7.3.1",
        visual: {
          type: "bar_model",
          topLabel: "Panjang Garis RT = 42 cm (Nisbah RS : Panjang Penuh ST = 3 : 7)",
          part1: "RS = 3 bahagian",
          part2: "ST (Penuh) = 7 bahagian = 42 cm",
          splitPct: 43,
          formula: "1 bahagian = 42 cm ÷ 7 = 6 cm → RS = 3 × 6 cm = 18 cm",
          caption: "Nota Bergambar 7: Soalan Uji Minda No. 3 (Buku Teks m/s 212)"
        },
        question: "Panjang garis lurus ST ialah 42 cm. Diberi nisbah panjang bahagian RS kepada panjang penuh ST ialah 3 : 7. Cari panjang RS.",
        steps: [
          "7 bahagian mewakili panjang penuh ST = 42 cm.",
          "Cari nilai 1 bahagian: 42 cm ÷ 7 = 6 cm.",
          "Panjang RS (3 bahagian) = 3 × 6 cm = 18 cm."
        ],
        options: ["12 cm", "18 cm", "21 cm", "24 cm"],
        answer: 1,
        explanation: "1 bahagian = 42 ÷ 7 = 6 cm. Panjang RS = 3 × 6 cm = 18 cm."
      },
      {
        sp: "7.4.1",
        visual: {
          type: "ratio",
          a: 5,
          b: 3,
          labelA: "Umur Isaac: 13 + 7 = 20 tahun",
          labelB: "Umur Adik: 5 + 7 = 12 tahun",
          caption: "Nota Bergambar 8: Nisbah Umur Selepas 7 Tahun (Buku Teks m/s 212)"
        },
        question: "Umur Isaac ialah 13 tahun dan adiknya berumur 5 tahun. Nyatakan nisbah umur Isaac kepada umur adiknya SELEPAS 7 TAHUN.",
        steps: [
          "Tambahkan 7 tahun pada umur kedua-duanya.",
          "Umur Isaac = 13 + 7 = 20 tahun; Umur adik = 5 + 7 = 12 tahun.",
          "Nisbah 20 : 12 dipermudahkan (÷ 4) = 5 : 3."
        ],
        options: ["13 : 5", "5 : 3", "3 : 5", "4 : 3"],
        answer: 1,
        explanation: "Selepas 7 tahun: 20 : 12 dipermudahkan (÷ 4) menjadi 5 : 3."
      },
      {
        sp: "7.4.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Wang Martin = RM90 (Nisbah Makanan : Tambang = 2 : 3)",
          part1: "Makanan = 2 bahagian (RM36)",
          part2: "Tambang = 3 bahagian (RM54)",
          splitPct: 40,
          formula: "Jumlah bahagian = 2 + 3 = 5 bahagian → 1 bahagian = RM90 ÷ 5 = RM18",
          caption: "Nota Bergambar 9: Masalah Martin (Buku Teks m/s 212)"
        },
        question: "Martin ada RM90. Nisbah wang yang dibelanjakan untuk makanan kepada tambang teksi ialah 2 : 3. Berapakah wang yang dibelanjakan untuk makanan?",
        steps: [
          "Jumlah bahagian nisbah = 2 + 3 = 5 bahagian.",
          "Nilai 1 bahagian = RM90 ÷ 5 = RM18.",
          "Wang untuk makanan (2 bahagian) = 2 × RM18 = RM36."
        ],
        options: ["RM18", "RM36", "RM45", "RM54"],
        answer: 1,
        explanation: "1 bahagian = RM90 ÷ 5 = RM18. Makanan (2 bahagian) = RM36."
      },
      {
        sp: "7.4.1",
        visual: {
          type: "bar_model",
          topLabel: "Jumlah Pelancong = 104 orang (Thailand : Korea = 4 : 9)",
          part1: "Thailand = 4 bahagian (32 orang)",
          part2: "Korea = 9 bahagian (72 orang) | Beza = 5 bahagian",
          splitPct: 31,
          formula: "1 bahagian = 104 ÷ (4 + 9) = 8 orang → Beza = (9 - 4) × 8 = 40 orang",
          caption: "Nota Bergambar 10: Masalah Pelancong Thailand & Korea (Buku Teks m/s 212)"
        },
        question: "Nisbah bilangan pelancong Thailand kepada Korea ialah 4 : 9. Jumlah pelancong ialah 104 orang. Berapakah BEZA antara bilangan pelancong Thailand dengan Korea?",
        steps: [
          "Jumlah bahagian = 4 + 9 = 13 bahagian.",
          "1 bahagian = 104 ÷ 13 = 8 orang.",
          "Beza bahagian = 9 - 4 = 5 bahagian → 5 × 8 = 40 orang."
        ],
        options: ["32 orang", "40 orang", "45 orang", "72 orang"],
        answer: 1,
        explanation: "1 bahagian = 104 ÷ 13 = 8. Beza = 5 bahagian × 8 = 40 orang."
      }
    ],
    quiz: [
      {
        visual: {
          type: "coord",
          max: 6,
          showDistance: true,
          points: [
            { label: "G", x: 1, y: 1 },
            { label: "F", x: 5, y: 4 }
          ],
          caption: "Rajah 1 (Skala: 1 cm mewakili 1 km)"
        },
        question: "Berdasarkan Rajah 1 (1 unit = 1 km), berapakah jarak mengufuk dan jarak mencancang pasar mini F (5, 4) dari pasar mini G (1, 1)?",
        options: [
          "4 km mengufuk, 3 km mencancang",
          "3 km mengufuk, 4 km mencancang",
          "5 km mengufuk, 4 km mencancang",
          "6 km mengufuk, 5 km mencancang"
        ],
        answer: 0,
        explanation: "Mengufuk = 5 - 1 = 4 km; Mencancang = 4 - 1 = 3 km."
      },
      {
        question: "Skala pada peta ialah 1 : 100 000. Jika jarak mengufuk sebenar antara P dan Q ialah 7 000 m, berapakah jarak mengufuk P dari Q pada Satah Cartes?",
        options: ["0.7 cm", "7 cm", "70 cm", "700 cm"],
        answer: 1,
        explanation: "100 000 cm = 1 000 m = 1 km. Maka 7 000 m = 7 km = 7 cm pada peta."
      },
      {
        visual: {
          type: "coord",
          max: 6,
          showDistance: true,
          points: [
            { label: "Bandar V", x: 1, y: 1 },
            { label: "Kampung W", x: 4, y: 5 }
          ],
          caption: "Rajah 2 (Skala: 1 unit = 1 km)"
        },
        question: "Jarak Bandar V (1, 1) dari Kampung W (4, 5) ialah s jarak mengufuk dan t jarak mencancang. Cari nilai s dan t.",
        options: [
          "s = 3 km, t = 4 km",
          "s = 4 km, t = 3 km",
          "s = 4 km, t = 5 km",
          "s = 5 km, t = 4 km"
        ],
        answer: 0,
        explanation: "s (mengufuk) = 4 - 1 = 3 km; t (mencancang) = 5 - 1 = 4 km."
      },
      {
        question: "Nyatakan nisbah 36 kepada 20 dalam bentuk termudah.",
        options: ["18 : 10", "9 : 5", "6 : 4", "5 : 9"],
        answer: 1,
        explanation: "Bahagi 36 dan 20 dengan 4 → 9 : 5."
      },
      {
        question: "Permudahkan nisbah 8 : 14.",
        options: ["2 : 7", "4 : 7", "4 : 8", "7 : 4"],
        answer: 1,
        explanation: "Bahagi kedua-dua nombor dengan 2 → 4 : 7."
      },
      {
        question: "Nyatakan nisbah RM25 kepada RM40 dalam bentuk termudah.",
        options: ["5 : 8", "8 : 5", "5 : 10", "25 : 4"],
        answer: 0,
        explanation: "Bahagi 25 dan 40 dengan 5 → 5 : 8."
      },
      {
        question: "Permudahkan nisbah 64 : 72 kepada bentuk termudah.",
        options: ["8 : 9", "9 : 8", "16 : 18", "4 : 9"],
        answer: 0,
        explanation: "Bahagi 64 dan 72 dengan 8 → 8 : 9."
      },
      {
        question: "Nisbah P : Q ialah 3 : 7. Cari nilai P jika nilai Q ialah 35.",
        options: ["12", "15", "21", "28"],
        answer: 1,
        explanation: "7 bahagian = 35 → 1 bahagian = 5. Nilai P = 3 × 5 = 15."
      },
      {
        question: "Nisbah nilai A kepada nilai B ialah 8 : 3. Nilai A ialah 24. Cari nilai B.",
        options: ["6", "8", "9", "12"],
        answer: 2,
        explanation: "8 bahagian = 24 → 1 bahagian = 3. Nilai B = 3 × 3 = 9."
      },
      {
        question: "Dalam suatu resipi, nisbah bilangan sudu besar garam kepada bilangan sudu besar lada hitam ialah 2 : 3. Jika 10 g garam digunakan, berapakah jisim lada hitam?",
        options: ["12 g", "15 g", "20 g", "30 g"],
        answer: 1,
        explanation: "2 bahagian = 10 g → 1 bahagian = 5 g. Lada hitam (3 bahagian) = 3 × 5 g = 15 g."
      },
      {
        question: "Kasim dan Jamil berkongsi wang membeli baju berharga RM48. Nisbah wang Kasim kepada wang Jamil ialah 5 : 7. Berapakah wang yang dikeluarkan oleh Kasim?",
        options: ["RM16", "RM20", "RM24", "RM28"],
        answer: 1,
        explanation: "Jumlah bahagian = 5 + 7 = 12. 1 bahagian = RM48 ÷ 12 = RM4. Kasim = 5 × RM4 = RM20."
      },
      {
        question: "Nyatakan nisbah 300 m kepada 1.5 km dalam bentuk termudah.",
        options: ["1 : 5", "2 : 1", "1 : 50", "3 : 15"],
        answer: 0,
        explanation: "1.5 km = 1 500 m. Nisbah 300 : 1 500 dipermudahkan (÷ 300) = 1 : 5."
      },
      {
        question: "Dalam sebuah kotak terdapat 6 biji epal merah dan 10 biji epal hijau. Nyatakan nisbah epal merah kepada JUMLAH semua epal.",
        options: ["3 : 5", "3 : 8", "5 : 8", "6 : 10"],
        answer: 1,
        explanation: "Jumlah epal = 6 + 10 = 16. Nisbah 6 : 16 dipermudahkan (÷ 2) = 3 : 8."
      },
      {
        question: "Nisbah bilangan guli biru kepada guli kuning ialah 4 : 7. Jika terdapat 28 biji guli kuning, hitung jumlah semua guli.",
        options: ["16", "44", "48", "56"],
        answer: 1,
        explanation: "7 bahagian = 28 → 1 bahagian = 4. Jumlah (11 bahagian) = 11 × 4 = 44 biji."
      },
      {
        question: "Koordinat titik R ialah (2, 5) dan titik T ialah (6, 2). Jika 1 unit mewakili 2 km, berapakah jarak mengufuk sebenar dari R ke T?",
        options: ["4 km", "6 km", "8 km", "10 km"],
        answer: 2,
        explanation: "Beza unit mengufuk = 6 - 2 = 4 unit. Jarak sebenar = 4 × 2 km = 8 km."
      },
      {
        question: "Harga 5 batang pen ialah RM12.50. Hitung harga bagi 8 batang pen yang sama.",
        options: ["RM18.00", "RM20.00", "RM22.50", "RM25.00"],
        answer: 1,
        explanation: "1 pen = RM12.50 ÷ 5 = RM2.50. 8 pen = 8 × RM2.50 = RM20.00."
      },
      {
        question: "Nisbah wang simpanan Alia kepada Bala ialah 3 : 5. Beza simpanan mereka ialah RM40. Berapakah simpanan Bala?",
        options: ["RM60", "RM80", "RM100", "RM120"],
        answer: 2,
        explanation: "Beza = 5 - 3 = 2 bahagian = RM40 → 1 bahagian = RM20. Bala = 5 × RM20 = RM100."
      },
      {
        question: "Nyatakan nisbah 45 minit kepada 2 jam dalam bentuk termudah.",
        options: ["3 : 8", "9 : 4", "45 : 2", "3 : 4"],
        answer: 0,
        explanation: "2 jam = 120 minit. Nisbah 45 : 120 dipermudahkan (÷ 15) = 3 : 8."
      },
      {
        question: "Sebuah peta dilukis dengan skala 1 : 100 000. Berapakah jarak sebenar, dalam km, bagi garis sepanjang 8.5 cm pada peta itu?",
        options: ["0.85 km", "8.5 km", "85 km", "850 km"],
        answer: 1,
        explanation: "1 cm = 1 km, maka 8.5 cm = 8.5 km."
      },
      {
        question: "Nisbah bilangan murid lelaki kepada murid perempuan di Tahun 6 ialah 5 : 4. Jika terdapat 36 orang murid di dalam kelas itu, berapakah bilangan murid lelaki?",
        options: ["16", "18", "20", "24"],
        answer: 2,
        explanation: "Jumlah = 5 + 4 = 9 bahagian = 36 → 1 bahagian = 4. Lelaki = 5 × 4 = 20 orang."
      }
    ]
  },
  {
    id: "t6_bab8",
    title: "Tajuk 8: Pengurusan Data dan Kebolehjadian",
    guided: [
      {
        sp: "8.1.1",
        visual: {
          type: "pie",
          slices: [
            { label: "Merah: 8 (180°)", short: "180°", deg: 180 },
            { label: "Hijau: 4 (90°)", short: "90°", deg: 90 },
            { label: "Biru: 2 (45°)", short: "45°", deg: 45 },
            { label: "Kuning: 2 (45°)", short: "45°", deg: 45 }
          ],
          caption: "Nota Bergambar 1: Carta Pai Warna Guli (Buku Teks m/s 215)"
        },
        question: "Carta pai menunjukkan bilangan 16 biji guli: Merah (180°), Hijau (90°), Biru (45°) dan Kuning (45°). Berapakah pecahan bagi guli MERAH daripada jumlah guli?",
        steps: [
          "Sudut satu bulatan penuh ialah 360°.",
          "Guli merah mempunyai sudut 180°, iaitu separuh bulatan: 180° / 360° = 1/2.",
          "Bilangan guli merah = 1/2 × 16 = 8 biji."
        ],
        options: ["1/8", "1/4", "1/2", "3/4"],
        answer: 2,
        explanation: "180° daripada 360° ialah 1/2 (separuh bulatan), mewakili 8 biji guli."
      },
      {
        sp: "8.1.1",
        visual: {
          type: "pie",
          slices: [
            { label: "Serangga: 20 (180°)", short: "180°", deg: 180 },
            { label: "Burung: 10 (90°)", short: "90°", deg: 90 },
            { label: "Bunga: ? (45°)", short: "45°", deg: 45 },
            { label: "Tumbuhan: ? (45°)", short: "45°", deg: 45 }
          ],
          caption: "Nota Bergambar 2: Koleksi Setem (Buku Teks m/s 214)"
        },
        question: "Dalam carta pai Koleksi Setem di atas, sudut 90° mewakili 10 setem burung. Berapakah bilangan setem BUNGA yang diwakili oleh sudut 45°?",
        steps: [
          "Bandingkan sudut: 45° ialah separuh daripada 90° (90° ÷ 2 = 45°).",
          "Jika 90° = 10 setem burung, maka 45° = 10 ÷ 2 = 5 setem.",
          "Bilangan setem bunga = 5 keping."
        ],
        options: ["4", "5", "8", "10"],
        answer: 1,
        explanation: "45° adalah separuh daripada 90°, jadi bilangan setem bunga ialah 10 ÷ 2 = 5."
      },
      {
        sp: "8.1.1",
        visual: {
          type: "pie",
          slices: [
            { label: "Strawberi: 12 (180°)", short: "180°", deg: 180 },
            { label: "Vanila: 6 (90°)", short: "90°", deg: 90 },
            { label: "Coklat: ? (45°)", short: "45°", deg: 45 },
            { label: "Kacang: ? (45°)", short: "45°", deg: 45 }
          ],
          caption: "Nota Bergambar 3: Perisa Donat Kegemaran 24 Orang Murid (Buku Teks m/s 216)"
        },
        question: "Carta pai menunjukkan perisa donat kegemaran 24 orang murid. Donat coklat dan kacang masing-masing bersudut 45°. Berapakah bilangan murid yang menggemari donat COKLAT?",
        steps: [
          "45° daripada 360° bersamaan pecahan 1/8 bulatan (360° ÷ 45° = 8 bahagian).",
          "Jumlah murid = 24 orang.",
          "Bilangan murid gemar coklat = 1/8 × 24 = 3 orang."
        ],
        options: ["2 orang", "3 orang", "4 orang", "6 orang"],
        answer: 1,
        explanation: "45° = 1/8 bulatan. 1/8 × 24 orang murid = 3 orang."
      },
      {
        sp: "8.1.1",
        visual: {
          type: "pie",
          slices: [
            { label: "Gred A: 22 orang (90°)", short: "90°", deg: 90 },
            { label: "Gred B (180°)", short: "180°", deg: 180 },
            { label: "Gred C (45°)", short: "45°", deg: 45 },
            { label: "Gred D (45°)", short: "45°", deg: 45 }
          ],
          caption: "Nota Bergambar 4: Soalan Cerdas Minda — Pencapaian Gred Ujian (Buku Teks m/s 217)"
        },
        question: "Carta pai menunjukkan pencapaian gred ujian Matematik. Diberi 22 orang murid mendapat Gred A yang diwakili sudut 90°. Hitung JUMLAH MURID yang mengambil ujian itu.",
        steps: [
          "Sudut 90° bersamaan 1/4 daripada satu bulatan penuh (360° ÷ 90° = 4).",
          "Jika 1/4 bulatan = 22 orang murid, maka 1 bulatan penuh = 4 × 22 orang.",
          "Jumlah murid = 88 orang."
        ],
        options: ["44 orang", "66 orang", "88 orang", "90 orang"],
        answer: 2,
        explanation: "90° = 1/4 bulatan = 22 orang. Jumlah keseluruhan = 22 × 4 = 88 orang."
      },
      {
        sp: "8.1.1",
        visual: {
          type: "pie",
          slices: [
            { label: "Nasi Lemak: 32 (180°)", short: "180°", deg: 180 },
            { label: "Nasi Goreng: 16 (90°)", short: "90°", deg: 90 },
            { label: "Mi Goreng: 8 (45°)", short: "45°", deg: 45 },
            { label: "Lontong: 8 (45°)", short: "45°", deg: 45 }
          ],
          caption: "Nota Bergambar 5: Makanan Kegemaran 64 Kanak-kanak (Buku Teks m/s 219)"
        },
        question: "Berdasarkan carta pai makanan kegemaran 64 orang kanak-kanak, makanan manakah yang merupakan MOD (paling digemari)?",
        steps: [
          "Dalam carta pai, sektor yang paling besar sudutnya mewakili MOD.",
          "Nasi lemak mempunyai sudut terbesar iaitu 180° (32 orang).",
          "Maka, mod ialah Nasi lemak."
        ],
        options: ["Nasi lemak", "Mi goreng", "Nasi goreng", "Lontong"],
        answer: 0,
        explanation: "Nasi lemak mempunyai sektor terbesar (180° = 32 orang), menjadikannya mod."
      },
      {
        sp: "8.2.1",
        visual: {
          type: "bar_model",
          topLabel: "Skala Kebolehjadian (Buku Teks m/s 220)",
          part1: "Tidak Mungkin Berlaku: MUSTAHIL",
          part2: "Mungkin Berlaku: Kecil → Sama → Besar → Pasti",
          splitPct: 35,
          formula: "5 tahap: Mustahil | Kecil | Sama | Besar | Pasti",
          caption: "Nota Bergambar 6: Carta 5 Tahap Kebolehjadian (Buku Teks m/s 220)"
        },
        question: "Peristiwa: 'Penyu memanjat pokok.' Berdasarkan buku teks m/s 220, apakah kebolehjadian peristiwa ini?",
        steps: [
          "Penyu tidak mempunyai kaki yang boleh memanjat pokok, jadi peristiwa ini tidak mungkin berlaku.",
          "Peristiwa yang langsung tidak mungkin berlaku mempunyai kebolehjadian MUSTAHIL.",
          "Jawapan = Mustahil."
        ],
        options: ["Pasti", "Kemungkinan besar", "Kemungkinan kecil", "Mustahil"],
        answer: 3,
        explanation: "Penyu tidak boleh memanjat pokok, maka peristiwa itu Mustahil berlaku."
      },
      {
        sp: "8.2.2",
        visual: {
          type: "bar_model",
          topLabel: "Peristiwa: Anak itik menetas daripada telur ayam (Buku Teks m/s 221)",
          part1: "Sebab: Anak ayam menetas daripada telur ayam",
          part2: "Kebolehjadian = MUSTAHIL",
          splitPct: 55,
          formula: "Tidak mungkin berlaku = Mustahil",
          caption: "Nota Bergambar 7: Menyatakan Sebab Kebolehjadian (Buku Teks m/s 221)"
        },
        question: "Apakah kebolehjadian bagi peristiwa 'Anak itik menetas daripada telur ayam'?",
        steps: [
          "Telur ayam hanya akan menetas menjadi anak ayam, bukan anak itik.",
          "Peristiwa ini tidak mungkin berlaku.",
          "Maka, kebolehjadiannya ialah MUSTAHIL."
        ],
        options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Pasti"],
        answer: 0,
        explanation: "Mustahil kerana anak ayam menetas daripada telur ayam, bukan anak itik."
      },
      {
        sp: "8.2.2",
        visual: {
          type: "bar_model",
          topLabel: "Campuran Cat: Warna Biru melebihi Warna Kuning (Buku Teks m/s 221)",
          part1: "Biru + Kuning = Hijau",
          part2: "Biru lebih banyak → Warna Hijau Tua (Kemungkinan Besar)",
          splitPct: 50,
          formula: "Warna biru dicampurkan melebihi warna kuning = Kemungkinan Besar",
          caption: "Nota Bergambar 8: Eksperimen Warna Hijau Tua (Buku Teks m/s 221)"
        },
        question: "Zaki mencampurkan cat warna biru melebihi cat warna kuning. Apakah kebolehjadian warna hijau tua terhasil?",
        steps: [
          "Campuran warna biru dan kuning menghasilkan warna hijau.",
          "Apabila warna biru lebih banyak daripada kuning, warna hijau tua mungkin berlaku dengan peluang tinggi.",
          "Maka, kebolehjadiannya ialah KEMUNGKINAN BESAR."
        ],
        options: ["Mustahil", "Kemungkinan kecil", "Kemungkinan besar", "Pasti"],
        answer: 2,
        explanation: "Kemungkinan besar kerana warna biru dicampurkan melebihi warna kuning."
      },
      {
        sp: "8.2.2",
        visual: {
          type: "bar_model",
          topLabel: "Lambungan Duit Syiling Adil (Kepala vs Bunga)",
          part1: "Kepala (1/2 = 50%)",
          part2: "Bunga (1/2 = 50%)",
          splitPct: 50,
          formula: "Bilangan kesudahan sama banyak = SAMA KEMUNGKINAN",
          caption: "Nota Bergambar 9: Peristiwa 'Sama Kemungkinan'"
        },
        question: "Sekeping duit syiling adil dilambung sekali. Apakah kebolehjadian mendapat permukaan 'Bunga'?",
        steps: [
          "Duit syiling mempunyai 2 permukaan yang sama saiz (Kepala dan Bunga).",
          "Peluang kedua-duanya adalah sama rata (1 daripada 2).",
          "Maka, kebolehjadiannya ialah SAMA KEMUNGKINAN."
        ],
        options: ["Pasti", "Kemungkinan besar", "Sama kemungkinan", "Kemungkinan kecil"],
        answer: 2,
        explanation: "Peluang mendapat Kepala atau Bunga adalah sama banyak, iaitu Sama Kemungkinan."
      },
      {
        sp: "8.3.1",
        visual: {
          type: "pie",
          slices: [
            { label: "Sekolah S (180°)", short: "180°", deg: 180 },
            { label: "Sekolah Q (90°)", short: "90°", deg: 90 },
            { label: "Sekolah P: 3 orang (45°)", short: "45°", deg: 45 },
            { label: "Sekolah R (45°)", short: "45°", deg: 45 }
          ],
          caption: "Nota Bergambar 10: Soalan Celik Minda No. 2 — Peserta Olahraga (Buku Teks m/s 219)"
        },
        question: "Carta pai menunjukkan bilangan peserta olahraga 4 buah sekolah. Jika bilangan peserta Sekolah P (45°) ialah 3 orang, hitung BEZA peserta antara Sekolah S (180°) dengan Sekolah P (45°).",
        steps: [
          "Sudut 45° = 3 orang peserta (Sekolah P).",
          "Sudut 180° ialah 4 kali ganda 45° (180° ÷ 45° = 4) → Sekolah S = 4 × 3 = 12 orang.",
          "Beza peserta Sekolah S dan P = 12 - 3 = 9 orang."
        ],
        options: ["6 orang", "9 orang", "12 orang", "15 orang"],
        answer: 1,
        explanation: "Sekolah S (180°) = 4 × 3 = 12 orang. Beza dengan Sekolah P (3 orang) = 12 - 3 = 9 orang."
      }
    ],
    quiz: [
      {
        visual: {
          type: "pie",
          slices: [
            { label: "Burung: 24 (180°)", short: "180°", deg: 180 },
            { label: "Mamalia: 12 (90°)", short: "90°", deg: 90 },
            { label: "Reptilia: 6 (45°)", short: "45°", deg: 45 },
            { label: "Ikan: 6 (45°)", short: "45°", deg: 45 }
          ],
          caption: "Rajah 1: Haiwan Vertebrata (Buku Teks m/s 219)"
        },
        question: "Berdasarkan carta pai Haiwan Vertebrata (jumlah 48 ekor), berapakah pecahan bagi bilangan MAMALIA (90°)?",
        options: ["1/8", "1/4", "1/2", "3/4"],
        answer: 1,
        explanation: "90° daripada 360° bersamaan pecahan 1/4."
      },
      {
        question: "Dalam satu carta pai, nilai sudut 180° mewakili berapa bahagian daripada satu bulatan penuh?",
        options: ["1/8", "1/4", "1/2", "3/4"],
        answer: 2,
        explanation: "180° ÷ 360° = 1/2 (separuh bulatan)."
      },
      {
        question: "Sebuah carta pai mempunyai empat sektor: 180°, 90°, 45°, dan X. Berapakah nilai sudut X?",
        options: ["30°", "45°", "60°", "90°"],
        answer: 1,
        explanation: "360° - (180° + 90° + 45°) = 360° - 315° = 45°."
      },
      {
        visual: {
          type: "pie",
          slices: [
            { label: "Bola Sepak: 20 (180°)", short: "180°", deg: 180 },
            { label: "Badminton: 10 (90°)", short: "90°", deg: 90 },
            { label: "Hoki: 5 (45°)", short: "45°", deg: 45 },
            { label: "Pingpong: 5 (45°)", short: "45°", deg: 45 }
          ],
          caption: "Rajah 2: Sukan yang Diminati 40 Orang Murid (Buku Teks m/s 217)"
        },
        question: "Berdasarkan Rajah 2, sukan manakah yang diwakili oleh sudut 90°?",
        options: ["Bola sepak", "Badminton", "Hoki", "Pingpong"],
        answer: 1,
        explanation: "Badminton mempunyai 10 orang murid (1/4 daripada 40) = 90°."
      },
      {
        question: "Dalam carta pai Buah-buahan (Epal 8, Kiwi 16, Mangga 8, Oren 32), buah manakah yang diwakili oleh sudut 180°?",
        options: ["Epal", "Kiwi", "Mangga", "Oren"],
        answer: 3,
        explanation: "Jumlah = 64 biji. Oren = 32 biji (separuh daripada 64) = 180°."
      },
      {
        question: "Cari MOD bagi data berikut: 2, 4, 8, 2, 16, 2, 4.",
        options: ["2", "4", "8", "16"],
        answer: 0,
        explanation: "Nombor 2 muncul paling kerap (3 kali), maka mod ialah 2."
      },
      {
        question: "Tentukan MEDIAN bagi set nombor: 18, 12, 24, 15, 20.",
        options: ["15", "18", "20", "24"],
        answer: 1,
        explanation: "Susun menaik: 12, 15, 18, 20, 24. Nilai di tengah ialah 18."
      },
      {
        question: "Hitung JULAT bagi data: 32, 16, 8, 8.",
        options: ["8", "16", "24", "32"],
        answer: 2,
        explanation: "Julat = Nilai terbesar (32) - Nilai terkecil (8) = 24."
      },
      {
        question: "Hitung MIN bagi bilangan guli: 8, 2, 4, 2.",
        options: ["2", "4", "6", "8"],
        answer: 1,
        explanation: "Min = (8 + 2 + 4 + 2) ÷ 4 = 16 ÷ 4 = 4."
      },
      {
        question: "Apakah kebolehjadian bahawa seekor kucing bertelur?",
        options: ["Pasti", "Kemungkinan besar", "Kemungkinan kecil", "Mustahil"],
        answer: 3,
        explanation: "Kucing melahirkan anak, tidak bertelur. Maka peristiwa itu Mustahil."
      },
      {
        question: "Apakah kebolehjadian bahawa bulan Februari mempunyai 30 hari?",
        options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Pasti"],
        answer: 0,
        explanation: "Bulan Februari hanya ada 28 atau 29 hari sahaja, maka Mustahil ada 30 hari."
      },
      {
        question: "Apakah kebolehjadian bahawa semua segi empat sama mempunyai 4 sisi yang sama panjang?",
        options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Pasti"],
        answer: 3,
        explanation: "Ini adalah sifat geometri yang sentiasa benar, maka Pasti."
      },
      {
        question: "Sebuah kotak ada 12 batang pensel merah dan 2 batang pensel biru. Apakah kebolehjadian mengambil pensel MERAH secara rawak?",
        options: ["Mustahil", "Kemungkinan kecil", "Kemungkinan besar", "Pasti"],
        answer: 2,
        explanation: "Pensel merah jauh lebih banyak (12 daripada 14), maka Kemungkinan Besar."
      },
      {
        question: "Dalam satu balang terdapat 1 biji gula-gula oren dan 15 biji gula-gula anggur. Apakah kebolehjadian mengambil gula-gula OREN?",
        options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Kemungkinan besar"],
        answer: 1,
        explanation: "Hanya 1 daripada 16 biji gula-gula adalah oren, maka Kemungkinan Kecil."
      },
      {
        question: "Sebiji dadu adil dilambung sekali. Apakah kebolehjadian mendapat nombor genap (2, 4, atau 6)?",
        options: ["Mustahil", "Kemungkinan kecil", "Sama kemungkinan", "Pasti"],
        answer: 2,
        explanation: "Ada 3 nombor genap dan 3 nombor ganjil pada dadu, maka Sama Kemungkinan."
      },
      {
        visual: {
          type: "pie",
          slices: [
            { label: "Sektor P (180°)", short: "180°", deg: 180 },
            { label: "Sektor Q (90°)", short: "90°", deg: 90 },
            { label: "Sektor R (45°)", short: "45°", deg: 45 },
            { label: "Sektor S: 15 (45°)", short: "45°", deg: 45 }
          ],
          caption: "Rajah 3"
        },
        question: "Berdasarkan Rajah 3, sudut 45° mewakili 15 orang. Hitung bilangan yang diwakili oleh sudut 180°.",
        options: ["30 orang", "45 orang", "60 orang", "90 orang"],
        answer: 2,
        explanation: "180° ialah 4 kali ganda 45°, maka 4 × 15 = 60 orang."
      },
      {
        question: "Min bagi 3 nombor ialah 10. Dua daripada nombor itu ialah 8 dan 9. Apakah nombor yang ketiga?",
        options: ["11", "12", "13", "15"],
        answer: 2,
        explanation: "Jumlah = 3 × 10 = 30. Nombor ketiga = 30 - (8 + 9) = 13."
      },
      {
        question: "Peristiwa manakah yang mempunyai kebolehjadian 'Mustahil'?",
        options: [
          "Hari hujan pada waktu petang",
          "Memilih nombor 7 apabila melambung sebiji dadu biasa (1 hingga 6)",
          "Mendapat gambar 'Kepala' apabila melambung syiling",
          "Hari esok selepas hari Isnin ialah hari Selasa"
        ],
        answer: 1,
        explanation: "Dadu biasa hanya ada nombor 1 hingga 6, jadi nombor 7 Mustahil diperoleh."
      },
      {
        question: "Dalam satu carta pai, 1/4 daripada bulatan mewakili 18 orang murid. Berapakah jumlah murid keseluruhan?",
        options: ["36 orang", "54 orang", "72 orang", "90 orang"],
        answer: 2,
        explanation: "1/4 = 18 orang, maka 1 bulatan penuh = 4 × 18 = 72 orang."
      },
      {
        question: "Antara berikut, yang manakah merupakan susunan 5 tahap kebolehjadian daripada paling rendah kepada paling tinggi?",
        options: [
          "Mustahil → Kemungkinan kecil → Sama kemungkinan → Kemungkinan besar → Pasti",
          "Pasti → Kemungkinan besar → Sama kemungkinan → Kemungkinan kecil → Mustahil",
          "Mustahil → Sama kemungkinan → Kemungkinan kecil → Kemungkinan besar → Pasti",
          "Kemungkinan kecil → Mustahil → Sama kemungkinan → Pasti → Kemungkinan besar"
        ],
        answer: 0,
        explanation: "Susunan menaik dari 0% ke 100%: Mustahil → Kemungkinan kecil → Sama kemungkinan → Kemungkinan besar → Pasti."
      }
    ]
  }
];





