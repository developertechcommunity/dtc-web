// dtc sitesi ortak veri
window.DTC = {
  hackStart: '2027-01-08T18:00:00+03:00',
  hackClose: '2027-01-06T23:59:00+03:00',
  ragStart: '2026-12-18T19:00:00+03:00',
  events: [
    { id: 'rag', d: '18.12', day: 'Cuma 19:00', t: "RAG'i sıfırdan kur", w: 'B blok · Lab 3', type: 'atolye', st: '18 yer', stc: 'g', act: 'Kayıt →', href: 'etkinlik.html', start: '2026-12-18T19:00:00+03:00', dur: 3 },
    { id: 'paper', d: '23.12', day: 'Çarşamba 17:00', t: 'Paper okuma: Attention Is All You Need', w: 'Kütüphane · Grup odası', type: 'paper', st: 'Açık', stc: 'g', act: 'Okuma listesi →', href: 'bulten.html#paper', start: '2026-12-23T17:00:00+03:00', dur: 1.5 },
    { id: 'kaggle', d: '26.12', day: 'Cumartesi 19:00', t: 'Kaggle gecesi: tabular', w: 'Lab 1 / Lab 3', type: 'atolye', st: 'Dolu', stc: 'k', full: 1, act: 'Bekleme listesi', href: '#', start: '2026-12-26T19:00:00+03:00', dur: 4 },
    { id: 'llm', d: '30.12', day: 'Salı 18:30', t: 'LLM ince ayar: LoRA ile 8B', w: 'B blok · Lab 3', type: 'atolye', st: '9 yer', stc: 'o', act: 'Kayıt →', href: 'etkinlik.html', start: '2026-12-30T18:30:00+03:00', dur: 2.5 },
    { id: 'paper2', d: '06.01', day: 'Çarşamba 17:00', t: 'Paper okuma: LoRA', w: 'Kütüphane · Grup odası', type: 'paper', st: 'Açık', stc: 'g', act: 'Okuma listesi →', href: 'bulten.html#paper', start: '2027-01-06T17:00:00+03:00', dur: 1.5 },
    { id: 'hack', d: '08.01', day: 'Cuma 18:00 – Pazar 17:00', t: 'Hackathon_25: 48 saat, kampüs için AI', w: 'Salon A', type: 'hackathon', st: 'Son 6 takım', stc: 'o', act: 'Takım ara →', href: 'hackathon.html', start: '2027-01-08T18:00:00+03:00', dur: 47 },
    { id: 'demo', d: '22.01', day: 'Cuma 18:00', t: 'Demo day: dönem projeleri', w: 'Salon A', type: 'demo', st: 'Başvuru açık', stc: 'g', act: 'Proje gönder →', href: 'projeler.html', start: '2027-01-22T18:00:00+03:00', dur: 3 },
    { id: 'atolye3', d: '27.01', day: 'Çarşamba 19:00', t: 'Görüntü işleme: YOLO ile kampüs', w: 'B blok · Lab 1', type: 'atolye', st: 'Yakında', stc: 'k', act: 'Haber ver', href: '#', start: '2027-01-27T19:00:00+03:00', dur: 3 }
  ],
  projects: [
    { r: 'dtc/tez-ozetleyici', d: 'Tezleri bölüm bölüm özetleyen, kaynak gösteren RAG hattı.', s: 214, f: 31, l: 'python', tag: 'nlp', by: '@mertk' },
    { r: 'dtc/tr-ocr-lite', d: 'Türkçe el yazısı için hafif OCR modeli. CPU\'da 40 ms.', s: 211, f: 27, l: 'pytorch', tag: 'cv', by: '@zeynept' },
    { r: 'dtc/yemekhane-tahmin', d: 'Yemekhane kuyruğunu 15 dk önceden tahmin eder.', s: 142, f: 18, l: 'python', tag: 'ml', by: '@burakt' },
    { r: 'dtc/yemekhane-bot', d: 'Günün menüsünü Telegram\'a atan bot.', s: 96, f: 22, l: 'typescript', tag: 'web', by: '@canayd' },
    { r: 'dtc/ders-notu-rag', d: 'Ders notlarına soru sor, sayfa numarasıyla cevap al.', s: 96, f: 14, l: 'python', tag: 'nlp', by: '@selinaydin' },
    { r: 'dtc/ders-programi-cv', d: 'Fotoğraftan ders programını takvime çeviren model.', s: 71, f: 9, l: 'pytorch', tag: 'cv', by: '@elifk' },
    { r: 'dtc/rag-atolye', d: 'RAG atölyesinin başlangıç reposu: chunk, embed, ara.', s: 38, f: 12, l: 'python', tag: 'nlp', by: '@selinaydin' },
    { r: 'canaksoy/menu-rag', d: 'Menü sorularına cevap veren küçük RAG demosu.', s: 23, f: 4, l: 'typescript', tag: 'web', by: '@canaksoy' },
    { r: 'dtc/kutuphane-doluluk', d: 'Kütüphane doluluğunu kamera sayımıyla gösteren pano.', s: 64, f: 7, l: 'go', tag: 'cv', by: '@aysey' },
    { r: 'dtc/erisim-alt-metin', d: 'Kampüs sitelerindeki görsellere otomatik alt metin.', s: 58, f: 11, l: 'python', tag: 'ml', by: '@zeynept' },
    { r: 'dtc/servis-saati', d: 'Ring servislerini canlı gösteren PWA.', s: 47, f: 6, l: 'typescript', tag: 'web', by: '@burakt' },
    { r: 'dtc/dtc-cli', d: '`dtc join`, `dtc events` — topluluğun komut satırı aracı.', s: 81, f: 15, l: 'rust', tag: 'tool', by: '@elifk' }
  ],
  lang: { python: '#3572A5', pytorch: '#ee4c2c', typescript: '#3178c6', go: '#00ADD8', rust: '#dea584' },
  leaders: [
    { u: '@elifk', n: 'Elif Koç', xp: 4120, pr: 48 },
    { u: '@mertk', n: 'Mert Kaya', xp: 3870, pr: 41 },
    { u: '@zeynept', n: 'Zeynep T.', xp: 3410, pr: 22 },
    { u: '@burakt', n: 'Burak T.', xp: 3020, pr: 35 },
    { u: '@canayd', n: 'Can Aydın', xp: 2810, pr: 29 },
    { u: '@selinaydin', n: 'Selin Aydın', xp: 2650, pr: 19 },
    { u: '@aysey', n: 'Ayşe Y.', xp: 2340, pr: 14, me: 1, r: 14 }
  ],
  teams: [
    { n: 'token-avcilari', c: '2/4', tg: ['frontend', 'tasarım'], go: 'KATIL', k: 'takim' },
    { n: '@zeynept', c: 'takım arıyor', tg: ['ml', 'pytorch'], go: 'YAZ', k: 'kisi' },
    { n: 'yurt-asistani', c: '3/4', tg: ['backend', 'go'], go: 'KATIL', k: 'takim' },
    { n: '@canaksoy', c: 'takım arıyor', tg: ['frontend', 'typescript'], go: 'YAZ', k: 'kisi' },
    { n: 'gozluk-ai', c: '1/4', tg: ['cv', 'donanım'], go: 'KATIL', k: 'takim' },
    { n: '@denizk', c: 'takım arıyor', tg: ['tasarım', 'figma'], go: 'YAZ', k: 'kisi' }
  ],
  badges: [
    { i: 'PR', n: 'İlk PR', got: 1 }, { i: '48h', n: 'Hackathon', got: 1 }, { i: '.pdf', n: 'Paper', got: 1 },
    { i: 'RAG', n: 'RAG', got: 1 }, { i: 'GPU', n: 'GPU', got: 1 }, { i: 'kgl', n: 'Kaggle', got: 0 },
    { i: '★', n: 'Mentor', got: 0 }, { i: '100', n: '100★', got: 0 }
  ],
  faq: [
    ['Üyelik ücretli mi?', 'Hayır. Üyelik, etkinlikler ve materyaller tamamen ücretsiz. Sponsorlarımız sayesinde pizza da bizden.'],
    ['Başka okuldan katılabilir miyim?', 'Evet. Atölyeler ve hackathon herkese açık; kampüse giriş için kayıtta kimlik bilgisi istiyoruz.'],
    ['Hiç kod yazmadım, gelsem olur mu?', 'Olur. Her atölyenin seviye kontrolü var; başlangıç seviyesi için mentor eşleştiriyoruz.'],
    ['Sertifikayı nasıl doğrularım?', 'Her sertifikanın QR kodu var. dtc.dev/v/ adresine kodu yazınca kimin, hangi etkinliğe katıldığı görünür.'],
    ['Hackathonda önceden yazılmış kod kullanabilir miyim?', 'Açık kaynak kütüphaneler serbest. Projenin kendisi 48 saat içinde yazılmalı; commit geçmişine bakıyoruz.'],
    ['Takımım yok, ne yapayım?', 'Takım panosuna ilan ver ya da “Bireysel katıl” seç; Cuma 19:00\'da eşleştirme turu yapıyoruz.'],
    ['GPU lazım mı?', 'Hayır. Her takıma 4 saatlik GPU kotası ve Colab yedeği veriyoruz.']
  ],
  changelog: [
    ['15.12', 'Kaggle gecesi Lab 3\'e taşındı.'],
    ['14.12', 'GPU kotası kişi başı 4 saate çıktı.'],
    ['12.12', 'Hackathon_25 jürisi açıklandı.'],
    ['09.12', 'Kasım atölye kayıtları YouTube\'da.'],
    ['02.12', 'dtc-cli v0.4: `dtc events --ics` eklendi.']
  ],
  pages: [
    ['Ana sayfa', 'index.html', '⌂'], ['Hackathon_25', 'hackathon.html', '⚑'], ['RAG atölyesi', 'etkinlik.html', '◆'],
    ['Bülten', 'bulten.html', '¶'], ['Duvar', 'duvar.html', '#'], ['Projeler', 'projeler.html', '★'], ['Panelim', 'panel.html', '◎']
  ]
};
