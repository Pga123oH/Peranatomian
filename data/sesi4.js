/* Sesi 4 — Embriologi, vaskularisasi, dan persarafan saluran cerna (kepala-leher sampai rektum).
   Dirangkum dari rekaman lecture Sesi 4 (transkrip sangat berisik) + PPT "AXIS I.3 Sesi 4 Digestive Neurovascular".
   Teks PPT dibaca Claude langsung (belum ada ekstraksi Gemini), jadi label gambar dan tabel bergambar bisa kurang.
   Nomor slide diperkirakan dari urutan halaman PPT; slide 42 tidak terbaca.
   Bagian tentir hanya menutup separuh awal Sesi 4 (rekaman tentir terpotong di a. hepatica). */
(window.SESSIONS = window.SESSIONS || []).push((() => {

const SIGNALS = [
  { t: "Embriologi tidak masuk tentamen", d: "Dosen menyuruh mencatat: embriologi tidak dimasukkan ke tentamen. Rotasi usus dan pembagian midgut-hindgut juga disebut tidak masuk. Tetap berguna sebagai kunci menghafal arteri dan persarafan.", s: "jelas", sl: "3–4", w: "Embriologi", top: true },
  { t: "Foregut, midgut, hindgut = kunci hafalan", d: "Tiap bagian punya satu arteri dan satu paket persarafan. Foregut: truncus coeliacus, simpatis T6–9, vagus. Midgut: SMA, T10–12, vagus. Hindgut: IMA, L1–3, S2–4.", s: "kuat", sl: "4", w: "Embriologi", top: true, src: "b", tn: "Tentir memakai pembagian yang sama: foregut sampai papilla duodeni major, midgut sampai 2/3 proksimal colon transversum, sumber arteri coeliacus, SMA, IMA." },
  { t: "Persarafan otonom GIT sering ditanya", d: "T6–9, T10–12, L1–3 untuk simpatis; vagus, vagus, S2–4 untuk parasimpatis. Dosen menandainya sering ditanya dan \"pasti detail\": jalur aferen, eferen, serabut pre dan badan sel.", s: "jelas", sl: "34–40", w: "Persarafan", top: true },
  { t: "Anastomosis porto-kava: high yield", d: "\"Pasti ditanya.\" Esofagus, paraumbilikal, rektum dihafal; retroperitoneal tidak spesifik ditanya. Bentuk soal: vena ini drainase portal atau kava, dan implikasi klinis (gagal jantung, sirosis).", s: "jelas", sl: "29", w: "Vena", top: true },
  { t: "Limfe lidah: sering banget keluar", d: "Posterior ke deep cervical superior (jugulodigastric); lateral ke submandibular; apex ke submental; tengah ke deep cervical inferior (juguloomohyoid). Menjawab \"jugulo...\" dianggap boleh.", s: "jelas", sl: "10", w: "Lidah", top: true, src: "b", tn: "Tentir memakai urutan sama: apex → submental, 2/3 anterior tengah → juguloomohyoid, posterior → jugulodigastric. Jawaban \"jugularis\" tetap benar kecuali soal menanyakan vena leher." },
  { t: "Aferen lidah: SVA vs GSA", d: "Dinilai high yield. 1/3 posterior: rasa dan sensasi umum sama-sama CN IX. 2/3 anterior: rasa via chorda tympani (CN VII), sensasi umum via n. lingualis (CN V3). Pedas = sensasi umum, bukan rasa.", s: "jelas", sl: "36", w: "Lidah", top: true },
  { t: "Inervasi glandula saliva: tiga komponen", d: "Simpatis, parasimpatis, dan sensoris harus dihafal per kelenjar; dosen bilang \"pasti detail\". Parotis: CN IX. Submandibularis dan sublingualis: CN VII.", s: "kuat", sl: "37", w: "Saliva" },
  { t: "Jejunum vs ileum dari pembuluhnya", d: "\"Ini pasti ditanya.\" Vasa recta pendek dan arcade bertingkat = ileum; vasa recta panjang dan arcade setingkat = jejunum. Bisa muncul sebagai ileum vs caecum.", s: "jelas", sl: "22", w: "Arteri" },
  { t: "Aturan wilayah coeliacus", d: "Struktur yang berada di atas atau setinggi papilla duodeni major arterinya pasti dari truncus coeliacus. Dosen menyuruh cari incisura pancreatis dulu untuk menemukan SMA.", s: "kuat", sl: "15–21", w: "Arteri" },
  { t: "Riolan dan Drummond tidak akan keluar", d: "Arcus Riolan dan a. marginalis Drummond: \"dua-duanya nggak bakal keluar\" (dicatat). Di PPT, Riolan hanya Nice to know.", s: "jelas", sl: "21", w: "Arteri" },
  { t: "Arteri rektum: hanya a. rectalis superior", d: "Untuk IMA cukup a. colica sinistra, sigmoidea, dan rectalis superior. Rectalis media dan inferior tidak dibahas dosen.", s: "kuat", sl: "21, 23", w: "Arteri", src: "b", tn: "Tentir: a. mesenterica inferior dari aorta; a. rectalis superior memperdarahi rektum proksimal." },
  { t: "Paraumbilikal: epigastrica superficialis?", d: "Dosen menekankan vv. paraumbilicales bersambung ke v. epigastrica superficialis, bukan inferior. PPT menulis epigastrica superior et inferior. Lihat Perlu dicek.", s: "kira", sl: "29", w: "Vena" },
  { t: "n. Latarjet tidak penting", d: "Cabang gaster n. vagus (Latarjet) hanya \"fun fact\", tidak penting.", s: "kuat", sl: "—", w: "Persarafan" },
  { t: "Histologi vena sentral vs portal tidak dipelajari", d: "Saat membahas vena porta, dosen menyebut histologinya tidak dipelajari di sini. Plexus venosus rectalis dan hemoroid: \"anatomi tidak terlalu ditanya\".", s: "kira", sl: "27", w: "Vena" },
  { t: "Mesocolon di soal preparat", d: "Omentum biasanya sudah dibuang agar mesocolon terlihat. Mesenterium = usus halus, meso-sigmoid = colon sigmoideum, colon transversum dijawab mesocolon transversum.", s: "kuat", sl: "—", w: "Penutup", src: "b", tn: "Tentir juga menanyakan lig. hepatoduodenale serta omentum minus/majus dan asal embriologinya; bagian jawabannya hilang di rekaman." },
  { t: "Quiz slide: tanda panah dan kotak", d: "PPT memuat empat slide quiz (kepala-leher, vena, inervasi, dan satu lagi). Soalnya bergantung pada gambar berwarna, jadi pertanyaan di sini tidak bisa direkonstruksi dari teks.", s: "belum", sl: "12, 30, 41", w: "PPT" },
  { t: "Slide 42 tidak terbaca", d: "Halaman terakhir PPT tidak bisa diekstrak. Buka PPT aslinya untuk memastikan tidak ada materi di sana.", s: "belum", sl: "42", w: "PPT" }
];

const GROUPS = [
  { id: "embrio", t: "Embriologi dan asal persarafan", sl: "slide 3–4", items: [
    ["Foregut", "belum", "Esofagus sampai papilla duodeni major. Arteri: truncus coeliacus. Simpatis T6–9, parasimpatis CN X.", "4", "Embriologi"],
    ["Midgut", "belum", "Papilla duodeni major sampai 2/3 proksimal colon transversum. Arteri: SMA. Simpatis T10–12, parasimpatis CN X.", "4", "Embriologi"],
    ["Hindgut", "belum", "1/3 distal colon transversum sampai 2/3 canalis analis. Arteri: IMA. Simpatis L1–3, parasimpatis S2–4.", "4", "Embriologi"],
    ["Canalis analis: dua asal", "belum", "2/3 superior dari hindgut/cloaca (endoderm), 1/3 inferior dari proctodeum (ektoderm). Batasnya linea pectinata.", "4", "Embriologi"],
    ["Stomodeum dan proctodeum", "belum", "Ujung kranial dan kaudal saluran cerna berasal dari invaginasi ektoderm. Disebut singkat saat membahas batas hindgut.", "4", "Embriologi"],
    ["Lipatan kranial dan kaudal minggu 3–4", "belum", "Yolk sac terbagi menjadi foregut, midgut, hindgut; cloaca dan allantois di ujung kaudal.", "3", "Embriologi"]
  ]},
  { id: "kepala", t: "Vaskularisasi kepala-leher dan limfe lidah", sl: "slide 5–12", items: [
    ["A. carotis communis dan externa", "belum", "Dasar vaskularisasi organ cerna di kepala-leher; a. facialis dan a. lingualis keluar dari a. carotis externa.", "5", "Kepala-leher"],
    ["A. facialis", "belum", "Cabang a. carotis externa. Memberi a. labialis superior/inferior dan a. submentalis.", "5", "Kepala-leher"],
    ["A. labialis superior dan inferior", "belum", "Vaskularisasi bibir.", "6", "Bibir"],
    ["A. lingualis", "belum", "Cabang a. carotis externa; lewat di bawah m. hyoglossus. Cabangnya a. dorsalis linguae, a. sublingualis, a. profunda linguae, dan a. suprahyoidea.", "9", "Lidah"],
    ["A. dorsalis linguae", "belum", "Cabang pertama yang naik; memperdarahi 1/3 posterior lidah.", "9", "Lidah"],
    ["A. sublingualis", "belum", "Cabang a. lingualis untuk dasar mulut dan glandula sublingualis.", "9, 11", "Lidah"],
    ["A. profunda linguae", "belum", "Berjalan di plica fimbriata bersama v. profunda linguae dan n. lingualis (\"catat\").", "9", "Lidah"],
    ["A. submentalis", "belum", "Cabang a. facialis menuju mandibula dan dagu; memperdarahi glandula submandibularis.", "11", "Glandula saliva"],
    ["A. palatina major", "belum", "Lewat foramen palatinum majus; memperdarahi palatum durum. Berasal dari a. palatina descendens (a. maxillaris).", "7", "Palatum"],
    ["A. palatina minor", "belum", "Lewat foramen palatinum minus; memperdarahi palatum molle. Berasal dari a. palatina descendens.", "7", "Palatum"],
    ["Drainase vena palatum", "belum", "Plexus venosus pterygoideus, v. maxillaris, lalu v. retromandibularis.", "8", "Palatum"],
    ["A. temporalis superficialis dan a. auricularis posterior", "belum", "Cabang terminal a. carotis externa; memperdarahi glandula parotidea.", "11", "Glandula saliva"],
    ["Limfe lidah: apex", "belum", "Nodi submentales.", "10", "Limfe lidah"],
    ["Limfe lidah: lateral", "belum", "Nodi submandibulares.", "10", "Limfe lidah"],
    ["Limfe lidah: tengah (2/3 anterior)", "belum", "Nodi juguloomohyoidei = cervicales profundi inferiores.", "10", "Limfe lidah"],
    ["Limfe lidah: posterior (1/3)", "belum", "Nodi jugulodigastrici = cervicales profundi superiores.", "10", "Limfe lidah"]
  ]},
  { id: "arteri", t: "Arteri saluran cerna", sl: "slide 14–23", items: [
    ["Cabang aorta abdominalis lain", "belum", "A. phrenica inferior, renalis, lumbales, gonadalis, iliaca communis, sacralis mediana, suprarenalis media. Bukan untuk GIT, hanya dikenali.", "15", "Aorta"],
    ["Truncus coeliacus: tiga cabang", "belum", "A. hepatica communis, a. gastrica sinistra, a. lienalis (splenica).", "16", "Coeliacus"],
    ["A. gastrica sinistra", "sulit", "Dari truncus coeliacus; memberi r. esophagealis. Sulit terlihat di preparat. Memperdarahi curvatura minor bersama a. gastrica dextra.", "16, 19", "Coeliacus"],
    ["A. hepatica communis", "belum", "Bercabang menjadi a. hepatica propria dan a. gastroduodenalis.", "16", "Coeliacus"],
    ["A. hepatica propria", "belum", "Bercabang a. hepatica dextra dan sinistra, serta a. gastrica dextra.", "16", "Coeliacus"],
    ["A. cystica", "belum", "Dari a. hepatica dextra (dosen ragu, \"nanti aku cek\"). Lihat Perlu dicek.", "17", "Coeliacus"],
    ["A. gastrica dextra", "tidak", "Cabang a. hepatica propria (asal langsung dari communis adalah variasi). Tidak terlihat di preparat.", "16, 19", "Coeliacus"],
    ["A. gastroduodenalis", "terlihat", "Cabang a. hepatica communis; terlihat di preparat. Memberi a. gastroomentalis dextra dan a. pancreaticoduodenalis superior anterior/posterior.", "16, 18", "Coeliacus"],
    ["A. pancreaticoduodenalis superior", "terlihat", "Anterior dan posterior, dari a. gastroduodenalis. Terlihat di preparat. Beranastomosis dengan yang inferior dari SMA.", "16, 18", "Coeliacus"],
    ["A. gastroomentalis (gastroepiploica) dextra", "belum", "Dari a. gastroduodenalis; curvatura major.", "16, 19", "Coeliacus"],
    ["A. lienalis (splenica)", "belum", "Letaknya posterior di preparat. Cabang: a. gastrica brevis, a. gastroomentalis sinistra, rr. lienales, rr. pancreatici.", "16, 18", "Coeliacus"],
    ["A. gastroomentalis (gastroepiploica) sinistra", "belum", "Dari a. lienalis; curvatura major.", "16, 19", "Coeliacus"],
    ["A. mesenterica superior (SMA)", "belum", "Keluar di L1, di belakang collum pancreatis (cari incisura pancreatis). Cabang: pancreaticoduodenalis inferior, jejunales, ileales, ileocolica, colica dextra, colica media, marginalis.", "20", "SMA"],
    ["A. ileocolica", "belum", "Cabang SMA. Memberi a. caecalis anterior/posterior dan a. appendicularis; cabang caecalis tidak ditanyakan dosen.", "20", "SMA"],
    ["A. colica dextra dan media", "belum", "Dari SMA.", "20–21", "SMA"],
    ["A. mesenterica inferior (IMA)", "belum", "Keluar di L3. Cabang: colica sinistra, sigmoideae, rectalis superior, marginalis.", "21", "IMA"],
    ["A. rectalis superior", "belum", "Cabang IMA untuk rektum proksimal. Rectalis media dari a. iliaca interna dan inferior dari a. pudenda interna tidak dibahas dosen.", "21, 23", "IMA"],
    ["A. marginalis (Drummond)", "belum", "Arcade sepanjang colon yang menghubungkan SMA dan IMA. Tidak akan keluar.", "20–21", "Anastomosis"],
    ["Anastomosis Riolan", "belum", "Anastomosis langsung SMA-IMA, Nice to know di PPT dan tidak akan keluar.", "21", "Anastomosis"],
    ["Anastomosis pancreaticoduodenalis superior dan inferior", "belum", "Menghubungkan wilayah coeliacus dengan SMA.", "18", "Anastomosis"],
    ["Jejunum: vasa recta panjang", "belum", "Arcade arteri setingkat (satu lapis).", "22", "Jejunum vs ileum"],
    ["Ileum: vasa recta pendek", "belum", "Arcade arteri bertingkat (beberapa lapis).", "22", "Jejunum vs ileum"]
  ]},
  { id: "vena", t: "Vena dan anastomosis porto-kava", sl: "slide 24–30", items: [
    ["V. mesenterica superior", "belum", "Sistem portal. Menerima v. colica media/dextra, ileocolica, appendicularis, jejunales dan ileales.", "25", "Vena porta"],
    ["V. lienalis (splenica)", "belum", "Sistem portal. V. mesenterica inferior bermuara ke sini (atau SMV), bukan langsung ke v. porta.", "25", "Vena porta"],
    ["V. mesenterica inferior", "belum", "Sistem portal. Menerima v. colica sinistra, sigmoideae, rectalis superior.", "25", "Vena porta"],
    ["V. porta hepatis", "belum", "Panjang sekitar 5 cm, bertekanan rendah; terbentuk dari SMV + v. lienalis, di belakang collum pancreatis.", "25–26", "Vena porta"],
    ["V. gastrica dextra et sinistra", "belum", "Sistem portal. Penamaan vena omental berbeda dari arterinya (dosen akan cek silang).", "25", "Vena porta"],
    ["V. gastroomentalis dextra dan sinistra", "belum", "Dextra dari SMV, sinistra dari v. lienalis.", "25", "Vena porta"],
    ["Vv. hepaticae dan VCI", "belum", "Sistem kava. Vv. hepaticae bermuara ke v. cava inferior.", "24", "Vena kava"],
    ["V. rectalis superior, media, inferior", "belum", "Superior ke v. mesenterica inferior (portal); media ke v. iliaca interna; inferior ke v. pudenda interna (kava).", "27", "Rektum"],
    ["V. porta vs VCI", "belum", "V. porta \"melayang\" dalam cavum abdomen (tertutup peritoneum); VCI menempel di dinding posterior.", "28", "Perbandingan"],
    ["Anastomosis esofagus", "belum", "Vv. gastricae sinistra/dextra (portal) dengan v. azygos/hemiazygos (kava). Klinis: varises esofagus.", "29", "Anastomosis"],
    ["Anastomosis paraumbilikal", "belum", "Vv. paraumbilicales (portal) dengan v. epigastrica (kava). Klinis: caput medusae. Dosen menekankan epigastrica superficialis.", "29", "Anastomosis"],
    ["Anastomosis rektum", "belum", "V. rectalis superior (portal) dengan media dan inferior (kava). Klinis: hemoroid.", "29", "Anastomosis"],
    ["Anastomosis retroperitoneal", "belum", "V. mesenterica inferior dengan vv. lumbales. Klinis tidak jelas, tidak ditanya spesifik. Slide menandai klinis Nice to know, tidak masuk LO.", "29", "Anastomosis"]
  ]},
  { id: "otonom", t: "Persarafan otonom saluran cerna", sl: "slide 32–40", items: [
    ["Prinsip hantaran otonom", "belum", "CNS, serabut preganglion, ganglion, serabut postganglion, organ. Simpatis: preganglion pendek, postganglion panjang, bersinaps di ganglion sebelum organ, adrenergik. Parasimpatis: preganglion panjang, ganglion dekat organ, kolinergik.", "33–34", "Prinsip"],
    ["Efek simpatis pada GIT", "belum", "Glandula dihambat, vasokonstriksi, dinding muskular (peristalsis) relaksasi, sphincter kontraksi.", "35", "Efek"],
    ["Efek parasimpatis pada GIT", "belum", "Sekresi, vasodilatasi, dinding kontraksi, sphincter relaksasi.", "35", "Efek"],
    ["Foregut: jalur simpatis", "belum", "Aferen: ganglion spinalis T6–9 ke cornu dorsalis. Eferen: badan sel pre di nuc. intermediolateralis T6–9; serabut pre = n. splanchnicus major; badan sel post di ganglion coeliacum.", "38", "Foregut"],
    ["Foregut: jalur parasimpatis", "belum", "Aferen: ganglion jugulare/nodosum ke nuc. tractus solitarii. Eferen: nuc. dorsalis vagi, n. vagus, plexus myentericus (Auerbach) dan submucosus (Meissner).", "38", "Foregut"],
    ["Midgut: jalur simpatis", "belum", "Aferen T10–12. Pre: n. splanchnicus minor (T10–11) dan imus (T12). Badan sel post di ganglion mesentericum superius.", "39", "Midgut"],
    ["Midgut: jalur parasimpatis", "belum", "Sama dengan foregut: nuc. dorsalis vagi, n. vagus, plexus Auerbach dan Meissner.", "39", "Midgut"],
    ["Hindgut: jalur simpatis", "belum", "Aferen L1–3. Pre: nn. splanchnici lumbales. Post di ganglion mesentericum inferius.", "40", "Hindgut"],
    ["Hindgut: jalur parasimpatis", "belum", "Aferen S2–4. Badan sel pre di nuc. intermedius S2–4; serabut pre = nn. splanchnici pelvici (erigentes), ke plexus Auerbach dan Meissner.", "40", "Hindgut"],
    ["Neuron preganglion kolinergik", "belum", "Dosen mengingatkan neuron preganglion, baik simpatis maupun parasimpatis, kolinergik.", "34", "Prinsip"],
    ["Truncus sympathicus dan ganglion prevertebral", "belum", "Ganglion coeliacum, mesentericum superius, dan mesentericum inferius adalah tempat sinaps simpatis untuk tiap bagian usus.", "38–40", "Ganglion"]
  ]},
  { id: "lidah", t: "Persarafan lidah dan glandula saliva", sl: "slide 36–37", items: [
    ["Lidah 2/3 anterior: rasa (SVA)", "belum", "CN VII melalui n. chorda tympani.", "36", "Lidah"],
    ["Lidah 2/3 anterior: sensasi umum (GSA)", "belum", "CN V3 (n. lingualis). Pedas, suhu, tekstur masuk sini.", "36", "Lidah"],
    ["Lidah 1/3 posterior: rasa dan sensasi umum", "belum", "Keduanya CN IX. Batas depan-belakang: sulcus terminalis.", "36", "Lidah"],
    ["SVA vs GSA", "belum", "SVA = sensasi spesial (rasa). GSA = sensasi umum (suhu, tekstur, sentuhan).", "36", "Lidah"],
    ["Parotis: persarafan", "belum", "Simpatis: plexus caroticus externus. Parasimpatis: CN IX. Sensoris: n. auricularis magnus dan n. auriculotemporalis.", "37", "Glandula saliva"],
    ["Submandibularis: persarafan", "belum", "Simpatis: ganglion cervicale superius. Parasimpatis: CN VII. Sensoris: n. mandibularis (CN V3).", "37", "Glandula saliva"],
    ["Sublingualis: persarafan", "belum", "Sama dengan submandibularis: simpatis ganglion cervicale superius, parasimpatis CN VII, sensoris CN V3.", "37", "Glandula saliva"],
    ["N. lingualis dan ductus Wharton", "belum", "Berjalan bersama ductus submandibularis (\"catat\"). Ada di plica fimbriata bersama pembuluh profunda.", "9", "Lidah"]
  ]}
];

const REMARKS = [
  { t: "Yang ditandai dosen", items: [
    ["Catat, tidak dimasukkan ke dalam tentamen", "Embriologi tidak masuk tentamen.", "3–4", "Embriologi"],
    ["Ini sering banget keluar", "Limfe lidah.", "10", "Limfe lidah"],
    ["Pasti ditanya", "Perbedaan jejunum dan ileum dari vasa recta dan arcade.", "22", "Jejunum vs ileum"],
    ["Pasti ditanya, high yield", "Anastomosis porto-kava (esofagus, paraumbilikal, rektum).", "29", "Anastomosis"],
    ["Pasti detail", "Jalur persarafan otonom dan persarafan glandula saliva.", "34–40", "Persarafan"],
    ["Dua-duanya nggak bakal keluar", "Arcus Riolan dan a. marginalis Drummond.", "21", "Arteri"],
    ["Cuma rectalis superior doang", "Dari arteri rektum, hanya a. rectalis superior yang dibahas.", "23", "Arteri"],
    ["Fun fact, tidak penting", "n. Latarjet (cabang gaster n. vagus).", "—", "Persarafan"]
  ]},
  { t: "Trik dan catatan", soft: true, items: [
    ["Superior kalau di belakang, inferior kalau di depan", "Limfe lidah: nodi cervicales profundi superiores untuk posterior, inferiores untuk anterior.", "10", "Limfe lidah"],
    ["CLTI dan CLPS", "Singkatan penghafal: anterior-tengah ke inferior (CLTI), posterior ke superior (CLPS).", "10", "Limfe lidah"],
    ["Kalau di atas papilla, pasti coeliacus", "Cara menentukan asal arteri untuk struktur di preparat.", "15", "Arteri"],
    ["Cari incisura dulu", "Menemukan SMA yang keluar di belakang collum pancreatis.", "20", "Arteri"],
    ["Pedas itu sensasi umum", "Rasa pedas lewat GSA (n. lingualis), bukan rasa spesial.", "36", "Lidah"],
    ["Mirror arteri", "Vena mengikuti arteri, tetapi v. mesenterica inferior bermuara ke v. lienalis atau SMV.", "25", "Vena"]
  ]}
];

const CLINIC = [
  ["Varises esofagus", "Hipertensi portal membuat darah dari vv. gastricae mengalir balik ke v. azygos. Vena submukosa esofagus melebar.", "29", "Anastomosis"],
  ["Caput medusae", "Vena paraumbilikal melebar di dinding abdomen anterior pada sirosis atau hipertensi portal.", "29", "Anastomosis"],
  ["Hemoroid", "Anastomosis v. rectalis superior (portal) dengan media dan inferior (kava) melebar.", "29", "Anastomosis"],
  ["Gagal jantung dan sirosis", "Dosen menyebut soal bisa menanyakan implikasi klinis aliran balik portal atau kava.", "29", "Anastomosis"]
];

const CHECKS = [
  ["Batas hindgut dan proctodeum", "Dosen menyebut batasnya \"linea terminalis\".", "PPT slide 4 melabeli linea pectinata sebagai batas 2/3 atas dan 1/3 bawah canalis analis.", "Pakai linea pectinata.", "Embriologi"],
  ["Asal a. colica sinistra dan media", "Di transkrip, a. colica sinistra terdengar berasal dari SMA dan colica media dari IMA.", "PPT slide 20–21: colica media dari SMA, colica sinistra dari IMA.", "Kemungkinan salah ucap atau salah transkripsi. Pakai PPT.", "Arteri"],
  ["Asal a. cystica", "Dosen menyebut a. cystica dari a. hepatica dextra, lalu ragu: \"nanti aku cek\".", "Slide 17 menampilkan a. cystica dekat a. hepatica dextra; label panah di gambar tidak terbaca.", "Pakai a. hepatica dextra, cek ke atlas.", "Arteri"],
  ["Cabang a. hepatica", "Penamaan cabang a. hepatica di transkrip kacau (communis, propria, gastrica dextra).", "PPT slide 16: a. gastrica dextra cabang a. hepatica propria; a. gastroduodenalis dari communis.", "Pakai PPT; asal gastrica dextra langsung dari communis adalah variasi.", "Arteri"],
  ["Vena anastomosis paraumbilikal", "Dosen menekankan v. epigastrica superficialis, bukan inferior.", "PPT slide 29 menulis v. epigastrica superior et inferior.", "Cek ke buku; jawab sesuai PPT bila ragu, sebut vv. paraumbilicales dan caput medusae.", "Vena"],
  ["Saraf di atas a. lingualis", "Transkrip: \"di atas arteri lingualis ada nervus glossopharyngeus\".", "Sumber umum menyebut n. hypoglossus berjalan di atas a. lingualis (belum dicek ke buku).", "Kemungkinan salah ucap. Cek ke atlas.", "Lidah"],
  ["Trunkus vagal anterior dan posterior", "Pembahasan lateralitas trunkus anterior vs posterior di transkrip kacau.", "Rujukan umum: n. vagus kiri ke trunkus anterior, kanan ke posterior (belum dicek ke buku). Tidak ada di PPT.", "Jangan dihafal dari rekaman ini.", "Persarafan"],
  ["Nama arteri omental vs vena omental", "Dosen mengatakan penamaan vena omental berbeda dari arteri, \"nanti dicek\".", "PPT: a. gastroomentalis (gastroepiploica) dextra/sinistra; vena memakai nama sama.", "Hafalkan kedua istilah gastroomentalis dan gastroepiploica.", "Vena"],
  ["Embriologi tidak masuk, tetapi PPT memuatnya", "Dosen: embriologi tidak masuk tentamen.", "Tentir menanyakan pembagian foregut-midgut-hindgut dan asal arteri (sebagai kunci vaskularisasi).", "Pahami pembagian dan arterinya; detail rotasi usus bisa dilewati.", "Embriologi"],
  ["Bagian tentir Sesi 4 terpotong", "Rekaman tentir berhenti di a. hepatica.", "Tentir belum mencakup vena, anastomosis porto-kava, dan persarafan.", "Jangan menyimpulkan bahwa bagian itu tidak ditanya di tentir.", "Tentir"],
  ["Quiz slide tanpa gambar", "Soal quiz merujuk kotak dan panah berwarna.", "Teks PPT tidak memuat gambar; panah putih, ungu, dan merah tidak bisa diidentifikasi.", "Buka PPT asli untuk menjawab quiz.", "PPT"]
];

const SKIPPED = [
  ["Pembuluh bibir (a. labialis superior dan inferior) hanya disebut sekilas", "6"],
  ["Histologi: vena sentral vs vena portal tidak dipelajari di sini", "27"],
  ["Plexus venosus rectalis internus/externus/perineal: anatomi tidak terlalu ditanya", "27"],
  ["Cabang a. caecalis anterior/posterior tidak ditanyakan", "20"],
  ["Rotasi usus dan perkembangan midgut-hindgut: tidak masuk tentamen", "3–4"],
  ["Slide 42 tidak terbaca", "42"]
];

const TENTIR = {
  "embrio|Foregut": ["b", "Tentir: foregut dari esofagus sampai papilla duodeni major; arterinya truncus coeliacus. [tentir Sesi 4]"],
  "embrio|Midgut": ["b", "Tentir: midgut dari papilla duodeni major sampai 2/3 proksimal colon transversum; arterinya SMA. [tentir Sesi 4]"],
  "embrio|Hindgut": ["b", "Tentir: hindgut di bagian distal colon; arterinya IMA. Batas distalnya tidak terdengar jelas di rekaman. [tentir Sesi 4]"],
  "kepala|A. carotis communis dan externa": ["b", "Tentir menanyakan a. carotis communis dan externa pada gambar kepala-leher. [tentir Sesi 4]"],
  "kepala|A. facialis": ["b", "Tentir: a. facialis ditanya; a. submentalis berasal dari sini. [tentir Sesi 4]"],
  "kepala|A. lingualis": ["b", "Tentir: a. lingualis melewati/di bawah m. hyoglossus. [tentir Sesi 4]"],
  "kepala|A. dorsalis linguae": ["b", "Tentir: a. dorsalis linguae untuk 1/3 posterior; urutan cabang sublingualis, submentalis, profunda ditanya. [tentir Sesi 4]"],
  "kepala|A. sublingualis": ["b", "Tentir menanyakan urutan sublingualis, submentalis, profunda. [tentir Sesi 4]"],
  "kepala|A. submentalis": ["b", "Tentir: cabang a. facialis menuju mandibula/dagu; memperdarahi glandula submandibularis. [tentir Sesi 4]"],
  "kepala|A. palatina major": ["b", "Tentir: palatum durum terutama oleh a. palatina major (lewat foramen palatinum majus); a. palatina descendens dari a. maxillaris. [tentir Sesi 4]"],
  "kepala|A. palatina minor": ["b", "Tentir: a. palatina minor ke palatum molle. [tentir Sesi 4]"],
  "kepala|A. temporalis superficialis dan a. auricularis posterior": ["b", "Tentir: glandula parotidea diperdarahi cabang terminal a. carotis externa, yaitu dua arteri ini. [tentir Sesi 4]"],
  "kepala|Limfe lidah: apex": ["b", "Tentir: apex ke nodi submentales. [tentir Sesi 4]"],
  "kepala|Limfe lidah: tengah (2/3 anterior)": ["b", "Tentir: ke juguloomohyoid / deep cervical inferior (CLTI). [tentir Sesi 4]"],
  "kepala|Limfe lidah: posterior (1/3)": ["b", "Tentir: ke jugularis (CLPS). Jawaban \"jugularis\" tetap benar, kecuali ditanya neck vein. Saraf dan pembuluh papilla circumvallata mengikuti bagian posterior. [tentir Sesi 4]"],
  "arteri|A. mesenterica inferior (IMA)": ["b", "Tentir: a. mesenterica inferior keluar dari aorta. [tentir Sesi 4]"],
  "arteri|A. rectalis superior": ["b", "Tentir: a. rectalis superior memperdarahi rektum proksimal. [tentir Sesi 4]"],
  "arteri|A. hepatica communis": ["b", "Tentir mulai membahas identifikasi a. hepatica di preparat, tetapi rekaman terpotong. [tentir Sesi 4]"]
};

return {
  id: "4",
  tab: "Sesi 4",
  tabSub: "Vaskularisasi dan saraf",
  kicker: "Blok I.3 · Praktikum Anatomi · Sesi 4",
  title: "Vaskularisasi dan Persarafan Saluran Cerna",
  lede: "Arteri, vena, anastomosis porto-kava, persarafan otonom, serta pembuluh dan saraf lidah dan glandula saliva. Embriologi hanya dipakai sebagai kunci hafalan. Dirangkum dari rekaman lecture dan PPT; tentir hanya menutup separuh awal.",
  storageKey: "tentamen-i3s4-done",
  ledes: {
    sinyal: "Sinyal paling jelas: embriologi tidak masuk, limfe lidah sering keluar, anastomosis porto-kava dan persarafan otonom ditanya detail.",
    remarks: "Dosen menandai beberapa hal sebagai pasti ditanya, dan beberapa lain tidak akan keluar. Rekaman berisik, jadi cocokkan dengan audio bila perlu.",
    cek: "Beberapa ucapan di rekaman kacau atau berbeda dari PPT. Untuk tentamen, utamakan istilah di PPT dan cek ke atlas bila tertulis begitu."
  },
  skippedNote: "Nomor slide diperkirakan dari urutan halaman PPT yang terbaca, jadi bisa meleset satu. Transkrip tidak punya timestamp, jadi label di setiap kartu berisi topik. Tentir Sesi 4 baru sampai a. hepatica.",
  pptName: "AXIS I.3 Sesi 4 Digestive Neurovascular",
  SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED, TENTIR
};
})());
