/* Sesi 3 — Organ aksesori saluran cerna (glandula saliva, hepar, sistem bilier, pankreas, lien).
   Dirangkum dari rekaman praktikum + PPT Ajar Atrium "I.3 Sesi 3 Accessory Digestive Organ".
   Dicek ulang dengan teks lengkap PPT (38 slide, termasuk label gambar) hasil ekstraksi Gemini.
   Transkrip tanpa timestamp, jadi kolom waktu berisi topik. "S1:" = slide PPT Sesi 1. */
(window.SESSIONS = window.SESSIONS || []).push((() => {

const SIGNALS = [
  { src: "b", tn: "Ditanya juga di tentir sesi 1: bursa omentalis = ruangan, foramen omentale = pintu masuk.", t: "Foramen omentale (Winslowi)", d: "\"Ini sering muncul jadi pertanyaan.\" Lubang tempat jari bisa masuk di belakang lig. hepatoduodenale. Foramen = lubangnya; bursa omentalis = ruangannya. Tidak ada di PPT Sesi 3.", s: "jelas", sl: "S1: 53", w: "Omentum", top: true },
  { t: "Ductus Stensen vs a. maxillaris", d: "\"Dicatat, jangan ketukar.\" Ductus parotideus berjalan di permukaan m. masseter; a. maxillaris di profunda.", s: "jelas", sl: "5", w: "Glandula saliva", top: true },
  { src: "b", tn: "Tentir menanyakan organ, saluran, struktur yang ditembus (m. buccinator), dan muara (setinggi molar 2 atas). S kapital.", t: "Jalur ductus Stensen", d: "Lewat permukaan m. masseter (tidak menembus), lalu menembus m. buccinator, bermuara di papilla parotidea setinggi molar 2 atas.", s: "kuat", sl: "5", w: "Glandula saliva", top: true },
  { src: "b", tn: "Berbeda dari lecture: asisten tentir menjawab impressio perlu dipelajari, termasuk suprarenalis dan oesophagea. Lihat Perlu dicek.", t: "Impressio hepar: cukup empat", d: "Gastrica, renalis, colica, duodenalis. \"Yang lainnya enggak usah\", padahal slide 20 juga memuat suprarenalis, oesophagea, dan tuber omentale.", s: "jelas", sl: "20", w: "Hepar", top: true },
  { src: "b", tn: "Tentir menanyakan extremitas anterior/posterior, margo superior/inferior, dan facies. Jadi bagian \"monggo\" sebaiknya tetap dipelajari.", t: "Lien: cukup tiga facies", d: "Facies gastrica, renalis, colica, ditambah hilum dan margo. Extremitas anterior/posterior: \"monggo\", boleh dipelajari (ada di slide 36).", s: "jelas", sl: "36", w: "Lien", top: true },
  { src: "b", tn: "Area nuda ditanya: superior-posterior, tidak dilapisi peritoneum.", t: "Capsula Glisson dan area nuda", d: "\"Dicatat.\" Capsula Glisson membungkus seluruh hepar; area nuda tidak tertutup peritoneum, tetapi tetap tertutup capsula Glisson.", s: "kuat", sl: "12", w: "Hepar" },
  { src: "b", tn: "Ditanya celah → fissura ligamenti teretis dan fissura ligamenti venosi; ditanya jaringan → ligamen.", t: "Fissura umbilicalis", d: "\"Catat\": ada di depan dan di belakang. Di belakang ia terdiri atas fissura lig. venosi + fissura lig. teretis (= fissura sagittalis sinistra).", s: "kuat", sl: "14–15", w: "Hepar" },
  { t: "Segmen IVa dan IVb", d: "\"Catat\": A = atas, B = bawah.", s: "jelas", sl: "19", w: "Hepar" },
  { t: "Penamaan segmen fisiologis", d: "Tiga kata: kanan/kiri, atas = posterior / bawah = anterior, medial/lateral. Contoh: segmen 7 = posterolateral dextra hepatis.", s: "kuat", sl: "18–19", w: "Hepar" },
  { src: "b", tn: "Tentir: yang superior = caudatus, yang inferior = quadratus; fossa vesicae felleae selalu inferior.", t: "Lobus caudatus vs quadratus", d: "Kontraintuitif: caudatus justru menghadap ke atas (dekat lig. venosum dan VCI); quadratus di bawah porta, dekat lig. teres dan vesica fellea.", s: "kuat", sl: "13", w: "Hepar" },
  { src: "b", tn: "Tentir: margo superior dikenali dari incisura-nya; margo inferior lebih cembung.", t: "Takik di margo lien", d: "Trik dosen: takik kecil di tepi lien menandai margo superior. Di transkrip dibilang tidak ada namanya, tetapi diagram slide 36 melabelinya incisura splenica. \"Catat.\"", s: "kuat", sl: "36", w: "Lien" },
  { t: "A. vs v. lienalis", d: "Tidak bisa dibedakan di preparat. Cari yang tersambung ke truncus coeliacus, itu arterinya. \"Catat.\"", s: "kuat", sl: "36", w: "Lien" },
  { t: "Produksi saliva", d: "Saat istirahat terbanyak dari glandula submandibularis; saat makan dari glandula parotidea (serosa).", s: "kuat", sl: "4", w: "Glandula saliva" },
  { t: "Inervasi glandula saliva", d: "Parotis oleh CN IX. Submandibularis dan sublingualis oleh CN VII. CN VII menembus parotis tetapi tidak menginervasinya.", s: "kuat", sl: "5", w: "Glandula saliva" },
  { t: "Slide bertanda \"baca speaker notes\"", d: "Slide 12 (lapisan hepar), 14 (fissura), dan 20 (impressio) ditandai \"Baca speaker notes\". Teks PPT yang tersedia tidak memuat notes, jadi isinya belum terbaca di sini. Buka PPT aslinya dan lihat bagian notes.", s: "jelas", sl: "12, 14, 20", w: "PPT" },
  { t: "Slide \"Nice to know\"", d: "Trigonum cystohepaticum (Calot, slide 26) dan annular pancreas (slide 34) berlabel tambahan, bukan inti.", s: "kira", sl: "26, 34", w: "PPT" },
  {"t": "A. cystica dan trigonum Calot ditanya", "d": "PPT menandainya Nice to know, tetapi asisten tentir menanyakannya: pembuluh → a. cystica, area → trigonum cystohepaticum (Calot).", "s": "jelas", "sl": "26", "w": "Tentir 01:20", "src": "t", "top": true},
  {"t": "Tulis nama lengkap dengan lienis", "d": "Untuk lien, jangan hanya \"margo superior\" atau \"facies gastrica\"; tulis \"margo superior lienis\", \"facies gastrica lienis\" (atau impressio gastrica lienis).", "s": "jelas", "sl": "36", "w": "Tentir 01:25", "src": "t"},
  {"t": "Ductus Stensen: S kapital", "d": "Nama orang ditulis dengan huruf kapital. Boleh juga dijawab \"ductus excretorius glandulae parotideae\".", "s": "jelas", "sl": "5", "w": "Tentir 01:00", "src": "t"}
];

const GROUPS = [
  { id: "saliva", t: "Glandula saliva dan gigi", sl: "slide 3–8", items: [
    ["Ciri umum glandula", "terlihat", "Teksturnya bergranul \"seperti tempe\". Bentukan seperti ini di mana pun berarti glandula.", "3", "Glandula saliva"],
    ["Glandula parotidea", "terlihat", "Di depan telinga (fossa retromandibularis). Glandula serosa.", "4–5", "Glandula saliva"],
    ["Ductus parotideus (Stensen)", "terlihat", "Horizontal ke depan di permukaan masseter, menembus buccinator. Variasi: bisa lebih dari satu ductus.", "5", "Glandula saliva"],
    ["Papilla parotidea", "terlihat", "Tonjolan berlubang di mukosa bukal (vestibulum oris) setinggi molar 2 atas (gigi 17 dan 27).", "5", "Glandula saliva"],
    ["Glandula submandibularis", "terlihat", "Di trigonum submandibulare, di bawah angulus mandibulae, pada fovea submandibularis. Trigonum dibatasi corpus mandibulae serta venter anterior dan posterior m. digastricus. Seromukosa.", "6–7", "Glandula saliva"],
    ["Ductus submandibularis (Wharton)", "terlihat", "Berjalan ke depan, bermuara di caruncula sublingualis. Berasal dari lobus profundus (m. mylohyoideus membagi kelenjar menjadi lobus superficialis dan profundus). Di preparat terputus.", "6", "Glandula saliva"],
    ["Caruncula sublingualis", "terlihat", "Tonjolan di dasar mulut, di samping frenulum linguae.", "6, 8", "Glandula saliva"],
    ["Glandula sublingualis", "terlihat", "Di bawah lidah (fovea sublingualis). Seromukosa. Ductusnya: ductus sublingualis major dan minor.", "8", "Glandula saliva"],
    ["Plica sublingualis", "terlihat", "Lipatan tempat bermuaranya ductus-ductus kecil glandula sublingualis.", "8", "Glandula saliva"],
    ["Frenulum linguae", "terlihat", "Jaringan ikat di garis tengah bawah lidah.", "—", "Glandula saliva"],
    ["Glandula saliva minor", "tidak", "Kecil-kecil di sepanjang dinding cavum oris, tanpa ductus. Dinamai sesuai lokasinya (palatinae, buccales, dst.).", "—", "Glandula saliva"],
    ["A. maxillaris", "terlihat", "Lebih dalam dari ductus Stensen; jangan tertukar.", "—", "Glandula saliva"],
    ["Penomoran gigi (FDI)", "belum", "Kuadran 1–4 searah jarum jam mulai kanan atas; gigi 1–8 dari medial. Gigi susu: kuadran 5–8, gigi 1–5. Contoh: 45 = premolar 2 kanan bawah.", "—", "Glandula saliva"]
  ]},
  { id: "hepar", t: "Hepar", sl: "slide 10–20", items: [
    ["Facies diaphragmatica dan visceralis", "terlihat", "Diaphragmatica halus (disebut asisten \"phrenica\"); visceralis penuh cekungan.", "11", "Hepar"],
    ["Capsula Glisson", "terlihat", "Lapisan tipis mengkilap yang membungkus seluruh hepar.", "12", "Hepar"],
    ["Area nuda", "terlihat", "Teraba lebih kasar; tidak tertutup peritoneum.", "12", "Hepar"],
    ["Lig. coronarium", "terlihat", "Seperti mahkota di sisi atas hepar.", "17", "Hepar"],
    ["Lig. triangulare dextrum dan sinistrum", "terlihat", "Ujung kanan dan kiri lig. coronarium.", "17", "Hepar"],
    ["Lig. falciforme", "terlihat", "Membagi lobus dextra dan sinistra secara anatomis (di depan).", "13, 17", "Hepar"],
    ["Lig. teres hepatis", "terlihat", "\"Ekor\" lig. falciforme ke umbilicus; sisa v. umbilicalis. Panjangnya di preparat tergantung pemotongan.", "16–17", "Hepar"],
    ["Incisura lig. teretis", "terlihat", "Cekungan di tepi depan hepar tempat lig. teres masuk.", "—", "Hepar"],
    ["Lig. venosum", "terlihat", "Lanjutan lig. teres di belakang porta hepatis; sisa ductus venosus.", "16–17", "Hepar"],
    ["Porta hepatis", "terlihat", "Garis mendatar pada huruf H di facies visceralis; tempat trias porta.", "14, 21", "Hepar"],
    ["Fissura umbilicalis (sagittalis sinistra)", "terlihat", "Kaki kiri huruf H: fissura lig. venosi + fissura lig. teretis.", "14", "Hepar"],
    ["Fissura portalis principalis (sagittalis dextra)", "terlihat", "Kaki kanan huruf H (sulcus VCI dan fossa vesicae felleae); di depan berlanjut sebagai garis Cantlie.", "14–15", "Hepar"],
    ["Garis Cantlie", "sulit", "Garis imajiner pembagi hepar kanan-kiri secara fisiologis. Di transkrip terdengar \"kain lain\".", "14, 18", "Hepar"],
    ["Lobus dextra, sinistra, caudatus, quadratus", "terlihat", "Caudatus menghadap ke atas; quadratus di bawah porta.", "13, 15", "Hepar"],
    ["Impressio gastrica", "terlihat", "Di lobus sinistra.", "20", "Hepar"],
    ["Impressio renalis, colica, duodenalis", "terlihat", "Di lobus dextra; duodenalis kadang tidak tampak.", "20", "Hepar"],
    ["Impressio suprarenalis, oesophagea, tuber omentale", "belum", "Tiga lainnya di slide 20. Asisten bilang cukup hafal empat impressio di atas.", "20", "Hepar"],
    ["Segmen hepar (Couinaud)", "belum", "8 segmen independen secara fungsional (arteri, vena, bilier). I = caudatus; II–IV kiri (IVa atas, IVb bawah); V–VIII kanan. Pars dextra: divisio lateralis VII, VI dan medialis VIII, V. Pars sinistra: medialis IV dan lateralis II, III. Garis Cantlie membagi dua pars menurut vena porta.", "15, 18–19", "Hepar"]
  ]},
  { id: "bilier", t: "Vesica fellea, saluran empedu, omentum", sl: "slide 21–25", items: [
    ["Vesica fellea: fundus, corpus, collum", "terlihat", "Dindingnya tebal karena empedu sangat iritatif. Collum menyambung ke ductus cysticus; corpus di fossa vesicae felleae; fundus menghadap inferoanterior.", "24", "Sistem bilier"],
    ["Plica mukosa vesica fellea", "terlihat", "Lipatan kecil di mukosa saat vesica fellea dibuka.", "—", "Sistem bilier"],
    ["Ductus cysticus dan plica spiralis", "sulit", "Plica spiralis ada di ductus cysticus, bukan di vesica fellea.", "24", "Sistem bilier"],
    ["Ductus hepaticus dexter, sinister, communis", "belum", "Kanan + kiri → hepaticus communis; + cysticus → choledochus.", "24–25", "Sistem bilier"],
    ["Ductus choledochus", "terlihat", "Sering tampak menghitam karena iritasi empedu.", "22, 24", "Sistem bilier"],
    ["Ampulla hepatopancreatica (Vater)", "belum", "Pelebaran tempat choledochus bertemu ductus pancreaticus major (Wirsungi); bermuara di papilla duodeni major.", "24–25", "Sistem bilier"],
    ["Trias porta", "terlihat", "Ductus choledochus, a. hepatica propria (kecil), v. porta hepatica (paling besar).", "21–22", "Sistem bilier"],
    ["Lig. hepatoduodenale dan hepatogastricum", "terlihat", "Hepatoduodenale lebih tebal dan berisi trias; hepatogastricum tipis. Bersama = omentum minus.", "21", "Sistem bilier"],
    ["Omentum majus", "belum", "Tiga ligamen: gastrophrenicum (atas), gastrosplenicum (samping), gastrocolicum (bawah).", "S1: 52", "Omentum"],
    ["Foramen omentale (Winslowi)", "terlihat", "Lubang di belakang lig. hepatoduodenale menuju bursa omentalis.", "S1: 53", "Omentum"],
    ["V. cava inferior", "terlihat", "Ditunjuk di belakang hepar (sulcus VCI).", "12", "Hepar"],
    ["A. cystica dan trigonum cystohepaticum (Calot)", "belum", "Soal pembuluh darah di dekat vesica fellea → a. cystica, cabang a. hepatica propria dextra. Soal areanya → trigonum cystohepaticum (Calot), di antara margo inferior hepar, ductus hepaticus communis, dan ductus cysticus. PPT slide 26 menandainya Nice to know, tetapi ditanya di tentir.", "26", "Tentir 01:20"]
  ]},
  { id: "pankreas", t: "Pankreas dan lien", sl: "slide 28–37", items: [
    ["Caput, collum, corpus, cauda pancreatis", "terlihat", "\"4C\": kepala, leher, badan, ekor.", "28", "Pankreas"],
    ["Processus uncinatus", "terlihat", "Tonjolan bawah caput, berasal dari tunas pankreas ventral.", "28, 34", "Pankreas"],
    ["Incisura pancreatis", "terlihat", "Cekungan antara processus uncinatus dan caput; dilewati a. dan v. mesenterica superior.", "28", "Pankreas"],
    ["Facies gastrica, renalis, colica lienis", "terlihat", "Tiga daerah yang dibatasi huruf Y terbalik.", "36", "Lien"],
    ["Hilum lienale", "terlihat", "Tempat masuk-keluar a. dan v. lienalis; menghadap ke kanan.", "36", "Lien"],
    ["Margo superior dan inferior lienis", "sulit", "Satu tajam dan bertakik (incisura splenica), satu tumpul. Lihat bagian Perlu dicek.", "36", "Lien"],
    ["Extremitas, ligamen, dan facies lain lien", "belum", "Extremitas anterior dan posterior (\"monggo\"). Ligamen: lig. gastrosplenicum (membawa aa. dan vv. gastricae breves) dan lig. splenorenale. Facies diaphragmatica dan visceralis juga dilabeli di diagram.", "36", "Lien"],
    ["A. dan v. lienalis", "sulit", "Tidak bisa dibedakan; arterinya yang tersambung ke truncus coeliacus.", "36", "Lien"]
  ]},
  { id: "embrio", t: "Embriologi (konsep)", sl: "slide 16, 34", items: [
    ["Hepar dan pankreas dari foregut", "belum", "Asisten sempat menyebut midgut lalu mengoreksi ke foregut.", "16, 34", "Embriologi"],
    ["Rotasi gaster 90° searah jarum jam", "belum", "Mesogastrium ventral → omentum minus (ke kanan); dorsal → omentum majus (ke kiri).", "16", "Embriologi"],
    ["Derivat mesogastrium ventral (high yield)", "belum", "Slide 16: mesogastrium ventral → lig. falciforme; v. umbilicalis sinistra → lig. teres hepatis; ductus venosus → lig. venosum. Hepar membagi mesogastrium ventral jadi tiga: anterior lig. falciforme, posterior omentum minus, pembungkus hepar menjadi peritoneum viscerale dan lig. coronarium (area nuda tetap menempel ke diafragma).", "16", "Embriologi"],
    ["Hepatic bud dan pancreatic bud", "belum", "Ventral bud (kecil) berputar dan menyatu dengan dorsal bud (besar). Ventral → caput bagian bawah + processus uncinatus; dorsal → sisanya.", "34", "Embriologi"],
    ["Kenapa choledochus menyatu dengan ductus pancreaticus", "belum", "Hepatic bud dan pancreatic bud ventral berasal dari tempat yang sama dan ikut berputar bersama.", "16, 34", "Embriologi"]
  ]}
];

const REMARKS = [
  { t: "Penting atau perlu dicatat", items: [
    ["Ini sering muncul jadi pertanyaan", "Foramen omentale (Winslowi). Bedakan dengan bursa omentalis.", "S1: 53", "Omentum"],
    ["Dicatat ya, jangan ketukar", "Ductus Stensen di permukaan, a. maxillaris di profunda.", "5", "Glandula saliva"],
    ["Impressio yang perlu dihafal", "Hanya gastrica, renalis, colica, duodenalis.", "20", "Hepar"],
    ["Lien kalian cuma perlu menghafal itu aja", "Tiga facies, hilum, dan margo.", "36", "Lien"],
    ["Umbilikalis ada di depan dan juga belakang, catat", "Fissura umbilicalis.", "14", "Hepar"]
  ]},
  { t: "Trik membedakan", soft: true, items: [
    ["Jangan ketipu, ini bukan arteri", "Ductus Stensen sering dikira arteri.", "5", "Glandula saliva"],
    ["Hati-hati, ini agak kontraintuitif", "Lobus caudatus justru menghadap ke atas.", "13", "Hepar"],
    ["Trik dari Dokter Arfi", "Takik di tepi lien menandai margo superior.", "36", "Lien"],
    ["Yang nyambung ke coeliacus itu arteri", "Cara menentukan a. lienalis, karena a. dan v. lienalis tidak bisa dibedakan.", "36", "Lien"],
    ["Seperti tempe", "Tekstur bergranul = glandula (saliva, tiroid, pankreas).", "3", "Glandula saliva"]
  ]},
  {"t": "Dari tentir", "src": "t", "items": [["Iya, huruf S-nya harus kapital ya", "Ductus Stensen: S kapital karena nama orang. Boleh juga \"ductus excretorius glandulae parotideae\".", "—", "Tentir 01:00"], ["Eh boleh dua-duanya", "Trigonum submandibularis atau fovea submandibularis: keduanya diterima.", "—", "Tentir 01:10"], ["Kalau ditanya celah, tambahin nama fissura", "Ditanya jaringan → ligamentum; ditanya celah → fissura ligamenti venosi atau teretis.", "—", "Tentir 01:15"], ["Pembuluh darah kan pasti arteri", "Soal pembuluh darah di dekat vesica fellea dijawab a. cystica; baru kalau ditanya area, jawab trigonum cystohepaticum (Calot).", "—", "Tentir 01:20"], ["Perlu, guys. Itu perlu.", "Ditanya apakah impressio hepar (esophagea dan lainnya) perlu dipelajari: jawab asisten, perlu.", "—", "Tentir 01:30"], ["Jangan lupa jawabnya margo superioris", "Untuk lien tulis lengkap dengan lienis, jangan hanya \"margo\".", "—", "Tentir 01:25"]]}
];

const CLINIC = [
  ["Nyeri kuadran kanan atas pada DBD", "Hepar membesar, sedangkan capsula Glisson tidak ikut melebar. Regangan kapsul inilah yang menimbulkan nyeri.", "12", "Hepar"],
  ["Dinding vesica fellea tebal", "Empedu sangat iritatif; dinding tebal mencegahnya bocor. Ductus di preparat pun tampak menghitam.", "24", "Sistem bilier"],
  ["Sisa sirkulasi janin", "V. umbilicalis → lig. teres hepatis; ductus venosus → lig. venosum; aa. umbilicales → plica umbilicalis medialis (berkaitan dengan dinding abdomen di Sesi 2).", "16", "Hepar"]
];

const CHECKS = [
  ["Fungsi m. buccinator", "Digambarkan sebagai otot yang menarik sudut bibir ke atas untuk tersenyum.", "PPT Sesi 1 slide 12: buccinator menekan pipi ke gigi. Slide 5 di sini benar menyebut ductus menembus buccinator.", "Pakai versi PPT. Otot yang menarik sudut bibir ke atas adalah levator anguli oris/zygomaticus.", "Glandula saliva"],
  ["Ductus glandula sublingualis", "\"Enggak ada ductus spesifik\"; muaranya di sepanjang plica sublingualis.", "Slide 8: ductus sublingualis major et minor; muara di plica dan caruncula sublingualis.", "Hafalkan versi PPT (major ke caruncula, minor ke plica).", "Glandula saliva"],
  ["Nama facies hepar yang halus", "\"Facies phrenica\".", "Slide 11: facies diaphragmatica hepatis.", "Pakai facies diaphragmatica.", "Hepar"],
  ["Jumlah impressio", "Hanya empat yang perlu dihafal.", "Slide 20 juga memuat impressio suprarenalis, oesophagea, dan tuber omentale.", "Prioritaskan yang empat, tapi kenali juga sisanya kalau sempat.", "Hepar"],
  ["Nama fissura sagittalis dextra", "Disebut fissura sagittalis dextra.", "Slide 14–15: fissura portalis principalis (posterior) dan Cantlie line (anterior).", "Kenali kedua nama itu.", "Hepar"],
  ["Nama segmen IVa", "Sempat disebut anteromedial, lalu posteromedial.", "Mengikuti aturan yang diajarkan (atas = posterior): IVa = posteromedial sinistra. Slide 19 hanya memberi nomor.", "Pakai posteromedial.", "Hepar"],
  ["Segmen V–VIII", "Disebut \"yang sisi kiri 5 6 7 8\".", "Slide 18–19: segmen V–VIII ada di hepar kanan.", "Kemungkinan salah ucap.", "Hepar"],
  ["Margo lien yang tajam", "Margo superior disebut lancip (acutus), lalu dijawab \"acutus di inferior\".", "Slide 36 hanya menyebut margo superior dan inferior. Pengetahuan umum (belum dicek ke buku): margo superior tajam dan bertakik.", "Cek ke atlas.", "Lien"],
  ["Nama takik di margo lien", "Dibilang tidak ada nama anatominya.", "Diagram slide 36 melabeli incisura splenica.", "Boleh sebut incisura splenica; tetap hafalkan bahwa takik menandai margo superior.", "Lien"],
  ["Isi \"speaker notes\" slide 12, 14, 20", "Tidak dibahas lisan secara utuh.", "Teks PPT yang dipakai tidak memuat speaker notes.", "Buka PPT asli dan baca notes untuk slide itu.", "Hepar"],
  ["Organ terberat", "Hepar disebut organ terberat di tubuh.", "Bila kulit dihitung sebagai organ, kulit lebih berat; hepar adalah organ dalam/kelenjar terberat.", "Perhatikan kata dalam soal.", "Hepar"],
  ["Impressio hepar: cukup empat atau perlu semua", "Dosen di rekaman lecture: cukup empat impressio (gastrica, renalis, colica, duodenalis). Asisten tentir menjawab impressio-impressio itu perlu dipelajari dan menjelaskan semuanya, termasuk oesophagea dan suprarenalis.", "PPT slide 20 memuat suprarenalis, oesophagea, dan tuber omentale selain keempat tadi.", "Pelajari semuanya, minimal posisinya: kiri bawah gastrica dan atasnya oesophagea; kanan dari bawah colica, duodenalis, renalis, suprarenalis.", "Tentir 01:30–01:35"],
  ["Calot: Nice to know atau ditanya", "Asisten tentir menanyakan a. cystica dan trigonum cystohepaticum (Calot).", "Slide 26: trigonum cystohepaticum berlabel Nice to know.", "Pelajari ringkas: batas, dan a. cystica sebagai isinya.", "Tentir 01:20"]
];

const SKIPPED = [
  ["Lapisan hepar: outer serous layer, capsula Glisson, ruang subkapsular, refleksi area nuda (speaker notes)", "12"],
  ["Posisi dalam trias porta (choledochus anterolateral, a. hepatica anteromedial, v. porta posterior)", "22"],
  ["Proyeksi fundus vesica fellea: antara costa IX dan tepi lateral m. rectus abdominis", "24"],
  ["Trigonum cystohepaticum (Calot), nice to know: dibatasi margo inferior hepatis, ductus cysticus, ductus hepaticus communis; landmark mencari a. cystica", "26"],
  ["Pankreas: cauda intraperitoneal; corpus, collum, caput retroperitoneal", "28"],
  ["Muara saluran: ampulla Vater dan ductus pancreaticus major (Wirsung) ke papilla duodeni major; ductus pancreaticus accessorius (Santorini) ke papilla minor. Sphincter Oddi: sphincter ductus pancreaticus, ductus choledochi, dan ampullae Vateri", "29–32"],
  ["Hubungan pankreas: a. dan v. lienalis melewati bagian atas; v. mesenterica superior + v. lienalis = v. porta (di belakang collum); corpus menyentuh aorta, a. mesenterica superior, a. dan v. renalis, ren dan gl. suprarenalis sinistra", "33"],
  ["Annular pancreas (clinical pearl): ventral bud gagal berputar sehingga cincin pankreas melingkari duodenum pars descendens dan menyempitkannya", "34"],
  ["Hubungan lien: lien intraperitoneal; medial gaster, posterior ren sinistra, inferior flexura coli sinistra", "37"]
];

const TENTIR = {
  "saliva|Glandula parotidea": ["b", "Struktur granular seperti kacang kedelai di bawah telinga → glandula parotidea. Letaknya di fossa retromandibularis. [tentir 01:00]"],
  "saliva|Ductus parotideus (Stensen)": ["b", "Boleh dijawab \"ductus Stensen\" (huruf S kapital karena nama orang) atau \"ductus excretorius glandulae parotideae\". Menembus m. buccinator, yang letaknya profunda dan sulit dilihat di kadaver. [tentir 01:00]"],
  "saliva|Papilla parotidea": ["b", "Muara di vestibulum oris setinggi molar 2 atas. [tentir 01:00]"],
  "saliva|Glandula submandibularis": ["b", "Ada di struktur rahang bawah, belum di bawah lidah. Lokasinya trigonum submandibularis atau fovea submandibularis (boleh jawab dua-duanya). [tentir 01:05–01:10]"],
  "saliva|Ductus submandibularis (Wharton)": ["b", "Saluran glandula submandibularis = ductus Wharton, bermuara di caruncula sublingualis. [tentir 01:05]"],
  "saliva|Caruncula sublingualis": ["b", "Letaknya di tengah, dekat frenulum, dan strukturnya agak besar. Di kadaver belum ada yang benar-benar bisa dibedakan; kalau dekat tengah dan lebih besar, jawab caruncula. [tentir 01:05]"],
  "saliva|Glandula sublingualis": ["b", "Lebih kecil dan lebih anterior daripada submandibularis. Ductus sublingualis major ke caruncula, minor (banyak) ke plica sublingualis. [tentir 01:05]"],
  "saliva|Plica sublingualis": ["b", "Struktur kecil di pinggir dengan banyak titik, tidak dekat frenulum = plica sublingualis. [tentir 01:05]"],
  "hepar|Area nuda": ["b", "Superior-posterior; tidak dilapisi peritoneum (hepar sendiri intraperitoneal). [tentir 01:15]"],
  "hepar|Lig. coronarium": ["b", "Ligamen di tengah, antara bagian inferior dan superior hepar = lig. coronarium hepatis. [tentir 01:20]"],
  "hepar|Lig. triangulare dextrum dan sinistrum": ["b", "Yang dekat gaster = sinistrum; yang satunya dextrum. [tentir 01:20]"],
  "hepar|Lig. falciforme": ["b", "Membagi hepar menjadi lobus dextra dan sinistra (pembagian anatomis). Lobus dextra lebih besar. [tentir 01:10]"],
  "hepar|Lig. teres hepatis": ["b", "Menggantung di inferior. Ditanya jaringan → ligamentum teres hepatis; ditanya celah → fissura ligamenti teretis. [tentir 01:10, 01:15]"],
  "hepar|Lig. venosum": ["b", "Ditanya jaringan → ligamentum venosum (dari ductus venosus); ditanya celah → fissura ligamenti venosi. [tentir 01:15]"],
  "hepar|Porta hepatis": ["b", "Membedakan isinya: v. portae hepatis paling posterior; ductus choledochus ke kanan dan a. hepatica propria ke kiri, keduanya lebih anterior. Kalau tersambung langsung ke vesica fellea → duktus. [tentir 01:15–01:20]"],
  "hepar|Fissura umbilicalis (sagittalis sinistra)": ["b", "Ditanya celah: tambahkan kata fissura (fissura ligamenti venosi, fissura ligamenti teretis). [tentir 01:15]"],
  "hepar|Garis Cantlie": ["b", "Garis imajiner dari v. cava inferior ke fossa vesicae felleae; membagi hepar secara fisiologis (pars dextra dan sinistra), sedangkan lig. falciforme membagi secara anatomis. Kalau yang ditunjuk garis tanpa struktur apa pun, jawab Cantlie. [tentir 01:10]"],
  "hepar|Lobus dextra, sinistra, caudatus, quadratus": ["b", "Fossa vesicae felleae selalu di inferior. Di antara fissura umbilicalis dan pembagian posterior: yang superior = caudatus, yang inferior = quadratus. Jangan terbalik. [tentir 01:10]"],
  "hepar|Impressio gastrica": ["b", "Sisi sinistra, bagian bawah; di atasnya impressio oesophagea. Asisten: impressio perlu dipelajari. [tentir 01:30–01:35]"],
  "hepar|Impressio renalis, colica, duodenalis": ["b", "Sisi dextra dari bawah ke atas: colica (paling bawah), duodenalis (dekat vesica fellea), renalis (besar), lalu suprarenalis di atasnya. Asisten: perlu dipelajari. [tentir 01:30–01:35]"],
  "hepar|Impressio suprarenalis, oesophagea, tuber omentale": ["b", "Suprarenalis paling atas di sisi dextra; oesophagea di atas gastrica di sisi sinistra. Saat ditanya apakah impressio-impressio ini perlu dipelajari, asisten menjawab \"perlu\". Lihat Perlu dicek. [tentir 01:30–01:35]"],
  "bilier|Ductus hepaticus dexter, sinister, communis": ["b", "Duktus yang berasal dari hepar = ductus hepaticus communis (dari dextra dan sinistra). [tentir 01:20]"],
  "bilier|Ductus cysticus dan plica spiralis": ["b", "Duktus dari vesica fellea = ductus cysticus. [tentir 01:20]"],
  "bilier|Ductus choledochus": ["b", "Terbentuk setelah ductus cysticus dan hepaticus communis bersatu; letaknya di porta hepatis sebelah kanan. [tentir 01:15]"],
  "bilier|Trias porta": ["b", "Urutan posisi: v. portae hepatis paling posterior; ductus choledochus di kanan dan a. hepatica propria di kiri (lebih anterior). Jangan terbalik. [tentir 01:15–01:20, 02:00]"],
  "bilier|Lig. hepatoduodenale dan hepatogastricum": ["b", "Lig. hepatoduodenale membawa v. portae hepatis, a. hepatica propria, dan ductus choledochus. Di tentir sesi 1 dan 2 ligamen ini juga ditanya sebagai penyusun omentum minus. [tentir 00:30, 02:00]"],
  "bilier|Foramen omentale (Winslowi)": ["b", "Di tentir sesi 1 juga ditanya: ruangan = bursa omentalis, pintu masuk = foramen omentale. [tentir 00:30]"],
  "pankreas|Caput, collum, corpus, cauda pancreatis": ["b", "Cauda satu-satunya bagian pancreas yang intraperitoneal; sisanya retroperitoneal. Cara menentukan: cari processus uncinatus dulu; di atasnya collum; sebelum collum = caput; setelah incisura pancreatis = corpus; yang paling ujung = cauda. Hati-hati: vesica fellea fundus-corpus-collum, pancreas caput-collum-corpus-cauda. [tentir 01:20–01:25]"],
  "pankreas|Processus uncinatus": ["b", "Bagian paling bawah yang tampak terpisah. [tentir 01:25]"],
  "pankreas|Incisura pancreatis": ["b", "Membagi collum dan corpus. [tentir 01:25]"],
  "pankreas|Facies gastrica, renalis, colica lienis": ["b", "Lien intraperitoneal. Facies gastrica dekat margo superior; renalis lebih posterior; colica paling bawah, dekat extremitas anterior. Boleh juga ditulis impressio gastrica/renalis/colica lienis. Tulis lengkap, mis. \"facies gastrica lienis\". [tentir 01:25–01:30]"],
  "pankreas|Hilum lienale": ["b", "Cari hilum dulu (pembuluh keluar-masuk, mengarah ke kiri), baru tentukan extremitas, margo, dan facies. [tentir 01:30]"],
  "pankreas|Margo superior dan inferior lienis": ["b", "Margo superior punya incisura; margo inferior lebih cembung. Tulis lengkap \"margo superior lienis\", jangan hanya \"margo\". [tentir 01:25–01:30]"],
  "pankreas|Extremitas, ligamen, dan facies lain lien": ["b", "Extremitas anterior vs posterior ditanya di tentir (lecture bilang \"monggo\", boleh dipelajari). Lien miring: bagian superior lebih ke posterior. Extremitas anterior ada di bawah, dekat colon, permukaannya lebih rata; extremitas posterior batasnya tegas. [tentir 01:25–01:30]"],
  "bilier|A. cystica dan trigonum cystohepaticum (Calot)": ["t", ""]
};

return {
  id: "3",
  tab: "Sesi 3",
  tabSub: "Organ aksesori",
  kicker: "Blok I.3 · Praktikum Anatomi · Sesi 3",
  title: "Organ Aksesori Saluran Cerna",
  lede: "Glandula saliva, hepar, sistem bilier, pankreas, dan lien: organ yang tidak dilewati makanan tetapi membantu pencernaan. Hasil mencocokkan rekaman praktikum dengan PPT Ajar Atrium. Struktur dan sinyal diberi tanda sumber: lecture, tentir, atau keduanya.",
  storageKey: "tentamen-i3s3-done",
  ledes: {
    sinyal: "Sinyal paling jelas: foramen omentale \"sering muncul\", impressio hepar cukup empat, dan lien cukup tiga facies.",
    remarks: "Dosen di sesi ini sering memberi trik membedakan struktur. Kutipan diambil dari transkrip, jadi cocokkan dengan audio bila perlu.",
    cek: "Beberapa ucapan di rekaman berbeda dengan PPT atau saling bertentangan. Untuk tentamen, utamakan istilah di PPT."
  },
  skippedNote: "Transkrip Sesi 3 tidak punya timestamp, jadi label di setiap kartu berisi topik, bukan menit. \"S1:\" berarti nomor slide di PPT Sesi 1.",
  pptName: "I.3 Sesi 3 Accessory Digestive Organ",
  SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED, TENTIR
};
})());
