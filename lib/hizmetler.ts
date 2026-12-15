export type Hizmet = {
  slug: string; ad: string; baslik: string; aciklama: string; giris: string;
  isler: string[]; fiyat: [string, string][]; sure: [string, string][];
  hazirlik: string[]; sss: [string, string][];
};

export const HIZMETLER: Hizmet[] = [
  {
    slug: "boya", ad: "Boya", baslik: "Yahya Kaptan boyacı",
    aciklama: "Yahya Kaptan (Yahyakaptan) ve İzmit'te daire boyama: iç cephe, tavan, alçı tamiri. Fiyatı ne etkiler, kaç gün sürer.",
    giris: "Taşınmadan önce ya da eşyalar içerideyken daire boyatmak için talep bırak. Yahyakaptan ve İzmit'te anlaşmalı boya ustamızı yönlendirelim.",
    isler: ["Daire iç cephe ve tavan boyası", "Nem ve leke olan yüzeye astar", "Çatlak ve delik için alçı tamiri", "Kapı ve kalorifer peteği boyama"],
    fiyat: [["Metrekare ve oda sayısı", "Tavan dahil mi, yalnızca duvar mı olduğu da hesabı değiştirir."], ["Evin boş ya da eşyalı olması", "Eşyaları örtmek ve çekmek ek işçilik ister."], ["Yüzeyin durumu", "Kabarma, rutubet ve çatlak varsa boyadan önce hazırlık gerekir."], ["Renk ve boya türü", "Koyudan açığa geçiş çoğu zaman fazladan kat ister."]],
    sure: [["Boş 2+1", "yaklaşık 1–2 gün"], ["Eşyalı 3+1", "yaklaşık 3–4 gün"], ["Yoğun alçı tamiri", "kuruma için ek 1–2 gün"]],
    hazirlik: ["Duvardaki tablo ve rafları indir", "Kullanmak istediğin renk kodunu not et", "Rutubetli duvar varsa önceden söyle"],
    sss: [["Boyayı kim alıyor?", "Malzemenin fiyata dahil olup olmadığını işe başlamadan netleştiririz."], ["Eşyalı evde boya yapılır mı?", "Yapılır. Eşyalar odanın ortasına çekilip örtülür."]],
  },
  {
    slug: "tesisat", ad: "Sıhhi tesisat", baslik: "Yahya Kaptan su tesisatçısı",
    aciklama: "Yahya Kaptan ve İzmit'te su kaçağı, tıkanıklık, musluk ve klozet işleri. Acil durumda yapılacaklar, fiyatı etkileyenler.",
    giris: "Akan musluk, tıkanan gider ya da alt kata sızan su. Yahyakaptan ve İzmit'te sorunu yaz, anlaşmalı tesisatçımızı yönlendirelim.",
    isler: ["Musluk, batarya ve sifon değişimi", "Gider ve klozet tıkanıklığı", "Su kaçağı tespiti ve onarımı", "Çamaşır ve bulaşık makinesi bağlantısı"],
    fiyat: [["Arızanın yeri", "Açıktaki bir parça ile duvar içindeki boru aynı iş değildir."], ["Kırma gerekip gerekmediği", "Kırılan fayans ve onarımı ayrıca hesaplanır."], ["Parça", "Batarya ve rezervuar gibi parçaların markası fiyatı değiştirir."], ["Aciliyet ve saat", "Gece ve tatil çağrıları farklı fiyatlanabilir."]],
    sure: [["Musluk ya da sifon", "yaklaşık 1 saat"], ["Tıkanıklık açma", "yaklaşık 1–2 saat"], ["Duvar içi kaçak", "yarım günden birkaç güne"]],
    hazirlik: ["Su akıyorsa ana vanayı kapat", "Islanan yerin fotoğrafını çek", "Alt kata sızıyorsa komşuya haber ver"],
    sss: [["Kırmadan kaçak bulunur mu?", "Çoğu durumda cihazla yeri daraltılabilir. Onarım için yine açmak gerekebilir."], ["Parçayı ben alabilir miyim?", "Alabilirsin. Uygun ölçüyü ustayla önceden konuş."]],
  },
  {
    slug: "elektrik", ad: "Elektrik", baslik: "Yahya Kaptan elektrikçi",
    aciklama: "Yahya Kaptan ve İzmit'te elektrik arızası, priz, anahtar, avize ve sigorta işleri. Güvenlik uyarıları ve süreler.",
    giris: "Sigorta atıyor, priz ısınıyor ya da avize takılacak. Elektrik işini kendin kurcalama. Yahyakaptan ve İzmit'te elektrikçi talebi bırak.",
    isler: ["Priz ve anahtar değişimi", "Sigorta ve kaçak akım rölesi arızası", "Avize ve aydınlatma montajı", "Yeni hat çekme"],
    fiyat: [["Arıza tespiti", "Sebebi belli olmayan arızada aramak da işçiliktir."], ["Hat uzunluğu", "Yeni priz için kablonun gideceği yol önemlidir."], ["Sıva altı mı üstü mü", "Duvar açmak süreyi ve masrafı artırır."], ["Malzeme", "Priz serisi, sigorta ve kablo seçimi fiyata yansır."]],
    sure: [["Priz ya da avize", "yaklaşık 1 saat"], ["Arıza bulma", "yaklaşık 1–3 saat"], ["Yeni hat", "yarım–1 gün"]],
    hazirlik: ["Yanık kokusu ya da kıvılcım varsa ana şalteri indir", "Hangi odaların elektriğinin gittiğini not et", "Takılacak avizeyi hazır bulundur"],
    sss: [["Sigorta sürekli atıyorsa ne yapayım?", "Aynı sigortayı zorlayıp kaldırma. O hattaki cihazları çıkar ve usta çağır."], ["Priz ısınıyorsa acil mi?", "Evet. Kullanmayı bırak, sigortasını kapat."]],
  },
  {
    slug: "cilingir", ad: "Çilingir", baslik: "Yahya Kaptan çilingir",
    aciklama: "Yahya Kaptan ve İzmit'te kapıda kalma, kilit ve barel değişimi. Çilingir gelmeden hazırlanacaklar.",
    giris: "Kapıda mı kaldın, anahtar mı kırıldı? Yahyakaptan ve İzmit'te talebini bırak, anlaşmalı çilingirimizi yönlendirelim.",
    isler: ["Kapalı kalan kapıyı açma", "Barel ve kilit değişimi", "Kırılan anahtarı çıkarma", "Çelik kapı kilidi arızası"],
    fiyat: [["Kapı ve kilit türü", "Çekili kapı ile kilitli çelik kapı aynı zorlukta değildir."], ["Parça değişimi", "Barel değişirse parçanın güvenlik sınıfı fiyatı belirler."], ["Saat", "Gece çağrıları genellikle daha pahalıdır."], ["Mesafe", "Adres uzaklaştıkça yol ücreti eklenebilir."]],
    sure: [["Kapı açma", "çoğunlukla 30 dakikadan kısa"], ["Barel değişimi", "yaklaşık 30 dakika"], ["Varış", "ustanın o anki yerine göre değişir"]],
    hazirlik: ["Kimliğini ve o adreste oturduğunu gösteren bir belgeyi hazırla", "Kilidi zorlama", "Kapının ve kilidin fotoğrafını çek"],
    sss: [["Kapı hasarsız açılır mı?", "Çoğu zaman açılır. Kilit kırılacaksa ustanın önceden söylemesini iste."], ["Neden kimlik isteniyor?", "Kapının yalnızca hak sahibine açıldığından emin olmak için."]],
  },
  {
    slug: "esya-tasima", ad: "Eşya taşıma", baslik: "Yahya Kaptan evden eve nakliye",
    aciklama: "Yahya Kaptan ve İzmit'te evden eve ve parça eşya taşıma. Asansörlü taşıma, paketleme, fiyatı etkileyenler.",
    giris: "Evini ya da birkaç parça eşyanı taşıt. Yahyakaptan ve İzmit çıkışlı talebini bırak, anlaşmalı nakliyecimizi yönlendirelim.",
    isler: ["Evden eve taşıma", "Parça eşya taşıma", "Asansörlü taşıma", "Paketleme, söküm ve kurulum"],
    fiyat: [["Eşya miktarı", "Daire tipi fikir verir, asıl belirleyici eşyanın hacmidir."], ["Kat ve asansör", "İki adresteki kat, asansör ve sokak genişliği önemlidir."], ["Mesafe", "Mahalle içi ile şehirlerarası farklı hesaplanır."], ["Ek hizmet", "Paketleme ve mobilya sökme fiyata eklenir."]],
    sure: [["Parça eşya", "yaklaşık 2–4 saat"], ["Şehir içi 2+1", "çoğunlukla 1 gün"], ["Şehirlerarası", "mesafeye göre 1–2 gün"]],
    hazirlik: ["Taşınacak büyük eşyaların listesini çıkar", "Değerli eşyayı ve belgeleri yanında taşı", "Asansör için site yönetiminden izin al", "Nakliyeciden K3 yetki belgesini ve yazılı teklif iste"],
    sss: [["Eşya zarar görürse?", "Sorumluluk ve sigorta şartlarını taşımadan önce yazılı olarak netleştir."], ["Kaç gün önce talep bırakmalıyım?", "Ay sonu yoğun olur, mümkünse bir hafta önce yaz."]],
  },
];
