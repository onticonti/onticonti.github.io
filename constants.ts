
import { Scenario } from './types';

export const RELATIONSHIP_TYPES = [
  "Toksik", "Situationship", "Platonik", "Ciddi Düşünüyoruz", "Ex ama Next", "Kaos Odaklı"
];

export const DAILY_SCENARIOS: Scenario[] = [
  // --- 1. ARK: TOKSİK / KAOS (ZOR) ---
  {
    id: 'toxic-nightmare',
    title: 'BÖLÜM 1: ŞÜPHE TOHUMLARI',
    category: ["Toksik", "Kaos Odaklı", "Ex ama Next"],
    steps: [
      {
        id: 'tn1',
        message: (user, partner) => `${partner}: "Telefonun neden sürekli ters duruyor ${user}? Benden sakladığın bir şey mi var?"`,
        choices: [
          { id: 'c1', text: '"Işık gözümü alıyor aşkım"', durationImpact: -200, stressImpact: 15, feedback: 'Buna kargalar bile güler.' },
          { id: 'c2', text: '"Özel hayat denen bir şey var"', durationImpact: -1000, stressImpact: 45, feedback: 'Savaş baltaları çıktı.' },
          { id: 'c3', text: 'Telefonu ona uzat: "Al bak!" (Hemen her şeyi sildin)', durationImpact: 500, stressImpact: 10, feedback: 'Hızlı temizlik uzmanısın.' },
          { id: 'c4', text: '"Senin telefonun niye açık o zaman?"', durationImpact: -500, stressImpact: 55, feedback: 'En iyi savunma saldırıdır.' }
        ]
      },
      {
        id: 'tn2',
        message: (user, partner) => `${partner}: "Dün gece 3'te Instagram'da kime istek attın? Dedektiflerim her şeyi biliyor."`,
        choices: [
          { id: 'c1', text: '"Yanlışlıkla olmuştur, keşfetten düştü"', durationImpact: -500, stressImpact: 35, feedback: 'Keşfetin çok tehlikeli.' },
          { id: 'c2', text: '"Eski bir iş arkadaşım ya, abartma"', durationImpact: -800, stressImpact: 40, feedback: 'İş arkadaşı bahanesi... Klasik.' },
          { id: 'c3', text: '"Seni ilgilendirmez, ayrılalım o zaman"', durationImpact: -5000, stressImpact: 85, feedback: 'Blöf yaptın ama elin çok zayıf.' },
          { id: 'c4', text: 'Hemen engelle ve "Görmedim" de', durationImpact: -1200, stressImpact: 60, feedback: 'İzleri yok edemezsin.' }
        ]
      },
      {
        id: 'tn3',
        message: (user, partner) => `${partner}: "Şu an konum atıyorsun ve kimle olduğunu kanıtlıyorsun! Hemen!"`,
        choices: [
          { id: 'c1', text: 'Sahte konum uygulaması aç', durationImpact: -2000, stressImpact: 70, feedback: 'Teknoloji seni kurtarmayacak.' },
          { id: 'c2', text: '"Uyudum numarası yap" (Cevap verme)', durationImpact: -4000, stressImpact: 90, feedback: 'Ghosting mode: ON.' },
          { id: 'c3', text: 'Görüntülü ara ve ortamı göster', durationImpact: 1000, stressImpact: 5, feedback: 'Dürüstlük kazandı (bu seferlik).' },
          { id: 'c4', text: '"Konumum kalbin" yaz', durationImpact: -10000, stressImpact: 100, feedback: 'Cringe seviyesinden ilişki öldü.' }
        ]
      }
    ]
  },
  // --- 2. ARK: SITUATIONSHIP (ORTA) ---
  {
    id: 'situ-ambiguity',
    title: 'BÖLÜM 2: BİZ ŞİMDİ NEYİZ?',
    category: ["Situationship", "Platonik"],
    steps: [
      {
        id: 'sa1',
        message: (user, partner) => `${partner}: "${user}, annem seni sordu. 'O arkadaşın kim?' dedi. Ne diyeyim?"`,
        choices: [
          { id: 'c1', text: '"Sadece takılıyoruz de"', durationImpact: -2880, stressImpact: 60, feedback: 'İlişkiyi çöpe attın.' },
          // Fix: Using double quotes to allow apostrophe in Turkish word Friendzone'ın
          { id: 'c2', text: '"En yakın arkadaşım de"', durationImpact: -5000, stressImpact: 80, feedback: "Friendzone'ın kapıları açıldı." },
          { id: 'c3', text: '"Özel biri olduğunu söyle"', durationImpact: 1440, stressImpact: 10, feedback: 'Politik bir cevap.' },
          { id: 'c4', text: 'Konuyu değiştir: "Ee akşam ne yiyoruz?"', durationImpact: -500, stressImpact: 30, feedback: 'Kaçak dövüşüyorsun.' }
        ]
      },
      {
        id: 'sa2',
        message: (user, partner) => `${partner}: "Artık bir adını koysak mı? 6 aydır her gün konuşuyoruz ama dışarıda el ele tutuşmuyoruz."`,
        choices: [
          { id: 'c1', text: '"Ben henüz ciddi bir şeye hazır değilim"', durationImpact: -10000, stressImpact: 95, feedback: 'Kıyamet koptu.' },
          { id: 'c2', text: '"Böyle çok iyi değil miyiz ya?"', durationImpact: -1440, stressImpact: 45, feedback: 'Sorumluluktan kaçış.' },
          { id: 'c3', text: '"Tamam, sevgiliyiz artık!"', durationImpact: 10000, stressImpact: 5, feedback: 'Situationship bitti, dertler başladı.' },
          { id: 'c4', text: '"Görüldü" at ve 2 gün yazma', durationImpact: -8000, stressImpact: 99, feedback: 'Tam bir ghostbusters.' }
        ]
      }
    ]
  },
  // --- 3. ARK: CIDDI DUSUNUYORUZ (KOLAY/ORTA) ---
  {
    id: 'serious-family',
    title: 'BÖLÜM 3: AİLE FACİASI',
    category: ["Ciddi Düşünüyoruz"],
    steps: [
      {
        id: 'sf1',
        message: (user, partner) => `${partner}: "${user}, babam senin iş durumun ve gelecek planların hakkında biraz endişeli."`,
        choices: [
          { id: 'c1', text: '"Kendi işimi kuracağım (Yalan)"', durationImpact: 500, stressImpact: 20, feedback: 'Büyük vaatler, küçük icraatlar.' },
          { id: 'c2', text: '"Ben özgür ruhluyum, plan yapmam"', durationImpact: -2000, stressImpact: 65, feedback: 'Babası bunu beğenmedi.' },
          { id: 'c3', text: '"Seni mutlu etmek tek planım"', durationImpact: 1000, stressImpact: 5, feedback: 'Romantik ama karın doyurmaz.' },
          { id: 'c4', text: '"Baban beni sevmek zorunda mı?"', durationImpact: -5000, stressImpact: 80, feedback: 'Köprüleri yaktın.' }
        ]
      },
      {
        id: 'sf2',
        message: (user, partner) => `${partner}: "Düğünde takılacak takılar için şimdiden kredi çekmemiz gerekiyor sanki..."`,
        choices: [
          { id: 'c1', text: '"Ne düğünü? Daha 3 aydır beraberiz!"', durationImpact: -10000, stressImpact: 90, feedback: 'Panik butonu!' },
          { id: 'c2', text: '"Ben sade bir nikah istiyorum"', durationImpact: -500, stressImpact: 30, feedback: 'Altın seven teyzeler üzgün.' },
          { id: 'c3', text: '"Sen iste, bütün bankaları soyayım"', durationImpact: 500, stressImpact: 10, feedback: 'Aşkın gözü kör, cüzdanı boş.' },
          { id: 'c4', text: 'Bayılma taklidi yap', durationImpact: -2000, stressImpact: 70, feedback: 'Oscarlık oyuncu.' }
        ]
      }
    ]
  },
  // --- 4. ARK: PLATONIK (IMKANSIZ) ---
  {
    id: 'platonic-pain',
    title: 'BÖLÜM 4: FRIENDZONE ÇIKMAZI',
    category: ["Platonik"],
    steps: [
      {
        id: 'pp1',
        message: (user, partner) => `${partner}: "Ya ${user}, hoşlandığım çocuk/kız bana mesaj atmıyor, ne yapmalıyım? Sen beni anlarsın."`,
        choices: [
          { id: 'c1', text: '"Boşver onu, ben buradayım (İnce mesaj)"', durationImpact: 10, stressImpact: 40, feedback: 'Mesajı almadı bile.' },
          { id: 'c2', text: '"Görüldü at, köpek et onu"', durationImpact: 0, stressImpact: 50, feedback: 'Kendi taktiklerini ona öğretiyorsun.' },
          // Fix: Using double quotes to allow single quotes inside the feedback string
          { id: 'c3', text: '"Bence sen daha iyilerine layıksın"', durationImpact: -100, stressImpact: 60, feedback: "O 'daha iyi'nin sen olduğunu anlamıyor." },
          { id: 'c4', text: '"Ağlama, gel dertleşelim" (Kendi kalbini kır)', durationImpact: -500, stressImpact: 80, feedback: 'Gönüllü yara bandı.' }
        ]
      },
      {
        id: 'pp2',
        message: (user, partner) => `${partner}: "İyi ki varsın canım ya, keşke herkes senin gibi 'arkadaş' olsa. Sevgilim olsa bu kadar güvenmezdim."`,
        choices: [
          { id: 'c1', text: '"Ben sadece arkadaş değilim!" (İtiraf)', durationImpact: -20000, stressImpact: 100, feedback: 'Oyun bitti, arkadaşlık öldü.' },
          { id: 'c2', text: '"Hehe, evet kanka..." (İçten ağla)', durationImpact: 1000, stressImpact: 90, feedback: 'Ruhun teslim oldu.' },
          { id: 'c3', text: '"Benim de hayatımda biri var artık" (Blöf)', durationImpact: -1000, stressImpact: 40, feedback: 'Kıskanmadı bile.' },
          { id: 'c4', text: 'Telefonu kapat ve bir daha açma', durationImpact: -5000, stressImpact: 70, feedback: 'En şerefli mağlubiyet.' }
        ]
      }
    ]
  }
];

export const STATIC_SNARKS = [
  "Vah vah, yine mi hüsran?",
  "Tam bir fiyasko.",
  "Kısmet değilmiş ablam.",
  "Ghosting yapmaya çalışırken ghostlanmışsın.",
  "Bu ilişki zaten ölü doğmuş.",
  "Eski sevgiline mesaj atma vakti geldi.",
  "Aşk doktoruna git, durumun vahim.",
  "Senin ilacın zaman değil, yeni bir hobi.",
  "Situationship uzmanı olmuşsun resmen.",
  "Rezil olma hızın şaka mı?"
];

export const INITIAL_SUBMISSIONS = [
  { id: '1', text: 'Çiçek aldım ama yanlış kız arkadaşın evine gönderdim.', location: 'İstanbul', age: 22, votes: 42, createdAt: Date.now() },
  { id: '2', text: 'Ex story izlerken yanlışlıkla kalp attım. Geri çekemedim.', location: 'Ankara', age: 20, votes: 88, createdAt: Date.now() - 100000 },
  { id: '3', text: 'Hesabı o ödeyecek sanıyordum, cüzdanımı evde "unutmuş" numarası yaptım ama o da unutmuş.', location: 'İzmir', age: 24, votes: 15, createdAt: Date.now() - 500000 }
];
