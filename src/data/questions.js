// src/data/questions.js
export const QUESTIONS = [
  // ========================
  // PILAR 1: GIZI (6 soal = 25 poin)
  // ========================
  {
    id: 'q1',
    pillarId: 'gizi',
    type: 'plate',
    maxPoints: 5,
    text: 'Piring mana yang paling menggambarkan makan siangmu sehari-hari?',
    helper: 'Pilih komposisi yang paling sering kamu makan dalam seminggu terakhir.',
    options: [
      {
        label: '1/2 piring sayur & buah, 1/4 karbohidrat, 1/4 lauk berprotein (Isi Piringku)',
        points: 5,
        plateType: 'balanced'
      },
      {
        label: '1/2 karbohidrat, 1/4 lauk protein, 1/4 sayur',
        points: 3,
        plateType: 'carb_heavy'
      },
      {
        label: 'Dominan karbohidrat & lauk gorengan, hampir tanpa sayur',
        points: 1,
        plateType: 'fried_minimal_veg'
      },
      {
        label: 'Sering melewatkan makan siang atau ganti camilan manis/cepat saji',
        points: 0,
        plateType: 'snack_fastfood'
      }
    ]
  },
  {
    id: 'q2',
    pillarId: 'gizi',
    type: 'choice',
    maxPoints: 4,
    text: 'Seberapa sering kamu makan sayur dan buah dalam sehari?',
    helper: '1 porsi sayur ~1 mangkuk kecil; 1 porsi buah ~1 buah ukuran sedang.',
    options: [
      { label: 'Setiap kali makan utama (3+ porsi sayur & buah per hari)', points: 4 },
      { label: 'Sekitar 1–2 porsi hampir setiap hari', points: 3 },
      { label: 'Hanya beberapa kali dalam seminggu', points: 1 },
      { label: 'Jarang sekali atau hampir tidak pernah', points: 0 }
    ]
  },
  {
    id: 'q3',
    pillarId: 'gizi',
    type: 'choice',
    maxPoints: 4,
    text: 'Apakah menu makanmu selalu menyertakan sumber protein berkualitas (ikan, ayam tanpa kulit, telur, tempe/tahu)?',
    options: [
      { label: 'Ya, selalu ada di setiap waktu makan utama', points: 4 },
      { label: 'Sebagian besar waktu makan sudah ada protein', points: 3 },
      { label: 'Kadang-kadang saja, lebih sering dominan karbohidrat', points: 1 },
      { label: 'Jarang memperhatikan kecukupan protein', points: 0 }
    ]
  },
  {
    id: 'q4',
    pillarId: 'gizi',
    type: 'choice',
    maxPoints: 4,
    text: 'Seberapa sering kamu mengonsumsi gorengan, santan kental, atau makanan ultra-proses (sosis, mie instan, fast food)?',
    options: [
      { label: 'Sangat jarang (maksimal 1 kali seminggu atau kurang)', points: 4 },
      { label: 'Sekitar 2–3 kali seminggu', points: 3 },
      { label: 'Hampir setiap hari (4–6 kali seminggu)', points: 1 },
      { label: 'Setiap hari atau lebih dari sekali sehari', points: 0 }
    ]
  },
  {
    id: 'q5',
    pillarId: 'gizi',
    type: 'choice',
    maxPoints: 4,
    text: 'Bagaimana kebiasaanmu mengonsumsi makanan manis (kue, cokelat, es krim, dessert)?',
    options: [
      { label: 'Sangat terkontrol, jarang dan porsi kecil', points: 4 },
      { label: '1–2 kali seminggu dalam porsi wajar', points: 3 },
      { label: 'Hampir setiap hari sebagai teman kerja atau setelah makan', points: 1 },
      { label: 'Sulit berhenti jika sudah mulai makan manis setiap hari', points: 0 }
    ]
  },
  {
    id: 'q6',
    pillarId: 'gizi',
    type: 'choice',
    maxPoints: 4,
    text: 'Bagaimana keteraturan jadwal makanmu (termasuk sarapan atau makan pertama)?',
    options: [
      { label: 'Teratur di jam yang konsisten tanpa kalap saat lapar', points: 4 },
      { label: 'Cukup teratur, sesekali bergeser karena jadwal kerja', points: 3 },
      { label: 'Sering telat makan lalu balas makan porsi besar', points: 1 },
      { label: 'Tidak menentu setiap hari', points: 0 }
    ]
  },

  // ========================
  // PILAR 2: HIDRASI (5 soal = 15 poin)
  // ========================
  {
    id: 'q7',
    pillarId: 'hidrasi',
    type: 'choice',
    maxPoints: 3,
    text: 'Berapa banyak air putih yang biasa kamu minum dalam sehari?',
    options: [
      { label: '8 gelas atau lebih (~2 liter ke atas)', points: 3 },
      { label: '5–7 gelas (~1.2–1.7 liter)', points: 2 },
      { label: '3–4 gelas (~750 ml–1 liter)', points: 1 },
      { label: 'Kurang dari 3 gelas per hari', points: 0 }
    ]
  },
  {
    id: 'q8',
    pillarId: 'hidrasi',
    type: 'choice',
    maxPoints: 3,
    text: 'Seberapa sering kamu minum minuman manis (teh botol, boba, soda, jus kemasan, kopi susu manis)?',
    options: [
      { label: 'Hampir tidak pernah atau maksimal 1x seminggu', points: 3 },
      { label: '2–3 kali seminggu', points: 2 },
      { label: 'Hampir setiap hari 1 gelas', points: 1 },
      { label: 'Setiap hari lebih dari 1 gelas', points: 0 }
    ]
  },
  {
    id: 'q9',
    pillarId: 'hidrasi',
    type: 'choice',
    maxPoints: 3,
    text: 'Apakah kamu terbiasa minum air putih segera setelah bangun tidur pagi?',
    options: [
      { label: 'Ya, selalu jadi kebiasaan rutin setiap pagi', points: 3 },
      { label: 'Sering, meski kadang lupa', points: 2 },
      { label: 'Jarang, biasanya langsung minum kopi/teh', points: 1 },
      { label: 'Tidak pernah', points: 0 }
    ]
  },
  {
    id: 'q10',
    pillarId: 'hidrasi',
    type: 'choice',
    maxPoints: 3,
    text: 'Bagaimana warna urinmu pada umumnya sepanjang hari?',
    helper: 'Indikator sederhana status hidrasi tubuh.',
    options: [
      { label: 'Jernih hingga kuning pucat muda', points: 3 },
      { label: 'Kuning muda hingga kuning sedang', points: 2 },
      { label: 'Kuning pekat cukup sering', points: 1 },
      { label: 'Jarang memperhatikan atau sering terasa haus/bibir kering', points: 0 }
    ]
  },
  {
    id: 'q11',
    pillarId: 'hidrasi',
    type: 'choice',
    maxPoints: 3,
    text: 'Bagaimana pola konsumsi kafeinmu (kopi, teh pekat, minuman energi)?',
    options: [
      { label: 'Tanpa kafein atau maksimal 1–2 cangkir sebelum jam 2 siang', points: 3 },
      { label: '1–2 cangkir, kadang masih minum sore hari', points: 2 },
      { label: '3 cangkir atau lebih per hari', points: 1 },
      { label: 'Sering minum kafein malam hari atau minuman energi rutin', points: 0 }
    ]
  },

  // ========================
  // PILAR 3: AKTIVITAS FISIK (5 soal = 20 poin)
  // ========================
  {
    id: 'q12',
    pillarId: 'aktivitas',
    type: 'choice',
    maxPoints: 4,
    text: 'Total berapa menit kamu berolahraga (jalan cepat, lari, bersepeda, berenang, senam) dalam seminggu?',
    options: [
      { label: '150 menit atau lebih per minggu (rutin 3–5x)', points: 4 },
      { label: '75–149 menit per minggu (1–2x rutin)', points: 3 },
      { label: 'Kurang dari 75 menit per minggu', points: 1 },
      { label: 'Hampir tidak pernah berolahraga sama sekali', points: 0 }
    ]
  },
  {
    id: 'q13',
    pillarId: 'aktivitas',
    type: 'choice',
    maxPoints: 4,
    text: 'Apakah kamu melakukan latihan kekuatan otot (angkat beban, bodyweight, pilates, resistance band)?',
    options: [
      { label: 'Ya, rutin 2 kali atau lebih per minggu', points: 4 },
      { label: 'Sekitar 1 kali seminggu', points: 3 },
      { label: 'Sesekali saja dalam sebulan', points: 1 },
      { label: 'Tidak pernah', points: 0 }
    ]
  },
  {
    id: 'q14',
    pillarId: 'aktivitas',
    type: 'choice',
    maxPoints: 4,
    text: 'Berapa lama rata-rata kamu duduk terus-menerus tanpa jeda gerak saat bekerja atau di rumah?',
    options: [
      { label: 'Selalu diselingi berdiri/jalan tiap 45–60 menit', points: 4 },
      { label: 'Duduk sekitar 4–6 jam/hari dengan beberapa jeda', points: 3 },
      { label: 'Duduk 6–8 jam/hari dan jarang beranjak', points: 1 },
      { label: 'Lebih dari 8 jam/hari nyaris tanpa jeda gerak', points: 0 }
    ]
  },
  {
    id: 'q15',
    pillarId: 'aktivitas',
    type: 'choice',
    maxPoints: 4,
    text: 'Seberapa aktif aktivitas harian non-olahraga kamu (jalan kaki, naik tangga, beres-beres rumah)?',
    options: [
      { label: 'Sangat aktif (> 7.500 langkah/hari atau rutin pilih tangga)', points: 4 },
      { label: 'Cukup aktif (5.000–7.500 langkah/hari)', points: 3 },
      { label: 'Kurang aktif (2.500–5.000 langkah/hari)', points: 1 },
      { label: 'Sangat pasif (< 2.500 langkah/hari)', points: 0 }
    ]
  },
  {
    id: 'q16',
    pillarId: 'aktivitas',
    type: 'choice',
    maxPoints: 4,
    text: 'Apakah kamu meluangkan waktu untuk peregangan (stretching) atau latihan mobilitas tubuh?',
    options: [
      { label: 'Rutin hampir setiap hari (5–15 menit)', points: 4 },
      { label: '2–3 kali seminggu', points: 3 },
      { label: 'Hanya kalau badan terasa pegal sekali', points: 1 },
      { label: 'Tidak pernah', points: 0 }
    ]
  },

  // ========================
  // PILAR 4: TIDUR & PEMULIHAN (5 soal = 20 poin)
  // ========================
  {
    id: 'q17',
    pillarId: 'tidur',
    type: 'choice',
    maxPoints: 4,
    text: 'Berapa lama rata-rata durasi tidur malammu dalam seminggu terakhir?',
    options: [
      { label: '7–8 jam per malam secara konsisten', points: 4 },
      { label: '6–7 jam per malam', points: 3 },
      { label: '5–6 jam per malam (atau sering > 9 jam tapi tetap lelah)', points: 1 },
      { label: 'Kurang dari 5 jam per malam', points: 0 }
    ]
  },
  {
    id: 'q18',
    pillarId: 'tidur',
    type: 'choice',
    maxPoints: 4,
    text: 'Seberapa konsisten jam tidur dan jam bangunmu antara hari kerja dan akhir pekan?',
    options: [
      { label: 'Sangat konsisten (selisih maksimal 30 menit)', points: 4 },
      { label: 'Cukup konsisten (selisih sekitar 1 jam)', points: 3 },
      { label: 'Sering bergeser 2 jam atau lebih di akhir pekan', points: 1 },
      { label: 'Jam tidur berantakan dan sering begadang', points: 0 }
    ]
  },
  {
    id: 'q19',
    pillarId: 'tidur',
    type: 'choice',
    maxPoints: 4,
    text: 'Bagaimana perasaan tubuhmu saat bangun di pagi hari?',
    options: [
      { label: 'Segar, bertenaga, dan siap beraktivitas', points: 4 },
      { label: 'Cukup segar setelah beberapa menit beraktivitas', points: 3 },
      { label: 'Sering masih mengantuk dan butuh kafein agar fokus', points: 1 },
      { label: 'Selalu lelah, berat, atau sering terbangun tengah malam', points: 0 }
    ]
  },
  {
    id: 'q20',
    pillarId: 'tidur',
    type: 'choice',
    maxPoints: 4,
    text: 'Apakah kamu masih menatap layar HP, TV, atau laptop dalam 1 jam sebelum tidur?',
    options: [
      { label: 'Tidak, layar berhenti minimal 45–60 menit sebelum tidur', points: 4 },
      { label: 'Kadang-kadang saja, dengan mode malam/redup', points: 3 },
      { label: 'Sering scrolling sampai menjelang tidur', points: 1 },
      { label: 'Hampir selalu tertidur sambil memegang HP', points: 0 }
    ]
  },
  {
    id: 'q21',
    pillarId: 'tidur',
    type: 'choice',
    maxPoints: 4,
    text: 'Seberapa sering kamu makan makanan berat atau camilan tinggi kalori dalam 2 jam sebelum tidur?',
    options: [
      { label: 'Tidak pernah / makan malam selesai > 2 jam sebelum tidur', points: 4 },
      { label: 'Sesekali saja (1–2x seminggu)', points: 3 },
      { label: 'Cukup sering (3–4x seminggu)', points: 1 },
      { label: 'Hampir setiap malam makan dekat waktu tidur', points: 0 }
    ]
  },

  // ========================
  // PILAR 5: KELOLA STRES & KEBIASAAN (6 soal = 20 poin)
  // ========================
  {
    id: 'q22',
    pillarId: 'stres',
    type: 'choice',
    maxPoints: 4,
    text: 'Ketika merasa stres, lelah, atau jenuh, apakah kamu cenderung melampiaskannya ke makanan (emotional eating)?',
    options: [
      { label: 'Tidak pernah, aku kelola stres tanpa makan berlebih', points: 4 },
      { label: 'Jarang, hanya sesekali saat tekanan berat', points: 3 },
      { label: 'Cukup sering mencari makanan manis/gurih saat stres', points: 1 },
      { label: 'Hampir selalu makan berlebih saat suasana hati turun', points: 0 }
    ]
  },
  {
    id: 'q23',
    pillarId: 'stres',
    type: 'choice',
    maxPoints: 3,
    text: 'Bagaimana tingkat stres atau tekanan pikiran yang kamu rasakan dalam 2 minggu terakhir?',
    options: [
      { label: 'Rendah dan sangat terkendali', points: 3 },
      { label: 'Sedang, sesekali padat tapi bisa diatasi', points: 2 },
      { label: 'Cukup tinggi dan mulai mengganggu fokus/mood', points: 1 },
      { label: 'Sangat tinggi hingga terasa kelelahan mental', points: 0 }
    ]
  },
  {
    id: 'q24',
    pillarId: 'stres',
    type: 'choice',
    maxPoints: 3,
    text: 'Apakah kamu punya rutinitas relaksasi (jeda napas, ibadah, jalan santai, hobi, journaling) setiap hari?',
    options: [
      { label: 'Ya, rutin meluangkan waktu setiap hari', points: 3 },
      { label: 'Beberapa kali dalam seminggu', points: 2 },
      { label: 'Jarang, hanya kalau sempat', points: 1 },
      { label: 'Hampir tidak pernah punya waktu untuk diri sendiri', points: 0 }
    ]
  },
  {
    id: 'q25',
    pillarId: 'stres',
    type: 'choice',
    maxPoints: 4,
    text: 'Bagaimana kebiasaan merokok, vape, atau konsumsi alkohol kamu?',
    options: [
      { label: 'Tidak merokok/vape dan tidak minum alkohol sama sekali', points: 4 },
      { label: 'Tidak merokok, alkohol hanya sesekali sangat jarang', points: 3 },
      { label: 'Merokok/vape ringan atau alkohol mingguan', points: 1 },
      { label: 'Merokok/vape rutin setiap hari', points: 0 }
    ]
  },
  {
    id: 'q26',
    pillarId: 'stres',
    type: 'choice',
    maxPoints: 3,
    text: 'Apakah kamu terbiasa memeriksa komposisi bahan, kalori, atau kadar gula pada label makanan/minuman kemasan?',
    options: [
      { label: 'Ya, selalu mengecek sebelum membeli', points: 3 },
      { label: 'Cukup sering untuk produk baru', points: 2 },
      { label: 'Jarang sekali melihat label gizi', points: 1 },
      { label: 'Tidak pernah memperhatikan', points: 0 }
    ]
  },
  {
    id: 'q27',
    pillarId: 'stres',
    type: 'plate',
    maxPoints: 3,
    text: 'Bagaimana porsi makan malam ideal yang paling mirip dengan kebiasaanmu?',
    helper: 'Porsi makan malam yang seimbang membantu kualitas tidur dan kontrol berat badan.',
    options: [
      {
        label: 'Porsi lebih ringan: kaya sayur & protein, karbohidrat secukupnya',
        points: 3,
        plateType: 'light_dinner'
      },
      {
        label: 'Sama besar dengan porsi makan siang',
        points: 2,
        plateType: 'carb_heavy'
      },
      {
        label: 'Porsi paling besar dalam sehari, sering ditambah gorengan/minum manis',
        points: 1,
        plateType: 'fried_minimal_veg'
      },
      {
        label: 'Makan larut malam atau pesan cepat saji setelah jam 9 malam',
        points: 0,
        plateType: 'snack_fastfood'
      }
    ]
  }
];
