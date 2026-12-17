/* Sesi 1 — Saluran cerna atas (cavum oris sampai duodenum).
   Dirangkum dari rekaman praktikum + PPT Ajar Atrium "I.3 Sesi 1 Upper GIT".
   Diperbarui dengan teks lengkap PPT (60 slide, termasuk label gambar dan tabel otot) hasil ekstraksi Gemini. */
(window.SESSIONS = window.SESSIONS || []).push((() => {

const SIGNALS = [
  { t: "Fokus ke organ baru", d: "Struktur tulang (palatum, mandibula) masih bisa keluar, tetapi kemungkinan besar soal fokus ke organ-organ yang baru. Asisten bilang \"catat\".", s: "kuat", sl: "3–7", w: "00:00", top: true },
  { src: "b", tn: "Soal gambar wajah berwarna: sulcus nasolabialis, sulcus mentolabialis, philtrum, dan angulus oris ditanyakan di tentir.", t: "Bagian luar mulut", d: "Struktur eksternal (philtrum, vermilion border, commissura, angulus oris) jarang keluar. Asisten bilang \"catat\".", s: "kuat", sl: "8–9", w: "05:00" },
  { src: "b", tn: "Di tentir: fungsi otot lidah dan palatum banyak, jadi sebut yang khas saja karena soal biasanya berbentuk pilihan. Inervasi jangan lupa; otot lidah semuanya n. XII.", t: "Fungsi otot palatum molle", d: "\"Buat fungsinya semua harusnya keluar.\" Tabel slide 21: tensor veli palatini menegangkan palatum molle dan membuka ostium tuba (CN V3); levator veli palatini mengangkat palatum molle; palatoglossus mengangkat lidah posterior; palatopharyngeus menegangkan palatum dan mengangkat dinding faring; uvulae memendekkan uvula. Selain tensor, semuanya lewat rr. pharyngei n. vagus.", s: "kuat", sl: "21", w: "20:00", top: true },
  { t: "Inervasi cavum oris", d: "Kurang lebih tidak keluar. Cukup tahu konsepnya: atap (palatum, gigi atas) oleh CN V2, lantai (gigi bawah) oleh CN V3. Cabang-cabangnya tidak perlu.", s: "kira", sl: "22", w: "25:00" },
  { src: "b", tn: "Ditanya dalam beberapa bentuk: ruangan di antara dua otot atau ruangan pembatas cavitas oris dan oropharynx.", t: "Isthmus faucium", d: "Kalau ditanya, jawabannya \"batas\", bukan lubang. Asisten bilang \"catat\".", s: "jelas", sl: "39", w: "45:00", top: true },
  { t: "Cekungan di laryngopharynx", d: "Kalau ditanya cekungan di daerah laring, jawabannya pasti recessus piriformis. Di laryngopharynx cukup ingat dua: recessus piriformis dan plica n. laryngei superioris.", s: "jelas", sl: "40", w: "45:00", top: true },
  { src: "b", tn: "Ketiga constrictio ditanya lengkap (pharyngoesophagea, bronchoaortica, diaphragmatica) plus apertura thoracis superior sebagai batas.", t: "Constrictio esofagus", d: "Yang penting tahu tempat tiap penyempitan (m. cricopharyngeus, arcus aorta + bronchus principalis sinistra di VT3, hiatus esophagealis).", s: "kuat", sl: "44", w: "50:00", top: true },
  { t: "Vaskularisasi esofagus", d: "\"Insyaallah enggak keluar.\" Ada nada tidak yakin, jadi tetap baca sekilas.", s: "kira", sl: "45–46", w: "55:00" },
  { t: "Limfatik esofagus", d: "Tidak keluar karena tidak dibahas.", s: "kuat", sl: "47", w: "55:00" },
  { src: "b", tn: "Ditanya: papilla major di pars descendens, muara duktus pancreaticus accessorius ke papilla minor, dan sphincter Oddi.", t: "Papilla duodeni: muara vs saluran", d: "Ditanya muara atau tonjolan → papilla duodeni major/minor. Ditanya saluran → ductus pancreaticus. Asisten bilang \"catat\".", s: "jelas", sl: "57–58", w: "01:15", top: true },
  { t: "M. transversus linguae", d: "Menurut asisten tidak akan keluar karena seratnya bercampur dan tidak bisa dikenali. Kalau ragu, \"pegang di verticalis\".", s: "kira", sl: "29", w: "37:30" },
  { src: "b", tn: "Papilla vallata, foliata, dan fungiformis ditanya di preparat 3; filiformis tidak ditunjuk.", t: "Papilla vallata", d: "Papilla yang besar-besar; \"kalau keluar pasti benar\" (mudah dikenali).", s: "kuat", sl: "26", w: "30:00" },
  { t: "Menggambar lidah", d: "Ada yang bertanya apakah akan disuruh menggambar; jawabannya tidak perlu.", s: "jelas", sl: "24", w: "25:00" },
  { t: "Struktur histologi gigi", d: "Enamel, dentin, pulpa, cementum masuk histologi. Preparat hanya menampakkan corona.", s: "kira", sl: "31", w: "40:00" },
  { t: "Slide bertanda \"baca notes\"", d: "Slide 3, 4, 9, 11, 12 ditandai \"Cek/Baca notes\" dan slide 14 \"NOTESSS!!\". Teks PPT yang tersedia tidak memuat speaker notes, jadi isinya belum terbaca di sini. Buka PPT aslinya dan lihat bagian notes.", s: "jelas", sl: "3–4, 9, 11–12, 14", w: "PPT", top: true },
  { t: "Fungsi otot mastikasi", d: "Slide 14 diberi tanda \"NOTESSS!!\": semua otot mastikasi mengangkat mandibula (menutup mulut), kecuali m. pterygoideus lateralis yang menurunkannya (membuka mulut).", s: "kira", sl: "14", w: "PPT" },
  { t: "Slide \"Nice to know\"", d: "Slide 3 (isi canalis incisivus), 48 (hiatal hernia), dan 54 (bedah bariatrik) berlabel tambahan, bukan inti. Meski begitu, asisten sempat menyarankan hiatal hernia dibaca.", s: "kira", sl: "3, 48, 54", w: "PPT" },
  {"t": "Otot atau lipatan mukosa: baca kata soal", "d": "Yang ditanya otot dijawab \"musculus palatoglossus\"; yang ditanya lipatan mukosa dijawab \"arcus palatoglossus\". Asisten bilang kemarin banyak yang tertukar.", "s": "jelas", "sl": "—", "w": "Tentir 00:05", "src": "t", "top": true},
  {"t": "Lig. Treitz ditanya", "d": "Di praktikum tidak terlihat, tetapi asisten tentir menanyakannya: lig. Treitz atau m. suspensorius duodeni, dari crus dextrum diaphragmatis ke flexura duodenojejunalis.", "s": "jelas", "sl": "—", "w": "Tentir 00:45", "src": "t", "top": true},
  {"t": "Omentum dan bursa omentalis", "d": "Omentum minus dan majus, lig. hepatogastricum, lig. hepatoduodenale, bursa omentalis, foramen omentale, dan lig. gastrosplenicum ditanya di sesi tentir ini, padahal tidak muncul di rekaman lecture Sesi 1.", "s": "jelas", "sl": "53", "w": "Tentir 00:30", "src": "t"}
];

const GROUPS = [
  { id: "tulang", t: "Kerangka cavum oris", sl: "slide 3–7", items: [
    ["Processus palatinus maxillae dan lamina horizontalis ossis palatini", "terlihat", "Keduanya menyusun palatum durum.", "3, 20", "00:00"],
    ["Foramen palatinum majus dan foramina palatina minora", "terlihat", "Majus kanan-kiri; minora lebih kecil dan di belakangnya.", "3", "00:00"],
    ["Processus pyramidalis", "terlihat", "Dicari di tengkorak lain; tidak ada di tengkorak pertama.", "3", "00:00"],
    ["Canalis dan foramen incisivum", "terlihat", "Salurannya canalis, lubangnya foramen. Dilalui n. nasopalatinus dan anastomosis a. palatina major–a. sphenopalatina (berlabel \"Nice to know\" di PPT).", "3", "00:00"],
    ["Sutura palatina mediana dan transversa", "sulit", "Mediana membagi dua palatum; transversa di antara maxilla dan os palatinum. Kurang jelas di tulang tiruan.", "4", "00:00"],
    ["Lamina lateralis/medialis proc. pterygoidei dan fossa pterygoidea", "terlihat", "Fossa adalah cekungan di antara kedua lamina.", "4", "00:00"],
    ["Choanae", "terlihat", "Pembukaan posterior cavum nasi.", "4", "00:00"],
    ["Processus styloideus (os temporale)", "belum", "Ikut dilabeli di slide 4 bersama processus pterygoideus.", "4", "—"],
    ["Mandibula", "belum", "Dianggap review dari blok sebelumnya; dipersilakan belajar sendiri. Di slide 6–7 struktur penting ditandai kotak merah (tidak terbaca di teks, lihat gambarnya).", "5–7", "00:00"]
  ]},
  { id: "wajah", t: "Bibir dan otot wajah", sl: "slide 8–14", items: [
    ["Philtrum, sulcus nasolabialis", "terlihat", "Philtrum: cekungan di tengah bibir atas. Sulcus nasolabialis: alur dari hidung ke bibir.", "8", "00:00"],
    ["Vermilion border", "terlihat", "Batas kulit dengan zona transisional (area lipstik).", "8", "00:00–05:00"],
    ["Commissura labiorum vs angulus oris", "terlihat", "Commissura = persambungan lateral bibir atas dan bawah. Angulus oris = sudutnya, di medial commissura; melebar saat mulut membuka dan mengecil saat menutup.", "8–9", "05:00"],
    ["Sulcus mentolabialis, tuberculum labii superioris, rima oris", "terlihat", "Sulcus di antara bibir bawah dan dagu; tuberculum tonjolan kecil di bibir atas; rima oris = celah mulut.", "8–9", "05:00"],
    ["M. orbicularis oris", "terlihat", "Melingkari bibir. Fungsi (slide 12): menutup, menekan, dan memonyongkan bibir.", "11–12", "07:30"],
    ["M. depressor labii inferioris", "terlihat", "Serat dari medial ke lateral bawah. Fungsi: menurunkan dan mengeversi bibir bawah.", "11–12", "07:30"],
    ["M. depressor anguli oris", "terlihat", "Serat dari lateral ke medial. Fungsi: menarik sudut mulut ke bawah.", "11–12", "07:30"],
    ["M. levator labii superioris dan levator anguli oris", "sulit", "Kurang kelihatan; tergantung kadaver. Fungsi: mengangkat bibir atas / mengangkat sudut mulut.", "11–12", "07:30"],
    ["M. masseter", "terlihat", "Besar di sisi wajah, paling superfisial. Otot mastikasi: mengangkat mandibula.", "13", "10:00, 01:27"],
    ["M. buccinator", "terlihat", "Lebih dalam dari masseter; baru tampak setelah masseter diangkat. Serat horizontal. Fungsi: menekan pipi ke gigi.", "12", "10:00, 01:27"],
    ["M. temporalis", "terlihat", "Ditunjuk saat keliling kadaver. Otot mastikasi: mengangkat mandibula.", "13", "01:27"],
    ["M. pterygoideus medialis", "sulit", "Serat vertikal, dari mandibula ke atas, letaknya lebih dalam. Mengangkat mandibula.", "14", "10:00, 01:27–01:30"],
    ["M. pterygoideus lateralis", "sulit", "Serat lebih horizontal. Satu-satunya otot mastikasi yang membuka mulut (menurunkan mandibula).", "14", "10:00, 01:27"]
  ]},
  { id: "oris", t: "Cavum oris dan palatum", sl: "slide 16–22", items: [
    ["Vestibulum oris vs cavitas oris propria", "terlihat", "Dipisahkan arcus dentalis: vestibulum di depan gigi, cavitas oris propria di belakangnya.", "16", "10:00"],
    ["Frenulum labii superioris dan inferioris", "terlihat", "Lipatan di garis tengah yang melekatkan bibir ke gingiva. Coba lihat di bibirmu sendiri.", "17", "15:00"],
    ["Frenulum linguae dan plica fimbriata", "belum", "Slide 17 (berjudul Vestibulum Oris) juga memuat struktur di bawah lidah: frenulum linguae, plica fimbriata, plica dan caruncula sublingualis, glandula sublingualis, glandulae linguales.", "17", "—"],
    ["Batas cavitas oris propria", "belum", "Anterolateral arcus dentalis, atap palatum durum/molle, lantai diaphragma oris, posterior isthmus faucium.", "18", "15:00"],
    ["Diaphragma oris", "sulit", "Otot lantai mulut; di kadaver pertama tidak tampak. Menurut PPT tersusun dari m. digastricus venter anterior, m. mylohyoideus, dan m. geniohyoideus. Cek daftar ototnya di bagian Perlu dicek.", "19", "15:00"],
    ["M. digastricus venter anterior", "terlihat", "Ciri khas: tendon putih panjang. Inervasi (slide 19): n. mylohyoideus, cabang CN V3. Sama dengan m. mylohyoideus. M. geniohyoideus oleh n. hypoglossus (CN XII).", "19", "01:25–01:30"],
    ["Plicae palatinae transversae", "terlihat", "Lipatan melintang di palatum durum.", "20", "15:00–20:00"],
    ["Papilla incisiva dan raphe palati", "sulit", "Di garis tengah, jadi pada preparat yang dibelah hanya tampak setengah.", "20", "20:00"],
    ["M. palatoglossus dan palatopharyngeus", "terlihat", "Berada di arcus yang namanya sama. Ditunjuk di arcus → jawab otot sesuai arcusnya. Palatoglossus: mengangkat lidah posterior. Palatopharyngeus: menegangkan palatum molle dan mengangkat dinding faring saat menelan. Keduanya oleh rr. pharyngei n. vagus.", "21", "20:00"],
    ["M. tensor dan levator veli palatini", "sulit", "Hanya tampak sebagai titik. Tensor di atas, levator di bawah (torus levatorius). Tensor: menegangkan palatum molle, membuka ostium pharyngeum tubae auditivae (n. pterygoideus medialis, CN V3). Levator: mengangkat palatum molle (rr. pharyngei n. vagus).", "21", "20:00"],
    ["M. uvulae", "terlihat", "Mudah dikenali di tengah palatum molle. Memendekkan uvula (rr. pharyngei n. vagus).", "21", "20:00"],
    ["Inervasi cavum oris", "belum", "Atap (palatum dan gigi atas) oleh CN V2: n. infraorbitalis, nn. alveolares superiores. Lantai (gigi bawah) oleh CN V3: n. lingualis, n. alveolaris inferior (cabang mentalis, incisivus), n. buccalis. Menurut asisten cabangnya tidak perlu.", "22", "25:00"]
  ]},
  { id: "lingua", t: "Lingua dan dentes", sl: "slide 24–34", items: [
    ["Apex, corpus, radix linguae", "terlihat", "Puncak, badan, akar lidah.", "24", "25:00"],
    ["Sulcus terminalis", "terlihat", "Batas 2/3 anterior dan 1/3 posterior, di depan papilla vallata.", "24", "25:00"],
    ["Foramen caecum", "terlihat", "Lubang di tengah; sisa jalur migrasi ductus thyroglossus.", "24", "25:00"],
    ["Tonsilla lingualis", "terlihat", "Jaringan limfoid di bagian posterior lidah.", "24", "25:00"],
    ["Plica dan caruncula sublingualis", "sulit", "Plica sublingualis = muara ductus sublingualis (gl. sublingualis). Caruncula sublingualis = muara ductus submandibularis / Wharton (gl. submandibularis). Plica biasanya tidak tampak.", "25", "30:00"],
    ["Sulcus medianus, vallecula epiglottica, plica glossoepiglottica", "belum", "Slide 24 juga melabeli sulcus medianus, vallecula epiglottica, plica glossoepiglottica mediana dan lateralis, serta epiglottis.", "24", "25:00"],
    ["Papilla vallata", "terlihat", "Besar-besar, berjajar di depan sulcus terminalis.", "26", "30:00"],
    ["Papilla foliata", "sulit", "Hanya di posterolateral lidah.", "26", "30:00"],
    ["Papilla filiformis dan fungiformis", "belum", "Dua dari empat papilla lingualis di slide 26 (vallata, foliata, filiformis, fungiformis).", "26", "30:00"],
    ["Otot ekstrinsik lidah", "sulit", "Menggerakkan lidah. Salah satu otot -glossus \"enggak kelihatan sama sekali\". Tabel slide 28: palatoglossus (CN X) elevasi lidah posterior; styloglossus elevasi dan retraksi; genioglossus depresi dan protrusi; hyoglossus depresi dan retraksi (ketiganya CN XII).", "27–28", "35:00"],
    ["M. longitudinalis superior dan verticalis linguae", "terlihat", "Longitudinal di atas, vertikal di tengah. Semua otot intrinsik lidah oleh CN XII.", "29", "37:30"],
    ["M. longitudinalis inferior", "sulit", "Di bawah, lebih dalam.", "29", "37:30–40:00"],
    ["M. transversus linguae", "tidak", "Bercampur dengan verticalis; tidak bisa dikenali. Fungsi lengkap ada di slide 29 (lihat Perlu dicek).", "29", "37:30"],
    ["Corona, cervix, radix dentis", "sulit", "Preparat hanya menampakkan corona. Lapisan gigi (slide 31): enamelum, dentinum, pulpa dentis, cementum.", "31", "40:00"],
    ["Jenis gigi", "terlihat", "Per rahang: incisivus 4, caninus 2, premolar 4, molar 6. Molar 3 = gigi bungsu (wisdom tooth).", "32–34", "40:00"]
  ]},
  { id: "pharynx", t: "Pharynx dan esophagus", sl: "slide 36–47", items: [
    ["Pembagian pharynx", "belum", "Nasopharynx basis cranii–VC2 (CN V2), oropharynx VC2–VC3 (CN IX), laryngopharynx VC3–VC6 (CN X).", "36", "40:00"],
    ["Tonsilla pharyngea dan torus levatorius", "terlihat", "Di sudut posterosuperior nasopharynx. Struktur lain di slide 37–38: ostium pharyngeum tubae auditivae, torus tubarius (berisi tonsilla tubaria), plica salpingopalatina, plica salpingopharyngea.", "37–38", "20:00"],
    ["Arcus palatoglossus dan palatopharyngeus", "terlihat", "Tonsilla palatina terletak di antara keduanya.", "39", "45:00"],
    ["Isthmus faucium", "terlihat", "Batas antara cavitas oris propria dan oropharynx: palatum molle, arcus palatoglossus, dorsum linguae.", "39", "45:00"],
    ["Recessus piriformis", "terlihat", "Cekungan di laryngopharynx.", "40", "45:00"],
    ["Plica n. laryngei superioris", "sulit", "Lipatan di recessus piriformis; di dalamnya berjalan r. internus n. laryngei superioris.", "40", "45:00"],
    ["Esophagus pars cervicalis, thoracica, abdominalis", "terlihat", "Cervicalis VC6–VT1 (5–8 cm), thoracica VT1–VT10 (16 cm), abdominalis VT10–VT11 (1–4 cm, sangat pendek, di bawah diafragma). Cervicalis/thoracica dibatasi apertura thoracica superior; thoracica/abdominalis dibatasi hiatus esophagealis.", "43", "45:00–50:00"],
    ["Constrictio pharyngoesophagea", "belum", "Akibat m. cricopharyngeus, peralihan laryngopharynx ke esophagus.", "44", "50:00"],
    ["Constrictio bronchoaortica", "belum", "Persilangan arcus aorta dengan bronchus principalis sinistra (VT3).", "44", "50:00"],
    ["Constrictio diaphragmatica", "belum", "Di hiatus esophagealis (VT10).", "44", "50:00"],
    ["Arteri esophagus", "belum", "Menurut slide 45: a. thyroidea inferior, aorta pars thoracica (rr. esophagei), a. gastrica sinistra, rr. esophagei a. bronchiales. Asisten: \"insyaallah enggak keluar\".", "45", "55:00"],
    ["Vena esophagus", "belum", "Menurut slide 46: v. thyroidea inferior, v. azygos, v. hemiazygos accessoria, v. hemiazygos, v. gastrica sinistra.", "46", "55:00"],
    ["Persarafan esophagus", "belum", "Plexus esophageus dibentuk n. vagus dan truncus sympathicus.", "47", "55:00"],
    ["Tonsilla palatina dan fossa tonsillaris", "terlihat", "Di preparat 3, jaringan limfoid bertanda merah = tonsilla palatina, di fossa tonsillaris antara arcus palatoglossus dan palatopharyngeus.", "41", "Tentir 00:10"]
  ]},
  { id: "gaster", t: "Gaster dan duodenum", sl: "slide 50–59", items: [
    ["Cardia, fundus, corpus, pars pylorica", "terlihat", "Fundus lebih tinggi dari tempat masuk esophagus. Diagram slide 50 juga melabeli antrum pyloricum, canalis pyloricus, dan fornix gastricus.", "50", "55:00–01:00"],
    ["Curvatura major dan minor", "terlihat", "Lengkungan besar dan kecil.", "50", "01:00"],
    ["Incisura angularis dan incisura cardiaca", "sulit", "Sudut-sudut tajam pada gaster.", "50", "01:00"],
    ["M. sphincter pylori vs ostium pyloricum", "sulit", "Ditanya otot → m. sphincter pylori. Ditanya lubang → ostium pyloricum.", "50", "01:00"],
    ["Rugae gastricae", "terlihat", "Lipatan mukosa yang memungkinkan lambung membesar saat terisi.", "51", "01:00"],
    ["Plica longitudinalis gastricae", "sulit", "Plica longitudinalis gastricae = Magenstrasse. Di sepanjang curvatura minor; jalur cepat air minum.", "51", "01:05"],
    ["Pars duodeni", "terlihat", "Superior (VL1–VL2), descendens (VL1–VL3 dextra), horizontalis (VL3 dextra), ascendens (VL3 dextra–VL2 sinistra). Menurut PPT, superior dan ascendens intraperitoneal; descendens dan horizontalis retroperitoneal (lihat Perlu dicek).", "56", "01:05–01:10"],
    ["Flexura duodeni superior, inferior, duodenojejunalis", "sulit", "Belokan di antara pars duodeni. Superior VL1 dextra, inferior VL3 dextra, duodenojejunalis VL2 sinistra.", "57", "01:10"],
    ["Plicae circulares duodeni", "terlihat", "Memperluas permukaan penyerapan. Ampulla (bulbus) duodeni di pars superior tidak punya plicae circulares.", "57", "01:10"],
    ["Plica longitudinalis duodeni", "sulit", "Di pars descendens, proksimal dari papilla duodeni major.", "57", "01:10"],
    ["Papilla duodeni major dan minor", "sulit", "Major (Vateri): muara ampulla hepatopancreatica. Minor: muara ductus pancreaticus accessorius (Santorini), tidak konstan. Ductus pancreaticus utama = Wirsung. Keduanya kecil.", "57–58", "01:15–01:20"],
    ["Lig. Treitz", "tidak", "Batas GIT atas dan bawah, karena itu jadi penutup Sesi 1. Membentang dari crus dextrum diaphragmatis ke flexura duodenojejunalis (m. suspensorius duodeni). Tidak akan terlihat di preparat.", "59", "01:10"],
    ["Omentum minus: lig. hepatogastricum dan lig. hepatoduodenale", "terlihat", "Omentum minus = lipatan peritoneum kecil di atas, di antara hepar dan gaster/duodenum. Dibentuk lig. hepatogastricum (hepar ke gaster; di kadaver sudah banyak terpotong tetapi masih ada sisa) dan lig. hepatoduodenale (hepar ke duodenum; masih lebih jelas). Soal yang menunjuk lipatannya dulu menanyakan \"omentum minus\", baru ligamen penyusunnya.", "—", "Tentir 00:30"],
    ["Bursa omentalis dan foramen omentale", "sulit", "Ruang potensial di belakang omentum minus = bursa omentalis; pintunya = foramen omentale. Yang ditanya ruangan → bursa omentalis; yang ditanya pintu masuk → foramen omentale.", "53", "Tentir 00:30"],
    ["Omentum majus dan ligamen gaster", "sulit", "Omentum majus dari curvatura major ke colon transversum; di kadaver tinggal sisa yang \"merumbai\" di curvatura major. Lig. gastrosplenicum (curvatura major ke lien) paling jelas terlihat; lig. gastrophrenicum menempel ke diafragma. Lig. gastropancreaticum hampir tak ada sisa, kemungkinan tidak ditanya.", "—", "Tentir 00:35, 01:00"],
    ["Tiga lapis otot gaster", "tidak", "Soal tiga lapisan dinding gaster dari luar ke dalam. Jawaban yang dibahas kira-kira longitudinal, sirkular, dan oblik (transkrip tidak jelas). Asisten: di kadaver sulit ditunjuk, jadi kemungkinan tidak keluar.", "51", "Tentir 00:40"],
    ["Sphincter Oddi", "tidak", "Otot yang mengatur pelepasan sekret pankreas dan empedu di papilla duodeni major. Boleh dijawab \"m. sphincter ampullae hepatopancreaticae\" atau \"sphincter Oddi\". Tiga penyusunnya: m. sphincter ductus choledochi, m. sphincter ductus pancreatici, dan m. sphincter ampullae hepatopancreaticae.", "58", "Tentir 00:45–00:50"]
  ]}
];

const REMARKS = [
  { t: "Penting atau perlu dicatat", items: [
    ["Ini tolong dicatat ya", "Pembagian vestibulum oris dan cavitas oris propria oleh arcus dentalis.", "16", "10:00"],
    ["Isthmus faucium itu batas, catat", "Jangan jawab sebagai lubang atau lingkaran.", "39", "45:00"],
    ["Pasti nanti bakal recessus piriformis, catat", "Kalau ditanya cekungan di laring.", "40", "45:00"],
    ["Kalau misalkan saluran, baru ductus pancreaticus. Catat", "Muara atau tonjolan = papilla; saluran = ductus.", "57–58", "01:15"],
    ["Buccinator baru ada kalau habis ada masseter, catat", "Buccinator lebih dalam dari masseter.", "12–13", "10:00"],
    ["Ini patokan penting", "Lig. Treitz sebagai batas GIT atas dan bawah.", "59", "01:10"]
  ]},
  { t: "Penanda dari PPT", items: [
    ["Ditandai kotak MERAH = struktur penting", "Keterangan di slide mandibula (6–7). Posisi kotaknya hanya ada di gambar, jadi lihat slide aslinya.", "6–7", "PPT"],
    ["Cek notes / Baca notes", "Slide 3, 4, 9, 11, 12 dan 14 (\"NOTESSS!!\"). Isi notes belum terbaca di sini.", "3–14", "PPT"],
    ["Nice to know", "Canalis incisivus (3), hiatal hernia (48), bedah bariatrik (54): tambahan, bukan inti.", "3, 48, 54", "PPT"]
  ]},
  { t: "Kata kunci untuk membedakan", soft: true, items: [
    ["Lihat arah seratnya", "Depressor labii inferioris medial→lateral bawah; depressor anguli oris lateral→medial.", "11", "07:30"],
    ["Yang vertikal itu yang medial", "M. pterygoideus medialis vertikal dan lebih dalam.", "14", "01:30"],
    ["Ciri-cirinya tendon", "Digastricus punya tendon putih yang panjang.", "19", "01:30"],
    ["Pegang di verticalis", "Untuk otot intrinsik lidah, karena transversus tidak bisa dikenali.", "29", "37:30"]
  ]},
  {"t": "Dari tentir", "src": "t", "items": [["Kalau ditanya otot, jawabannya muskulus.", "Lipatan mukosa dijawab arcus (palatoglossus, palatopharyngeus). Asisten sempat bilang \"plica\" lalu meralat jadi arcus. Jangan tertukar.", "—", "Tentir 00:05"], ["Kemarin kita nggak nemu sih", "Tensor veli palatini kecil dan di dalam, tidak ditemukan di kadaver, jadi kemungkinan tidak ditunjuk.", "—", "Tentir 00:05"], ["Pilih yang unik-unik aja sih", "Fungsi otot lidah dan palatum banyak; sebut yang khas saja karena soal biasanya berbentuk pilihan. Inervasi jangan lupa.", "—", "Tentir 00:55"], ["Lebih rekomendasiin yang lengkap", "Soal gigi: tulis \"dens molaris\", bukan hanya \"molar\". Lig. Treitz atau m. suspensorius duodeni, serta sphincter Oddi atau m. sphincter ampullae hepatopancreaticae, sama-sama diterima.", "—", "Tentir 00:25, 00:45"], ["Cek aja di PPT ya, guys", "Soal pembagian duodenum dan jalannya: asisten menyuruh membuka PPT karena materinya banyak.", "—", "Tentir 00:40"], ["Kemungkinan enggak keluar tentamen sih", "Lig. gastropancreaticum (omentum majus): hampir tidak ada sisanya di kadaver.", "—", "Tentir 01:00"]]}
];

const CLINIC = [
  ["Benda asing di esofagus", "Makanan yang tersangkut cenderung berhenti di salah satu dari tiga constrictio, jadi lokasinya bisa ditebak di X-ray atau CT.", "44", "50:00"],
  ["Hiatal hernia", "Lemahnya hiatus diafragma dan membrana phrenoesophagealis membuat gaster naik ke mediastinum. Tipe I (sliding, tersering): GEJ dan kardia bergeser ke kranial, sering tanpa gejala atau GERD. Tipe II–IV (paraesofageal, 5–10%): II fundus, III campuran, IV organ lain seperti kolon, lien, pankreas. Komplikasi: inkarserata, volvulus, iskemia, gangren. Berlabel \"Nice to know\" di PPT, tapi asisten menyarankan dibaca.", "48", "55:00"],
  ["Bedah bariatrik", "Empat jenis di slide 54: RYGB, gastric band (LAGB), sleeve gastrectomy (LSG), BPD-DS. LSG membuang sekitar 80% lambung (fundus dan curvatura major), menyisakan sleeve di curvatura minor, sehingga cepat kenyang. RYGB membuat kantong kecil dari cardia lalu disambung ke jejunum (Roux limb). Berlabel \"Nice to know\".", "54", "01:05"]
];

const CHECKS = [
  ["Otot diaphragma oris", "Disebut geniohyoideus lalu \"styloglossus\".", "Slide 19: m. digastricus venter anterior, m. mylohyoideus, m. geniohyoideus.", "Pakai versi PPT; styloglossus adalah otot ekstrinsik lidah.", "15:00"],
  ["Ductus atau ampulla hepatopancreatica", "Asisten sendiri tidak yakin dan bilang akan mencarinya.", "Slide 58: ampulla hepatopancreatica (gabungan ductus choledochus dan ductus pancreaticus) dengan sphincter of Oddi.", "Pakai \"ampulla hepatopancreatica\".", "01:15–01:20"],
  ["Nama constrictio pertama", "Disebut penyempitan karena m. cricopharyngeus.", "Slide 44: constrictio pharyngoesophagea.", "Hafalkan nama di PPT.", "50:00"],
  ["Inervasi oropharynx", "Sempat disebut CN XII, lalu dikoreksi.", "Slide 36: CN IX.", "Pakai CN IX.", "40:00"],
  ["Level pars abdominalis esophagus", "Terdengar \"T12, 10 sampai 11\".", "Slide 43: VT10–VT11.", "Pakai VT10–VT11.", "50:00"],
  ["Pterygoideus lateral vs medial", "Di kadaver sempat tertukar beberapa kali.", "Kesimpulan akhir: medialis vertikal dan lebih dalam.", "Cek ulang di atlas.", "01:27–01:30"],
  ["Isi \"notes\" di slide 3, 4, 9, 11, 12, 14", "Asisten tidak membahasnya lisan, tetapi slide ditandai \"baca notes\".", "Teks PPT yang dipakai tidak memuat speaker notes.", "Buka PPT asli dan baca bagian notes untuk slide-slide itu.", "—"],
  ["Fungsi m. palatoglossus", "Tidak dibahas rinci.", "Slide 21: mengangkat bagian posterior lidah. Slide 28: elevasi lingua posterior dan depresi palatum.", "Hafalkan \"elevasi lidah posterior\"; \"depresi palatum\" hanya di slide 28.", "20:00"],
  ["Fungsi otot intrinsik lidah", "Transversus dianggap tidak keluar.", "Teks slide 29: longitudinalis superior elevasi apex dan memendekkan; inferior menyempitkan dan memanjangkan; verticalis meluruskan dan memendekkan; transversus depresi apex dan melebarkan.", "Sebagian fungsi tampak bergeser dari buku teks (transversus umumnya menyempitkan dan memanjangkan). Teks ini hasil ekstraksi, jadi lihat langsung slide 29 sebelum menghafal.", "37:30"],
  ["Lokasi peritoneal pars duodeni", "Tidak dibahas di rekaman.", "Slide 56: superior dan ascendens intraperitoneal; descendens dan horizontalis retroperitoneal. Slide 33 PPT Sesi 2: pars ascendens retroperitoneal, pars superior hanya 2 cm proksimal yang intraperitoneal.", "PPT Sesi 1 dan Sesi 2 saling berbeda. Versi Sesi 2 sejalan dengan buku teks, jadi pakai itu dan tanyakan bila ada soal.", "01:05"],
  ["Duodenum pars ascendens di tentir", "Asisten tentir sesi 1 menjawab \"harusnya intraperitoneal\", lalu mengaku ada yang salah kemarin dan akan mengecek ulang. Asisten tentir sesi 2 bilang hanya pars superior yang intraperitoneal, sisanya retroperitoneal.", "PPT Sesi 2 slide 33 menyebut retroperitoneal; PPT Sesi 1 slide 56 menyebut intraperitoneal.", "Pakai retroperitoneal (selaras PPT Sesi 2 dan buku). Kalau masih ragu, tanyakan ke asisten.", "Tentir 00:55, 02:10"],
  ["Bagian tentir yang tidak terbaca", "Beberapa soal tidak bisa dipastikan dari transkrip: struktur hijau di preparat 3 (terdengar \"paramesekum\"), pembatas vestibulum oris dengan cavitas oris propria, tiga lapis dinding gaster, dan nama dua incisura gaster.", "Transkrip tidak memuat gambar soal, jadi warna panah tidak bisa dicocokkan dengan struktur.", "Jangan menghafal dari bagian ini. Dengarkan audio aslinya atau tanyakan ke asisten.", "Tentir 00:10–00:40"]
];

const SKIPPED = [
  ["Detail os mandibulae", "5–7"],
  ["Inervasi otot diaphragma oris: n. mylohyoideus (CN V3) untuk digastricus venter anterior dan mylohyoideus; n. hypoglossus untuk geniohyoideus", "19"],
  ["Otot ekstrinsik lidah satu per satu (fungsi, inervasi): ada di Perlu dicek dan grup Lingua", "27–28"],
  ["Ostium pharyngeum tubae, torus tubarius, plica salpingopalatina dan salpingopharyngea", "37–38"],
  ["Waldeyer's ring: 6 tonsil (pharyngea 1, tubaria 2, palatina 2, lingualis 1)", "41"],
  ["Drainase vena dan plexus esophageus (hanya sekilas); limfatik: nodi paratracheales, mediastinales posteriores, coeliaci, gastrici sinistri", "46–47"],
  ["Lapisan tunica muscularis gaster: stratum longitudinale, circulare, fibrae obliquae (luar ke dalam)", "51"],
  ["Omentum majus (curvatura major ke colon transversum; lig. gastrophrenicum, gastrosplenicum, gastrocolicum) dan omentum minus (hepar ke curvatura minor; lig. hepatoduodenale, hepatogastricum), bursa omentalis di belakangnya", "52–53"],
  ["Sphincter of Oddi: m. sphincter ductus choledochi, ductus pancreatici, dan ampullae hepatopancreaticae", "58"]
];

const TENTIR = {
  "tulang|Processus palatinus maxillae dan lamina horizontalis ossis palatini": ["b", "Soal sagital: dua tulang (panah kuning dan putih) menyatu membentuk palatum durum. Jawabannya \"palatum durum\". [tentir 00:00]"],
  "wajah|Philtrum, sulcus nasolabialis": ["b", "Gambar wajah berwarna: ungu = sulcus nasolabialis (menghubungkan hidung dan mulut), merah = sulcus mentolabialis (dekat dagu), hijau = philtrum. [tentir 00:00]"],
  "wajah|Commissura labiorum vs angulus oris": ["b", "Baca kata soal: yang ditanya \"sudut\" → angulus oris; yang ditanya \"persambungan\" → commissura labiorum. [tentir 00:00]"],
  "wajah|Sulcus mentolabialis, tuberculum labii superioris, rima oris": ["b", "Garis hijau di tepi mulut: kalau soal menanyakan \"bukaan\", jawab rima oris (audio menyebutnya tidak jelas; asisten sendiri belum tahu bagaimana ditunjuk saat tentamen). [tentir 00:05]"],
  "wajah|M. levator labii superioris dan levator anguli oris": ["b", "Levator labii superioris: panjang, turun dari dekat mata. Levator anguli oris: lebih pendek, di bawahnya, mulai dari maxilla. Asisten: mungkin saja keluar, walau di praktikum hanya sebagian yang tampak. [tentir 00:55]"],
  "wajah|M. depressor anguli oris": ["b", "Dibedakan dari arah serat; depressor anguli oris yang paling superfisial. Audio bagian ini kacau, jadi nama otot pembandingnya tidak pasti (diduga depressor labii inferioris). [tentir 00:55]"],
  "wajah|M. pterygoideus medialis": ["b", "Cara membedakan dari lateralis: lihat dulu apakah mandibula masih utuh atau sudah dipotong. Serat medialis searah masseter (ke atas); serat lateralis mengarah ke depan. [tentir 00:00]"],
  "wajah|M. pterygoideus lateralis": ["b", "Serat mengarah ke depan (anterior). Lihat catatan tentir pada pterygoideus medialis. [tentir 00:00]"],
  "oris|Vestibulum oris vs cavitas oris propria": ["b", "Preparat sagital: di depan gigi = vestibulum oris, di belakang gigi = cavitas oris propria. Pembatas keduanya juga ditanyakan, tetapi namanya tidak terbaca di audio. [tentir 00:00]"],
  "oris|Frenulum labii superioris dan inferioris": ["b", "Lipatan mukosa di depan gigi = frenulum labii; bedakan atas (superioris) dan bawah (inferioris). Di kadaver sulit dibedakan tetapi masih terlihat. [tentir 00:05]"],
  "oris|Frenulum linguae dan plica fimbriata": ["b", "Soal lidah terangkat: garis A = lipatan mukosa di bawah lidah, namanya terdengar \"frenulum\" (frenulum linguae). [tentir 00:20]"],
  "oris|Diaphragma oris": ["b", "Dari bawah mandibula, tiga otot berurutan: m. mylohyoideus paling bawah (besar, serat kanan ke kiri), di atasnya m. geniohyoideus (serat depan ke belakang), paling atas m. genioglossus (seperti kipas). Di kadaver kipasnya tidak sejelas gambar; otot yang menempel langsung ke lidah = genioglossus. [tentir 00:15–00:20]"],
  "oris|M. digastricus venter anterior": ["b", "Di tentir sesi 3, venter anterior dan posterior ditanyakan bersama trigonum submandibularis. Lihat Sesi 3. [tentir 01:05]"],
  "oris|M. palatoglossus dan palatopharyngeus": ["b", "Soal otot: biru = m. palatoglossus (palatum ke lidah), oranye = m. palatopharyngeus, merah = uvula. Soal otot dijawab \"musculus ...\", soal lipatan mukosa dijawab \"arcus ...\". Jangan terbalik. [tentir 00:05]"],
  "oris|M. tensor dan levator veli palatini": ["b", "Tensor veli palatini tidak ditemukan di kadaver (kecil dan dalam), jadi kemungkinan tidak ditunjuk. Levator veli palatini: cari patokan dulu (disebut \"okta\", diduga ostium tuba auditiva), levator ada di \"lantai\"-nya. [tentir 00:05]"],
  "oris|M. uvulae": ["b", "Yang menggantung di atas lidah saat membuka mulut (panah merah di soal), dijawab uvula / m. uvulae. [tentir 00:00]"],
  "lingua|Apex, corpus, radix linguae": ["b", "Apex = ujung paling depan, corpus = bagian tengah, radix = paling belakang (menempel ke epiglottis). Soal warna: cek letak panah, bukan urutan warna. [tentir 00:15]"],
  "lingua|Sulcus terminalis": ["b", "Alur yang membagi lidah 2/3 anterior dan 1/3 posterior. Pembagian ini terkait inervasi, pengecapan, dan asal embriologi yang berbeda. [tentir 00:15]"],
  "lingua|Sulcus medianus, vallecula epiglottica, plica glossoepiglottica": ["b", "Preparat 3: lipatan antara lidah dan epiglottis = plica glossoepiglottica mediana; yang di kanan-kiri = plica glossoepiglottica lateralis. [tentir 00:10]"],
  "lingua|Papilla vallata": ["b", "Papilla besar dan tebal di preparat 3. [tentir 00:10]"],
  "lingua|Papilla foliata": ["b", "Papilla di sisi lateral lidah (disebut \"folia\"). [tentir 00:10]"],
  "lingua|Papilla filiformis dan fungiformis": ["b", "Tonjolan kecil-kecil bertanda merah = papilla fungiformis. Papilla filiformis tidak kelihatan di preparat dan tidak ditunjuk. [tentir 00:10–00:15]"],
  "lingua|Otot ekstrinsik lidah": ["b", "Genioglossus ditanya sebagai otot ekstrinsik. Semua otot lidah dipersarafi n. XII (hypoglossus). [tentir 00:15–00:20]"],
  "lingua|Plica dan caruncula sublingualis": ["b", "Soal bawah lidah: A = frenulum linguae, C = caruncula sublingualis (muara duktus glandula submandibularis), D = plica sublingualis (muara duktus glandula sublingualis; audio menyebutnya \"supralingualis\"). Struktur biru = a. dan v. profunda linguae. [tentir 00:20–00:25]"],
  "lingua|Jenis gigi": ["b", "Tiga gigi ditunjuk: molar, premolar, incisivus. Asisten menyarankan menjawab lengkap \"dens molaris\", bukan hanya \"molar\". [tentir 00:25]"],
  "pharynx|Arcus palatoglossus dan palatopharyngeus": ["b", "Lipatan mukosa dijawab \"arcus\" (palatoglossus di depan, palatopharyngeus di belakang); di antaranya fossa tonsillaris yang berisi tonsilla palatina. Asisten sempat salah menyebut \"plica\" lalu meralat jadi arcus. [tentir 00:05, 00:25]"],
  "pharynx|Isthmus faucium": ["b", "Ruangan pembatas cavitas oris dan oropharynx. Soal bisa berbentuk: ruangan di antara dua struktur (palatoglossus dan palatopharyngeus), atau \"ruangan pembatas cavitas oris dan oropharynx\". [tentir 00:10]"],
  "pharynx|Recessus piriformis": ["b", "Soal laryngopharynx: ruangan yang ditunjuk panah ungu = recessus piriformis. [tentir 00:27]"],
  "pharynx|Plica n. laryngei superioris": ["b", "Tonjolan di recessus piriformis; di dalamnya n. laryngeus superior. Asisten bilang di preparat \"kelihatan jelas\" (lecture mencatat sulit). [tentir 00:27]"],
  "pharynx|Esophagus pars cervicalis, thoracica, abdominalis": ["b", "Tiga bagian; level vertebra dari audio: cervicalis sekitar CVI–TI, thoracica TI–TX, abdominalis TX–TXI (cocokkan dengan PPT). Apertura thoracis superior membatasi pars cervicalis dan thoracica. [tentir 00:27–00:30]"],
  "pharynx|Constrictio pharyngoesophagea": ["b", "Dibentuk m. cricopharyngeus (audio: \"krikofaringius\"). [tentir 00:27–00:30]"],
  "pharynx|Constrictio bronchoaortica": ["b", "Dibentuk arcus aortae dan bronchus; dekat arcus aorta. [tentir 00:30]"],
  "pharynx|Constrictio diaphragmatica": ["b", "Dekat diafragma (panah ungu di soal). [tentir 00:30]"],
  "gaster|Curvatura major dan minor": ["b", "Soal gambar: garis ungu = curvatura minor, oranye = curvatura major. [tentir 00:35]"],
  "gaster|Incisura angularis dan incisura cardiaca": ["b", "Soal dua takik gaster: satu dekat esophagus, satu dekat pylorus. Namanya tidak terbaca jelas di audio (kemungkinan incisura cardiaca dan incisura angularis). [tentir 00:40]"],
  "gaster|M. sphincter pylori vs ostium pyloricum": ["b", "Garis kuning putus-putus di daerah pylorus: yang ditanya \"bukaan/pintu masuk\" di pylorus → ostium pyloricum. [tentir 00:35]"],
  "gaster|Pars duodeni": ["b", "Soal warna: oranye = pars superior, ungu = descendens, hijau = horizontalis, biru = ascendens. Asisten: materinya banyak, cek PPT. [tentir 00:40]"],
  "gaster|Flexura duodeni superior, inferior, duodenojejunalis": ["b", "Bayangkan jalannya duodenum: dari pylorus di sekitar L1, turun ke L3, horizontal, lalu naik ke sekitar L2. Flexura superior duodeni di sekitar L1; flexura inferior sekitar L3. [tentir 00:40–00:45]"],
  "gaster|Plicae circulares duodeni": ["b", "Plica circularis = lipatan melintang melingkar. Pars superior tidak punya plica ini (permukaannya \"botak\"). [tentir 00:50]"],
  "gaster|Plica longitudinalis duodeni": ["b", "Lipatan yang lurus memanjang ke atas = plica longitudinalis; yang melintang melingkar = plica circularis. [tentir 00:50]"],
  "gaster|Papilla duodeni major dan minor": ["b", "Papilla major ada di pars descendens. Duktus pancreaticus (major) menyatu dengan choledochus di ampulla hepatopancreatica; duktus pancreaticus accessorius bermuara di papilla minor, yang sulit terlihat (mungkin rusak atau atrofi). [tentir 00:45–00:50]"],
  "gaster|Lig. Treitz": ["b", "Ditanya di tentir (padahal di preparat tidak terlihat). Lig. Treitz = m. suspensorius duodeni; jawab salah satu boleh. Membentang dari crus dextrum diaphragmatis ke flexura duodenojejunalis. Batas fisiologis/klinis, sedangkan batas anatomisnya papilla duodeni major. [tentir 00:45]"],
  "gaster|Omentum minus: lig. hepatogastricum dan lig. hepatoduodenale": ["t", ""],
  "gaster|Bursa omentalis dan foramen omentale": ["t", ""],
  "gaster|Omentum majus dan ligamen gaster": ["t", ""],
  "gaster|Tiga lapis otot gaster": ["t", ""],
  "gaster|Sphincter Oddi": ["t", ""],
  "pharynx|Tonsilla palatina dan fossa tonsillaris": ["t", ""]
};

return {
  id: "1",
  tab: "Sesi 1",
  tabSub: "GIT atas",
  kicker: "Blok I.3 · Praktikum Anatomi · Sesi 1",
  title: "Saluran Cerna Atas",
  lede: "Dari cavum oris sampai duodenum. Hasil mencocokkan rekaman praktikum dengan teks lengkap PPT Ajar Atrium (termasuk label gambar dan tabel otot): apa yang terlihat di preparat, apa yang kemungkinan keluar saat tentamen, dan apa saja yang ditekankan asisten. Struktur dan sinyal diberi tanda sumber: lecture, tentir, atau keduanya.",
  storageKey: "tentamen-i3s1-done",
  ledes: {
    sinyal: "Sinyal paling jelas: fokus soal ke organ baru, fungsi otot palatum molle kemungkinan keluar, dan limfatik esofagus tidak keluar.",
    remarks: "Asisten paling sering bilang \"catat\" untuk pembagian ruang mulut, isthmus faucium, recessus piriformis, dan papilla duodeni. Kutipan diambil dari transkrip, jadi cocokkan dengan audio bila perlu.",
    cek: "Beberapa ucapan di rekaman berbeda dengan PPT atau tidak pasti. Untuk tentamen, utamakan istilah di PPT."
  },
  skippedNote: 'Rekaman paling rusak di sekitar <span class="mono">25:00–35:00</span> (lidah), <span class="mono">01:00–01:10</span> (gaster dan duodenum), dan <span class="mono">01:27–01:30</span> (keliling kadaver). Kalau punya audionya, putar ulang bagian itu.',
  pptName: "I.3 Sesi 1 Upper GIT",
  SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED, TENTIR
};
})());
