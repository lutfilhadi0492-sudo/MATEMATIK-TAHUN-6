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
  }
];
