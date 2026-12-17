/* Sesi 2 — Abdominal wall & saluran cerna bawah.
   Dirangkum dari rekaman praktikum + PPT Ajar Atrium "I.3 Sesi 2".
   Diperbarui dengan teks lengkap PPT (74 slide, termasuk label gambar dan tabel) hasil ekstraksi Gemini. */
(window.SESSIONS = window.SESSIONS || []).push((() => {
const SIGNALS = [
  { t: "Limfatik", d: "Sesi 2 tidak akan keluar; sesi lain mungkin. Diucapkan dengan \"kayaknya\", lalu diulang \"catat\".", s: "kuat", sl: "67–73", w: "01:45", top: true },
  { t: "Anomali", d: "Jarang ditanya, paling banyak satu nomor.", s: "kira", sl: "—", w: "01:45" },
  { t: "Nama arteri arcade", d: "Boleh menjawab dengan istilah Latin saja (arcus arteriosus).", s: "jelas", sl: "48, 51", w: "05:00" },
  { src: "b", tn: "Empat ciri dibahas berurutan di tentir: arcade, vasa recta, plicae, limfoid. Asisten: preparat akan memperlihatkan ciri itu.", t: "Jejunum vs ileum", d: "Pembeda paling jelas: plicae circulares. Jejunum rapat, ileum jarang. Ini jawaban saat ditanya tips tentamen.", s: "jelas", sl: "51", w: "05:00", top: true },
  { src: "b", tn: "Taenia libera, omentalis, mesocolica ditanya dengan petunjuk: bersih, lemak seperti jengger ayam (omentalis), paling posterior (mesocolica).", t: "Taenia coli", d: "Angkatan sebelumnya cukup menjawab \"taenia coli\". Untuk tahun ini belum pasti, jadi tetap hafalkan ketiganya.", s: "belum", sl: "59–61", w: "15:00" },
  { t: "Taenia di perlekatan mesocolon transversum", d: "Kalau ditunjuk di sana, jawabannya taenia mesocolica.", s: "jelas", sl: "59–60", w: "15:00" },
  { src: "b", tn: "Lipatan peritoneum yang menyambung ke colon sigmoid ditanyakan di tentir.", t: "Mesocolon sigmoideum", d: "Penunjuk pasti diletakkan dekat colon sigmoideum.", s: "jelas", sl: "39", w: "20:00" },
  { t: "Divertikulum (true/false)", d: "Belum kompetensi kalian, lupakan saja.", s: "jelas", sl: "—", w: "15:00" },
  { src: "b", tn: "Asisten tentir: sulit dibedakan di kadaver, jadi kemungkinan tidak ditanya.", t: "Fascia Camper vs Scarpa", d: "Menyebut salah satunya dianggap benar. Lapisan lemak kuning: sebut Camper.", s: "jelas", sl: "9", w: "45:00" },
  { src: "b", tn: "Asisten tentir: lamina anterior dan posterior akan sering ditanya.", t: "Vagina m. recti", d: "Cukup sebut lamina anterior atau posterior, tidak perlu merinci aponeurosis penyusunnya. Disebut \"yang paling ditanya\".", s: "jelas", sl: "19–20", w: "45:00–50:00", top: true },
  { t: "Aponeurosis", d: "Kemungkinan tidak ditanya sendiri karena ada di mana-mana.", s: "kira", sl: "12", w: "50:00" },
  { t: "M. psoas minor", d: "Kalau ditunjuk, kemungkinan di tendonnya yang putih dan panjang.", s: "kuat", sl: "24", w: "01:00" },
  { src: "b", tn: "Dijelaskan urutan dari atas dan area persarafannya; hanya ilioinguinalis dan genitofemoralis yang masuk canalis inguinalis.", t: "Tiga saraf dinding posterior", d: "Preparat ujian dipilih yang menampakkan ketiganya (subcostalis, iliohypogastricus, ilioinguinalis), jadi bisa dikenali dari urutannya.", s: "kuat", sl: "26", w: "01:10" },
  { t: "Batas canalis inguinalis", d: "Tampaknya disebut jarang ditanyakan, tetapi teorinya tetap dijelaskan. Audio di bagian ini tidak jelas.", s: "belum", sl: "28", w: "01:15" },
  { t: "Sinonim istilah", d: "Banyak sinonim; rujuk TA2 (Terminologia Anatomica). Referensi bisa membantu membela jawaban.", s: "kuat", sl: "semua", w: "01:40" },
  { t: "Slide \"Nice to know\"", d: "Hanya slide 56 (intususepsi) yang berlabel tambahan di PPT Sesi 2; bukan inti. Pembagian regio versi 2 (planum transpiloricum dan interspinosum) diberi catatan \"lebih banyak digunakan\" di slide 7.", s: "kira", sl: "7, 56", w: "PPT" },
  {"t": "Intra atau retroperitoneal per organ", "d": "Soal konsep: sebut nama organ lalu letaknya. Cauda pancreatis satu-satunya bagian pancreas yang intraperitoneal; duodenum hanya pars superior; colon ascendens dan descendens retro, transversum intra.", "s": "jelas", "sl": "31–44", "w": "Tentir 01:15, 02:05", "src": "t", "top": true},
  {"t": "Fascia investiens: kenali ototnya dulu", "d": "Soal \"jaringan ikat di superfisial otot X\" akan sering ditanya. Trik: fascia ada di sisi superfisial otot; superficialis di atas obliquus externus, intermedia di atas internus, profunda di atas transversus.", "s": "jelas", "sl": "10–12", "w": "Tentir 01:40, 02:30", "src": "t", "top": true},
  {"t": "Ostium ileale vs ostium appendicis", "d": "Bisa keluar di kadaver atau organ lepasan. Lihat lubang itu menuju ke mana: besar menuju ileum = ostium ileale, kecil dan lebih inferior menuju appendix = ostium appendicis vermiformis.", "s": "kuat", "sl": "56", "w": "Tentir 02:30", "src": "t"}
];


const GROUPS = [
  { id: "usus-halus", t: "Jejunum, ileum, caecum, appendix", sl: "slide 46–56", items: [
    ["Arterial arcade dan vasa recta", "terlihat", "Jejunum: arcade 1–2 tingkat, vasa recta panjang. Ileum: lebih kompleks, vasa recta pendek. Keduanya cabang a. mesenterica superior.", "48, 51", "05:00"],
    ["Plicae circulares", "terlihat", "Jejunum rapat, ileum jarang. Pembeda paling jelas di preparat.", "51", "05:00"],
    ["Pembeda lain jejunum vs ileum", "belum", "Tabel slide 51. Jejunum: lebih superior, lebih gelap saat hidup, dinding lebih tebal, lemak mesenterium sedikit (lebih transparan), Peyer's patches sedikit. Ileum: lebih inferior, lebih terang, dinding lebih tipis, lemak mesenterium lebih banyak, Peyer's patches banyak. Panjang keduanya 6–7 m, tanpa batas tegas.", "46, 51", "05:00"],
    ["Peyer's patches", "sulit", "Dilihat di histologi. Banyak di ileum sebagai pertahanan terhadap refluks bakteri dari caecum.", "51", "05:00"],
    ["Appendix vermiformis", "terlihat", "Penanda bahwa sudah masuk caecum. Lumennya sempit dan buntu, mudah tersumbat feses.", "54", "05:00–10:00"],
    ["Valvula ileocaecalis", "terlihat", "Post mortem berbentuk katup: labrum superius (ileocolicum), labrum inferius (ileocaecale), dan frenulum. Saat hidup tampak seperti donat (papilla ilealis). Lubangnya disebut ostium ileale.", "55", "10:00"],
    ["Ostium appendicis vermiformis", "terlihat", "Lubang di bawah valvula ileocaecalis, menuju appendix.", "55", "10:00"],
    ["Mesoappendix", "terlihat", "Lipatan peritoneum yang menggantung appendix.", "54", "10:00"],
    ["A. appendicularis", "tidak", "Secara teori berjalan di dalam mesoappendix.", "54", "10:00"]
  ]},
  { id: "colon", t: "Colon", sl: "slide 57–61", items: [
    ["Haustra coli", "tidak", "Preparat sudah lurus. Haustra terbentuk karena taenia lebih pendek dari ususnya, sehingga dinding tertarik menggelembung.", "59", "10:00"],
    ["Taenia coli (umum)", "sulit", "Penebalan lapisan otot longitudinal yang memisah jadi tiga. Ketiganya bertemu di pangkal appendix. Sebagian preparat terpotong tepat di taenia.", "60–61", "15:00"],
    ["Posisi taenia per bagian colon", "belum", "Slide 60 (omentalis | libera | mesocolica). Ascendens dan descendens: lateral | ventral | medial. Transversum: ventral | caudal | dorsal.", "60", "15:00"],
    ["Taenia mesocolica", "terlihat", "Tempat menempelnya mesocolon transversum.", "59–60", "15:00, 20:00"],
    ["Taenia omentalis", "sulit", "Dikenali dari appendices epiploicae yang menempel di sepanjang garisnya.", "59–60", "15:00"],
    ["Taenia libera", "sulit", "Tidak ditempeli apa pun. Paling jelas dekat junctio rectosigmoid.", "59–61", "15:00, 20:00"],
    ["Flexura coli dextra dan sinistra", "terlihat", "Dextra letaknya lebih rendah (L2) daripada sinistra (L1).", "57", "15:00"],
    ["Plicae semilunares", "terlihat", "Lipatan mukosa di usus besar.", "59", "20:00"],
    ["Junctio rectosigmoid", "terlihat", "Batasnya saat ketiga taenia menyebar dan tidak lagi berupa pita.", "61", "20:00"],
    ["Arteri colon dan rectum", "belum", "Slide 58. A. mesenterica superior: a. ileocolica, a. colica dextra, a. colica media. A. mesenterica inferior: a. colica sinistra, aa. sigmoideae, a. rectalis superior. Juga a. rectalis media, inferior, dan a. marginalis coli.", "58", "—"],
    ["Bagian colon: ascendens, transversum, descendens", "terlihat", "Soal warna: hijau = colon ascendens, kuning = colon transversum, biru = colon descendens. Caecum di bawah ostium ileale. Untuk letak peritoneal, lihat item intra atau retroperitoneal.", "57", "Tentir 01:50"]
  ]},
  { id: "peritoneum", t: "Peritoneum dan rongganya", sl: "slide 31–44", items: [
    ["Recessus intersigmoideus", "terlihat", "Di antara lengkung colon sigmoideum, di sisi belakangnya.", "41", "15:00–20:00"],
    ["Recessus ileocaecalis sup./inf. dan retrocaecalis", "belum", "Namai sesuai posisinya terhadap ileocaecal junction; disebut \"cukup kalian pahami\".", "40–41", "20:00"],
    ["Plica caecalis", "terlihat", "Lipatan dekat caecum. Tidak ada di teks slide.", "—", "20:00"],
    ["Mesenterium dan omentum", "belum", "Omentum minus dan mesenterium: 2 lapis. Omentum majus: 4 lapis. Semuanya lipatan peritoneum viseral. Radix mesenterii melekat dari VL2 sampai fossa iliaca dextra dan berisi a. dan v. mesenterica superior.", "34, 39, 50", "20:00"],
    ["Peritoneum parietale vs viscerale", "belum", "Parietale: persarafan somatik, nyeri karena tekanan, suhu, laserasi, terlokalisasi baik. Viscerale: persarafan viseral, nyeri karena peregangan dan iritasi kimia, terlokalisasi buruk (nyeri alih).", "31", "—"],
    ["Kompartemen supracolica dan infracolica", "belum", "Dipisahkan mesocolon transversum. Supracolica: recessus hepatorenalis, subphrenici, subhepatici. Infracolica: mesenterium, sulci paracolici dextra dan sinistra, mesoappendix, recessus-recessus ileocaecal, retrocaecal, dan intersigmoideus. Cavitas peritonealis minor = bursa omentalis.", "37–39", "—"],
    ["Excavatio vs spatium", "terlihat", "Excavatio masih di dalam peritoneum; spatium (retropubicum, retroperitoneale) di luarnya. Tiga excavatio (slide 43): rectovesicalis, vesicouterina, rectouterina (cavum Douglas).", "43–44", "40:00"],
    ["Bursa omentalis dan foramen omentale", "belum", "Kalau ditanya ruangannya, jawaban \"bursa omentalis\" tampaknya sudah cukup. Foramen omentale (epiploicum) = tempat memasukkan jari, di posterior dan lateral lig. hepatoduodenale, menghubungkan cavitas peritonealis major dan minor. Di Sesi 3 asisten bilang foramen ini \"sering muncul\".", "42", "01:35"],
    ["Omentum minus dan lig. hepatoduodenale", "terlihat", "Omentum minus = lipatan peritoneum di antara hepar dan gaster/duodenum. Lig. hepatoduodenale (panah hijau) membawa v. portae hepatis, a. hepatica propria, dan ductus choledochus ke hepar.", "—", "Tentir 02:00"],
    ["Intraperitoneal atau retroperitoneal per organ", "belum", "Soal konsep: sebut organ dan letaknya. Intra: hepar, gaster, colon transversum, jejunum dan ileum, lien, cauda pancreatis, duodenum pars superior. Retro: colon ascendens dan descendens, pancreas selain cauda, duodenum selain pars superior (lihat Perlu dicek tentang pars ascendens).", "31–44", "Tentir 01:15, 02:05–02:10"]
  ]},
  { id: "rectum", t: "Rectum dan anus", sl: "slide 63–66", items: [
    ["Flexura sacralis", "terlihat", "Rectum mengikuti lengkung sacrum.", "64", "20:00"],
    ["Columna dan sinus analis", "sulit", "Sinus yang menjorok ke dalam, columna di sebelahnya.", "66", "25:00–35:00"],
    ["Linea dentata / pectinata", "sulit", "Di bawah columna dan sinus. Beda warna mukosa (hindgut lebih merah, proctodeum lebih pucat) harus dibayangkan.", "66", "30:00–35:00"],
    ["Linea anocutanea (white line of Hilton)", "sulit", "Hanya diperkirakan letaknya; peralihan mukosa ke kutis.", "66", "30:00"],
    ["M. sphincter ani internus dan externus", "sulit", "Internus mengikuti dinding rectum, externus di luarnya. Menurut slide 66: internus di 2/3 proksimal canalis analis, externus di 1/3 distal.", "66", "35:00"],
    ["Pecten analis dan valvula analis", "belum", "Ikut dilabeli di slide 66. Linea dentata = linea pectinata = linea mucocutanea; pembeda asal hindgut dan proctodeum serta vaskularisasinya.", "66", "—"],
    ["Plica transversa recti dan ampulla recti", "belum", "Lipatan melintang di rectum = plica transversa recti; bagian rectum yang paling besar = ampulla recti. Di tentir sesi 1 juga ditanya cara membedakan ampulla recti (lebar) dari canalis analis (sempit, menjepit).", "63", "Tentir 01:55, 00:40"]
  ]},
  { id: "dinding", t: "Dinding abdomen", sl: "slide 7–24", items: [
    ["Regio dan kuadran abdomen", "belum", "9 regio (2 bidang vertikal, 2 horizontal): hypochondrium, lumbal/flank, inguinal di kanan-kiri, serta epigastrica, umbilical, pubic di tengah. 4 kuadran (1 vertikal, 1 horizontal). Isi: RUQ pylorus, duodenum pars descendens dan horizontalis, lobus hepar dextra, vesica biliaris, ren dan gl. suprarenalis dextra. LUQ gaster, jejunum, ileum proksimal, lien, ren dan gl. suprarenalis sinistra. RLQ caecum, appendix, colon ascendens. LLQ colon descendens dan sigmoideum.", "4–8", "—"],
    ["Planum transpyloricum", "terlihat", "Garis imajiner di tengah antara tepi atas manubrium sterni dan symphysis pubis. Pembagian regio versi 2 (transpiloricum dan interspinosum) paling banyak dipakai; versi 1 memakai planum subcostale dan intertuberculare.", "7", "40:00"],
    ["Urutan 11 lapisan dinding anterolateral", "belum", "Cutis, subcutis, fascia investiens superficialis, MOEA, fascia investiens intermedia, MOIA, fascia investiens profunda, m. transversus, fascia transversalis, lemak ekstraperitoneal, peritoneum parietale.", "9", "45:00"],
    ["M. obliquus externus (MOEA)", "terlihat", "Serabut berbentuk \"V\", arah inferomedial. Lapisan otot paling luar. Origo cartilago costae V–XII; insertio linea alba, tuberculum pubicum, setengah anterior crista iliaca. Fungsi: menekan dan menyokong viscera, fleksi dan rotasi batang badan. Inervasi: T7–T11 dan n. subcostalis.", "13", "45:00"],
    ["M. obliquus internus (MOIA)", "terlihat", "Serabut berbentuk \"A\", arah superomedial. Origo fascia thoracolumbalis, 2/3 anterior crista iliaca, setengah lateral lig. inguinale; insertio linea alba, tepi bawah costa X–XII, pubis. Fungsi seperti MOEA. Inervasi: T6–T12 dan L1.", "14", "45:00"],
    ["Fascia Camper", "terlihat", "Lapisan lemak kuning di bawah umbilicus. Di atas umbilicus subcutis hanya berisi lemak biasa.", "9", "45:00"],
    ["Fascia Scarpa", "sulit", "Sulit dibedakan dari Camper. Lapisan membranosa dalam, juga hanya di bawah umbilicus.", "9", "45:00"],
    ["Fascia investiens superficialis dan intermedia", "terlihat", "Lapisan putih di luar MOEA, dan di antara MOEA dan MOIA.", "9–10", "45:00"],
    ["Fascia investiens profunda", "tidak", "Pada preparat ini MOIA dan m. transversus menyatu.", "9–10", "45:00"],
    ["M. transversus abdominis", "terlihat", "Serabut horizontal. Origo cartilago costae VII–XII, fascia thoracolumbalis, crista iliaca, 1/3 lateral lig. inguinale; insertio linea alba dan pecten ossis pubis. Menekan viscera. Inervasi T6–T12 dan L1.", "15", "45:00"],
    ["Fascia transversalis, lemak ekstraperitoneal, peritoneum parietale", "terlihat", "Urutan dari luar ke dalam setelah m. transversus.", "9", "45:00–50:00"],
    ["M. rectus abdominis", "terlihat", "Otot vertikal di tengah; lateral dan anterolateral otot pipih tidak berlanjut di sini. Origo symphysis pubis dan crista pubica; insertio proc. xiphoideus dan cartilago costae V–VII. M. pyramidalis ada di bawahnya.", "16", "45:00"],
    ["Vagina m. recti lamina anterior dan posterior", "terlihat", "Lamina posterior hanya ada di 2/3 superior. Di atas linea arcuata (slide 19): anterior = aponeurosis MOEA + lamina anterior aponeurosis MOIA; posterior = lamina posterior aponeurosis MOIA + aponeurosis transversus. Di bawahnya (slide 20) ketiga aponeurosis semuanya di lamina anterior.", "19–20", "45:00–50:00"],
    ["Linea arcuata", "terlihat", "Batas bawah lamina posterior. Di bawahnya dinding lebih lemah, terkait hernia.", "17–20", "45:00"],
    ["Intersectiones tendineae", "terlihat", "Garis putih pemisah \"six pack\".", "18", "50:00"],
    ["Linea alba dan linea semilunaris", "belum", "Alba di garis tengah; semilunaris di tepi lateral m. rectus.", "17", "50:00"],
    ["Annulus umbilicalis", "terlihat", "Disebut kelihatan di preparat.", "18", "50:00"],
    ["Fossa inguinalis dan a. epigastrica inferior", "belum", "Medial dari a. epigastrica inferior: hernia direk. Lateral: indirek.", "21–22", "55:00–01:00"],
    ["Plica dan fossa di permukaan dalam dinding anterior", "belum", "Plica umbilicalis mediana = urachus yang obliterasi. Medialis = a. umbilicalis pars occlusa. Lateralis = berisi a. dan v. epigastrica inferior. Fossa supravesicalis di antara mediana dan medialis; fossa inguinalis medialis di antara medialis dan lateralis (trigonum Hesselbach, hernia direk); fossa inguinalis lateralis di lateral plica lateralis, sejajar annulus profundus (hernia indirek).", "21–22", "55:00–01:00"],
    ["M. psoas major dan minor", "sulit", "Minor dikenali dari tendonnya yang panjang; tidak semua preparat bisa dibedakan. Otot dinding posterior lain di slide 24: m. quadratus lumborum dan m. iliacus.", "24", "01:00"],
    ["M. pyramidalis", "belum", "Otot kecil di bagian bawah rectus abdominis (panah oranye di soal).", "—", "Tentir 01:35"],
    ["M. quadratus lumborum dan m. iliacus", "belum", "Dinding posterior: quadratus lumborum paling posterior; iliacus di atas fossa iliaca (di atas psoas). Psoas major dari sisi corpus vertebra ke bawah.", "—", "Tentir 01:40"],
    ["A. epigastrica superior dan inferior", "belum", "Otot dinding anterior medial dialiri a. epigastrica: bagian bawah oleh inferior (cabang a. iliaca externa), bagian atas oleh superior (cabang a. thoracica interna). Asisten sempat salah baca soal (maksudnya cabang dari arteri apa), lalu meralat.", "—", "Tentir 02:20–02:25"]
  ]},
  { id: "saraf", t: "Saraf, regio inguinalis, organ lain", sl: "slide 26–33", items: [
    ["N. subcostalis, iliohypogastricus, ilioinguinalis", "sulit", "Urutan dari atas ke bawah. Subcostalis tepat di bawah costa 12 (bisa diraba). Ilioinguinalis menuju canalis inguinalis. Slide 26: n. thoracoabdominalis (T7–T11) untuk otot dan kulit anterolateral; subcostalis (T12) untuk area di bawah umbilicus dan di atas crista iliaca; iliohypogastricus (L1) untuk kulit di atas crista iliaca, regio inguinalis atas, dan pubis; ilioinguinalis (L1) untuk kulit regio inguinalis bawah, mons pubis, scrotum anterior atau labium majus, dan sisi medial paha.", "26", "01:05–01:10"],
    ["Funiculus spermaticus dan lig. inguinale", "terlihat", "Funiculus berada di atas ligamentum.", "27", "01:10"],
    ["N. ilioinguinalis vs r. genitalis n. genitofemoralis", "belum", "Ilioinguinalis di luar funiculus; r. genitalis di dalamnya (pada wanita bersama lig. rotundum). Keduanya di dalam canalis.", "27", "01:05–01:10"],
    ["Annulus inguinalis dan crus medial/lateral", "sulit", "Profundus sekitar pertengahan lig. inguinale; superficialis diperkirakan dari dua crusnya.", "27–28", "01:10"],
    ["Isi spatium subinguinale", "belum", "Lacuna musculorum: n. cutaneus femoris lateralis, m. iliopsoas, n. femoralis. Lacuna vasorum: a. femoralis, v. femoralis, nodi inguinales profundi proximales (di canalis femoralis).", "29", "01:20–01:25"],
    ["Batas canalis inguinalis", "belum", "Tabel slide 28 (lateral | tengah | medial). Posterior: f. transversalis | f. transversalis | falx inguinalis dan lig. reflexum. Anterior: aponeurosis MOEA crus lateral dan MOIA | aponeurosis MOEA | aponeurosis MOEA. Atap: f. transversalis | aponeurosis MOIA dan transversus | aponeurosis MOEA crus medial. Lantai: tractus iliopubicum | lig. inguinale | lig. lacunare.", "28", "01:15"],
    ["Duodenum", "belum", "Slide 32–33: pars superior 2 cm proksimal intraperitoneal, 3 cm distal retroperitoneal sekunder; pars descendens, horizontalis, dan ascendens retroperitoneal sekunder.", "32–33", "01:25"]
  ]}
];

const REMARKS = [
  { t: "Penting atau sering ditanya", items: [
    ["Yang paling signifikan secara klinis", "Linea pectinata: batas persarafan viseral (nyeri difus) dan somatik (nyeri terlokalisasi). Relevan untuk hemorrhoid interna dan eksterna.", "66", "30:00–35:00"],
    ["Yang paling ditanya", "Vagina m. recti lamina anterior dan posterior.", "19–20", "45:00"],
    ["Yang paling penting ini", "Muncul di pembahasan sekitar duodenum, tetapi objeknya tidak terdengar. Cek audionya.", "?", "01:25"],
    ["Yang jelas itu", "Plicae circulares untuk membedakan jejunum dan ileum.", "51", "05:00"]
  ]},
  { t: "Diminta dihafal atau dipahami", soft: true, items: [
    ["Ini hafalannya", "Muncul tepat sebelum bahasan bidang pembagi regio abdomen (versi 2).", "7", "40:00"],
    ["Hafalin aja", "Diucapkan di antara psoas dan inervasi; kemungkinan tabel vaskularisasi.", "25 (dugaan)", "01:00"],
    ["Cukup kalian pahami", "Penamaan recessus di sekitar ileocaecal.", "40–41", "20:00"],
    ["Intinya konsepnya gitu", "Posisi tiap taenia terhadap perlekatannya.", "59–61", "15:00"]
  ]},
  {"t": "Dari tentir", "src": "t", "items": [["Kalau mau aman tulis saja semua", "Soal singkatan: \"Lig.\" boleh, tetapi tulis lengkap \"ligamentum\" kalau mau aman.", "—", "Tentir 02:25"], ["Jadi bakal kita usahain biar kelihatan semua", "Preparat jejunum dan ileum akan disiapkan agar vasa recta, arcade, dan plicae circulares tampak.", "—", "Tentir 02:27"], ["Yang kayak gitu itu bakal sering kita tanya", "Soal jaringan ikat di superfisial otot (fascia investiens) dan vagina m. recti lamina anterior atau posterior sering keluar. Camper dan Scarpa jarang karena sulit dibedakan.", "—", "Tentir 02:30"], ["Bisa kadaver, bisa lepasan", "Ostium ileale dan ostium appendicis bisa keluar di kadaver atau organ lepasan.", "—", "Tentir 02:30"]]}
];

const CLINIC = [
  ["Peyer's patches di ileum", "Ileum dekat dengan caecum yang kaya bakteri, jadi butuh pertahanan imun bila ada refluks.", "51", "05:00"],
  ["Appendicitis", "Lumen appendix sempit dan buntu. Feses yang tersangkut memicu pertumbuhan bakteri lalu peradangan.", "54", "05:00–10:00"],
  ["Nyeri viseral vs somatik", "Di atas linea pectinata nyerinya difus; di bawahnya terlokalisasi. Karena itu operasi hemorrhoid eksterna terasa sakit.", "31, 66", "30:00–35:00"],
  ["Hernia di bawah linea arcuata", "Lamina posterior vagina m. recti tidak ada di 1/3 inferior, sehingga lebih rentan saat tekanan abdomen naik.", "17, 20", "45:00"],
  ["Hernia inguinalis", "Direk (medial) muncul di medial a. epigastrica inferior, lewat trigonum Hesselbach. Indirek (lateral) di lateralnya.", "21–22", "01:00"]
];

const CHECKS = [
  ["Level flexura coli", "Dextra sekitar \"C2\", sinistra \"C1\".", "Slide 57: L2 dan L1.", "Pakai L2/L1; kemungkinan salah ucap atau salah transkrip.", "15:00"],
  ["Asal n. iliohypogastricus", "T12 dan L1.", "Slide 26: L1.", "Tanyakan kunci mana yang dipakai.", "01:05"],
  ["Saraf di atas linea pectinata", "\"N. rektalis superior\".", "Tidak disebut di slide 66. Dari pengetahuan umum (belum dicek ke buku), area ini dipersarafi saraf otonom viseral.", "Cek ke dosen atau atlas.", "30:00"],
  ["Istilah Latin arcade", "\"Arcus arterialis\".", "Gambar slide 51: \"arcus arteriosi\".", "Ikuti ejaan atlas atau slide.", "05:00"],
  ["Batas trigonum Hesselbach", "Pembicara lupa batas bawahnya.", "Slide 21–22 tidak merinci. Pengetahuan umum: inferior lig. inguinale, medial tepi lateral m. rectus, lateral a. epigastrica inferior.", "Cek ke atlas.", "55:00–01:00"],
  ["Judul PPT", "Nama file menyebut \"Upper GIT\".", "Slide 1 menyebut \"Lower Gastrointestinal Tract\".", "Pastikan ini file sesi yang benar.", "—"],
  ["Rectum: intra- atau retroperitoneal", "Tidak dibahas di rekaman.", "Slide 53: rectum retroperitoneal. Slide 63: 1/3 atas intraperitoneal, 1/3 tengah retroperitoneal, 1/3 bawah extraperitoneal.", "Pakai pembagian tiga di slide 63.", "—"],
  ["Pars ascendens duodeni", "Duodenum \"retroperitoneal kecuali bagian awalnya\".", "Slide 33 Sesi 2: pars ascendens retroperitoneal. Slide 56 Sesi 1 menulisnya intraperitoneal.", "Pakai versi Sesi 2 (sejalan dengan buku teks), tapi tanyakan bila ada soal.", "01:25"],
  ["Batas canalis inguinalis", "Audio tidak jelas.", "Tabel slide 28 hasil ekstraksi; pembagian kolom lateral, tengah, medial bisa meleset.", "Lihat gambar slide 28 sebelum menghafal.", "01:15"],
  ["Omentum minus: ligamen penyusun", "Asisten tentir menyebut lipatan ini omentum minus dan penyusunnya lig. gastrophrenicum, gastrocolicum (audio: \"gastroko\"), dan gastrosplenicum.", "PPT Sesi 1 slide 53: omentum minus = lig. hepatogastricum dan hepatoduodenale; ketiga ligamen di atas dicatat sebagai penyusun omentum majus.", "Pegang PPT: omentum minus = hepatogastricum + hepatoduodenale. Mungkin asisten menamai lipatan gaster-ke-bawah itu keliru, atau audionya salah dengar.", "Tentir 02:00"],
  ["Bagian tentir yang tidak terbaca", "Soal arteri yang memperdarahi ruang intercostal 7–9 (panah hijau, slide vaskularisasi) tidak terdengar jawabannya. Beberapa asisten juga salah baca soal (a. epigastrica).", "Transkrip tidak memuat gambar soal.", "Jangan mengandalkan bagian ini. Cek audio atau tanyakan asisten.", "Tentir 02:20–02:25"]
];

const SKIPPED = [
  ["Fungsi otot dinding abdomen: MOEA dan MOIA menekan viscera serta fleksi dan rotasi batang badan; transversus dan rectus menekan viscera (origo dan insertio ada di grup Dinding abdomen)", "13–16"],
  ["Plica vesicalis transversa", "23"],
  ["Arteri per regio: hypochondrium a. musculophrenica; epigastrica a. epigastrica superior; flank a. subcostalis dan intercostalis posterior 10–11; umbilical dan pubic a. epigastrica superficialis dan inferior; inguinal a. circumflexa iliaca profunda dan superficialis", "25"],
  ["Klasifikasi organ. Intraperitoneal: gaster, jejunum, ileum, hepar, lien, vesica fellea, cauda pancreatis, appendix, colon transversum dan sigmoideum. Retroperitoneal primer: colon ascendens dan descendens, ren, gl. suprarenalis. Sekunder: pancreas dan duodenum (kecuali awal pars superior)", "32–33"],
  ["Ligamen penyusun omentum: majus (gastrophrenicum, gastrosplenicum, gastrocolicum) dan minus (hepatogastricum, hepatoduodenale)", "35–36"],
  ["Recessus supracolica (hepatorenalis, subphrenici, subhepatici) dan bare area hepar", "38"],
  ["Lig. Treitz memfiksasi flexura duodenojejunalis ke dinding posterior abdomen; batas GIT atas dan bawah", "47"],
  ["Variasi posisi appendix: retrocaecal (64%, tersering), preileal, retroileal, pelvic, subcaecal. Intususepsi (Nice to know): target sign di USG, 80–90% di ileocaecal junction", "54, 56"],
  ["Rectum: 1/3 atas intraperitoneal, tengah retroperitoneal, bawah extraperitoneal; plica = lipatan mukosa (dalam), flexura = belokan (luar), ampulla recti = pelebaran", "63–64"],
  ["Limfatik: gaster dan duodenum atas ke nodi coeliaci; duodenum bawah, jejunum, ileum, caecum, appendix, colon ascendens dan 2/3 proksimal transversum ke nodi mesenterici superiores; sisa colon ke mesenterici inferiores; rectum dan canalis analis atas ke iliaci interni, canalis analis di bawah linea pectinata ke inguinales superficiales (sesuai teks PPT)", "67–73"]
];

const TENTIR = {
  "usus-halus|Arterial arcade dan vasa recta": ["b", "Jejunum: arcade 1–2 tingkat, vasa recta panjang. Ileum: arcade bertingkat banyak, vasa recta pendek. Asisten: preparat akan disiapkan agar arcade dan vasa recta kelihatan. [tentir 02:05–02:10, 02:27]"],
  "usus-halus|Plicae circulares": ["b", "Jejunum: plicae circulares banyak. Ileum: lebih sedikit dan jarang (lebih polos). [tentir 02:10]"],
  "usus-halus|Pembeda lain jejunum vs ileum": ["b", "Jaringan limfoid: jejunum sedikit, ileum banyak. Di tentir keempat ciri (arcade, vasa recta, plicae, limfoid) dibahas berurutan untuk membedakan keduanya. [tentir 02:10]"],
  "usus-halus|Peyer's patches": ["b", "Jejunum sedikit, ileum banyak (asisten menyebut \"Peyer\"). [tentir 02:10]"],
  "usus-halus|Appendix vermiformis": ["b", "Struktur panjang, kecil, menjuntai (panah kuning) = appendix vermiformis. [tentir 01:50, 02:05]"],
  "usus-halus|Valvula ileocaecalis": ["b", "Lubang yang menuju saluran besar dari ileum = ostium ileale. Ostium ileale besar dan jelas seperti lubang masuk. [tentir 01:50, 02:30]"],
  "usus-halus|Ostium appendicis vermiformis": ["b", "Lubang kecil, lebih inferior, menuju appendix. Bedakan dari ostium ileale dengan melihat lubang itu menuju ke mana dan ukurannya. Preparat bisa kadaver atau organ lepasan. [tentir 01:50, 02:30]"],
  "usus-halus|Mesoappendix": ["b", "Lipatan peritoneum yang menyambung ke appendix. Nama lipatan \"meso-\" mengikuti organ yang digantung: mesenterium (usus halus), mesocolon sigmoideum (colon sigmoid). [tentir 02:05]"],
  "colon|Haustra coli": ["b", "Bagian colon yang menggembung; satu unit gembungan = haustrum. [tentir 01:50]"],
  "colon|Taenia coli (umum)": ["b", "Penebalan otot polos longitudinal. Soal menunjuk taenia lalu menanyakan jenisnya. [tentir 01:50–01:55]"],
  "colon|Taenia mesocolica": ["b", "Paling posterior; berhubungan dengan mesocolon, menyambungkan colon ke dinding posterior. [tentir 01:55]"],
  "colon|Taenia omentalis": ["b", "Paling anterior; berhubungan dengan omentum majus. Petunjuk: ada jaringan lemak seperti jengger ayam (appendices omentales). [tentir 01:55]"],
  "colon|Taenia libera": ["b", "Yang \"bersih\": tidak berikatan dengan struktur apa pun. [tentir 01:50, 01:55]"],
  "colon|Flexura coli dextra dan sinistra": ["b", "Dua lekukan yang memisahkan colon menjadi segmen; ditanya berdasarkan posisinya (dextra atau sinistra). [tentir 01:50]"],
  "peritoneum|Mesenterium dan omentum": ["b", "Soal lipatan peritoneum: namanya mengikuti organ yang digantung. Usus halus → mesenterium, colon sigmoid → mesocolon sigmoideum, appendix → mesoappendix. Lihat juga catatan di Perlu dicek tentang omentum minus vs majus. [tentir 02:00–02:05]"],
  "peritoneum|Excavatio vs spatium": ["b", "Hijau = excavatio vesicouterina (antara kandung kemih dan uterus), merah = excavatio rectouterina (antara rectum dan uterus): keduanya masih di dalam rongga peritoneum. Biru = spatium retropubicum (di belakang os pubis) dan kuning = spatium retroperitoneale: keduanya di luar peritoneum. [tentir 02:05]"],
  "rectum|Flexura sacralis": ["b", "Panah yang menunjuk lengkung dekat tulang (os sacrum) = flexura sacralis; yang menunjuk lekukan di dinding rectum sendiri = flexura lateralis. Orientasi soal: symphysis pubis = anterior. [tentir 01:55]"],
  "rectum|M. sphincter ani internus dan externus": ["b", "Soal bernomor: yang lebih luar = externus, yang lebih dekat canalis analis = internus. [tentir 02:00]"],
  "dinding|M. obliquus externus (MOEA)": ["b", "Soal gambar: lapis paling superfisial = m. obliquus externus abdominis. [tentir 01:35]"],
  "dinding|M. obliquus internus (MOIA)": ["b", "Hijau = m. obliquus internus; bedakan dari externus lewat arah seratnya. [tentir 01:40]"],
  "dinding|M. transversus abdominis": ["b", "Merah = m. transversus abdominis (lapis terdalam). [tentir 01:40]"],
  "dinding|M. rectus abdominis": ["b", "Soal sering memakai rectus sebagai patokan; fascia di sekitarnya (vagina m. recti) yang ditanya. [tentir 01:35–01:40]"],
  "dinding|Vagina m. recti lamina anterior dan posterior": ["b", "Biru = lamina anterior (di depan rectus), ungu = lamina posterior (di belakang rectus). Asisten: akan sering ditanya. [tentir 01:35, 01:40, 02:30]"],
  "dinding|Linea arcuata": ["b", "Membagi dinding menjadi 2/3 superior dan 1/3 inferior. Di atasnya ada lamina anterior dan posterior vagina m. recti; di bawahnya hanya lamina anterior. Garisnya tidak terlihat langsung, letaknya biasanya sekitar intersectio tendinea terakhir. [tentir 01:35–01:40, 02:25]"],
  "dinding|Intersectiones tendineae": ["b", "Jaringan ikat putih yang memisahkan serat m. rectus abdominis (panah merah di soal). [tentir 01:35]"],
  "dinding|Linea alba dan linea semilunaris": ["b", "Ungu = linea alba, hijau = linea semilunaris, cokelat = linea arcuata. Kata \"garis\" dalam soal = linea. [tentir 01:35]"],
  "dinding|Annulus umbilicalis": ["b", "\"Cincin\" dalam bahasa Latin = annulus; cincin di umbilicus = annulus umbilicalis. [tentir 01:35]"],
  "dinding|Fascia Camper": ["b", "Camper dan Scarpa sulit dibedakan di kadaver (satu lapis subcutis dengan dua lapisan yang saling menempel). Asisten: kemungkinan tidak ditanya. [tentir 02:27]"],
  "dinding|Fascia Scarpa": ["b", "Lihat catatan tentir pada Fascia Camper: kemungkinan tidak ditanya. [tentir 02:27]"],
  "dinding|Fascia investiens superficialis dan intermedia": ["b", "Trik: kenali ototnya dulu, fascia ada di sisi superfisial otot. Superficialis di atas obliquus externus, intermedia di atas obliquus internus. Soal \"jaringan ikat di superfisial otot X\" akan sering ditanya. [tentir 01:40–01:45, 02:30]"],
  "dinding|Fascia investiens profunda": ["b", "Jaringan ikat di superfisial m. transversus abdominis. Contoh soal tentir: otot merah = transversus, ditanya jaringan ikat di atasnya → fascia investiens profunda. [tentir 01:45]"],
  "dinding|Fascia transversalis, lemak ekstraperitoneal, peritoneum parietale": ["b", "Fascia transversalis paling dalam, di bawah transversus. [tentir 01:40]"],
  "dinding|Plica dan fossa di permukaan dalam dinding anterior": ["b", "Dinding anterior dilihat dari posterior. Merah = plica umbilicalis mediana, biru = plica umbilicalis medialis (audio: \"seminalis\"), ungu = plica umbilicalis lateralis. Fossa: supravesicalis (hijau, di atas kandung kemih), inguinalis medialis (kuning), inguinalis lateralis. [tentir 01:45]"],
  "dinding|Fossa inguinalis dan a. epigastrica inferior": ["b", "Soal vaskularisasi: lihat juga item a. epigastrica superior dan inferior. [tentir 02:20–02:25]"],
  "dinding|M. psoas major dan minor": ["b", "Soal dinding posterior: m. quadratus lumborum paling posterior, m. psoas major dari sisi corpus vertebra ke bawah, m. iliacus di atas fossa iliaca. [tentir 01:40]"],
  "saraf|N. subcostalis, iliohypogastricus, ilioinguinalis": ["b", "Urutkan dari atas: n. subcostalis (tepat di bawah costa), lalu n. iliohypogastricus, lalu n. ilioinguinalis (sepanjang crista iliaca, masuk canalis inguinalis). Subcostalis dan iliohypogastricus tidak masuk canalis. Area: subcostal di bawah arcus costalis sampai crista iliaca, iliohypogastric sekitar umbilicus ke bawah. [tentir 02:10–02:20]"],
  "saraf|Funiculus spermaticus dan lig. inguinale": ["b", "Funiculus spermaticus berjalan di canalis inguinalis menuju testis (organ bulat gelap di soal). Pada perempuan isinya lig. teres uteri (lig. rotundum). [tentir 01:45]"],
  "saraf|N. ilioinguinalis vs r. genitalis n. genitofemoralis": ["b", "Ilioinguinalis menyusur crista iliaca (melingkar ke lateral lalu masuk canalis); genitofemoralis lebih vertikal, berjalan di atas m. psoas major. Keduanya masuk canalis inguinalis (genitofemoralis lewat ramus genitalis). [tentir 02:15–02:20]"],
  "saraf|Annulus inguinalis dan crus medial/lateral": ["b", "Annulus inguinalis profundus lebih lateral dan lebih dalam (lingkaran merah muda); superficialis lebih medial, dan struktur yang keluar tidak lagi terlapis jaringan ikat. Audio menyebutnya \"intestinalis\", maksudnya inguinalis. [tentir 01:45, 01:50]"],
  "colon|Bagian colon: ascendens, transversum, descendens": ["t", ""],
  "peritoneum|Omentum minus dan lig. hepatoduodenale": ["t", ""],
  "peritoneum|Intraperitoneal atau retroperitoneal per organ": ["t", ""],
  "rectum|Plica transversa recti dan ampulla recti": ["t", ""],
  "dinding|M. pyramidalis": ["t", ""],
  "dinding|M. quadratus lumborum dan m. iliacus": ["t", ""],
  "dinding|A. epigastrica superior dan inferior": ["t", ""]
};

return {
  id: "2",
  tab: "Sesi 2",
  tabSub: "Abdomen & GIT bawah",
  kicker: "Blok I.3 · Praktikum Anatomi · Sesi 2",
  title: "Dinding Abdomen & Saluran Cerna Bawah",
  lede: "Hasil mencocokkan rekaman praktikum dengan teks lengkap PPT Ajar Atrium (termasuk label gambar dan tabel). Isinya: apa yang terlihat di preparat, apa yang kemungkinan keluar saat tentamen, dan apa saja yang ditekankan asisten. Struktur dan sinyal diberi tanda sumber: lecture, tentir, atau keduanya.",
  storageKey: "tentamen-i3s2-done",
  ledes: {
    sinyal: "Sinyal paling jelas: limfatik sesi ini kemungkinan tidak keluar, dan anomali paling banyak satu nomor.",
    remarks: "Penekanan terkuat ada pada linea pectinata, vagina m. recti, dan bagian yang diminta dihafal. Kutipan diambil dari transkrip, jadi cocokkan dengan audio bila perlu.",
    cek: "Ada yang berbeda antara rekaman dan PPT. Tanyakan ke asisten atau cek atlas sebelum menghafal."
  },
  skippedNote: 'Rekaman paling rusak di sekitar <span class="mono">00:00</span>, <span class="mono">55:00</span>, dan <span class="mono">01:15–01:40</span>. Kalau punya audionya, putar ulang bagian itu, terutama "yang paling penting ini" di blok <span class="mono">01:25</span>.',
  pptName: "I.3 Sesi 2 Abdominal Wall and GIT",
  SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED, TENTIR
};
})());
