/* Network Eğitimi ders metinleri.
   # bölüm kimliği | başlık     ## ders başlığı     ### ara başlık
   | tablo satırı (ilk satır başlık)     - madde     1. sıralı madde
   $ komut     ! sahadan not     {{çizim adı}}     **kalın**     [[kod]]
   = formül     [foto:ad|açıklama]     ? soru | cevap     > karar sorusu | cevap */
const DERSLER = String.raw`
# temel | Ağın temeli

## Ağ nedir, ne işe yarar?
İki veya daha çok cihazın veri paylaşmak için birbirine bağlanmasına ağ denir. Evdeki modem, telefon ve yazıcı da bir ağdır, binlerce sunuculu bir veri merkezi de. Kurallar ikisinde de aynıdır, değişen ölçektir.
[foto:kapak|Bir kurum switch’i. Her kablo bir cihaza gider, yanan ışıklar bağlantının kurulduğunu gösterir.]
Ağda konuşmak için üç şey gerekir: bir **iletim ortamı** (kablo, fiber, hava), her cihazın bir **adresi** ve iki tarafın da bildiği ortak kurallar. Bu kurallara **protokol** denir.
### Ağ fikri nereden çıktı?
1960'larda bilgisayarlar oda büyüklüğünde ve çok pahalıydı. Bir üniversitedeki araştırmacı, başka şehirdeki makineyi kullanmak için oraya gitmek zorundaydı. Çözüm, makineleri birbirine bağlamaktı. 1969'da Kaliforniya'daki iki kurum arasında ilk **ARPANET** bağlantısı kuruldu. İlk denemede "login" yazılmak istendi, sistem ikinci harften sonra çöktü. Yani ağ üzerinden giden ilk mesaj "LO" oldu.
O yıllarda her üretici kendi kuralıyla konuşuyordu. Aynı markanın iki makinesi anlaşır, farklı markalar anlaşamazdı. Farklı ağları tek ağ gibi çalıştıracak ortak dile ihtiyaç vardı. **TCP/IP** bu iş için tasarlandı ve ARPANET 1 Ocak 1983'te tamamen ona geçti. Bugün "internet" dediğimiz şey, o günden beri aynı kurallarla büyüyen ağların toplamıdır. Türkiye'nin ilk internet bağlantısı 12 Nisan 1993'te ODTÜ'den, 64 kbps hızında yapıldı.
### Büyüklüğe göre ağlar
| Ad | Kapsam | Örnek
| LAN | Bir ev, kat veya bina | Ofisteki bilgisayarlar
| WLAN | Kablosuz LAN | Evdeki Wi-Fi
| MAN | Bir şehir | Belediyenin binaları arasındaki fiber
| WAN | Şehirler, ülkeler | Şubeleri bağlayan operatör hattı, internet
LAN senin yönettiğin ağdır, kablosunu da cihazını da sen seçersin. WAN tarafında ise genellikle bir operatörden hizmet alırsın.
### İstemci ve sunucu
Hizmet isteyen tarafa **istemci**, hizmeti veren tarafa **sunucu** denir. Bunlar cihaz türü değil, roldür: aynı bilgisayar web sayfası açarken istemci, dosya paylaşırken sunucudur.
### İletim biçimleri
- **Unicast:** tek gönderici, tek alıcı. Web trafiğinin neredeyse tamamı böyledir.
- **Broadcast:** ağdaki herkese. IP adresi isteyen cihaz böyle seslenir.
- **Multicast:** yalnızca o gruba üye olanlara. IPTV yayını buna örnektir.
### Katmanlı düşünmek
Mühendislikte ağ iki soruyla incelenir: **hizmet** ne sunuyor, **protokol** bunu nasıl yapıyor? Bir katman üstündekine hizmet verir, içini gizler. TCP'nin güvenilir bayt akışı sunduğunu bilen programcı, altında kaç paket kaybolduğunu bilmek zorunda değildir.
### Uçtan uca ilkesi
İnternet tasarımının temel fikri şudur: akıl uçlarda, basitlik ortada olsun. Router paketi iletir ama teslimi garanti etmez, bunu uçtaki TCP yapar. Bu sayede ağın ortası değişmeden yeni uygulamalar çıkabildi. NAT ve güvenlik duvarı gibi ortadaki akıllı kutular bu ilkeyi bozar, bu yüzden bazı uygulamalarda sorun çıkarırlar.
### İyi bir ağdan ne beklenir?
Bir ağı değerlendirirken "çalışıyor mu?" sorusu yetmez. Mühendis dört özelliğe birlikte bakar:
- **Erişilebilirlik:** arıza olduğunda hizmet devam ediyor mu, ne kadar sürede toparlanıyor?
- **Ölçeklenebilirlik:** kullanıcı iki katına çıkınca tasarımı baştan mı yapman gerekecek, yoksa bir switch daha eklemek yetecek mi?
- **Güvenlik:** kim neye erişebiliyor, erişmemesi gereken neyle durduruluyor?
- **Hizmet kalitesi:** hat dolduğunda ses görüşmesi bozuluyor mu?
Bunlar birbiriyle çekişir. Yedek hat erişilebilirliği artırır ama maliyeti de artırır. Sıkı güvenlik kuralı bazen kullanıcının işini zorlaştırır. Tasarım dediğimiz iş, bu dört başlık arasında kuruma uygun dengeyi bulmaktır.
### Protokol neyi tanımlar?
İki kişi telefonda konuşurken fark etmeden kurallara uyar: önce "alo" denir, sıra beklenir, sonunda vedalaşılır. Protokol bunun yazılı hâlidir ve üç şeyi kesin olarak belirler. **Söz dizimi**, mesajın biçimidir: hangi bit nerede durur? **Anlam**, o bitlerin ne söylediğidir. **Zamanlama** ise kimin ne zaman konuşacağını ve ne kadar bekleneceğini belirler. Bir protokolü öğrenirken bu üç soruyu sırayla sorarsan ezberlemene gerek kalmaz.
Örneğin DHCP'de söz dizimi mesajın alanlarıdır, anlam "bana adres ver" isteğidir, zamanlama ise yanıt gelmezse kaç saniye sonra yeniden sorulacağıdır.
### Eşler arası ağlar
Her hizmet istemci ve sunucu düzeninde çalışmaz. **Eşler arası** (peer-to-peer) düzende her cihaz hem ister hem verir. Dosya paylaşımında 10 kişilik bir grupta herkes elindeki parçayı diğerlerine yollarsa, sunucunun hattı darboğaz olmaktan çıkar. Karşılığında yönetmesi, denetlemesi ve güvenceye alması zordur. Görüntülü görüşme uygulamaları genellikle iki yöntemi karıştırır: tanışma sunucu üzerinden, görüntü mümkünse doğrudan iki cihaz arasında gider.
! "İnternet yok" ile "ağ yok" aynı şey değildir. Önce yerel ağın çalışıp çalışmadığına bak: modeme ping gidiyorsa LAN sağlamdır, sorun dışarıdadır.
? Yazıcıya çıktı gönderirken bilgisayarın rolü nedir? | İstemcidir. Yazıcı, çıktı alma hizmetini veren taraf olduğu için sunucu rolündedir.
? Bir ağa yedek hat eklemek dört özellikten hangisini doğrudan iyileştirir? | Erişilebilirliği. Hat iki katına çıktığı için kapasiteye de katkısı olabilir ama asıl amaç arızada devam edebilmektir.

## Ağ cihazları
Bir ağda karşına çıkan kutuların her biri farklı bir soruya cevap verir. Hangisinin neye baktığını bilirsen arızada nereye gideceğini de bilirsin.
{{cihaz}}
### Cihazı katmanından tanımak
Bir kutunun ne iş yaptığını anlamanın en kısa yolu, "karar verirken neye bakıyor?" diye sormaktır. Hub hiçbir şeye bakmaz, gelen sinyali çoğaltır. Switch çerçevenin hedef **MAC** adresine bakar. Router paketin hedef **IP** adresine bakar. Güvenlik duvarı bunlara ek olarak **port** ve bağlantı durumuna, gelişmiş olanları uygulamanın kendisine bakar. Yukarı çıktıkça cihaz daha akıllı ama paket başına yaptığı iş daha fazladır.
Bu sıralama arızada da işe yarar. Aynı VLAN'daki iki bilgisayar haberleşemiyorsa router'ı incelemek boşunadır, çünkü aralarındaki trafik oraya hiç uğramaz. Farklı ağlardaki iki bilgisayar haberleşemiyorsa bakılacak ilk yer yönlendirmenin yapıldığı cihazdır.
### Hub neden kullanılmıyor?
Hub, gelen sinyali bütün portlara kopyalar. Herkes herkesin verisini görür, aynı anda iki cihaz konuşursa **çarpışma** olur. Switch ise veriyi yalnızca hedef porta gönderir. Bu yüzden hub'lar yerini switch'lere bıraktı.
### Evdeki "modem" aslında ne?
Operatörün verdiği kutu tek cihaz gibi görünür ama içinde birkaç cihaz vardır: hattın sinyalini çeviren **modem** (fiberde **ONT**), ağları ayıran **router**, arkadaki portlar için **switch**, Wi-Fi için **erişim noktası** ve basit bir **güvenlik duvarı**. Kurumsal ağda bunların her biri ayrı bir cihazdır.
### Yayın alanı ve çarpışma alanı
- Switch'in her portu ayrı bir **çarpışma alanıdır**.
- Bir switch'in tamamı, VLAN yoksa, tek **yayın alanıdır**.
- Router yayınları geçirmez. Her arayüzü ayrı bir yayın alanıdır.
### Switch'in içinde ne var?
Donanımda üç düzlem birbirinden ayrılır:
- **Veri düzlemi:** paketi porttan porta taşır. **ASIC** denen özel yongalarda çalışır, saniyede milyarlarca paket işler.
- **Kontrol düzlemi:** OSPF, STP gibi protokolleri çalıştırır, tabloları oluşturur. Genel amaçlı işlemcidedir.
- **Yönetim düzlemi:** SSH, SNMP ve yapılandırma.
MAC tablosu **CAM** bellekte tutulur, tam eşleşmeyi tek saat adımında bulur. Yönlendirme ve ACL için **TCAM** kullanılır, "fark etmez" bitlerini de destekler. TCAM pahalı ve sınırlıdır, dolduğunda trafik işlemciye düşer ve cihaz çok yavaşlar.
### Kapasite nasıl okunur?
48 adet 1 Gbps ve 4 adet 10 Gbps portu olan switch'in bütün portları aynı anda dolu çalışsın: (48 × 1 + 4 × 10) × 2 = **176 Gbps** anahtarlama kapasitesi gerekir. Çarpı 2, full duplex içindir. En küçük çerçeveyle 1 Gbps port saniyede **1,488 milyon** çerçeve taşır (84 bayt × 8 = 672 bit, 1.000.000.000 / 672). Bu değere **Mpps** hesabında ihtiyacın olur.
### Bir çerçevenin switch içindeki yolculuğu
Bilgisayarın gönderdiği çerçeve portun alıcısına girer ve önce tamponda birikir. Switch sırayla şunları yapar:
1. Sondaki **FCS** değerini hesaplar. Tutmuyorsa çerçeveyi sessizce atar ve CRC sayacını artırır.
2. Kaynak MAC adresini, geldiği port ve VLAN ile birlikte tabloya yazar veya süresini tazeler.
3. Hedef MAC adresini aynı VLAN içinde arar.
4. Portun güvenlik ve öncelik kurallarını uygular.
5. Çerçeveyi çıkış portunun kuyruğuna koyar. Kuyruk doluysa çerçeve düşer.
Beşinci adım önemlidir. Switch'in kendisi boş olsa bile, on kullanıcı aynı anda tek bir sunucu portuna veri yollarsa o portun kuyruğu taşar. "Switch'in işlemcisi %5, neden kayıp var?" sorusunun cevabı çoğu zaman budur. Çıkış portundaki **output drops** sayacına bakılır.
### Yönetilebilir mi, yönetilemez mi?
Yönetilemeyen switch kutudan çıkar, takılır ve çalışır. Ayarı yoktur. Evde veya tek masada yeterlidir. Kurumda ise şu özelliklere ihtiyaç duyarsın: VLAN, trunk, döngü koruması, port başına hata sayaçları, uzaktan yönetim ve kayıt tutma. Bunlar yalnızca yönetilebilir modellerde bulunur. Masa altına konan ucuz bir yönetilemez switch, arıza anında ağın görünmeyen kısmıdır: üzerinde kaç cihaz var, hangisi hata üretiyor, bilemezsin.
### Yedek güç, yedek modül, yığın
Büyük switch'ler tek parça kutu değildir. **Şase** (chassis) tipinde güç kaynağı, yönetim kartı ve port kartları ayrı ayrı takılır, çalışırken değiştirilir. Daha küçük kutular **yığın** (stack) kablosuyla birbirine bağlanıp tek cihaz gibi yönetilir. Sekiz switch'lik yığında tek IP adresi, tek ayar dosyası olur. Karşılığında ortak yazılım güncellemesi hepsini birden etkiler, bakım zamanını buna göre seçmek gerekir.
! Evde ikinci bir modemi yalnızca port çoğaltmak için kullanacaksan DHCP sunucusunu kapat ve kabloyu WAN'a değil LAN portuna tak. Yoksa aynı ağda iki DHCP sunucusu olur ve cihazlar rastgele kopar.
? İki bilgisayar aynı switch'te ve aynı VLAN'da, ama haberleşemiyor. Router'a bakmalı mısın? | Hayır. Trafik router'a uğramaz. Kabloya, port durumuna, VLAN'a, IP ayarına ve bilgisayarın güvenlik duvarına bakılır.
? CRC sayacı artmıyor ama kullanıcılar kayıp yaşıyor. Hangi sayaca bakarsın? | Çıkış portundaki düşen çerçeve (output drops) sayacına. Kuyruk taşıyor olabilir.

## Topolojiler
Topoloji, cihazların birbirine nasıl bağlandığını anlatır. **Fiziksel topoloji** kabloların gerçekten nereden geçtiğidir, **mantıksal topoloji** verinin izlediği yoldur. İkisi farklı olabilir.
{{topo}}
### Topoloji seçerken sorulan sorular
Ders kitaplarında topolojiler şekil olarak anlatılır. Sahada ise seçim, birkaç sorunun cevabıyla ortaya çıkar. Kaç nokta bağlanacak? Bir noktanın bir saat kapalı kalması ne kadar zarar verir? Kablo çekmek mümkün mü, arada yol veya başka bina var mı? Bütçe kabloya mı, cihaza mı gidecek?
Küçük bir ofiste cevap neredeyse her zaman **yıldızdır**. Her masadan kabine tek kablo gelir. Bir kablo bozulursa yalnızca o masa etkilenir ve arıza yeri bellidir. Fabrika sahasında kabinler uzun bir hat boyunca dizildiyse **halka** mantıklıdır: her kabine ayrı kablo çekmek yerine kabinden kabine gidilir, iki uç birleştirilir. Tek kopma kimseyi düşürmez.
### Kurumsal ağda üç katman
Büyük yerel ağlar genellikle üç katmanda kurulur:
- **Erişim (access):** bilgisayar, telefon ve kameranın takıldığı switch'ler.
- **Dağıtım (distribution):** erişim switch'lerini toplar, VLAN'lar arası yönlendirme ve kurallar burada olur.
- **Çekirdek (core):** her şeyi en yüksek hızda birbirine bağlar.
Küçük ağlarda dağıtım ve çekirdek tek cihazda birleşir. Veri merkezlerinde ise **spine-leaf** düzeni yaygındır: her leaf switch her spine switch'e bağlıdır, iki sunucu arasındaki yol hep aynı uzunluktadır.
### Aşırı abonelik (oversubscription)
Erişim switch'inde 48 × 1 Gbps kullanıcı portu ve 2 × 10 Gbps yukarı bağlantı varsa oran 48 / 20 = **2,4 : 1** olur. Kullanıcılar aynı anda tam hızda çalışmadığı için kampüs erişiminde 20:1'e kadar oranlar kabul edilir. Depolama trafiği olan veri merkezinde hedef 3:1 veya altıdır.
### Erişilebilirlik hesabı
Tek cihazın erişilebilirliği A = MTBF / (MTBF + MTTR) formülüyle bulunur.
- **Seri** bağlı iki cihaz: A1 × A2. 0,999 × 0,999 = 0,998.
- **Paralel** (yedekli) iki cihaz: 1 − (1 − A1)(1 − A2). 1 − 0,001 × 0,001 = 0,999999.
%99,9 yılda yaklaşık 8 saat 46 dakika, %99,99 yaklaşık 53 dakika kesinti demektir. Yedeklemenin asıl kazancını bu fark gösterir.
### Yedekliliğin gizli düşmanı: ortak nokta
İki hattın olması, yedekli olduğun anlamına gelmez. İki kablo aynı kanaldan geçiyorsa bir kepçe ikisini birden koparır. İki router aynı prize bağlıysa bir sigorta ikisini birden kapatır. İki operatörden hat alıp ikisinin de son bir kilometrede aynı fiberi kullandığını arıza günü öğrenen kurumlar vardır. Buna **ortak arıza noktası** denir.
Denetlerken her parçaya şu soruyu sor: "Bu bozulursa ne olur?" Cevap "hizmet durur" ise orası **tek arıza noktasıdır** (SPOF). Listeyi çıkarınca bütçeyi nereye harcayacağın da belli olur.
### Çözümlü örnek: üç katmanlı ağın erişilebilirliği
Bir kullanıcının sunucuya ulaşması için erişim switch'i, dağıtım switch'i ve çekirdek switch'in üçü de çalışmalı. Her birinin erişilebilirliği 0,999 olsun.
= tek hat = 0,999 × 0,999 × 0,999 = 0,997
Bu, yılda yaklaşık 26 saat kesinti demektir. Dağıtım ve çekirdeği çiftlersen ikisi de 0,999999 olur:
= yedekli = 0,999 × 0,999999 × 0,999999 = 0,998998
Kesinti yılda yaklaşık 8,8 saate iner. Kalan kesintinin neredeyse tamamı artık erişim switch'inden gelir. Demek ki parayı oraya harcamadan sonuç daha fazla iyileşmez. Zincirin en zayıf halkası toplamı belirler.
### Çizim nasıl yapılır?
İki ayrı çizim tutulur. **Fiziksel çizimde** kabin, port numarası, kablo etiketi ve fiber numarası bulunur. Sahada elinde olan budur. **Mantıksal çizimde** VLAN'lar, IP ağları, yönlendirme ve güvenlik duvarı bölgeleri görünür. Uzaktan arıza çözen kişi buna bakar. İkisini tek sayfaya sıkıştırırsan ikisi de okunmaz olur. Çizimin köşesine tarih yazmayı unutma, tarihsiz çizime kimse güvenemez.
! Gittiğin yerde güncel topoloji çizimi yoksa ilk iş onu çıkar. Kabin adı, port numarası, bağlı cihaz ve VLAN bilgisini yazman, sonraki her arızada zaman kazandırır.
? İki operatörden internet alıyorsun. Gerçekten yedekli olduğunu anlamak için ne sorarsın? | Hatların binaya aynı kanaldan mı girdiğini ve son bölümde aynı fiberi veya santrali kullanıp kullanmadığını.
? 5 router full mesh bağlanırsa kaç bağlantı gerekir, 10 router'da kaç olur? | 5 × 4 / 2 = 10 ve 10 × 9 / 2 = 45. Düğüm iki katına çıkınca bağlantı dört buçuk katına çıkar.

## Bir web sayfası açılırken ne olur?
Adres çubuğuna bir site yazıp Enter'a bastığında, sayfa görünmeden önce birkaç protokol sırayla çalışır. Aşağıda adım adım ilerle.
{{web}}
Bu listedeki her adım ayrı bir arıza noktasıdır. DNS çalışmıyorsa siteler adıyla açılmaz ama IP ile ping gider. Ağ geçidi yanlışsa yerel yazıcı çalışır ama internet çalışmaz. 443 engelliyse ping gider, sayfa açılmaz.
İleride her adımı kendi dersinde ayrıntılı göreceksin: ARP ve MAC adresi 6. bölümde, yönlendirme 7. bölümde, DHCP ve DNS 8. bölümde.
### Adım adım, içeriden bakış
Enter'a bastığın anda tarayıcı önce kendine sorar: bu adres daha önce açıldı mı, IP'si hâlâ önbellekte mi? Değilse işletim sistemine sorar, o da **DNS** sunucusuna gider. Fakat DNS sunucusu başka bir ağdaysa paketin önce ağ geçidine ulaşması gerekir. Ağ geçidinin MAC adresi bilinmiyorsa ondan önce **ARP** çalışır. Yani ekranda tek bir tıklama gibi görünen iş, iç içe geçmiş küçük soruların zinciridir.
IP öğrenildikten sonra tarayıcı 443 numaralı porta **TCP** bağlantısı açar. Üç mesaj gidip gelir. Ardından **TLS** başlar: sunucu sertifikasını gösterir, iki taraf ortak anahtar üretir. Ancak bundan sonra "bana ana sayfayı ver" isteği yola çıkar. Gelen HTML dosyası çoğu zaman tek başına yetmez. İçinde onlarca resim, yazı tipi ve kod dosyasının adresi vardır, tarayıcı her biri için yeni istek yapar.
### Süreyi kim belirler?
Boş bir bağlantıda sayfa açılışını çoğunlukla bant genişliği değil **gidiş dönüş süresi (RTT)** belirler. RTT 40 ms olsun:
| Adım | RTT | Süre
| DNS (önbellekte yok) | 1 | 40 ms
| TCP el sıkışması | 1 | 40 ms
| TLS 1.3 | 1 | 40 ms
| İstek ve ilk yanıt | 1 | 40 ms
İlk bayt gelene kadar **160 ms** geçer ve hattı 100 Mbps'ten 1 Gbps'e çıkarmak bunu değiştirmez. TLS 1.2 bir RTT daha ister. QUIC, TCP ve TLS adımlarını birleştirip bir RTT kazandırır. **CDN** sunucuyu kullanıcıya yaklaştırarak RTT'yi düşürür.
### İstek ve yanıt neye benzer?
HTTP metin tabanlı başlamış, sonradan ikilik biçime geçmiştir. Mantığı değişmedi:
$ GET /dersler HTTP/1.1
$ Host: ornek.com
$ Accept-Language: tr
Sunucu ilk satırda **durum kodu** ile yanıt verir. Kodun ilk rakamı sorunun hangi tarafta olduğunu söyler:
| Kod | Anlamı | Sorun nerede?
| 200 | Başarılı | Yok
| 301, 302 | Başka adrese yönlendirildi | Yok
| 403 | Yasak | İstekte veya yetkide
| 404 | Sayfa bulunamadı | İstekte
| 500 | Sunucuda hata | Sunucu uygulamasında
| 502, 504 | Arkadaki sunucu yanıt vermiyor | Sunucu tarafındaki ağda veya uygulamada
Kullanıcı "site açılmıyor" dediğinde ekrandaki kodu okumasını iste. 404 veya 500 gören kullanıcının ağı çalışıyordur, çünkü sunucudan yanıt almıştır.
### Bekleme süresi nereye gidiyor?
Tarayıcıların geliştirici araçlarında **Network** sekmesi her isteği şerit hâlinde gösterir. Şeritte DNS, bağlantı, TLS, ilk baytı bekleme ve indirme süreleri ayrı renktedir. DNS uzunsa çözümleyicine, bağlantı uzunsa mesafeye, ilk bayt uzunsa sunucunun kendisine, indirme uzunsa hat hızına bakılır. Tahmin yürütmek yerine bu şeridi okumak, "internet yavaş" tartışmasını bir dakikada bitirir.
### Çözümlü örnek
RTT 60 ms, sayfa 2 MB, hat 50 Mbps. DNS önbellekte, TLS 1.3 kullanılıyor.
1. TCP: 60 ms, TLS: 60 ms, istek ve ilk yanıt: 60 ms. Toplam **180 ms**.
2. İndirme: 2 × 8 / 50 = 0,32 saniye, yani **320 ms**.
3. Toplam yaklaşık **500 ms**.
Hattı 500 Mbps yapsan indirme 32 ms'ye iner, toplam 212 ms olur. Hız 10 katına çıktı ama sayfa yalnızca 2,4 kat hızlı açıldı. Kalan süre mesafenin payıdır. Gerçekte TCP yavaş başladığı için indirme biraz daha uzun sürer.
! Arızada kullanıcıya "internet mi yok, yoksa tek bir site mi açılmıyor?" diye sor. Cevap, listenin yarısını tek seferde eler.
? Site adıyla açılmıyor ama IP adresine ping gidiyor. Zincirin hangi halkasına bakarsın? | DNS'e. Ağ geçidi ve internet yolu çalışıyordur.
? Kullanıcı 502 hatası görüyor. Kablosunu değiştirmek işe yarar mı? | Hayır. Yanıt sunucu tarafından gelmiştir, kullanıcının ağı çalışıyordur.

## Hız, gecikme ve kayıp
"Ağ yavaş" cümlesinin arkasında dört farklı ölçü olabilir. Bunları ayırmadan çözüm aranmaz.
| Ölçü | Anlamı | Birimi
| Bant genişliği | Hattın taşıyabileceği en yüksek miktar | Mbps, Gbps
| Aktarım hızı (throughput) | Gerçekte taşınan miktar | Mbps, Gbps
| Gecikme (latency) | Verinin gidip gelme süresi | ms
| Jitter | Gecikmedeki dalgalanma | ms
| Paket kaybı | Yolda kaybolan paket oranı | %
### Boru benzetmesi nerede yanıltır?
Bant genişliği çoğu zaman su borusuna benzetilir: boru genişse çok su akar. Benzetme miktarı iyi anlatır ama süreyi anlatmaz. Borunun ucundan ilk damlanın gelmesi borunun **uzunluğuna** bağlıdır, genişliğine değil. Ağda da öyledir. Uydu internetinde hat 100 Mbps olabilir, ama sinyal 36.000 km yukarıdaki uyduya gidip indiği için gidiş dönüş 500 ms'yi geçer. Film izlersin, fakat çevrim içi oyun oynayamazsın.
Bir başka yanılgı, hızın her yerde aynı olduğudur. Aldığın hız, yol üzerindeki **en dar** halkanın hızıdır. Evdeki hat 1 Gbps olsa da karşı sunucu sana 20 Mbps ayırıyorsa 20 Mbps görürsün. Telefon Wi-Fi'da 80 Mbps alıyorsa hattın 1 Gbps olması o telefona bir şey katmaz.
### Bit ile bayt karışmasın
Hat hızı **bit** ile (Mb), dosya boyutu **bayt** ile (MB) yazılır. 1 bayt 8 bittir. 100 Mbps bir hat saniyede en fazla 12,5 MB indirir.
{{hiz}}
### Hangisi neyi bozar?
- Büyük dosya indirmede **bant genişliği** belirleyicidir.
- Oyunda ve uzak masaüstünde **gecikme** hissedilir.
- Sesli ve görüntülü görüşmeyi en çok **jitter** ve **paket kaybı** bozar.
- TCP kaybı fark edince yavaşlar. %1 kayıp bile uzun mesafede hızı ciddi düşürebilir.
### Half ve full duplex
**Half duplex** hatta aynı anda ya gönderir ya alırsın. **Full duplex** ikisini birden yapar. Bir ucu half, öbür ucu full kalan bağlantı çalışıyor gibi görünür ama çok yavaştır. Buna **duplex uyuşmazlığı** denir.
### Bant genişliği gecikme çarpımı (BDP)
Hatta aynı anda yolda olabilecek veri miktarıdır:
= BDP = bant genişliği × RTT
1 Gbps ve 100 ms için 1.000.000.000 × 0,1 = 100 Mbit = **12,5 MB**. TCP penceresi bundan küçükse hat boş kalır. Pencere 64 KB'ta kalırsa hız en fazla 65.535 × 8 / 0,1 = **5,2 Mbps** olur, hat 1 Gbps olsa bile. Uzak sunucuya "hız düşük" şikâyetinin klasik açıklaması budur. TCP'nin **pencere ölçekleme** seçeneği bunu çözer.
### Kuyruk ve kullanım oranı
Bir bağlantı dolmaya yaklaştıkça gecikme doğrusal değil, hızla artar. En basit kuyruk modelinde (M/M/1) ortalama bekleme 1 / (1 − ρ) ile büyür. ρ kullanım oranıdır. %50 dolulukta çarpan 2, %90'da 10, %99'da 100 olur. Bu yüzden hatlar genellikle %70–80 dolunca büyütülür.
### Doğru ölçüm nasıl yapılır?
Tek ölçüm ölçüm sayılmaz. Şu sırayla ilerle:
1. Bilgisayarı kabloyla modeme bağla, diğer cihazları kapat. Hız testini üç kez yap, ortancasını al.
2. Aynı testi Wi-Fi'da, modemin yanında ve sorunun yaşandığı yerde tekrarla.
3. Uzun süreli [[ping]] başlat ve o sırada büyük bir dosya indir. Ping süresi birkaç katına çıkıyorsa kuyruk doluyordur.
4. Günün farklı saatlerinde tekrarla. Yalnızca akşam yavaşlıyorsa sorun paylaşılan hattadır.
Yerel ağın kendi hızını ölçmek için internete çıkmana gerek yok. İki bilgisayar arasında **iperf3** kullanılır:
$ iperf3 -s
$ iperf3 -c 192.168.1.10 -t 30
$ iperf3 -c 192.168.1.10 -u -b 50M
İlk satır sunucu tarafında, ikincisi istemcide çalışır. Üçüncüsü UDP ile 50 Mbps gönderir, jitter ve kayıp oranını gösterir. Gigabit ağda ikinci komuttan 940 Mbps civarı beklenir.
### Kaybın türleri aynı değildir
%1 kayıp iki farklı şekilde gelebilir. **Rastgele kayıpta** her yüz paketten biri dağınık biçimde düşer, sebebi genellikle kötü kablo veya zayıf sinyaldir. **Patlamalı kayıpta** saniyelerce her şey yolundadır, sonra yarım saniye boyunca hiçbir paket geçmez. Sebebi çoğunlukla dolan kuyruk veya kısa kopmadır. Ses görüşmesinde rastgele kaybı kodlama gizleyebilir, patlamalı kaybı gizleyemez. Bu yüzden yalnızca yüzdeye değil, kaybın zamana dağılımına da bakılır.
### Çözümlü örnek: hangi hat yeter?
40 kişilik ofiste aynı anda 12 kişi görüntülü görüşme yapıyor, kişi başı 3 Mbps. 25 kişi web ve e-posta kullanıyor, kişi başı ortalama 1 Mbps. Gece yedeklemesi 5 saatte 200 GB taşımalı.
1. Gündüz: 12 × 3 + 25 × 1 = **61 Mbps**. Dolulukta %70 hedeflenirse 61 / 0,7 = **87 Mbps** gerekir.
2. Gece: 200 × 8.000 / (5 × 3.600) = **89 Mbps**.
3. İki değer birbirine yakın. **100 Mbps** alt sınırdır, büyüme için 200 Mbps istenir. Yedekleme **yükleme** yönünde olduğu için asimetrik hatta yükleme hızına ayrıca bakılır.
! Hız şikâyetinde ilk ölçümü Wi-Fi'da değil kabloda yap. Kabloda hız tamsa sorun operatörde değil, kablosuz tarafta demektir.
? 4 GB'lık dosya 80 Mbps hatta en az kaç saniyede iner? | 4 × 8.000 / 80 = 400 saniye, yani 6 dakika 40 saniye.
? Hız testi iyi, ama dosya indirirken görüşme bozuluyor. Neyden şüphelenirsin? | Kuyruğun dolmasından (bufferbloat). Yük altında ping ölçülür.

## Paket anahtarlama ve gecikme hesabı
İki farklı fikir vardır. **Devre anahtarlamada** (eski telefon ağı) görüşme boyunca hat sana ayrılır, konuşmasan da başkası kullanamaz. **Paket anahtarlamada** veri parçalara bölünür, hat o an ihtiyacı olana verilir. İnternet ikinciyi kullanır, çünkü bilgisayar trafiği kesik kesiktir.
### Neden paket, neden bütün dosya değil?
10 GB'lık bir dosyayı tek parça gönderdiğini düşün. 1 Gbps hatta 80 saniye boyunca hat yalnızca senindir, başkası tek harf bile gönderemez. Son bitte hata çıkarsa hepsini baştan yollaman gerekir. Dosyayı 1500 baytlık paketlere bölünce iki sorun birden çözülür: paketlerin arasına başkalarının paketleri girer ve hata olursa yalnızca bozulan parça yenilenir.
Peki paket ne kadar küçük olmalı? Çok küçük olursa başlıklar yer kaplar. 40 bayt başlık taşıyan 50 baytlık verinin %44'ü yüktür. Çok büyük olursa bekleme uzar. Yavaş hatlarda 1500 baytlık paketin önünde bekleyen ses paketi gecikir: 1 Mbps hatta tek paket 12 ms sürer. 1500 bayt, bu iki uç arasında yıllar içinde oturmuş bir orta yoldur.
### İstatistiksel çoğullama
1 Mbps gereken ama zamanın yalnızca %10'unda aktif olan kullanıcılar düşün. 1 Mbps'lik bir hattı devre anahtarlamayla bölmek istersen kişi başı 100 kbps'ten en fazla 10 kişi sığar. Paket anahtarlamada aynı hatta 35 kişi koysan bile aynı anda 10'dan fazlasının aktif olma olasılığı binde birin altındadır. Paylaşmak neredeyse bedavaya gelir.
### Dört gecikme
Bir paketin düğümde ve yolda harcadığı süre dört parçadır:
- **İşleme:** başlığa bakma, tablo arama. Mikrosaniyeler.
- **Kuyruk:** önündeki paketleri bekleme. Değişkendir, jitter'ın kaynağıdır.
- **İletim:** bütün bitleri hatta basma süresi.
- **Yayılma:** sinyalin mesafeyi alma süresi.
= iletim = L / R        yayılma = d / v
L paketin bit sayısı, R hat hızı, d mesafe, v yayılma hızıdır. Fiberde ve bakırda v yaklaşık **200.000 km/s** alınır, ışığın boşluktaki hızının üçte ikisi.
{{gecikme}}
### Çözümlü örnek
1500 baytlık paket, 100 Mbps hat, 2000 km.
1. İletim: 1500 × 8 / 100.000.000 = **0,12 ms**.
2. Yayılma: 2000 / 200.000 = **10 ms**.
3. Toplam tek yön: 10,12 ms.
Hattı 10 Gbps yapsan iletim 0,0012 ms'ye iner ama toplam 10,0012 ms kalır. **Hız artırmak mesafeyi kısaltmaz.** Öğrencilerin en çok karıştırdığı iki süre bunlardır.
### Sakla ve ilet (store-and-forward)
Router paketin tamamını almadan iletmeye başlamaz. Araya N hat girerse iletim süresi N kez ödenir: toplam iletim N × L / R. **Cut-through** switch ise yalnızca hedef adresi okuyup iletmeye başlar, gecikme düşer ama bozuk çerçeveyi de taşır.
### Çözümlü örnek: üç router üzerinden
Kaynak ile hedef arasında 3 router, yani 4 hat var. Her hat 100 Mbps ve 500 km. Paket 1500 bayt. Kuyruk boş, işleme ihmal ediliyor.
1. Bir hatta iletim: 12.000 / 100.000.000 = 0,12 ms.
2. Bir hatta yayılma: 500 / 200.000 = 2,5 ms.
3. Dört hat: 4 × (0,12 + 2,5) = **10,48 ms**.
Şimdi tek paket değil, arka arkaya **10 paket** gönderilsin. İlk paket 10,48 ms'de varır. Diğerleri boru hattı gibi peşinden gelir, her biri yalnızca 0,12 ms sonra. Toplam 10,48 + 9 × 0,12 = **11,56 ms**. On paket on kat sürmedi. Paket anahtarlamanın gücü buradadır.
### Kuyruk nasıl oluşur?
Kuyruk oluşması için hattın ortalamada dolu olması gerekmez. Trafik patlamalıdır: bir saniyenin ilk yüzde birinde 50 paket birden gelir, sonra sessizlik olur. Ortalama doluluk %30 iken bile o anda gelenler sıraya girer. Bu yüzden 5 dakikalık ortalama grafikler rahatlatıcı görünür, kullanıcı ise takılma yaşar.
**Trafik yoğunluğu** adı verilen oran durumu özetler:
= yoğunluk = L × a / R
L ortalama paket boyu (bit), a saniyede gelen paket sayısı, R hat hızıdır. Değer 1'e yaklaşırken bekleme hızla uzar, 1'i geçerse kuyruk sonsuza dek büyür ve paketler düşer. Örnek: saniyede 7.000 paket, 12.000 bit, 100 Mbps hat: 7.000 × 12.000 / 100.000.000 = **0,84**. Hat henüz taşmıyor ama bekleme belirgindir.
### Darboğaz hattı
Uçtan uca hız, yoldaki en yavaş hattın hızıyla sınırlıdır. 1 Gbps, 200 Mbps ve 10 Gbps hatlar arka arkaya geliyorsa en fazla 200 Mbps alırsın. O 200 Mbps'lik hattı 10 bağlantı paylaşıyorsa her birine yaklaşık 20 Mbps düşer. Yükseltme yaparken doğru hattı bulmak bu yüzden önemlidir: darboğaz olmayan hattı büyütmenin kullanıcıya faydası sıfırdır.
? 1000 km ve 1 Gbps hatta 1500 baytlık paketin toplam süresinin ne kadarı iletimdir? | Yayılma 5 ms, iletim 0,012 ms. Toplamın yaklaşık %0,24'ü.
? Trafik yoğunluğu 1,1 ise ne olur? | Gelen, gidenden fazladır. Kuyruk dolana kadar büyür, sonra paketler düşer.

## Standartlar ve RFC okumak
Bir ağ mühendisinin son sözü blog yazısı değil, standarttır. Kimin neyi belirlediğini bilmek doğru belgeyi bulmanı sağlar.
| Kurum | Neyi belirler? | Örnek
| IETF | İnternet protokolleri | RFC 9293 (TCP)
| IEEE 802 | Yerel ağlar | 802.3 Ethernet, 802.11 Wi-Fi
| ITU-T | Telekom ve fiber | G.652 (tek modlu fiber), G.984 (GPON)
| ISO/IEC | Genel standartlar | 11801 yapısal kablolama, 7498 OSI
| TIA | Kablolama (ABD) | TIA-568, TIA-942
| IANA | Numara dağıtımı | Port numaraları, IP blokları
| RIPE NCC | Avrupa'nın IP kayıtları | Türkiye'deki IP ve AS numaraları
### Bir standart nasıl doğar?
Bir fikir, internet dünyasında önce **taslak** (Internet-Draft) olarak yayımlanır. Herkes okuyup eleştirebilir. Çalışma grubu tartışır, düzeltir, en az iki bağımsız uygulamanın birbiriyle konuşabildiğini görmek ister. Uzlaşma sağlanınca belge numara alır ve **RFC** olur. Numara bir daha değişmez, belge de değişmez. Hata çıkarsa **errata** listesine yazılır, büyük değişiklik gerekiyorsa yeni numarayla yeni belge çıkar. Bu yüzden aynı protokolün birkaç RFC'si olabilir ve hangisinin geçerli olduğuna bakmak gerekir.
Bu kültürü anlatan ünlü bir cümle vardır: krallara, başkanlara ve oylamaya değil, kaba uzlaşmaya ve çalışan koda inanılır. Yani bir önerinin değeri kimin yazdığıyla değil, çalışıp çalışmadığıyla ölçülür.
### RFC nasıl okunur?
- Üstteki **Obsoletes** satırına bak. TCP için RFC 793 değil, onu değiştiren **RFC 9293** geçerlidir.
- **MUST, SHOULD, MAY** kelimeleri RFC 2119'da tanımlıdır. MUST zorunlu, SHOULD güçlü öneri, MAY isteğe bağlıdır.
- **Status** önemlidir: Internet Standard, Proposed Standard, Informational, Experimental farklı ağırlıktadır.
- Başlık çizimlerinde her satır 32 bittir. Başlıkları okumayı 3. bölümde ayrıca göreceksin.
### Kendi laboratuvarın
Okuduğunu denemeden öğrenemezsin. Ücretsiz araçlar:
- **Paket simülatörleri:** hazır cihazlarla çalışan simülatör, başlangıç için yeterli.
- **GNS3 ve EVE-NG:** gerçek işletim sistemi görüntülerini çalıştırır.
- **containerlab ve FRRouting:** kapsayıcılarla hafif, gerçek protokol yığını.
- **Mininet:** SDN ve araştırma için.
- **Wireshark:** hepsinde paketleri görmen için.
### Uyumluluk neden bu kadar önemli?
Bir üreticinin switch'ini başka bir üreticinin router'ına takabilmen standartlar sayesindedir. Üreticiler bazen standarttan önce kendi çözümlerini çıkarır. Bunlar iyi çalışabilir ama seni o üreticiye bağlar. Karar verirken şu soru sorulur: beş yıl sonra farklı bir marka almak istersem bu özellik ne olacak? Standart protokolü (örneğin VRRP, LACP, OSPF) seçmek, bugün küçük bir kolaylıktan vazgeçip yarının özgürlüğünü almaktır.
### Yedi basit laboratuvar
Aşağıdaki sırayı bitiren biri, anlatılanların çoğunu elleriyle yapmış olur. Her biri bir iki saat sürer.
1. İki bilgisayar ve bir switch: IP ver, ping at, ARP tablosuna bak.
2. Aynı switch'te iki VLAN: haberleşemediklerini gör.
3. Router ekle, VLAN'lar arası geçişi kur.
4. İki switch arasında trunk aç, native VLAN'ı bilerek yanlış ayarla ve uyarıyı oku.
5. Üç switch'i halka yap, STP'nin hangi portu beklettiğini bul, bir kabloyu çek.
6. Üç router'da OSPF kur, bir hattın maliyetini değiştirip yolun kaydığını izle.
7. DHCP ve DNS sunucusu ekle, sonra birini durdurup belirtileri not et.
Kurulumdan çok **bozmak** öğretir. Her laboratuvarda bir şeyi bilerek boz, belirtisini yaz, sonra düzelt. Sahada karşılaşacağın şey çalışan ağ değil, bozuk ağdır.
### Not tutma alışkanlığı
İyi mühendisin defteri olur. Her arızadan sonra üç satır yaz: belirti neydi, sebep neydi, nasıl anladım? Altı ay sonra benzer bir belirtiyle karşılaştığında bu üç satır saatler kazandırır. Komut çıktılarını da sakla. Sağlıklı hâldeki çıktı elinde yoksa, bozuk hâldekinin nesinin bozuk olduğunu göremezsin.
! Mülakatta "bunu nereden biliyorsun?" sorusuna RFC veya üretici belgesiyle cevap vermek seni öne çıkarır.
? Bir RFC'nin üstünde "Obsoleted by" satırı görürsen ne yaparsın? | Orada yazan yeni numaralı belgeye geçersin. Elindeki artık geçerli değildir.
? "SHOULD" ile yazılmış bir kurala uymamak hata mıdır? | Kesin hata değildir ama geçerli bir sebebin olmalı ve sonuçlarını bilmelisin.

# kablo | Kablo ve fiziksel katman

## Bakır kablo ve kategoriler
Ağ kablosunda sekiz damar vardır ve ikişer ikişer birbirine sarılmıştır. Sarım süs değildir: iki damar aynı gürültüyü alır, alıcı aradaki farka baktığı için gürültü birbirini götürür. Çiftler farklı sıklıkta sarılır, böylece birbirlerini de az etkilerler.
[foto:mavi|Cat5e ara kabloların switch portlarına takılışı. Kılıfın üstünde kategori ve standart yazar.]
| Kategori | Yaygın hız | Mesafe
| Cat5e | 1 Gbps | 100 m
| Cat6 | 1 Gbps | 100 m
| Cat6 | 10 Gbps | En fazla 55 m
| Cat6A | 10 Gbps | 100 m
| Cat8 | 25 / 40 Gbps | 30 m
### Bükümün arkasındaki fizik
Tek bir tel, etrafındaki her şeyden etkilenen bir antendir. Yanından geçen elektrik kablosu, floresan lamba, asansör motoru üzerine gürültü bindirir. Ağ kablosunda sinyal tek tel yerine **iki telin farkı** olarak gönderilir: birinde +1 volt varsa diğerinde −1 volt vardır. Alıcı ikisini birbirinden çıkarır ve 2 volt okur. Dışarıdan gelen gürültü iki tele de neredeyse aynı miktarda biner, örneğin ikisine de +0,3. Fark alınınca 1,3 − (−0,7) = 2 yine çıkar, gürültü kaybolur. Buna **diferansiyel iletim** denir.
Gürültünün iki tele eşit binmesi için tellerin gürültü kaynağına ortalama aynı uzaklıkta olması gerekir. Büküm bunu sağlar: tellerin yeri her santimetrede değişir. Bükümü açtığın yerde bu eşitlik bozulur ve gürültü kalıcı olur. "Ucu fazla açma" uyarısının sebebi budur.
### 100 metre nereden geliyor?
Toplam 100 metrelik kanal şöyle paylaşılır: duvar içindeki sabit kablo en fazla **90 m**, iki uçtaki ara kablolar toplam **10 m**. Daha uzağa gitmek için araya switch koyulur veya fibere geçilir.
### Ekranlama harfleri
- **U/UTP:** ekransız. Ofislerin çoğunda bu kullanılır.
- **F/UTP:** bütün çiftlerin dışında tek folyo vardır.
- **S/FTP:** her çiftte folyo, dışta örgü vardır.
Ekranlı kablonun faydası olması için konnektör ve kabin tarafında **topraklanması** gerekir. Topraklanmamış ekran, anten gibi davranıp gürültüyü artırabilir.
### Neyi ölçüyoruz?
Kablo sertifikasında şu değerler geçer:
- **Zayıflama (insertion loss):** sinyalin yolda kaybettiği güç. Frekans ve mesafeyle artar.
- **NEXT:** yakın uçta, komşu çiftten sızan gürültü. Fazla açılan çift bunu bozar.
- **Return loss:** empedans uyumsuzluğundan geri yansıyan sinyal. Ezik ve kötü ek yansıma yapar.
- **ACR-F ve PSNEXT:** uzak uç sızıntısı ve bütün çiftlerin toplam etkisi.
- **Alien crosstalk:** komşu kablodan gelen gürültü. 10GBASE-T'de belirleyicidir, Cat6'nın 55 metrede kalmasının sebebi budur.
Çift bükümlü kablonun karakteristik empedansı **100 ohm**'dur. Bant genişliği Cat5e'de 100 MHz, Cat6'da 250 MHz, Cat6A'da 500 MHz, Cat8'de 2000 MHz'dir. MHz ile Mbps aynı şey değildir: hız, kodlamaya da bağlıdır.
### Kablo seçimi: gerçek bir karar
Yeni bir ofis kurulduğunu düşün. Cat6 ile Cat6A arasında metre başına küçük bir fark vardır. İşçilik ise ikisinde de aynıdır ve toplam maliyetin büyük kısmını oluşturur. Duvarın içindeki kabloyu 15 yıl değiştirmeyeceksin. Bu sürede erişim noktaları 2,5 ve 5 Gbps isteyecek, PoE gücü artacak. Cat6A'nın kalın damarı daha az ısınır. Bu yüzden yeni kurulumlarda sabit kabloda üst kategoriyi seçmek çoğu zaman mantıklıdır. Eski binada tek bir prizi değiştirirken aynı mantık geçerli değildir.
**2.5GBASE-T** ve **5GBASE-T** standartları, eski kabloyu değiştirmeden hız kazanmak için çıktı. Cat5e kabloda 2,5 Gbps, Cat6 kabloda 5 Gbps 100 metreye kadar hedeflenir. Hızlı erişim noktalarını eski kablolamaya bağlamanın pratik yolu budur.
### CCA kabloya dikkat
Ucuz kabloların bir kısmı **CCA**'dır: bakır kaplı alüminyum. Dışarıdan bakır gibi görünür ama direnci belirgin biçimde yüksektir. Uzun mesafede hata üretir, PoE taşırken ısınır, kırılgandır ve standartlara uymaz. Anlamak için ucunu kazı, gümüş renk çıkıyorsa alüminyumdur. Kutunun beklenenden hafif olması da ipucudur.
### Döşeme kuralları
- Çekerken en fazla yaklaşık **110 newton** (11 kg) kuvvet uygula. Fazlası bükümü açar.
- Demetleri plastik kelepçeyle boğma. Cırt bant kullan, kablo elle dönebilsin.
- Elektrik hattına paralel gidiyorsan arada en az 20–30 cm bırak veya metal bölmeli kanal kullan.
- Her prize fazladan kablo payı bırak: kabin tarafında 1–2 metre, priz tarafında 20–30 cm.
- Asma tavan havalandırma boşluğuysa **LSZH** (yangında az duman çıkaran) kılıf iste.
! Kabloyu çekmeden önce iki ucunu da etiketle. Yirmi kablo çekildikten sonra hangisinin hangisi olduğunu bulmak, etiketlemekten on kat uzun sürer.
! Ağ kablosunu elektrik kablosuyla aynı kanaldan uzun mesafe götürme. Kesişmek zorundaysa dik açıyla kesiştir. Bükerken de kablo çapının en az dört katı yarıçap bırak.
? Gürültü iki tele eşit binerse alıcı ne görür? | Fark alındığı için gürültüyü görmez, yalnızca sinyali okur.
? 90 metrelik sabit kablonun iki ucuna 10'ar metre ara kablo takılırsa ne olur? | Toplam 110 metre olur, 100 metrelik kanal sınırı aşılır. Çalışabilir ama hata üretmesi beklenir.

## T568A, T568B ve krimpleme
Sekiz damarın konnektöre giriş sırası iki standartla belirlenir. İkisi de aynı performansı verir. Önemli olan kablonun **iki ucunda aynı** sıranın kullanılmasıdır. Türkiye'de sahada çoğunlukla T568B görürsün.
[foto:gri|Hazır yapılmış RJ45 uç. Şeffaf gövdenin içinde renkli damarların sırası görülür.]
{{pin}}
İki sıranın tek farkı turuncu ve yeşil çiftin yer değiştirmesidir. Bir uç A, öbür uç B yapılırsa **çapraz (cross) kablo** olur. Eskiden iki switch'i bağlamak için gerekliydi. Bugünkü cihazlarda **Auto MDI-X** bunu kendiliğinden çözer.
### Sıralama neden bu kadar garip?
T568B'de turuncu çift 1 ve 2'de, mavi çift 4 ve 5'te yan yanadır. Ama yeşil çift 3 ve 6'ya bölünmüştür. Bu düzen telefon günlerinden kalmıştır. Eski telefon prizinde tek hat ortadaki iki pini, yani 4 ve 5'i kullanırdı. İkinci hat onun iki yanındaki 3 ve 6'yı alırdı. Ağ kablosu aynı prizlere uyumlu kalsın diye bu yerleşim korundu.
Bölünmüş çift bir tuzak doğurur. Renk sırasını önemsemeyip "iki uç aynı olsun yeter" diyerek beyaz-turuncu, turuncu, beyaz-yeşil, yeşil, beyaz-mavi, mavi diye dizersen, 3 ve 6 numaralı pinler farklı çiftlerden gelir. Buna **ayrık çift** (split pair) denir. Basit test cihazı sekiz ışığı da yakar, çünkü bağlantılar uçtan uca doğrudur. Fakat sinyal bükülmemiş iki telden gider, parazit artar ve hız düşer. Yalnızca NEXT ölçen cihaz bunu yakalar.
### Hangi damar ne taşır?
10 ve 100 Mbps yalnızca **1, 2, 3 ve 6** numaralı pinleri kullanır. Gigabit ve üstü **dört çiftin tamamını** kullanır. Bu yüzden 4, 5, 7 veya 8'den biri kopuk olan kablo çalışır ama bağlantı 1000 yerine 100 Mbps'te kalır.
### Krimpleme adımları
1. Dış kılıfı yaklaşık 3 cm soy, damarları çizmediğine bak.
2. Çiftleri aç, sıraya diz, düzelt ve hepsini aynı boyda kes.
3. Sırayı bozmadan konnektöre sür. Damar uçları en sona dayanmalı.
4. Dış kılıf konnektörün içine girmeli, tırnak kılıfı sıkmalı.
5. Pense ile sık, sonra mutlaka test cihazıyla ölç.
### Gigabit dört çiftte nasıl iki yönlü çalışır?
1000BASE-T dört çifti aynı anda **iki yönde** kullanır. Her çift 125 milyon sembol/s taşır ve **PAM-5** ile sembol başına 2 bit yararlı veri gönderilir: 4 × 125 × 2 = **1000 Mbps**. Alıcı, kendi gönderdiği sinyali gelenden çıkarır. Buna **hibrit ve yankı giderme** denir. 100BASE-TX ise bir çiftle gönderir, bir çiftle alır, bu yüzden iki çift yeter.
### Otomatik anlaşma
Cihazlar bağlanırken hız ve duplex özelliklerini **FLP** darbeleriyle birbirine bildirir, ortak en iyi değeri seçer. Bir uçta sabit 100/full yazıp öbür ucu otomatik bırakırsan otomatik uç duplex bilgisini alamaz ve **half** seçer. Duplex uyuşmazlığının klasik sebebi budur. Gigabitte otomatik anlaşma zorunludur.
### Üç kablo türü
| Kablo | Uçlar | Kullanımı
| Düz | B – B veya A – A | Bugün neredeyse her yer
| Çapraz | A – B | Eski cihazlarda aynı tür iki cihaz
| Konsol (rollover) | 1–8, 2–7, 3–6... ters | Cihazın yönetim portu
Yeni cihazlarda konsol için çoğunlukla **USB** bağlantısı da bulunur. Yine de sahada çantada bir konsol kablosu ve USB seri dönüştürücü taşımak gerekir. Ağ ayarı bozulmuş cihaza uzaktan ulaşamazsın, tek yol konsoldur. Ayarlar genellikle 9600 baud, 8 veri biti, parite yok, 1 dur bitidir.
### Konnektör ile kablo uyumu
Her RJ45 her kabloya uymaz. **Tek damarlı** (solid) kablonun içindeki tel kalın ve serttir, duvar içinde kullanılır. **Çok telli** (stranded) kablo yumuşaktır, ara kabloda kullanılır. Konnektörün bıçakları bu iki tür için farklı yapılır. Tek damarlı kabloya çok telli konnektörü takarsan başta çalışır, birkaç ay sonra sıcaklık değişimiyle temas gevşer. Cat6 ve üstünde damar kalınlaştığı için konnektörün deliği de büyük olmalıdır.
Bu sebeple doğru uygulama şudur: sabit kabloyu krimpleme, **priz ve patch panele** çak. Ara kabloyu ise fabrika yapımı al. Elde krimplenmiş ara kablo, kabinlerdeki aralıklı arızaların başlıca kaynağıdır.
### Prize çakma
1. Kılıfı 3–4 cm soy, çiftleri açmadan modülün üstündeki renk etiketine yaklaştır.
2. Modülün yanında A ve B için iki ayrı renk dizisi yazar. Binada hangisi kullanılıyorsa onu izle.
3. Her çifti yuvasına oturt, **punch-down** aletiyle bastır. Aletin kesen tarafı dışa baksın.
4. Çiftin bükümünü yuvaya kadar koru.
5. Kapağı kapat, kabloyu arkadan sabitle, iki ucu ölç, etiketle.
! Çiftin açık kalan kısmı 13 mm'yi geçmesin. Fazla açılan çift basit testten geçer ama gigabitte hata üretir. "Işık yanıyor ama yavaş" arızasının sık görülen sebebidir.
? Test cihazında sekiz ışık da yanıyor ama bağlantı gigabitte hata veriyor. Ne olabilir? | Ayrık çift veya fazla açılmış büküm. Basit cihaz bunları göstermez.
? 3 ve 6 numaralı pinler neden aynı çiftten gelmeli? | O iki pin tek bir sinyalin iki yarısını taşır. Aynı çiftte olmazsa gürültü birbirini götürmez.

## Fiber optik
Fiberde veri, cam bir çekirdeğin içinde ışıkla taşınır. Elektrik taşımadığı için gürültüden ve yıldırımdan etkilenmez, çok daha uzağa gider.
[foto:fiber|Fiber iletim cihazı. Sarı kablolar tek modlu, yeşil konnektörler açılı (APC) uçludur.]
{{fiber}}
| Özellik | Tek modlu (SM) | Çok modlu (MM)
| Çekirdek | Yaklaşık 9 mikron | 50 mikron (eskisi 62,5)
| Işık kaynağı | Lazer | VCSEL veya LED
| Dalga boyu | 1310 ve 1550 nm | 850 nm
| Mesafe | Kilometrelerce | Yüzlerce metre
| Yaygın kılıf rengi | Sarı | Turkuaz (OM3, OM4), turuncu (OM1, OM2)
| Yeri | Operatör, bina arası | Veri merkezi, bina içi
### Fiberin içinde neler var?
Bir fiber teli dışarıdan içeriye doğru katmanlıdır. En içte **çekirdek** vardır, ışık burada gider. Onu saran cama **kılıf** (cladding) denir, toplam çap 125 mikron, yani saç teli kadardır. Üstünde 250 mikronluk koruyucu kaplama, onun üstünde renkli tampon, dayanım için aramid lifler ve dış kılıf bulunur. Cam sanıldığından esnektir ama keskin bükülmeyi sevmez.
Ağır bükülmede ışığın bir kısmı kılıfa kaçar. Buna **makro bükülme** denir. Kelepçeyle sıkıştırılan fiberde ise gözle görülmeyen küçük ezilmeler olur, ona **mikro bükülme** denir. İkisi de 1550 nm'de 1310 nm'den daha çok kayıp yapar. Aynı hattı iki dalga boyunda ölçüp aradaki farka bakmak, sorunun bükülme mi yoksa ek mi olduğunu ayırmanın pratik yoludur.
### Konnektörler
- **LC:** küçük, SFP modüllerde en yaygını.
- **SC:** kare ve itmeli. Evlerdeki fiber prizinde görürsün.
- **MPO/MTP:** tek konnektörde 12 veya daha çok fiber. Veri merkezinde 40G ve üstünde kullanılır.
Uç cilası da önemlidir. **UPC mavi**, **APC yeşildir**. APC'nin ucu 8 derece eğiktir. İkisini birbirine takmak hem yüksek kayıp yapar hem de uçları bozar.
### Eve gelen fiber: GPON
Santraldeki **OLT**, tek fiberi pasif ayırıcılarla (splitter) genellikle 32 veya 64 eve böler. Evdeki uç cihaz **ONT**'dir. İndirme 1490 nm, yükleme 1310 nm dalga boyundadır. Böylece ikisi aynı fiberden aynı anda geçer.
### Güç ölçümü
Alınan ışık **dBm** ile ölçülür ve eksi değerdir. Sıfıra yakın olan daha güçlüdür: −18 dBm, −27 dBm'den iyidir. Her 3 dB kayıp gücü yarıya indirir.
### Işık neden içeride kalıyor?
Çekirdeğin kırılma indisi (n1) kılıfınkinden (n2) biraz büyüktür. Işık sınıra yeterince eğik gelirse tamamı geri yansır: **tam iç yansıma**. Fibere hangi açıya kadar ışık girebileceğini **sayısal açıklık** söyler:
= NA = √(n1² − n2²)
### Zayıflama ve yayılma
| Etki | Anlamı | Sınırladığı
| Zayıflama | dB/km olarak güç kaybı. 1310 nm'de ~0,35, 1550 nm'de ~0,2 | Mesafe
| Modal yayılma | Işığın farklı yollardan farklı sürede gelmesi | Çok modluda hız × mesafe
| Kromatik yayılma | Dalga boylarının farklı hızda gitmesi | Tek modluda yüksek hız
### WDM
Tek fiberden farklı renklerde ışıkla birçok kanal taşınır. **CWDM** 20 nm aralıklı 18 kanala kadar, **DWDM** 0,8 nm (100 GHz) veya daha dar aralıkla 80 ve üstü kanal taşır. Denizaltı ve şehirlerarası hatların terabitlere çıkması böyle olur. **EDFA** yükselteçler 1550 nm bandını ışığı elektriğe çevirmeden güçlendirir.
### Link bütçesi
= alınan güç = verici gücü − (fiber kaybı + ek kaybı + konnektör kaybı)
Örnek: verici −3 dBm, 20 km × 0,35 = 7 dB, 4 füzyon ek × 0,1 = 0,4 dB, 2 konnektör × 0,5 = 1 dB. Alınan −3 − 8,4 = **−11,4 dBm**. Alıcı hassasiyeti −20 dBm ise **8,6 dB** pay kalır. En az 3 dB pay bırakmak yaygın kuraldır.
### Temizlik gerçekten şart mı?
Tek modlu fiberin çekirdeği 9 mikrondur. Bir toz tanesi 5–10 mikron olabilir. Yani çıplak gözle görmediğin tek toz, ışığın yolunu tamamen kapatabilir. Daha kötüsü, kirli iki uç birbirine bastırılınca toz cama gömülür ve iki ucu da kalıcı olarak çizer. Bu yüzden kural şudur: **bak, temizle, tekrar bak, sonra tak**. Fiber mikroskobu olmadan yapılan temizlik tahminden ibarettir. Kapağı çıkarılmış konnektörü masaya bırakmak, yarım saat sonra arıza aramak demektir.
### Ek yapmanın iki yolu
| | Füzyon ek | Mekanik ek
| Yöntem | İki uç elektrik arkıyla kaynatılır | İki uç jelli yuvada hizalanır
| Kayıp | Yaklaşık 0,02–0,1 dB | Yaklaşık 0,2–0,5 dB
| Yansıma | Yok denecek kadar az | Az miktarda var
| Cihaz | Pahalı, özel makine | Basit, elde taşınır
| Yeri | Kalıcı hatlar | Acil onarım
Ekin iyi çıkması makineden çok **kesime** bağlıdır. Uç, 90 dereceden en fazla bir derece sapmalıdır. Eğri kesilmiş ucu en pahalı makine bile düzeltemez.
### Çözümlü örnek: GPON hattı
Santraldeki OLT +3 dBm veriyor. Hat 8 km, 1490 nm'de kayıp 0,25 dB/km. Yolda 1:32 ayırıcı (17,5 dB), 6 füzyon ek (0,1 dB) ve 4 konnektör (0,5 dB) var.
1. Fiber: 8 × 0,25 = 2 dB
2. Ayırıcı: 17,5 dB
3. Ekler: 6 × 0,1 = 0,6 dB
4. Konnektörler: 4 × 0,5 = 2 dB
5. Toplam kayıp: **22,1 dB**. Alınan güç: 3 − 22,1 = **−19,1 dBm**.
ONT'nin alt sınırı −27 dBm ise 7,9 dB pay vardır, hat sağlıklıdır. Aynı evde bir gün −26 dBm ölçersen, 7 dB'lik fazladan kayıp bir yerde kirli uç veya ezik kablo olduğunu söyler. Dikkat et, ayırıcı tek başına kaybın büyük kısmını yapar. 1:64'e geçmek yaklaşık 3,5 dB daha götürür.
### Fazla güç de zararlıdır
40 km için üretilmiş modülü 2 metrelik ara kabloyla karşısına bağlarsan alıcı kör olabilir, hatta bozulur. Uzun menzilli modüllerin etiketinde en yüksek alım gücü yazar. Kısa mesafede kullanman gerekiyorsa araya **optik zayıflatıcı** konur.
! Fiber ucuna asla gözle bakma, ışık görünmez ama göze zarar verir. Takmadan önce ucu temizle. Fiber arızalarının büyük kısmı kirli uçtan veya fazla bükülmüş kablodan çıkar.
? −20 dBm ile −23 dBm arasındaki fark güç olarak ne demektir? | 3 dB, yani ikincisi birincinin yarısı kadar güçtedir.
? 1550 nm'de kayıp yüksek, 1310 nm'de normal çıkıyor. Ne düşünürsün? | Fazla bükülme. Uzun dalga boyu bükülmeye daha duyarlıdır.

## PoE: kablodan güç vermek
**Power over Ethernet**, kamera, IP telefon ve erişim noktası gibi cihazları ağ kablosundan besler. Cihazın yanına priz çekmek gerekmez. Gücü veren tarafa **PSE** (switch veya enjektör), alan tarafa **PD** denir.
| Standart | Bilinen adı | Portta verilen | Cihaza ulaşan
| 802.3af | PoE | 15,4 W | 12,95 W
| 802.3at | PoE+ | 30 W | 25,5 W
| 802.3bt Tip 3 | PoE++ | 60 W | 51 W
| 802.3bt Tip 4 | PoE++ | 90 W | 71,3 W
Aradaki fark kabloda ısı olarak kaybolur. Kablo uzadıkça ve damar inceldikçe kayıp artar.
### Neden ağ kablosundan elektrik?
Bir kamerayı tavana astığını düşün. Yanına priz çekmek için elektrikçi, kanal ve izin gerekir. Ağ kablosu ise zaten gidecektir. Gücü de oradan vermek kurulumu yarı yarıya kolaylaştırır. Bunun daha az konuşulan bir faydası daha vardır: bütün cihazların gücü switch'ten geldiği için kabindeki **tek bir UPS**, elektrik kesildiğinde bütün kameraları, telefonları ve erişim noktalarını ayakta tutar. Ayrıca kilitlenen bir kamerayı merdiven çıkmadan, portun gücünü kapatıp açarak yeniden başlatabilirsin.
$ show power inline
$ interface g0/7
$  power inline never
$  power inline auto
### Cihazı yakmaz mı?
Standart PoE'de switch önce karşı tarafı yoklar. PoE destekleyen bir cihaz algılamazsa güç vermez. **Pasif PoE** ise yoklamadan sürekli gerilim basar ve yanlış cihaza takılırsa zarar verebilir. Kutunun üzerinde "802.3af/at" yazıp yazmadığına bak.
### Güç bütçesi
Switch'in toplam verebileceği güç sınırlıdır. 24 portlu ve 190 W bütçeli bir switch her porta 30 W veremez. Hesabı şöyle yap: 12 kamera × 10 W = 120 W, 3 erişim noktası × 20 W = 60 W, toplam 180 W. Bütçe ucu ucuna yetiyor, büyümeye yer kalmıyor.
### Sınıflandırma nasıl olur?
802.3af/at'de switch önce 2,8–10 V arası küçük bir gerilimle karşıda **25 kΩ** imza direnci arar. Bulursa 15,5–20,5 V ile cihazın sınıfını okur, ancak ondan sonra yaklaşık 48 V verir. Bu yüzden standart PoE normal bilgisayarın ağ kartını yakmaz.
### Kabloda kaybın hesabı
30 W'lık bir portta gerilim 50 V, akım 0,6 A olsun. 100 metre Cat5e'de iki çift üzerinden döngü direnci yaklaşık 12,5 ohm'dur:
= kayıp = I² × R = 0,6² × 12,5 = 4,5 W
Standarttaki 30 W ile 25,5 W arasındaki fark tam olarak budur. 802.3bt dört çifti birden kullanır, direnç yarıya iner. Demet hâlinde çok sayıda PoE kablosu ısınır. Isınan bakırın direnci artar, bu yüzden büyük demetlerde kategori yükseltilir veya demet küçültülür.
### Güç hangi damarlardan gider?
Güç, veriyle aynı damarlardan geçebilir. Veri iki telin farkında, güç ise iki **çiftin** arasındaki doğru gerilimdedir. Trafo ikisini ayırır, birbirine karışmazlar. **A yönteminde** güç 1-2 ve 3-6 çiftlerinden, **B yönteminde** 4-5 ve 7-8 çiftlerinden gider. Standart cihaz ikisini de kabul etmek zorundadır. 802.3bt dört çiftin hepsini kullanır, akım bölündüğü için kayıp azalır.
### Çözümlü örnek: switch seçimi
Bir depoya 16 kamera (gündüz 7 W, gece kızılötesiyle 12 W), 4 erişim noktası (22 W) ve 10 IP telefon (6 W) kurulacak.
1. En kötü durum gecedir: 16 × 12 = 192 W.
2. Erişim noktaları: 4 × 22 = 88 W.
3. Telefonlar: 10 × 6 = 60 W.
4. Toplam **340 W**. %20 büyüme payıyla **408 W**.
30 port gerekiyor. 48 portlu, 370 W bütçeli bir model bugün yeter ama pay bırakmaz. 740 W bütçeli model veya iki ayrı 24 portlu switch daha doğrudur. İki switch seçersen kameraları ikisine dağıt: biri bozulursa her bölgenin yarısı görmeye devam eder.
Bir de şunu hesaba kat: erişim noktası 25,5 W'tan fazla istiyorsa 802.3at yetmez, 802.3bt gerekir. Yetersiz güç verilen erişim noktası çoğu zaman kapanmaz, anten sayısını azaltarak **yarım güçte** çalışır. Kullanıcı "Wi-Fi yavaş" der, kimse PoE'ye bakmaz.
### UPS süresi
Kabindeki toplam yük 500 W, UPS bataryası 1000 Wh olsun. Dönüştürme kaybı nedeniyle verimi %90 alınır:
= süre = 1000 × 0,9 / 500 = 1,8 saat
Batarya yaşlandıkça süre kısalır. Üç yılı geçmiş bataryada kâğıt üstündeki sürenin yarısını beklemek gerçekçidir. UPS'i yılda en az bir kez yük altında dene.
! Kamera gündüz çalışıp gece kapanıyorsa kızılötesi ışıkları açılınca gücü yetmiyor olabilir. Önce PoE bütçesine ve kablo uzunluğuna bak.
? 24 portlu switch'in PoE bütçesi 195 W. Her porta 15,4 W verebilir mi? | Hayır. 24 × 15,4 = 369,6 W gerekir. Aynı anda en fazla 12 port tam güç alabilir.
? Erişim noktası çalışıyor ama beklenenden yavaş. PoE bununla ilgili olabilir mi? | Evet. Yetersiz güçte bazı radyoları veya antenleri kapatıp çalışmaya devam edebilir.

## Fiziksel arızalar
Ağ sorunlarının önemli bir kısmı en alt katmandadır. Yazılıma bakmadan önce burayı elemek zaman kazandırır.
| Belirti | Akla gelen sebep
| Işık hiç yanmıyor | Kablo kopuk, port kapalı, karşı cihaz kapalı
| Bağlantı 100 Mbps'te kalıyor | Dört çiftten biri kopuk veya temassız
| Sık sık kopup geliyor | Gevşek konnektör, ezilmiş kablo, arızalı SFP
| CRC hatası artıyor | Gürültü, kötü krimp, fazla uzun kablo
| Çok yavaş ama bağlı | Duplex uyuşmazlığı, CRC hatası
| Fiberde ışık yok | Uçlar ters (TX-RX), kirli uç, yanlış SFP
### Düşünme sırası
Fiziksel arıza ararken amaç, sorunu en az adımda yarıya bölmektir. Bilgisayar, ara kablo, priz, duvar kablosu, patch panel, ara kablo, switch portu: zincirde yedi halka vardır. Baştan sırayla gitmek yerine ortadan başla. Prize kendi dizüstünü ve çalıştığını bildiğin kabloyu tak. Bağlantı geliyorsa sorun kullanıcı tarafındadır, gelmiyorsa duvar veya kabin tarafındadır. Tek hareketle halkaların yarısını elemiş olursun. Buna **ikiye bölme** yöntemi denir.
### Test araçları
- **Kablo test cihazı:** sıra, kopukluk ve kısa devreyi gösterir.
- **Sertifikasyon cihazı:** kablonun Cat6A gibi bir kategoriyi gerçekten sağlayıp sağlamadığını ölçer.
- **Ton üretici ve prob:** onlarca kablonun içinden aradığını buldurur.
- **Optik güç ölçer:** gelen ışığı dBm olarak gösterir.
- **OTDR:** fiberde kopuğun kaçıncı metrede olduğunu bulur.
### Switch'te bakılacak yer
$ show interfaces status
$ show interfaces gigabitEthernet 0/1
İkinci çıktıda **CRC**, **input errors** ve **collisions** sayaçlarına bak. Bir kez okuyup geçme. Sayacı sıfırla, birkaç dakika bekle, artıyor mu diye tekrar bak.
$ clear counters gigabitEthernet 0/1
### Hata oranını yorumlamak
**BER** (bit hata oranı) bakır Ethernet için en kötü 10⁻¹⁰, fiber için 10⁻¹² düzeyinde hedeflenir. Hatalı tek bit bütün çerçeveyi düşürür:
= çerçeve kayıp olasılığı ≈ BER × çerçevedeki bit sayısı
BER 10⁻⁶ ise 1500 baytlık çerçevede 12.000 × 10⁻⁶ = **%1,2** kayıp olur ve TCP hızı çöker. "Az hata var, önemli değil" denmez.
### OTDR izi okumak
OTDR fibere darbe gönderir, geri saçılan ışığı zamana göre çizer. Zaman mesafeye çevrilir.
- **Düz eğim:** fiberin kendi kaybı.
- **Küçük ani düşüş, tepe yok:** füzyon ek veya bükülme. 1550 nm'de 1310'dan belirgin fazlaysa büyük ihtimalle bükülmedir.
- **Tepe ve düşüş:** konnektör veya mekanik ek, yansıma var.
- **Büyük tepe, sonrası gürültü:** fiberin sonu veya kopuk.
Cihaza yakın ilk metreler **ölü bölge** yüzünden görünmez. Bunun için ölçüm öncesi birkaç yüz metrelik başlatma fiberi takılır.
### Aralıklı arıza en zorudur
Hiç çalışmayan kablo kolaydır. Zor olan "günde üç kez, birkaç saniye kopuyor" arızasıdır. Bunun için örüntü aranır:
- **Belirli saatte mi?** O saatte çalışan makine, klima, asansör veya temizlik var mı?
- **Sıcaklıkla mı ilgili?** Öğleden sonra başlıyorsa ısınan SFP veya güç kaynağı olabilir.
- **Hareketle mi?** Kapı çarpınca, masa kayınca oluyorsa gevşek konnektördür.
- **Yalnızca yük altında mı?** Büyük dosyada kopuyorsa CRC hatası veya PoE bütçesine bak.
Switch kayıtları burada en iyi tanıktır:
$ show logging | include Gi0/7
Portun hangi saniyelerde düşüp kalktığı orada yazar. Saatler doğru değilse bu bilgi işe yaramaz, o yüzden NTP önemlidir.
### Sayaçları okumak
| Sayaç | Ne sayar? | Çoğunlukla sebebi
| CRC / FCS | Bozuk gelen çerçeve | Kablo, konnektör, gürültü
| Runts | 64 bayttan kısa | Çarpışma, duplex uyuşmazlığı
| Giants | Beklenenden uzun | MTU veya trunk ayarı
| Late collision | Geç fark edilen çarpışma | Duplex uyuşmazlığı, fazla uzun kablo
| Output drops | Çıkışta düşen | Dolu kuyruk, yani tıkanıklık
| Link flaps | Portun düşüp kalkması | Gevşek kablo, bozuk SFP
Önemli bir ayrım: CRC hatası **gelen** yönde sayılır. Switch'in 7. portunda CRC artıyorsa bozulma, karşı cihazdan switch'e gelen yöndedir. Kabloyu değiştirdin düzelmediyse karşı cihazın ağ kartından şüphelen.
### Çözümlü vaka
Muhasebede bir bilgisayar yavaş. Hız 1000/full görünüyor, ışık yanıyor. Kullanıcı üç haftadır şikâyetçi, iki kez "yeniden başlat" denmiş.
1. Porttaki sayaçlar sıfırlandı, beş dakika beklendi: 1.840 CRC hatası.
2. O sürede gelen çerçeve sayısı 210.000. Oran 1.840 / 210.000 = **%0,88**.
3. Dizüstü aynı prize takıldı: hata sürüyor. Bilgisayar elendi.
4. Patch paneldeki ara kablo değiştirildi: hata sürüyor.
5. Prizin kapağı açıldı: turuncu çiftin bükümü 5 cm açılmış, damarlardan biri yuvaya tam oturmamış.
6. Uç yeniden çakıldı, sayaç bir saat boyunca sıfır kaldı.
Yüzde 1'in altındaki hata küçük görünür. Oysa TCP bu kayıpta hızını sürekli düşürür, kullanıcı gigabit hatta birkaç Mbps görür. Üç haftalık sorun, sayaca bakılınca yarım saatte çözüldü.
! En hızlı teşhis değiştirerek yapılır. Çalıştığını bildiğin kabloyu tak, düzelmezse çalışan bir porta geç. Her seferinde tek şeyi değiştir, yoksa neyin düzelttiğini bilemezsin.
? Switch'in 3. portunda CRC artıyor. Bozulma hangi yönde? | Karşı cihazdan switch'e gelen yönde.
? Sorun yalnızca öğleden sonraları çıkıyor. İlk ne düşünürsün? | Isı. Kabin sıcaklığına, fanlara ve SFP sıcaklığına bakarsın.

## Sinyal, kodlama ve kanal kapasitesi
Bir hattan ne kadar veri geçebileceği, fizik kurallarıyla sınırlıdır. İki teorem bu sınırı verir.
### Sinyali yapan parçalar
Her dalga üç özellikle tanımlanır: ne kadar yüksek (**genlik**), saniyede kaç kez tekrarlıyor (**frekans**) ve nereden başlıyor (**faz**). Bilgiyi taşımak, bu üçünden birini veya birkaçını bite göre değiştirmek demektir. Kare gibi görünen dijital sinyal bile aslında birçok sinüs dalgasının toplamıdır. Köşeleri ne kadar keskin olursa o kadar yüksek frekans içerir.
Kablo her frekansı aynı taşımaz. Yüksek frekanslar daha çok zayıflar. Bu yüzden uzun kablonun ucunda karenin köşeleri yuvarlanır, bir bitin kuyruğu diğerine karışır. Buna **semboller arası girişim** denir. Alıcı, kablonun ne yaptığını ölçüp tersini uygulayarak sinyali düzeltir. Bu işleme **eşitleme** (equalization) adı verilir. Gigabit bağlantının kurulurken bir iki saniye beklemesinin sebebi, iki ucun kabloyu tanımasıdır.
### Nyquist: gürültüsüz kanal
= C = 2 × B × log₂(M)
B bant genişliği (Hz), M sinyal seviyesi sayısıdır. 3000 Hz'lik kanalda 2 seviyeyle 6000 bps, 16 seviyeyle 24.000 bps elde edilir. Seviye artırmak bedava görünür ama gürültü seviyeleri birbirine karıştırır.
### Shannon: gürültülü kanal
= C = B × log₂(1 + S/N)
S/N burada oran olarak yazılır, dB değil. dB'den çevirmek için 10 üzeri (dB / 10) hesaplanır: 30 dB = 1000 kat.
{{shannon}}
Örnek: 20 MHz Wi-Fi kanalı, SNR 25 dB. Oran 316. C = 20.000.000 × log₂(317) = **yaklaşık 166 Mbps**. Tek anten akışında hiçbir teknoloji bunu aşamaz. Wi-Fi'ın daha hızlı olmasının iki yolu vardır: daha geniş kanal ve **MIMO** ile birden çok uzaysal akış.
### Desibel ile rahat çalışmak
| Değişim | Güç oranı
| +3 dB | yaklaşık 2 kat
| +10 dB | 10 kat
| −3 dB | yarısı
| −20 dB | yüzde biri
**dB** iki değer arasındaki orandır, **dBm** 1 miliwatt'a göre mutlak güçtür. 0 dBm = 1 mW, 20 dBm = 100 mW. dBm ile dB toplanır, iki dBm toplanmaz.
### Hat kodlaması
Bitler doğrudan 0 ve 1 gerilimi olarak gönderilmez. Uzun süre aynı bit gelirse alıcı saatini kaybeder. Kodlama hem saat bilgisini taşır hem doğru akım birikmesini önler.
| Kodlama | Nerede? | Verim
| Manchester | 10BASE-T | %50
| 4B/5B | 100BASE-TX | %80
| 8B/10B | 1000BASE-X (fiber) | %80
| 64B/66B | 10G ve üstü | %97
| PAM-4 | 50G, 400G | Sembol başına 2 bit
8B/10B yüzünden gigabit fiber hatta aslında 1,25 Gbaud akar.
### Modülasyon
Kablosuzda bitler taşıyıcı dalganın genliğine ve fazına yazılır. **QPSK** sembol başına 2, **64-QAM** 6, **256-QAM** 8, **1024-QAM** 10 bit taşır. Sık dizilim daha yüksek SNR ister. Erişim noktasından uzaklaşınca hızın düşmesi, cihazın daha seyrek bir modülasyona inmesidir.
### Bit hızı ile baud farkı
**Baud**, saniyede gönderilen sembol sayısıdır. **Bit hızı** ise sembol başına düşen bitle çarpımıdır:
= bit hızı = baud × log₂(M)
Örnek: 125 Mbaud ve 5 seviyeli kodlamada sembol başına 2 yararlı bit taşınır: 250 Mbps. Dört çiftte 1000 Mbps eder. Aynı baud ile daha çok bit taşımak için seviye artırılır ama seviyeler birbirine yaklaştığı için gürültüye dayanıklılık düşer. 2 seviyeden 4 seviyeye geçince seviyeler arası mesafe üçte bire iner. Bu, yaklaşık 9,5 dB daha temiz bir hat ister.
### Çözümlü örnek: iki sınırı birlikte kullanmak
Bir kanalın bant genişliği 1 MHz, SNR 24 dB olsun. Kaç seviyeli sinyal kullanılmalı?
1. SNR oranı: 10 üzeri 2,4 = **251**.
2. Shannon sınırı: 1.000.000 × log₂(252) = yaklaşık **8 Mbps**.
3. Nyquist: 8.000.000 = 2 × 1.000.000 × log₂(M), yani log₂(M) = 4 ve **M = 16**.
Shannon "en fazla ne kadar" sorusuna, Nyquist "bunun için kaç seviye" sorusuna cevap verir. Sınavda çoğu zaman ikisi bu sırayla istenir.
### Hata düzeltme kodları
Gürültü tamamen yok edilemez, ama fazladan bit göndererek hatalar düzeltilebilir. Buna **FEC** (ileri hata düzeltme) denir. En basit hâli her biti üç kez göndermektir: 1 yerine 111. Alıcı 101 görürse çoğunluğa bakar ve 1 der. Bu yöntem üç kat yer kaplar. Gerçek kodlar çok daha verimlidir. 25G ve üstü Ethernet'te, Wi-Fi'da ve uzun fiber hatlarda FEC standarttır.
**Hamming mesafesi**, iki kod sözcüğünün kaç bitte ayrıldığıdır. Kural basittir: en küçük mesafe d ise d − 1 hata **fark edilir**, (d − 1) / 2 hata **düzeltilir**. Üç kez tekrar kodunda d = 3'tür: iki hata fark edilir, bir hata düzeltilir.
### Çoğullama yöntemleri
Aynı ortamı birden çok konuşma paylaşacaksa dört yol vardır. **FDM** her birine ayrı frekans verir, radyo kanalları gibi. **TDM** sırayla zaman dilimi verir. **WDM** fiberde ayrı renk kullanır. **OFDM** ise kanalı yüzlerce dar alt taşıyıcıya böler. Alt taşıyıcılar birbirine tam denk gelecek aralıkta seçildiği için üst üste binseler bile karışmazlar. Wi-Fi ve mobil şebekeler bunu kullanır, çünkü duvardan yansıyan sinyallere karşı dayanıklıdır.
? 2400 baud ve 16 seviyeli modülasyonda bit hızı nedir? | 2400 × 4 = 9600 bps.
? En küçük Hamming mesafesi 5 olan kod kaç hatayı düzeltir? | (5 − 1) / 2 = 2 hata.

## Yapısal kablolama ve veri merkezi
[foto:kabin|Düzenli bir kabin. Portlar numaralı, kablo renkleri işlevi ayırıyor.]
Kablo, cihazlardan uzun yaşar. Switch 5–7 yılda değişir, duvardaki kablo 15–20 yıl kalır. Bu yüzden kablolama uygulamadan bağımsız, standarda göre yapılır.
### Neden standart?
Standart olmadan kurulan ağlarda ortak bir hikâye vardır. İlk yıl her şey yolundadır. Sonra bir masa taşınır, uzun bir kablo yerden geçirilir. Bir yazıcı eklenir, kabine bir switch daha sığdırılır. Beş yıl sonra kabinin kapağı kapanmaz ve hiç kimse bir kabloyu çekmeye cesaret edemez. **Yapısal kablolama**, bu dağılmayı baştan önleyen disiplindir. Fikir şudur: binayı uygulamadan bağımsız kabloyla donat, değişikliği yalnızca kısa ara kablolarla yap.
Bugün o prizin telefon için, yarın kamera için, öbür gün erişim noktası için kullanılması fark etmez. Duvardaki kablo aynı kalır, patch panelde bir ara kablonun yeri değişir.
### Yapının parçaları
- **Çalışma alanı:** kullanıcının prizi ve ara kablosu.
- **Yatay kablolama:** prizden kat kabinine, en fazla 90 m sabit kablo.
- **Telekom odası:** patch panel ve erişim switch'leri.
- **Omurga (backbone):** katlar ve binalar arası, genellikle fiber.
- **Ekipman odası ve giriş tesisi:** ana dağıtım ve operatörün girdiği yer.
Sabit kablo doğrudan switch'e değil **patch panele** sonlandırılır. Böylece değişiklik kısa ara kabloyla yapılır, asıl kablo hiç oynamaz.
[foto:panel|Numaralı patch panel. Sabit kablolar arkada biter, değişiklik öndeki ara kablolarla yapılır.]
### Kabin ölçüsü
Kabin yüksekliği **U** ile ölçülür, 1U = 44,45 mm. Standart kabin 42U'dur ve genişliği 19 inçtir. Ağır cihaz alta, patch panel ile switch dönüşümlü üste yerleştirilir.
### Veri merkezi
[foto:veri|Veri merkezi salonu. Kablolar tavandaki tavalardan gelir, zemin yükseltilmiş döşemedir.]
**Sıcak ve soğuk koridor:** kabinlerin önleri birbirine bakar, soğuk hava önden girer, sıcak hava arkadan çıkar. İki hava karışmasın diye koridorlar kapatılır. Verim **PUE** ile ölçülür:
= PUE = tesisin toplam enerjisi / bilişim cihazlarının enerjisi
1,0 ideal değerdir. İyi tesisler 1,2 civarındadır, 2,0 ise her watt için bir watt da soğutma ve kayba gidiyor demektir.
### Yedeklilik sınıfları
Uptime Institute dört **Tier** tanımlar:
| Sınıf | Özellik | Hedef erişilebilirlik
| Tier I | Yedek yok | %99,671
| Tier II | Yedekli bileşen (N+1) | %99,741
| Tier III | Çalışırken bakım yapılabilir | %99,982
| Tier IV | Tek arızaya dayanıklı | %99,995
**N+1** bir fazla cihaz, **2N** baştan sona iki ayrı sistem demektir.
### Etiketleme
İyi etiket iki ucu da söyler: [[K02-PP1-24 / K05-SW1-g0/12]]. Kabin, panel, port. Etiketi iki uca da yapıştır ve belgede aynısını yaz.
### Çözümlü örnek: bir katın planı
Katta 60 çalışan, 4 yazıcı, 6 erişim noktası ve 8 kamera var.
1. Çalışan başına **2 priz** hesaplanır: 120. Biri yedektir, sonradan priz çekmek ilk kurulumdan çok daha pahalıdır.
2. Yazıcı 4, erişim noktası 6 × 2 = 12 (yüksek hız ve yedek için ikişer), kamera 8.
3. Toplam 144 uç. 24 portluk panelden **6 adet**, 6U.
4. Aynı anda kullanılacak port yaklaşık 60 + 4 + 12 + 8 = 84. 48 portluk **2 switch** 96 port verir, 2U.
5. Kablo düzenleyiciler 4U, fiber panel 1U, UPS 3U, boşluk ve büyüme 8U.
6. Toplam 6 + 2 + 4 + 1 + 3 + 8 = **24U**. 27U veya 32U kabin seçilir.
Kabinin kat ortasında olması gerekir. En uzaktaki prize 90 metreyi aşmamak için yatay mesafeye tavana çıkış ve priz inişini de ekle. Düz ölçüde 70 metre olan yer, dolaşan kabloda 85 metreyi bulabilir.
### Havalandırma ve ağırlık
Kabindeki her watt ısıya dönüşür. 2 kW yük, sürekli çalışan iki elektrikli ısıtıcı demektir. Havanın yönü cihazdan cihaza değişir: bazı switch'ler önden arkaya, bazıları yandan yana üfler. Karışık yerleştirirsen bir cihazın sıcak havası diğerinin ağzına gider. Boş U'ları **kör panelle** kapatmak ucuz ve etkilidir, sıcak havanın öne dönmesini engeller.
### Soğutma hesabı
Isı yükü bilişim gücüne eşittir. 10 kW'lık küçük bir sistem odası için gereken soğutma:
= 10 kW × 3412 = 34.120 BTU/saat
Klima seçerken bir de yedek düşünülür. Tek klimalı odada klima bozulunca sıcaklık dakikalar içinde yükselir. N+1 için aynı güçte ikinci klima konur ve sırayla çalıştırılır. Oda için hedef genellikle 18–27 °C arasıdır. Daha soğuğu cihaza fayda sağlamaz, yalnızca fatura getirir.
### Teslim dosyasında neler olmalı?
Kablolama işi, ölçüm raporu olmadan bitmiş sayılmaz. Teslimde şunlar istenir: her uç için sertifika çıktısı, fiber hatlar için OTDR izi ve güç ölçümü, etiket listesi, kabin yerleşimi ve kat planı üzerinde priz yerleri. Bu dosyayı almadan ödeme yapan kurum, ilk arızada aynı işi yeniden yaptırır.
! Kabinde iki güç kaynağı olan cihazın kablolarını ayrı PDU'lara tak. Aynı PDU'ya takılan iki kablo yedeklilik sağlamaz. Bunu arıza gecesi öğrenmek pahalıdır.
? Çalışan başına neden iki priz planlanır? | Biri yedektir. Sonradan priz eklemek, ilk kurulumda ikinci kabloyu çekmekten çok daha pahalıdır.
? Boş U'lara kör panel takmanın faydası nedir? | Arkadaki sıcak havanın öne dönmesini engeller, cihazlar serin hava çeker.

# osi | OSI, TCP/IP ve portlar

## OSI modelinin yedi katmanı
OSI, ağ iletişimini yedi işe böler. Her katman yalnızca kendi işini yapar, altındakine güvenir. Gerçek protokoller bu modele birebir uymaz, yine de herkes ortak dil olarak bunu kullanır: "sorun 2. katmanda" cümlesini her ağcı anlar.
{{osi}}
### Mektup benzetmesi
Bir şirketin müdürü, başka şehirdeki müdüre yazı göndermek istiyor. Metni yazıp sekretere verir. Sekreter zarfa koyar, üstüne isim yazar. Evrak servisi adresi ekler ve kargoya verir. Kargo hangi araçla gideceğine kendi karar verir. Karşı tarafta işlem tersten yapılır: kargo zarfı evraka, evrak sekretere, sekreter metni müdüre verir. İki müdür doğrudan yazıştığını sanır. Aslında her biri yalnızca kendi altındaki kişiyle konuşmuştur.
Katmanlı modelin özü budur. Her katman **karşıdaki eşiyle** konuşuyormuş gibi davranır ama veriyi **altındaki katmana** teslim eder. Kargo şirketi değişirse müdürün yazma biçimi değişmez. Bakır kabloyu fiberle değiştirdiğinde tarayıcını güncellemek zorunda kalmamanın sebebi de aynıdır.
### Neden katman katman?
Katmanlar birbirinden bağımsız değiştirilebilir. Kablo yerine Wi-Fi kullanınca tarayıcının haberi olmaz, çünkü değişen yalnızca 1. ve 2. katmandır. Web sitesi yenilenince de switch'te ayar yapılmaz.
### Akılda tutmak için
Yukarıdan aşağıya sıra şöyledir: **Uygulama, Sunum, Oturum, Taşıma, Ağ, Veri bağı, Fiziksel**. İngilizcesi Application, Presentation, Session, Transport, Network, Data Link, Physical. Sınavlarda ve belgelerde İngilizcesiyle karşılaşırsın.
### Modelin eleştirisi
OSI protokolleri pazarda tutunamadı, geriye modeli kaldı. Oturum ve sunum katmanlarının TCP/IP'de ayrı karşılığı yoktur, bu işleri uygulama yapar. TLS bunun iyi örneğidir: şifreleme sunum, oturum yönetimi oturum katmanına benzer ama TLS, TCP ile uygulama arasında çalışan bir kütüphanedir. ARP da tam oturmaz: 2. katman çerçevesiyle taşınır, 3. katman adresi çözer. Mühendis modeli kural olarak değil, düşünme aracı olarak kullanır.
### Hizmet erişim noktaları
Her başlıkta üstteki protokolü söyleyen bir alan vardır. Alıcı veriyi kime vereceğini buradan anlar:
| Başlık | Alan | Örnek değerler
| Ethernet | EtherType | 0x0800 IPv4, 0x0806 ARP, 0x86DD IPv6, 0x8100 802.1Q
| IPv4 | Protocol | 1 ICMP, 6 TCP, 17 UDP, 89 OSPF
| TCP / UDP | Hedef port | 53 DNS, 443 HTTPS
### Her katmanın çözdüğü sorun
Katmanları ezberlemek yerine her birinin hangi soruyu çözdüğünü düşün:
- **Fiziksel:** bir biti karşıya nasıl ulaştırırım?
- **Veri bağı:** bozulan bitleri nasıl fark ederim, aynı hattaki hangi cihaza veriyorum?
- **Ağ:** hedef uzaktaysa hangi yoldan gidilir?
- **Taşıma:** paketler kaybolur veya karışırsa ne yaparım, cihazdaki hangi programa vereceğim?
- **Oturum:** konuşma kesilirse kaldığı yerden nasıl sürer?
- **Sunum:** iki taraf aynı veriyi aynı şekilde mi yorumluyor?
- **Uygulama:** kullanıcının asıl istediği ne?
Dikkat edersen her katman, altındakinin çözemediği bir sorunu ele alır. Ethernet yan odaya kadar götürür ama başka şehre götüremez, o yüzden IP vardır. IP şehirler arası götürür ama teslimi garanti etmez, o yüzden TCP vardır.
### Katmanlı yaklaşımın bedeli
Her katmanın başlığı yer kaplar ve işlem ister. Ayrıca katmanlar birbirinden bilgi sakladığı için bazen kötü kararlar çıkar. En bilinen örnek kablosuz ağdır. TCP, kayıp gördüğünde "ağ tıkandı" diye düşünür ve yavaşlar. Oysa Wi-Fi'da kaybın sebebi tıkanıklık değil, zayıf sinyal olabilir. Alt katman bunu bilir ama üst katmana söyleyecek yolu yoktur. Bu sorunu azaltmak için Wi-Fi kaybolan çerçeveyi kendisi yeniden gönderir ve kaybı TCP'den gizler.
### Arızada modeli kullanmak
Üç yaklaşım vardır. **Aşağıdan yukarı** kablodan başlar, yeni kurulan yerde uygundur. **Yukarıdan aşağı** uygulamadan başlar, tek programın sorununda uygundur. **Ortadan** başlamak ise en çok kullanılanıdır: ağ geçidine ping atarsın. Gidiyorsa ilk üç katman sağlamdır, yukarı bakarsın. Gitmiyorsa aşağı bakarsın. Tek komutla yedi katmanın yarısını elemiş olursun.
| Belirti | Bakılacak katman
| Işık yok | 1
| Aynı VLAN'dakilere ulaşamıyor | 2
| Kendi ağına ulaşıyor, başka ağa ulaşamıyor | 3
| Ping gidiyor, program bağlanamıyor | 4
| Bağlanıyor ama hatalı sayfa geliyor | 7
! Arıza ararken modeli soru listesi gibi kullan. Işık var mı (1), switch cihazın MAC adresini görüyor mu (2), ağ geçidine ping gidiyor mu (3), port açık mı (4), uygulama ne diyor (7).
? Bakır kabloyu fibere çevirince tarayıcıyı neden değiştirmiyoruz? | Fiziksel katman değişti. Üst katmanlar altındakinin nasıl çalıştığını bilmez, yalnızca hizmetini kullanır.
? Ağ geçidine ping gidiyor. Hangi katmanları şimdilik eleyebilirsin? | 1, 2 ve 3. katmanı, en azından ağ geçidine kadar olan kısımda.

## TCP/IP modeli ve kapsülleme
İnternetin gerçekten kullandığı model TCP/IP'dir. OSI'deki yedi iş burada dört katmanda toplanır.
{{tcpip}}
### Neden internet TCP/IP ile kuruldu?
OSI modeli komitede tasarlandı: önce eksiksiz bir model çizildi, sonra protokoller yazılacaktı. TCP/IP tersini yaptı. Önce çalışan kod yazıldı, model sonradan tarif edildi. 1980'lerde üniversitelerdeki işletim sistemlerinin içinde TCP/IP ücretsiz geliyordu. OSI protokolleri hazır olduğunda dünya çoktan diğerini kullanıyordu. Bugün OSI'yi konuşmak için, TCP/IP'yi çalıştırmak için kullanırız.
### Kapsülleme
Veri gönderilirken her katman önüne kendi başlığını ekler. Buna **kapsülleme** denir. Alıcı tarafta başlıklar tersten sökülür.
1. Uygulama veriyi üretir: "bana ana sayfayı ver".
2. Taşıma katmanı kaynak ve hedef **port** numarasını ekler. Oluşan birim **segmenttir**.
3. Ağ katmanı kaynak ve hedef **IP** adresini ekler. Birim artık **pakettir**.
4. Veri bağı katmanı kaynak ve hedef **MAC** adresini başa, hata denetimi için **FCS** alanını sona ekler. Birim **çerçevedir**.
5. Fiziksel katman bunu **bitlere**, yani sinyale çevirir.
### Yolda ne değişir, ne değişmez?
Paket router'dan her geçtiğinde çerçeve sökülür ve yenisi yazılır. Yani **MAC adresleri her adımda değişir**. **IP adresleri ise** baştan sona aynı kalır, tek istisna yolda NAT yapılmasıdır. Router ayrıca **TTL** değerini bir azaltır. TTL sıfırlanırsa paketi atar, böylece döngüye giren paket sonsuza dek dolaşmaz.
### MTU
Ethernet çerçevesi normalde en fazla **1500 bayt** IP paketi taşır. Buna **MTU** denir. VPN ve PPPoE kendi başlıklarını eklediği için faydalı kısım küçülür. PPPoE'de MTU genellikle 1492'dir.
### Başlık yükü (overhead) hesabı
1000 baytlık uygulama verisi TCP ile gönderilsin:
| Parça | Bayt
| Veri | 1000
| TCP başlığı | 20
| IPv4 başlığı | 20
| Ethernet başlığı ve FCS | 18
| Ön eki (preamble) ve çerçeve arası boşluk | 20
Hatta 1078 bayt yer kaplar. Verim 1000 / 1078 = **%92,8**. En büyük segmentte (MSS 1460) verim 1460 / 1538 = **%94,9** olur. Gigabit hatta TCP ile ölçülen en iyi değerin 940–950 Mbps civarında kalması bundandır, arıza değildir. 64 baytlık çerçevelerde verim yarının altına düşer.
= MSS = MTU − IP başlığı − TCP başlığı = 1500 − 20 − 20 = 1460
### Tüneller
Tünel, paketi başka bir paketin içine koyar ve MTU'dan yer: GRE 24, VXLAN 50, WireGuard IPv4 üzerinde 60 bayt ekler. İç arayüzün MTU'su bu kadar düşürülmezse parçalanma veya kayıp başlar.
### IP'nin kum saati şekli
Protokolleri alt alta çizersen ortası dar bir kum saati çıkar. Altta onlarca bağlantı türü vardır: Ethernet, Wi-Fi, fiber, uydu, mobil. Üstte yüzlerce uygulama. Ortada ise tek protokol durur: **IP**. Bu darlık bilinçlidir. Yeni bir kablosuz teknoloji çıktığında yalnızca "IP taşımayı" öğrenmesi yeter, bütün uygulamalar kendiliğinden çalışır. Yeni bir uygulama yazan da alttaki yüzlerce teknolojiyi bilmek zorunda kalmaz.
Bedeli de vardır. Ortadaki dar yer değiştirilemez hâle gelir. IPv6'ya geçişin 25 yıldan uzun sürmesinin sebebi, kum saatinin tam belinin değiştirilmeye çalışılmasıdır.
### Çözümlü örnek: bir isteğin kapsüllenmesi
Tarayıcı 400 baytlık bir istek gönderiyor. Bilgisayar 192.168.1.20, sunucu 203.0.113.10.
1. TCP başlığı eklenir: kaynak port 51544, hedef port 443. Segment 400 + 20 = **420 bayt**.
2. IP başlığı eklenir: kaynak 192.168.1.20, hedef 203.0.113.10, TTL 64, protokol 6. Paket **440 bayt**.
3. Hedef başka ağda. Bu yüzden Ethernet başlığına sunucunun değil, **ağ geçidinin** MAC adresi yazılır. Başlık 14, FCS 4 bayt. Çerçeve **458 bayt**.
4. Ön ek ve boşlukla birlikte hatta 458 + 20 = **478 bayt** yer kaplar. 1 Gbps hatta 478 × 8 / 1.000.000.000 = 3,8 mikrosaniye sürer.
Ev router'ı çerçeveyi alır, Ethernet başlığını atar. Kaynak IP'yi genel adresle, kaynak portu kendi seçtiği portla değiştirir, TTL'i 63 yapar ve yeni bir Ethernet başlığı yazar. İçteki 400 bayta hiç dokunmaz.
### Aynı katmanda iki protokol
IP taşıma işini yaparken yanında yardımcıları vardır. **ICMP** hata bildirir, **ARP** komşunun MAC adresini bulur, **IGMP** çoklu yayın grubuna üyelik bildirir. Bunlar kullanıcı verisi taşımaz, IP'nin işini yapabilmesini sağlar. Güvenlik duvarında "yalnızca TCP ve UDP geçsin" dediğinde bu yardımcıları da kestiğini unutma.
### Küçük paketlerin maliyeti
Ses paketi 160 bayt taşır, üstüne 40 bayt başlık (RTP 12, UDP 8, IP 20) ve 38 bayt Ethernet yükü biner. Hatta 238 bayt yer kaplar, verim %67'dir. Bin kullanıcılı bir santralde saniyede 50.000 paket demektir. Cihaz seçerken yalnızca Gbps değerine bakmak bu yüzden yanıltır. Küçük paketli trafikte sınır, **saniyede işlenen paket** sayısıdır.
! Ping gidiyor, küçük sayfalar açılıyor ama büyük sayfalar veya VPN takılıyorsa MTU'dan şüphelen.
? Başka ağdaki sunucuya giden çerçevede hedef MAC neden sunucunun değildir? | MAC adresi yalnızca yerel ağda anlamlıdır. Çerçeve önce ağ geçidine teslim edilir.
? 1000 baytlık TCP verisi için IP paketinin toplam boyu nedir? | 1000 + 20 + 20 = 1040 bayt.

## TCP: teslimi garanti eden protokol
**TCP** önce bağlantı kurar, gönderdiği her parçayı numaralar ve karşı taraftan onay bekler. Onay gelmezse yeniden gönderir. Alıcı parçaları numarasına göre sıraya dizer. Web, e-posta ve dosya aktarımı bu yüzden TCP kullanır.
{{hand}}
### Üçlü el sıkışma neden iki değil?
İki mesajla da bağlantı kurulabilir gibi görünür: "Bağlanalım mı?" "Olur." Sorun, ağda paketlerin gecikebilmesidir. İstemcinin beş dakika önce gönderdiği ve yolda takılan eski bir SYN, şimdi sunucuya ulaşabilir. İki mesajlık düzende sunucu bunu yeni istek sanar, kaynak ayırır ve gelmeyecek veriyi bekler. Üçüncü mesaj, istemcinin "evet, bu isteği **şimdi** ben yaptım" demesidir. Eski SYN için istemci bu onayı vermez, tersine RST gönderir.
El sıkışmanın ikinci işi, iki tarafın **başlangıç sıra numaralarını** öğrenmesidir. Bu numaralar 0'dan başlamaz, rastgele seçilir. Tahmin edilebilir olsaydı, bağlantıyı görmeyen bir saldırgan araya sahte segment sokabilirdi.
### Pencere (window)
Her parça için tek tek onay beklemek yavaş olurdu. Alıcı "onaysız şu kadar bayt gönderebilirsin" der. Buna **pencere boyutu** denir. Ağ rahatsa gönderen hızlanır, kayıp olursa yavaşlar.
### Bağlantının kapanması
Kapatmak isteyen taraf **FIN** gönderir, diğeri onaylar ve kendi FIN'ini gönderir. **RST** ise bağlantıyı aniden keser. Kapalı bir porta bağlanmaya çalışınca karşıdan çoğunlukla RST gelir.
### Bağlantı durumları
$ netstat -an
- **LISTEN:** sunucu o portta bekliyor.
- **ESTABLISHED:** bağlantı kurulu.
- **SYN_SENT:** SYN gönderildi, yanıt gelmedi. Arada güvenlik duvarı olabilir.
- **TIME_WAIT:** bağlantı kapandı, son paketler için kısa süre bekleniyor.
### Güvenilirlik nasıl sağlanır?
Kuramda üç yöntem vardır:
- **Dur ve bekle:** bir gönder, onay bekle. Verim L/R ÷ (RTT + L/R). 1 Gbps, 30 ms RTT, 1500 bayt için **%0,04**. Hat neredeyse boş durur.
- **Go-Back-N:** pencere kadar gönder, kayıp olursa kaybolandan itibaren hepsini yeniden gönder.
- **Selective Repeat:** yalnızca kaybolanı gönder.
TCP ikisinin karışımıdır: onayları **birikimlidir** (ACK 5001, 5000'e kadar hepsini aldım demektir), **SACK** seçeneğiyle aradaki boşlukları da bildirir.
### Yeniden gönderme süresi (RTO)
TCP bekleme süresini ölçtüğü RTT'den hesaplar:
= SRTT = 0,875 × SRTT + 0,125 × ölçülen
= RTTVAR = 0,75 × RTTVAR + 0,25 × |SRTT − ölçülen|
= RTO = SRTT + 4 × RTTVAR
Sıra önce RTTVAR'dır, sonra SRTT güncellenir. Yeniden gönderilen segmentten RTT ölçülmez (**Karn algoritması**), çünkü onayın hangisine geldiği belli olmaz. Her zaman aşımında RTO iki katına çıkar.
### Hızlı yeniden gönderme
Aynı ACK üç kez **tekrar** gelirse kayıp varsayılır ve RTO beklenmeden gönderilir. Tek kopya yetmez, çünkü paketlerin sırası yolda değişmiş olabilir.
### Sıra numaralarını elle izlemek
İstemcinin başlangıç numarası 1000, sunucununki 5000 olsun.
| Yön | Bayrak | Seq | Ack | Veri
| İstemci → Sunucu | SYN | 1000 | – | 0
| Sunucu → İstemci | SYN, ACK | 5000 | 1001 | 0
| İstemci → Sunucu | ACK | 1001 | 5001 | 0
| İstemci → Sunucu | ACK | 1001 | 5001 | 300 bayt
| Sunucu → İstemci | ACK | 5001 | 1301 | 1460 bayt
| İstemci → Sunucu | ACK | 1301 | 6461 | 0
Üç kural yeterlidir. SYN ve FIN birer numara harcar. Ack, **beklenen sıradaki** baytı söyler. Her taraf kendi numarasını kendi gönderdiği bayt kadar artırır. Beşinci satırda sunucu 1460 bayt gönderdi, istemci 5001 + 1460 = 6461 diye onayladı.
### Pencere nasıl çalışır?
Alıcı 10.000 bayt pencere bildirsin. Gönderen onay beklemeden 10.000 bayt yollayabilir. 4.000 bayt onaylanınca pencere kayar ve 4.000 bayt daha gönderilebilir. **Kayan pencere** adı buradan gelir. Alıcıdaki program veriyi okumazsa tampon dolar ve pencere 0 olur. Gönderen durur, ara ara küçük bir yoklama göndererek pencerenin açılıp açılmadığını sorar. Paket yakalamasında **zero window** görmek, ağın değil alıcıdaki uygulamanın yavaş olduğunu gösterir.
### Nagle ve geciken onay
Uzak bağlantıda her tuşa basışta 1 bayt gönderilirse, 40 bayt başlıkla birlikte %97 israf olur. **Nagle algoritması** küçük parçaları, önceki onay gelene kadar biriktirir. Alıcı tarafta ise **geciken onay** vardır: hemen ACK yollamak yerine 40–200 ms bekler, belki yanıt verisiyle birlikte gider. İkisi ayrı ayrı iyidir ama birlikte birbirini bekler ve gözle görülür takılma yaratır. Etkileşimli programlar bu yüzden Nagle'ı [[TCP_NODELAY]] seçeneğiyle kapatır.
### Çözümlü örnek: RTO hesabı
SRTT = 100 ms, RTTVAR = 10 ms. Yeni ölçüm 140 ms geldi.
1. Fark: |100 − 140| = 40 ms.
2. RTTVAR = 0,75 × 10 + 0,25 × 40 = **17,5 ms**.
3. SRTT = 0,875 × 100 + 0,125 × 140 = **105 ms**.
4. RTO = 105 + 4 × 17,5 = **175 ms**.
Tek bir geç ölçüm ortalamayı az, bekleme süresini çok değiştirdi. Dalgalanan ağda TCP sabırlı olur, boşuna yeniden göndermez.
! "Bağlantı reddedildi" (refused) ile "zaman aşımı" (timeout) farklı şey söyler. Reddedildiyse sunucuya ulaştın ama o portta çalışan bir şey yok. Zaman aşımında paket büyük ihtimalle yolda düşüyor.
? İstemci seq 2001 ile 500 bayt gönderdi. Sunucunun onay numarası kaç olur? | 2501.
? Paket yakalamasında sürekli "zero window" görüyorsun. Sorun nerede? | Alıcıdaki uygulamada. Veriyi yeterince hızlı okumadığı için tamponu dolmuş.

## UDP ve doğru seçim
**UDP** bağlantı kurmaz, onay beklemez, sıraya dizmez. Paketi gönderir ve unutur. Başlığı 8 bayttır, TCP'ninki en az 20 bayttır. Eksik gibi görünen bu özellikler bazı işlerde avantajdır.
| Özellik | TCP | UDP
| Bağlantı kurar mı? | Evet | Hayır
| Teslim garantisi | Var | Yok
| Sıralama | Var | Yok
| Başlık | En az 20 bayt | 8 bayt
| Örnek | HTTPS, SSH, SMTP | DNS, DHCP, ses, oyun
### Basitliğin gücü
UDP başlığında dört alan vardır, hepsi bu kadar: kaynak port, hedef port, uzunluk, checksum. IP'nin üstüne yalnızca "hangi program" bilgisini ve basit bir bozulma kontrolünü ekler. Bağlantı durumu tutmadığı için sunucu, konuştuğu istemciyi hatırlamak zorunda değildir. Bir DNS sunucusu saniyede yüz binlerce soruya bu yüzden az bellekle yanıt verebilir.
TCP'de ise her bağlantı için sıra numaraları, pencere, zamanlayıcılar ve tamponlar tutulur. Bağlantı başına birkaç kilobayttan başlayan bu maliyet, yüz binlerce bağlantıda ciddi belleğe dönüşür.
### Neden kayıplı bir protokol isteyelim?
Telefon görüşmesinde kaybolan 20 milisaniyelik sesi yeniden göndermenin faydası yoktur, sırası çoktan geçmiştir. Beklemek konuşmayı daha çok bozar. DNS sorgusunda ise tek soru tek cevap vardır, bağlantı kurmak işi gereksiz uzatır.
### UDP üzerinde güvenilirlik
Uygulama isterse güvenilirliği kendisi ekler. **QUIC** bunun örneğidir: UDP üzerinde çalışır, şifreleme ve onayı kendi yapar. **HTTP/3** QUIC kullanır. Bu yüzden bugün web trafiğinin bir kısmı UDP 443'ten geçer.
### Sağlama toplamı (checksum)
UDP ve TCP, başlığı, veriyi ve IP adreslerinden oluşan **sahte başlığı** 16 bitlik parçalar hâlinde bire tümleyen aritmetiğiyle toplar, sonucun tersini yazar. Alıcı hepsini toplayınca sonuç tamamen 1 çıkmalıdır.
Örnek, iki sözcük: 0110 0110 0110 0000 ve 0101 0101 0101 0101. Toplam 1011 1011 1011 0101, tersi 0100 0100 0100 1010 checksum olur.
Bu yöntem hızlıdır ama zayıftır: iki sözcüğün yer değiştirmesini fark etmez. Ethernet'in **CRC-32**'si çok daha güçlüdür. İkisi farklı yerleri korur: CRC tek hattı, checksum uçtan uca yolu.
### QUIC neyi çözdü?
HTTP/2 tek TCP bağlantısında birçok akış taşır. Tek paket kaybolunca TCP sıralama yüzünden **bütün akışları** bekletir. Buna **hat başı tıkanması** (head-of-line blocking) denir. QUIC her akışı ayrı sıralar, kayıp yalnızca kendi akışını durdurur. Ayrıca bağlantıyı IP ve port yerine **bağlantı kimliğiyle** tanır, telefon Wi-Fi'dan mobil veriye geçince bağlantı kopmaz.
### Hangi uygulama neyi seçer?
Karar verirken şu soruları sor:
1. Kaybolan veri sonradan gelse işe yarar mı? Dosyada evet, canlı seste hayır.
2. Sıra önemli mi? Metinde evet, birbirinden bağımsız ölçümlerde hayır.
3. Konuşma tek soru ve tek cevaptan mı ibaret? Öyleyse bağlantı kurmak israftır.
4. Aynı anda birçok alıcıya mı gidecek? Çoklu yayın yalnızca UDP ile yapılır.
| Uygulama | Seçim | Gerekçe
| Banka işlemi | TCP | Tek bayt bile kaybolamaz
| Canlı maç yayını, çok alıcılı | UDP | Çoklu yayın, gecikme önemli
| İsteğe bağlı film | TCP veya QUIC | Birkaç saniye önden yüklenir, kayıp telafi edilir
| Çevrim içi oyun | UDP | Eski konum bilgisi işe yaramaz
| Sensör ölçümü | UDP | Bir ölçüm kaybolsa sıradaki gelir
Film ile canlı yayının farkına dikkat et. İkisi de görüntüdür ama filmde önceden tampon doldurulabilir, bu yüzden TCP'nin yeniden göndermesi fark edilmez.
### Ses paketi kaybolunca ne olur?
Ses kodlaması konuşmayı 20 milisaniyelik parçalara böler. Tek parça kaybolursa alıcı bir öncekini tekrarlar veya yumuşak bir geçiş uydurur, çoğu zaman fark edilmez. Arka arkaya üç dört parça kaybolursa kesinti duyulur. Paketlerin arası düzensizse alıcı **jitter tamponu** kullanır: gelenleri 40–60 ms bekletip düzenli aralıkla çalar. Tampon büyürse ses düzelir ama gecikme artar. Karşındakiyle sürekli aynı anda konuşmaya başlıyorsan toplam gecikme 200 ms'yi geçmiş demektir.
### UDP'nin kötüye kullanılması
TCP'de el sıkışma olduğu için kaynak adresi sahte olan bağlantı tamamlanamaz. UDP'de böyle bir kontrol yoktur. Saldırgan, kurbanın adresini kaynak yazıp açık bir sunucuya küçük bir soru gönderir, sunucu büyük yanıtı kurbana yollar. Yanıtın soruya oranına **büyütme katsayısı** denir. Bu yüzden UDP ile hizmet veren sunucular dışarıya açılırken yanıt hızı sınırlanır ve yalnızca gereken adreslere izin verilir.
### Çözümlü örnek: UDP uzunluk alanı
DNS sorusu 32 bayt. UDP başlığı 8 bayt, uzunluk alanına **40** yazılır. IP paketi 60 bayt olur. Uzunluk alanı 16 bit olduğundan kuramsal en büyük değer 65.535'tir. IP başlığı da bu sınıra dâhil olduğu için bir UDP paketi en fazla 65.535 − 20 − 8 = **65.507 bayt** veri taşır. Pratikte MTU'yu aşan her UDP paketi parçalanır, bu yüzden uygulamalar 1200–1400 baytı geçmemeye çalışır.
! Güvenlik duvarında bir uygulamaya izin verirken portun yanında protokolü de yaz. "53'ü açtım" demek yetmez. DNS için hem UDP 53 hem TCP 53 gerekir.
? Film izlerken TCP kullanılması neden sorun olmaz? | Birkaç saniyelik tampon vardır. Yeniden gönderme bu süre içinde tamamlanır.
? UDP uzunluk alanında 108 yazıyor. Kaç bayt veri var? | 108 − 8 = 100 bayt.

## Port numaraları
IP adresi binayı, port numarası dairenin kapısını gösterir. Aynı sunucuda web 443'te, SSH 22'de bekler. Paket doğru programa port numarasıyla ulaşır.
{{port}}
### Bir bilgisayarda aynı anda neler oluyor?
Şu anda bilgisayarında tarayıcı, e-posta, müzik ve arka planda güncelleme çalışıyor olabilir. Hepsinin paketleri aynı ağ kartından, aynı IP adresiyle girip çıkar. İşletim sistemi gelen her paketi doğru programa vermek zorundadır. Bunu **port numarası** sayesinde yapar. Hangi portun hangi programa ait olduğunu görmek için:
$ netstat -ano
$ ss -tulpn
$ lsof -i -P
Sırasıyla Windows, Linux ve macOS. Çıktıda **LISTEN** satırları, bilgisayarının dışarıya açtığı kapılardır. Tanımadığın bir program dinliyorsa araştır. Güvenlik denetiminin ilk adımı bu listedir.
### Üç aralık
- **0–1023:** bilinen hizmetler.
- **1024–49151:** kayıtlı portlar. Örneğin RDP 3389, MySQL 3306.
- **49152–65535:** geçici portlar. Bilgisayar bağlantı açarken kendi tarafı için buradan seçer. İşletim sistemleri biraz farklı aralık kullanabilir.
### Soket
IP adresi ile portun birleşimine **soket** denir: [[192.168.1.20:51544]]. Bir bağlantıyı dört bilgi tanımlar: kaynak IP, kaynak port, hedef IP, hedef port. Aynı siteye iki sekme açabilmen, her sekmenin farklı kaynak port kullanması sayesindedir.
### Port açık mı?
$ nc -vz 192.168.1.10 22
Windows'ta PowerShell ile:
$ Test-NetConnection 192.168.1.10 -Port 22
### Çoğullama ve ayrıştırma
İşletim sistemi gelen segmenti doğru sokete vermek için **UDP'de** yalnızca hedef IP ve porta bakar. **TCP'de** dört bilginin tamamına bakar. Bu yüzden bir web sunucusu 443 portunda on binlerce bağlantıyı aynı anda ayırt edebilir.
Bir istemcinin **aynı** sunucu IP ve portuna açabileceği bağlantı sayısı kaynak portla sınırlıdır: 49152–65535 aralığında 16.384. Yoğun NAT ve vekil sunucularda bu sınıra çarpılır, **port tükenmesi** denir. TIME_WAIT durumundaki portlar da bu sayıya dahildir. Çözüm daha çok kaynak IP veya bağlantıları yeniden kullanmaktır.
### Basit bir soket
$ s = socket.socket(AF_INET, SOCK_STREAM)
$ s.connect(("192.168.1.10", 80))
$ s.sendall(b"GET / HTTP/1.1\r\nHost: test\r\n\r\n")
$ print(s.recv(4096))
Python'da bu dört satır el sıkışmayı, segmentlemeyi ve onayları senin yerine işletim sistemine yaptırır. Çalıştırırken Wireshark'ı aç, her adımı gör.
### 0.0.0.0 ile 127.0.0.1 farkı
Dinleme satırında adres önemlidir. [[0.0.0.0:3306]] yazıyorsa veritabanı **bütün** arayüzlerde dinliyor, ağdaki herkes ulaşabilir. [[127.0.0.1:3306]] yazıyorsa yalnızca aynı makinedeki programlar ulaşabilir. "Sunucuda çalışıyor ama dışarıdan bağlanılamıyor" sorununun ve "veritabanımız internete açık kalmış" haberlerinin arkasında çoğu zaman bu satır vardır.
### Üç farklı cevap
Bir porta bağlanmayı denediğinde üç sonuç olabilir ve her biri farklı şey anlatır:
| Sonuç | Pakette görülen | Anlamı
| Bağlandı | SYN, SYN-ACK, ACK | Program dinliyor, yol açık
| Reddedildi | SYN, RST | Makineye ulaştın, o portta program yok
| Zaman aşımı | SYN, SYN, SYN... | Yanıt yok. Güvenlik duvarı sessizce düşürüyor veya makine kapalı
Güvenlik duvarında **reject** RST veya ICMP döndürür, **drop** hiçbir şey döndürmez. İç ağda reject kullanmak arıza ayıklamayı kolaylaştırır, dış tarafta drop tercih edilir.
### Taranan portlar
İnternete açık her IP, dakikalar içinde taranmaya başlar. Tarama programları binlerce adreste 22, 80, 443, 3389 gibi portları dener. Hizmeti başka porta taşımak kayıtlardaki gürültüyü azaltır ama güvenlik sağlamaz, çünkü tarama bütün portları birkaç dakikada dolaşabilir. Asıl önlem, gereksiz portu hiç açmamak, açık olanı da güncel tutmak ve kimlik doğrulamasını sıkılaştırmaktır.
### Çözümlü örnek: port tükenmesi
Bir vekil sunucu, arkadaki tek bir web sunucusuna saniyede 600 yeni bağlantı açıyor. Her bağlantı kapandıktan sonra 60 saniye TIME_WAIT'te bekliyor.
= kullanılan port = 600 × 60 = 36.000
Geçici aralık 16.384 port ise yaklaşık 27 saniyede tükenir ve yeni bağlantılar hata verir. Çözümler sırasıyla: bağlantıları yeniden kullanmak (keep-alive), geçici aralığı genişletmek, vekile ikinci bir IP eklemek. Birincisi hem sorunu çözer hem her istekten bir RTT kazandırır.
! Telnet (23), FTP (21) ve HTTP (80) veriyi şifresiz taşır, parola ağda okunabilir. Cihaz yönetiminde yerlerine SSH (22), SFTP (22) ve HTTPS (443) kullan.
? Veritabanı 127.0.0.1'de dinliyor. Başka bilgisayardan bağlanılabilir mi? | Hayır. Yalnızca aynı makineden ulaşılır.
? Bağlantı denemesi hemen "reddedildi" diyor. Güvenlik duvarının sessizce düşürdüğünü söyleyebilir misin? | Hayır. Yanıt geldiği için makineye ulaşılmış, ama portta dinleyen yok veya kural reddediyor.

## TCP tıkanıklık denetimi
Akış denetimi alıcıyı, **tıkanıklık denetimi** ise ağı korur. 1986'da internet, herkes kaybolan paketi hemen yeniden gönderdiği için çökme noktasına geldi: 32 kbps'lik bir hattın hızı 40 bps'e düştü. Van Jacobson'ın çözümü bugün hâlâ TCP'nin kalbidir.
### Tıkanıklık çöküşü nasıl olur?
Bir hattın kapasitesi saniyede 1000 paket olsun. Gelen trafik 1200 olunca 200 paket düşer. Gönderenler bunları yeniden yollar, artık 1400 paket gelir. 400'ü düşer, yeniden gönderilir. Hat sonuna kadar doludur ama taşıdığının çoğu tekrardır. Yararlı veri neredeyse sıfıra iner. 1986'da yaşanan tam olarak buydu.
Çözümün güzelliği, hiçbir merkezi yönetici gerektirmemesidir. Her gönderen kendi kaybına bakar, kayıp görünce geri çekilir. Milyonlarca bağımsız bilgisayar, birbirini tanımadan aynı hattı paylaşmayı başarır.
### Tıkanıklık penceresi
Gönderen, alıcının penceresinden (rwnd) ayrı bir **cwnd** tutar. Yolda onaysız en fazla ikisinin küçüğü kadar veri olabilir:
= hız ≈ min(cwnd, rwnd) / RTT
{{cwnd}}
### Evreler
1. **Yavaş başlangıç:** cwnd her RTT'de ikiye katlanır. Adı yanıltıcıdır, büyüme üsteldir.
2. **Tıkanıklıktan kaçınma:** cwnd eşik değerine (ssthresh) ulaşınca her RTT'de 1 MSS artar.
3. **Kayıpta:** üç tekrar ACK gelirse ağ hâlâ paket taşıyor demektir, pencere **yarıya** iner. Zaman aşımı olursa durum ciddidir, pencere **1 MSS**'e iner.
Bu davranışa **AIMD** (toplamsal artış, çarpımsal azalış) denir. Aynı hattı paylaşan bağlantıların zamanla eşit paya yaklaşmasını sağlayan da budur.
### Kaybın hıza etkisi
Uzun süreli bir Reno bağlantısı için yaklaşık formül (Mathis):
= hız ≈ (MSS / RTT) × 1,22 / √p
MSS 1460 bayt, RTT 50 ms, kayıp p = 0,0001 (%0,01) için 1460 × 8 / 0,05 × 122 = **yaklaşık 28,5 Mbps**. Hat 1 Gbps olsa da tek bağlantı bunu aşamaz. Kaybı 100 kat azaltmak hızı 10 kat artırır, RTT'yi yarılamak iki kat.
### Bugünkü algoritmalar
| Algoritma | Sinyali | Özelliği
| Reno | Kayıp | Klasik, ders kitaplarındaki
| CUBIC | Kayıp | Pencere zamana göre kübik büyür. Linux, Windows ve macOS'ta varsayılan
| BBR | Ölçülen hız ve en düşük RTT | Kayıp beklemez, kuyruğu doldurmamaya çalışır
| DCTCP | ECN işareti | Veri merkezi içi, kısa kuyruk
### Bufferbloat
Modemdeki aşırı büyük tampon paketi düşürmez, bekletir. Kayıp olmadığı için TCP yavaşlamaz, kuyruk dolar, ping 20 ms'den 500 ms'ye çıkar. Çözüm **aktif kuyruk yönetimidir**: **FQ-CoDel** ve **CAKE** kuyrukta fazla bekleyen paketi erken düşürür veya işaretler. **ECN** ise paketi düşürmek yerine başlıkta "tıkanıklık var" biti kurar.
$ sysctl net.ipv4.tcp_congestion_control
$ ss -ti
İkinci komut Linux'ta her bağlantının cwnd ve RTT değerini gösterir.
### Adım adım bir bağlantı
ssthresh 16 MSS ile başlayan bir bağlantıyı izleyelim. Kayıp, pencere 20 iken üç tekrar ACK ile görülsün.
| Tur | cwnd | Evre
| 1 | 1 | Yavaş başlangıç
| 2 | 2 | Yavaş başlangıç
| 3 | 4 | Yavaş başlangıç
| 4 | 8 | Yavaş başlangıç
| 5 | 16 | Eşik, artık doğrusal
| 6–9 | 17, 18, 19, 20 | Tıkanıklıktan kaçınma
| 10 | 10 | Kayıp: eşik ve pencere yarıya
| 11 | 11 | Tıkanıklıktan kaçınma
İlk dokuz turda gönderilen toplam: 1 + 2 + 4 + 8 + 16 + 17 + 18 + 19 + 20 = **105 MSS**. MSS 1460 bayt ise 153 KB. RTT 50 ms olan bir hatta bu 450 ms sürer. Ortalama hız yalnızca 2,7 Mbps'tir, hat 1 Gbps olsa bile. **Küçük dosyalar hattın hızını hiçbir zaman göremez.**
Bu yüzden bugün başlangıç penceresi 1 değil, **10 MSS**'tir. İlk turda yaklaşık 14,6 KB gönderilir. Web sitelerinin ilk ekranı bu boyuta sığdırmaya çalışması rastlantı değildir.
### Adalet
İki bağlantı aynı hattı paylaşıyor, biri 80, diğeri 20 birim alıyor olsun. İkisi de her turda 1 artar, taşma olunca ikisi de yarıya iner: 40 ve 10. Fark 60'tan 30'a düştü. Sonra birlikte artar, yine yarılanır, fark 15 olur. Zamanla paylar eşitlenir. AIMD'nin toplamsal artışı ve çarpımsal azalışı bu yakınsamayı matematiksel olarak sağlar.
Adaletin iki boşluğu vardır. RTT'si kısa olan bağlantı daha sık artar, bu yüzden daha çok pay alır. Bir uygulama 1 yerine 10 bağlantı açarsa 10 pay alır. İndirme programlarının çok bağlantı açmasının sırrı budur.
### Ölçüp karar vermek
Aktarım yavaşsa üç olası sınır vardır ve her birinin izi farklıdır:
- **Alıcı sınırı:** bildirilen pencere küçük. Alıcının tampon ayarına bakılır.
- **Ağ sınırı:** yeniden göndermeler var, cwnd testere dişi çiziyor. Kayıp aranır.
- **Uygulama sınırı:** pencere açık ama veri gelmiyor. Disk veya program yavaştır.
Paket yakalama programlarının **tcptrace** grafiği bu üçünü bir bakışta ayırır.
? Başlangıç penceresi 10 MSS ise kayıp yokken 3 RTT sonunda kaç MSS gönderilmiş olur? | 10 + 20 + 40 = 70 MSS.
? 100 Mbps hatta tek bağlantı 8 Mbps alıyor, on bağlantı toplam 80 Mbps alıyor. Ne anlarsın? | Hat dolu değil. Tek bağlantı pencere, RTT veya kayıp nedeniyle sınırlanıyor.

## Başlıkları alan alan okumak
Wireshark'ta gördüğün her satır, burada bir alana karşılık gelir. Bir başlık seç, alanlara dokun.
{{baslik}}
### Neden elle okumayı öğrenelim?
Programlar başlığı senin için çözer. Ama bir gün program "Malformed Packet" yazar veya hiç tanımadığı bir protokolle karşılaşır. O zaman ham baytlara bakmak gerekir. Bir de şu var: başlığı alan alan okuyabilen kişi, protokolün ne yapıp yapamayacağını da bilir. IPv4'te TTL 8 bit olduğu için en fazla 255 router geçilebileceğini, VLAN alanı 12 bit olduğu için 4096'dan çok VLAN olamayacağını ezberlemezsin, görürsün.
### Bir paketi elle çözmek
Yakalanan IPv4 başlığının ilk 20 baytı:
$ 45 00 00 3c 1c 46 40 00 40 06 b1 e6
$ ac 10 0a 63 ac 10 0a 0c
1. [[45]]: sürüm 4, başlık boyu 5 × 4 = 20 bayt.
2. [[003c]]: toplam boy 60 bayt. 20'si başlık, 40'ı yük.
3. [[4000]]: DF biti kurulu, parçalama yasak.
4. [[40]]: TTL 64. Büyük ihtimalle Linux veya macOS'tan, henüz router geçmemiş.
5. [[06]]: içinde TCP var.
6. [[ac100a63]]: kaynak 172.16.10.99. [[ac100a0c]]: hedef 172.16.10.12.
### Checksum doğrulaması
Başlık checksum'ı 16 bitlik sözcüklerin bire tümleyen toplamıdır. Yukarıdaki on sözcüğü toplarsan FFFF çıkar, başlık bozulmamıştır. Router TTL'i değiştirdiği için bu değeri her adımda yeniden hesaplar. IPv6'da başlık checksum'ı yoktur, bu iş diğer katmanlara bırakılmıştır.
### TTL'den işletim sistemi tahmini
Linux, macOS ve Android 64, Windows 128, birçok ağ cihazı 255 ile başlar. 117 görürsen büyük ihtimalle 128'den başlamış ve 11 router geçmiştir.
### Wireshark süzgeçleri
| Süzgeç | Gösterdiği
| [[ip.addr == 10.0.0.5]] | O adresle ilgili her şey
| [[tcp.flags.syn == 1 && tcp.flags.ack == 0]] | Yeni bağlantı istekleri
| [[tcp.analysis.retransmission]] | Yeniden gönderilenler
| [[dns.time > 0.1]] | 100 ms'den yavaş DNS yanıtları
| [[icmp.type == 3]] | Ulaşılamadı mesajları
### TCP başlığını çözmek
IP başlığından hemen sonra gelen 20 bayt:
$ c9 58 01 bb 3a 1f 00 01 00 00 00 00
$ 50 02 fa f0 9c 3e 00 00
1. [[c958]]: kaynak port. 0xC958 = **51544**. Geçici aralıkta, demek ki istemci.
2. [[01bb]]: hedef port. 0x01BB = **443**. HTTPS.
3. [[3a1f0001]]: sıra numarası.
4. [[00000000]]: onay numarası 0. Henüz onaylanacak bir şey yok.
5. [[5]]: başlık boyu 5 × 4 = 20 bayt. Seçenek yok.
6. [[02]]: bayraklar. İkilikte 0000 0010, yalnızca **SYN**. Bu, bağlantının ilk paketidir.
7. [[faf0]]: pencere 64.240 bayt.
Bayrak baytını okumak için değerleri bil: FIN 1, SYN 2, RST 4, PSH 8, ACK 16. [[12]] onaltılıkta 18'dir: 16 + 2, yani SYN-ACK. [[18]] onaltılıkta 24'tür: PSH ve ACK, yani veri taşıyan sıradan paket. [[14]] 20'dir: RST ve ACK, bağlantı reddedildi.
### Hızlı hex çevirme
Her onaltılık basamak dört bittir. İki basamaklı sayı için ilk basamağı 16 ile çarp, ikincisini ekle. 0xBB = 11 × 16 + 11 = 187. Dört basamak için ilk ikiliyi 256 ile çarp: 0x01BB = 1 × 256 + 187 = 443. Birkaç gün alıştırmayla 0x0800, 0x0050 (80) ve 0x01BB'yi gördüğün anda tanırsın.
### Doğru yerden yakalamak
Yakalamanın değeri, nereden alındığına bağlıdır. Kullanıcının bilgisayarında aldığın yakalama, paketin yola **çıktığını** gösterir, ulaştığını göstermez. Sunucuda aldığın yakalamada istek hiç yoksa sorun aradadır. İki uçta **aynı anda** yakalayıp karşılaştırmak, "bizden çıkıyor" ve "bize gelmiyor" tartışmasını bitiren tek yöntemdir. Switch üzerinden dinlemek için portun trafiği kopyalanır:
$ monitor session 1 source interface g0/5
$ monitor session 1 destination interface g0/24
### Büyük yakalamayla başa çıkmak
Yarım saatlik yakalama milyonlarca satır olabilir. Önce **Conversations** penceresini aç, en çok konuşan ikilileri gör. Sonra ilgilendiğin bağlantıya sağ tıklayıp yalnızca onu süz. **Expert Information** bölümü yeniden göndermeleri, sıfır pencereleri ve kopan bağlantıları listeler. Yakalarken de süzgeç kullan, yoksa disk dolar:
$ tcpdump -i eth0 -s 96 -w kayit.pcap host 10.0.0.5 and port 443
[[-s 96]] her paketin yalnızca ilk 96 baytını kaydeder. Başlıklar için yeterlidir ve kullanıcı verisini saklamamış olursun.
! Paket yakalamak başkasının verisini görmek demektir. Kurumda yazılı izin olmadan yapma, dosyayı iş bitince sil.
? TCP bayrak baytı 0x11 ise hangi bayraklar kuruludur? | 17 = 16 + 1, yani ACK ve FIN. Bağlantı kapanıyor.
? 0x0D3D hangi porttur? | 13 × 256 + 61 = 3389, uzak masaüstü (RDP).

# ip | IP adresleme

## İkilik sayı sistemi
Ağ cihazları adresleri ikilik düzende okur. Bir IP adresindeki her sayı (oktet) sekiz bitten oluşur, tıpkı kablodaki sekiz damar gibi. Bir bit ya 1'dir ya 0.
{{bit}}
Hepsi 1 olunca 255 eder. Bir oktetin 255'i geçememesinin sebebi budur.
### Neden ikilik?
Elektronik devrede "gerilim var" ve "gerilim yok" ayrımını yapmak kolaydır. On farklı gerilim seviyesini güvenle ayırmak zordur, biraz gürültü 6'yı 7 yapar. Bu yüzden bilgisayarlar iki durumlu çalışır. İnsanlar ise on parmağı olduğu için onluk düşünür. Ağ mühendisi ikisi arasında gidip gelmek zorundadır, çünkü ekranda 192.168.1.77 yazar ama router bunu 32 bit olarak karşılaştırır.
Basamak mantığı aynıdır. Onlukta 345 = 3 × 100 + 4 × 10 + 5 × 1. İkilikte 101 = 1 × 4 + 0 × 2 + 1 × 1 = 5. Tek fark, basamak değerinin 10 yerine 2 ile çarpılarak büyümesidir.
### Onluktan ikiliğe
Büyükten küçüğe git: sayıdan 128 çıkıyorsa 1 yaz ve çıkar, çıkmıyorsa 0 yaz. Sonra 64'e geç.
Örnek, **172**:
1. 172'den 128 çıkar: **1**, kalan 44.
2. 64 çıkmaz: **0**.
3. 32 çıkar: **1**, kalan 12.
4. 16 çıkmaz: **0**.
5. 8 çıkar: **1**, kalan 4.
6. 4 çıkar: **1**, kalan 0.
7. 2 ve 1 çıkmaz: **0 0**.
Sonuç: [[10101100]]. Kontrol et: 128 + 32 + 8 + 4 = 172.
### Onaltılık (hex) düzen
MAC ve IPv6 adresleri onaltılık yazılır. Dört bit tek basamağa karşılık gelir: 0–9, sonra A=10, B=11, C=12, D=13, E=14, F=15. Örneğin [[1010 1100]] iki parçadır: 1010 = A, 1100 = C, yani [[AC]].
### Bitlerle işlem
Ağ hesapları üç mantık işleminden ibarettir:
| İşlem | Kullanımı | Örnek (son oktet)
| AND | Ağ adresini bulmak: IP AND maske | 77 AND 224 = 64
| OR | Yayın adresini bulmak: ağ OR wildcard | 64 OR 31 = 95
| XOR | İki adres nerede ayrılıyor? | 64 XOR 96 = 32
XOR'un en soldaki 1 biti, iki adresin ortak kısmının nerede bittiğini gösterir. Özetleme hesabının temeli budur.
Programda /27 maskesi şöyle üretilir:
$ mask = (0xFFFFFFFF << (32 - 27)) & 0xFFFFFFFF
$ ag = ip & mask
$ yayin = ag | (~mask & 0xFFFFFFFF)
### Bayt sırası
Ağda çok baytlı sayılar **büyük uç önce** (big-endian, network byte order) gönderilir. x86 işlemciler tersini kullanır. Soket programlarında [[htons()]] ve [[htonl()]] bu yüzden vardır. Unutulursa 80 numaralı port 20480 olur.
### İkinin kuvvetleri cebinde olsun
| Üs | Değer | Nerede karşına çıkar?
| 2⁴ | 16 | /28 ağın boyu
| 2⁵ | 32 | /27 ağın boyu, IPv4 bit sayısı
| 2⁶ | 64 | /26, IPv6'da ağ kısmının uzunluğu
| 2⁸ | 256 | Bir oktet, /24 ağ
| 2¹⁰ | 1.024 | /22 ağ
| 2¹² | 4.096 | VLAN numarası sayısı
| 2¹⁶ | 65.536 | Port sayısı, /16 ağ
| 2²⁴ | 16.777.216 | /8 ağ, VXLAN ağ sayısı
| 2³² | 4.294.967.296 | Bütün IPv4 adresleri
Her 10 üs yaklaşık bin kat demektir. 2³⁰ yaklaşık 1 milyar, 2³² bunun 4 katıdır. Bu kestirme, hesap makinesi olmadan büyüklük tahmini yaptırır.
### Çözümlü örnek: tam bir adres
**10.200.37.142** adresini ikiliğe çevirelim.
1. 10 = 8 + 2 → 00001010
2. 200 = 128 + 64 + 8 → 11001000
3. 37 = 32 + 4 + 1 → 00100101
4. 142 = 128 + 8 + 4 + 2 → 10001110
Sonuç: 00001010.11001000.00100101.10001110. Her oktet mutlaka sekiz basamakla yazılır. 10'u 1010 diye bırakırsan sınır çizgileri kayar ve subnet hesabı yanlış çıkar. Öğrencilerin en sık yaptığı hata budur.
### Tek ve çift kestirmeleri
Bir sayının son biti 1 ise sayı tektir. Bu küçük bilgi sınavda zaman kazandırır. Ağ adresi her zaman **çifttir**, çünkü cihaz bitlerinin hepsi 0'dır. Yayın adresi her zaman **tektir**, çünkü hepsi 1'dir. İlk cihaz adresi tek, son cihaz adresi çifttir. Bulduğun ağ adresi tek sayı çıktıysa hesabı kontrol et, kesinlikle hata vardır.
### Hex ile ikilik arasında
MAC adresi [[3C:52:82]] ile başlıyorsa ilk oktet 3C = 0011 1100. En sağdaki iki bit 00: tek bir cihaza ait ve üretici tarafından verilmiş. [[A6]] ile başlıyorsa 1010 0110. Sağdan ikinci bit 1: adres yerel olarak üretilmiş, büyük ihtimalle telefonun rastgele adresi. DHCP listesinde aynı telefonun her hafta farklı adresle görünmesinin sebebi budur.
! Maskede yalnızca şu sayılar çıkar: 0, 128, 192, 224, 240, 248, 252, 254, 255. Ezberle, her subnet sorusunda işine yarar. 255.255.255.225 gibi bir maske görürsen yazım hatasıdır.
? 11000000.10101000.00001010.00000001 hangi adrestir? | 192.168.10.1.
? Ağ adresini 192.168.4.33 buldun. Doğru olabilir mi? | Hayır. Ağ adresi çift olmalıdır (/32 dışında).

## IPv4 adresinin yapısı
IPv4 adresi 32 bittir ve okunması kolay olsun diye dört oktete bölünür. İki bilgi taşır: hangi **ağ** ve o ağdaki hangi **cihaz**. Sınırın nerede olduğunu maske söyler, adresin tek başına anlamı eksiktir.
### 32 bit neden seçildi?
1970'lerin sonunda adres uzunluğu tartışılırken internet, birkaç üniversiteyi bağlayan bir deneydi. 4 milyar adres sonsuz gibi görünüyordu. Bugün bir evde bile 15–20 bağlı cihaz var. 32 bit seçimi zamanında makuldü, çünkü o günün bilgisayarları 32 bitlik sayıyı tek seferde işleyebiliyordu. Tasarım kararlarının ömrü, tasarlayanın düşündüğünden uzun olur. IPv6'nın 128 bit seçilmesinde bu ders vardır.
### Sınıflı adresleme
İnternetin ilk yıllarında sınırı ilk oktet belirliyordu. Bugün kullanılmaz ama terimleri hâlâ duyarsın.
| Sınıf | İlk oktet | Varsayılan maske
| A | 1–126 | /8
| B | 128–191 | /16
| C | 192–223 | /24
| D | 224–239 | Multicast için
| E | 240–255 | Ayrılmış
Bugün **CIDR** kullanılır: maske [[/24]], [[/27]] gibi herhangi bir uzunlukta olabilir. "C sınıfı ağ" diyen biri çoğu zaman /24'ü kastediyordur.
### Bir cihaza ne verilir?
- **IP adresi:** cihazın kendisi.
- **Alt ağ maskesi:** kimler komşu, kimler dışarıda.
- **Varsayılan ağ geçidi:** dışarı çıkış kapısı. Cihazla **aynı ağda** olmalıdır.
- **DNS sunucusu:** isimleri IP'ye çeviren adres.
### Bakmak için
$ ipconfig /all
$ ip addr show
$ ifconfig
İlki Windows, ikincisi Linux, üçüncüsü macOS içindir.
### CIDR'ın getirdiği
Sınıflı düzende 300 cihazı olan kuruma C yetmez, B verilirdi ve 65.000 adres boşa giderdi. 1993'te **CIDR** iki sorunu birden çözdü: adresler ihtiyaca göre bölündü, yan yana bloklar tek satırda duyurulup yönlendirme tablosu kısaldı.
### Adresler nereden geliyor?
IANA blokları beş bölgesel kuruma dağıtır. Türkiye **RIPE NCC** bölgesindedir. IANA'nın havuzu 2011'de, RIPE'ınki 2019'da bitti. Bugün IPv4 adresi kurumlar arasında satın alınarak devrediliyor. Bir IP'nin kime ait olduğunu görmek için:
$ whois 193.140.0.1
### İkincil adres ve sanal IP
Bir arayüze birden çok IP verilebilir. Yük dengeleyiciler ve VRRP bunu kullanır. **Anycast** ise aynı adresi dünyanın farklı yerlerindeki sunuculara verir, yönlendirme kullanıcıyı en yakınına götürür. 1.1.1.1 ve 8.8.8.8 böyle çalışır.
### Adres neden hiyerarşiktir?
MAC adresi kimlik numarasına benzer: kime ait olduğunu söyler ama nerede olduğunu söylemez. IP adresi ise posta adresi gibidir: ülke, şehir, sokak, kapı. İlk kısım büyük bölgeyi, son kısım tek kapıyı gösterir. Postacı Ankara'ya giden mektupta kapı numarasına bakmaz, yalnızca şehre bakar. Router da uzaktaki paket için yalnızca önekle ilgilenir.
Hiyerarşi olmasaydı her router dünyadaki her cihazı ayrı ayrı bilmek zorunda kalırdı. Milyarlarca satır yerine bugün yaklaşık bir milyon önek yeterlidir. Bunun bedeli, taşındığında adresinin değişmesidir. Telefonla evden kafeye gittiğinde MAC adresin aynı kalır ama IP adresin değişir.
### İki parçayı ayırmak: çalışma örneği
192.168.10.77 adresinin maskesi /24 ise ağ 192.168.10, cihaz 77'dir. Aynı adresin maskesi /26 ise ağ 192.168.10.64, cihaz bu ağın 13. adresidir (77 − 64). Maske /16 olsaydı ağ 192.168, cihaz 10.77 olurdu. **Aynı adres, üç farklı anlam.** "IP adresin ne?" sorusunun cevabı bu yüzden maskesiz eksiktir.
### Ayarları elle verirken
Sabit IP yazarken yapılan hatalar hep aynıdır. Şu sırayla kontrol et:
1. Adres kullanımda mı? Önce ping at, sonra ARP tablosuna bak. Bazı cihazlar pinge yanıt vermez ama ARP'a verir.
2. DHCP havuzunun içinde mi? Öyleyse sunucu aynı adresi yarın başkasına verir ve çakışma çıkar. Havuzun dışından seç veya rezervasyon yap.
3. Maske, ağdaki diğer cihazlarla aynı mı?
4. Ağ geçidi aynı ağda mı?
5. DNS yazıldı mı? Unutulursa "internet var ama siteler açılmıyor" şikâyeti gelir.
### Çakışma nasıl anlaşılır?
İki cihaz aynı adresi alırsa ikisi de aralıklı çalışır. Bir an biri, bir an diğeri yanıt verir. Belirtisi, ping'in düzenli aralıklarla kesilmesidir. Doğrulamak için aynı adresin MAC'ine birkaç kez bak:
$ arp -d 192.168.1.50
$ ping 192.168.1.50
$ arp -a
MAC adresi denemeler arasında değişiyorsa iki cihaz vardır. Sonra switch'in MAC tablosunda ikisini de ararsın ve portlarını bulursun.
! Adres doğru ama internet yoksa ağ geçidinin maskeye göre aynı ağda olup olmadığını kontrol et. 192.168.1.50/25 adresli bir cihaz 192.168.1.200'deki ağ geçidine ulaşamaz.
? Telefonunla başka bir ağa geçince hangi adresin değişir? | IP adresin. MAC adresi ağdan bağımsızdır (telefonlar gizlilik için ağa göre rastgele MAC kullanabilir).
? 10.1.5.9/8 ile 10.200.3.4/8 aynı ağda mı? | Evet. /8'de yalnızca ilk oktet ağdır, ikisi de 10.

## Özel, genel ve ayrılmış adresler
İnternette her adres tek olmalıdır. Dört milyar civarı IPv4 adresi herkese yetmediği için bazı aralıklar **özel ağlara** ayrıldı. Bunları herkes kendi içinde kullanır, internette yönlendirilmezler.
| Özel aralık | Yazılışı | Adres sayısı
| 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 | 16,7 milyon
| 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 | 1 milyon
| 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 | 65.536
İkinci satıra dikkat: 172.32.x.x özel **değildir**.
### Özel adres fikri nasıl doğdu?
1990'ların ortasında adreslerin biteceği görüldü. Asıl çözüm yeni bir IP sürümüydü ama yıllar alacaktı. Araya geçici bir çözüm konuldu: içeride kalan cihazlara kimsenin internette kullanmayacağı ortak aralıklar verilsin, dışarı çıkarken çevrilsin. "Geçici" çözüm otuz yıldır kullanılıyor. Dünyada aynı anda milyonlarca cihazın adresi 192.168.1.10'dur ve hiçbiri diğerini rahatsız etmez, çünkü hiçbiri o adresle internete çıkmaz.
### Başka işlere ayrılanlar
| Aralık | Görevi
| 127.0.0.0/8 | Loopback. 127.0.0.1 cihazın kendisidir
| 169.254.0.0/16 | APIPA. DHCP'den adres alınamayınca cihazın kendine verdiği adres
| 100.64.0.0/10 | Operatörlerin CGNAT için kullandığı aralık
| 224.0.0.0/4 | Multicast
| 255.255.255.255 | Bulunduğun ağdaki herkes (yerel yayın)
### CGNAT nedir?
Operatör genel adres yetmediği için birçok aboneyi tek genel IP'nin arkasına koyar. Modemin WAN adresi 100.64 ile 100.127 arasında başlıyorsa CGNAT arkasındasın. Bu durumda port yönlendirme dışarıdan çalışmaz. Operatörden genel IP istemen veya VPN gibi bir yol kullanman gerekir.
### Neden 172.16.0.0/12?
İkilikte 16 = 0001 0000, 31 = 0001 1111. İlk dört bit ortaktır (0001). Maske ilk oktetin 8 biti ile bu 4 biti kapsar: 8 + 4 = /12. Aralığın 32'de değil 31'de bitmesi buradan gelir.
### Belgelerde kullanılan adresler
Örnek yazarken gerçek adres kullanma. Bunun için ayrılmış aralıklar vardır: **192.0.2.0/24**, **198.51.100.0/24**, **203.0.113.0/24** ve IPv6'da **2001:db8::/32**. Bu uygulamadaki dış adresler de bunlardandır.
### Bogon süzme
İnternet sınırında, kaynağı özel veya ayrılmış aralıkta olan paketler düşürülür. Dışarıdan gelen bir pakette 10.x.x.x kaynağı görülmesi ya hata ya sahteciliktir. Bu kural **BCP 38** olarak bilinir ve sahte kaynaklı DDoS saldırılarını azaltır.
### Hangi aralığı seçmeli?
Ev modemlerinin neredeyse tamamı 192.168.0.0 veya 192.168.1.0 ile gelir. Kurumda bunları seçersen VPN ile bağlanan personelin evdeki ağıyla çakışırsın. 10.0.0.0/8 en geniş alandır ve büyük kurumlar bunu kullanır. Ama herkes 10.0.0.0/24 veya 10.1.1.0/24'ten başladığı için iki şirket birleşince çakışma çıkar. Pratik öneri, 10'un içinde ortalardan rastgele bir /16 seçmektir, örneğin 10.87.0.0/16. 172.16.0.0/12 ise en az kullanılan aralıktır, çakışma ihtimali düşüktür. Kapsayıcı yazılımlarının bir kısmı 172.17.0.0/16'yı varsayılan aldığından yalnızca o bölüme dikkat et.
### Çakışan ağlar birleşince
İki şirket birleşti, ikisi de 10.0.0.0/24 kullanıyor. Aralarına VPN kurulunca A'daki 10.0.0.5, B'deki 10.0.0.5'e ulaşamaz, paketi kendi ağında arar. Üç çözüm vardır:
- Bir tarafı yeniden numaralandırmak. En doğrusu, en yorucusu.
- İki yönlü NAT: B'nin ağı A'ya 10.99.0.0/24 gibi görünür. Çabuk kurulur, sonradan herkesin kafasını karıştırır.
- Yalnızca gereken birkaç sunucuyu çevirmek. Orta yol.
İlk gün adres planı yaparken harcanan bir saat, birleşme gününde haftalar kazandırır.
### Adresi görünce ne düşünmelisin?
| Gördüğün | Anlamı
| 169.254.x.x | DHCP'ye ulaşamadı
| 0.0.0.0 | Henüz adresi yok veya "bütün arayüzler"
| 127.0.0.1 | Cihazın kendisi
| 100.64–100.127 | Operatör CGNAT'ı veya bazı VPN ağları
| 172.17.0.x | Büyük ihtimalle kapsayıcı ağı
| 224.0.0.5 | OSPF router'larının konuştuğu çoklu yayın adresi
| 239.x.x.x | Kurum içi çoklu yayın, örneğin IPTV
| 255.255.255.255 | Adres isteyen bir cihaz
### Çoklu yayın biraz daha yakından
IPTV'de bir kanalı 200 daire izliyor olsun. Tekil yayında sunucu aynı görüntüyü 200 kez gönderir: 8 Mbps × 200 = 1,6 Gbps. Çoklu yayında **tek kopya** gönderir, ağ yalnızca yolların ayrıldığı yerde çoğaltır. Cihazlar **IGMP** ile "ben bu gruptayım" der. Switch bu mesajları dinlerse (**IGMP snooping**) yayını yalnızca isteyen portlara verir. Dinlemezse çoklu yayın, yayın gibi bütün portlara taşar ve yavaş cihazları boğar. Kamera sistemi eklendikten sonra Wi-Fi'ın çökmesinin bilinen sebeplerinden biri budur.
! Bilgisayarda 169.254 ile başlayan adres görürsen IP çakışması arama. Cihaz DHCP sunucusuna ulaşamıyordur: kabloya, VLAN'a ve DHCP sunucusuna bak.
? Kurumda neden 192.168.1.0/24 kullanmaktan kaçınılır? | Personelin ev ağı büyük ihtimalle aynıdır. VPN ile bağlanınca adresler çakışır.
? 172.20.5.1 özel adres midir, 172.33.5.1? | İlki özeldir (16–31 arası). İkincisi genel adrestir.

## NAT ve PAT
Özel adresler internette yönlendirilmediği için çıkışta genel adrese çevrilmeleri gerekir. Bu işe **NAT** denir. Evdeki bütün cihazların tek genel IP ile internete çıkması, portları da çeviren **PAT** sayesindedir.
{{nat}}
### Bir bağlantının NAT'tan geçişi
Bilgisayarın 192.168.1.20, modemin genel adresi 203.0.113.7 olsun. 198.51.100.80 adresli bir siteye bağlanıyorsun.
1. Paket çıkar: 192.168.1.20:51544 → 198.51.100.80:443.
2. Modem tabloya bakar, kayıt yok. Boş bir port seçer, örneğin 40001, ve satırı yazar.
3. Paketi değiştirir: 203.0.113.7:40001 → 198.51.100.80:443. IP ve TCP checksum'larını yeniden hesaplar.
4. Site yanıtı 203.0.113.7:40001'e yollar. Senin iç adresini hiç görmez.
5. Modem 40001'i tabloda bulur, hedefi 192.168.1.20:51544 yapar ve içeri verir.
Tablo satırı sonsuza dek durmaz. TCP'de FIN görülünce kısa süre sonra, UDP'de ise genellikle 30–120 saniye sessizlikten sonra silinir. İnternet telefonunun "bir süre sonra çağrı gelmiyor" sorunu buradan çıkar. Telefon düzenli küçük paket yollayarak satırı canlı tutar (**keep-alive**).
### Türleri
- **Statik NAT:** bir özel adres hep aynı genel adrese çevrilir. Dışarıdan erişilecek sunucularda kullanılır.
- **Dinamik NAT:** özel adresler bir havuzdaki genel adresleri sırayla kullanır.
- **PAT (NAT overload):** binlerce bağlantı tek genel IP'yi farklı portlarla paylaşır. En yaygını budur.
### Port yönlendirme
İçeriden başlayan bağlantıda tablo kendiliğinden dolar. Dışarıdan gelen bağlantı için ise tabloda kayıt yoktur, router paketi kime vereceğini bilemez. **Port yönlendirme** bu kaydı elle yazmaktır: "genel IP'nin 8443 portuna geleni 192.168.1.10'un 443 portuna ver".
### Router'da PAT kurulumu
$ access-list 1 permit 192.168.1.0 0.0.0.255
$ ip nat inside source list 1 interface g0/0 overload
$ interface g0/1
$  ip nat inside
$ interface g0/0
$  ip nat outside
### Port sayısının sınırı
Tek genel IP'de kaynak port 16 bittir. İlk 1024'ü çıkarınca yaklaşık **64.500** eşzamanlı eşleşme kalır (aynı hedef ve protokol için). Bir kullanıcının tarayıcısı 100–300 bağlantı açabilir. Operatör CGNAT'ta aboneye port bloğu ayırır, örneğin 1024 port. 64 abone tek IP'yi böyle paylaşır.
### NAT türleri ve uçtan uca bağlantı
Oyun ve görüşme uygulamaları iki NAT arkasındaki cihazı doğrudan konuşturmak ister. **STUN** ile dış adres ve port öğrenilir, iki taraf aynı anda birbirine paket yollayıp delik açar (**hole punching**). NAT her hedef için farklı dış port veriyorsa (**simetrik NAT**) bu tutmaz ve trafik **TURN** sunucusundan aktarılır.
### NAT ne bozar?
IP adresini verinin içinde taşıyan protokoller zorlanır. FTP aktif modda ve SIP'te NAT cihazının yükü de düzeltmesi gerekir (**ALG**). IPsec AH ise değişen IP başlığını bozulma sayar ve NAT'tan geçemez.
### Dört terim
Kitaplarda geçen iç ve dış yerel, genel terimleri karışıktır ama sorulur:
| Terim | Örnekte
| Inside local | 192.168.1.20, içeridekinin gerçek adresi
| Inside global | 203.0.113.7, içeridekinin dışarıdan görünen adresi
| Outside global | 198.51.100.80, dıştakinin gerçek adresi
| Outside local | 198.51.100.80, dıştakinin içeriden görünen adresi
İlk kelime cihazın **nerede** durduğunu, ikinci kelime adrese **nereden** bakıldığını söyler.
### Port yönlendirme çalışmıyorsa
"Kamera portunu açtım, dışarıdan girilmiyor." Sırayla:
1. Modemin WAN adresi ile internetteki "IP adresim nedir" sayfası aynı mı? Farklıysa CGNAT arkasındasın, yönlendirme işe yaramaz.
2. İçerideki cihazın IP'si değişmiş olabilir mi? Yönlendirilen cihaza rezervasyon yap.
3. Cihazın kendisi iç ağdan o portta yanıt veriyor mu?
4. Cihazın ağ geçidi doğru mu? Yanlışsa istek gelir ama yanıt dönmez.
5. Testi evin **dışından**, örneğin mobil veriyle yap. Birçok modem içeriden kendi genel adresine dönüşü (**hairpin NAT**) desteklemez, içeriden test hep başarısız görünür.
### Hesap: kaç kullanıcı sığar?
Tek genel IP'de yaklaşık 64.500 kullanılabilir port var. Yoğun bir kullanıcı aynı anda 300 bağlantı açıyor. 64.500 / 300 = **215 kullanıcı**. 1500 kişilik kurumda en az 1500 / 215 = 7 genel adreslik havuz gerekir. Gerçekte aynı port farklı hedefler için yeniden kullanılabildiğinden durum biraz daha iyidir. Yine de büyük Wi-Fi ağlarında "internet bazen açılmıyor" şikâyetinin arkasında dolmuş NAT tablosu sık görülür:
$ show ip nat statistics
### Kayıt tutma yükümlülüğü
Dışarıdan bakınca bütün kurum tek IP'dir. Bir şikâyet geldiğinde hangi kullanıcının o saniyede hangi porttan çıktığını bulman gerekir. Bu yüzden NAT kayıtları tutulur: zaman, iç adres, dış port, hedef. Kayıtların saati NTP ile doğru değilse bulduğun kişi yanlış kişi olur.
! NAT bir güvenlik duvarı değildir. İçeriyi gizler gibi görünür ama trafiği denetlemez. Dışarıya kamera veya uzak masaüstü portu açmak yerine VPN kullan.
? Modemin WAN adresi 100.72.14.9. Port yönlendirme çalışır mı? | Hayır. Bu aralık CGNAT'tır, asıl genel adres operatörün cihazındadır.
? NAT tablosu yeniden başlatmada silinirse açık bağlantılara ne olur? | Kopar. Dönen paketlerin karşılığı tabloda yoktur, uygulamalar yeniden bağlanır.

## IPv6'ya giriş
IPv4 adresleri tükendiği için IPv6 geliştirildi. Adres **128 bittir**, dörder onaltılık basamaktan oluşan sekiz grupla yazılır.
{{v6}}
### 128 bit ne kadar büyük?
IPv4'te 4,3 milyar adres vardır. IPv6'da 340 trilyon kere trilyon kere trilyon. Karşılaştırmak için: tek bir ev ağına verilen /64 blokta, bütün IPv4 internetinin 4 milyar katı adres bulunur. Bu bolluk savurganlık için değil, düşünme biçimini değiştirmek içindir. IPv4'te "bu ağa kaç adres yeter?" diye sorarsın. IPv6'da bu soru anlamsızdır, her ağ /64'tür. Sorulan şey "kaç **ağ** gerekiyor?" olur.
### Kısaltma kuralları
- Her grubun **başındaki** sıfırlar silinebilir. Sondakiler silinmez.
- Art arda gelen sıfır grupları **bir kez** [[::]] ile yazılır. İki kez yazılırsa kaç grup olduğu anlaşılmaz.
### Adres türleri
| Tür | Başlangıcı | IPv4'teki benzeri
| Global unicast | 2000::/3 | Genel adres
| Unique local | fc00::/7 | Özel adres
| Link-local | fe80::/10 | 169.254, ama burada her arayüzde hep vardır
| Multicast | ff00::/8 | Multicast
| Loopback | ::1 | 127.0.0.1
### Neler değişti?
- **Broadcast yoktur**, yerini multicast aldı.
- ARP yerine **NDP** kullanılır.
- Yerel ağ neredeyse her zaman **/64**'tür. Cihaz sayısı hesaplamana gerek kalmaz.
- Cihaz adresini DHCP olmadan, router duyurusuyla kendisi oluşturabilir. Buna **SLAAC** denir.
- NAT'a ihtiyaç yoktur, bu yüzden güvenlik duvarı kuralları daha da önemlidir.
Bugün çoğu ağ ikisini birlikte çalıştırır. Buna **dual stack** denir.
### Başlık neden sadeleşti?
IPv6 başlığı sabit **40 bayttır**. Checksum, parçalama alanları ve başlık boyu kaldırıldı, router'ın işi azaldı. İsteğe bağlı bilgiler **uzantı başlıklarına** taşındı. Yolda parçalama yoktur, yalnızca gönderen parçalar.
### Adres planı
Operatör kuruma genellikle **/48** verir. Yerel ağ /64 olduğundan arada 16 bit kalır: **65.536 alt ağ**. Planı dörder bitlik (tek onaltılık basamak) sınırlarla yapmak okumayı kolaylaştırır: 2001:db8:abcd:**1**0**20**::/64 içinde 1 bina, 020 VLAN olabilir.
Ev kullanıcısına çoğunlukla /56 verilir: 256 alt ağ.
### Kısaltma alıştırması
| Uzun yazılış | Doğru kısaltma
| 2001:0db8:0000:0000:0000:0000:0000:0001 | 2001:db8::1
| fe80:0000:0000:0000:0210:5aff:feaa:20a2 | fe80::210:5aff:feaa:20a2
| 2001:0db8:0000:0001:0000:0000:0000:0010 | 2001:db8:0:1::10
| 0000:0000:0000:0000:0000:0000:0000:0000 | ::
Üçüncü satırda iki sıfır dizisi var. **Daha uzun olan** kısaltılır, kısa olan 0 olarak kalır. Diziler eşit uzunluktaysa **ilki** kısaltılır. Harfler küçük yazılır. Bu kurallar RFC 5952'de toplanmıştır, amacı aynı adresin herkeste aynı görünmesidir. Kayıtlarda arama yaparken bunun kıymetini anlarsın.
### Bir arayüzde neden dört adres var?
IPv6'lı bir bilgisayarda [[ip -6 addr]] yazınca birkaç adres görürsün. Hepsi normaldir:
- **fe80::** ile başlayan link-local. Yalnızca o kabloda geçerlidir, ağ geçidiyle konuşurken kullanılır.
- Kalıcı genel adres. Dışarıdan erişim için kullanılabilir.
- **Geçici** genel adres. Web'de gezerken kullanılır, günde bir değişir ve seni izlemeyi zorlaştırır.
- Kurumda varsa fd ile başlayan yerel adres.
Link-local adrese ping atarken arayüzü de yazman gerekir, çünkü aynı fe80 öneki her arayüzde vardır:
$ ping fe80::1%eth0
### Tarayıcıda ve komutlarda yazım
Adresin içinde iki nokta olduğu için port numarası karışır. Bu yüzden adres köşeli parantez içine alınır, port dışarıda kalır:
$ http://[2001:db8::10]:8080/
Birçok komut da IPv6'yı ayrıca belirtmeni ister, örneğin [[ping -6]] ve [[traceroute -6]].
### Çözümlü örnek: önekten ağ çıkarmak
Kuruma 2001:db8:a5::/48 verildi. 3 bina, her binada 20 VLAN var.
1. /48 ile /64 arasında 16 bit, yani dört onaltılık basamak boş.
2. İlk basamak bina: 1, 2, 3.
3. Son üç basamak VLAN numarası olsun. VLAN 30 doğrudan 030 yazılır.
4. 2. binanın 30 numaralı VLAN'ı: **2001:db8:a5:2030::/64**.
5. Binanın tamamını tek satırla duyurmak: **2001:db8:a5:2000::/52**.
Adresi okuyan herkes binayı ve VLAN'ı görür. 15 binaya kadar plan değişmeden büyür.
### IPv6'ya geçerken ilk adımlar
Bütün kurumu bir gecede çevirmek gerekmez. Önce dışarıya bakan web ve DNS sunucularına IPv6 adresi verilir. Sonra internet çıkışı ve güvenlik duvarı hazırlanır. Ardından deneme amacıyla bilgi işlem VLAN'ında açılır. En son kullanıcı ağlarına yayılır. Her adımda izleme, kayıt ve güvenlik kurallarının IPv6'yı da kapsadığı kontrol edilir.
! Güvenlik kuralını yalnızca IPv4 için yazıp IPv6'yı unutmak sık yapılan bir hatadır. Ağda IPv6 açıksa aynı kuralı orada da yaz.
? 2001:db8:0:0:1:0:0:1 nasıl kısaltılır? | 2001:db8::1:0:0:1. İki dizi eşit uzunlukta, ilki kısaltılır.
? Bir /56 içinde kaç /64 vardır? | 2 üzeri 8 = 256.

## Parçalama, ICMP ve yol MTU'su
IP **elinden gelenin en iyisini** (best effort) sunar: sıra, teslim ve tekillik garantisi yoktur. Sorun olduğunda haber verme işi **ICMP**'nindir.
### ICMP olmasaydı
Router bir paketi iletemediğinde onu atar. Gönderen hiçbir şey bilmez, yanıtı beklemeye devam eder. ICMP bu sessizliği bozar: "ağa giden yolum yok", "paketin çok büyük", "TTL bitti" der. Bir hata mesajı, hataya yol açan paketin **IP başlığını ve ilk 8 baytını** da içinde taşır. Böylece gönderen, hangi bağlantının sorunlu olduğunu anlar. 8 bayt seçilmesi rastgele değildir, TCP ve UDP'nin port numaraları tam oradadır.
İki kural döngüyü önler. ICMP hatası için yeniden ICMP hatası üretilmez. Yayın adresine giden paket için de üretilmez, yoksa tek pakete yüzlerce yanıt dönerdi.
### Parçalama nasıl olur?
4000 baytlık paket (20 başlık + 3980 veri) MTU'su 1500 olan hatta girsin. Her parça en fazla 1480 bayt veri taşır ve **ofset 8 baytın katı** olarak yazılır.
| Parça | Veri | Toplam boy | Ofset alanı | MF
| 1 | 1480 | 1500 | 0 | 1
| 2 | 1480 | 1500 | 185 | 1
| 3 | 1020 | 1040 | 370 | 0
1480 / 8 = 185. **MF** (more fragments) son parçada 0 olur. Parçalar yalnızca **hedefte** birleştirilir. Biri kaybolursa hepsi çöpe gider, bu yüzden parçalamadan kaçınılır.
### Yol MTU'sunu bulmak (PMTUD)
Gönderen paketlere **DF** (parçalama) biti koyar. Paket bir hatta sığmazsa router onu düşürür ve ICMP "parçalama gerekli, MTU şu" (tür 3, kod 4) gönderir. IPv6'da karşılığı "Packet Too Big" (tür 2) mesajıdır.
Güvenlik duvarı bütün ICMP'yi engellerse bu mesaj gelmez. Küçük paketler geçer, büyükler sessizce kaybolur: **PMTUD kara deliği**. SSH bağlanır ama [[ls -l]] çıktısında donar. Elle bulmak için:
$ ping -f -l 1472 hedef
$ ping -M do -s 1472 hedef
$ ping -D -s 1472 hedef
Sırasıyla Windows, Linux ve macOS. 1472 + 8 ICMP + 20 IP = 1500. Geçmezse küçült. Pratik çözüm router'da **MSS sıkıştırmadır**:
$ ip tcp adjust-mss 1452
1452, PPPoE hattı içindir: 1492 − 40.
### ICMP türleri
| Tür | Kod | Anlamı
| 0 / 8 | 0 | Yankı yanıtı / isteği (ping)
| 3 | 0 | Ağa ulaşılamıyor
| 3 | 1 | Cihaza ulaşılamıyor
| 3 | 3 | Port kapalı (UDP)
| 3 | 4 | Parçalama gerekli
| 3 | 13 | Yönetici engelledi
| 5 | 0–3 | Yönlendirme önerisi (redirect)
| 11 | 0 | TTL doldu (traceroute bunu kullanır)
### ping'in söyledikleri
$ 64 bytes from 203.0.113.10: icmp_seq=4 ttl=52 time=38.4 ms
- **icmp_seq** atlıyorsa paket kaybolmuştur. 1, 2, 5 görüyorsan 3 ve 4 yok.
- **ttl** 52 ise büyük ihtimalle 64'ten başlamış, 12 router geçmiştir. Değer denemeler arasında değişiyorsa yol değişiyordur.
- **time** ilk satırda belirgin yüksekse ARP beklenmiştir, önemsizdir.
Ping'in gitmemesi cihazın kapalı olduğunu kanıtlamaz. Birçok bilgisayar ve sunucu varsayılan olarak pinge yanıt vermez. Aynı ağdaysa ARP tablosuna bak: MAC adresi görünüyorsa cihaz oradadır.
### Çözümlü örnek: iki kez parçalanma
3000 baytlık paket (20 başlık, 2980 veri) önce MTU 1500, sonra MTU 1000 olan hattan geçsin.
1. İlk hat: parça başına en fazla 1480 veri. Parçalar **1480**, **1480**, **20** bayt veri. Ofset: 0, 185, 370.
2. İkinci hat: 1000 − 20 = 980, ama 8'in katı olmalı: **976**.
3. 1480'lik ilk parça yeniden bölünür: 976 ve 504. Ofset: 0 ve 122.
4. İkinci 1480'lik parça: 976 ve 504. Ofset: 185 ve 185 + 122 = 307.
5. 20 baytlık son parça sığar, ofset 370.
Hedefe **5 parça** ulaşır. 504 / 8 = 63 ve 122 + 63 = 185, ofsetler birbirine tam oturuyor. MF biti yalnızca en son parçada 0'dır. Beş parçadan biri kaybolursa 3000 baytın tamamı yeniden gönderilir.
### MTU sorununu tanımak
Belirtiler hep aynı kalıptadır: ping gider, bağlantı kurulur, küçük yanıtlar gelir, büyük veri gelince **donar**. Çoğunlukla VPN, PPPoE veya tünel eklendikten sonra başlar. Sınırı bulmak için ikiye bölerek ara: 1472 geçmiyor, 1300 geçiyor, 1386 geçiyor, 1430 geçmiyor... Birkaç denemede tam değere ulaşırsın.
| Taşıma | Tipik MTU | TCP MSS
| Düz Ethernet | 1500 | 1460
| PPPoE | 1492 | 1452
| GRE tüneli | 1476 | 1436
| IPsec (şifrelemeye göre) | 1400 civarı | 1360 civarı
| Jumbo Ethernet | 9000 | 8960
**Jumbo çerçeve** depolama ağlarında başlık yükünü ve işlemciyi azaltır. Ancak yoldaki **bütün** cihazlarda açık olmalıdır. Tek switch'te unutulursa küçük paketler geçer, büyükler kaybolur ve en zor bulunan arızalardan biri doğar.
! Güvenlik gerekçesiyle bütün ICMP'yi kapatma. En az tür 3 ve tür 11'e izin ver. IPv6'da ICMPv6 kapatılırsa NDP çalışmaz ve ağ tamamen durur.
? ttl=117 görüyorsun. Kaç router geçilmiş olabilir? | Büyük ihtimalle 128 − 117 = 11.
? MTU 1500 iken 1480 baytlık ping (-s 1480) DF ile gider mi? | Hayır. 1480 + 8 + 20 = 1508 eder, sığmaz.

## IPv6 ileri: NDP, SLAAC ve geçiş
IPv6 yalnızca uzun adres değildir. Komşu bulma, adres alma ve router keşfi tek protokolde, **ICMPv6** üzerinde birleşir.
### Bilgisayar açılınca ne olur?
IPv6'lı bir ağa kablo takıldığında, sen daha hiçbir şey yapmadan şu konuşma geçer:
1. Bilgisayar fe80 ile başlayan bir adres üretir ve "bunu kullanan var mı?" diye sorar. Bir saniye kadar bekler.
2. Yanıt gelmezse adresi alır ve "burada router var mı?" diye seslenir (RS).
3. Router "ben varım, önekim 2001:db8:a5:2030::/64, ömrü şu kadar" der (RA).
4. Bilgisayar öneke kendi ürettiği 64 biti ekler, bunun da tekil olduğunu yoklar.
5. RA'da DNS bilgisi varsa (**RDNSS**) onu da alır. Yoksa DHCPv6'ya sorar.
Hiçbir sunucu kayıt tutmadı, kimse adres dağıtmadı. Bu sadelik evde güzeldir. Kurumda ise "bu adres dün kimdeydi?" sorusunu zorlaştırır. Bu yüzden kurumlar komşu tablosunu düzenli kaydeder veya DHCPv6 kullanır.
### NDP mesajları
| Mesaj | Tür | Görevi
| Router Solicitation | 133 | "Burada router var mı?"
| Router Advertisement | 134 | Önek, ağ geçidi, bayraklar
| Neighbor Solicitation | 135 | "Bu adres kimde?" (ARP isteğinin yerine)
| Neighbor Advertisement | 136 | "Bende, MAC adresim bu"
| Redirect | 137 | Daha iyi ilk adım var
Komşu sorgusu herkese değil, **solicited-node multicast** adresine gider: ff02::1:ff ile adresin son 24 biti. Aranan 2001:db8::a1:0:1 ise sorgu **ff02::1:ff00:1** adresine gönderilir. Çoğu cihaz bu sorguyu duymaz bile, ARP yayınından büyük farkı budur.
### SLAAC adım adım
1. Arayüz açılınca **link-local** adres üretilir (fe80::/10).
2. **DAD**: adres başkasında var mı diye sorulur. Yanıt yoksa kullanılır.
3. RS gönderilir, router RA ile yanıtlar.
4. RA'daki /64 önek ile cihazın ürettiği 64 bitlik kısım birleşir.
5. Ağ geçidi olarak RA'nın geldiği **link-local** adres yazılır.
Eskiden son 64 bit MAC adresinden türetilirdi (**EUI-64**: ortaya FFFE eklenir, 7. bit ters çevrilir). 3C:52:82:1A:4F:09 için 3e52:82ff:fe1a:4f09. Bu, cihazın her ağda tanınmasına yol açtığından bugün **rastgele ve geçici** adresler kullanılır.
### RA bayrakları
| M | O | Sonuç
| 0 | 0 | Yalnızca SLAAC
| 0 | 1 | Adres SLAAC, DNS gibi bilgiler DHCPv6
| 1 | – | Adres DHCPv6'dan
Ağ geçidi her durumda RA'dan öğrenilir. DHCPv6 ağ geçidi **dağıtmaz**.
### Geçiş yöntemleri
- **Dual stack:** ikisi birden. En temizi, iki ağ yönetmek demektir.
- **NAT64 ve DNS64:** yalnızca IPv6 olan istemciyi IPv4 sunucuya ulaştırır. **64:ff9b::/96** öneki kullanılır.
- **464XLAT:** mobil operatörlerde yaygın.
- **6in4, GRE tünel:** IPv6'yı IPv4 içinde taşır.
Tarayıcılar iki protokolü yarıştırıp hızlı bağlananı kullanır (**Happy Eyeballs**). Bozuk IPv6'nın fark edilmemesinin sebebi de budur.
### SLAAC mı, DHCPv6 mı?
| | SLAAC | DHCPv6
| Adresi kim seçer? | Cihaz | Sunucu
| Kayıt tutulur mu? | Hayır | Evet
| Sabit adres verilebilir mi? | Cihazda elle | Rezervasyonla
| Destek | Her cihaz | Bazı telefonlar desteklemez
Yaygın bir mobil işletim sistemi DHCPv6 ile adres almayı uzun süredir desteklemez. Misafir ve telefon ağlarında bu yüzden SLAAC açık bırakılır.
### NAT64 nasıl çalışır?
Yalnızca IPv6 adresi olan bir telefon, yalnızca IPv4 adresi olan bir siteye ulaşmak istiyor. Site 192.0.2.33 adresinde.
1. Telefon DNS'e IPv6 kaydını (AAAA) sorar. Böyle bir kayıt yoktur.
2. **DNS64** sunucusu IPv4 adresini alır ve 64:ff9b::/96 önekinin sonuna yazar: 192 = c0, 0 = 00, 2 = 02, 33 = 21. Sonuç **64:ff9b::c000:221**.
3. Telefon bu adrese bağlanır. Paket **NAT64** cihazına gelir.
4. Cihaz son 32 bitten 192.0.2.33'ü çıkarır, paketi IPv4'e çevirip gönderir.
Telefon karşısındakinin IPv4 olduğunu hiç bilmez. Tek sorun, IP adresini doğrudan yazan eski uygulamalardır. Mobil uygulama mağazalarının uygulamaları yalnızca IPv6 olan ağda denemesinin sebebi budur.
### EUI-64'ü elle yapmak
MAC adresi 00:1A:2B:3C:4D:5E olsun.
1. Ortadan böl: 00:1A:2B ve 3C:4D:5E.
2. Araya FF:FE koy: 00:1A:2B:**FF:FE**:3C:4D:5E.
3. İlk oktetin 7. bitini çevir: 00 = 0000 0000 → 0000 00**1**0 = **02**.
4. Sonuç: [[021a:2bff:fe3c:4d5e]]. Link-local adres **fe80::21a:2bff:fe3c:4d5e** olur.
Adresin ortasında **ff:fe** görürsen MAC'ten türetilmiştir. Router ve switch'lerde hâlâ sık rastlanır, bilgisayarlarda ise rastgele üretim yaygındır.
### Güvenlikte değişenler
IPv4'te bir /24'ü taramak saniyeler sürer. IPv6'da /64'ü sırayla taramak pratikte olanaksızdır. Ama bu, cihazların bulunamayacağı anlamına gelmez. Yöneticiler sunuculara ::1, ::10, ::53 gibi kolay adresler verir, saldırgan da önce bunları dener. Tarama zorluğuna güvenme, güvenlik duvarını yine de yaz. Kurallarda ICMPv6'nın gerekli türlerini (1, 2, 3, 4 ve NDP için 133–137) açık bırak.
! Ağda IPv6 kullanmıyorum demek yetmez. Bilgisayarlar IPv6'yı açık tutar. Sahte bir RA gönderen cihaz bütün trafiği üzerine çekebilir. Switch'te **RA Guard** aç.
? 64:ff9b::cb00:710a hangi IPv4 adresini taşır? | cb = 203, 00 = 0, 71 = 113, 0a = 10. Yani 203.0.113.10.
? Adresin ortasında ff:fe görmek neyi düşündürür? | Adresin MAC'ten EUI-64 ile türetildiğini.

# subnet | Alt ağlara bölme

## Alt ağ maskesi
IP adresi iki parçadır: **ağ kısmı** ve **cihaz kısmı**. Sınırı alt ağ maskesi çizer. Maskede ağ bitleri 1, cihaz bitleri 0'dır.
{{maske}}
### Apartman benzetmesi
Yüz daireli tek bir bina düşün. Kapıcı bir duyuru yapacaksa yüz kapıyı çalar. Bir dairede yangın çıksa duman bütün binaya yayılır. Aynı yüz daireyi onar dairelik on binaya bölersen duyuru yalnızca ilgili binada yapılır, yangın yan binaya geçmez, her binanın kapısına ayrı kilit takabilirsin. Subnet'in yaptığı budur. Daire sayısı artmaz, hatta her binanın girişi ve çatısı için yer ayırdığından biraz azalır. Karşılığında düzen, güvenlik ve arıza sınırı kazanırsın.
Buradaki "giriş ve çatı" ağ adresi ile yayın adresidir. Ağı ne kadar çok parçaya bölersen o kadar çok adresi bu iş için harcarsın.
### Neden bölüyoruz?
- Yayın trafiği küçük parçalarda kalır.
- Muhasebe, misafir ve kamera ağları birbirinden ayrılır.
- Güvenlik kuralı tek tek cihaza değil, ağın tamamına yazılır.
- Adresler ihtiyaca göre dağıtılır, boşa gitmez.
### Cihaz sayısı
Cihaz bitlerini say, 2'nin o kadar üssünü al ve **2 çıkar**. Çıkan iki adres ağ adresi ve yayın adresidir.
| Maske | Yazılışı | Toplam adres | Cihaza verilebilir
| /24 | 255.255.255.0 | 256 | 254
| /25 | 255.255.255.128 | 128 | 126
| /26 | 255.255.255.192 | 64 | 62
| /27 | 255.255.255.224 | 32 | 30
| /28 | 255.255.255.240 | 16 | 14
| /29 | 255.255.255.248 | 8 | 6
| /30 | 255.255.255.252 | 4 | 2
/31 ve /32 özel durumlardır. /31 iki yönlendirici arasındaki bağlantıda, /32 tek bir cihazı göstermek için kullanılır.
### Maskenin matematiği
/p uzunluğundaki bir ağda:
= adres sayısı = 2^(32 − p)        cihaz = 2^(32 − p) − 2
/p ağını /q ağlarına bölersen **2^(q − p)** alt ağ çıkar. /16'yı /24'lere bölmek 2⁸ = 256, /22'yi /26'lara bölmek 2⁴ = 16 ağ verir.
### Alt ağ boyu nasıl seçilir?
Tek yayın alanında cihaz sayısı arttıkça ARP ve yayın yükü büyür, arıza da daha çok kişiyi etkiler. Kablolu ağda **/24** alışılmış sınırdır. Yoğun Wi-Fi'da /22 veya /21 görülür, çünkü cihazlar dolaşırken IP değiştirmesin istenir ve denetleyici yayınları süzer.
/31 kullanımı **RFC 3021** ile tanımlıdır: noktadan noktaya hatta yayın adresine gerek yoktur, iki adresin ikisi de kullanılır. Binlerce bağlantısı olan operatör için adreslerin yarısını kurtarır.
### Maske bir cetveldir
Maskeyi adresin üstüne konan şeffaf bir cetvel gibi düşün. Cetvelin mavi kısmının altında kalan bitler ağdır, turuncu kısmın altında kalanlar cihazdır. Cetveli sağa kaydırınca ağ kısmı uzar, ağ sayısı artar, her ağ küçülür. Sola kaydırınca tersi olur. **Adres hiç değişmez, yalnızca nasıl okunduğu değişir.**
Maskede 1'ler hep solda, 0'lar hep sağda bitişiktir. 255.255.0.255 gibi bir maske yazılamaz, çünkü cetvel ortadan delinemez.
### Üç yazım, tek anlam
| Yazım | Örnek | Nerede?
| Noktalı onluk | 255.255.255.224 | Bilgisayar ayarı, arayüz yapılandırması
| Önek (CIDR) | /27 | Belgeler, modern cihazlar
| Wildcard | 0.0.0.31 | ACL ve OSPF satırları
Üçü arasında hızlı geçiş yapabilmek gerekir. /27 için: 27 − 24 = 3 bit dolu, 128 + 64 + 32 = 224. Wildcard ise 255 − 224 = 31.
### Çözümlü örnek: 172.16.40.0/22
1. /22 üçüncü oktette biter. 22 − 16 = 6 bit dolu: 128 + 64 + 32 + 16 + 8 + 4 = **252**. Maske 255.255.252.0.
2. Cihaz biti 32 − 22 = 10. Toplam 1024 adres, cihaza **1022**.
3. Blok boyu üçüncü oktette 256 − 252 = **4**. Ağ 172.16.40.0'dan başlar, 172.16.43.255'te biter.
4. Yani bu tek ağ, dört adet /24 kadardır: 40, 41, 42 ve 43.
Öğrencilerin takıldığı yer şudur: 172.16.41.0 ve 172.16.42.255 bu ağda **sıradan cihaz adresleridir**. Sonu 0 veya 255 olan her adres ağ veya yayın adresi değildir. Karar veren son oktet değil, maskedir. Yine de bazı eski cihazlar bu adreslerle sorun çıkardığı için dağıtırken atlamak iyi bir alışkanlıktır.
### Sık yapılan beş hata
- Cihaz sayısından 2 çıkarmayı unutmak.
- Ağ geçidinin de bir adres harcadığını unutmak. /29'da 6 adres vardır, biri ağ geçidi, cihazlara 5 kalır.
- Maskeyi yalnızca bir cihazda değiştirmek. Ağdaki herkesin maskesi aynı olmalıdır.
- Daha küçük ağ daha büyük önektir. /28, /24'ten **küçüktür**.
- Blok sınırında başlamayan ağ yazmak. 192.168.1.40/27 bir ağ adresi değildir, 192.168.1.32/27 ağının içindeki bir cihazdır.
! Ağ geçidi de bir adres harcar. /29'da 6 adres vardır ama biri router'a gidince cihazlara 5 kalır.
? 172.16.41.0/22 bir cihaza verilebilir mi? | Evet. Ağ 172.16.40.0, yayın 172.16.43.255. Aradaki her adres cihaza verilebilir.
? /26 maskesinin wildcard karşılığı nedir? | 255 − 192 = 63, yani 0.0.0.63.

## Ağ ve yayın adresini bulmak
Maske, adresleri eşit bloklara böler. Her bloğun ilk adresi **ağ adresi**, son adresi **yayın adresidir**. Aradakiler cihazlara verilir.
{{blok}}
### Yöntemin mantığı
Ağlar arka arkaya dizilmiş eşit boyda kutulardır. Kutunun boyu 32 ise kutular 0, 32, 64, 96 diye başlar. Verilen adresin hangi kutuya düştüğünü bulmak için sayıyı kutu boyuna böl, küsuratı at, yeniden çarp. 77 / 32 = 2,4 → 2 × 32 = **64**. Kutu 64'te başlar, bir sonraki 96'dadır, demek ki son adresi 95'tir. Bütün subnet sorularının altında bu tek işlem yatar.
### Kâğıtsız çözüm
1. Maskenin 255 olmayan oktetini bul.
2. 256'dan o sayıyı çıkar. Çıkan sayı **blok boyudur**.
3. 0'dan başlayıp blok boyu kadar atla, adresinin arasında kaldığı iki sayıyı bul.
4. Küçük olan ağ adresi, sonraki bloğun bir eksiği yayın adresidir.
### Çözümlü örnek: 172.20.75.10/20
1. /20 = 255.255.**240**.0. Bakılacak yer üçüncü oktet.
2. Blok boyu 256 − 240 = **16**.
3. 0, 16, 32, 48, **64**, 80. 75 sayısı 64 ile 80 arasında.
4. Ağ adresi **172.20.64.0**. Sonraki ağ 172.20.80.0, yayın adresi onun bir eksiği: **172.20.79.255**.
5. Cihaz aralığı 172.20.64.1 – 172.20.79.254.
Burada 172.20.70.255 gibi 255 ile biten bir adres yayın adresi değildir, cihaza verilebilir. Yayın adresi hep 255 ile bitmek zorunda da değildir: 192.168.1.64/27 ağında yayın adresi 192.168.1.95'tir.
### Neden 256'dan çıkarıyoruz?
Maskenin son dolu oktetinde ağ bitleri soldadır. Kalan r bit cihaza aittir ve 2^r adres eder. Maske değeri 256 − 2^r olduğundan 256 − maske = 2^r, yani blok boyudur. Kısa yol, ikilik hesabın kendisidir.
### Çok oktetli örnek: 10.45.200.7/13
1. /13 = 255.**248**.0.0. Blok boyu 8, ikinci oktet.
2. 45, 40 ile 48 arasında. Ağ **10.40.0.0**.
3. Sonraki ağ 10.48.0.0, yayın **10.47.255.255**.
4. Cihaz sayısı 2¹⁹ − 2 = **524.286**.
### k'ıncı alt ağı doğrudan bulmak
172.16.0.0/16 ağı /23'lere bölünsün, 50. alt ağ (0'dan sayarak) hangisi? Blok üçüncü oktette 2. 50 × 2 = 100. Cevap **172.16.100.0/23**, yayın adresi 172.16.101.255. Sayı 256'yı aşarsa taşan kısım bir üst oktete eklenir.
### Üç örnek, üç farklı oktet
**Örnek 1: 192.168.5.130/26**
1. Maske 192, blok boyu 64.
2. 130 / 64 = 2 → 2 × 64 = 128.
3. Ağ **192.168.5.128**, yayın **.191**, cihazlar .129 – .190.
**Örnek 2: 10.8.77.3/21**
1. /21 üçüncü oktette. 5 bit dolu: 248. Blok boyu 8.
2. 77 / 8 = 9 → 72.
3. Ağ **10.8.72.0**, sonraki ağ 10.8.80.0, yayın **10.8.79.255**. Cihaz sayısı 2.046.
**Örnek 3: 172.29.200.200/11**
1. /11 ikinci oktette. 3 bit dolu: 224. Blok boyu 32.
2. 29 / 32 = 0 → 0.
3. Ağ **172.0.0.0**, sonraki ağ 172.32.0.0, yayın **172.31.255.255**.
Üçünde de aynı dört adım var. Değişen tek şey, işlemin hangi oktette yapıldığıdır. Sağda kalan oktetler ağ adresinde 0, yayın adresinde 255 olur.
### Kafadan hız kazanmak
Sınavda ve sahada kâğıt aramamak için şu tabloyu ezberle:
| Önek (son oktet) | Maske | Blok
| /25 | 128 | 128
| /26 | 192 | 64
| /27 | 224 | 32
| /28 | 240 | 16
| /29 | 248 | 8
| /30 | 252 | 4
Aynı sayılar /17–/22'de üçüncü, /9–/14'te ikinci oktet için geçerlidir. Öneke 8 ekleyip çıkarman yeter: /19 ile /27 aynı maske değerini (224) taşır.
### Tersten soru
Sınavlar bazen sonucu verip soruyu ister. "Ağ 10.1.4.0, yayın 10.1.7.255 ise maske nedir?" Aralık dört tane 256'lık blok kadardır: 1024 adres = 2 üzeri 10. Cihaz biti 10, maske 32 − 10 = **/22**.
Bir başkası: "192.168.1.100 ile 192.168.1.120 aynı ağda olsun ama 192.168.1.130 dışarıda kalsın. En küçük ağ hangisidir?" /27 blokları 96–127'dir, ikisini de kapsar ve 130'u dışarıda bırakır. /28 blokları 96–111 ve 112–127 olduğu için ikisini ayırır. Cevap **192.168.1.96/27**.
### Kendini kontrol etmenin yolu
Hesap bittikten sonra üç soru sor. Ağ adresi blok boyunun katı mı? Yayın adresi tek sayı mı? Verilen adres ikisinin arasında mı? Üçü de evetse sonuç doğrudur. Bu kontrol beş saniye sürer ve hataların neredeyse hepsini yakalar.
! "Invalid host address" veya "Bad mask" uyarısı alıyorsan çoğunlukla cihaza ağ adresini ya da yayın adresini vermeye çalışıyorsundur.
? 10.20.30.40/28 adresinin ağı ve yayını nedir? | Blok 16. 40 / 16 = 2 → 32. Ağ 10.20.30.32, yayın 10.20.30.47.
? /19 maskesinin üçüncü oktet değeri ve blok boyu nedir? | 224 ve 32. /27 ile aynı değerdir.

## Aynı ağda mı, değil mi?
Bir bilgisayar veri göndermeden önce sorar: hedef benim ağımda mı? Kendi maskesiyle bakar. Aynı ağdaysa doğrudan gönderir, değilse paketi varsayılan ağ geçidine verir.
{{ayni}}
### Komşu mu, misafir mi?
Bilgisayarın her pakette kendine sorduğu tek soru şudur: "Bu adres benim sokağımda mı?" Sokaktaysa kapısına gider, yani ARP ile MAC adresini sorar ve doğrudan verir. Değilse postaneye, yani ağ geçidine bırakır. Kararı verirken **yalnızca kendi maskesini** kullanır. Karşı tarafın maskesini bilmez, sorma imkânı da yoktur.
Bu ayrıntı, ağlardaki en tuhaf arızaların kaynağıdır. İki cihazın maskesi farklıysa biri diğerini komşu sanırken öteki onu uzak sanabilir. Konuşma tek yönde gider, dönüşte kaybolur.
### Bilgisayar bunu nasıl hesaplar?
Kendi adresini ve hedefi ayrı ayrı maskeyle **AND** işlemine sokar. İkisi de 1 ise sonuç 1, yoksa 0'dır. İki sonuç aynıysa ağ aynıdır.
Örnek: 192.168.1.20/27 ile 192.168.1.40.
- 20 ve 224: sonuç **0**. Ağ 192.168.1.0.
- 40 ve 224: sonuç **32**. Ağ 192.168.1.32.
Ağlar farklı, yönlendirici gerekir.
### Yanlış maske neye yol açar?
A bilgisayarı 192.168.1.20/24, B bilgisayarı 192.168.1.200/25 olsun. A, B'yi komşu sanır ve doğrudan gönderir. B ise A'yı başka ağda sanır ve yanıtı ağ geçidine verir. Ağ geçidi yoksa yanıt hiç dönmez. Bağlantı tek yönlü ölür ve hata mesajı sebebi söylemez.
### İletim kararının tam algoritması
Bir IP yığını paketi gönderirken şu sırayı izler:
1. Hedef kendi adresim veya loopback mi? İçeride teslim et.
2. Yönlendirme tablosunda en uzun eşleşen satırı bul.
3. Satır "doğrudan bağlı" ise sonraki adım hedefin kendisidir. Değilse satırdaki ağ geçididir.
4. Sonraki adımın MAC adresini ARP veya NDP önbelleğinde ara, yoksa sor.
5. Çerçeveyi yaz ve gönder. Paket MTU'dan büyükse parçala veya hata döndür.
Yani "aynı ağda mı?" sorusu aslında özel bir kural değil, tablodaki doğrudan bağlı satırın eşleşmesidir. Linux'ta kararı görmek için:
$ ip route get 192.168.1.40
### Proxy ARP
Maskesi yanlış cihaz uzak hedef için ARP yapar. Router, hedefe yol biliyorsa kendi MAC adresiyle yanıt verebilir. Bağlantı çalışır, yanlış maske aylarca gizli kalır. Router değişince birden bozulur. Arızanın "hiçbir şey değişmedi ki" türüdür.
### Çözümlü örnek: farklı maskeler
A: 192.168.1.20/24, B: 192.168.1.200/25. Ağ geçidi 192.168.1.129.
1. A açısından: ağı 192.168.1.0 – .255. B içeride. A, B için ARP yapar.
2. B açısından: /25 ile ağı 192.168.1.128 – .255. A **dışarıda**. B yanıtı ağ geçidine yollar.
3. Ağ geçidinin arayüzü de /25 ise A'nın bulunduğu alt yarıya giden bir yolu olmalıdır. Yoksa paketi atar.
4. Sonuç: A'dan B'ye ping çoğunlukla başarısızdır, oysa ikisi aynı switch'te ve kabloları sağlamdır.
Çözüm, iki cihazın maskesini eşitlemektir. Kabloyu, switch'i, güvenlik duvarını incelemek saatler alır. İki tarafta [[ip addr]] yazmak yarım dakika sürer.
### Aynı switch, farklı ağ
İki bilgisayar aynı switch'e, aynı VLAN'a bağlı. Biri 192.168.1.10/24, diğeri 192.168.2.10/24. Aralarında kablo olarak hiçbir engel yok ama haberleşemezler. Switch açısından sorun yoktur, MAC adreslerini bile görür. Engel bilgisayarların kendi kararındadır: ikisi de diğerini dışarıda sayıp ağ geçidi arar.
Tersi de mümkündür. Farklı VLAN'lardaki iki cihaza aynı ağdan adres verirsen, ikisi de birbirini komşu sanır ve ARP yapar. Yayın VLAN'dan çıkamadığı için yanıt hiç gelmez. Kural şudur: **bir VLAN, bir IP ağı**. Bu eşleşmeyi bozduğun anda davranış anlaşılmaz hâle gelir.
### Router'da ikincil adres
Geçiş dönemlerinde tek VLAN'da iki IP ağı kullanmak gerekebilir. Router arayüzüne ikinci adres eklenir:
$ interface vlan 10
$  ip address 192.168.1.1 255.255.255.0
$  ip address 192.168.2.1 255.255.255.0 secondary
Artık iki grup birbirine router üzerinden ulaşır. Trafik aynı kablodan iki kez geçer, güvenlik ayrımı da yoktur. Taşınma bitince kaldırılmalıdır.
### Karar ağacı
Bir cihaza ulaşamıyorsan şu sırayı izle:
1. Hedef benim ağımda mı? Kendi maskenle hesapla.
2. Evetse ARP tablosunda MAC'i var mı? Yoksa sorun 1. veya 2. katmandadır: kablo, VLAN, kapalı cihaz.
3. Hayırsa ağ geçidine ping gidiyor mu? Gitmiyorsa kendi ayarına bak.
4. Ağ geçidine gidiyor ama hedefe gitmiyorsa sorun ötededir: rota, güvenlik duvarı veya **dönüş yolu**.
! Aynı switch'teki iki cihaz birbirini görmüyorsa önce iki tarafın **maskesini** yan yana yaz. IP adresine bakıp geçmek en sık yapılan hatadır.
? A komşu sanıyor, B uzak sanıyor. Sebep ne olabilir? | Maskeler farklıdır. Her cihaz yalnızca kendi maskesiyle karar verir.
? Aynı VLAN'daki iki cihaza farklı ağlardan IP verirsen ne olur? | Araya router girmeden haberleşemezler.

## İhtiyaca göre maske seçmek
Gerçek hayatta soru genellikle tersinden gelir: "50 bilgisayar için ağ planla". O zaman cihaz sayısından maskeye gidersin.
{{ihtiyac}}
### Soruyu doğru sormak
"Kaç bilgisayar var?" yanlış sorudur. Doğrusu "bu ağda kaç **adres** harcanacak?" sorusudur. 40 kişilik bir birimde 40 bilgisayar, 40 IP telefon, 3 yazıcı, 2 erişim noktası, 1 ağ geçidi ve yedekli çalışıyorsa 2 router adresi daha vardır. 40 sandığın sayı 88 olur ve /26 yetmez.
Adresi yiyen gizli kalemler: sanal makineler, yönetim kartları, UPS'ler, kapı okuyucular, toplantı odası ekranları. Bir de kablosuz ağa bağlanan aynı kişinin telefonu, saati ve tableti.
### Yöntem
1. Gereken adres sayısını bul: cihazlar + ağ geçidi + büyüme payı.
2. 2 ekle (ağ ve yayın adresi).
3. Bu sayıyı karşılayan ilk 2 üssünü bul: 4, 8, 16, 32, 64, 128, 256.
4. Üs kaçsa cihaz biti odur. Maske = 32 − cihaz biti.
### Örnek
50 bilgisayar, 1 ağ geçidi: 51 adres, 2 ekle 53. Karşılayan ilk sayı 64, yani 2 üzeri 6. Maske 32 − 6 = **/26**. 62 adres verir, 11 tanesi yedek kalır.
### Ağı eşit parçalara bölmek
192.168.10.0/24 ağını dört bölüme ayırmak için iki bit ödünç alınır (2 üzeri 2 = 4). Yeni maske /26 olur:
| Ağ | Cihaz aralığı | Yayın
| 192.168.10.0/26 | .1 – .62 | .63
| 192.168.10.64/26 | .65 – .126 | .127
| 192.168.10.128/26 | .129 – .190 | .191
| 192.168.10.192/26 | .193 – .254 | .255
### Büyüme payını hesaplamak
Yıllık büyüme oranı g, süre t yıl ise gereken adres:
= N(t) = N × (1 + g)^t
120 cihaz, yılda %15 büyüme, 4 yıl: 120 × 1,15⁴ = **210**. Bugün /25 (126) yeterli görünür ama iki yılda dolar. /24 seçilir.
### Kablosuz ağda kira hesabı
Kafede aynı anda 80 kişi olsun ama gün boyu 900 kişi gelsin. Kira 24 saatse 900 adres gerekir, /24 öğlene kadar dolar. Kira 1 saat yapılırsa yaklaşık 80 kişi ve son bir saatte ayrılanlar kadar adres yeter. Çözüm her zaman büyük ağ değildir.
### Çözümlü örnek: bir şube
Şubede 28 çalışan var. Her çalışanın bilgisayarı ve IP telefonu, ayrıca 4 yazıcı, 12 kamera, günde en fazla 60 misafir olacak. Büyüme payı %25.
| Ağ | Hesap | Gerekli | Seçilen
| Bilgisayar | (28 + 4 + 1) × 1,25 | 42 | /26 (62)
| Telefon | (28 + 1) × 1,25 | 37 | /26 (62)
| Kamera | (12 + 1 kayıt cihazı + 1) × 1,25 | 18 | /27 (30)
| Misafir | 60 kişi × 2 cihaz | 121 | /25 (126)
Toplam 64 + 64 + 32 + 128 = 288 adres. Bir /24 yetmez, şubeye **/23** ayrılır. Geriye 224 adres kalır, ileride eklenecek bir VLAN için yer vardır. Misafir ağı 121 adresle neredeyse dolu. Kira süresini 2 saate indirmek, daha büyük ağ vermekten iyidir.
### Büyük mü, küçük mü seçmeli?
Fazla büyük ağın zararı hemen görülmez: yayın artar, arıza daha çok kişiyi etkiler, güvenlik kuralı kabalaşır. Fazla küçük ağın zararı ise bir gün aniden ortaya çıkar: 63. kişi işe başlar ve adres alamaz. O gün ağı büyütmek, bütün cihazların maskesini ve ağ geçidini değiştirmek demektir.
Kablolu kullanıcı ağlarında pratik çözüm, ihtiyaç 30 da olsa **/24** vermektir. Özel adres boldur, 10.0.0.0/8 içinde 65.536 tane /24 vardır. Okunması ve hatırlanması kolay olur. Hesap yapmanın şart olduğu yerler genel IP'ler, noktadan noktaya hatlar ve özetleme isteyen büyük planlardır.
### Genel IP'de hesap
Operatör 203.0.113.8/29 verdi. 8 adres: .8 ağ, .15 yayın. Kalan 6'nın biri operatörün router'ıdır (.9). Sana **5 adres** kalır. Yedekli iki güvenlik duvarı kullanırsan ikisinin kendi adresi ve ortak sanal adresle 3 tanesi gider, sunuculara 2 kalır. "Operatör bize 8 IP verdi" diyen yöneticiye bu hesabı baştan anlatmak iyi olur.
### Eşit bölme formülü
Bir ağı n eşit parçaya bölmek için 2'nin n'e yeten ilk üssünü bul. 10.4.0.0/16'yı 50 şubeye bölmek istiyorsun: 2 üzeri 6 = 64 yeter. Önek 16 + 6 = **/22** olur. Her şubeye 1022 adres düşer, 14 parça boş kalır. Şube numarası k ise ağı 10.4.(k × 4).0/22'dir. 17. şube: 10.4.68.0/22.
! Tam sınırda seçme. 30 cihaz için /27 kâğıt üzerinde yeter, ama ağ geçidi eklenince 31 olur ve sığmaz. Bir yıl sonraki sayıyı düşün.
? 10.4.0.0/16 ağı /22'lere bölününce 30 numaralı parça hangisidir (0'dan sayarak)? | 30 × 4 = 120, yani 10.4.120.0/22.
? Operatörün verdiği /30 ile kaç cihazını internete açabilirsin? | 2 adresin biri operatörde, sana 1 kalır. Arkasında NAT kullanman gerekir.

## VLSM, özetleme ve wildcard
Her ağa aynı boyda parça vermek zorunda değilsin. **VLSM**, tek adres bloğunu farklı büyüklükte parçalara bölmektir.
{{vlsm}}
### Neden farklı boylar?
Bir evde her odaya aynı büyüklükte kapı takılır ama her odaya aynı büyüklükte halı alınmaz. İki router arasındaki hatta 2 adres yeter. Oraya /24 vermek 252 adresi çöpe atmaktır. Eski yönlendirme protokolleri maskeyi duyurmadığı için bütün ağların aynı boyda olması gerekiyordu. Bugün her rota maskesiyle birlikte taşınır, bu yüzden aynı bloğu istediğin gibi farklı boylara bölebilirsin.
### Altın kural: büyükten küçüğe
Önce en kalabalık ağı yerleştir, sonra küçülerek devam et. Tersini yaparsan büyük ağ uygun sınıra denk gelmez ve arada kullanılamayan boşluk kalır. Bir blok ancak **kendi boyunun katı** olan bir adresten başlayabilir: /26 yalnızca 0, 64, 128 veya 192'den başlar.
### Özetleme (summarization)
VLSM'in tersidir. Yan yana duran ağlar tek satırla duyurulur. 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24 ve 10.1.3.0/24 birlikte **10.1.0.0/22** olarak yazılabilir. Yönlendirme tablosu kısalır.
### Wildcard maske
Maskenin tersidir. Her oktet için 255'ten çıkararak bulursun. Erişim listelerinde ve OSPF'te kullanılır.
| Maske | Wildcard
| 255.255.255.0 | 0.0.0.255
| 255.255.255.192 | 0.0.0.63
| 255.255.240.0 | 0.0.15.255
| 255.255.255.255 | 0.0.0.0
Wildcard'da **0** "aynen eşleşsin", **255** "ne olursa olsun" demektir.
### Özetlemeyi ikilikle bulmak
Hangi maske 172.20.12.0/24 ile 172.20.15.0/24 arasındaki dört ağı kapsar? Değişen okteti yaz:
| Ağ | Üçüncü oktet
| 12 | 000011**00**
| 13 | 000011**01**
| 14 | 000011**10**
| 15 | 000011**11**
İlk 6 bit ortak: 16 + 6 = **/22**. Özet **172.20.12.0/22**.
Aynı işi 13–16 arası dört ağ için dene: 13 = 00001101, 16 = 00010000. Ortak yalnızca 3 bittir, özet 172.20.0.0/19 olur ve sahip olmadığın 28 ağı da kapsar. Buna **aşırı özetleme** denir, trafik kara deliğe gidebilir. Doğrusu 13/24, 14/23 ve 16/24 olarak üç satır duyurmaktır.
### Wildcard ile tek ve çift ağlar
Wildcard bitleri bitişik olmak zorunda değildir. [[192.168.0.0 0.0.254.255]] üçüncü okteti **çift** olan bütün ağları seçer, çünkü en sağdaki bit 0 kalmak zorundadır.
### Çözümlü örnek: tam bir VLSM
172.18.0.0/22 verildi (1024 adres). İhtiyaçlar: Üretim 400, Ofis 180, Misafir 100, Sunucu 25, iki router hattı 2'şer.
1. Büyükten küçüğe sırala: 400, 180, 100, 25, 2, 2.
2. Üretim 400 + 2 → 512 → **/23**: 172.18.0.0 – 172.18.1.255.
3. Ofis 180 + 2 → 256 → **/24**: 172.18.2.0 – 172.18.2.255.
4. Misafir 100 + 2 → 128 → **/25**: 172.18.3.0 – 172.18.3.127.
5. Sunucu 25 + 2 → 32 → **/27**: 172.18.3.128 – 172.18.3.159.
6. Hat 1 → **/30**: 172.18.3.160 – 163. Hat 2: 172.18.3.164 – 167.
7. Boşta kalan: 172.18.3.168'den sonrası, 88 adres.
Küçükten başlasaydın ne olurdu? /30'ları 172.18.0.0'a koyduğunda /23 artık 172.18.0.0'dan başlayamaz, 172.18.2.0'a kayar. O zaman ofis için kalan 172.18.1.0/24'e sığar ama yerleşim delik deşik olur ve bazen hiç sığmaz. **Büyükten küçüğe** kuralı bu yüzden altındır.
### Boş kalan yeri yazmak
Kalan 88 adres tek bir önekle yazılamaz. 172.18.3.168'den başlayan en büyük bloklar şunlardır: **.168/29** (8), **.176/28** (16), **.192/26** (64). 8 + 16 + 64 = 88. Bir bloğun boyu, başladığı sayının bölünebildiği en büyük ikinin kuvvetini geçemez. 168 = 8 × 21 olduğu için oradan ancak 8'lik blok başlar.
### Özetleme neden bu kadar değerli?
Bir şubede 16 tane /24 olsun: 10.9.16.0 – 10.9.31.0. Merkez router ya 16 satır tutar ya da tek satır: **10.9.16.0/20**. Fark yalnızca satır sayısı değildir. Şubedeki bir hat düşüp kalktığında, özet yoksa bu haber bütün ağa yayılır ve her router yeniden hesap yapar. Özet varsa dışarıya hiçbir şey yansımaz. Özetleme, arızayı bulunduğu yerde tutan bir duvardır.
### Wildcard ile düşünmek
ACL satırında wildcard, "hangi bitler umurumda değil" sorusunun cevabıdır. 0 "tam uysun", 1 "ne olursa olsun" demektir.
| Satır | Anlamı
| [[10.9.16.5 0.0.0.0]] | Yalnızca bu cihaz (host yazılabilir)
| [[10.9.16.0 0.0.0.255]] | Bir /24
| [[10.9.16.0 0.0.15.255]] | 16 – 31 arası bütün ağlar
| [[0.0.0.0 255.255.255.255]] | Herkes (any)
En sık yapılan hata, wildcard yerine maske yazmaktır. [[10.9.16.0 255.255.255.0]] yazarsan cihaz "ilk üç oktet umurumda değil, son oktet 0 olsun" diye anlar. Satır hata vermeden kabul edilir ama hiç beklemediğin trafiği yakalar.
! Adres planını bir tabloda tut: ağ, maske, VLAN, ağ geçidi, DHCP aralığı, sorumlu. Plan yoksa iki kişi aynı ağı iki yere verir ve çakışma aylar sonra çıkar.
? 10.1.8.0/24 ile 10.1.11.0/24 arasındaki dört ağın özeti nedir? | 10.1.8.0/22. 8, 4'ün katı olduğu için tam oturur.
? 0.0.0.63 wildcard'ı hangi maskenin karşılığıdır? | 255.255.255.192, yani /26.

## Kampüs için adres planı
Bir üniversite için sıfırdan plan yapalım. Sınavda ve işte istenen şey tek bir subnet değil, bütünüyle tutarlı bir plandır.
### Plan yapmak, geleceği tahmin etmektir
Adres planı bir kez yapılır ve yıllarca onunla yaşanır. Kötü planın belirtileri tanıdıktır: aynı işlev her binada başka numaradadır, güvenlik kuralları yüzlerce satıra çıkmıştır, yeni bir bina için boş yer aranır, kimse 10.0.7.0/24'ün ne olduğunu hatırlamaz. İyi planda ise adres kendini anlatır. 10.3.20.41 gören biri "üçüncü bina, kamera ağı" der ve hangi kabine gideceğini bilir.
Bunu sağlayan ilke basittir: **oktetlere anlam ver ve her yerde aynı anlamı koru.** Hangi oktetin neyi göstereceği o kadar önemli değildir. Önemli olan tutarlılıktır.
### İhtiyaç
| Birim | Cihaz | Bina
| Öğrenci Wi-Fi | 6000 | Tümü
| Akademik personel | 900 | 3 fakülte
| Laboratuvar | 400 | Mühendislik
| Kamera ve kapı | 350 | Tümü
| Sunucular | 120 | Veri merkezi
| Ağ cihazı yönetimi | 180 | Tümü
### 1. Üst yapıyı kur
Özel aralıktan **10.0.0.0/8** seçilir. İkinci oktet **binayı**, üçüncü oktet **işlevi** göstersin. Her binaya bir **/16** düşer: 10.1.0.0/16 mühendislik, 10.2.0.0/16 fen, 10.3.0.0/16 iktisat, 10.10.0.0/16 veri merkezi. Çekirdek switch her bina için **tek satır** bilir.
### 2. İşlevleri yerleştir (mühendislik binası)
| İşlev | VLAN | Ağ | Kapasite
| Öğrenci Wi-Fi | 100 | 10.1.0.0/20 | 4094
| Personel | 116 | 10.1.16.0/23 | 510
| Laboratuvar | 118 | 10.1.18.0/23 | 510
| Kamera ve kapı | 120 | 10.1.20.0/24 | 254
| Yazıcı | 121 | 10.1.21.0/24 | 254
| Yönetim | 122 | 10.1.22.0/25 | 126
Büyükten küçüğe dizildi, hepsi kendi sınırında başlıyor. 10.1.24.0'dan sonrası büyümeye boş kaldı.
### 3. Bağlantı ve loopback'leri ayır
- Router ve switch arası bağlantılar: 10.255.0.0/24 içinden **/31**, 128 bağlantı.
- Her cihazın loopback adresi: 10.255.255.0/24 içinden **/32**. OSPF kimliği ve yönetim bunu kullanır.
### 4. Güvenlik kuralını kolaylaştır
İşlevler her binada aynı yerde olduğundan kural tek satırda yazılır. Bütün binaların kamera ağı 10.x.20.0/24:
$ deny ip 10.0.20.0 0.255.0.255 any
Wildcard'da ikinci oktet serbest, üçüncü oktet sabit. İyi plan, güvenlik kuralını da kısaltır.
### 5. IPv6 karşılığı
Kuruma verilen 2001:db8:abcd::/48 içinde aynı mantık: 2001:db8:abcd:**01**00::/64 mühendislik Wi-Fi, 2001:db8:abcd:**0174**::/64 mühendislik personel (0x74 = 116). Bina ve VLAN adresten okunur.
### Denetim listesi
- Hiçbir ağ diğeriyle çakışmıyor mu?
- Her binanın tamamı tek satırla özetlenebiliyor mu?
- Büyüme payı en az %30 mu?
- VPN ile bağlanacak kurumların aralığıyla çakışma var mı?
- Plan tek bir yerde mi? (**IPAM**, örneğin NetBox veya phpIPAM)
### Binayı mı, işlevi mi öne almalı?
İki seçenek vardır ve her biri başka bir işi kolaylaştırır.
| Düzen | Örnek | Kolaylaştırdığı
| Önce bina | 10.**bina**.işlev.0 | Yönlendirme. Her bina tek satırla özetlenir
| Önce işlev | 10.**işlev**.bina.0 | Güvenlik. Bütün kameralar tek satırla yazılır
Büyük kampüslerde yönlendirme önceliklidir, bu yüzden ilki seçilir. Güvenlik tarafı ise wildcard'ın bitişik olmak zorunda olmamasından yararlanır. Güvenlik duvarın bitişik olmayan maskeyi desteklemiyorsa **nesne grubu** kullanılır: "Kameralar" adında bir grup oluşturulur, bütün binaların kamera ağları içine yazılır.
### Çözümlü örnek: fen binasını planlamak
Fen binasına 10.2.0.0/16 ayrıldı. Mühendislik binasındaki düzeni aynen uygulayalım.
1. Öğrenci Wi-Fi: 10.2.0.0/20 (0 – 15).
2. Personel: 10.2.16.0/23 (16 – 17).
3. Laboratuvar: 10.2.18.0/23 (18 – 19).
4. Kamera ve kapı: 10.2.20.0/24.
5. Yazıcı: 10.2.21.0/24.
6. Yönetim: 10.2.22.0/25.
Fen binasında laboratuvar daha küçük olabilir ve /24 yeterdi. Yine de aynı boyu veririz. Birkaç yüz adres "israf" olur, karşılığında bütün binalarda aynı ayar şablonu çalışır. Özel adreste tutarlılık, tasarruftan değerlidir.
### Ağ içi düzen
Her /24'ün içinde de bir gelenek belirle ve hiç bozma:
| Aralık | Kullanım
| .1 | Sanal ağ geçidi (VRRP)
| .2 – .3 | İki router'ın kendi adresleri
| .4 – .20 | Sabit adresli cihazlar
| .21 – .239 | DHCP havuzu
| .240 – .254 | Bakım ve geçici kullanım
Yeni gelen teknisyen hangi ağa bakarsa baksın ağ geçidinin .1, sabit cihazların ilk yirmide olduğunu bilir.
### Eski ağdan yeni plana geçiş
Dolu bir ağı yeniden numaralandırmak, uçarken uçak onarmaya benzer. Bir gecede değil, VLAN VLAN yapılır:
1. Yeni ağı yeni VLAN'da kur, ağ geçidini ve DHCP'yi hazırla.
2. Güvenlik kurallarına yeni ağı **ekle**, eskisini silme.
3. DHCP kira süresini bir gün önceden kısalt, örneğin 30 dakikaya.
4. Portları küçük gruplar hâlinde yeni VLAN'a taşı.
5. Sabit adresli cihazları listeden tek tek değiştir. En çok vakti bunlar alır.
6. Eski ağda bir hafta trafik izle. Hâlâ konuşan varsa unutulmuş bir cihazdır.
7. Eski ağı ve kurallarını kaldır, belgeyi güncelle.
### Belge nasıl tutulur?
Elektronik tablo küçük kurumda yeterlidir ama iki kişi aynı anda düzenleyince bozulur. **IPAM** yazılımı çakışmayı engeller, DNS ve DHCP ile konuşur, kim neyi ne zaman ayırdı kaydeder. Hangi araç olursa olsun kural aynıdır: önce kayda yaz, sonra cihaza uygula. Tersini yapınca kayıt her zaman bir adım geride kalır ve bir gün kimse ona güvenmez.
! Personelin evdeki ağı büyük ihtimalle 192.168.0.0/24 veya 192.168.1.0/24'tür. Kurumda bu iki aralığı kullanma, VPN ile bağlananların erişimi bozulur.
? Neden küçük binaya da büyük binayla aynı boyda ağ verilir? | Aynı şablon, aynı kural ve aynı alışkanlık her yerde çalışsın diye. Özel adres boldur.
? Geçişten önce DHCP kira süresi neden kısaltılır? | Cihazlar eski adresi uzun süre tutmasın, yeni ağa geçince hızla yeni adres alsın diye.

## Önek ağacı ve hızlı eşleşme
Router her paket için "en uzun eşleşen satırı" bulur. Tabloda bir milyona yakın satır varken bunu saniyede yüz milyonlarca kez yapabilmek bir veri yapısı sorusudur.
### Sorunun büyüklüğü
Bir kütüphanede aradığın kitabı bulmak için bütün rafları dolaşmazsın, önce konu harfine, sonra numaraya bakarsın. Router da böyle yapmak zorundadır, ama bir farkla: aradığı şey **tam eşleşme** değil, **en uzun ortak başlangıçtır**. 215.1.1.1 adresi için tabloda 215.1.1.1 diye bir satır yoktur. 215.0.0.0/8, 215.1.0.0/16 ve 208.0.0.0/4 aynı anda uyabilir. Tam eşleşme arayan yapılar, örneğin sözlük (hash) tablosu, doğrudan işe yaramaz.
### Doğrusal arama neden olmaz?
100 Gbps hatta en küçük çerçeveler saniyede 148,8 milyon paket eder. Paket başına yaklaşık **6,7 nanosaniye** vardır. DRAM'e tek erişim 50–100 ns sürer. Satır satır bakmak şöyle dursun, tek bellek erişimi bile fazladır.
### Trie (önek ağacı)
Adres bit bit izlenir: 0 ise sola, 1 ise sağa. Geçilen her işaretli düğüm bir eşleşmedir, **son görülen** en uzun olandır. IPv4 için en fazla 32 adım gerekir.
Küçük bir tablo düşün:
| Önek | Bitler | Çıkış
| 0.0.0.0/0 | (boş) | A
| 128.0.0.0/1 | 1 | B
| 192.0.0.0/2 | 11 | C
| 208.0.0.0/4 | 1101 | D
Hedef 215.1.1.1, ilk bitleri 1101 0111. Yol: kök (A), 1 (B), 11 (C), 110 (işaret yok), 1101 (**D**). Cevap D.
Hedef 200.1.1.1, ilk bitleri 1100 1000. Kök (A), 1 (B), 11 (**C**), 110, 1100 (yok). Cevap C.
### İyileştirmeler
- **Patricia / radix ağacı:** tek çocuklu düğümleri birleştirir. Linux'un **LC-trie** yapısı bu ailedendir.
- **Çok bitli trie:** her adımda 8 veya 16 bite bakar. Adım azalır, bellek artar. DIR-24-8 yapısı ilk 24 biti tek tabloda çözer: 16,7 milyon girişli dizi, çoğu paket **tek erişimle** biter.
- **TCAM:** bütün satırları donanımda aynı anda karşılaştırır. Tek adım, ama pahalı ve çok güç tüketir.
### RIB ve FIB
**RIB** yönlendirme protokollerinin bütün bildikleridir, işlemcinin belleğinde durur. **FIB** yalnızca kazanan yolların donanıma yazılmış hâlidir. Paketler FIB'e bakar.
$ show ip route
$ show ip cef
İlki RIB'i, ikincisi FIB'i gösterir. İkisi uyuşmuyorsa yazılım hatası veya dolmuş TCAM düşünülür.
### Çoklu yol (ECMP)
Eşit maliyetli birden çok yol varsa trafik dağıtılır. Paket paket dağıtmak sırayı bozar ve TCP'yi yavaşlatır. Bu yüzden kaynak ve hedef IP, port ve protokolden **özet (hash)** hesaplanır, aynı bağlantı hep aynı yoldan gider. Sonuç: tek büyük aktarım yine tek hattın hızında kalır.
### Ağacı elle gezmek
Şu dört önek olsun ve bitlerini yazalım:
| Önek | İlk bitler | Çıkış
| 10.0.0.0/8 | 0000 1010 | A
| 10.64.0.0/10 | 0000 1010 01 | B
| 10.96.0.0/11 | 0000 1010 011 | C
| 10.128.0.0/9 | 0000 1010 1 | D
Hedef **10.112.5.5** olsun. 112 = 0111 0000. Yol: 0000 1010 → A işaretli. Sonraki bit 0 → işaret yok. Sonraki 1 → "01" → B. Sonraki 1 → "011" → C. Sonraki 1 → dal yok, dur. Son görülen işaret **C**.
Hedef **10.80.5.5**: 80 = 0101 0000. A, sonra "01" → B, sonra "010" → dal yok. Cevap **B**.
Hedef **10.20.5.5**: 20 = 0001 0100. A, sonra "0" → işaret yok, "00" → dal yok. Cevap **A**.
Gezerken en son işareti aklında tutmak yeter, geri dönmek gerekmez. Adım sayısı tablodaki satır sayısına değil, adresin bit sayısına bağlıdır. Bin satır da olsa bir milyon satır da olsa en fazla 32 adımdır.
### Belleğe yayılan hız
32 adım bile 32 bellek erişimi demektir ve 100 Gbps için fazladır. **DIR-24-8** yapısı ilginç bir takas yapar: ilk 24 bit için 16,7 milyon girişli dev bir dizi ayırır. Hedefin ilk 24 bitini sayı olarak kullanıp doğrudan o kutuya bakar. Önek /24 veya daha kısaysa cevap oradadır. Daha uzunsa kutuda ikinci küçük bir tabloya işaret vardır. Dizi, giriş başına 2 baytla 33 MB yer kaplar. Bugün için küçük bir bellektir, karşılığında aramaların çoğu **tek erişimde** biter.
Mühendislikte sık görülen bir kalıptır bu: bellek harcayıp zaman kazanmak.
### Güncelleme derdi
Tablo durağan değildir. İnternet tablosunda saniyede onlarca önek değişir. 10.0.0.0/8 satırı değişince DIR-24-8'de 65.536 kutunun yeniden yazılması gerekir. Bu sırada gelen paketler ne eski ne yeni, karışık bir tabloyla karşılaşmamalıdır. Gerçek cihazlar yeni kopyayı hazırlayıp tek hamlede değiştirir.
### ECMP'nin tuzakları
Dört eşit yol varsa trafiğin dörde bölünmesini beklersin. Çoğu zaman öyle olmaz:
- **Fil akışlar:** tek bir yedekleme bağlantısı 8 Gbps ise hangi yola düşerse orası dolar, diğerleri boş kalır.
- **Kutuplaşma:** arka arkaya iki router aynı özet işlevini kullanırsa ikincisi trafiği yeniden bölemez, hep aynı yolu seçer. Her cihaza farklı bir **tohum** değeri verilir.
- **Yol sayısı değişince:** dört yoldan biri düşerse özet dörde değil üçe göre alınır ve neredeyse bütün akışlar yer değiştirir. **Tutarlı özetleme** yalnızca düşen yoldakileri taşır.
### Boyut kontrolü
Cihaz seçerken iki sayıya bakılır: RIB kapasitesi ve **FIB kapasitesi**. Küçük bir switch'in donanım tablosu 16.000 veya 32.000 satır olabilir. İçine bütün internet tablosunu, yani bir milyona yakın satırı koymaya kalkarsan fazlası sığmaz ve paketler işlemciye düşer. Böyle yerde operatörden yalnızca **varsayılan rota** istemek doğrudur.
? Önek ağacında arama süresi neye bağlıdır? | Adresin bit uzunluğuna. Satır sayısından bağımsızdır.
? Dört eşit yol var ama biri %95, diğerleri %10 dolu. Ne düşünürsün? | Büyük tek bir akış o yola düşmüştür veya özet işlevi kutuplaşmıştır.

# switch | Switch ve VLAN

## Switch nasıl öğrenir?
Her ağ kartının fabrikada verilen 48 bitlik bir **MAC adresi** vardır: [[3C:52:82:1A:4F:09]]. İlk yarısı üreticiyi gösterir. Switch, hangi MAC adresinin hangi portta olduğunu kendi kendine öğrenir ve bir tabloda tutar.
{{mac}}
### Bir otel resepsiyonu gibi
Yeni açılan bir otelde resepsiyonist hangi misafirin hangi odada olduğunu bilmez. Biri 204 numaradan arayıp "ben Ayşe" deyince deftere yazar: Ayşe, 204. Birisi Mehmet'i sorarsa ve defterde yoksa bütün odaları arar. Mehmet yanıt verince onun odasını da yazar. Birkaç saat sonra defter dolar ve aramalar doğrudan yapılır. Switch'in davranışı tam olarak budur. Kimse ona bir liste vermez, **konuşanı dinleyerek** öğrenir.
Benzetmeden iki sonuç çıkar. Hiç konuşmayan cihaz tabloda olmaz. Bir cihaz başka porta taşınırsa eski kayıt, cihaz yeniden konuşana kadar yanlış kalır.
### Üç davranış
- **Öğrenir:** gelen çerçevenin **kaynak** MAC adresini geldiği porta yazar.
- **İletir:** hedef MAC tablodaysa yalnızca o porta gönderir.
- **Taşırır (flood):** hedefi bilmiyorsa geldiği port dışındaki bütün portlara gönderir. Yayın çerçevesinde de böyle yapar.
Kayıtlar sonsuza dek kalmaz. Birçok switch'te bir cihaz varsayılan olarak **300 saniye** konuşmazsa kaydı silinir.
$ show mac address-table
$ show mac address-table interface g0/5
### MAC adresinin yapısı
İlk 24 bit **OUI**, IEEE'nin üreticiye verdiği koddur. İlk oktetin en sağdaki biti **I/G**: 0 tek cihaz, 1 grup adresi. Yanındaki **U/L** biti: 0 fabrika adresi, 1 yerel atanmış. Telefonların her Wi-Fi ağında kullandığı rastgele adreslerde bu bit 1'dir, yani ikinci onaltılık basamak **2, 6, A veya E** olur.
### Tablo taşırma saldırısı
Saldırgan saniyede binlerce sahte kaynak MAC üretirse tablo dolar. Yeni cihazlar öğrenilemez, trafikleri bütün portlara taşar ve dinlenebilir. **Port security** porttaki MAC sayısını sınırlayarak bunu önler:
$ switchport port-security
$ switchport port-security maximum 2
$ switchport port-security violation restrict
### Tabloyu satır satır izlemek
Dört bilgisayar boş bir switch'e bağlı. Şu trafik sırayla geçsin:
| Olay | Tabloya eklenen | Çerçeve nereye gider?
| A → B | A, port 1 | 2, 3, 4 (B bilinmiyor)
| B → A | B, port 2 | Yalnızca 1
| C → A | C, port 3 | Yalnızca 1
| D → yayın | D, port 4 | 1, 2, 3
| A → D | – (A zaten var) | Yalnızca 4
Beşinci satırdan sonra bütün trafik noktadan noktaya akar. Sınavda "şimdi tabloda ne var, çerçeve nereye gider?" diye sorulur. Yöntem hep aynıdır: önce **kaynağı** yaz, sonra **hedefi** ara.
### Cihazı bulmanın adımları
"192.168.10.87 ağı boğuyor, nerede bu?" sorusunun cevabı üç komutluk bir iz sürmedir:
$ show ip arp 192.168.10.87
$ show mac address-table address a61b.3cd2.0f41
$ show lldp neighbors
1. Yönlendirme yapan cihazda IP'nin MAC adresini bul.
2. Aynı cihazda bu MAC'in hangi portta olduğuna bak.
3. O portta başka bir switch varsa (LLDP ile görünür) oraya geç, ikinci adımı tekrarla.
4. Portta tek MAC görünene kadar devam et. Kullanıcı o porttadır.
Port açıklaması yazılmışsa oda numarasını da görürsün. Yazılmamışsa kabine gidip kabloyu izlersin. Port açıklaması yazmak on saniye sürer, yokluğu yarım saat.
### Asimetri ve bilinmeyen hedef taşması
Tuhaf bir durum: switch'te sürekli bütün portlara taşan trafik var, oysa cihazlar açık. Sebep çoğu zaman zamanlayıcı farkıdır. Router'ın ARP kaydı 4 saat, switch'in MAC kaydı 5 dakika yaşar. Yanıt trafiği başka bir yoldan dönüyorsa switch o cihazı 5 dakikadır duymamıştır ve kaydını silmiştir. Router ise MAC'i hâlâ bilir, çerçeveyi gönderir. Switch hedefi bulamaz ve **bütün portlara** taşırır. Çözüm, ARP süresini MAC süresine eşitlemek veya altına indirmektir.
### Yaşlandırma süresini değiştirmeli mi?
Süreyi uzatmak taşmayı azaltır ama taşınan cihaz daha uzun süre kaybolur. Kısaltmak tersini yapar. Varsayılan 300 saniye çoğu ağ için uygundur. Dizüstülerin kabinden kabine gezdiği yerlerde sorun olmaz, çünkü cihaz yeni portta konuştuğu anda kayıt hemen güncellenir.
! Bir cihazın hangi porta takılı olduğunu bulmak için: önce [[ping]] at, sonra [[arp -a]] ile MAC adresini öğren, sonra switch'te o MAC'i ara. Tek portta onlarca MAC görüyorsan o port başka bir switch'e gidiyordur.
? Boş tabloda C'den A'ya çerçeve geldi. Switch ne öğrenir, nereye gönderir? | C'nin portunu öğrenir. A'yı bilmediği için C'nin portu dışındaki bütün portlara gönderir.
? Bir portta 60 MAC adresi görünüyor. Ne takılıdır? | Büyük ihtimalle başka bir switch veya köprü modunda erişim noktası.

## ARP: IP'den MAC'e
Uygulama IP adresini bilir, ama çerçeveyi göndermek için MAC adresi gerekir. Aradaki çeviriyi **ARP** yapar.
{{arp}}
### İki adres neden gerekiyor?
"IP adresi varken MAC adresine ne gerek var?" en çok sorulan sorudur. Cevap, iki adresin farklı mesafeler için olmasıdır. IP adresi **yolculuğun** başını ve sonunu gösterir. MAC adresi ise o anki **tek adımı**. İstanbul'dan Ankara'ya giden bir pakette gönderici ve alıcı hiç değişmez ama paketi taşıyan araç her durakta değişir.
ARP bu iki dünyayı birbirine bağlar: "Bir sonraki adımın IP'sini biliyorum, MAC'i ne?"
### Hedef başka ağdaysa
Bilgisayar uzak hedefin MAC adresini **aramaz**. Ağ geçidinin MAC adresini öğrenir ve çerçeveyi ona gönderir. IP başlığında yine gerçek hedef yazar. Sınavlarda sık sorulur: farklı ağa giden pakette hedef IP uzaktaki sunucu, hedef MAC ise ağ geçididir.
### Önbellek
Öğrenilen eşleşme bir süre saklanır:
$ arp -a
$ arp -d 192.168.1.10
### Zayıf noktası
ARP yanıtı doğrulanmaz. Kötü niyetli bir cihaz "ağ geçidi benim" diyebilir. Buna **ARP zehirlenmesi** denir. Yönetilebilir switch'lerde **Dynamic ARP Inspection** ve **DHCP snooping** bunu engeller.
### Paketin alanları
ARP doğrudan Ethernet içinde taşınır (EtherType 0x0806), IP başlığı yoktur. İçinde işlem kodu (1 istek, 2 yanıt), gönderenin MAC ve IP'si, hedefin MAC ve IP'si bulunur. İstekte hedef MAC sıfırdır.
### Karşılıksız ARP (gratuitous)
Cihazın kendi adresini, kimse sormadan duyurmasıdır. Üç işe yarar: IP çakışmasını fark etmek, komşuların önbelleğini tazelemek ve VRRP gibi yedeklilikte sanal IP'nin yeni sahibini anında ilan etmek. Yedek router devreye girince switch'lerin MAC tablosu da bununla güncellenir.
### Yayın yükünü hesaplamak
1000 cihazlı tek VLAN'da her cihaz dakikada 6 ARP isteği gönderse saniyede 100 yayın eder ve **her cihaz** hepsini işlemek zorundadır. VLAN'ları küçük tutmanın bir sebebi de budur.
### Bir ping'in görünmeyen başlangıcı
192.168.1.10, 192.168.1.20'ye ilk kez ping atıyor. Yakalamada dört değil altı satır görürsün:
$ ARP  Who has 192.168.1.20? Tell 192.168.1.10
$ ARP  192.168.1.20 is at 3c:52:82:aa:0b:11
$ ICMP Echo request  seq=1
$ ICMP Echo reply    seq=1
$ ICMP Echo request  seq=2
$ ICMP Echo reply    seq=2
İlk ping'in diğerlerinden yavaş olması veya kaybolması bundandır. Router üzerinden gidilen yerlerde her durakta ayrı ARP gerekebilir, bu yüzden uzun süredir konuşulmamış bir hedefe ilk ping bazen zaman aşımına uğrar. İkincisi gidiyorsa sorun yoktur.
### Kayıt durumları
Linux'ta [[ip neigh]] çıktısı kaydın sağlığını da gösterir:
| Durum | Anlamı
| REACHABLE | Kısa süre önce doğrulandı
| STALE | Eski ama kullanılabilir, gerekirse yeniden sorulur
| DELAY, PROBE | Şu anda doğrulanıyor
| FAILED | Soruldu, yanıt gelmedi
| PERMANENT | Elle yazılmış
**FAILED** veya "incomplete" görmek çok şey anlatır: cihaz aynı ağda sanılıyor ama kapalı, başka VLAN'da veya adresi farklı. Bu noktada üst katmanlara bakmanın anlamı yoktur.
### ARP zehirleme nasıl işler?
ARP'ta kimlik kontrolü yoktur. Cihazlar sormadıkları yanıtı bile kabul eder. Saldırgan ağ geçidine "192.168.1.20 benim", kurbana "192.168.1.1 benim" der. İki taraf da trafiği ona yollar, o da okuyup asıl sahibine iletir. Kimse bağlantının kesildiğini fark etmez. Buna **ortadaki adam** denir.
Belirtisi, iki farklı IP'nin **aynı MAC** ile görünmesidir. Şüphelenince ağ geçidinin MAC adresini router'ın üzerindeki gerçek adresle karşılaştır. Kalıcı önlem switch'tedir:
$ ip dhcp snooping
$ ip dhcp snooping vlan 10
$ ip arp inspection vlan 10
$ interface g0/24
$  ip dhcp snooping trust
$  ip arp inspection trust
Switch önce DHCP yanıtlarını dinleyip "hangi IP hangi portta" listesini çıkarır. Sonra bu listeye uymayan ARP yanıtlarını atar. Sabit IP'li cihazlar listede olmadığı için ayrıca tanıtılmalıdır, yoksa özelliği açtığın an yazıcılar kaybolur.
### Uygulama şifreliyse sorun yok mu?
HTTPS kullanan sitede saldırgan içeriği okuyamaz, sertifikayı da taklit edemez. Yine de hangi siteye gittiğini görebilir, bağlantını yavaşlatabilir veya kesebilir. Şifreleme son savunmadır, yerel ağı güvenceye almanın yerini tutmaz.
! Bir cihaz değiştirildikten sonra yenisi aynı IP ile bir süre çalışmıyorsa komşu cihazların ARP önbelleğinde eskinin MAC adresi duruyor olabilir. Önbelleği temizle veya birkaç dakika bekle.
? İlk ping kayboldu, sonrakiler gitti. Arıza var mı? | Hayır. İlk paket ARP beklenirken düşmüştür.
? ARP tablosunda ağ geçidi ile bir bilgisayar aynı MAC'te görünüyor. Ne olabilir? | ARP zehirleme veya o bilgisayarın proxy ARP yapması. Hemen incelenmeli.

## VLAN
VLAN, tek switch'i birden çok ayrı switch gibi kullanmanı sağlar. Muhasebe ile misafir ağı aynı cihazda durur ama birbirini görmez. Her VLAN ayrı bir **yayın alanıdır** ve kendi IP ağı olur.
{{vlan}}
### Tek binada iki şirket
Bir iş merkezinde muhasebe ve yazılım ekipleri aynı katta, karışık masalarda oturuyor. Ayrı ağ istiyorlar. VLAN yokken çözüm iki ayrı switch ve iki ayrı kablo takımıydı. Bir çalışan masa değiştirince kablosunun da değişmesi gerekirdi. VLAN bu ayrımı kablodan **yazılıma** taşır. Aynı switch'in 3. portu muhasebeye, 4. portu yazılıma ait olabilir. Çalışan masa değiştirince teknisyen kabine gitmez, tek satır komut yazar.
Dikkat edilmesi gereken şey, bunun gerçek bir ayrım olmasıdır. İki VLAN arasında switch hiçbir çerçeve taşımaz. Yayınlar geçmez, ARP geçmez, aynı switch'te olmak hiçbir şey kazandırmaz.
### Örnek plan
| VLAN | Adı | Ağ
| 10 | Personel | 192.168.10.0/24
| 20 | Misafir | 192.168.20.0/24
| 30 | Kamera | 192.168.30.0/24
| 99 | Yönetim | 192.168.99.0/28
VLAN numarasını IP'nin üçüncü oktetiyle aynı seçmek zorunlu değildir, ama 192.168.30.x görünce kamera ağı olduğunu hemen anlarsın.
### Switch'te kurulum
$ vlan 10
$  name Personel
$ interface g0/1
$  switchport mode access
$  switchport access vlan 10
$ show vlan brief
### Bilmen gerekenler
- Fabrika ayarında bütün portlar **VLAN 1**'dedir.
- Port tanımsız bir VLAN'a atanırsa trafik geçirmez.
- IP telefonun arkasına bilgisayar takılıysa port, veri VLAN'ının yanında ayrıca **voice VLAN** taşır.
### Donanımda ne oluyor?
Çerçeve switch'e girer girmez iç etikete bağlanır, access portta port ayarından, trunk'ta 802.1Q etiketinden. MAC tablosunda arama **(VLAN, MAC)** ikilisiyle yapılır. Aynı MAC iki VLAN'da farklı portlarda görünebilir.
### VLAN atlama saldırıları
- **Switch taklidi:** saldırgan trunk görüşmesi (DTP) başlatır ve bütün VLAN'lara erişir. Önlem: uç portlarda [[switchport mode access]] ve [[switchport nonegotiate]].
- **Çift etiketleme:** dışta native VLAN, içte hedef VLAN etiketi olan çerçeve gönderilir. İlk switch dıştakini söker, ikincisi içtekini görür. Tek yönlüdür. Önlem: native VLAN'ı kullanıcıların bulunmadığı bir numara yap.
### Özel VLAN (private VLAN)
Otelde her oda aynı VLAN'dadır ama birbirini görmemelidir. **İzole** portlar yalnızca **promiscuous** porta (ağ geçidi) ulaşır, birbirine ulaşamaz. Yüzlerce VLAN ve alt ağ açmaktan kurtarır.
### VLAN tasarlarken ölçüt ne olmalı?
Yeni başlayanlar VLAN'ları genellikle departmanlara göre böler: muhasebe, satış, insan kaynakları. Sonra hepsine aynı güvenlik kuralını uygular ve hiçbir şey kazanmaz. Daha iyi ölçüt, **farklı davranılması gereken** cihazları ayırmaktır:
- Kullanıcı bilgisayarları
- Telefonlar: ses önceliği ister
- Kameralar: yalnızca kayıt cihazıyla konuşmalı, internete çıkmamalı
- Misafirler: yalnızca internete çıkmalı
- Yazıcılar: kullanıcılar ulaşmalı, onlar kimseye ulaşmamalı
- Sunucular: yalnızca gereken portlardan ulaşılmalı
- Ağ cihazlarının yönetimi: yalnızca bilgi işlem girmeli
İki grubun kuralları birebir aynıysa ayırmanın anlamı azdır. Bir gruba farklı kural yazman gerekiyorsa o ayrı bir VLAN olmalıdır.
### Ses VLAN'ı: tek port, iki cihaz
IP telefonun içinde küçük bir switch vardır. Duvardan telefona, telefondan bilgisayara kablo gider. Tek porttan iki VLAN geçer: bilgisayarın trafiği etiketsiz, telefonunki etiketli.
$ interface g0/7
$  switchport mode access
$  switchport access vlan 10
$  switchport voice vlan 20
Telefon hangi VLAN'ı kullanacağını switch'ten LLDP ile öğrenir. Masa başına tek kablo yeter.
### Kurulum sonrası kontrol
$ show vlan brief
$ show interfaces g0/7 switchport
$ show interfaces status
İlk komutta VLAN'ın adını ve hangi portların içinde olduğunu görürsün. Bir port hiçbir satırda yoksa ya trunk'tır ya da **silinmiş bir VLAN'a** atanmıştır. İkinci durumda port "inactive" kalır, ışığı yanar ama hiçbir şey geçmez. Bir VLAN'ı silmeden önce içindeki portları taşımayı unutmak bu tuzağı doğurur.
### VLAN 1 neden kullanılmaz?
Fabrika çıkışında bütün portlar VLAN 1'dedir ve switch'in kendi kontrol trafiği de orayı kullanır. Kullanıcıları orada bırakmak, yeni takılan ayarsız her cihazı doğrudan üretim ağına sokar. İyi uygulama şudur: kullanıcıları başka VLAN'lara koy, boş portları **kullanılmayan bir VLAN'a** ata ve kapat.
$ interface range g0/20 - 24
$  switchport access vlan 999
$  shutdown
! Yönetim arayüzünü VLAN 1'de bırakma. Ayrı bir yönetim VLAN'ı aç ve yalnızca yetkili bilgisayarların erişmesine izin ver.
? Aynı switch'te VLAN 10 ve VLAN 20 birbirine ping atamıyor. Arıza var mı? | Hayır, beklenen davranıştır. Aralarında yönlendirme yapan bir cihaz gerekir.
? Portun ışığı yanıyor, VLAN silinmiş. Ne olur? | Port inactive kalır, hiçbir çerçeve geçmez.

## Trunk ve VLAN'lar arası geçiş
VLAN 10 iki ayrı switch'te varsa aradaki kablo her iki VLAN'ı da taşımalıdır. Her VLAN için ayrı kablo çekmek yerine **trunk** kullanılır.
{{trunk}}
**802.1Q** standardı çerçevenin içine 4 baytlık bir etiket ekler. İçinde 12 bitlik VLAN numarası vardır, bu yüzden 1–4094 arası kullanılabilir. **Native VLAN** etiketsiz geçer ve iki uçta aynı olmalıdır.
$ interface g0/24
$  switchport mode trunk
$  switchport trunk allowed vlan 10,20,99
$ show interfaces trunk
### Trunk olmasaydı
İki switch'te on VLAN olduğunu düşün. Her VLAN'ı karşıya taşımak için on ayrı kablo çekmen, iki tarafta on port harcaman gerekirdi. Trunk bütün VLAN'ları tek kablodan geçirir. Karışmamalarını sağlayan, her çerçeveye takılan küçük etikettir: "ben VLAN 30'a aitim". Karşı switch etiketi okur, çerçeveyi doğru VLAN'a bırakır, kullanıcıya vermeden önce etiketi söker. Bilgisayar etiketi hiç görmez.
### VLAN'lar arası yönlendirme
Farklı VLAN'lar farklı ağlardır, konuşmaları için 3. katman gerekir. İki yaygın yol vardır.
**Router on a stick:** router tek trunk ile bağlanır, her VLAN için alt arayüz açılır.
$ interface g0/0.10
$  encapsulation dot1Q 10
$  ip address 192.168.10.1 255.255.255.0
**3. katman switch (SVI):** switch'in kendisi yönlendirir. Trafik router'a gidip gelmediği için daha hızlıdır.
$ ip routing
$ interface vlan 10
$  ip address 192.168.10.1 255.255.255.0
Bu adresler o VLAN'daki cihazların **ağ geçidi** olur.
### 802.1Q etiketi
Kaynak MAC ile EtherType arasına 4 bayt girer:
| Alan | Bit | Görevi
| TPID | 16 | 0x8100, "etiket var"
| PCP | 3 | Öncelik, 0–7 (802.1p, QoS)
| DEI | 1 | Tıkanıklıkta önce düşürülebilir
| VID | 12 | VLAN numarası
Çerçevenin en büyük boyu 1518'den **1522** bayta çıkar. **QinQ** (802.1ad) ikinci bir etiket ekler: operatör, müşterinin VLAN'larını kendi etiketi altında taşır.
### SVI neden "down" görünür?
VLAN arayüzünün çalışması için VLAN tanımlı olmalı, arayüz kapalı olmamalı ve o VLAN'da **en az bir aktif port** bulunmalıdır. Yeni kurulan VLAN'da ağ geçidine ping gitmiyorsa önce buna bak.
### Yönlendirme nerede yapılmalı?
Erişim switch'ine kadar 3. katman getirmek (**routed access**) STP'yi devreden çıkarır, bütün hatlar aktif kullanılır ve arıza OSPF ile hızla toparlanır. Bedeli, bir VLAN'ın iki kata yayılamamasıdır.
### Adım adım bir çerçeve
VLAN 10'daki A (Switch 1, port 5), VLAN 10'daki B'ye (Switch 2, port 8) yolluyor.
1. A etiketsiz çerçeve gönderir. Switch 1, portun VLAN'ına bakar ve içeride 10 olarak işaretler.
2. B'nin MAC'i trunk portu yönünde öğrenilmiştir. Çerçeveye **802.1Q etiketi** eklenir (VID 10) ve trunk'tan çıkar.
3. Switch 2 etiketi okur, VLAN 10 tablosunda B'yi arar, port 8'i bulur.
4. Port 8 access olduğu için etiket sökülür. B sıradan bir çerçeve alır.
### İki tarafı farklı ayarlanmış trunk
| Hata | Belirtisi
| Bir uç trunk, bir uç access | Yalnızca tek VLAN çalışır
| İzin verilen VLAN listesi farklı | Bazı VLAN'lar geçer, bazıları geçmez
| Native VLAN farklı | İki VLAN birbirine sızar, kayıtlarda uyarı çıkar
| VLAN karşı switch'te oluşturulmamış | Trunk doğru görünür, o VLAN çalışmaz
Dördünü de tek komut ele verir:
$ show interfaces trunk
Çıktının dört bölümü vardır: trunk'ın durumu, izin verilen VLAN'lar, izin verilen **ve tanımlı** olanlar, STP'nin ilettiği VLAN'lar. Aradığın VLAN'ın hangi bölümde kaybolduğuna bakarsan sebebi de bulmuş olursun. İkincide yoksa izin listesi, üçüncüde yoksa VLAN tanımı, dördüncüde yoksa STP.
### Tehlikeli bir komut
$ switchport trunk allowed vlan 30
Bu satır VLAN 30'u **eklemez**, listeyi yalnızca 30 yapar. Diğer bütün VLAN'lar o anda kesilir. Doğrusu [[switchport trunk allowed vlan add 30]] yazmaktır. Uzaktan yapıldığında yönetim VLAN'ı da kesildiği için cihaza bir daha ulaşamazsın. Neredeyse her ağ mühendisinin bu komutla bir hatırası vardır.
### Router on a stick mi, 3. katman switch mi?
Küçük ağda tek router arayüzünü alt arayüzlere bölerek VLAN'ları yönlendirebilirsin:
$ interface g0/0.10
$  encapsulation dot1q 10
$  ip address 192.168.10.1 255.255.255.0
$ interface g0/0.20
$  encapsulation dot1q 20
$  ip address 192.168.20.1 255.255.255.0
Bütün VLAN'lar arası trafik tek kablodan **iki kez** geçer: bir gidiş, bir dönüş. 1 Gbps hatta VLAN'lar arası toplam, en fazla 1 Gbps'tir. 3. katman switch ise yönlendirmeyi donanımda, port hızında yapar:
$ ip routing
$ interface vlan 10
$  ip address 192.168.10.1 255.255.255.0
Birkaç kullanıcı için ilki yeter. Dosya sunucusu ile kullanıcılar farklı VLAN'daysa ikincisi gerekir.
### Trafiği nereden geçireceğine karar ver
VLAN'lar arası trafik switch'te yönlendirilirse hızlıdır ama güvenlik duvarı onu **görmez**. Güvenlik duvarında yönlendirilirse denetlenir ama duvarın kapasitesi sınır olur. Yaygın çözüm ikisini karıştırmaktır: kullanıcı ile yazıcı gibi güvenilen geçişler switch'te, misafir, kamera ve sunucu geçişleri güvenlik duvarında yapılır.
! Yeni VLAN ekledin ve yalnızca aynı switch'te çalışıyorsa trunk'ta izin verilen VLAN listesine bak. [[switchport trunk allowed vlan 30]] yazarsan eski liste **silinir**. Eklemek için [[allowed vlan add 30]] kullan.
? Trunk çalışıyor ama yalnızca VLAN 40 geçmiyor. İlk nereye bakarsın? | show interfaces trunk çıktısında 40'ın hangi listede eksik olduğuna: izin, tanım veya STP.
? Router on a stick'te neden hız sınırı vardır? | Trafik aynı kablodan hem girer hem çıkar, kapasite paylaşılır.

## Döngü, STP ve bağlantı birleştirme
Kopmaya karşı iki switch arasına yedek kablo çekilir. Ama yedek yol bir döngü yaratır: yayın çerçevesi dönüp durur, her turda çoğalır ve saniyeler içinde ağı kilitler. Buna **yayın fırtınası** denir. Ethernet çerçevesinde TTL olmadığı için kendiliğinden durmaz.
{{stp}}
### Bir kablonun bir şirketi durdurması
Temizlik sonrası biri, yerde boşta duran bir ara kablonun iki ucunu da duvardaki prizlere takar. İki priz aynı switch'e gidiyordur. Bir yayın çerçevesi gelir, switch onu iki porttan birden verir, ikisi de geri döner, yeniden çoğaltılır. IP paketinde TTL vardır ve sonunda ölür, ama **Ethernet çerçevesinde TTL yoktur**. Çerçeveler sonsuza dek döner. Saniyeler içinde hatlar dolar, switch'lerin işlemcisi yükselir, telefonlar susar, bütün şirket durur. Buna **yayın fırtınası** denir.
Gözle görülür işaretleri vardır: kabindeki bütün ışıklar aynı ritimle ve deli gibi yanıp söner. Yönetim arayüzüne giremezsin, çünkü cihaz meşguldür. Böyle bir anda yapılacak şey, yukarı bağlantıları birer birer çekip fırtınanın hangi bölgeden geldiğini bulmaktır.
### STP nasıl karar verir?
1. En küçük köprü kimliğine (öncelik + MAC) sahip switch **kök köprü** olur.
2. Diğer switch'ler köke en düşük maliyetli portu seçer: **kök port**.
3. Fazla kalan yol **bekletilir**. Çalışan yol koparsa devreye girer.
Eski STP'de (802.1D) geçiş 30–50 saniye sürer. **RSTP** (802.1w) bunu birkaç saniyenin altına indirir.
$ spanning-tree vlan 10 priority 4096
$ show spanning-tree vlan 10
### PortFast ve BPDU Guard
Bilgisayar takılı portta döngü beklenmez. **PortFast** portu hemen açar. **BPDU Guard** ise o porta yanlışlıkla switch takılırsa portu kapatır. İkisi birlikte kullanılır.
### EtherChannel
İki kablonun birini bekletmek yerine ikisini tek mantıksal bağlantı yapmaktır. Hız toplanır, biri kopunca diğeri devam eder. Standart protokolü **LACP**'dir. Tek bir bağlantı yine tek kablonun hızını aşamaz, toplam hız farklı bağlantılara dağılır.
### Hesaplanan bir ağaç
Üç switch, hepsi 1 Gbps ile bağlı. Köprü kimlikleri: SW1 32768/00:0A, SW2 32768/00:0B, SW3 32768/00:0C. Öncelikler eşit, en küçük MAC **SW1** kök olur. SW2 ve SW3 köke doğrudan 4 maliyetle bağlıdır (kısa yöntemde 1 Gbps = 4, 10 Gbps = 2, 100 Mbps = 19). SW2–SW3 hattında köke maliyetler eşittir, köprü kimliği küçük olan SW2'nin portu **atanmış (designated)**, SW3'ünki **bekleyen** olur.
Öncelik ayarlamazsan kök, en küçük MAC'li, yani çoğu zaman **en eski** switch olur. Bütün trafik yavaş cihazdan geçer. Bu yüzden kökü elle seç.
### RSTP neden hızlı?
802.1D süre bekler: 20 sn yaşlanma + 15 dinleme + 15 öğrenme. **RSTP** noktadan noktaya hatlarda komşusuyla **teklif ve kabul** (proposal, agreement) el sıkışması yapar, süre beklemez. Bekleyen portu önceden **alternatif port** olarak hazır tutar.
### MSTP
Her VLAN için ayrı ağaç hesaplamak (PVST+) 500 VLAN'da işlemciyi yorar. **MSTP** (802.1s) VLAN'ları birkaç gruba toplar. İki grup, iki farklı kök ile iki yukarı hat da kullanılır.
### STP'nin fikri
Ağları bir ağaca benzetirsen döngü oluşmaz: gövdeden dala, daldan yaprağa tek yol vardır. STP, halka hâlindeki fiziksel ağdan bir **ağaç** çıkarır. Fazla hatları sökmez, yalnızca bekletir. Bir dal kırılınca bekleyen hattı açar.
Karar dört adımda verilir:
1. En küçük köprü kimliğine sahip switch **kök** olur.
2. Kök olmayan her switch, köke en ucuz yolu olan portunu **kök port** seçer.
3. Her hatta, köke daha yakın olan uç **atanmış port** olur.
4. Geriye kalan portlar **bekletilir**.
### Çözümlü örnek: dört switch
SW1 (öncelik 4096), SW2, SW3, SW4 (öncelik 32768). Hatlar: SW1–SW2 1 Gbps (4), SW1–SW3 1 Gbps (4), SW2–SW4 1 Gbps (4), SW3–SW4 100 Mbps (19).
1. Kök: önceliği en küçük olan **SW1**.
2. SW2 ve SW3'ün kök portu doğrudan SW1'e bakar, maliyet 4.
3. SW4 için iki yol var: SW2 üzerinden 4 + 4 = **8**, SW3 üzerinden 19 + 4 = 23. Kök port SW2 yönündedir.
4. SW3–SW4 hattı kalır. Köke SW3'ün maliyeti 4, SW4'ünki 8. Atanmış uç SW3, SW4'ün o portu **bekler**.
SW2–SW4 hattı koparsa SW4 bekleyen portunu açar ve 23 maliyetli yoldan bağlanır. Kullanıcı yavaşlama hisseder ama ağ ayaktadır.
### Kökü elle seçmek
Hiç ayar yapmazsan kök, MAC adresi en küçük olan switch olur. Bu çoğu zaman depodaki en eski cihazdır. Bütün trafik ona doğru akar. Kökü dağıtım veya çekirdekteki güçlü cihaz yap, ikincisini de yedek olarak belirle:
$ spanning-tree vlan 1-4094 root primary
$ spanning-tree vlan 1-4094 root secondary
$ show spanning-tree root
### Koruma katmanları
| Özellik | Neye karşı?
| BPDU Guard | Kullanıcı portuna takılan switch
| Root Guard | Yanlışlıkla kök olmaya çalışan switch
| Loop Guard | Tek yönlü bozulan fiberde yanlış açılan port
| Storm Control | Yayın trafiği belirlenen oranı aşınca
| UDLD | Fiberin yalnızca bir yönünün kopması
Hepsini her yere açma. Kullanıcı portlarına PortFast, BPDU Guard ve Storm Control yeter. Root Guard, erişim switch'lerine bakan dağıtım portlarına konur.
### EtherChannel'da sık hata
İki kabloyu birleştirirken iki uçtaki ayarlar **birebir aynı** olmalıdır: hız, VLAN listesi, native VLAN, kip. Biri farklıysa kanal kurulmaz veya bir kablo dışarıda kalır. Sabit "on" kipi yerine **LACP** kullan. "on" kipinde karşı uç ayarlı değilse döngü oluşabilir, LACP ise karşısıyla anlaşmadan kanalı açmaz.
! Bütün switch ışıkları aynı anda deli gibi yanıp sönüyor ve ağ durduysa döngüden şüphelen. En son takılan kabloyu çıkar. Masa altındaki küçük switch'in iki ucunun aynı duvara takılması klasik sebeptir.
? Ethernet'te döngü neden sonsuza dek sürer? | Çerçevede TTL gibi azalan bir sayaç yoktur.
? İki yol var: maliyet 4 + 4 ve 19 + 4. STP hangisini kök port yapar? | Toplamı 8 olanı. Bekleyen, 23 olan yoldur.

## Ethernet çerçevesi ve ortak hatta erişim
### Çerçevenin yapısı
| Alan | Bayt
| Ön ek (preamble) ve başlangıç işareti | 8
| Hedef MAC | 6
| Kaynak MAC | 6
| EtherType | 2
| Veri | 46–1500
| FCS (CRC-32) | 4
| Çerçeveler arası boşluk | 12
En küçük çerçeve **64**, en büyük **1518** bayttır (ön ek ve boşluk hariç). Veri 46 bayttan kısaysa dolgu eklenir. 64'ten kısa çerçeveye **runt**, 1518'den uzununa **giant** denir.
### Kalabalık bir odada konuşmak
Karanlık bir odada on kişi var ve kimse kimseyi görmüyor. Aynı anda iki kişi konuşursa ikisi de anlaşılmaz. Nasıl bir kural koyarsın? "Önce dinle, sessizse konuş. Biriyle aynı anda başlarsan ikiniz de sus, rastgele bir süre bekle, yeniden dene." Yeni icat ettiğin şey **CSMA/CD**'dir. Eski Ethernet'te herkes aynı kabloyu paylaştığı için bu kurala ihtiyaç vardı.
Rastgele bekleme önemlidir. İkisi de tam bir saniye bekleseydi yine aynı anda konuşurlardı. Çarpışma tekrarladıkça bekleme aralığının büyümesi de akıllıcadır: odada iki kişi varsa kısa bekleme yeter, yirmi kişi varsa daha uzun bir aralığa yayılmak gerekir. Kimse odada kaç kişi olduğunu saymaz, çarpışma sayısından tahmin eder.
### Neden en az 64 bayt?
Eski Ethernet'te herkes aynı kabloyu paylaşırdı. Kural **CSMA/CD** idi: dinle, boşsa gönder, çarpışma olursa dur ve rastgele bekle. Gönderenin çarpışmayı fark edebilmesi için, sinyal en uzak noktaya gidip dönene kadar hâlâ gönderiyor olması gerekir:
= en küçük çerçeve ≥ 2 × yayılma süresi × hız
10 Mbps'te izin verilen en uzun ağda gidiş dönüş 51,2 mikrosaniye alınmıştı. 51,2 µs × 10 Mbps = 512 bit = **64 bayt**. Bugün full duplex hatlarda çarpışma yoktur ama sınır uyumluluk için kaldı.
### Geri çekilme (backoff)
n'inci çarpışmadan sonra 0 ile 2ⁿ − 1 arasından rastgele bir sayı seçilir (n en fazla 10) ve o kadar 51,2 µs beklenir. 16 çarpışmada vazgeçilir. Yoğunluk arttıkça bekleme kendiliğinden uzar.
### Rastgele erişim ailesi
| Yöntem | En yüksek verim | Nerede?
| Saf ALOHA | %18,4 (1/2e) | İlk radyo ağları
| Dilimli ALOHA | %36,8 (1/e) | Uydu, RFID, hücresel ilk erişim
| CSMA/CD | Kısa ağda %90'ın üstü | Eski Ethernet
| CSMA/CA | Trafiğe göre %50–70 | Wi-Fi
### Wi-Fi neden çarpışmayı algılayamaz?
Radyo gönderirken kendi sinyali o kadar güçlüdür ki başkasını duyamaz. Ayrıca iki cihaz erişim noktasını duyup **birbirini duymayabilir**: gizli düğüm sorunu. Bu yüzden Wi-Fi çarpışmayı önlemeye çalışır: rastgele bekler, her çerçeveye **onay (ACK)** ister, gerekirse önce **RTS/CTS** ile yer ayırtır. Wi-Fi'da ölçtüğün hızın bağlantı hızının yarısı civarında kalması buradan gelir.
### CRC nasıl çalışır?
Veri bir çok terimli gibi düşünülür, standart bir çok terimliye bölünür ve kalan FCS'ye yazılır. Küçük örnek: veri 1101011111, bölen 10011 (4. derece). Verinin sonuna dört sıfır eklenip mod 2 bölünür, kalan **0010** olur. CRC-32, 32 bitten kısa bütün hata patlamalarını yakalar. Düzeltmez, yalnızca fark eder ve çerçeve atılır.
### ALOHA'dan bugüne
1970'te Hawaii adalarındaki üniversiteler telsizle bağlandı. Kural çok basitti: verin varsa gönder, onay gelmezse rastgele bekleyip yeniden gönder. Kimse dinlemiyordu. Başarı oranı hesaplanınca kanalın en fazla %18,4'ünün işe yaradığı görüldü. Herkesin yalnızca belirli zaman dilimlerinin **başında** göndermesine izin verilince verim iki katına, %36,8'e çıktı.
= saf ALOHA: S = G × e^(−2G)      dilimli: S = G × e^(−G)
G, birim zamanda ortalama gönderme denemesidir. Saf ALOHA'da en iyi nokta G = 0,5, dilimlide G = 1'dir. Dinleme eklenince (CSMA) verim daha da arttı. Bugün telefonun baz istasyonuna ilk seslenişi hâlâ dilimli ALOHA'nın torunudur.
### Çözümlü örnek: en küçük çerçeve
1 Gbps hızında, 200 metrelik ortak kabloda CSMA/CD kullanılsın. Yayılma hızı 200.000 km/s. En küçük çerçeve kaç bayt olmalı?
1. Tek yön: 200 / 200.000.000 = 1 mikrosaniye.
2. Gidiş dönüş: 2 mikrosaniye.
3. Bu sürede gönderilen bit: 1.000.000.000 × 0,000002 = 2000 bit = **250 bayt**.
Hız 10 kat artınca ya çerçeve büyümeli ya kablo kısalmalıdır. Gigabit Ethernet'in ortak hatlı sürümü bu yüzden hiç tutulmadı. Switch'lerle birlikte her kabloda yalnızca iki uç kaldı, ikisi ayrı çiftlerden konuşur oldu ve çarpışma tarihe karıştı.
### CRC'yi elle hesaplamak
Veri 1101011, bölen 1011 (derecesi 3). Sonuna üç sıfır ekle: 1101011000. Mod 2 bölmede çıkarma yerine XOR yapılır, elde yoktur.
1. 1101 XOR 1011 = 0110. Sonraki bit 0 iner: 1100.
2. 1100 XOR 1011 = 0111. Sonraki bit 1: 1111.
3. 1111 XOR 1011 = 0100. Sonraki bit 1: 1001.
4. 1001 XOR 1011 = 0010. Sonraki bit 0: 0100.
5. Başı 0, bölünmez. Sonraki bit 0: 1000.
6. 1000 XOR 1011 = 0011. Sonraki bit 0: 0110. Başı 0, bitti.
Kalan **110**. Gönderilen: 1101011**110**. Alıcı aynı bölmeyi yapar, kalan 000 çıkarsa çerçeve sağlamdır.
### Wi-Fi'da hava nasıl paylaşılır?
Wi-Fi çarpışmayı duyamadığı için baştan önlemeye çalışır. Göndermek isteyen, havanın belirli bir süre sessiz kalmasını bekler, sonra rastgele bir geri sayım başlatır. Sayım bitmeden başkası konuşursa sayacı durdurur, sessizlik gelince kaldığı yerden sürdürür. Alıcı her çerçeve için onay yollar. Onay gelmezse çarpışma varsayılır ve bekleme aralığı büyür.
Bu dikkatin bedeli vardır. Küçük bir çerçevenin gerçek süresi 50 mikrosaniye iken bekleme, başlık ve onayla birlikte 200 mikrosaniyeyi bulabilir. Bu yüzden yeni standartlar birçok çerçeveyi **birleştirip** tek seferde gönderir.
? Saf ALOHA'da en yüksek verim hangi G değerinde olur? | G = 0,5. Verim 1 / (2e), yaklaşık %18,4.
? Full duplex hatta CSMA/CD neden kapalıdır? | İki uç ayrı yollardan aynı anda konuşur, çarpışma olamaz.

## Veri merkezi ağı: MLAG, VXLAN, EVPN
Klasik üç katmanlı ağ, kullanıcıdan sunucuya (**kuzey-güney**) trafik için tasarlandı. Veri merkezinde trafiğin çoğu sunucudan sunucuya (**doğu-batı**) akar. STP'nin hatların yarısını bekletmesi burada kabul edilemez.
### Trafiğin yönü değişince
On beş yıl önce sunucu, kullanıcıya sayfa veren bir makineydi. Trafik aşağıdan yukarı, yukarıdan aşağı akardı. Bugün tek bir sayfa açıldığında arkada web sunucusu kimlik servisine, o veritabanına, veritabanı yedeğine gider. Kullanıcıya giden 1 birim trafik için içeride 5–10 birim döner. Sanal makineler kabinden kabine taşınır, depolama ağ üzerinden okunur. Ağın en çok yorulan yeri artık internet çıkışı değil, kabinler arasıdır.
Eski üç katmanlı yapıda komşu iki kabin konuşmak için çekirdeğe kadar çıkardı ve STP yedek hatların yarısını bekletirdi. Yeni ihtiyaca iki ilke cevap verdi: **her yer her yere eşit uzaklıkta** ve **bütün hatlar aynı anda çalışsın**.
### Spine-leaf
Her leaf her spine'a bağlıdır. Leaf'ler ve spine'lar kendi aralarında bağlı değildir. İki sunucu arası her zaman aynı uzaklıktadır: leaf, spine, leaf. Kapasite yetmezse **spine eklenir**, port yetmezse **leaf eklenir**.
Hesap: leaf'te 48 × 25 Gbps sunucu, 6 × 100 Gbps yukarı hat. Oran 1200 / 600 = **2 : 1**. Spine 32 portluysa en fazla 32 leaf, 32 × 48 = **1536 sunucu** portu.
### MLAG
Sunucunun iki kablosu iki ayrı switch'e takılır ama tek EtherChannel gibi çalışır. İki switch aralarındaki bağlantıyla MAC tablolarını eşler. Switch biri kapansa da sunucu kopmaz. Bazı üreticiler buna **vPC** der.
### VXLAN: 3. katman üzerinde 2. katman
Sanal makineler kabinler arasında IP değiştirmeden taşınmak ister, ağ ise 3. katmandır. **VXLAN**, Ethernet çerçevesini UDP (4789) içine koyup IP ağından taşır.
| Sorun | VLAN | VXLAN
| Ağ sayısı | 4094 | 16 milyon (24 bit VNI)
| Yedek yollar | STP bekletir | ECMP hepsini kullanır
| Ek yük | 4 bayt | 50 bayt (IPv4)
Paketleyip açan uçlara **VTEP** denir. Alttaki IP ağı **underlay**, üstteki sanal ağ **overlay**'dir. 50 bayt ek yük nedeniyle underlay MTU'su en az 1550, pratikte **9000 ve üstü** ayarlanır.
### EVPN
VXLAN tek başına MAC adreslerini taşırarak öğrenir. **EVPN** bu bilgiyi BGP ile dağıtır: hangi MAC ve IP hangi VTEP'in arkasında, herkes önceden bilir. Yayın azalır, her leaf aynı ağ geçidi adresini taşır (**anycast gateway**), makine taşınınca ağ geçidi değişmez.
### SDN
Kontrol düzlemi cihazlardan alınıp merkezi yazılıma verilir. **OpenFlow** bunun araştırma dünyasındaki ilk örneğiydi. Bugün aynı fikir bulut ağlarında, SD-WAN'da ve kurumsal denetleyicilerde yaşıyor.
### Çözümlü örnek: spine-leaf boyutlandırma
40 kabin, kabin başına 20 sunucu, sunucu başına 2 × 25 Gbps. Hedef oran 3 : 1.
1. Her kabine yedeklilik için 2 leaf. Sunucunun bir kablosu birine, diğeri öbürüne gider. Toplam **80 leaf**.
2. Leaf başına aşağı: 20 × 25 = 500 Gbps.
3. 3 : 1 için yukarı: 500 / 3 = 167 Gbps. 100 Gbps portlardan **2 adet**, 200 Gbps. Gerçek oran 2,5 : 1.
4. Her leaf her spine'a bağlanır, 2 yukarı hat için en az 2 spine. Biri bozulursa kapasite yarıya iner. **4 spine** seçilirse yukarı 400 Gbps, oran 1,25 : 1 olur ve bir spine kaybı yalnızca dörtte bir götürür.
5. Spine başına 80 port gerekir. 64 portlu spine yetmez. Ya 128 portlu model ya da üçüncü bir kat gerekir.
Beşinci adım gösterir ki ağın büyüme sınırını **spine'ın port sayısı** koyar. Tasarımın başında buna bakılmazsa 65. leaf geldiğinde her şey yeniden düşünülür.
### VXLAN'da bir paketin hikâyesi
VM-A (10.1.1.5), VM-B'ye (10.1.1.9) yazıyor. İkisi aynı sanal ağda (VNI 10010) ama farklı kabinlerde.
1. VM-A çerçeveyi yollar. Bağlı olduğu VTEP (192.0.2.11) hedef MAC'i tablosunda arar: 192.0.2.24'ün arkasında.
2. Çerçeveyi olduğu gibi alır, önüne VXLAN (8), UDP (8), IP (20) ve Ethernet (14) başlığı koyar. Toplam **50 bayt**.
3. Dış pakette kaynak 192.0.2.11, hedef 192.0.2.24. Spine'lar yalnızca bunu görür, içeride ne olduğunu bilmez.
4. UDP **kaynak portu** iç başlıktan hesaplanan bir özettir. Böylece ECMP farklı akışları farklı yollara dağıtır.
5. Karşı VTEP dış başlıkları söker, çerçeveyi VM-B'ye verir. İki makine aynı switch'te olduğunu sanır.
### Yayın ne olacak?
Sanal ağda ARP gibi yayınların bütün VTEP'lere ulaşması gerekir. İki yol vardır: alt ağda **çoklu yayın** kullanmak veya giriş VTEP'inin her birine ayrı kopya yollaması (**ingress replication**). EVPN ile birlikte üçüncü ve en iyi yol gelir: VTEP, sorulan IP'nin MAC'ini zaten bildiği için ARP'a **kendisi yanıt verir** ve yayın hiç yola çıkmaz.
### Bu teknoloji ne zaman gereksizdir?
İki kabinlik bir sistem odasına VXLAN ve EVPN kurmak, bakkala tırla gitmektir. Öğrenilecek, izlenecek ve arızalanacak parça sayısı artar. İki switch, MLAG ve birkaç VLAN çoğu kurumun ihtiyacını fazlasıyla karşılar. İyi mühendis en yeni olanı değil, ekibinin gece üçte arızasını çözebileceği tasarımı seçer.
! Overlay'de garip kopmalar varsa önce underlay'e bak: MTU, sonra VTEP loopback'leri arasındaki ping. Sorunların çoğu alttaki basit IP ağındadır.
? VXLAN'da dış UDP kaynak portu neden sabit değildir? | Farklı akışlar ECMP ile farklı yollara dağılsın diye iç başlıktan hesaplanır.
? 32 portlu spine'larla en fazla kaç leaf bağlanabilir? | 32. Her leaf her spine'da bir port kullanır.

# yol | Yönlendirme

## Router nasıl karar verir?
Router'ın her paket için sorduğu tek soru şudur: bu hedefe hangi kapıdan gidilir? Cevap **yönlendirme tablosundadır**.
{{rota}}
### Kavşaktaki levha
Yabancı bir şehirde araba sürdüğünü düşün. Kavşakta levhalar var: "Ankara", "Ankara – Çankaya", "Diğer yönler". Çankaya'ya gidiyorsan üç levha da sana uyar ama en ayrıntılısını seçersin. Hiçbirini bulamazsan "Diğer yönler"i izlersin. Router da her kavşakta aynısını yapar. En ayrıntılı levha **en uzun önektir**, "Diğer yönler" ise **varsayılan rotadır**.
Önemli bir nokta daha var: levha sana yolun tamamını anlatmaz, yalnızca **bir sonraki kavşağı** gösterir. Router da hedefe kadar olan yolu bilmez. Paketi doğru yöne verir, gerisini sıradaki router düşünür. Bu yüzden yoldaki tek bir yanlış tablo, bütün yolculuğu bozabilir.
### En uzun eşleşme kazanır
Birden çok satır uyuyorsa **maskesi en uzun**, yani en ayrıntılı olan seçilir. /26, /24'ten önce gelir. **0.0.0.0/0** her adrese uyar ama en kısa olduğu için son çaredir. Buna **varsayılan rota** denir.
### Satırlar tabloya nasıl girer?
| Harf | Kaynak
| C | Doğrudan bağlı ağ
| L | Router'ın kendi arayüz adresi
| S | Elle yazılan statik rota
| O | OSPF'ten öğrenilen
| D | EIGRP'den öğrenilen
| B | BGP'den öğrenilen
### Aynı ağ iki kaynaktan gelirse
Önce **yönetimsel uzaklık** (AD) karşılaştırılır, küçük olan güvenilir sayılır.
| Kaynak | AD
| Doğrudan bağlı | 0
| Statik | 1
| EIGRP (iç) | 90
| OSPF | 110
| RIP | 120
AD de eşitse protokolün kendi ölçüsüne (**metric**) bakılır.
$ show ip route
### Router'ın bir pakete yaptıkları
1. FCS'yi denetler, çerçeveyi söker.
2. IP başlığını denetler: sürüm, checksum, TTL.
3. Giriş kurallarını (ACL) uygular.
4. FIB'de en uzun eşleşmeyi bulur.
5. TTL'i 1 azaltır, checksum'ı günceller. TTL 0 olduysa ICMP tür 11 gönderir.
6. Sonraki adımın MAC adresini komşuluk tablosundan alır.
7. Çıkış kuyruğuna koyar, sırası gelince yeni çerçeveyle gönderir.
Donanımda bunların hepsi mikrosaniyenin altında biter.
### Özyinelemeli arama
Rota "10.0.0.6 üzerinden" diyorsa router 10.0.0.6'ya nasıl gidileceğini de tabloda arar. BGP rotalarında sonraki adım çoğu zaman uzaktadır ve OSPF ile çözülür. Sonraki adıma ulaşılamıyorsa rota kullanılmaz.
### Politika tabanlı yönlendirme
Normal yönlendirme yalnızca hedefe bakar. **PBR** kaynağa, porta veya DSCP'ye göre yol seçer: misafir trafiğini ucuz hattan, sesi kaliteli hattan çıkarmak gibi. Esnektir ama tabloda görünmediği için arızada kafa karıştırır.
### Tabloyu okumak
$ O   10.20.0.0/16 [110/20] via 10.0.0.2, 3d04h, g0/1
$ S   10.20.5.0/24 [1/0] via 10.0.0.6
$ C   10.0.0.0/30 is directly connected, g0/1
$ S*  0.0.0.0/0 [1/0] via 203.0.113.1
İlk satırı parça parça çözelim. **O**, kaynağın OSPF olduğunu söyler. **110** yönetimsel uzaklık, **20** maliyettir. **via** sonraki adım, **3d04h** bu rotanın ne zamandır değişmediğidir. Bu süre arızada altın değerindedir: her satırda günler yazarken birinde "00:00:12" görüyorsan o yol az önce değişmiş, yani bir yer düşüp kalkmaktadır.
### İki farklı yarış
Öğrencilerin en çok karıştırdığı konu, tabloya **giriş** ile tablodan **seçim** arasındaki farktır.
| Soru | Ne zaman? | Ölçüt
| Hangi rota tabloya girer? | Aynı önek iki kaynaktan gelince | Küçük AD, eşitse küçük maliyet
| Paket hangi satırı izler? | Her pakette | En uzun önek
AD yalnızca **aynı** önek için yarışır. Yukarıdaki tabloda 10.20.0.0/16 ile 10.20.5.0/24 farklı öneklerdir, ikisi de tabloya girer. 10.20.5.7'ye giden paket /24 satırını izler, çünkü daha uzundur. AD'ye hiç bakılmaz.
### Çözümlü örnek
Aynı tabloyla dört hedef:
1. 10.20.5.200 → /24 satırı uyar, /16 da uyar. Uzun olan: **10.0.0.6**.
2. 10.20.9.1 → yalnızca /16 uyar: **10.0.0.2**.
3. 10.0.0.2 → doğrudan bağlı ağ: **g0/1** üzerinden ARP yapılır.
4. 8.8.8.8 → hiçbiri uymaz, varsayılan: **203.0.113.1**.
Varsayılan rota olmasaydı dördüncü paket atılır, gönderene "ağa ulaşılamıyor" mesajı dönerdi.
### Birden çok tablo: VRF
Tek router'da birbirinden habersiz birkaç yönlendirme tablosu tutulabilir. Buna **VRF** denir. VLAN'ın 3. katmandaki karşılığı gibidir. İki müşteri aynı 10.0.0.0/24 ağını kullansa bile kendi VRF'lerinde kaldıkları için çakışmazlar. Operatörler bunu her gün kullanır, kurumlar ise yönetim trafiğini ayırmak için.
$ show ip route vrf MUSTERI-A
VRF kullanılan cihazda ping atarken VRF adını yazmayı unutmak klasik bir şaşırma sebebidir: rota vardır ama sen yanlış tabloya bakıyorsundur.
! Sıra şudur: önce en uzun maske, sonra AD, sonra metric. OSPF'ten gelen /26, statik yazılmış /24'e üstün gelir. Bu ayrıntı sınavda da sahada da çok kişiyi yanıltır.
? Tabloda 10.0.0.0/8 (AD 1) ve 10.5.0.0/16 (AD 110) var. 10.5.1.1 hangisini izler? | /16 olanı. Paket seçiminde önek uzunluğuna bakılır, AD'ye değil.
? Rota satırında "00:00:09" yazması ne düşündürür? | Yolun az önce değiştiğini. Bir komşuluk veya hat düşüp kalkıyor olabilir.

## Varsayılan ağ geçidi ve paketin yolculuğu
Bilgisayarın da küçük bir yönlendirme tablosu vardır. Kendi ağı dışındaki her şey için tek satır yeterlidir: varsayılan ağ geçidi.
{{yolculuk}}
### Kapıdan çıkmak
Evinden başka şehre gitmek istiyorsan önce sokak kapısından çıkarsın. Kapı bozuksa hangi otobüse bineceğinin önemi yoktur. Bilgisayar için bu kapı **varsayılan ağ geçididir**. Ağ geçidi ayarı yanlış olan bir bilgisayar yerel yazıcıyı kullanır, yanındaki bilgisayarla dosya paylaşır ama dışarıya tek paket gönderemez. "İnternet yok ama ağ var" cümlesini duyduğunda ilk bakacağın yer burasıdır.
Bilgisayarın da küçük bir yönlendirme tablosu vardır:
$ route print
$ ip route
$ netstat -rn
İki ağ kartı olan bilgisayarda (kablo ve Wi-Fi) iki varsayılan rota görünür. **Metriği küçük** olan kullanılır. Kabloyu taktığın hâlde trafiğin Wi-Fi'dan gitmesi veya VPN açıkken bazı sitelerin farklı davranması bu tabloyla açıklanır.
### Yolu görmek
**traceroute**, TTL'i 1'den başlatıp artırır. Her router TTL'i sıfırlayınca "süresi doldu" mesajı gönderir ve böylece kendini belli eder.
$ tracert 8.8.8.8
$ traceroute 8.8.8.8
İlki Windows, ikincisi Linux ve macOS içindir.
### Çıktıyı okumak
- İlk satır kendi ağ geçidindir. Burada bile gecikme yüksekse sorun yerel ağdadır.
- Ortadaki bir satırda yıldız ([[* * *]]) görmek tek başına arıza değildir. O router yanıt vermeyecek şekilde ayarlanmış olabilir.
- Belirli bir adımdan **sonraki bütün satırlarda** gecikme veya kayıp varsa sorun o noktada başlıyordur.
### Asimetrik yol
Gidiş ve dönüş aynı yoldan geçmek zorunda değildir. Traceroute yalnızca gidişi gösterir. Şüphelenirsen karşı taraftan da çalıştır.
### traceroute'un incelikleri
Windows ICMP yankı, Linux ve macOS varsayılan olarak yüksek portlara UDP gönderir. Güvenlik duvarı birini geçirip diğerini engelleyebilir, sonuç işletim sistemine göre değişir. TCP ile denemek için:
$ traceroute -T -p 443 ornek.com
$ mtr ornek.com
**mtr** traceroute ile ping'i birleştirir, her adım için kayıp oranını sürekli gösterir.
### Ara adımdaki kayıp
Router'lar kendilerine gelen ICMP'ye düşük öncelik verir ve sınırlar. Ortadaki bir satırda %30 kayıp, sonrakilerde %0 ise yol sağlamdır. Kayıp **o satırdan sona kadar** sürüyorsa gerçektir.
### Mesafeden gecikme tahmini
Fiberde 100 km gidiş dönüş yaklaşık **1 ms** eder. İstanbul–Frankfurt kuş uçuşu 1860 km, kablo güzergâhı daha uzundur: en iyi ihtimalle 25–30 ms. Aynı şehirdeki sunucuya 40 ms görüyorsan trafik başka ülkeden dönüyordur. Buna **trombon etkisi** denir.
### Paketi durak durak izlemek
PC (192.168.1.10), sunucuya (203.0.113.10) gidiyor. Araya iki router giriyor.
| Yer | Kaynak IP | Hedef IP | Kaynak MAC | Hedef MAC | TTL
| PC → R1 | .1.10 | .113.10 | PC | R1 (iç) | 64
| R1 → R2 | .1.10 | .113.10 | R1 (dış) | R2 | 63
| R2 → Sunucu | .1.10 | .113.10 | R2 | Sunucu | 62
IP sütunları hiç değişmiyor, MAC sütunları her satırda değişiyor. Sınavlarda bu tablo boş verilip doldurman istenir. Hile basittir: MAC'ler hep **o hattın iki ucudur**.
### Bir ping neden çalışmaz?
Ping için iki yön gerekir. Gidiş yolunu doğru kurduğun hâlde yanıt gelmiyorsa şu dört ihtimali sırayla düşün:
1. Hedefin ağ geçidi yanlış veya yok. İstek ulaşır, yanıt çıkamaz.
2. Aradaki router'lardan biri **senin ağına** dönüş yolunu bilmiyor.
3. Güvenlik duvarı tek yönde izin veriyor.
4. Hedef cihaz pinge yanıt vermeyecek şekilde ayarlı.
Birinci ihtimali sınamanın yolu, hedefe **kendi ağının içinden** ping atmaktır. Oradan yanıt veriyorsa cihaz çalışıyordur, eksik olan dönüş yoludur.
### Çıktı yorumlama alıştırması
$ 1   192.168.1.1     1 ms
$ 2   100.72.0.1      8 ms
$ 3   *               *
$ 4   198.51.100.9    11 ms
$ 5   198.51.100.41   48 ms
$ 6   203.0.113.10    49 ms
- İkinci satır 100.72 ile başlıyor: operatör **CGNAT** kullanıyor.
- Üçüncü satır yıldız ama dördüncü geliyor: o router ICMP üretmiyor, arıza değil.
- Dördüncü ile beşinci arasında 37 ms sıçrama var ve sonra kalıcı: paket burada **uzağa** gitti, büyük ihtimalle başka bir ülkeye. 37 ms gidiş dönüş kabaca 3.700 km fiber demektir.
- Son iki satır yakın: hedefin ağına girilmiş.
Sıçrama tek satırda olup sonra düşseydi, yalnızca o router ICMP'ye geç yanıt veriyor derdik. **Kalıcı** artış gerçek mesafedir.
### Yol gidişte ve dönüşte farklı olabilir
Traceroute yalnızca gidiş yolunu gösterir. Dönüş bambaşka ülkelerden geçebilir ve gördüğün süreler ikisinin toplamıdır. Beşinci satırdaki sıçramanın sebebi, o router'dan sana dönen yolun uzunluğu da olabilir. Kesin konuşmak için karşı taraftan da traceroute istenir. Operatörlerle yazışırken iki yönün çıktısını birlikte göndermek süreci günlerce kısaltır.
! Ping sırası arızayı daraltır: önce 127.0.0.1, sonra kendi IP adresin, sonra ağ geçidi, sonra 8.8.8.8, en son bir alan adı. Nerede durduysa sorun oradadır.
? Paket ikinci router'a ulaştığında kaynak MAC kimindir? | Birinci router'ın o hatta bakan arayüzünün.
? Bilgisayar yerel yazıcıya çıktı alıyor, internete çıkamıyor. İlk kontrol nedir? | Varsayılan ağ geçidi adresi ve ona ping.

## Statik rota
Küçük ve değişmeyen ağlarda yolu elle yazmak en basit çözümdür. Router'a "şu ağa gitmek için şu komşuya ver" dersin.
$ ip route 192.168.20.0 255.255.255.0 10.0.0.2
Bu satır şunu söyler: 192.168.20.0/24 ağına giden paketleri 10.0.0.2'ye ver. 10.0.0.2 komşunun adresidir ve **doğrudan bağlı** bir ağda olmalıdır.
### Elle çizilen harita
Statik rota, router'a elle verilmiş bir yol tarifidir. Güzel yanı açıktır: ne yazdıysan o olur, sürpriz yoktur, işlemci harcamaz, komşudan gelecek yanlış bilgiye kapalıdır. Kötü yanı da aynıdır: ne yazdıysan o **kalır**. Yol yıkılsa bile tarif değişmez.
Bu yüzden statik rotanın doğru yeri, tek çıkışı olan uçlardır. Bir şubeden merkeze tek hat varsa, dinamik protokol çalıştırmanın kazandıracağı bir şey yoktur. Zaten gidecek başka yol da yoktur.
### İki yönü de yaz
İki şube düşün. A'nın ağı 192.168.10.0/24, B'nin ağı 192.168.20.0/24. Aralarındaki bağlantı 10.0.0.0/30, A tarafı .1, B tarafı .2.
$ A(config)# ip route 192.168.20.0 255.255.255.0 10.0.0.2
$ B(config)# ip route 192.168.10.0 255.255.255.0 10.0.0.1
Yalnızca ilkini yazarsan paket B'ye ulaşır ama yanıt dönmez. Ping yine başarısız görünür.
### Varsayılan rota
$ ip route 0.0.0.0 0.0.0.0 203.0.113.1
İnternete tek çıkışı olan router'da bu yeterlidir. Yüz binlerce internet rotasını bilmen gerekmez.
### Yedek (floating) statik rota
Sonuna daha büyük bir AD yazarsan satır yalnızca asıl yol kaybolunca devreye girer:
$ ip route 0.0.0.0 0.0.0.0 198.51.100.1 200
### Ne zaman yetmez?
On router'da her değişikliği elle yazmak hem yorucu hem hataya açıktır. Bağlantı koptuğunda da kendiliğinden başka yol bulunmaz. O noktada dinamik yönlendirmeye geçilir.
### Sonraki adım mı, çıkış arayüzü mü?
$ ip route 10.5.0.0 255.255.0.0 g0/0
$ ip route 10.5.0.0 255.255.0.0 g0/0 10.0.0.2
İlk satır Ethernet'te sakıncalıdır: router bütün hedefler için doğrudan ARP yapar, karşı taraf proxy ARP'a dayanır, ARP tablosu şişer. İkincisi (arayüz **ve** sonraki adım) en açık yazımdır. Yalnız noktadan noktaya hatlarda arayüz yeterlidir.
### Yolun öldüğünü anlamak
Statik rota, arayüz açık kaldığı sürece tabloda durur. Aradaki switch yüzünden karşı uç ölse de ışık yanabilir. İki çözüm vardır:
- **IP SLA ve track:** belirli aralıklarla ping at, yanıt kesilince rotayı kaldır.
- **BFD:** komşular birbirine milisaniyelik sinyaller yollar, 50 ms × 3 ile **150 ms**'de kopmayı fark eder. OSPF ve BGP de bundan yararlanır.
### Kara delik rotası
$ ip route 10.0.0.0 255.0.0.0 Null0
Özetlediğin ağın tamamını Null0'a yönlendir. Var olmayan bir alt ağa giden paket varsayılan rotayla operatöre gidip geri dönerek döngü yapmaz, sessizce atılır.
### Çözümlü örnek: üç router
R1 – R2 – R3 zincir hâlinde. R1'in ağı 192.168.1.0/24, R3'ünki 192.168.3.0/24. R1–R2 hattı 10.0.12.0/30 (.1 ve .2), R2–R3 hattı 10.0.23.0/30 (.1 ve .2). İki uçtaki bilgisayarların konuşması için hangi satırlar gerekir?
$ R1(config)# ip route 192.168.3.0 255.255.255.0 10.0.12.2
$ R2(config)# ip route 192.168.1.0 255.255.255.0 10.0.12.1
$ R2(config)# ip route 192.168.3.0 255.255.255.0 10.0.23.2
$ R3(config)# ip route 192.168.1.0 255.255.255.0 10.0.23.1
Ortadaki R2 **iki** yönü de bilmek zorundadır. Yeni başlayanlar R1 ve R3'e yazar, R2'yi unutur. O zaman paket R2'ye kadar gelir ve orada atılır.
Bir de şunu dene: R1'den R3'ün 10.0.23.2 adresine ping at. Gitmez! Çünkü R1, 10.0.23.0/30 ağını bilmiyor. Bilgisayarlar konuşabiliyorken router'ların birbirine ping atamaması seni şaşırtmasın. Uçlarda tek çıkış olduğu için R1 ve R3'te varsayılan rota kullanmak bu sorunu da çözer.
### Kaç satır gerekir?
Zincirde n router varsa ve her birinin bir yerel ağı bulunuyorsa, her router diğer n − 1 ağı bilmelidir. Toplam n × (n − 1) satır eder. 5 router için 20, 20 router için **380** satır. Bir ağ eklendiğinde 20 cihaza girmek gerekir. Dinamik yönlendirmenin neden icat edildiğini bu çarpım anlatır.
### Yedek hat kurmak
Merkeze fiber, yedeği mobil bağlantı olan bir şube:
$ ip sla 1
$  icmp-echo 198.51.100.1 source-interface g0/0
$  frequency 5
$ ip sla schedule 1 life forever start-time now
$ track 1 ip sla 1 reachability
$ ip route 0.0.0.0 0.0.0.0 198.51.100.1 track 1
$ ip route 0.0.0.0 0.0.0.0 203.0.113.1 200
Router her 5 saniyede bir fiberdeki komşuya ping atar. Yanıt kesilince ilk satır tablodan çıkar, AD'si 200 olan yedek devreye girer. Fiber düzelince kendiliğinden geri döner.
Burada ince bir seçim var. Komşuya ping atmak yalnızca **ilk adımı** sınar. Operatörün içindeki bir arızada komşu yanıt vermeye devam eder. Daha uzaktaki bir adresi yoklamak daha gerçekçidir, ama o adres kapanırsa gereksiz yere yedeğe geçersin. Çözüm, iki üç farklı adresi yoklayıp hepsi susarsa geçiş yapmaktır.
### Unutulan rotalar
Statik rotaların sessiz bir tehlikesi vardır: yazan kişi işten ayrılır, satır kalır. Üç yıl sonra yeni bir hat kurulur, trafik beklenmedik yere gider, kimse sebebini bulamaz. Her statik rotaya açıklama ekle:
$ ip route 10.40.0.0 255.255.0.0 10.0.0.9 name DEPO-YEDEK-2026
! Rota yazdığın halde çalışmıyorsa tabloda görünüp görünmediğine bak. Komşu adrese ulaşılamıyorsa router satırı tabloya hiç koymaz.
? Zincirdeki üç router'da ortadakine rota yazmayı unutursan ne olur? | Paket ona kadar gelir ve atılır. Uçlar doğru olsa da iletişim kurulmaz.
? Yedek rotanın AD değeri neden asıl rotadan büyük olmalı? | Asıl rota varken tabloya girmesin, yalnızca o kaybolunca kullanılsın diye.

## Dinamik yönlendirme ve OSPF
Router'lar bildikleri ağları birbirine anlatır, yol kopunca tabloyu kendileri düzeltir. Kurum içinde en yaygın protokollerden biri **OSPF**'tir.
{{ospf}}
### Dedikodu ile harita arasındaki fark
Bir köyde yol sormanın iki yolu vardır. Birincisinde komşuna sorarsın: "Kasaba ne kadar uzak?" O da kendi komşusundan duyduğunu söyler. Bu **uzaklık vektörüdür**, bilgi kulaktan kulağa gelir. İkincisinde her köylü yalnızca kendi kapısının önündeki yolları bir kâğıda yazar, kâğıtlar çoğaltılıp herkese dağıtılır. Herkes aynı kâğıtları birleştirip **aynı haritayı** çizer ve yolu kendi bulur. Bu **bağlantı durumudur** ve OSPF böyle çalışır.
İkinci yöntemin üstünlüğü, yanlış bilginin yayılmamasıdır. Kimse "kasabaya 5 km" demez, yalnızca "benim evimin önünden şu yol geçiyor" der. Bir yol kapanınca yalnızca o yolun iki ucundaki köylü yeni kâğıt dağıtır.
### OSPF nasıl çalışır?
1. Komşular **Hello** paketleriyle birbirini bulur.
2. Her router kendi bağlantılarını herkese duyurur.
3. Hepsinde aynı harita oluşur.
4. Her router kendini merkeze koyup en düşük maliyetli yolu hesaplar.
Maliyet bant genişliğinden gelir: varsayılan formül **100 Mbps / bağlantı hızı**. Sonuç 1'in altına inmez, yani 100 Mbps ile 10 Gbps aynı görünür. Hızlı ağlarda referans değer yükseltilir.
$ router ospf 1
$  network 192.168.10.0 0.0.0.255 area 0
$  auto-cost reference-bandwidth 100000
$ show ip ospf neighbor
### Komşuluk kurulmuyorsa
İki tarafta şunlar aynı olmalıdır: alt ağ ve maske, **area** numarası, hello ve dead süreleri, kimlik doğrulama, MTU. Router kimlikleri ise **farklı** olmalıdır.
### Diğer protokoller
| Protokol | Türü | Nerede?
| RIP | Uzaklık vektörü, en çok 15 adım | Eski ve küçük ağlar, eğitim
| EIGRP | Gelişmiş uzaklık vektörü | Tek üreticili ağlar
| OSPF | Bağlantı durumu | Kurum içi, çok üreticili ağlar
| IS-IS | Bağlantı durumu | Büyük operatörler
| BGP | Yol vektörü | İnternet, operatörler arası
### Komşuluk evreleri
Down, Init, **2-Way**, ExStart, Exchange, Loading, **Full**. Ethernet'te bütün router'lar birbiriyle Full olmaz: bir **DR** ve bir **BDR** seçilir, diğerleri yalnızca onlarla Full olur. 10 router için 45 yerine 17 komşuluk yeter. DR olmayan iki router'ın **2-Way**'de kalması arıza değildir. **ExStart**'ta takılıyorsa akla ilk MTU uyuşmazlığı gelir.
### LSA türleri
| Tür | Üreten | İçeriği
| 1 | Her router | Kendi bağlantıları
| 2 | DR | Ağdaki router'lar
| 3 | ABR | Başka alanın ağları
| 4 | ABR | ASBR'ye nasıl gidilir?
| 5 | ASBR | Dış rotalar
| 7 | NSSA içindeki ASBR | Dış rotalar, NSSA'ya özel
### Neden alan (area)?
Aynı alandaki herkes aynı haritayı taşır ve her değişiklikte yeniden hesaplar. Alanlara bölmek hesabı ve LSA yayılmasını sınırlar. Bütün alanlar **alan 0**'a bağlanır. Alanlar arası OSPF uzaklık vektörü gibi davrandığı için bu yıldız yapı döngüyü önler. **Stub** alana dış rotalar sokulmaz, yerine varsayılan rota verilir.
### Maliyet ayarı
100 Gbps referansla: 100G = 1, 10G = 10, 1G = 100, 100M = 1000. Referans **bütün** router'larda aynı olmalıdır, yoksa asimetrik ve mantıksız yollar çıkar.
### Kurulum ve ilk kontroller
$ router ospf 1
$  router-id 10.255.255.1
$  network 10.0.12.0 0.0.0.3 area 0
$  network 192.168.1.0 0.0.0.255 area 0
$  passive-interface g0/1
$ show ip ospf neighbor
$ show ip ospf interface brief
$ show ip route ospf
Router kimliğini elle yaz. Yazmazsan en büyük arayüz adresi seçilir, sonra bir adres değişince kimlik de değişir ve kafalar karışır. **passive-interface** kullanıcı ağında önemlidir: ağı duyurur ama o yöne merhaba mesajı yollamaz. Yollasaydı, prize takılan herhangi bir cihaz OSPF konuşup sahte rota verebilirdi.
### Komşu olamayan iki router
İki router aynı kabloda ama komşu listesi boş. Şu beş değer iki tarafta **aynı** olmalıdır:
| Değer | Kontrol
| Alt ağ ve maske | [[show ip interface]]
| Area numarası | [[show ip ospf interface]]
| Hello ve dead süresi (10 / 40) | [[show ip ospf interface]]
| Kimlik doğrulama | Yapılandırma
| Alan türü (stub olup olmadığı) | [[show ip ospf]]
Bir değer ise **farklı** olmalıdır: router kimliği. Bir cihazın ayarını kopyalayıp ikinciye yapıştırdığında kimlik de kopyalanır ve komşuluk hiç kurulmaz.
### Çözümlü örnek: maliyet hesabı
Referans 100 Gbps. R1'den R4'e iki yol var. Üstte 10G + 1G, altta 1G + 1G + 10G.
1. Maliyetler: 10G = 10, 1G = 100.
2. Üst: 10 + 100 = **110**.
3. Alt: 100 + 100 + 10 = 210.
4. Üst yol seçilir, alt yol yedektir.
Maliyet her zaman **çıkış** arayüzünde sayılır. R1'in maliyeti ile R4'ün geri dönüş maliyeti farklı ayarlanmışsa gidiş üstten, dönüş alttan olabilir. Alt yolu özellikle kullanmak istersen maliyetini elle düşürürsün:
$ interface g0/2
$  ip ospf cost 50
### Bir hat kopunca neler olur?
1. R2, hattın düştüğünü ışık kesilince **anında** görür. Araya switch girmişse 40 saniyelik dead süresini bekler, BFD varsa 150 ms.
2. Yeni bir LSA üretir ve komşularına yollar. Onlar da kendi komşularına. Alan içinde herkese milisaniyeler içinde ulaşır.
3. Her router haritayı günceller ve Dijkstra'yı yeniden çalıştırır. Hat sürekli düşüp kalkıyorsa hesap her seferinde biraz geciktirilir, işlemci boğulmasın diye.
4. Değişen rotalar tabloya ve donanıma yazılır.
İyi ayarlanmış ağda bütün bunlar bir saniyenin altındadır. Kullanıcı görüşmesinde küçük bir cızırtı duyar, o kadar.
### Alan bölmek ne zaman gerekir?
Bugünün cihazları tek alanda yüzlerce router'ı rahat taşır. "Kitapta öyle yazıyor" diye 15 router'lık ağı üç alana bölmek, sorun çözmez, sorun ekler. Alanı bölmek için iyi sebepler: router sayısının yüzleri aşması, sürekli düşüp kalkan uzak hatların merkezi etkilemesi veya şubelerin tek özetle duyurulmak istenmesi.
! Kullanıcıların bağlı olduğu arayüzde OSPF konuşmaya gerek yoktur. [[passive-interface]] ile sustur. Ağ yine duyurulur ama oradan sahte komşu eklenemez.
? Kullanıcı VLAN'ında passive-interface neden kullanılır? | Ağ duyurulmaya devam eder ama o yönde komşuluk kurulmaz. Kötü niyetli bir cihaz sahte rota veremez.
? İki router'ın hello süresi 10 ve 30 ise ne olur? | Komşuluk kurulmaz. Süreler aynı olmalıdır.

## İnternete çıkış, yedeklilik ve VPN
### İnternetin yapısı
İnternet tek bir ağ değil, on binlerce bağımsız ağın birleşimidir. Her birine **otonom sistem (AS)** denir ve bir numarası vardır. Bu ağlar yollarını birbirlerine **BGP** ile anlatır. Trafiklerini **internet değişim noktalarında (IXP)** doğrudan değiştirirlerse yol kısalır, gecikme düşer.
### İnternet kimin?
İnternetin sahibi, merkezi, ana bilgisayarı yoktur. On binlerce bağımsız ağın gönüllü anlaşmalarla birbirine bağlanmasından oluşur. Evindeki operatör, daha büyük bir operatörden erişim satın alır, o da kendi büyüklüğündekilerle karşılıklı trafik taşır. Büyük şehirlerde ağların buluştuğu **değişim noktaları** (IXP) vardır. İki operatör aynı değişim noktasındaysa, komşuna gönderdiğin e-posta şehirden hiç çıkmaz. Değillerse trafik başka bir ülkeye gidip döner.
Kıtalar arası trafiğin neredeyse tamamı deniz altındaki fiber kablolardan geçer, uydudan değil. Bir geminin demiri kabloyu kopardığında binlerce kilometre ötedeki ülkede internet yavaşlar.
### Ağ geçidini yedeklemek
Bilgisayara tek ağ geçidi yazılır. O router bozulursa herkes dışarıda kalır. **VRRP** (standart) ve **HSRP** (üreticiye özel) iki router'ı tek sanal IP'nin arkasına koyar. Biri düşerse diğeri aynı adresle devam eder, bilgisayarlarda ayar değişmez.
### Şubeleri bağlamak
| Yöntem | Özelliği
| Kiralık hat / metro Ethernet | Ayrılmış kapasite, pahalı
| MPLS VPN | Operatörün özel ağı üzerinden, kaliteli
| Site-to-site VPN | İnternet üzerinden şifreli tünel, ucuz
| SD-WAN | Birden çok hattı merkezden yönetip uygulamaya göre kullanır
### VPN ne yapar?
VPN, paketi şifreleyip başka bir paketin içine koyar. Aradakiler yalnızca iki uç arasında trafik olduğunu görür. **Site-to-site** iki ağı, **uzaktan erişim** tek bilgisayarı ağa bağlar. Yaygın protokoller **IPsec**, **WireGuard** ve TLS tabanlı çözümlerdir.
### VRRP nasıl çalışır?
Yönetici (master) her saniye 224.0.0.18 adresine duyuru gönderir. Yedekler yaklaşık 3,6 saniye duymazsa önceliği en yüksek olan devralır. Sanal MAC **00:00:5E:00:01:XX**'tir, XX grup numarasıdır. MAC değişmediği için bilgisayarların ARP önbelleği geçerli kalır. İki VLAN için iki farklı yönetici seçilirse iki router da çalışır.
### IPsec'in iki evresi
1. **IKE:** taraflar birbirini doğrular, **Diffie-Hellman** ile ortak anahtar üretir.
2. **ESP:** veri bu anahtarlarla şifrelenir. **Tünel modu** bütün IP paketini, **taşıma modu** yalnızca yükü korur.
Belirli aralıkla yeni anahtar üretilir (**PFS**). Bir anahtar ele geçse bile eski kayıtlar çözülemez. NAT arkasında ESP, UDP 4500 içine alınır.
### MPLS
Pakete kısa bir **etiket** yapıştırılır. Ortadaki router'lar IP tablosuna değil etikete bakar. Bugünkü değeri hızı değil, aynı altyapıda müşterileri ayırmak (**L3VPN**) ve trafiği istenen yola sokmaktır (**trafik mühendisliği**).
### Kurumun internet çıkışını tasarlamak
Tek hat, tek router, tek güvenlik duvarı ile başlayan bir ofis düşün. Adım adım nasıl sağlamlaşır?
1. **İkinci hat.** Farklı operatör, mümkünse farklı teknoloji: fiber ve mobil. İki hat aynı kanaldan girmesin.
2. **İkinci cihaz.** İki güvenlik duvarı aktif-yedek çalışır, oturum tablolarını eşler. Biri ölünce kullanıcı fark etmez.
3. **Sanal ağ geçidi.** Bilgisayarlar tek adres bilir, arkasındaki cihaz değişse de ayar değişmez.
4. **Kendi adresin ve BGP.** Dışarıya hizmet veriyorsan, operatör değişse de adresin değişmesin diye.
Her adım maliyeti artırır. Karar, "bir saat internetsizlik bize kaça mal olur?" sorusunun cevabına göre verilir. Küçük bir büro için birinci adım yeter. Çevrim içi satış yapan kurum için dördü de gerekir.
### İki hattı aynı anda kullanmak
İkinci hattı yalnızca arıza için bekletmek israf gibi görünür. İkisini de kullanırken şu tuzağa dikkat: her operatör sana farklı genel IP verir. Bir kullanıcının banka oturumu A hattından başlayıp B hattından devam ederse banka, adres değiştiği için oturumu kapatır. Bu yüzden dağıtım paket başına değil, **oturum veya kullanıcı başına** yapılır.
### VPN'i elle düşünmek
VPN'i zarf içinde zarf gibi düşün. Şubedeki 10.2.0.15, merkezdeki 10.1.0.20'ye mektup yazar. Şube cihazı mektubu kilitli bir kutuya koyar, üstüne kendi genel adresi ile merkezin genel adresini yazar. Yolda herkes kutuyu görür, içindekini göremez. Merkez kutuyu açar ve mektubu 10.1.0.20'ye verir.
| | IPsec | TLS tabanlı | WireGuard
| Yaygın kullanım | Şube – merkez | Uzaktan çalışan | İkisi de
| Port | UDP 500, 4500 | TCP / UDP 443 | UDP, seçilebilir
| Kurulum | Ayrıntılı | Orta | Kısa
| Engellenmesi | Kolay | Zor, web gibi görünür | Orta
### Site-to-site kurulmuyorsa
İki uçta aynı olması gerekenler: ön paylaşımlı anahtar, şifreleme ve özet yöntemi, Diffie-Hellman grubu, anahtar ömrü. **Trafik seçicileri** ise birbirinin aynadaki yansıması olmalıdır: bir uçta "10.2.0.0/16'dan 10.1.0.0/16'ya" yazıyorsa öbür uçta tersi. Kayıtlarda:
- "no proposal chosen": şifreleme yöntemleri uyuşmuyor.
- "authentication failed": anahtar veya kimlik yanlış.
- Tünel kuruluyor ama veri geçmiyor: seçiciler, NAT muafiyeti veya güvenlik kuralı.
Üçüncüsü en sık olanıdır. İnternete çıkış için yazılan NAT kuralı, tünele girmesi gereken trafiği de çevirir. VPN trafiği için **NAT muafiyeti** yazılmalıdır.
### Bölünmüş tünel
Uzaktan çalışanın bütün trafiği merkeze mi gitsin, yalnızca kurum adresleri mi? Hepsi giderse denetim tam olur ama merkezin hattı görüntülü görüşmelerle dolar. **Bölünmüş tünelde** yalnızca kurum trafiği VPN'den geçer, gerisi doğrudan internete çıkar. Çoğu kurum ikincisini, uç cihazda ek güvenlik yazılımıyla birlikte seçer.
! İki şubenin iç ağı aynı aralıktaysa (ikisi de 192.168.1.0/24) VPN kurulsa bile yönlendirme çalışmaz. Yeni kurulumda herkesin kullandığı 192.168.1.0 yerine farklı bir aralık seç.
? İki hattı paket paket dağıtmak neden sorun çıkarır? | Aynı oturum iki farklı genel IP'den görünür, sunucular oturumu keser. Ayrıca paketlerin sırası bozulur.
? VPN tüneli "up" ama ping gitmiyor. İlk üç şüphelin? | Trafik seçicileri, NAT muafiyeti ve güvenlik duvarı kuralı.

## Yönlendirme algoritmaları
Ağ bir **ağırlıklı çizgedir** (graf): router'lar düğüm, hatlar kenar, maliyetler ağırlıktır. Soru, iki düğüm arasındaki en ucuz yoldur. İki aile çözüm vardır.
### Dijkstra'yı elle, tablo ile
Şu ağı düşün: A–B 7, A–C 3, C–B 1, C–D 8, B–D 2, B–E 6, D–E 1. A'dan hesaplayalım. Her satırda yeni kesinleşen düğüm yazılır.
| Adım | Kesinleşen | B | C | D | E
| 0 | A | 7 (A) | **3 (A)** | ∞ | ∞
| 1 | C | **4 (C)** | – | 11 (C) | ∞
| 2 | B | – | – | **6 (B)** | 10 (B)
| 3 | D | – | – | – | **7 (D)**
| 4 | E | – | – | – | –
Parantez içi, oraya hangi düğümden gelindiğidir. Yolu bulmak için tersten git: E'ye D'den, D'ye B'den, B'ye C'den, C'ye A'dan gelindi. Yol **A – C – B – D – E**, maliyet 7.
Doğrudan A–B hattı 7 olduğu hâlde C üzerinden 4'e gidildiğine dikkat et. Router için "kısa yol" en az adım değil, **en az toplam maliyettir**. A'nın tablosuna yolun tamamı değil, yalnızca ilk adımı yazılır: B, D ve E için sonraki adım **C**'dir.
### Dijkstra: bağlantı durumu
Her düğüm bütün haritayı bilir ve kendini kök alıp hesaplar. OSPF ve IS-IS bunu kullanır.
{{dijkstra}}
1. Kendine 0, diğerlerine sonsuz yaz.
2. Kesinleşmemişlerin en küçüğünü seç, kesinleştir.
3. Komşularını o düğüm üzerinden yeniden hesapla, küçükse güncelle.
4. Hepsi bitene kadar 2'ye dön.
Basit dizide O(V²), öncelik kuyruğuyla O(E log V) sürer. **Negatif maliyetle çalışmaz**, çünkü kesinleşen düğüme sonradan daha ucuz yol çıkabilir.
### Bellman-Ford: uzaklık vektörü
Düğüm haritayı bilmez, yalnızca komşularının uzaklıklarını duyar:
= D(x → y) = min { c(x, v) + D(v → y) }
v, x'in komşularıdır. "Komşum hedefe 5 uzakta, ben komşuma 2, o hâlde ben 7." RIP böyle çalışır.
### Sonsuza sayma sorunu
A – B – C dizilsin, her hat 1. C kopsun. B'nin yolu gitti ama A hâlâ "C'ye 2 uzaktayım" diyor. B buna inanıp 3 yazar. A bunu duyup 4 yazar. Böyle sürer. Çareler:
- **Üst sınır:** RIP'te 16 sonsuzdur.
- **Split horizon:** yolu öğrendiğin yöne geri duyurma.
- **Poison reverse:** o yöne "sonsuz" diye duyur.
- **Hold-down:** kopan yol için bir süre yeni haber kabul etme.
Üç düğümlü döngülerde split horizon da yetmez. BGP'nin bütün yolu (AS dizisini) taşıması bu sorunu kökten çözer.
### Karşılaştırma
| Özellik | Bağlantı durumu | Uzaklık vektörü
| Bilgi | Bütün harita | Komşunun söylediği
| Mesaj | Herkese, yalnızca kendi hatları | Komşuya, bütün tablo
| Yakınsama | Hızlı | Yavaş, döngü riski
| İşlemci ve bellek | Çok | Az
| Hatalı router | Yalnızca kendi hattını yanlış bildirir | Yanlışı ağa yayılır
### Merkezi hesap
SDN denetleyicisi ve MPLS trafik mühendisliği, en kısa yolun ötesinde kısıtlı problemler çözer: "en az 2 Gbps boş, gecikmesi 20 ms'den az yol". Buna **CSPF** denir.
### Bellman-Ford'u elle
Aynı ağda her düğüm başta yalnızca komşularını bilsin. Komşular tablolarını paylaştıkça A'nın tablosu şöyle değişir:
| Tur | B | C | D | E
| 1 | 7 | 3 | ∞ | ∞
| 2 | min(7, 3 + 1) = 4 | 3 | min(7 + 2, 3 + 8) = 9 | 7 + 6 = 13
| 3 | 4 | 3 | min(4 + 2, 9) = 6 | min(4 + 6, 9 + 1) = 10
| 4 | 4 | 3 | 6 | 6 + 1 = 7
Dört turda aynı sonuca ulaştı. Dijkstra bütün haritayı görüp tek seferde hesapladı. Bellman-Ford haritayı hiç görmeden, komşu söylentileriyle aynı yere vardı ama **tur sayısı kadar** beklemesi gerekti. En uzun yol n − 1 adım olabileceği için en fazla n − 1 tur gerekir.
### Karmaşıklık ne anlatır?
1000 router ve 3000 hat olan bir ağda basit Dijkstra yaklaşık 1000² = 1 milyon işlem yapar. Öncelik kuyruğuyla 3000 × log₂(1000) = yaklaşık 30.000 işleme iner. Modern işlemci bunu bir milisaniyenin altında bitirir. Yani bugün darboğaz hesap değil, değişikliğin **duyurulması** ve yeni rotaların **donanıma yazılmasıdır**.
### Hangi ölçü, hangi yol?
Aynı ağda farklı ölçütler farklı yollar seçer. Adım sayısına bakan RIP, 64 kbps'lik tek adımlı hattı, 10 Gbps'lik iki adımlı yola tercih eder. OSPF hıza bakar ama dolulukla ilgilenmez. Dolu bir 10G hattı, boş bir 1G hattına tercih eder.
Peki neden doluluğa göre karar verilmiyor? 1970'lerde denendi. Trafik boş hatta kayınca o hat doldu, diğeri boşaldı, trafik geri döndü, ağ sürekli **salındı**. Bu yüzden yönlendirme protokolleri sabit maliyet kullanır, doluluğa göre ayarlama üstteki trafik mühendisliği katmanına bırakılır.
### Kapsayan ağaç ile kısa yol ağacı aynı şey mi?
Hayır. STP'nin kurduğu ağaç, köke göre hesaplanan tek ağaçtır ve herkes onu kullanır. OSPF'te ise **her router kendi ağacını** çıkarır, kökünde kendisi vardır. Bu yüzden 3. katmanda bütün hatlar kullanılabilirken 2. katmanda bazıları beklemek zorundadır.
? Yukarıdaki ağda A–C hattının maliyeti 9 olursa B'ye en kısa yol ne olur? | Doğrudan A–B, maliyet 7. C üzerinden 10 olur.
? RIP neden yavaş hattı seçebilir? | Yalnızca adım sayısını sayar, hattın hızını bilmez.

## BGP: internetin yönlendirmesi
İnternet, 75.000'den fazla **otonom sistemin** birleşimidir. Aralarında tek bir protokol konuşulur: **BGP**. Amacı en kısa yolu değil, **politikaya uyan** yolu bulmaktır. Kimin kime para ödediği, kaç adım olduğundan önemlidir.
### Haritada kısa yol değil, anlaşma
Bir kargo şirketi paketi komşu şehre göndermek için bazen üç şehir dolaştırır, çünkü anlaşmalı olduğu depo oradadır. BGP'nin mantığı da budur. Ağlar birbirine "bana şu adresler için trafik verebilirsin" der. Karşı taraf, kime para ödediğine ve kimden kazandığına bakarak karar verir. İki komşu bina arasındaki trafiğin başka ülkeye gidip gelmesi teknik bir hata değil, çoğu zaman ticari bir sonuçtur.
Tercih sırası neredeyse evrenseldir: önce **müşteriden** gelen yol (para kazandırır), sonra **eşten** gelen (bedava), en son **sağlayıcıdan** gelen (para ödetir). Bu sıra LOCAL_PREF değeriyle uygulanır, örneğin 200, 150, 100.
### Temel işleyiş
Komşular TCP 179 üzerinden elle tanımlanır. Tablolar bir kez aktarılır, sonra yalnızca değişiklikler gönderilir. Her duyuruda önek ve özellikleri bulunur. En önemlisi **AS_PATH**: geçilen AS'lerin listesi. Bir AS kendi numarasını listede görürse duyuruyu reddeder, döngü böyle önlenir.
**eBGP** farklı AS'ler, **iBGP** aynı AS içindedir. iBGP'den öğrenilen başka iBGP komşusuna aktarılmaz. Bu yüzden içeride ya herkes herkese bağlanır (n × (n − 1) / 2) ya da **route reflector** kullanılır.
### Yol seçimi
Aynı önek için sırayla bakılır, ilk fark kazandırır:
| Sıra | Ölçüt | Tercih
| 1 | Weight (üreticiye özel, yerel) | Büyük
| 2 | LOCAL_PREF | Büyük
| 3 | Kendi ürettiğin | Evet
| 4 | AS_PATH uzunluğu | Kısa
| 5 | ORIGIN | IGP < EGP < ?
| 6 | MED | Küçük
| 7 | eBGP, iBGP'den önce | eBGP
| 8 | Sonraki adıma IGP maliyeti | Küçük
| 9 | Router kimliği | Küçük
**Giden** trafiği LOCAL_PREF ile yönetirsin, karar senindir. **Gelen** trafik başkalarının kararıdır, yalnızca etkileyebilirsin: AS_PATH'i uzatmak (prepend), MED, daha ayrıntılı önek duyurmak veya operatörün **community** etiketleri.
### İş ilişkileri
- **Transit:** operatöre para ödersin, sana bütün interneti taşır.
- **Peering:** iki ağ birbirinin müşterilerine karşılıklı, çoğunlukla ücretsiz ulaşır. IXP'lerde yapılır.
Kural: müşteriden öğrendiğini herkese duyur, eş (peer) veya sağlayıcıdan öğrendiğini **yalnızca müşterine** duyur. Tersini yapmak **rota sızıntısıdır**, iki devin trafiğini küçük bir ağa akıtabilir.
### Güvenlik
BGP duyuruyu varsayılan olarak doğrulamaz. 2008'de bir operatör büyük bir video sitesini yalnızca kendi ülkesinde kapatmak için 208.65.153.0/24 duyurdu. Bu önek sitenin /22'sinden daha ayrıntılı olduğundan dünya trafiği iki saat oraya aktı. Önlemler:
- **RPKI:** adresin sahibi "bu öneki yalnızca şu AS duyurabilir" diye imzalar (**ROA**). Geçersiz duyurular reddedilir.
- **Önek süzgeci ve azami önek sınırı.**
- **MANRS** kuralları.
$ router bgp 64500
$  neighbor 203.0.113.1 remote-as 64496
$  network 198.51.100.0 mask 255.255.255.0
$ show ip bgp summary
Komşuda durum **Established** olmalıdır. Active yazması çalıştığı değil, bağlanmaya çalıştığı anlamına gelir.
### Çözümlü örnek: yol seçimi
198.51.100.0/24 için üç duyuru geldi:
| | LOCAL_PREF | AS_PATH | MED
| Yol 1 | 100 | 64501 64510 | 0
| Yol 2 | 150 | 64502 64503 64504 64510 | 50
| Yol 3 | 150 | 64505 64506 64510 | 100
1. LOCAL_PREF: 150 olanlar kalır, Yol 1 elenir. En kısa AS yolu onda olduğu hâlde elendi, çünkü ölçütler sırayla uygulanır.
2. AS_PATH: Yol 3'te 3, Yol 2'de 4 ağ var. **Yol 3 kazanır**.
3. MED'e bakılmaz, karar verilmiştir.
### İki operatörlü kurum
Kurumun kendi AS numarası ve /24'ü var, iki operatöre bağlı.
- **Giden trafik** için A'yı tercih etmek: A'dan gelen rotalara LOCAL_PREF 200 ver. Karar senindir ve hemen işler.
- **Gelen trafik** için A'yı tercih ettirmek: B'ye duyururken kendi AS numaranı birkaç kez tekrarla (**prepend**). B üzerinden gelen yol uzun görünür. Bu yalnızca bir ricadır, karşı ağın LOCAL_PREF ayarı ricanı geçersiz kılabilir.
- **Kesin çözüm:** adres bloğunu ikiye bölüp her yarısını bir operatörden daha ayrıntılı duyurmak. En uzun önek kuralı her zaman kazanır. Ancak /24'ten uzun önekler internette kabul edilmez, bunun için elinde en az /23 olmalıdır.
### Bir önekin dünyaya yayılması
Yeni /24'ünü duyurduğunda komşun onu alır, kendi numarasını ekler ve kendi komşularına geçirir. Bir iki dakika içinde dünyanın neredeyse tamamı öğrenir. Geri çekmek daha yavaştır. Router'lar ölü yolun yerine daha uzun yollar dener, hepsi tükenene kadar dakikalar geçebilir. Buna **yol avı** (path hunting) denir.
### Yanlış duyuru günlüğü
Tarihte birçok büyük kesinti, tek bir yanlış BGP satırından çıktı. Ortak kalıplar şunlardır:
- **Ele geçirme:** başkasının önekini duyurmak. Bazen hata, bazen kasıt.
- **Sızıntı:** bir sağlayıcıdan öğrendiğini diğerine duyurup iki devin arasına girmek.
- **Kendini silmek:** bakım sırasında yanlış komutla kendi öneklerini geri çekmek. DNS sunucuları da o öneklerin içindeyse, şirketin adı bile çözülemez olur. Bilgi işlem çalışanları kendi sistemlerine uzaktan giremediği için binaya gitmek zorunda kalır.
Üçüncüsünden çıkan ders ağ dünyasında çok konuşulur: yönetim erişimini, yönettiğin ağın **dışında** da tut. Mobil hatlı bir konsol sunucusu bu yüzden alınır.
### Komşulukta güvenlik ayarları
Bir operatörle ilk komşuluğu kurarken şunlar yazılmadan hat açılmaz: yalnızca kendi öneklerini duyuran çıkış süzgeci, özel ve ayrılmış adresleri reddeden giriş süzgeci, azami önek sınırı, komşuluk parolası ve adresin için **ROA** kaydı. Bu beş satırın yokluğu, seni bir sonraki haberin konusu yapabilir.
! Gerçek dünyadaki tabloyu görmek için operatörlerin **looking glass** sayfalarını ve RIPEstat'ı kullan. Kendi operatörünün AS yolunu izlemek konuyu oturtur.
? LOCAL_PREF 100 ve kısa AS yolu mu, LOCAL_PREF 200 ve uzun AS yolu mu kazanır? | İkincisi. LOCAL_PREF önce bakılan ölçüttür.
? Yönetim erişimini neden ağın dışında da tutmak gerekir? | Yanlış bir değişiklik ağı düşürürse cihazlara başka yoldan ulaşabilmek için.

# hizmet | Hizmetler ve arıza giderme

## DHCP
Her cihaza elle IP yazmak hem zaman alır hem çakışma çıkarır. **DHCP** adresi, maskeyi, ağ geçidini ve DNS'i otomatik dağıtır. Dört adımın baş harfleri **DORA**'dır.
{{dhcp}}
### DHCP'siz bir pazartesi
200 kişilik bir ofiste DHCP olmadığını düşün. Her bilgisayara elle adres, maske, ağ geçidi ve iki DNS adresi yazman gerekir. Bir yerde 7 yerine 1 yazarsan iki bilgisayar çakışır. DNS sunucusu değişince 200 masayı tek tek dolaşırsın. Dizüstüyle eve giden çalışan evde internete giremez, çünkü adresi ofise göredir. DHCP bütün bunları tek bir merkezden, saniyeler içinde yapar.
### Kira süresi
Adres kalıcı değildir, **kiralanır**. Sürenin yarısında istemci yenilemek ister. Misafir Wi-Fi'da süreyi kısa tut, yoksa giden cihazların adresleri havuzu doldurur.
### Rezervasyon ve hariç tutma
- **Rezervasyon:** belirli bir MAC adresine hep aynı IP verilir. Yazıcı ve sunucu için idealdir.
- **Hariç tutma:** elle verdiğin adresleri havuzdan çıkarırsın, çakışma olmaz.
### Sunucu başka ağdaysa
İlk istek yayındır ve router yayını geçirmez. Router'da **DHCP relay** açılır, istek sunucuya unicast olarak taşınır:
$ interface vlan 10
$  ip helper-address 192.168.99.5
### Router'da DHCP
$ ip dhcp excluded-address 192.168.10.1 192.168.10.20
$ ip dhcp pool PERSONEL
$  network 192.168.10.0 255.255.255.0
$  default-router 192.168.10.1
$  dns-server 192.168.99.5
### Yenilemek
$ ipconfig /release
$ ipconfig /renew
### Zamanlayıcılar
İstemci kiranın **%50**'sinde (T1) sunucusuna unicast ile yenileme ister. Yanıt gelmezse **%87,5**'te (T2) yayınla herhangi bir sunucuya sorar. Süre dolunca adresi bırakır. 8 saatlik kirada sunucu 09.00'da bozulsa bile kullanıcıların büyük kısmı en az 4 saat etkilenmez.
### Seçenekler
| No | Seçenek
| 1 | Alt ağ maskesi
| 3 | Ağ geçidi
| 6 | DNS sunucusu
| 15 | Alan adı
| 51 | Kira süresi
| 43 / 60 | Üreticiye özel (erişim noktasına denetleyici adresi)
| 66 / 67 | Ağdan açılış (PXE) sunucusu ve dosyası
| 82 | Relay bilgisi: istek hangi switch'in hangi portundan geldi
### Relay doğru havuzu nasıl seçtirir?
Relay, isteğin geldiği arayüzün adresini **giaddr** alanına yazar. Sunucu bu adresin bulunduğu havuzdan IP verir. giaddr yanlışsa kullanıcı başka ağın adresini alır.
### Yedeklilik
İki sunucu kurulacaksa havuz ya bölünür (80/20 kuralı) ya da **failover** ile eşlenir. Aynı havuzu iki bağımsız sunucuya vermek çakışma üretir.
### Dört mesajın neden dört olduğu
Discover ve Offer neden yetmiyor? Ağda iki DHCP sunucusu olabilir, ikisi de teklif yollar. İstemci birini seçer ve **Request** mesajını yayınla gönderir. Mesajda hangi sunucuyu seçtiği yazar. Seçilmeyen sunucu bunu duyar ve ayırdığı adresi havuza geri koyar. Son mesaj **Ack** ise "tamam, kayda geçti" demektir. Sunucu o arada adresi başkasına verdiyse Ack yerine **Nak** yollar ve istemci baştan başlar.
Bilgisayar yeniden açıldığında genellikle dört değil **iki** mesaj görürsün. Eski adresini hatırlar, doğrudan Request yollar: "Hâlâ 192.168.10.25 olabilir miyim?"
### Havuz hesabı
192.168.10.0/24 ağında .1 ağ geçidi, .2 – .20 sabit cihazlar için ayrıldı. Havuz .21 – .254, yani **234 adres**. Aynı anda en fazla 150 cihaz bağlı oluyor ama gün boyu 400 farklı cihaz gelip gidiyor.
1. Kira 24 saat ise gün sonunda 400 adres gerekir. Havuz öğleden sonra dolar.
2. Kira 2 saat ise, bir anda bağlı 150 cihaz ve son iki saatte ayrılanlar yer tutar. Saatte 50 kişi ayrılıyorsa 150 + 100 = **250**. Hâlâ sınırda.
3. Kira 1 saat ise 150 + 50 = **200**. Sığar.
Kısa kiranın bedeli, sunucuya daha çok istek gelmesidir. 200 cihaz yarım saatte bir yenilerse saniyede 0,1 istek eder, önemsizdir.
### Havuz doldu, ne görülür?
Yeni gelenler 169.254 ile başlayan adres alır. Eskiler çalışmaya devam eder. Bu yüzden şikâyet "bazılarında internet yok" şeklinde gelir ve kafa karıştırır. Kontrol:
$ show ip dhcp pool
$ show ip dhcp binding
$ show ip dhcp conflict
Son komut önemlidir. Sunucu, vermeden önce adrese ping atar. Yanıt gelirse o adresi **çakışma** listesine koyar ve bir daha vermez. Elle girilmiş IP'ler çoğaldıkça liste uzar, havuz sessizce küçülür.
### Sahte sunucu vakası
Bir çalışan evden getirdiği modemi masasındaki prize taktı. Modemin DHCP sunucusu açık. Asıl sunucu 3 ms'de, modem 1 ms'de yanıt veriyor. Yeni açılan her bilgisayar modemin verdiği 192.168.0.x adresini alıyor ve kurum sistemlerine ulaşamıyor.
1. Etkilenen bilgisayarda [[ipconfig /all]] yazılır. **DHCP Sunucusu** satırında 192.168.0.1 görülür.
2. [[arp -a]] ile bu adresin MAC'i bulunur.
3. Switch'te MAC aranır, port bulunur ve kapatılır.
4. Kalıcı çözüm olarak **DHCP snooping** açılır: yalnızca asıl sunucunun bulunduğu port güvenilir sayılır.
### Rezervasyon mu, sabit adres mi?
Yazıcıya sabit adresi iki yerde verebilirsin: cihazın kendisinde veya DHCP'de MAC'e bağlı rezervasyonla. İkincisi daha iyidir. Adres planı tek yerde toplanır, DNS veya ağ geçidi değişince cihaza gitmen gerekmez. Sunucular ve ağ cihazları istisnadır: onların adresi, DHCP çalışmasa bile var olmalıdır.
! Kullanıcıların bir kısmı internete çıkamıyor ve ağ geçitleri yanlış görünüyorsa ağda ikinci bir DHCP sunucusu olabilir. Çoğunlukla birinin getirdiği ev modemidir. Switch'te **DHCP snooping** bunu engeller.
? İstemci neden Request mesajını yayınla yollar? | Teklifi kabul edilmeyen diğer sunucular da duysun ve adreslerini geri alsın diye.
? Bazı kullanıcılarda 169.254 adresi var, bazıları çalışıyor. İlk şüphen? | DHCP havuzunun dolması veya o kullanıcıların sunucuya ulaşamaması.

## DNS
İnsanlar isim, cihazlar IP kullanır. **DNS** ikisini birbirine çeviren, dünyaya dağılmış bir sistemdir. Tek bir sunucu her şeyi bilmez, sorular sırayla doğru yere yönlendirilir.
{{dns}}
### Telefon rehberinin evrimi
İnternetin ilk yıllarında bütün isimler tek bir dosyadaydı. Yeni bir bilgisayar eklenince bir kuruma telefon edilir, dosya güncellenir, herkes geceleyin yeni kopyayı indirirdi. Bilgisayar sayısı birkaç yüzü geçince bu düzen çöktü. 1983'te tasarlanan **DNS** işi dağıttı: herkes kendi alanının rehberini tutsun, bir üstteki yalnızca "o alanı kim biliyor" bilgisini versin. Bugün dünyada yüz milyonlarca alan adı vardır ve hiçbir yerde tam listesi bulunmaz.
Bilgisayarında o eski dosyanın torunu hâlâ durur: **hosts** dosyası. DNS'ten önce ona bakılır. Test ederken işe yarar, unutulunca aylar sonra "bu site yalnızca bende açılmıyor" bilmecesine dönüşür.
### Kayıt türleri
| Kayıt | Görevi
| A | İsimden IPv4 adresine
| AAAA | İsimden IPv6 adresine
| CNAME | Bir ismi başka isme yönlendirir
| MX | Alan adının e-posta sunucusu
| PTR | IP'den isme, ters sorgu
| NS | Alan adından sorumlu sunucular
| TXT | Metin. Doğrulama ve SPF gibi e-posta kuralları
### TTL ve önbellek
Her kaydın saniye cinsinden bir **TTL** değeri vardır. O süre boyunca yanıt önbellekte tutulur. IP değiştireceğin gün TTL'i düşürmek için geçtir, birkaç gün önceden düşür.
### Sorgulamak
$ nslookup ornek.com
$ dig ornek.com MX
$ ipconfig /flushdns
[[nslookup ornek.com 1.1.1.1]] yazarsan soruyu doğrudan o sunucuya sorarsın. Kendi DNS sunucunda yanıt yok, 1.1.1.1'de varsa sorun kendi sunucundadır.
### Özyinelemeli ve yinelemeli sorgu
Bilgisayarın DNS sunucusuna "cevabı bul getir" der: **özyinelemeli**. Sunucu ise kök ve diğerlerine sorarken "bilmiyorsan kime sorayım?" der: **yinelemeli**. İnternete açık özyinelemeli sunucu bırakmak tehlikelidir: 60 baytlık sahte kaynaklı sorguya 3000 baytlık yanıt döner ve kurban **50 kat** büyütülmüş trafikle vurulur (**yansıtma saldırısı**).
### Bölge ve yetki devri
.tr bölgesi ornek.com.tr için NS kaydı tutar. Ad sunucusunun adı aynı alanın içindeyse (ns1.ornek.com.tr) onun IP'si de üst bölgede bulunmalıdır, yoksa sonsuz döngü olur. Buna **glue** kaydı denir. **SOA** kaydındaki seri numarası artmazsa ikincil sunucular değişikliği almaz. Kayıt güncelledim ama görünmüyor sorununun sık sebebi budur.
### Boyut ve taşıma
Klasik UDP yanıtı 512 baytla sınırlıydı. **EDNS** bunu büyütür, pratikte 1232 bayt önerilir. Sığmazsa **TC** biti kurulur ve istemci TCP 53 ile yeniden sorar. Güvenlik duvarında TCP 53'ü kapatmak bu yüzden büyük yanıtları bozar.
### Güvenlik ve gizlilik
- **DNSSEC:** kayıtlar imzalanır, sahte yanıt fark edilir. Gizlilik sağlamaz.
- **DoT (853) ve DoH (443):** sorguyu şifreler. İçeriğin doğruluğunu değil, yolu korur.
### İsim sağdan sola okunur
[[www.fen.ornek.edu.tr]] adını çözerken sıra şudur: önce **kök** (sondaki görünmez nokta), sonra **tr**, **edu**, **ornek**, **fen**, en son **www**. Her adımda bir üst sunucu, bir alttakinin adresini verir. Sekiz yüz milyon alan adı olsa bile en fazla beş altı soru sorulur. Üstelik çözümleyici aradaki cevapları sakladığı için ikinci sorguda doğrudan "ornek" sunucusuna gider.
### Bir alan adını kurmak
ornek.com alan adını aldın. Web siten 203.0.113.10'da, e-postan başka bir hizmette olsun:
| Ad | Tür | Değer | Açıklama
| ornek.com | A | 203.0.113.10 | Site
| ornek.com | AAAA | 2001:db8::10 | Sitenin IPv6'sı
| www | CNAME | ornek.com | Aynı yere işaret eder
| ornek.com | MX | 10 posta.ornek.net | E-posta sunucusu
| ornek.com | TXT | v=spf1 include:ornek.net -all | Kimler bu adla posta atabilir
| ornek.com | CAA | 0 issue "ca.ornek" | Hangi kurum sertifika verebilir
İki kural çok can yakar. **CNAME**, başka kaydı olan bir ada konamaz. Bu yüzden ornek.com'un kendisine CNAME yazılmaz, www'ye yazılır. **MX** kaydının değeri IP olamaz, bir ad olmalıdır.
### Taşınırken TTL oyunu
Siteni yeni sunucuya taşıyacaksın ve TTL 86.400 (bir gün). Kaydı değiştirdiğinde bazı ziyaretçiler bir gün boyunca eski sunucuya gider. Doğru sıra:
1. Taşımadan **en az bir gün önce** TTL'i 300 yap.
2. Bir gün bekle, eski değer önbelleklerden silinsin.
3. Adresi değiştir. Artık herkes en geç 5 dakikada yenisini öğrenir.
4. Bir iki gün eski sunucuyu açık tut, gelen kalmadığını gör.
5. Her şey yolundaysa TTL'i yeniden yükselt.
Birinci adımı unutanlar "DNS yayılıyor, bekliyoruz" der. Yayılma diye bir şey yoktur, eski kaydın süresinin dolması beklenir.
### Sorun ayıklama
$ nslookup www.ornek.com
$ dig www.ornek.com +trace
$ dig @ns1.ornek.com www.ornek.com
İkinci komut kökten başlayıp zinciri gösterir, hangi halkada koptuğunu görürsün. Üçüncüsü yetkili sunucuya doğrudan sorar. Yetkili doğru, senin çözümleyicin yanlış söylüyorsa önbellektir. Yetkili de yanlışsa kayıt yanlıştır.
| Yanıt | Anlamı
| NOERROR, cevap var | Sorun yok
| NOERROR, cevap boş | Ad var ama o türde kayıt yok
| NXDOMAIN | Böyle bir ad yok
| SERVFAIL | Sunucu cevabı üretemedi, çoğunlukla DNSSEC veya ulaşılamayan yetkili sunucu
| REFUSED | Bu sunucu sana yanıt vermek istemiyor
### İç ve dış DNS
Kurumlarda aynı ad içeriden ve dışarıdan farklı cevap verebilir. İçerideki kullanıcı intranet.ornek.com için 10.1.0.20, dışarıdaki ise 203.0.113.12 alır. Buna **bölünmüş DNS** denir. VPN ile bağlanan kullanıcı dış DNS'i kullanmaya devam ederse iç adları bulamaz. "VPN bağlı ama intranet açılmıyor" şikâyetinin birinci sebebi budur.
! 8.8.8.8'e ping gidiyor ama siteler açılmıyorsa sorun neredeyse her zaman DNS'tir. Active Directory'ye bağlı bilgisayarda ise DNS olarak dış adres yazma, bilgisayar etki alanını bulamaz.
? Alan adının kendisine (ornek.com) neden CNAME yazılmaz? | Orada zaten NS ve SOA gibi kayıtlar vardır. CNAME başka kayıtla birlikte bulunamaz.
? Sorgu NXDOMAIN dönüyor. Sunucu mu kapalı? | Hayır. Sunucu yanıt veriyor ve böyle bir adın olmadığını söylüyor.

## Wi-Fi
Kablosuz ağda hava ortaktır. Aynı kanaldaki cihazlar sırayla konuşur. Bu yüzden Wi-Fi'da yalnızca sinyal gücü değil, **kanalın ne kadar dolu olduğu** da önemlidir.
[foto:router|Kablosuz router’ın arkası. Sarı portlar Ethernet, soldaki siyah port DSL girişidir.]
{{wifi}}
### Havayı paylaşmak
Kablolu ağda her bilgisayarın kendi yolu vardır. Kablosuzda ise herkes **aynı havayı** kullanır ve aynı anda yalnızca biri konuşabilir. Bir erişim noktasına 30 kişi bağlıysa, 30 kişi tek mikrofonu elden ele dolaştırıyor demektir. Kutunun üstünde yazan 1200 Mbps, mikrofon tek kişideyken, erişim noktasının dibinde, ideal koşulda elde edilebilecek toplamdır.
Bu yüzden Wi-Fi tasarımında asıl kaynak hız değil, **hava süresidir**. Uzaktaki yavaş bir telefon aynı veriyi göndermek için yakındaki dizüstünden 10 kat uzun süre konuşur. O konuşurken herkes bekler.
### Bantlar
| Bant | Artısı | Eksisi
| 2,4 GHz | Uzağa gider, duvarı daha iyi geçer | Dar ve kalabalık, Bluetooth ve mikrodalga da burada
| 5 GHz | Hızlı, çok kanal var | Menzili daha kısa
| 6 GHz | Çok geniş ve boş | Yeni cihaz ister, menzili en kısa
### Standartlar
| Ad | Standart | Bant
| Wi-Fi 4 | 802.11n | 2,4 ve 5 GHz
| Wi-Fi 5 | 802.11ac | 5 GHz
| Wi-Fi 6 / 6E | 802.11ax | 2,4 ve 5 GHz / ayrıca 6 GHz
| Wi-Fi 7 | 802.11be | 2,4, 5 ve 6 GHz
### Sinyali okumak
Sinyal **dBm** ile ölçülür, sıfıra yakın olan iyidir. −50 çok iyi, −67 ses görüşmesi için yaygın alt hedef, −80 sorunludur. Gürültüyle aradaki fark (**SNR**) en az 20–25 dB olmalıdır.
### Güvenlik
WEP ve WPA kırılmıştır, kullanma. En az **WPA2 (AES)**, mümkünse **WPA3** seç. Kurumda herkese tek parola yerine kullanıcı bazlı **802.1X** kullanılır. Misafir ağını ayrı VLAN'a koy.
### Serbest uzay kaybı
= FSPL (dB) = 20 log₁₀(d) + 20 log₁₀(f) + 32,44
d kilometre, f megahertz. 10 metrede 2,4 GHz için **60 dB**, 5 GHz için **66 dB**. Aynı mesafede 5 GHz yaklaşık 6 dB, yani dört kat daha zayıf gelir. Mesafe iki katına çıkınca 6 dB kaybedilir. Beton duvar ayrıca 10–15 dB, alçıpan 3 dB yer.
### Kapasite planı
Kapsama yetmez, **hava süresi** hesaplanır. 100 kişilik sınıf, kişi başı 3 Mbps: 300 Mbps. 20 MHz kanalda gerçekçi toplam 100–120 Mbps alınır, yani **3 erişim noktası**, üç ayrı kanal gerekir. Yoğun yerde kanal genişletmek değil **daraltmak** doğrudur: 80 MHz'te 5 GHz'de az sayıda, 20 MHz'te 20'den fazla ayrı kanal vardır.
Yavaş cihaz havayı uzun süre işgal eder ve herkesi yavaşlatır. Bu yüzden 1, 2, 5,5 ve 11 Mbps gibi eski hızlar kapatılır.
### Dolaşım (roaming)
Hangi erişim noktasına geçeceğine **istemci** karar verir. **802.11k** komşu listesini verir, **802.11v** yönlendirir, **802.11r** yeniden doğrulamayı 50 ms'nin altına indirir. Ses için üçü birlikte açılır.
### Wi-Fi 6 ne getirdi?
**OFDMA** kanalı küçük parçalara bölüp aynı anda birçok cihaza verir. Kazancı tek cihazın hızında değil, kalabalıktaki gecikmededir. **MU-MIMO** aynı anda farklı yönlere yayın yapar. **TWT** cihaza uyanma saati verir, pil ömrü uzar.
### WPA3 neyi düzeltti?
WPA2'de el sıkışmayı yakalayan kişi parolayı çevrimdışı deneyebilirdi. WPA3'ün **SAE** yöntemi her denemede ağla konuşmayı zorunlu kılar.
### Çözümlü örnek: hava süresi
Kanalda iki cihaz var. A 400 Mbps, B 20 Mbps bağlantı hızında. İkisi de sırayla 1 MB (8 Mbit) gönderiyor.
1. A'nın süresi: 8 / 400 = 0,02 saniye.
2. B'nin süresi: 8 / 20 = 0,4 saniye.
3. Toplam 0,42 saniyede 16 Mbit: **38 Mbps**.
400 Mbps'lik cihaz, yavaş komşusu yüzünden yaklaşık 19 Mbps alır. Çözüm hızlı cihazı değiştirmek değil, yavaş cihazın bulunduğu yere erişim noktası eklemektir.
### Sinyal değerlerini yorumlamak
| RSSI | Durum
| −50 dBm ve üstü | Çok güçlü
| −60 dBm | Rahat, her iş yapılır
| −67 dBm | Ses görüşmesi için alt sınır
| −75 dBm | Web açılır, görüntü takılır
| −80 dBm ve altı | Bağlanır ama kullanılamaz
RSSI tek başına yetmez. Gürültü −90 dBm ise −65 dBm sinyalde **SNR 25 dB**'dir ve iyidir. Gürültü −75 dBm ise aynı sinyalde SNR 10 dB'dir ve bağlantı sürünür. "Sinyal tam çekiyor ama internet yok" cümlesinin arkasında genellikle düşük SNR veya dolu kanal vardır.
### Yerleşim planı
Yeni bir kat için sırayla:
1. Kat planını al, duvarların malzemesini yaz. Beton, asansör boşluğu, dosya dolapları ve akvaryum sinyali yutar.
2. Kişi sayısından başla, metrekareden değil. Toplantı salonu küçük ama kalabalıktır.
3. Erişim noktalarını **kullanıcının bulunduğu odaya** koy. Koridora dizmek kurulumu kolaylaştırır ama koridor sinyali her yere taşır, odalar zayıf kalır.
4. Komşu erişim noktalarına farklı kanal ver. Kapsama alanları %15–20 örtüşsün.
5. Verici gücünü sonuna kadar açma. Telefon −20 dBm güçle bağırırken erişim noktası çok güçlüyse, telefon onu duyar ama o telefonu duyamaz.
6. Kurulumdan sonra gerçek cihazla ölç, haritayı çıkar.
### Gizli ağ adı ve MAC süzmek
İkisi de güvenlik sağlamaz. Gizli ağın adı, bağlanan her cihazın mesajında açıkça geçer. MAC adresi şifresizdir ve bir dakikada taklit edilir. Üstelik gizli ağ, telefonun her gittiği yerde o adı sormasına sebep olur ve gizliliğini azaltır. Koruyan şey WPA2 veya WPA3 ve güçlü paroladır. Kurumda ise kişiye özel hesapla girilen **802.1X**.
### "Wi-Fi yavaş" şikâyetinde sıra
1. Yalnızca bir kişide mi, bir odada mı, her yerde mi?
2. Kablolu bilgisayarda hız nasıl? O da yavaşsa sorun Wi-Fi değildir.
3. Cihaz hangi bantta? 2,4 GHz'e düşmüş olabilir.
4. RSSI ve SNR kaç?
5. Kanalın doluluk oranı kaç? %60'ın üstü kalabalık demektir.
6. Aynı kanalda kaç komşu ağ var?
Kanal genişliğini büyütmek ilk akla gelen ama kalabalıkta en yanlış adımdır. 80 MHz, dört komşuyla birden çakışmak demektir.
! Kapsama zayıfsa ilk çözüm gücü sonuna kadar açmak değildir. Telefon erişim noktasını duyar ama erişim noktası telefonu duyamaz. Daha düşük güçte daha çok erişim noktası neredeyse her zaman daha iyi çalışır.
? Gürültü −88 dBm, sinyal −63 dBm. SNR kaçtır? | 25 dB. İyi bir değerdir.
? Erişim noktasının gücünü artırmak neden her zaman işe yaramaz? | Telefonun gücü sınırlıdır. Telefon erişim noktasını duyar ama sesi ona ulaşmaz.

## Güvenlik duvarı ve erişim listeleri
Güvenlik duvarı hangi trafiğin geçeceğine kurallarla karar verir. Kurallar **yukarıdan aşağıya** okunur, ilk uyan uygulanır, gerisine bakılmaz. Hiçbiri uymazsa sondaki gizli kural çalışır: **hepsini engelle**.
{{acl}}
### Kapıdaki görevli
Bir binanın girişinde iki tür görevli olabilir. Birincisinin elinde liste vardır: "şu isimler girer, şunlar çıkar". Her geçene bakar, kim olduğunu hatırlamaz. İkincisi ise seni çıkarken görür ve dönüşte "az önce çıkmıştın, buyur" der. Birinci görevli **durumsuz** ACL, ikincisi **durum bilgili** güvenlik duvarıdır.
Durumsuz listede yanıt trafiğine de ayrıca izin yazman gerekir. İçeriden web'e çıkışa izin verip dönüşü unutursan hiçbir sayfa açılmaz. Durum bilgili duvarda tek satır yeter, çünkü dönüş zaten bilinen bir bağlantının parçasıdır.
### Durum bilgisi (stateful)
Basit erişim listesi her pakete tek başına bakar. **Stateful** güvenlik duvarı bağlantıyı hatırlar. İçeriden başlayan bağlantının yanıtına kendiliğinden izin verir, dışarıdan başlayanı engeller.
### Standart ve genişletilmiş ACL
| Tür | Baktığı | Nereye konur?
| Standart (1–99) | Yalnızca kaynak IP | Hedefe yakın
| Genişletilmiş (100–199) | Kaynak, hedef, protokol, port | Kaynağa yakın
$ ip access-list extended MISAFIR
$  permit udp any host 192.168.99.5 eq 53
$  deny ip any 192.168.0.0 0.0.255.255
$  permit ip any any
$ interface vlan 20
$  ip access-group MISAFIR in
Bu liste misafirin DNS'e ulaşmasına izin verir, iç ağları kapatır, internete çıkarır. Sıra değişirse çalışmaz: [[permit ip any any]] en üste yazılırsa altındaki hiçbir satır okunmaz.
### Switch'te alınacak önlemler
- Kullanılmayan portları kapat ve boş bir VLAN'a al.
- **Port security** ile porta bağlanabilecek MAC sayısını sınırla.
- **DHCP snooping** ve **Dynamic ARP Inspection** aç.
- Yönetimde Telnet yerine SSH kullan, varsayılan parolayı değiştir.
### Durum tablosu
Stateful duvar her bağlantı için kaynak, hedef, portlar, protokol, TCP durumu ve kalan süreyi tutar. Tablo sınırlıdır. **SYN seli** saldırısı yarım bağlantılarla tabloyu doldurur. **SYN cookie** yöntemi durumu tutmaz: gerekli bilgiyi SYN-ACK'in sıra numarasına kodlar, yalnızca geçerli ACK gelince kayıt açar.
### Asimetrik yol tuzağı
Gidiş bir duvardan, dönüş diğerinden geçerse ikinci duvar SYN'i görmemiştir ve SYN-ACK'i düşürür. İki duvar varsa ya durum tabloları eşlenir ya da yol simetrik tutulur.
### Bölge mantığı
Kurallar arayüze değil **bölgeye** yazılır: iç, dış, **DMZ**. İnternete açık sunucular DMZ'de durur. DMZ'den içeriye bağlantı başlatılamaz. Sunucu ele geçse bile saldırgan iç ağa atlayamaz.
| Nereden | Nereye | Kural
| İç | Dış | İzin, denetlenerek
| Dış | DMZ | Yalnızca 443
| DMZ | İç | Yalnızca gereken veritabanı portu
| Dış | İç | Yasak
### Yeni nesil duvar ve sıfır güven
**NGFW** porta değil uygulamaya bakar, kullanıcıyı tanır, IPS içerir. **Sıfır güven** yaklaşımı "içeride olan güvenilirdir" varsayımını kaldırır: her erişim kimlik, cihaz durumu ve bağlama göre ayrı doğrulanır.
### Kural yazmanın mantığı
İyi kural seti "ne yasak?" sorusuyla değil, **"ne gerekli?"** sorusuyla başlar. Her şeyi kapat, gerekeni tek tek aç. Buna **en az yetki** denir. Yazarken şu beşini netleştir: kaynak, hedef, protokol, port, yön. Birini bile "herhangi" bırakıyorsan sebebini açıklamaya yaz.
Misafir ağı için gerçek bir örnek:
$ ip access-list extended MISAFIR
$  permit udp any host 192.168.99.5 eq 53
$  permit udp any any eq 67
$  deny ip any 10.0.0.0 0.255.255.255 log
$  deny ip any 172.16.0.0 0.15.255.255 log
$  deny ip any 192.168.0.0 0.0.255.255 log
$  permit tcp any any eq 80
$  permit tcp any any eq 443
$  permit udp any any eq 443
$ interface vlan 99
$  ip access-group MISAFIR in
Sırayı oku: önce DNS ve DHCP'ye izin, sonra bütün iç ağlara yasak, en son web'e izin. Listenin sonunda **görünmez bir "deny any"** vardır. Yazmadığın her şey yasaktır.
### Sıranın önemi: bozuk örnek
$ permit ip any any
$ deny tcp any any eq 23
Bu listede Telnet yasağı **hiç çalışmaz**. Bütün paketler ilk satırda eşleşir ve aşağıya inmez. Yıllar içinde büyüyen listelerde bu türden "gölgede kalmış" onlarca kural bulunur. Denetlerken eşleşme sayaçlarına bak:
$ show access-lists MISAFIR
Aylardır sıfırda duran kural ya gereksizdir ya da üstündeki bir satır yüzünden hiç sıra gelmiyordur.
### Hangi arayüze, hangi yöne?
**in** ve **out** router'ın gözünden söylenir. Kullanıcı VLAN'ından **gelen** trafiği süzmek için o VLAN'ın arayüzüne **in** yönünde koyarsın. Genişletilmiş listeyi kaynağa **yakın** koymak iyidir, istenmeyen paket ağda boşuna dolaşmaz. Yalnızca kaynağa bakan standart listeyi ise hedefe yakın koyarsın, yoksa o kaynağın gitmesi gereken yerleri de kesersin.
### Değişikliği güvenle yapmak
1. Mevcut ayarı kaydet.
2. Yeni kuralı kâğıtta dene: şu paket gelirse hangi satırda eşleşir?
3. Uzaktaysan zamanlı geri dönüş kur.
4. Kuralı ekle, sayaçların beklediğin satırda arttığını gör.
5. Hem **açılması** gerekeni hem **kapalı kalması** gerekeni sına. İkincisi genellikle unutulur.
6. Açıklama ve tarih yaz.
### Güvenlik duvarı neyi yapamaz?
Kullanıcı zararlı bir eki kendisi açarsa, bağlantı içeriden başladığı için duvar çoğu zaman izin verir. İçerideki bir bilgisayardan diğerine giden trafik, aynı VLAN'daysa duvara hiç uğramaz. Şifreli trafiğin içini, özel ayar yapılmadıkça göremez. Bu yüzden güvenlik katmanlı kurulur: duvar, güncel yazılım, uç koruma, ayrılmış ağlar, yedek ve eğitimli kullanıcı. Biri aşılınca diğeri yakalar.
! Uzaktaki cihaza kural yazarken kendini dışarıda bırakabilirsin. Destekleyen cihazlarda önce [[reload in 10]] yaz. Bağlantın koparsa cihaz on dakika sonra eski ayarıyla açılır. Her şey yolundaysa [[reload cancel]] ile iptal et.
? İzin listesinde hiçbir kural eşleşmeyen pakete ne olur? | Atılır. Listenin sonunda görünmeyen bir "hepsini reddet" satırı vardır.
? Standart ACL neden hedefe yakın konur? | Yalnızca kaynağa bakar. Kaynağa yakın konursa o cihazın bütün hedeflere erişimi kesilir.

## Arıza giderme yöntemi
İyi teknisyeni ayıran şey çok komut bilmesi değil, sırayla gitmesidir.
{{ariza}}
### Dedektif gibi düşünmek
İyi arıza çözen kişiyi ayıran şey, bildiği komut sayısı değildir. **Varsayımlarını sınamasıdır.** "Kablo sağlam, dün değiştirdim" bir varsayımdır. "Kabloyu şimdi ölçtüm, sağlam" bir bilgidir. Saatlerce süren arızaların çoğunda, ilk beş dakikada "orası sağlamdır" denilip geçilen bir yer vardır.
İkinci alışkanlık, tek bir belirtiye üç açıklama düşünmektir. "Site açılmıyor": DNS, güvenlik duvarı veya sunucunun kendisi. Sonra bu üçünü **birbirinden ayıracak** en ucuz deneyi seçersin. IP ile dene. Açılıyorsa DNS. Açılmıyorsa başka bir siteyi dene. İki deney, üç ihtimali bire indirir.
### Yedi adım
1. **Sorunu tanımla.** Kim, ne zaman, ne yaparken? Tek kişi mi, herkes mi?
2. **Bilgi topla.** Son ne değişti? Arızaların çoğu bir değişiklikten sonra başlar.
3. **Olası sebepleri sırala.** En kolay kontrol edilenden başla.
4. **Tek tek dene.** Her seferinde tek şeyi değiştir.
5. **Çöz.** İşe yaramayan değişikliği geri al.
6. **Doğrula.** Kullanıcının kendisi denesin.
7. **Yaz.** Belirti, sebep, çözüm.
### Nereden başlamalı?
- **Aşağıdan yukarı:** kablodan başla. Fiziksel sorundan şüpheleniyorsan.
- **Yukarıdan aşağı:** uygulamadan başla. Tek program çalışmıyorsa.
- **Ortadan böl:** ağ geçidine ping at. Gidiyorsa alt katmanlar sağlam, yukarı bak. Gitmiyorsa aşağı in. Çoğu zaman en hızlısı budur.
### Cep komutları
| İş | Windows | Linux / macOS
| Adresime bak | ipconfig /all | ip addr, ifconfig
| Ulaşılıyor mu? | ping | ping
| Hangi yoldan? | tracert | traceroute
| İsim çözülüyor mu? | nslookup | dig
| Port açık mı? | Test-NetConnection | nc -vz
| Açık bağlantılar | netstat -an | ss -tan, netstat -an
| Komşular | arp -a | ip neigh, arp -a
### Paketi görmek
Tahmin tükendiğinde **Wireshark** ile trafiği yakala. İstek çıkıyor mu, yanıt dönüyor mu, sorusunun kesin cevabı oradadır. Yalnızca yetkili olduğun ağda kullan, içinde kişisel veri olabilir.
### Vaka 1: Yalnızca büyük dosyalar takılıyor
**Belirti:** VPN'le SSH açılıyor, dosya kopyalama donuyor. Ping sorunsuz.
**Düşünce:** Küçük paket geçiyor, büyük geçmiyor. MTU.
**Deney:** [[ping -M do -s 1400]] geçiyor, 1420 geçmiyor. Yol MTU'su 1428 ile 1447 arasında.
**Sebep:** Tünel ek yükü ve aradaki duvarın ICMP tür 3 kod 4'ü engellemesi.
**Çözüm:** Tünelde MSS 1380'e sınırlandı, ICMP'ye izin verildi.
### Vaka 2: Her gün 10.00'da ağ yavaşlıyor
**Belirti:** Beş dakika sürüyor, sonra düzeliyor.
**Düşünce:** Saatli bir iş var. Kullanım grafiğine bak.
**Bulgu:** Yukarı hatta %100, kaynak yedekleme sunucusu. Bağlantı 5 dakikalık ortalamada %60 görünüyordu, bu yüzden alarm çalmamıştı.
**Çözüm:** Yedek geceye alındı, QoS'te düşük sınıfa kondu, ölçüm aralığı 30 saniyeye indi.
### Vaka 3: Rastgele kullanıcılar kopuyor
**Bulgu:** MAC tablosunda aynı adres iki port arasında gidip geliyor (**MAC flapping**).
**Sebep:** Masa altındaki yönetilemeyen switch iki prize takılmış, STP konuşmuyor.
**Çözüm:** Kablo çıkarıldı. BPDU Guard ve **storm control** açıldı.
### Yazarken
Kök sebep için arka arkaya beş kez "neden?" diye sor. "Kabloyu değiştirdim, düzeldi" kök sebep değildir. Kablo neden bozuldu? Kapıya sıkışıyordu. Neden oradan geçiyordu? Kanal yoktu. Kalıcı çözüm kanaldır.
### Doğru soruları sormak
Kullanıcı "internet çalışmıyor" dediğinde elinde hiç bilgi yoktur. Şu altı soru, kabine gitmeden önce resmi netleştirir:
1. Tam olarak ne yapmaya çalışıyordun, ekranda ne yazıyor?
2. En son ne zaman çalışıyordu?
3. O zamandan beri ne değişti?
4. Yanındaki kişide de var mı?
5. Hep mi oluyor, ara ara mı?
6. Başka bir cihazda veya başka bir yerde denedin mi?
Üçüncü soruya çoğunlukla "hiçbir şey değişmedi" cevabı gelir. Neredeyse hiçbir zaman doğru değildir. Değişen şeyi kullanıcı bilmiyor olabilir: gece bir güncelleme, dün eklenen bir kural, sabah taşınan bir masa. Değişiklik kayıtlarına bak.
### Uzun vaka: ara ara kopan çağrı merkezi
**Belirti:** 60 kişilik çağrı merkezinde görüşmeler günde 10–15 kez iki saniyeliğine kesiliyor. Bilgisayarlarda sorun fark edilmiyor.
**Kapsam:** Yalnızca telefonlar, yalnızca üçüncü kat. Üçüncü katta iki switch var, kopmalar ikisinde de aynı anda.
**İlk varsayım:** Ses VLAN'ında sorun. Sayaçlar temiz, kuyruklarda düşme yok. Varsayım elendi.
**İkinci varsayım:** Yukarı hat. Kayıtlara bakıldı:
$ 10:14:07 Gi1/0/49 changed state to down
$ 10:14:09 Gi1/0/49 changed state to up
$ 11:02:41 Gi1/0/49 changed state to down
Fiber yukarı hat iki saniyeliğine düşüyor. Yedek hat var, STP geçiş yapıyor. Web kullanan fark etmiyor, ses fark ediyor.
**Neden düşüyor?** Alınan güç ölçüldü:
$ show interfaces g1/0/49 transceiver
−21 dBm. Alt sınır −20. Hat sınırın hemen altında, sıcaklıkla ve titreşimle gidip geliyor. Kurulum belgesinde −9 yazıyor. 12 dB kayıp nereden geldi?
**Kök sebep:** Kabinde üç hafta önce klima bakımı yapılmış. Fiber ara kablo kapağın menteşesine sıkışmış, keskin bükülmüş.
**Çözüm:** Ara kablo değiştirildi, −9 dBm'e döndü. Kabin kapağına kablo kanalı eklendi. Alınan güç için −15 dBm'de uyarı kuruldu.
**Ders:** Belirti ses sistemindeydi, sebep fizikseldi. Üç haftalık değişiklik kaydı baştan sorulsaydı bir saat kazanılırdı.
### Kriz anında iletişim
Bütün şirket durduğunda teknik iş kadar iletişim de önemlidir. Bir kişi çözer, **başka bir kişi** bilgi verir. Her 30 dakikada bir, yeni gelişme olmasa bile kısa bir mesaj atılır: neyin etkilendiği, ne yapıldığı, bir sonraki haberin saati. Süre sözü verme. "Yarım saate düzelir" deyip iki saat sürmesi, arızanın kendisinden çok güven kaybettirir.
### Olay sonrası yazısı
Kimseyi suçlamadan şu başlıklar yazılır: ne oldu, kimi etkiledi, zaman çizelgesi, kök sebep, neyi iyi yaptık, neyi yavaş yaptık, bir daha olmaması için ne yapacağız ve kim, ne zamana kadar yapacak. Son satır yoksa yazı yalnızca bir anıdır.
! Değişiklikten önce çalışan ayarın yedeğini al. [[copy running-config startup-config]] komutunu ise ancak her şeyin çalıştığından emin olunca yaz.
? "Hiçbir şey değişmedi" cevabını alınca ne yaparsın? | Değişiklik kayıtlarına, sistem güncellemelerine ve port kayıtlarına bakarsın. Kullanıcı değişikliği bilmiyor olabilir.
? Neden önce en ucuz deneyi seçeriz? | İhtimalleri en az zaman ve riskle elemek için. Pahalı deney, kalan ihtimaller azaldığında yapılır.

## Kriptografi, TLS ve ağ güvenliği
### Dört hedef
**Gizlilik** (başkası okuyamasın), **bütünlük** (değişirse anlaşılsın), **kimlik doğrulama** (karşıdaki gerçekten o mu?), **inkâr edememe**. Her yöntem bunların yalnızca bir kısmını sağlar.
| Araç | Örnek | Sağladığı
| Simetrik şifre | AES, ChaCha20 | Gizlilik. Hızlı, tek ortak anahtar
| Asimetrik şifre | RSA, eliptik eğri | Anahtar değişimi, imza. Yavaş
| Özet (hash) | SHA-256 | Parmak izi. Geri döndürülemez
| MAC / AEAD | HMAC, AES-GCM | Bütünlük ve doğrulama
### Kilit, mühür ve imza
Üç eski araç, kriptografinin bütün temelini anlatır. **Kilitli kutu** içeriği gizler: simetrik şifreleme. **Mum mühür** kutunun yolda açılıp açılmadığını gösterir: özet ve MAC. **İmza** kutuyu kimin gönderdiğini kanıtlar: dijital imza. Güvenli bir iletişimde üçü birden gerekir. Yalnızca kilitleyip mühürlemezsen saldırgan içini göremez ama kutuyu değiştirebilir.
### Anahtar sorunu ve Diffie-Hellman
İki taraf, herkesin dinlediği hatta ortak bir sır üretebilir mi? Küçük sayılarla: p = 23, g = 5 herkese açık.
1. Ayşe gizli 6 seçer, 5⁶ mod 23 = **8** gönderir.
2. Burak gizli 15 seçer, 5¹⁵ mod 23 = **19** gönderir.
3. Ayşe 19⁶ mod 23 = **2**, Burak 8¹⁵ mod 23 = **2** bulur.
Ortak sır 2. Dinleyen 8 ve 19'u gördü ama gizli üsleri bulmak **ayrık logaritma** problemidir, büyük sayılarda pratikte çözülemez.
Zayıf noktası, karşındakinin kim olduğunu söylememesidir. Araya giren kişi iki tarafla ayrı ayrı anahtar kurabilir. Bu yüzden değişim **imzalanır**. Sertifika burada devreye girer.
### Sertifika zinciri
Tarayıcı kök sertifika otoritelerini tanır. Kök ara otoriteyi, ara otorite siteyi imzalar. Tarayıcı üç şeye bakar: zincir tanınan köke ulaşıyor mu, isim uyuyor mu, süresi geçmiş mi?
$ openssl s_client -connect ornek.com:443 -servername ornek.com
### TLS 1.3 el sıkışması
1. **ClientHello:** desteklenen yöntemler ve istemcinin Diffie-Hellman payı.
2. **ServerHello:** sunucunun payı. Buradan sonrası **şifrelidir**: sertifika, imza, bitti.
3. İstemci doğrular, "bitti" der ve isteğini gönderir.
Tek RTT. Eski ve zayıf yöntemler (RSA anahtar taşıma, RC4, SHA-1, CBC) kaldırıldı. Anahtarlar her oturumda yenidir: **ileri gizlilik**. Sunucunun gizli anahtarı yıllar sonra çalınsa bile eski kayıtlar çözülemez.
### Ağda sık saldırılar ve karşılığı
| Saldırı | Nerede? | Önlem
| ARP zehirleme | 2. katman | Dynamic ARP Inspection
| Sahte DHCP | 2. katman | DHCP snooping
| MAC taşırma | 2. katman | Port security
| IP sahteciliği | 3. katman | uRPF, BCP 38
| SYN seli | 4. katman | SYN cookie
| DNS yansıtma | 7. katman | Açık çözücü bırakmamak
| Kaba kuvvet | 7. katman | Anahtarla SSH, çok adımlı doğrulama
### 802.1X ile porta kimlik sormak
Bilgisayar (supplicant) switch'e (authenticator) kimliğini verir, switch **RADIUS** sunucusuna sorar. Onay gelene kadar port yalnızca kimlik trafiğini geçirir. Sunucu yanıtla birlikte VLAN numarası da dönebilir: aynı priz, kullanıcıya göre farklı ağa açılır.
### Simetrik ve asimetrik neden birlikte?
Simetrik şifre hızlıdır, modern işlemci saniyede birkaç gigabayt AES işler. Sorunu, anahtarı karşı tarafa nasıl ulaştıracağındır. Asimetrik şifrede iki anahtar vardır: **açık** olanı herkese verirsin, **gizli** olanı saklarsın. Biriyle kilitlenen yalnızca diğeriyle açılır. Anahtar taşıma derdi biter ama binlerce kat yavaştır.
Çözüm ikisini birleştirmektir. Bağlantının başında asimetrik yöntemle küçük bir ortak sır üretilir, bundan sonra bütün veri o sırla simetrik şifrelenir. TLS, SSH, VPN ve mesajlaşma uygulamaları hep bu kalıbı izler.
### Küçük sayılarla RSA
Yalnızca mantığı görmek için, gerçekte sayılar 600 basamaktan uzundur:
1. İki asal seç: p = 3, q = 11. n = **33**.
2. (p − 1) × (q − 1) = 20.
3. 20 ile ortak böleni olmayan bir e seç: **3**.
4. d'yi bul: 3 × d, 20'ye bölününce 1 kalsın. d = **7** (3 × 7 = 21).
5. Açık anahtar (33, 3), gizli anahtar (33, 7).
Mesaj 4: şifrele 4³ mod 33 = 64 mod 33 = **31**. Çöz: 31⁷ mod 33 = **4**. Saldırgan 33'ü 3 × 11 diye çarpanlarına ayırabilirse d'yi bulur. 33 için kolaydır. 600 basamaklı sayı için bilinen hiçbir yöntem makul sürede yapamaz.
### Özet işlevi neye yarar?
SHA-256 hangi boyutta veri verirsen ver 256 bit üretir. Tek harf değişirse sonuç tamamen değişir. Geriye dönüş yoktur. Üç kullanımı vardır: indirilen dosyanın bozulmadığını doğrulamak, imzalamadan önce veriyi küçültmek ve parolaları saklamak.
Parola için düz SHA-256 **yetmez**. Bir ekran kartı saniyede milyarlarca deneme yapar. Parola için özellikle yavaş olan **bcrypt** veya **Argon2** ve her kullanıcıya farklı **tuz** kullanılır. Tuz sayesinde aynı parolayı kullanan iki kişinin kaydı farklı görünür.
### Sertifika hatalarını okumak
| Hata | Sebep | Yapılacak
| Süresi dolmuş | Yenileme unutulmuş | Sunucuda yenile, otomatikleştir
| Ad uyuşmuyor | Başka ad için verilmiş | Doğru adla iste
| Bilinmeyen kurum | Kendinden imzalı veya eksik ara sertifika | Zinciri tamamla
| Henüz geçerli değil | Cihazın saati yanlış | NTP'yi düzelt
Son satır sahada çok sık çıkar. Pili bitmiş bir bilgisayarın tarihi 2015'e döner ve **hiçbir** güvenli site açılmaz. Kullanıcı "internet bozuldu" der.
### Parola yerine anahtar
Sunucuya SSH ile parola yerine anahtarla girmek hem kolay hem güvenlidir:
$ ssh-keygen -t ed25519
$ ssh-copy-id yonetici@192.0.2.10
$ ssh yonetici@192.0.2.10
Gizli anahtar bilgisayarından hiç çıkmaz. Sunucu yalnızca açık anahtarı bilir ve sana çözmen için bir bilmece yollar. Anahtarın çalıştığını gördükten sonra sunucuda parolayla girişi kapat. İnternete açık sunuculardaki deneme yanılma saldırılarının tamamı o anda anlamsızlaşır. Gizli anahtar dosyasını parolayla korumayı da unutma.
! Tarama ve saldırı araçlarını yalnızca kendi laboratuvarında veya yazılı izin aldığın ağda kullan. İzinsiz erişim suçtur.
? n = 33, e = 3 ise mesaj 2 nasıl şifrelenir? | 2³ mod 33 = 8.
? Bütün güvenli siteler aynı anda sertifika hatası veriyor. İlk neye bakarsın? | Cihazın tarih ve saatine.

## İzleme, QoS ve otomasyon
### İzleme: üç ayrı soru
| Soru | Araç | Port
| Cihaz sağlıklı mı? | SNMP | UDP 161, trap 162
| Ne oldu? | Syslog | UDP 514, TLS 6514
| Trafiği kim yapıyor? | NetFlow, IPFIX, sFlow | UDP 2055, 4739, 6343
**SNMP** ağaç yapısındaki **OID**'leri okur. Port trafiği için sayaç iki kez okunur:
= hız = (sayaç2 − sayaç1) × 8 / süre
32 bitlik sayaç 1 Gbps'te **34 saniyede** başa döner. Bu yüzden 64 bitlik [[ifHCInOctets]] kullanılır. SNMPv2 parolayı açık taşır, **SNMPv3** şifreler.
Syslog'da önem 0 (acil) ile 7 (hata ayıklama) arasındadır, küçük olan daha ciddidir. Bütün cihazlarda **NTP** açık olmalıdır. Saatler tutmuyorsa olayların sırası çıkarılamaz.
**Temel çizgi (baseline)** olmadan "yüksek mi?" sorusu cevaplanamaz. İki hafta normal değerleri topla, eşiği ona göre koy. Ortalama yanıltır, **95. yüzdeliğe** bak.
### Görmediğini yönetemezsin
Arıza iki yolla öğrenilir: ya kullanıcı arar ya sistem haber verir. İkincisi olmayan kurumda bilgi işlem hep geriden gelir. İzlemenin amacı güzel grafikler çizmek değildir. Üç soruya cevap vermektir: şu an bir sorun var mı, ne zaman başladı, önümüzdeki aylarda ne dolacak?
Başlangıç için on şey izlemek yeter: yukarı hatların doluluğu ve hata sayaçları, cihazların ayakta olup olmadığı, işlemci ve bellek, sıcaklık, güç kaynağı durumu, DHCP havuzunun doluluğu, DNS yanıt süresi, sertifika bitiş tarihleri, internet hattının gecikmesi ve kaybı, fiber alıcı gücü.
### QoS: tıkanınca kim önce geçsin?
QoS bant genişliği üretmez, yalnızca paylaştırır. Tıkanma yoksa etkisi de yoktur. Adımlar:
1. **Sınıflandır ve işaretle.** IP başlığındaki 6 bitlik **DSCP**, ağın girişinde yazılır.
2. **Kuyruğa al.** Ses mutlak öncelikli kuyruğa (LLQ) girer ama üst sınırla.
3. **Sınırla.** **Policing** fazlayı düşürür, **shaping** bekletir.
| Trafik | DSCP | Hedef
| Ses | EF (46) | Gecikme < 150 ms, jitter < 30 ms, kayıp < %1
| Görüntülü görüşme | AF41 (34) | Gecikme < 200 ms
| İş uygulaması | AF31 (26) | Garanti bant
| Varsayılan | 0 | Kalan
| Yedekleme | CS1 (8) | En son
Ses hesabı: G.711 kodlaması 64 kbps, 20 ms'de bir 160 bayt. RTP 12, UDP 8, IP 20, Ethernet 18 eklenir: 218 bayt × 50 paket × 8 = **87,2 kbps**. 30 eşzamanlı görüşme 2,6 Mbps ister.
### Otomasyon
200 switch'e elle VLAN eklemek hem günler alır hem hata üretir. **Ansible** ile istenen durum yazılır:
$ - name: VLAN 30 olsun
$   ansible.netcommon.cli_config:
$     config: |
$       vlan 30
$        name Kamera
İkinci kez çalıştırınca değişiklik yapmaz (**idempotent**). Dosyalar **Git**'te tutulur: kim, neyi, ne zaman değiştirdi bellidir, geri almak bir komuttur. Buna **kod olarak altyapı** denir.
Yapısal arayüzler **NETCONF** (TCP 830), **RESTCONF** ve **gNMI**'dır. Ekran çıktısını ayrıştırmak yerine **YANG** modeline uygun veri alırsın. Akışlı telemetri, SNMP'nin sorup beklemesinin yerine saniyelik veri yollar.
### Uyarı yorgunluğu
Günde 300 uyarı gelen ekipte 301.'si okunmaz. Asıl arıza o olabilir. İyi bir uyarının üç özelliği vardır: gerçekten bir şey yapmayı gerektirir, ne yapılacağını söyler ve doğru kişiye gider. Bunun için:
- Tek ölçümle değil, **süreyle** uyar: "5 dakika boyunca %90 üstü".
- Bağımlılık tanımla: dağıtım switch'i düşerse altındaki 20 cihaz için ayrıca uyarı gelmesin.
- Ayda bir listeyi gözden geçir, kimsenin bir şey yapmadığı uyarıyı kapat.
### Çözümlü örnek: sayaçtan hıza
Yukarı hattın 64 bitlik giriş sayacı 10:00:00'da 8.412.000.000, 10:05:00'da 29.412.000.000 okundu. Hat 1 Gbps.
1. Fark: 21.000.000.000 bayt.
2. Bit: × 8 = 168.000.000.000.
3. Süre 300 saniye: 168.000.000.000 / 300 = **560 Mbps**.
4. Doluluk %56.
Bu, beş dakikanın **ortalamasıdır**. O sürenin bir dakikasında hat %100 dolmuş, gerisinde %45 kalmış olabilir. Ses sorunu arıyorsan ölçüm aralığını 30 saniyeye indir.
### Çözümlü örnek: hat ne zaman dolar?
Hattın 95. yüzdelik değeri geçen yıl 400 Mbps, bu yıl 520 Mbps. Artış %30. Sınır olarak 800 Mbps belirlendi.
= 520 × 1,3^t = 800   →   t = ln(800 / 520) / ln(1,3) = 1,64 yıl
Yaklaşık 20 ay. Yeni hattın ihalesi ve kurulumu 6 ay sürüyorsa **14 ay sonra** işe başlamak gerekir. Yöneticinin anlayacağı dil budur: "Hat dolacak" değil, "14 ay içinde başlamazsak dolacak".
### QoS'u uçtan uca düşünmek
QoS tek cihazda işe yaramaz. Telefon paketi EF ile işaretler, ama ilk switch işarete **güvenmiyorsa** sıfırlar ve gerisi boşa gider. Güven sınırını doğru çizmek gerekir: telefonun işaretine güven, bilgisayarınkine güvenme. Yoksa birisi dosya indirme programını en yüksek önceliğe koyar.
$ class-map match-any SES
$  match dscp ef
$ policy-map CIKIS
$  class SES
$   priority percent 20
$  class class-default
$   fair-queue
$ interface g0/0
$  service-policy output CIKIS
[[priority percent 20]] iki şey söyler: ses önce gitsin, ama hattın %20'sini geçemesin. Sınır koymazsan sesin payı büyüyünce başka hiçbir şey geçemez.
Bir de şunu bil: işaretler genellikle **internette geçerli değildir**. Operatör sınırında sıfırlanır. QoS kendi ağında ve operatörle anlaşmalı hatlarda işe yarar.
### Otomasyona küçük başlamak
Bir işi otomatikleştirmeden önce üç kez elle yap ve adımlarını yaz. Sonra yalnızca **okuyan** bir betikle başla: bütün switch'lerin sürümünü topla, ayarlarını yedekle, NTP'si yanlış olanı listele. Bunlar hiçbir şeyi bozamaz ama ilk günden fayda sağlar.
Yazan otomasyona geçince kural değişir. Önce tek cihazda dene, sonra onunda, sonra hepsinde. Her adımda durup kontrol et. Elle yapılan hata bir cihazı düşürür, otomasyonla yapılan hata **bütün cihazları aynı anda** düşürür.
! İlk otomasyonun yazma değil **okuma** olsun: her gece bütün cihazların ayarını yedekle, bir öncekiyle farkını e-postala. Riski sıfır, faydası ilk haftada görünür.
? Sayaç 60 saniyede 750.000.000 bayt arttı. Hız nedir? | 750.000.000 × 8 / 60 = 100 Mbps.
? Ses sınıfına neden üst sınır konur? | Mutlak öncelikli kuyruk sınırsız olursa diğer bütün trafiği aç bırakır.

# vaka | Arıza vakaları

## Pazartesi sabahı: kimse internete çıkamıyor
Saat 08.40. 45 kişilik bir şirketten arıyorlar: "İnternet yok." Uzaktan bağlandığın sunucu sorunsuz çalışıyor, internet hattı ayakta. Yani hat değil, içeride bir şey var. Bu derste arızayı adım adım birlikte çözeceğiz. Her durakta önce kendi cevabını düşün, sonra aç.
### Eldeki bilgi
- Ağ 10.20.0.0/24, ağ geçidi 10.20.0.1, DHCP sunucusu 10.20.0.5.
- Cuma akşamı her şey çalışıyordu.
- Masaüstü bilgisayarların çoğunda sorun var, dizüstülerin bir kısmı çalışıyor.
> İlk olarak neye bakarsın? | Çalışan ve çalışmayan birer cihazın IP ayarına. İki cihaz arasındaki fark, sebebi bulmanın en kısa yoludur. Kablo veya hat aramak için henüz erken.
### Çalışmayan bilgisayar
$ ipconfig /all
$ IPv4 Address . . . . : 192.168.1.37
$ Subnet Mask  . . . . : 255.255.255.0
$ Default Gateway  . . : 192.168.1.1
$ DHCP Server  . . . . : 192.168.1.1
Bu şirkette 192.168.1.0 diye bir ağ yok. Bilgisayar adres almış, ama **yanlış yerden** almış. 169.254 ile başlayan bir adres görseydik "DHCP sunucusuna ulaşamadı" derdik. Burada durum farklı: birisi cevap vermiş.
> 192.168.1.1 kim olabilir? | Büyük olasılıkla birinin takıp çalıştırdığı bir ev modemi. Bu adres ev cihazlarında çok yaygındır ve bu cihazlar kutudan DHCP sunucusu açık çıkar.
### Neden bazıları çalışıyor?
İstemci adres isterken bütün ağa seslenir (Discover) ve **ilk gelen teklifi** kabul eder. İki DHCP sunucusu varsa sonuç bir yarıştır. Küçük modem çoğu zaman daha çabuk cevap verir.
Dizüstüler hafta sonu uykudaydı ve kiralarının süresi dolmamıştı. Süresi dolmayan kirada istemci herkese değil, doğrudan eski sunucusuna yenileme isteği gönderir. Bu yüzden onlar doğru adresle kaldı. Masaüstüler ise kapalıydı, kiraları bitmişti ve sıfırdan istediler.
### Cihazı bulmak
Adres elde, şimdi hangi portta olduğunu bulacağız. Çalışmayan bilgisayarda:
$ arp -a
$ 192.168.1.1    02-1a-4b-11-22-33   dynamic
Switch'te bu MAC adresini ara:
$ show mac address-table address 021a.4b11.2233
$ Vlan   Mac Address       Type      Ports
$   1    021a.4b11.2233    DYNAMIC   Gi0/17
Port 17 toplantı odası. Oraya giden kişi, cuma günü Wi-Fi zayıf diye evden getirilmiş bir modem buluyor. Kablo, modemin **LAN** girişine takılmış. Bu yüzden modem şirket ağına adres dağıtıyor.
> Modemi çıkardın. İş bitti mi? | Hayır. Yanlış adres almış bilgisayarlar kira süresi dolana kadar o adresi kullanır. Adresi yeniletmek gerekir: [[ipconfig /release]] ve [[ipconfig /renew]], ya da bilgisayarı yeniden başlatmak.
### Bir daha olmasın
Kök sebep modem değil, switch'in önüne gelen DHCP cevabını geçirmesidir. Yönetilebilir switch'te **DHCP snooping** açılır, yalnızca sunucunun bulunduğu port güvenilir yapılır:
$ interface g0/24
$  ip dhcp snooping trust
$ exit
$ ip dhcp snooping vlan 1
$ ip dhcp snooping
Artık 17. porttan gelen bir teklif daha switch'te durur. Güvenilir portu işaretlemeyi unutursan gerçek sunucunun cevabı da durur ve bütün ağ adressiz kalır. Önce trust, sonra snooping.
### Kayıt
| Başlık | Yazılan
| Belirti | Masaüstü bilgisayarlar internete çıkamıyor
| Sebep | Toplantı odasına takılan modem DHCP dağıtıyordu
| Çözüm | Modem çıkarıldı, adresler yenilendi
| Önlem | DHCP snooping açıldı, toplantı odasına access point istendi
Son satıra dikkat et. Modem oraya bir ihtiyaçtan geldi: Wi-Fi çekmiyordu. İhtiyacı çözmezsen birkaç ay sonra başka bir modem gelir.
! Adresin ilk iki sayısına bakmak çoğu DHCP arızasında yönü gösterir: 169.254 ise cevap yok, tanımadığın bir aralık ise cevap veren başka biri var.
? Yanlış DHCP sunucusu varken dizüstülerin bir kısmı neden etkilenmedi? | Kiraları bitmemişti. Yenileme isteğini herkese değil, doğrudan eski sunucularına gönderdiler.
? DHCP snooping'de hangi port güvenilir yapılır? | Gerçek DHCP sunucusunun veya ona giden yukarı hattın bağlı olduğu port.

## Ping gidiyor, sayfa açılmıyor
Yazılım ekibi arıyor: "Yeni sunucuya ping atabiliyoruz ama web sayfası dönüp duruyor, sonunda zaman aşımı veriyor." Sunucuyu kuran kişi servisin çalıştığından emin. Haklı da.
### Ağ
| Parça | Adres
| Kullanıcılar | 10.1.10.0/24
| Sunucu ağı | 10.1.50.0/24
| Web sunucusu | 10.1.50.10
| Aradaki güvenlik duvarı | 10.1.10.1 ve 10.1.50.1
Kullanıcıyla sunucu arasındaki her paket güvenlik duvarından geçmeli.
> Ping geçiyor, web geçmiyor. Üç olası sebep say. | Güvenlik duvarında 443 kuralı yoktur. Sunucuda servis çalışmıyordur veya yalnızca kendini dinliyordur. Ya da TCP bağlantısı kurulurken yolda bir şey ters gidiyordur.
### İlk iki ihtimali elemek
Sunucunun üzerinde servis kontrol ediliyor:
$ ss -tln
$ LISTEN 0 511 0.0.0.0:443
Bütün adreslerden dinliyor. Güvenlik duvarında 443'e izin veren kural var ve sayacı artıyor. Demek ki istek geçiyor. İki basit sebep elendi.
### Belirtinin türü
Servis kapalı olsaydı tarayıcı **hemen** "bağlantı reddedildi" derdi, çünkü sunucu RST gönderirdi. Burada ise bekliyor. Beklemek, bir paketin yolda **sessizce kaybolduğunu** gösterir. Bu ayrım size her zaman yarar.
Kullanıcı bağlanmayı denerken sunucuda bakalım:
$ ss -tan | grep 10.1.10.44
$ SYN-RECV 0 0 10.1.50.10:443 10.1.10.44:51822
> SYN-RECV ne anlatıyor? | Sunucu SYN'i almış, SYN-ACK göndermiş, ama el sıkışmayı bitiren son ACK'i almamış. Yani gidiş yolu çalışıyor, üçüncü paket kayıp.
### Güvenlik duvarının kaydı
$ DROP tcp 10.1.10.44:51822 -> 10.1.50.10:443 out of state
Duvar ACK paketini "böyle bir bağlantı tanımıyorum" diye atıyor. Oysa SYN'i kendisi geçirmişti. Eksik olan ne? **SYN-ACK'i hiç görmemiş.** O zaman cevap başka bir yoldan dönüyor olmalı.
### Sunucunun ikinci kartı
$ ip addr
$ eth0  10.1.50.10/24
$ eth1  10.1.10.200/24
Sunucuya yedekleme için ikinci bir ağ kartı takılmış ve bu kart kullanıcı ağına bağlanmış. Sunucu 10.1.10.44'e cevap verirken yönlendirme tablosuna bakar: "10.1.10.0/24 bana doğrudan bağlı." Cevabı eth1'den, güvenlik duvarına uğramadan gönderir.
1. SYN: kullanıcı, duvar, sunucu.
2. SYN-ACK: sunucu, doğrudan kullanıcı. Duvar görmedi.
3. ACK: kullanıcı, duvar. Duvar yarım kalmış bağlantı görüyor, atıyor.
Buna **asimetrik yol** denir. Gidiş ve dönüş farklı yollardan geçer. Durum tutmayan bir router için sorun değildir, durum tutan (stateful) güvenlik duvarı için bağlantı eksik kalır.
> Ping neden çalıştı? | Ping'de iki paket vardır. İstek duvardan geçti, cevap doğrudan döndü. Duvarın görüp eleyeceği üçüncü bir paket yoktu.
### Çözüm
Kolay yol duvarda durum denetimini kapatmaktır, ama bu korumayı da kapatır. Doğrusu, sunucunun kullanıcı ağındaki kartını çıkarıp yedekleme için **ayrı bir ağ** kurmaktır. eth1 yeni yedekleme VLAN'ına alındı, sayfa aynı anda açıldı.
Bu arıza aynı zamanda bir güvenlik açığıydı: sunucuya, güvenlik duvarı hiç görmeden kullanıcı ağından ulaşılabiliyordu.
! İki ağa birden bağlı bir sunucu görürsen önce şunu sor: dönüş paketi hangi karttan çıkar? Linux'ta cevabı [[ip route get 10.1.10.44]] verir.
? "Bağlantı reddedildi" ile "zaman aşımı" arasındaki fark ne söyler? | İlkinde karşı taraf cevap vermiştir, servis kapalıdır. İkincisinde paket veya cevabı yolda kaybolmuştur.
? Asimetrik yol neden router'da değil de güvenlik duvarında sorun çıkarır? | Router her pakete tek tek bakar. Stateful duvar ise bağlantının iki yönünü de görmek ister.

## İnternet var, muhasebe sunucusu yok
Tek bir kullanıcı arıyor. İnternete giriyor, yazıcıya basıyor, e-posta çalışıyor. Yalnızca muhasebe programı "sunucuya ulaşılamıyor" diyor. Yanındaki arkadaşında program açılıyor.
### Kapsam ne söylüyor?
Arkadaşında çalıştığına göre sunucu, yol ve güvenlik duvarı sağlam. Sorun **bu bilgisayara özel**. Kablo da sağlam, çünkü internete çıkıyor.
> Tek bilgisayarda, tek hedefe ulaşılamıyor. Neyi karşılaştırırsın? | İki bilgisayarın IP, maske, ağ geçidi ve DNS ayarını yan yana koyarsın.
### Yan yana
| Ayar | Çalışan | Çalışmayan
| IP | 10.5.8.33 | 10.5.8.40
| Maske | 255.255.255.0 | 255.255.0.0
| Ağ geçidi | 10.5.8.1 | 10.5.8.1
| DNS | 10.5.20.5 | 8.8.8.8
Muhasebe sunucusu 10.5.20.7. İki fark var: maske ve DNS. Hangisi suçlu?
### Maske ne yapar?
Bilgisayar her hedef için aynı soruyu sorar: "Bu adres benim ağımda mı?"
- /24 ile: benim ağım 10.5.8.0. Hedef 10.5.20.7 dışarıda. Paketi **ağ geçidine** ver.
- /16 ile: benim ağım 10.5.0.0. Hedef 10.5.20.7 **içeride**. Doğrudan ulaş, ARP ile MAC adresini sor.
Çalışmayan bilgisayar, başka bir VLAN'daki sunucuyu yanında sanıyor. ARP sorusu yayındır, VLAN'ın dışına çıkmaz. Kimse cevap vermez.
> Bunu komutla nasıl kanıtlarsın? | Sunucuya ping at, sonra [[arp -a]] çıktısına bak. 10.5.20.7 için kayıt oluşmamıştır. Ağ geçidini kullansaydı bu adresin ARP tablosunda hiç aranmaması gerekirdi.
$ ping 10.5.20.7
$ Reply from 10.5.8.40: Destination host unreachable.
Cevabı verene dikkat et: **10.5.8.40, yani bilgisayarın kendisi.** Paket dışarı hiç çıkmamış. Uzaktaki bir router söyleseydi onun adresi yazardı.
### İnternet neden çalışıyor?
Çünkü internetteki adresler 10.5 ile başlamaz. /16 maskeyle de /24 maskeyle de dışarıda kalırlar ve ağ geçidine gönderilirler. Aynı VLAN'daki yazıcı da iki maskeyle de içeridedir. Yanlış maske yalnızca **aradaki bölgeyi** bozar: 10.5 ile başlayan ama 10.5.8 olmayan adresleri.
### DNS farkı
Kullanıcı 8.8.8.8 yazmış. Bu yüzden şirket içi isimler de çözülmüyordu. Program sunucuya IP ile gittiği için belirti buradan değildi, ama düzeltilmezse yarın başka bir arıza olarak geri gelir. Bir bilgisayarda **iki bağımsız hata** olabilir. İlkini bulunca durma.
### Çözüm ve kök sebep
Ayar otomatiğe alındı, bilgisayar DHCP'den doğru maskeyi aldı. Neden elle yazılmıştı? Kullanıcı evde sabit IP kullanmış, işe dönünce hatırladığı kadarıyla doldurmuş. Kalıcı önlem: sabit adres gereken cihazlara DHCP'de **rezervasyon** yapmak, kimseye elle adres yazdırmamak.
### Gizlenen türü
Bazı router'larda **proxy ARP** açıktır. Router, başka ağdaki adres için sorulan ARP'a "bana gönder" diye cevap verir. Yanlış maske o zaman fark edilmez, her şey çalışır. Router değişince veya proxy ARP kapatılınca yıllardır duran hata bir günde ortaya çıkar.
! "Destination host unreachable" yazısında önce cevabı veren adrese bak. Kendi adresinse sorun senin ağında, router'ınsa sorun daha ileride.
? Maske olması gerekenden geniş yazılırsa hangi hedefler kaybolur? | Yanlış maskeye göre içeride görünen, gerçekte başka ağda duran hedefler.
? Tersi olsaydı, maske dar yazılsaydı ne olurdu? | Aynı ağdaki bazı cihazlar uzakta sanılır, trafik gereksiz yere ağ geçidine gider. Çoğu zaman çalışır ama yavaşlar.

## Yeni VLAN üçüncü katta çalışmıyor
Güvenlik kameraları için VLAN 40 açıldı. Birinci katta kameralar sorunsuz. Üçüncü kata takılan altı kamera adres alamıyor, hepsi 169.254 ile başlayan adreste kalmış.
### Yol haritası
Kameradan DHCP sunucusuna kadar her durağı sırayla dolaşacağız:
1. Kameranın portu doğru VLAN'da mı?
2. Kat switch'i kameranın MAC adresini öğrenmiş mi?
3. Trunk VLAN 40'ı taşıyor mu?
4. Çekirdekte VLAN 40'ın ağ geçidi var mı?
5. DHCP isteği sunucuya ulaşıyor mu?
### Birinci ve ikinci durak
$ show mac address-table vlan 40
$  40   021c.4c11.0a01   DYNAMIC   Gi0/5
$  40   021c.4c11.0a02   DYNAMIC   Gi0/6
Port doğru VLAN'da, MAC öğrenilmiş. Kablo, PoE ve port ayarı aynı anda temize çıktı. Tek komutla üç şüpheli elendi.
> Şimdi hangi cihazda hangi komutu çalıştırırsın? | Çekirdek switch'te aynı komutu. Kameraların MAC adresleri orada da görünüyorsa trunk taşıyor demektir. Görünmüyorsa trunk'ta kalıyor.
### Üçüncü durak
Çekirdekte üçüncü kat portunda VLAN 40 için hiç kayıt yok.
$ show interfaces trunk
$ Port      Vlans allowed on trunk
$ Gi1/0/3   10,20,30
Kat switch'inde 40'a izin verilmiş, çekirdek tarafında verilmemiş. Trunk'ın **iki ucu da** izin vermelidir. Listede olmayan VLAN'ın çerçevesi sessizce atılır, hiçbir hata yazılmaz.
> Düzeltmek için [[switchport trunk allowed vlan 40]] yazılsa ne olur? | Felaket. Bu komut listeyi 40 ile **değiştirir**. 10, 20 ve 30 trunk'tan düşer, bütün kat kopar. Eklemek için add gerekir.
$ interface g1/0/3
$ switchport trunk allowed vlan add 40
### İkinci arıza
Trunk düzeldi, çekirdekte kameralar görünüyor. Adres hâlâ gelmiyor. Bir kameraya elle 10.40.40.50 verildi, ağ geçidine ping gitti. Demek ki yol sağlam, yalnızca **DHCP** çalışmıyor.
DHCP isteği yayındır ve VLAN'ın dışına çıkmaz. Sunucu ise VLAN 60'ta. Aradaki router isteği sunucuya taşımalı:
$ show running-config interface vlan 40
$ ip address 10.40.40.1 255.255.255.0
[[ip helper-address]] satırı yok. Peki birinci kat nasıl çalışıyordu? O kameralara kurulum sırasında elle adres verilmiş. "Birinci katta çalışıyor" bilgisi doğruydu ama DHCP'nin çalıştığını göstermiyordu.
$ interface vlan 40
$ ip helper-address 10.40.60.10
### Ne öğrendik?
- Arıza ikiydi. Birini düzeltince belirti değişmedi ve "bu değilmiş" deyip geri almak kolaydı. Geri alsaydık ikincisini de bulamazdık. Bir düzeltmeyi, belirti sürse bile **kendi başına ölçerek** değerlendir.
- Çalışan bir örneği referans alırken aynı şekilde kurulduğundan emin ol.
- VLAN eklemek dört yerde iş demektir: VLAN'ı oluştur, portlara ata, **bütün trunk'lara** ekle, ağ geçidi ve DHCP tarafını aç.
! add yazmayı unutmak, saha hikâyelerinin en ünlüsüdür. Trunk değiştirmeden önce [[reload in 10]] ile zamanlı geri dönüş kur. Bağlantın koparsa switch on dakika sonra eski ayarıyla açılır. Her şey yolundaysa [[reload cancel]].
? Elle adres verince çalışan, DHCP ile çalışmayan cihaz neyi gösterir? | Kablo, VLAN ve trunk sağlamdır. DHCP sunucusuna ulaşan yolda, çoğunlukla relay (helper) ayarında sorun vardır.
? Trunk'ın tek ucunda VLAN'a izin verilmezse switch hata verir mi? | Hayır. Çerçeveler sessizce atılır. İki uçta da listeye bakman gerekir.

## Site taşındı, yarısı eskisini görüyor
Şirketin web sitesi yeni sunucuya taşındı. DNS kaydı dün akşam değiştirildi. Sabah bazı müşteriler yeni siteyi, bazıları eskisini görüyor. Patron "geri alın" diyor.
### Kaydı sorgulamak
Önce kaynağa, yani alan adının **yetkili** sunucusuna sor:
$ dig @ns1.example.com www.example.com +noall +answer
$ www.example.com. 86400 IN A 203.0.113.80
Kayıt doğru, yeni adres 203.0.113.80. Şimdi aynı şeyi genel bir çözümleyiciye sor:
$ dig @9.9.9.9 www.example.com +noall +answer
$ www.example.com. 51240 IN A 198.51.100.10
Eski adres. Ortadaki sayıya bak.
> 86400 ve 51240 ne demek? | TTL, yani cevabın saniye olarak saklanma süresi. Yetkili sunucu "bunu 24 saat saklayabilirsin" diyor. Çözümleyicinin elindeki eski kopyanın ömrünün bitmesine 51.240 saniye, yaklaşık 14 saat kalmış.
### Neden yarısı?
Her çözümleyici kaydı farklı saatte öğrendi, her birinin süresi farklı saatte bitiyor. Değişiklikten hemen önce soran biri 24 saat boyunca eski adresi verir. DNS "yayılmaz", **eski kopyaların süresi dolar.**
Zincirde birden çok kopya vardır: tarayıcı, işletim sistemi, evdeki modem, operatörün çözümleyicisi. Senin bilgisayarında düzelmesi, herkeste düzeldiği anlamına gelmez.
> Kaydı şimdi geri alırsan ne olur? | Yeni adresi öğrenmiş olanlar bu kez onu 24 saat saklar. Karışıklık bitmez, ters yönde yeniden başlar.
### Bugün ne yapılır?
Kopyaları uzaktan silemezsin. Yapılacak şey, eski adresi **kullanışlı** tutmaktır:
- Eski sunucu kapatılmaz. Gelen isteği yeni sunucuya aktaran bir vekil (reverse proxy) yapılır.
- Eski sunucudaki sitede sipariş alınıyorsa kapatılır, iki ayrı veritabanı oluşmasın.
- TTL'in süresi dolduktan sonra, trafik sayacı sıfıra yaklaşınca kapatılır.
### Doğru taşıma takvimi
| Zaman | İş
| 2 gün önce | TTL 86400'den 300'e düşürülür
| 1 gün bekle | Eski TTL'li kopyaların hepsi ölür
| Taşıma günü | Kayıt değiştirilir. En kötü durumda 5 dakika karışıklık olur
| 2 gün sonra | Sorun yoksa TTL yeniden yükseltilir, eski sunucu kapatılır
TTL'i kayıtla **aynı anda** düşürmek işe yaramaz. Kopyalar eski kaydı eski TTL ile öğrenmiştir, yeni TTL'den haberleri olmaz.
### Olmayan kaydın da kopyası tutulur
Yeni bir alt alan adı açtın, denedin, "bulunamadı" dedi. Kaydı ekledin, hâlâ bulunamıyor. Çünkü "böyle bir isim yok" cevabı da saklanır. Buna **negatif önbellek** denir, süresi alan adının SOA kaydından gelir. Kural: kaydı eklemeden önce sorgulama.
### Bir kişi hâlâ eskisini görüyor
İki gün geçti, tek bir çalışan eski siteye gidiyor. Çözümleyici doğru cevap veriyor, bilgisayar yanlış yere gidiyor. Bilgisayardaki **hosts** dosyası DNS'ten önce okunur. Sunucu testinde oraya bir satır eklenmiş ve unutulmuş.
$ 198.51.100.10  www.example.com
! Bir taşıma planı görürsen ilk sorun şu olsun: TTL ne zaman düşürüldü? Cevap yoksa taşımayı bir gün ertelemek, bir gün boyunca şikâyet dinlemekten ucuzdur.
? DNS değişikliği neden herkese aynı anda ulaşmaz? | Her çözümleyici eski cevabı kendi öğrendiği andan itibaren TTL süresi kadar saklar.
? TTL ne zaman düşürülmelidir? | Taşımadan en az eski TTL süresi kadar önce.

## Fiber abonede ışık var, internet yok
Eve fiber gelmiş bir abone arıyor. Dün modemi fabrika ayarına döndürmüş, o günden beri internet yok. Cihazda PON ışığı sabit yanıyor, LOS sönük, internet ışığı kırmızı.
### Işıkların dili
| Işık | Durum | Anlamı
| LOS | Kırmızı yanıyor | Optik sinyal yok. Fiber kopuk, bükük veya takılı değil
| PON | Yanıp sönüyor | Sinyal var, santraldeki cihaza kayıt sürüyor
| PON | Sabit | Kayıt tamam, optik taraf çalışıyor
| İnternet | Kırmızı | Oturum açılamıyor
> Sahaya çıkıp fiber ölçmek gerekir mi? | Şimdilik hayır. PON sabit yanıyorsa cihaz santralle konuşuyor. Sorun daha üst katmanda aranmalı.
### Optiği yine de sayıyla doğrula
Cihazın arayüzünde alınan optik güç −19,5 dBm yazıyor. Yaygın GPON alıcılarında (B+ sınıfı) alt sınır **−27 dBm**, üst sınır −8 dBm civarındadır. −19,5 rahat bir değerdir.
| Alınan güç | Yorum
| −8 ile −25 dBm | İyi
| −25 ile −27 dBm | Sınırda. Hava değişince kopabilir
| −27'den düşük | Yetersiz. Bükülme, kirli konnektör veya fazla ayırıcı kaybı
| −8'den yüksek | Alıcı doyabilir, zayıflatıcı gerekir
Sayılar negatiftir: −30, −20'den **daha zayıftır**.
### Oturum neden açılmıyor?
Bu hatta internet **PPPoE** ile açılıyor. Oturum dört adımla başlar:
1. **PADI:** Modem "sunucu var mı?" diye yayın yapar.
2. **PADO:** Sunucu "ben varım" der.
3. **PADR:** Modem oturum ister.
4. **PADS:** Sunucu oturum numarası verir. Ardından kullanıcı adı ve parola denetlenir.
Modemin kaydı:
$ PPPoE: sending PADI
$ PPPoE: sending PADI
$ PPPoE: timeout waiting for PADO
> Kullanıcı adı mı yanlış? | Hayır. Kullanıcı adına daha sıra gelmedi. PADI'ye hiç cevap yok, istek sunucuya ulaşmıyor. Parola hatası olsaydı PADO ve PADS görünür, sonra kimlik doğrulama hatası yazardı.
### İstek nerede kayboluyor?
Operatör, internet, televizyon ve telefon trafiğini aynı fiberde ayrı **VLAN**'larla taşır. Modem, internet trafiğine doğru VLAN etiketini takmazsa santral çerçeveyi tanımaz ve atar. Fabrika ayarına dönünce bu numara silinmiş.
Arayüzde WAN bağlantısının VLAN alanı boş. Operatörün verdiği numara yazıldı, kaydedildi:
$ PPPoE: sending PADI
$ PPPoE: received PADO
$ PPPoE: session established
$ PPP: authentication failed
Şimdi yeni bir hata var ve bu **iyi haber**. Bir katman yukarı çıktık. Fabrika ayarı kullanıcı adını da silmişti. Bilgiler girildi, internet ışığı yeşile döndü.
### Belirtiden katmana
| Gördüğün | Bakacağın yer
| LOS kırmızı | Fiber, konnektör, ek
| PON yanıp sönüyor | Kayıt: seri numarası, optik güç
| PADI var, PADO yok | VLAN numarası, santral tarafı
| Kimlik doğrulama hatası | Kullanıcı adı, parola, hesap durumu
| Oturum var, site açılmıyor | DNS, MTU (PPPoE'de 1492)
Tabloyu yukarıdan aşağı okuduğunda OSI modelini görürsün: fiziksel, veri bağlantısı, oturum, uygulama. Katmanlar ezber için değil, **nerede duracağını bilmek** için vardır.
! Fiber ucuna gözünle bakma. Işık görünmezdir ama göze zarar verebilir. Konnektörü takmadan önce temizle, kirli uç birkaç dB kayıp yazdırır.
? PADI gönderiliyor, PADO gelmiyorsa parola denenmiş midir? | Hayır. Parola, oturum kurulduktan sonra sorulur. Sorun daha alttadır.
? −26 dBm ölçtün, internet çalışıyor. Ne yaparsın? | Sınıra çok yakın. Konnektörü temizler, bükülmeleri kontrol eder ve yeniden ölçersin.

# proje | Ofis ağı projesi

## 1. İhtiyacı çıkarmak
Bu modülde tek bir iş yapacağız: üç katlı bir ofisin ağını sıfırdan kurmak. Beş ders boyunca aynı şirketle çalışacaksın. Her dersin sonunda elinde, bir müşteriye verebileceğin bir belge parçası olacak.
### Şirket
84 kişi çalışıyor. Birinci katta karşılama ve satış, ikinci katta yazılım ve destek, üçüncü katta yönetim ve muhasebe var. Şu anki ağ bir ev modemi ve masa altlarında dolaşan küçük switch'ler. Yeni binaya taşınılacak, bina boş.
### Önce sormak
Müşteri "hızlı internet istiyoruz" der. Bu bir ihtiyaç değil, bir dilektir. İhtiyacı sorular çıkarır:
| Soru | Aldığımız cevap | Ağa etkisi
| Ağ bir saat durursa ne olur? | Destek ekibi çalışamaz, para kaybederiz | Yedekli çekirdek ve ikinci hat
| Telefonlar nasıl? | IP telefon olacak | PoE, ses VLAN'ı, öncelik
| Misafir geliyor mu? | Her gün 20 – 30 kişi | Ayrı misafir ağı
| Kamera ve kartlı kapı? | 12 kamera, 4 kapı | PoE, ayrı VLAN
| Üç yıl sonra kaç kişisiniz? | 110 olabiliriz | Büyüme payı
| Dosyalar nerede? | Bir kısmı içerideki sunucuda | Sunucu VLAN'ı
> Listede hangi soru en çok para belirler? | İlki. "Bir saat durursa ne olur?" cevabı, tek cihaz mı yoksa her şeyden iki tane mi alınacağını belirler.
### Sayım
Port hesabı tahminle değil sayımla yapılır. IP telefonun arkasında bilgisayar için ikinci bir port vardır, bu yüzden masa başına **tek kablo** yeter.
| Ne | 1. kat | 2. kat | 3. kat | Toplam
| Masa | 20 | 36 | 28 | 84
| Access point | 3 | 3 | 3 | 9
| Kamera | 6 | 3 | 3 | 12
| Yazıcı | 2 | 2 | 2 | 6
| Kartlı kapı | 2 | 1 | 1 | 4
| **Toplam port** | 33 | 45 | 37 | 115
### İnternet hattı
Çalışanların yarısının aynı anda ortalama 4 Mbps kullandığını varsayalım:
= 84 × 0,5 × 4 Mbps = 168 Mbps
Görüntülü toplantılar **yukarı yönü** de doldurur, bu yüzden simetrik hat istenir. 300 Mbps simetrik fiber ana hat olur. Yedek olarak başka operatörden, başka güzergâhtan gelen daha ucuz bir hat alınır. İki hat aynı kanaldan geçiyorsa bir kazma ikisini de koparır.
Ses az yer kaplar. Bir görüşme yaklaşık 100 kbps'tir, 20 eşzamanlı görüşme 2 Mbps eder. Sesin derdi hız değil, gecikme ve kayıptır.
### Başarının tanımı
Proje bitince neyin "tamam" sayılacağını şimdi yaz:
- Çekirdek cihazlardan biri kapanınca kesinti 5 saniyeyi geçmez.
- Ana internet hattı kopunca bir dakika içinde yedekten çıkılır.
- Misafir, şirket içindeki hiçbir adrese ulaşamaz.
- Her odada Wi-Fi sinyali −67 dBm veya daha güçlüdür.
Bu dört cümle son derste test listesine dönüşecek. Ölçülemeyen hedef, teslim günü tartışma çıkarır.
! Keşfe gittiğinde tavan arasına, elektrik panosuna ve kabin konacak odaya da bak. Kabin odasında su borusu, klima veya boş priz durumu, planı masadaki her çizimden çok değiştirir.
? IP telefon kullanılan masaya neden tek kablo yeter? | Telefonun içinde küçük bir switch vardır. Bilgisayar telefona, telefon duvara bağlanır.
? İki internet hattı aynı kanaldan gelirse ne kaybedersin? | Yedekliliği. Tek bir kazı ikisini birden koparır.

## 2. Kablo, kabin ve cihaz seçimi
İhtiyaç elde. Şimdi 115 portu taşıyacak cihazları ve kabloları seçeceğiz. Kural: hesabı önce yap, kataloğa sonra bak.
### Kabin yeri
Bakır kabloda duvardaki priz ile kabin arası en çok **90 metre** olabilir. Patch kablolarla birlikte toplam 100 metre. Katlar 40 × 25 metre, kabin ortaya yakın konursa en uzak kablo yaklaşık 50 metredir. Her kata bir kabin, birinci kattakine ayrıca çekirdek cihazlar ve sunucu.
Masalara **Cat6A** çekilir. Bugün 1 Gbps yeter, ama duvarın içindeki kablo 15 yıl kalır. Access point'lere **ikişer** kablo çekilir. İkinci kablo bugün boş durur, yeni nesil cihaz geldiğinde tavanı yeniden açtırmaz.
Katlar arası fiberdir. Her kattan çekirdeğe **iki ayrı** hat, mümkünse binanın iki farklı şaftından.
### Port sayısı
%20 büyüme payı ekle:
| Kat | Bugün | %20 payla | Switch
| 1 | 33 | 40 | 1 × 48 port
| 2 | 45 | 54 | 1 × 48 + 1 × 24 port
| 3 | 37 | 45 | 1 × 48 port
> İkinci katta 45 port var, 48'lik switch yetmez mi? | Bugün yeter, ama üç boş port kalır. İlk büyümede yeniden cihaz almak, kabin düzeltmek ve kesinti yapmak gerekir. Ayrıca iki switch olunca biri bozulduğunda bütün kat susmaz.
### PoE bütçesi
Port sayısı tutan bir switch, gücü yetmediği için cihazların yarısını açmayabilir. İkinci katı hesaplayalım:
| Cihaz | Adet | Birim | Toplam
| Telefon | 36 | 7 W | 252 W
| Access point | 3 | 20 W | 60 W
| Kamera | 3 | 9 W | 27 W
| Kapı | 1 | 8 W | 8 W
= 252 + 60 + 27 + 8 = 347 W
= 347 × 1,25 = 434 W (pay dahil)
İki switch'in toplam PoE bütçesi en az 434 W olmalı. Tek switch'e bakıp "370 W yazıyor, yeter" demek, ilk büyümede telefonların kapanması demektir.
### Çekirdek
Katlardan gelen dört switch, iki çekirdek switch'e bağlanır. Her kat switch'inden ikisine de birer 10 Gbps fiber gider. Çekirdek switch'ler **3. katman** işi yapar: VLAN'lar arası geçiş ve ağ geçidi buradadır.
> Neden iki çekirdek? | İlk derste "bir saat durursa para kaybederiz" cevabını aldık. Tek çekirdek, bütün binanın tek arıza noktası olurdu.
### Malzeme listesi
| Parça | Adet
| 48 port PoE switch | 3
| 24 port PoE switch | 1
| 3. katman çekirdek switch | 2
| Güvenlik duvarı | 2
| Access point | 9
| 10 Gbps fiber modül | 20
| Kabin ve kesintisiz güç kaynağı | 3
Fiber modülün sayısı nereden geldi? Dört kat switch'i, her birinden iki hat: sekiz hat. Her hattın iki ucu: on altı modül. İki çekirdek switch de birbirine iki hatla bağlanır, dört modül de oradan gelir. Bunu unutan çok olur, cihazlar gelir ama bağlanacak modül yoktur.
### Kesintisiz güç
IP telefon ve kapı PoE'den beslenir. Elektrik gidince switch kapanırsa telefonlar ve kapılar da kapanır. Kapıların elektriksiz kaldığında **açık mı kilitli mi** kalacağı bir can güvenliği konusudur, yangın yönetmeliğine göre belirlenir ve ağcının tek başına vereceği bir karar değildir.
! Kabine giden her kablonun iki ucunu da çekerken etiketle. "Sonra etiketleriz" denilen 115 kablo, tek tek test cihazıyla aranır.
? Dört switch, her biri iki fiberle çekirdeğe bağlıysa kaç fiber modül gerekir? | On altı. Sekiz hat, her hatta iki uç.
? PoE bütçesine neden %25 pay eklenir? | Yeni cihazlar, soğuk havada daha çok çeken kameralar ve açılıştaki yüksek tüketim için.

## 3. VLAN ve adres planı
Cihazlar seçildi. Şimdi kim kiminle konuşabilir, hangi adresi alır, bunu kâğıda dökeceğiz. Bu ders bittiğinde ağın haritası tamam olacak.
### Neye göre bölünür?
Yeni başlayanlar VLAN'ı **kata göre** böler: birinci kat VLAN 1, ikinci kat VLAN 2. Oysa VLAN'ın asıl faydası güvenliktir. Muhasebecinin bilgisayarıyla koridordaki kamera aynı katta diye aynı ağda olmamalı. Bu yüzden **işleve göre** böleceğiz.
| VLAN | Ad | Ağ | Kullanılabilir
| 10 | Personel | 10.40.10.0/23 | 510
| 20 | Telefon | 10.40.20.0/24 | 254
| 30 | Misafir | 10.40.30.0/23 | 510
| 40 | Kamera ve kapı | 10.40.40.0/24 | 254
| 50 | Yazıcı | 10.40.50.0/24 | 254
| 60 | Sunucu | 10.40.60.0/24 | 254
| 99 | Yönetim | 10.40.99.0/24 | 254
VLAN numarası üçüncü oktette görünüyor. 10.40.40.17 gören biri, tabloya bakmadan "kamera" der.
> 84 kişi için personel ağı neden /23? | Her dizüstü hem kabloyla hem Wi-Fi ile bağlanır, iki adres alır. 84 kişi 168 adres eder. 110 kişiye çıkınca 220. /24'ün 254 adresi sınıra dayanır.
### /23 nerede başlar?
/23 iki tane /24 büyüklüğündedir ve üçüncü okteti **çift** olan yerde başlar. 10.40.10.0/23, 10.40.10.0'dan 10.40.11.255'e kadardır. Bu yüzden 11'i başka bir ağa veremezsin. 10.40.30.0/23 de 31'i kapsar. Planda 11 ve 31 bilerek boş bırakıldı. Misafir ağına çalışanların kişisel telefon, saat ve tabletleri de bağlanacağı için /24 dar gelirdi.
### Her ağın içi
| Aralık | Kullanım
| .1 | Sanal ağ geçidi
| .2 ve .3 | İki çekirdek switch'in kendi adresi
| .4 – .20 | Sabit adresli cihazlar
| .21 ve sonrası | DHCP havuzu
### DHCP süreleri
Kira süresi, cihazın ne kadar kaldığına göre seçilir:
- **Personel:** 8 saat. Bir iş günü.
- **Misafir:** 2 saat. Günde 30 kişi gelir geçer, adresler çabuk boşalsın.
- **Telefon, kamera:** 8 gün. Yerinden oynamaz.
- **Yazıcı, sunucu:** Rezervasyon veya sabit adres.
### Kim kime ulaşabilir?
Önce cümleyle yaz, kurala sonra çevir:
| Kimden | Kime | İzin
| Personel | Sunucu, yazıcı, internet | Evet
| Telefon | Yalnızca santral sunucusu | Evet
| Misafir | Yalnızca internet | Evet
| Misafir | Şirket içi her yer | **Hayır**
| Kamera | Yalnızca kayıt sunucusu | Evet
| Kamera | İnternet | **Hayır**
| Yönetim ağına | Yalnızca BT ekibi | Evet
> Kameranın internete çıkması neden engellenir? | Kameralar nadiren güncellenir ve ele geçirilmesi kolay cihazlardır. İnternete çıkamayan kamera dışarıya görüntü sızdıramaz, saldırıda da kullanılamaz.
### Çakışma denetimi
Personel evden VPN ile bağlanacak. Ev modemlerinin çoğu 192.168.0.0/24 veya 192.168.1.0/24 dağıtır. Şirket ağı da bunlardan biri olsaydı evdeki bilgisayar "bu adres zaten yanımda" der, paketi tünele sokmazdı. 10.40.0.0 seçmemizin bir sebebi de budur.
### Tek satırda şirket
Bütün ağlar 10.40.0.0/16 içinde. İleride ikinci şube açılırsa ona 10.41.0.0/16 verilir. İki şube birbirini tek satırlık birer rotayla bilir:
$ ip route 10.41.0.0 255.255.0.0 10.40.99.254
! Planı bir kişinin bilgisayarındaki dosyada tutma. Ortak bir yerde dursun, üzerinde son değiştirenin adı ve tarihi olsun. İki farklı sürümü olan plan, plansızlıktan daha tehlikelidir.
? VLAN'ı kata göre bölmenin sakıncası nedir? | Aynı kattaki farklı güven düzeyindeki cihazlar aynı ağa düşer, aralarına kural koyamazsın.
? 10.40.30.0/23 kullanılırken 10.40.31.0/24 başka işe verilebilir mi? | Hayır, 10.40.31.0 – 10.40.31.255 zaten /23'ün ikinci yarısıdır.

## 4. Cihazları yapılandırmak
Kâğıttaki plan komuta dönüşüyor. Sıra önemlidir: önce çekirdek, sonra katlar, en son kullanıcı portları. Komutlar yaygın kurumsal switch'lerin diline göre yazıldı, başka üreticide sözcükler değişir, mantık aynı kalır.
### Çekirdek: VLAN ve ağ geçidi
Birinci çekirdek switch:
$ vlan 10
$  name PERSONEL
$ vlan 30
$  name MISAFIR
$ interface vlan 10
$  ip address 10.40.10.2 255.255.254.0
$  vrrp 10 ip 10.40.10.1
$  vrrp 10 priority 110
$  ip helper-address 10.40.60.10
İkinci çekirdekte adres 10.40.10.3 olur, priority satırı yazılmaz (varsayılan 100). Kullanıcılar ağ geçidi olarak yalnızca **10.40.10.1**'i bilir. Birinci switch kapanırsa ikinci bu adresi üstlenir.
> Neden iki cihazın kendi adresi de var? | VRRP mesajlarını kendi adresleriyle gönderirler. Yönetim ve arıza ararken de hangi cihazla konuştuğunu bilmen gerekir.
### STP kökü
Kök seçimi şansa bırakılırsa en eski ve en zayıf switch kök olabilir. Ağ geçidinin etkin olduğu cihaz kök yapılır:
$ spanning-tree vlan 10,20,30,40,50,60,99 root primary
İkinci çekirdeğe [[root secondary]]. Kök ile etkin ağ geçidi **aynı cihaz** olmazsa trafik iki çekirdek arasında gereksiz gidip gelir.
### Kat switch'i: yukarı hat
$ interface range te1/0/1-2
$  switchport mode trunk
$  switchport trunk native vlan 999
$  switchport trunk allowed vlan 10,20,30,40,50,99
Sunucu VLAN'ı (60) listede yok, çünkü katlarda sunucu yok. Trunk'a yalnızca **gereken** VLAN girer. Native VLAN olarak hiçbir yerde kullanılmayan 999 seçildi.
### Kat switch'i: masa portu
$ interface range g1/0/1-36
$  switchport mode access
$  switchport access vlan 10
$  switchport voice vlan 20
$  spanning-tree portfast
$  spanning-tree bpduguard enable
Bilgisayar 10, telefon 20 numaralı VLAN'da. Biri bu porta kendi switch'ini takarsa BPDU Guard portu kapatır.
### DHCP koruması
$ interface range te1/0/1-2
$  ip dhcp snooping trust
$ exit
$ ip dhcp snooping vlan 10,20,30,40
$ ip dhcp snooping
### Misafir kuralı
$ ip access-list extended MISAFIR
$  permit udp any any eq 67
$  deny ip any 10.0.0.0 0.255.255.255
$  deny ip any 172.16.0.0 0.15.255.255
$  deny ip any 192.168.0.0 0.0.255.255
$  permit ip any any
$ interface vlan 30
$  ip access-group MISAFIR in
> İlk satır olmasaydı ne olurdu? | Misafir ilk adresini yine alırdı, çünkü o istek yayındır. Ama kira yenileme isteği doğrudan 10.40.60.10'a gider ve ikinci satırda engellenirdi. Bağlantı bir süre sonra kopar, sebebi zor bulunurdu.
Misafire DNS olarak dışarıdaki bir sunucu verilir. İçerideki DNS verilseydi ikinci satır onu da keserdi.
### Kamera kuralı
Kayıt ve kapı denetim sunucusu 10.40.60.20:
$ ip access-list extended KAMERA
$  permit udp any any eq 67
$  permit ip any host 10.40.60.20
$  deny ip any any log
Son satır zaten gizli olarak vardır. Açıkça yazmanın sebebi **log**: bir kamera dışarı çıkmaya çalışırsa kaydı düşer.
### Yönetim
$ no ip http server
$ line vty 0 15
$  transport input ssh
$  access-class YONETIM in
Telnet ve şifresiz web kapalı. SSH'a yalnızca yönetim ağından girilir. Kullanılmayan portlar kapatılır ve 999'a alınır.
! Her cihazda bir ayar değiştirdiğinde önce [[show]] ile gözünle gör, sonra bir sonrakine geç. Altı cihaza aynı anda yapıştırılan yanlış satır, altı cihazda birden aranır.
? STP kökü ile etkin VRRP cihazı neden aynı olmalı? | Trafik zaten ağ geçidine gidecek. Kök başka cihazsa yol uzar, iki çekirdek arasındaki hat gereksiz dolar.
? Trunk'ta neden bütün VLAN'lara izin verilmez? | Gereksiz yayın trafiği taşınır ve bir kattaki sorun başka katlara yayılır. Güvenlik için de yüzey küçülür.

## 5. Test, teslim ve ilk ay
Işıkların yanması projenin bittiğini göstermez. İlk derste yazdığımız dört hedefi şimdi ölçeceğiz. Testi taşınmadan **önce** yaparsın, çünkü çalışanlar geldikten sonra hiçbir cihazı rahatça kapatamazsın.
### Kablo testi
115 kablonun her biri test cihazından geçirilir ve sonuçlar saklanır. "Hepsi çalışıyor" yetmez. Çiftleri ayrılmış bir kablo bağlantı kurar, ama 1 Gbps yerine 100 Mbps'e düşer. Kaydı elinde olan ekip, altı ay sonra "bu kablo baştan mı bozuktu?" sorusuna cevap verebilir.
### Erişim testi
İzin tablosundaki her satır iki yönlü denenir. **Olmaması gerekeni** denemek, olması gerekeni denemek kadar önemlidir.
| Deney | Beklenen
| Personelden dosya sunucusuna | Açılır
| Misafirden 10.40.60.10'a ping | Cevap gelmez
| Misafirden internete | Açılır
| Kameradan internete | Cevap gelmez, kayıt düşer
| Personelden switch'e SSH | Reddedilir
> Misafir testini neden kendi bilgisayarınla değil, misafir Wi-Fi'ına bağlı bir cihazla yaparsın? | Kuralı gerçek yolundan sınamak için. Yönetim ağındaki bilgisayarın o kurala hiç uğramaz.
### Yedeklilik testi
Sürekli ping açıkken tek tek arıza yarat:
$ ping -i 0.2 10.40.10.1
1. Bir katın yukarı hatlarından birini çek. Birkaç kayıp paket görmelisin.
2. Birinci çekirdeği **elektriğinden** kapat. Hedef: 5 saniyeden kısa.
3. Birinciyi yeniden aç. Dönüşte de kesinti ölç.
4. Ana internet hattını çek. Hedef: bir dakikadan kısa.
Saniyede beş ping gidiyor. 17 kayıp gördüysen:
= 17 × 0,2 = 3,4 saniye kesinti
Üçüncü adım çoğunlukla atlanır, oysa sorun orada çıkar. Çekirdek açılır, ağ geçidini hemen üstlenir, ama yukarı hattı henüz hazır değildir. Trafik kısa süre boşluğa gider. Çözüm, üstlenmeyi geciktirmektir:
$ vrrp 10 preempt delay minimum 60
### Wi-Fi ölçümü
Her odada telefonla değil, ölçüm uygulamasıyla dolaş. Hedef −67 dBm'di. Toplantı odası kapısı **kapalıyken** ölç, çünkü toplantı kapı kapalıyken yapılır.
### Teslim dosyası
- Kat planı üzerinde priz ve kablo numaraları
- Fiziksel bağlantı çizimi ve mantıksal (VLAN) çizim
- Adres planı ve izin tablosu
- Her cihazın seri numarası, garanti bitişi, yapılandırma yedeği
- Test sonuçları
- Arıza olunca aranacak kişiler ve operatör abone numaraları
Parolalar bu dosyaya yazılmaz. Parola kasasında durur, dosyada yalnızca kasanın yeri yazar.
> Dosyanın işe yaradığını nasıl anlarsın? | Projede olmayan birine ver ve bir soru sor: "3. katta 12 numaralı priz hangi porta gidiyor?" İki dakikada bulabiliyorsa dosya iyidir.
### İlk ay
Yeni ağ ilk ayında kendini tanıtır. İzlemeye şunları al: yukarı hat kullanımı, port hataları, alınan optik güç, PoE tüketimi, DHCP havuz doluluğu. Bir ayın sonunda **normalin ne olduğunu** bilirsin. Alarm sınırları o zaman konur. Normali bilmeden konan sınır ya hiç çalmaz ya da herkes onu susturur.
### Projeye geri bak
İhtiyaç, sayım, cihaz, adres, kural, ayar, test, belge. Ağ mühendisliği işinin çoğu bu sırayı bozmamaktır. Komutlar üreticiye göre değişir, sıra değişmez.
! Teslimden önce çalışan bütün cihazların yapılandırmasını dışarı al ve birini **boş bir cihaza geri yükle**. Hiç denenmemiş yedek, yedek sayılmaz.
? Saniyede 5 ping giderken 20 paket kaybolduysa kesinti kaç saniyedir? | 4 saniye. 20 × 0,2 = 4.
? Yedeklilik testinde kapatılan cihazı geri açmak neden ayrıca ölçülür? | Cihaz, yukarı hattı hazır olmadan ağ geçidini üstlenirse dönüşte ikinci bir kesinti olur.
`;

/* Soru, doğru cevap, yanlışlar, açıklama */
const SORULAR = {
temel: [
["2000 km fiberde tek yön yayılma gecikmesi yaklaşık ne kadardır?", "10 ms", ["1 ms", "20 ms", "0,12 ms"], "Fiberde ışık saniyede yaklaşık 200.000 km gider. 2000 / 200.000 = 0,01 saniye."],
["1500 baytlık paketin 100 Mbps hatta iletim süresi nedir?", "0,12 ms", ["1,2 ms", "0,015 ms", "12 ms"], "1500 × 8 = 12.000 bit. 12.000 / 100.000.000 = 0,00012 saniye."],
["Hattı 1 Gbps’ten 10 Gbps’e çıkarmak hangi gecikmeyi değiştirmez?", "Yayılma gecikmesi", ["İletim gecikmesi", "Kuyruk gecikmesi", "İletim ve kuyruk gecikmesi"], "Yayılma yalnızca mesafeye ve ortama bağlıdır. Hız artınca bitler hatta daha çabuk basılır ama daha hızlı yol almaz."],
["1 Gbps hat ve 100 ms RTT için bant genişliği gecikme çarpımı kaçtır?", "12,5 MB", ["1,25 MB", "100 MB", "125 KB"], "1.000.000.000 × 0,1 = 100 Mbit. 8’e bölünce 12,5 MB."],
["Her biri %99,9 erişilebilir iki yedekli cihazın toplam erişilebilirliği nedir?", "%99,9999", ["%99,8", "%99,95", "%99,99"], "İkisinin birden bozuk olma olasılığı 0,001 × 0,001 = 0,000001. 1’den çıkar."],
["48 × 1 Gbps kullanıcı portu ve 2 × 10 Gbps yukarı hattı olan switch’te aşırı abonelik oranı nedir?", "2,4 : 1", ["4,8 : 1", "24 : 1", "1,2 : 1"], "48 Gbps / 20 Gbps = 2,4."],
["Bir RFC’nin geçerliliğini anlamak için önce hangi satıra bakılır?", "Obsoletes / Obsoleted by", ["Yazar listesi", "Sayfa sayısı", "Abstract"], "Yeni bir RFC eskisini geçersiz kılmış olabilir. TCP için RFC 793 yerine RFC 9293 geçerlidir."],
["Yönlendirme ve ACL aramasında \"fark etmez\" bitlerini destekleyen bellek hangisidir?", "TCAM", ["CAM", "NVRAM", "Flash"], "CAM tam eşleşme arar, TCAM üçüncü durumu, yani \"fark etmez\"i de tutar."],
["Ağdaki herkese aynı anda gönderilen iletime ne denir?", "Broadcast", ["Unicast", "Multicast", "Anycast"], "Broadcast (yayın) aynı ağdaki bütün cihazlara gider. Multicast yalnızca gruba üye olanlara ulaşır."],
["Hangi cihaz farklı IP ağlarını birbirine bağlar?", "Router", ["Hub", "Switch (2. katman)", "Patch panel"], "Router hedef IP adresine bakar ve paketi ağlar arasında taşır."],
["100 Mbps bir hat saniyede en fazla kaç megabayt indirir?", "12,5 MB", ["100 MB", "10 MB", "800 MB"], "1 bayt 8 bittir. 100 / 8 = 12,5."],
["Hub ile switch arasındaki temel fark nedir?", "Hub gelen sinyali bütün portlara kopyalar, switch hedef porta gönderir", ["Hub kablosuz cihazları, switch yalnızca kablolu cihazları bağlar", "Hub IP adresine bakarak, switch port numarasına bakarak karar verir", "Hub ağları birbirine bağlar, switch internete çıkışı sağlar ve adres dağıtır"], "Switch MAC adres tablosu tutar. Hub yalnızca sinyali tekrarlar."],
["Sesli görüşmede konuşmanın kesik kesik gelmesi en çok hangisiyle ilgilidir?", "Jitter ve paket kaybı", ["Bant genişliğinin fazla olması", "MAC adresinin uzunluğu", "DNS kaydının türü"], "Ses paketleri düzenli aralıkla gelmelidir. Gecikme dalgalanır veya paket kaybolursa ses bozulur."],
["Fiber internet bağlantısında evdeki uç cihazın adı nedir?", "ONT", ["OLT", "Splitter", "DSLAM"], "ONT evdedir, OLT santraldedir. Splitter fiberi aradaki evlere pasif olarak böler."],
["Yönlendirici yayınları (broadcast) ne yapar?", "Geçirmez, her arayüzü ayrı yayın alanıdır", ["Bütün arayüzlerine kopyalayıp gönderir", "Yalnızca varsayılan rotanın olduğu arayüze gönderir", "Şifreleyip geçirir"], "Yayın alanını router sınırlar. DHCP gibi yayınlar başka ağa geçmek için relay ister."],
["Her cihazın merkezdeki tek switch’e bağlandığı topoloji hangisidir?", "Yıldız", ["Halka", "Bus", "Full mesh"], "Yıldızda bir kablo koparsa yalnızca o cihaz etkilenir. Merkezdeki switch bozulursa herkes etkilenir."],
["4 router full mesh bağlanacak. Kaç bağlantı gerekir?", "6", ["4", "8", "12"], "Formül n × (n − 1) / 2. 4 × 3 / 2 = 6."],
["Bir ucu full, diğer ucu half duplex kalan bağlantıda ne görülür?", "Bağlantı kurulur ama çok yavaştır", ["Port ışığı yanmaz, bağlantı hiç kurulmaz", "Cihaz DHCP’den adres alamaz", "Hız iki katına çıkar"], "Duplex uyuşmazlığında çarpışma ve hata oluşur. Bağlantı çalışıyor gibi görünür, performans çok düşer."],
["Şehirler arasındaki şubeleri bağlayan ağa ne denir?", "WAN", ["LAN", "WLAN", "PAN"], "WAN geniş alan ağıdır ve genellikle operatör altyapısı kullanır."],
["Üç katmanlı kampüs tasarımında bilgisayarlar hangi katmandaki switch’e takılır?", "Erişim (access)", ["Çekirdek (core)", "Dağıtım (distribution)", "Spine"], "Uç cihazlar erişim katmanına bağlanır. Dağıtım bunları toplar, çekirdek hızla taşır."]
],
kablo: [
["SNR 30 dB, doğrusal oran olarak kaçtır?", "1000", ["30", "300", "100"], "10 üzeri (30 / 10) = 1000."],
["3000 Hz gürültüsüz kanalda 4 sinyal seviyesiyle en fazla hız nedir?", "12.000 bps", ["6000 bps", "24.000 bps", "3000 bps"], "Nyquist: 2 × 3000 × log₂(4) = 12.000."],
["Sinyal −3 dB zayıfladı. Güç ne oldu?", "Yarıya indi", ["Üçte bire indi", "%3 azaldı", "Onda bire indi"], "−3 dB gücün yaklaşık yarısıdır, −10 dB onda biri."],
["Verici −3 dBm, toplam kayıp 8,4 dB. Alınan güç nedir?", "−11,4 dBm", ["5,4 dBm", "−5,4 dBm", "−25,2 dBm"], "dBm’den dB çıkarılır: −3 − 8,4 = −11,4."],
["8B/10B kodlamanın verimi nedir?", "%80", ["%97", "%50", "%125"], "Her 8 veri biti için hatta 10 bit gider."],
["Veri merkezinde PUE 2,0 ne demektir?", "Her watt bilişim için bir watt da diğer işlere gidiyor", ["Tesis, tükettiği enerjinin iki katı iş üretiyor demektir", "Her kabinde iki ayrı güç kaynağı bulunduğunu gösterir", "Tier II sınıfı"], "PUE, toplam enerjinin bilişim cihazlarına giden enerjiye oranıdır. İdeali 1,0’dır."],
["Patch panelin görevi nedir?", "Sabit kabloyu sonlandırıp değişikliği ara kabloyla yapmak", ["Zayıflayan sinyali güçlendirip 100 metrenin ötesine taşımak", "Portları VLAN’lara ayırıp yayınları sınırlamak", "PoE sağlamak"], "Pasif bir parçadır. Asıl kablo yerinden oynamaz, yalnızca ara kablo değişir."],
["10GBASE-T’nin Cat6’da 55 metreyle sınırlı olmasının asıl sebebi nedir?", "Komşu kablolardan gelen gürültü (alien crosstalk)", ["PoE yüzünden ısınan damarların direncinin artması", "Sinyalin uzun kabloda geç varıp çarpışmaya yol açması", "MTU"], "500 MHz’e kadar kullanılan sinyalde komşu kablo etkisi belirleyicidir. Cat6A bunu denetler."],
["OTDR izinde tepe yapmadan ani düşüş neyi gösterir?", "Füzyon ek veya bükülme", ["Fiberin kopuk ucu", "Cihaza yakın ölü bölge", "Konnektör bağlantısı"], "Konnektör ve kopuk uç ışığı yansıttığı için tepe yapar. Ek ve bükülme yalnızca kayıp üretir."],
["Bakır Ethernet kanalında en fazla toplam uzunluk kaç metredir?", "100", ["50", "185", "500"], "90 m sabit kablo ve toplam 10 m ara kablo. (Cat8 bunun dışındadır, 30 m’dir.)"],
["T568B’de 1 numaralı pinde hangi renk vardır?", "Beyaz-turuncu", ["Beyaz-yeşil", "Mavi", "Kahverengi"], "T568B sırası: beyaz-turuncu, turuncu, beyaz-yeşil, mavi, beyaz-mavi, yeşil, beyaz-kahve, kahve."],
["T568A ile T568B arasında hangi çiftler yer değiştirir?", "Turuncu ve yeşil", ["Mavi ve kahverengi", "Mavi ve turuncu", "Yeşil ve kahverengi"], "Mavi ve kahverengi çiftin yeri iki standartta da aynıdır."],
["Kablo 1 Gbps yerine 100 Mbps’te bağlanıyor. En olası sebep nedir?", "Çiftlerden biri kopuk veya temassız", ["DNS sunucusu geç yanıt veriyor", "Portun VLAN numarası yanlış girilmiş", "IP adresi çakışıyor"], "100 Mbps iki çiftle çalışır, gigabit dört çiftin hepsini ister. Çiftlerden biri eksikse hız düşer."],
["10 Gbps’i 100 metreye kadar taşıyabilen en düşük kategori hangisidir?", "Cat6A", ["Cat5e", "Cat6", "Cat5"], "Cat6 10 Gbps’i en fazla 55 metreye taşır. 100 metre için Cat6A gerekir."],
["Tek modlu fiberin çekirdek çapı yaklaşık kaç mikrondur?", "9", ["50", "62,5", "125"], "50 ve 62,5 çok modlu fiberdir. 125 ise kılıfın (cladding) çapıdır."],
["Yeşil renkli fiber konnektör ne anlama gelir?", "APC, ucu 8 derece eğik", ["UPC, ucu tamamen düz parlatılmış", "Çok modlu fiber", "Bakır konnektör"], "APC yeşil, UPC mavidir. İkisi birbirine takılmamalıdır."],
["Hangi sinyal seviyesi daha güçlüdür?", "−18 dBm", ["−24 dBm", "−27 dBm", "−30 dBm"], "dBm eksi değerlerde sıfıra yakın olan güçlüdür."],
["802.3at (PoE+) porttan en fazla kaç watt verir?", "30 W", ["15,4 W", "60 W", "90 W"], "802.3af 15,4 W, 802.3at 30 W, 802.3bt Tip 3 60 W, Tip 4 90 W."],
["Switch’te CRC hatası sürekli artıyor. Önce nereye bakarsın?", "Kablo ve konnektöre", ["DNS kayıtlarına", "Yönlendirme tablosuna", "DHCP havuzuna"], "CRC hatası çerçevenin yolda bozulduğunu gösterir. Sebep çoğunlukla fizikseldir."],
["Fiberde kopuğun kaçıncı metrede olduğunu hangi cihaz bulur?", "OTDR", ["Ton üretici", "Multimetre", "Kablo test cihazı (bakır)"], "OTDR ışık darbesi gönderir ve geri yansımadan mesafeyi hesaplar."],
["Krimplerken bir çiftin açık kalan kısmı en fazla ne kadar olmalı?", "13 mm", ["3 cm", "5 cm", "Fark etmez"], "Sarım açıldıkça çiftler birbirini etkiler. Yüksek hızda hata üretir."],
["GPON’da indirme yönü hangi dalga boyundadır?", "1490 nm", ["1310 nm", "850 nm", "1625 nm"], "İndirme 1490 nm, yükleme 1310 nm’dir. Böylece tek fiberden iki yön birlikte geçer."]
],
osi: [
["TCP’de üç tekrar ACK gelince cwnd ne olur? (Reno)", "Yarıya iner", ["1 MSS olur", "İkiye katlanır", "Değişmez"], "Tekrar ACK, ağın hâlâ paket taşıdığını gösterir. 1 MSS’e inmek zaman aşımında olur."],
["Yavaş başlangıçta cwnd nasıl büyür?", "Her RTT’de iki katına çıkar", ["Her RTT’de yalnızca 1 MSS artar", "Alıcı izin verene kadar sabit kalır", "Her saniye 1 MSS artar"], "Her onay için 1 MSS eklenir, bu da RTT başına ikiye katlanma demektir."],
["64 KB pencere ve 100 ms RTT ile tek TCP bağlantısı en fazla kaç Mbps alır?", "Yaklaşık 5,2", ["Yaklaşık 52", "Yaklaşık 0,65", "Yaklaşık 640"], "65.535 × 8 / 0,1 = 5,2 Mbps. Hat hızı bunu değiştirmez."],
["Akış denetimi ile tıkanıklık denetimi neyi korur?", "Sırasıyla alıcıyı ve ağı", ["Sırasıyla ağı ve alıcıyı", "İkisi de alıcıyı", "İkisi de ağı"], "rwnd alıcının tamponunu, cwnd aradaki ağı gözetir."],
["QUIC’in HTTP/2’ye göre çözdüğü temel sorun hangisidir?", "Hat başı tıkanması", ["İstemcide port tükenmesi", "DNS çözümleme gecikmesi", "MTU sınırı"], "TCP’de tek kayıp bütün akışları bekletir. QUIC her akışı ayrı sıralar."],
["MTU 1500 iken seçeneksiz TCP’nin MSS değeri nedir?", "1460", ["1480", "1500", "1440"], "20 bayt IP ve 20 bayt TCP başlığı çıkar."],
["Karn algoritması neyi söyler?", "Yeniden gönderilen segmentten RTT ölçme", ["Her onayda tıkanıklık penceresini 1 MSS artır", "Üç tekrar onay gelmeden yeniden gönderme", "Küçük parçaları birleştir"], "Onayın ilk mi, ikinci gönderime mi ait olduğu bilinemez."],
["IPv4 başlığında Protocol alanı 6 ise içinde ne vardır?", "TCP", ["UDP", "ICMP", "OSPF"], "6 TCP, 17 UDP, 1 ICMP, 89 OSPF."],
["EtherType 0x0806 neyi gösterir?", "ARP", ["IPv4", "IPv6", "802.1Q etiketi"], "0x0800 IPv4, 0x86DD IPv6, 0x8100 802.1Q etiketidir."],
["Yönlendirici (router) paketi iletirken asıl olarak hangi katmandaki bilgiye bakar?", "Ağ (3)", ["Veri bağı (2)", "Taşıma (4)", "Fiziksel (1)"], "Router hedef IP adresine bakar. IP adresi 3. katmanın, yani ağ katmanının bilgisidir."],
["2. katman switch çerçeveyi hangi adrese bakarak iletir?", "Hedef MAC adresi", ["Hedef IP adresi", "Hedef port numarası", "Kaynak IP adresi"], "Hedef MAC adresini tablosunda arar ve yalnızca o porta gönderir."],
["4. katmanda TCP ile taşınan veri birimine ne denir?", "Segment", ["Paket", "Çerçeve", "Bit"], "Sıra şöyledir: segment (4), paket (3), çerçeve (2), bit (1)."],
["3. katmandaki veri birimi hangisidir?", "Paket", ["Segment", "Çerçeve", "Bit"], "IP başlığı eklenen segment, 3. katmanda paket adını alır."],
["2. katmandaki veri birimi hangisidir?", "Çerçeve", ["Paket", "Segment", "Bit"], "Pakete MAC adreslerini taşıyan Ethernet başlığı eklenince çerçeve olur."],
["Kablo kopuk. Sorun hangi katmandadır?", "Fiziksel (1)", ["Veri bağı (2)", "Ağ (3)", "Uygulama (7)"], "Kablo, konnektör ve sinyal 1. katmanın konusudur."],
["ping komutu hangi protokolü kullanır?", "ICMP", ["TCP", "ARP", "SNMP"], "ping, ICMP yankı isteği gönderir ve yankı yanıtı bekler. TCP veya UDP portu kullanmaz."],
["Hangisi teslimi onaylar ve kaybolan parçayı yeniden gönderir?", "TCP", ["UDP", "IP", "ICMP"], "TCP sıra numarası ve onay kullanır. UDP kullanmaz, bu yüzden daha hafiftir."],
["TCP bağlantısı hangi sırayla kurulur?", "SYN, SYN-ACK, ACK", ["ACK, SYN, SYN-ACK", "SYN, ACK, FIN", "SYN-ACK, SYN, ACK"], "İstemci SYN gönderir, sunucu SYN-ACK ile yanıtlar, istemci ACK ile tamamlar."],
["Paket bir router’dan geçerken hangisi değişir? (NAT yok)", "Kaynak ve hedef MAC adresi", ["Kaynak ve hedef IP adresi", "Kaynak ve hedef port numarası", "Yalnızca hedef IP adresi"], "Her adımda yeni çerçeve yazılır, MAC adresleri değişir. IP adresleri baştan sona aynı kalır."],
["Paketin döngüde sonsuza dek dolaşmasını hangi alan önler?", "TTL", ["MTU", "FCS", "VLAN etiketi"], "Her router TTL’i bir azaltır. Sıfır olunca paket atılır."],
["Ethernet’te varsayılan MTU kaç bayttır?", "1500", ["1024", "576", "9000"], "1500 bayt taşınabilecek IP paketinin boyudur. 9000 civarı olanlara jumbo frame denir."],
["Kapalı bir TCP portuna bağlanmayı deneyince sunucudan çoğunlukla ne gelir?", "RST", ["SYN-ACK", "FIN", "DHCP Offer"], "RST \"burada dinleyen yok\" demektir. Hiç yanıt gelmemesi ise arada engel olduğunu düşündürür."],
["HTTP/3 hangi taşıma protokolü üzerinde çalışır?", "UDP (QUIC)", ["TCP", "ICMP", "SCTP"], "QUIC UDP üzerinde çalışır, onay ve şifrelemeyi kendi yapar."],
["TCP/IP modelinde OSI’nin 5, 6 ve 7. katmanları hangi katmanda toplanır?", "Uygulama", ["Taşıma", "İnternet", "Ağ erişimi"], "TCP/IP modelinin dört katmanı: uygulama, taşıma, internet, ağ erişimi."]
],
ip: [
["MTU 1500 hatta parçalanan paketin ikinci parçasında ofset alanı kaçtır?", "185", ["1480", "1500", "370"], "İlk parça 1480 bayt taşır. Ofset 8 baytlık birimle yazılır: 1480 / 8 = 185."],
["\"Parçalama gerekli\" mesajı hangi ICMP tür ve kodudur?", "Tür 3, kod 4", ["Tür 11, kod 0", "Tür 8, kod 0", "Tür 5, kod 1"], "Yol MTU’sunu bulmak bu mesaja dayanır. Engellenirse kara delik oluşur."],
["IPv6’da ARP’ın yerini ne alır?", "NDP (ICMPv6)", ["DHCPv6", "IGMP", "SLAAC"], "Komşu sorgusu ve yanıtı ICMPv6 tür 135 ve 136’dır."],
["SLAAC’ta istemci ağ öneğini nereden öğrenir?", "Router Advertisement mesajından", ["DHCPv6 sunucusunun verdiği kiradan", "Komşunun gönderdiği ARP yanıtından", "DNS’ten"], "Router /64 öneki RA (tür 134) ile duyurur."],
["Kuruma verilen /48 içinden kaç adet /64 çıkar?", "65.536", ["256", "4096", "16"], "64 − 48 = 16 bit. 2 üzeri 16 = 65.536."],
["Belgelerde örnek olarak kullanılması için ayrılmış ağ hangisidir?", "203.0.113.0/24", ["192.168.0.0/16", "100.64.0.0/10", "169.254.0.0/16"], "192.0.2.0/24, 198.51.100.0/24 ve 203.0.113.0/24 belgelere ayrılmıştır."],
["IPv6’da paketi kim parçalayabilir?", "Yalnızca gönderen", ["Her router", "Yalnızca son router", "Hiç kimse"], "Router sığmayan paketi düşürür ve \"Packet Too Big\" gönderir."],
["Aynı IP adresinin birçok yerdeki sunucuya verilmesine ne denir?", "Anycast", ["Multicast", "Broadcast", "NAT"], "Yönlendirme kullanıcıyı en yakın sunucuya götürür. 1.1.1.1 böyle çalışır."],
["Hangisi özel (private) IP adresidir?", "172.20.5.9", ["172.33.5.9", "11.0.0.4", "193.168.1.1"], "Özel aralıklar 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31) ve 192.168.0.0/16’dır."],
["Hangisi özel IP adresi DEĞİLDİR?", "172.32.0.1", ["10.200.3.4", "172.31.255.1", "192.168.200.7"], "172.16.0.0/12 aralığı 172.31.255.255’te biter."],
["Bilgisayarda 169.254.12.7 adresi görünüyor. Ne anlarsın?", "DHCP sunucusundan adres alamamış", ["İnternete doğrudan, NAT olmadan bağlı", "VPN tüneline başarıyla bağlanmış", "IPv6 kullanıyor"], "169.254.0.0/16 APIPA aralığıdır. Cihaz DHCP’den yanıt alamayınca kendine buradan adres verir."],
["127.0.0.1 adresi neyi gösterir?", "Cihazın kendisini", ["Ağ geçidini", "DNS sunucusunu", "Ağdaki herkesi"], "Loopback adresidir. Ping gidiyorsa cihazın TCP/IP yığını çalışıyordur."],
["IPv4 adresi kaç bittir?", "32", ["48", "64", "128"], "IPv4 32, MAC 48, IPv6 128 bittir."],
["Evdeki birçok cihaz tek genel IP ile internete nasıl çıkar?", "PAT, bağlantıları port numarasıyla ayırır", ["Router hepsine aynı MAC adresini verir", "DNS bütün iç adresleri tek isimde birleştirir", "VLAN adresleri gizler"], "PAT (NAT overload) her bağlantıya farklı bir dış port verir ve tabloda eşleştirir."],
["Modemin WAN adresi 100.72.14.3. Ne anlama gelir?", "CGNAT arkasındasın", ["Sabit genel IP’n var", "Modem bozuk", "IPv6 kullanıyorsun"], "100.64.0.0/10 operatörlerin CGNAT aralığıdır. Dışarıdan port yönlendirme çalışmaz."],
["2001:0db8:0000:0000:0000:00a1:0000:0001 adresinin doğru kısaltması hangisidir?", "2001:db8::a1:0:1", ["2001:db8::a1::1", "2001:db8::a1:1", "21:db8::a1:0:1"], "Çift iki nokta yalnızca bir kez kullanılır ve en uzun sıfır dizisinin yerine yazılır. Kalan sıfır grubu 0 olarak yazılır."],
["fe80:: ile başlayan IPv6 adresi hangi türdür?", "Link-local", ["Global unicast", "Multicast", "Loopback"], "fe80::/10 yalnızca bulunduğu bağlantıda geçerlidir, router’dan geçmez."],
["IPv6’da ARP’ın yerini ne aldı?", "NDP", ["DHCP", "STP", "SLAAC"], "Neighbor Discovery Protocol komşuların MAC adresini multicast ile bulur."],
["Varsayılan ağ geçidi için hangisi doğrudur?", "Cihazla aynı alt ağda olmalıdır", ["Her zaman .254 ile bitmelidir", "İnternetten erişilebilen genel bir IP olmalıdır", "DNS sunucusuyla aynı olmalıdır"], "Cihaz ağ geçidine doğrudan ulaşabilmelidir. Bunun için aynı alt ağda olması gerekir."],
["Onaltılık AC onluk düzende kaçtır?", "172", ["112", "160", "192"], "A = 10, C = 12. 10 × 16 + 12 = 172."]
],
switch: [
["Ethernet’te en küçük çerçeve neden 64 bayttır?", "Gönderen çarpışmayı fark edebilsin diye", ["CRC alanı tek başına o kadar yer tuttuğu için", "IP ve TCP başlıkları tam sığsın diye", "Switch tamponu yüzünden"], "10 Mbps’te 51,2 mikrosaniyelik gidiş dönüş 512 bit, yani 64 bayt eder."],
["VXLAN’ın VNI alanı kaç bittir?", "24", ["12", "16", "32"], "24 bit yaklaşık 16 milyon ağ verir. VLAN’da 12 bit, 4094 ağ vardır."],
["VXLAN paketleri hangi taşıma ile gider?", "UDP 4789", ["TCP 179", "UDP 500", "TCP 4789"], "Ethernet çerçevesi UDP içine konur, altındaki IP ağı ECMP ile dağıtır."],
["48 × 25 Gbps sunucu ve 6 × 100 Gbps yukarı hattı olan leaf’in oranı nedir?", "2 : 1", ["3 : 1", "4 : 1", "1 : 2"], "1200 / 600 = 2."],
["Wi-Fi neden çarpışmayı algılamak yerine önlemeye çalışır?", "Gönderirken kendi sinyali başkasını duymasını engeller", ["Şifreleme açıkken çarpışan çerçeveler ayırt edilemediği için", "Kanal genişliği algılama devresine yetmediği için", "Havada çarpışma olmadığı için"], "Bu yüzden CSMA/CA, her çerçeveye onay ve gerekirse RTS/CTS kullanılır."],
["Hiç ayar yapılmazsa hangi switch STP kökü olur?", "En küçük MAC adresli olan", ["En çok bağlı portu olan", "En son açılan ve en yeni olan", "En hızlı olan"], "Öncelikler eşitse köprü kimliğindeki MAC belirler. Bu çoğu zaman en eski cihazdır."],
["Spine-leaf yapısında kapasite nasıl artırılır?", "Spine ekleyerek", ["Leaf’leri birbirine bağlayarak", "STP önceliğini değiştirerek", "VLAN sayısını azaltarak"], "Her yeni spine bütün leaf’lere bir yol daha ekler, ECMP hepsini kullanır."],
["802.1Q etiketindeki PCP alanı ne işe yarar?", "Çerçevenin önceliğini taşır", ["Çerçevenin geldiği portu gösterir", "VLAN numarasını taşır", "Hatayı denetler"], "3 bittir, 0–7 arası QoS önceliği verir."],
["MAC flapping mesajı en çok neyi düşündürür?", "2. katman döngüsü", ["Dolu DHCP havuzu", "Yanlış DNS", "Zayıf fiber"], "Aynı MAC iki porttan sürekli yer değiştiriyorsa çerçeveler dönüyordur."],
["Switch MAC tablosunu hangi adrese bakarak doldurur?", "Gelen çerçevenin kaynak MAC adresi", ["Gelen çerçevenin hedef MAC adresi", "Kaynak IP adresi", "Hedef port numarası"], "Çerçeve hangi porttan geldiyse göndereni o porttadır. İletirken ise hedef MAC’e bakar."],
["Switch hedef MAC adresini tablosunda bulamazsa ne yapar?", "Geldiği port dışındaki bütün portlara gönderir", ["Varsayılan ağ geçidine sorup yanıtını bekler", "Çerçeveyi atar ve göndericiye haber verir", "Göndericiye geri yollar"], "Buna taşırma (flooding) denir. Hedef yanıt verince switch yerini öğrenir. (VLAN varsa yalnızca o VLAN’ın portlarına gider.)"],
["Aynı ağdaki bir IP adresinin MAC adresini hangi protokol bulur?", "ARP", ["DNS", "DHCP", "ICMP"], "Cihaz \"bu IP kimde?\" diye yayın yapar. IP’nin sahibi kendi MAC adresiyle yanıt verir."],
["Başka ağdaki bir sunucuya giden çerçevede hedef MAC kimindir?", "Varsayılan ağ geçidinin", ["Uzaktaki sunucunun ağ kartının", "Switch’in", "DNS sunucusunun"], "Hedef IP sunucunundur ama çerçeve önce ağ geçidine gider."],
["Bir MAC adresi kaç bittir?", "48", ["32", "64", "128"], "12 onaltılık basamakla yazılır."],
["VLAN 10’daki bir bilgisayar yayın yaptı. Kim duyar?", "Yalnızca VLAN 10’daki portlar ve VLAN 10’u taşıyan trunk’lar", ["Hangi VLAN’da olursa olsun switch’teki bütün açık portlar", "Yalnızca VLAN 10’un ağ geçidi olan router", "Hiç kimse"], "Her VLAN ayrı bir yayın alanıdır."],
["VLAN 10 ile VLAN 20’nin haberleşmesi için ne gerekir?", "3. katman yönlendirme", ["Daha uzun kablo", "Aynı MAC adresi", "İkinci bir DNS sunucusu"], "Farklı VLAN’lar farklı ağlardır. Aralarında router veya 3. katman switch yönlendirme yapar."],
["Trunk üzerinde VLAN etiketini hangi standart tanımlar?", "802.1Q", ["802.11", "802.3af", "802.1X"], "802.11 Wi-Fi, 802.3af PoE, 802.1X ise ağ erişim denetimidir."],
["802.1Q etiketinde VLAN numarası için kaç bit vardır?", "12", ["8", "16", "4"], "12 bit 4096 değer verir. 0 ve 4095 ayrılmış olduğu için 1–4094 kullanılabilir."],
["Trunk’ta etiketsiz taşınan VLAN’a ne denir?", "Native VLAN", ["Voice VLAN", "Yönetim VLAN’ı", "Özel VLAN"], "Trunk’ın iki ucunda aynı olmalıdır."],
["Tek bilgisayarın bağlandığı port normalde nasıl ayarlanır?", "Access", ["Trunk", "Kapalı", "Native"], "Uç cihaz tek VLAN’dadır ve etiket beklemez."],
["Yedek bağlantılı switch’lerde döngüyü hangi protokol önler?", "STP", ["ARP", "DHCP", "NTP"], "Spanning Tree fazla yolu bekletir. Döngü olsaydı yayınlar çoğalarak dolaşırdı."],
["STP’de kök köprü nasıl seçilir?", "En küçük köprü kimliğine sahip switch", ["En çok portu olan switch", "En yeni switch", "En büyük MAC adresine sahip switch"], "Önce öncelik değeri, eşitse MAC adresi karşılaştırılır. Küçük olan kazanır."],
["PortFast hangi porta açılmalıdır?", "Bilgisayar gibi uç cihazın takıldığı porta", ["İki switch’i birbirine bağlayan trunk porta", "Köke giden en kısa yoldaki kök porta", "Bütün portlara"], "Switch’e giden portta açılırsa kısa süreli döngü oluşabilir."],
["İki kabloyu tek mantıksal bağlantı yapan standart protokol hangisidir?", "LACP", ["STP", "VRRP", "CDP"], "LACP ile EtherChannel kurulur. Kapasite toplanır, biri kopunca diğeri devam eder."],
["Trunk’a VLAN 30’u eskileri silmeden eklemek için hangisi yazılır?", "switchport trunk allowed vlan add 30", ["switchport trunk allowed vlan 30", "switchport access vlan 30", "vlan 30 trunk"], "\"add\" yazılmazsa liste yalnızca 30 kalır, diğer VLAN’lar kesilir."]
],
yol: [
["Dijkstra algoritması hangi durumda yanlış sonuç verebilir?", "Negatif maliyet varsa", ["Düğüm sayısı çoksa", "Eşit maliyetli yol varsa", "Çizge döngü içeriyorsa"], "Kesinleşen düğüme sonradan daha ucuz yol çıkabilir. Bellman-Ford negatif maliyeti kaldırır."],
["BGP’de giden trafiğin yolunu seçmek için en uygun özellik hangisidir?", "LOCAL_PREF", ["MED", "AS_PATH uzatma", "ORIGIN"], "LOCAL_PREF kendi AS’inde geçerlidir ve AS_PATH’ten önce bakılır."],
["BGP komşuluğu çalışırken hangi durumu gösterir?", "Established", ["Active", "Full", "OpenSent"], "Active bağlanmaya çalışıyor demektir. Full, OSPF durumudur."],
["BGP döngüyü nasıl önler?", "Kendi AS numarasını listede görürse reddeder", ["Her adımda TTL’i azaltıp sıfırda paketi atar", "Yedek yolları bekleyen durumda tutar", "Split horizon ile"], "AS_PATH geçilen bütün AS’leri taşır."],
["Ethernet’te 10 OSPF router’ı olan ağda kaç Full komşuluk oluşur?", "17", ["45", "10", "9"], "DR ve BDR 8’er router ile ve birbiriyle Full olur: 8 × 2 + 1 = 17."],
["OSPF komşuluğu ExStart’ta takılıyorsa ilk neye bakılır?", "MTU uyuşmazlığına", ["Varsayılan rotanın yönüne", "NAT kuralına", "STP köküne"], "Veritabanı tanım paketleri büyüktür. MTU farklıysa değişim başlamaz."],
["Peering’den öğrenilen rotayı başka bir sağlayıcıya duyurmaya ne denir?", "Rota sızıntısı", ["Rota özetleme", "Transit", "Anycast"], "Eş ve sağlayıcı rotaları yalnızca müşterilere duyurulur."],
["RPKI neyi doğrular?", "Öneki duyuran AS’in yetkili olduğunu", ["İki komşu arasındaki trafiğin şifreli olduğunu", "Seçilen yolun en kısa yol olduğunu", "Komşunun parolasını"], "Adres sahibi ROA kaydıyla hangi AS’in duyurabileceğini imzalar."],
["RIP’te sonsuz sayılan adım sayısı kaçtır?", "16", ["15", "255", "100"], "En fazla 15 adım geçerlidir, 16 ulaşılamaz demektir."],
["Tabloda 10.0.0.0/8, 10.1.0.0/16 ve 10.1.1.0/24 var. 10.1.1.50’ye giden paket hangisini kullanır?", "10.1.1.0/24", ["10.0.0.0/8", "10.1.0.0/16", "Varsayılan rota"], "Üçü de uyuyor. En uzun maske, yani en ayrıntılı satır kazanır."],
["0.0.0.0/0 neyi ifade eder?", "Varsayılan rota", ["Loopback adresi", "Yayın adresi", "Geçersiz rota"], "Her adrese uyar. Daha ayrıntılı satır yoksa kullanılır."],
["Hangi kaynağın yönetimsel uzaklığı (AD) daha küçüktür?", "Statik rota", ["OSPF", "RIP", "EIGRP (iç)"], "Statik 1, EIGRP 90, OSPF 110, RIP 120. Küçük olan tercih edilir."],
["Şube A’dan B’ye rota yazdın, ping yine başarısız. En olası eksik nedir?", "B’den A’ya dönüş rotası", ["A’da ikinci bir DNS sunucusu", "İki şube arasında native VLAN", "Daha uzun kablo"], "Paket ulaşsa da yanıtın dönebilmesi için B’nin de A’nın ağını bilmesi gerekir."],
["traceroute hangi alanı kullanarak yoldaki router’ları bulur?", "TTL", ["MTU", "Kaynak MAC", "VLAN etiketi"], "TTL 1’den başlayıp artar. Süresi dolan her router kendini bildirir."],
["traceroute’ta ortadaki tek satır * * * gösteriyor, sonrakiler normal. Ne anlarsın?", "O router yanıt vermiyor, arıza sayılmaz", ["Bağlantı o router’da kopuk, operatörü aramak gerekir", "DNS çalışmıyor", "Kablo takılı değil"], "Sonraki satırlar yanıt veriyorsa paketler oradan geçiyordur."],
["OSPF maliyeti varsayılan olarak neye göre hesaplanır?", "Bant genişliğine", ["Router sayısına", "Kablo uzunluğuna", "Paket boyuna"], "Varsayılan formül 100 Mbps / bağlantı hızıdır. RIP ise adım sayısına bakar."],
["OSPF komşuluğu için iki tarafta hangisi FARKLI olmalıdır?", "Router kimliği (router ID)", ["Hello ve dead süreleri, saniye olarak", "Area numarası", "Alt ağ maskesi"], "Area, maske ve süreler aynı olmalıdır. Router kimliği ise her cihazda tektir."],
["İnternette operatörler arası yönlendirmede hangi protokol kullanılır?", "BGP", ["OSPF", "RIP", "STP"], "BGP otonom sistemler arasında yol bilgisini taşır."],
["İki router’ı tek sanal ağ geçidi adresinin arkasına koyan standart protokol hangisidir?", "VRRP", ["LACP", "NAT", "ARP"], "VRRP standarttır, HSRP üreticiye özel, benzer bir çözümdür."],
["RIP’te bir ağ en fazla kaç adım uzakta olabilir?", "15", ["7", "30", "255"], "16 adım \"ulaşılamaz\" sayılır."],
["ip route 0.0.0.0 0.0.0.0 198.51.100.1 200 satırındaki 200 ne işe yarar?", "Rotayı yedek yapar", ["Hızı 200 Mbps’e sınırlar", "200 saniye bekler", "200 numaralı VLAN’ı seçer"], "200 yönetimsel uzaklıktır. Daha küçük AD’li rota varken bu satır tabloya girmez."],
["İki şubenin de iç ağı 192.168.1.0/24. Site-to-site VPN kurulunca ne olur?", "Adresler çakıştığı için yönlendirme çalışmaz", ["VPN adresleri kendiliğinden değiştirir, sorun kalmaz", "İki ağ birleşir, hız iki katına çıkar", "Yalnızca DNS çalışmaz"], "Router hedefin yerelde mi uzakta mı olduğunu ayırt edemez. Aralıklardan birini değiştirmek veya NAT gerekir."]
],
hizmet: [
["DHCP istemcisi yenilemeyi ilk ne zaman ister?", "Kiranın %50’sinde", ["Kira bitince", "%87,5’inde", "Her saat başı"], "T1 yarıda unicast ile dener. Olmazsa T2’de, %87,5’te yayınla sorar."],
["p = 23, g = 5, gizli sayılar 6 ve 15 ise Diffie-Hellman ortak sırrı kaçtır?", "2", ["8", "19", "5"], "5⁶ mod 23 = 8, 5¹⁵ mod 23 = 19. 19⁶ mod 23 = 2."],
["TLS 1.3 el sıkışması kaç RTT sürer?", "1", ["2", "3", "4"], "İstemci anahtar payını ilk mesajda yollar. TLS 1.2’de 2 RTT gerekir."],
["İleri gizlilik (forward secrecy) ne sağlar?", "Sunucu anahtarı çalınsa da eski oturumlar çözülemez", ["Bağlantı kesilse bile oturum kaldığı yerden devam eder", "Sertifikanın süresi dolsa da bağlantı güvenli sayılır", "DNS şifrelenir"], "Oturum anahtarları geçici Diffie-Hellman ile üretilir ve saklanmaz."],
["Ses trafiği hangi DSCP değeriyle işaretlenir?", "EF (46)", ["CS1 (8)", "AF31 (26)", "0"], "EF, düşük gecikmeli öncelikli kuyruk içindir. CS1 en düşük sınıftır."],
["10 metrede 5 GHz sinyali 2,4 GHz’e göre yaklaşık ne kadar zayıf gelir?", "6 dB", ["1 dB", "20 dB", "60 dB"], "Serbest uzay kaybı 20 log f ile artar. 5 / 2,4 oranı yaklaşık 6,4 dB eder."],
["QoS ne zaman etkili olur?", "Hat tıkandığında", ["Her zaman hız artırır", "Yalnızca Wi-Fi’da", "Hat boşken"], "QoS bant genişliği üretmez, sıkışınca kimin önce geçeceğini belirler."],
["Bir portun trafiğini kimin yaptığını hangi araç gösterir?", "NetFlow", ["Syslog", "SNMP", "LLDP"], "SNMP toplam baytı verir. NetFlow kaynak, hedef ve porta göre ayırır."],
["İki güvenlik duvarında gidiş ve dönüş farklı yoldan geçerse ne olur?", "İkinci duvar bağlantıyı tanımaz, düşürür", ["Yük paylaşıldığı için trafik iki kat hızlanır", "NAT kendiliğinden kapanır, adresler görünür", "Hiçbir şey değişmez"], "Durum tablosunda SYN kaydı yoktur. Tablolar eşlenmeli veya yol simetrik olmalıdır."],
["DHCP snooping hangi saldırıyı önler?", "Sahte DHCP sunucusunu", ["SYN selini", "DNS yansıtmayı", "Kaba kuvveti"], "Yalnızca güvenilen porttan gelen DHCP yanıtlarına izin verir."],
["DHCP’nin dört adımı hangi sıradadır?", "Discover, Offer, Request, Acknowledge", ["Offer, Discover, Acknowledge, Request", "Request, Offer, Discover, Acknowledge", "Discover, Request, Offer, Acknowledge"], "Baş harfleri DORA’dır."],
["DHCP sunucusu başka bir ağdaysa router’da ne gerekir?", "DHCP relay (ip helper-address)", ["Port yönlendirme (UDP 67 ve 68)", "Native VLAN", "EtherChannel"], "İlk istek yayındır ve router’dan geçmez. Relay onu sunucuya unicast olarak taşır."],
["Yazıcıya DHCP ile hep aynı adresin verilmesini ne sağlar?", "Rezervasyon", ["Kira süresini kısaltmak", "Relay", "APIPA"], "Rezervasyonda IP, cihazın MAC adresine bağlanır."],
["Alan adının e-posta sunucusunu hangi DNS kaydı gösterir?", "MX", ["A", "CNAME", "PTR"], "A isimden IPv4’e, CNAME isimden isme, PTR IP’den isme çevirir."],
["8.8.8.8’e ping gidiyor ama hiçbir site adıyla açılmıyor. İlk şüphen ne olur?", "DNS", ["Kablo", "Varsayılan ağ geçidi", "Switch döngüsü"], "IP ile ulaşılabiliyorsa yol sağlamdır. İsim çözülemiyor demektir."],
["2,4 GHz’de birbirine karışmayan 20 MHz’lik kanal üçlüsü hangisidir?", "1, 6, 11", ["1, 2, 3", "1, 5, 9", "2, 4, 6"], "Kanallar 5 MHz arayla dizilir, her biri yaklaşık 20 MHz kaplar. Üst üste binmemesi için en az 5 kanal ara gerekir."],
["Hangi Wi-Fi güvenlik ayarı bugün kullanılmamalıdır?", "WEP", ["WPA3", "WPA2 (AES)", "WPA2-Enterprise"], "WEP dakikalar içinde kırılabilir."],
["Erişim listesinde (ACL) hiçbir satır uymazsa ne olur?", "Paket engellenir", ["Paket geçer", "Router yeniden başlar", "Paket yavaşlatılır"], "Her ACL’in sonunda görünmeyen bir \"deny any\" vardır."],
["ACL’in ilk satırı \"permit ip any any\". Altındaki \"deny\" satırları ne işe yarar?", "Hiçbir işe yaramaz", ["Önce onlar uygulanır", "Yalnızca gece çalışır", "Yarısını engeller"], "Kurallar yukarıdan aşağıya okunur ve ilk uyan uygulanır."],
["Genişletilmiş ACL genelde nereye konur?", "Kaynağa yakın", ["Hedefe yakın", "Yalnızca çekirdek switch’e", "DNS sunucusuna"], "Ayrıntılı baktığı için istenmeyen trafiği ağı boşuna dolaşmadan durdurur."],
["Stateful güvenlik duvarının farkı nedir?", "Bağlantıyı hatırlar, yanıta kendiliğinden izin verir", ["Yalnızca MAC adresine bakar, IP’yi hiç görmez", "Kuralları aşağıdan yukarıya doğru okur ve sonuncuyu uygular", "Kablosuz çalışır"], "İçeriden başlayan bağlantının dönüş trafiği için ayrıca kural yazman gerekmez."],
["Tek kullanıcıda sorun var, yanındakiler çalışıyor. Önce nereye bakarsın?", "O kullanıcının kablosuna, portuna ve IP ayarına", ["Çekirdek switch’in işlemci ve bellek kullanımına", "Operatör hattına", "Bütün ağın DNS sunucusuna"], "Sorunun kapsamı yeri gösterir. Tek kişiyse sebep ona özeldir."],
["Ağa birinin getirdiği ev modemi takılınca kullanıcılar yanlış IP almaya başladı. Switch’te bunu ne engeller?", "DHCP snooping", ["PortFast", "LACP", "Native VLAN"], "DHCP yanıtına yalnızca güvenilir portlardan izin verir."],
["Arıza giderirken neden her seferinde tek şey değiştirilir?", "Neyin düzelttiğini bilmek için", ["Cihaz üst üste ayarda kilitlenmesin diye", "Lisans gerektiği için", "Daha hızlı olduğu için"], "Birkaç şeyi birden değiştirirsen sebebi bulamazsın ve arıza geri gelebilir."]
],
vaka: [
["Bir şirket ağında bilgisayar 192.168.1.37 almış, oysa ağ 10.20.0.0/24. En olası sebep nedir?", "Ağda ikinci bir DHCP sunucusu var", ["Ağ kablosu kopmuş, hiç cevap gelmemiş", "DNS kaydı eskimiş", "Kiranın süresi henüz dolmamış"], "Adres almış ama yanlış yerden almış. Cevap gelmeseydi 169.254 ile başlayan bir adres görürdün."],
["169.254.12.8 adresi ne anlatır?", "DHCP sunucusundan cevap gelmediğini", ["DNS sunucusunun değiştiğini", "Sahte bir DHCP sunucusundan adres alındığını", "Ağ geçidinin yedeğe geçtiğini"], "İşletim sistemi cevap alamayınca kendine bu aralıktan adres verir."],
["Tarayıcı hemen “bağlantı reddedildi” diyor. Bu neyi gösterir?", "Sunucuya ulaşıldı, o portta dinleyen yok", ["Paket yolda sessizce kayboluyor ve cevap beklenirken süre doluyor", "DNS çözülemiyor", "Ağ geçidi yanlış"], "Ret cevabı (RST) karşı taraftan gelir. Yolda kaybolan paket ise zaman aşımı üretir."],
["Sunucuda bağlantı SYN-RECV durumunda kalıyor. Hangi paket eksik?", "İstemcinin son ACK’i", ["İstemcinin ilk SYN’i", "Sunucunun DNS cevabı", "Ağ geçidinin ARP cevabı"], "Sunucu SYN’i almış, SYN-ACK göndermiş, el sıkışmayı bitiren ACK’i bekliyor."],
["Dönüş trafiği güvenlik duvarını atlıyor. Stateful duvar ne yapar?", "Yarım gördüğü bağlantının paketlerini atar", ["Bağlantıyı kendisi tamamlar ve iki tarafa da bildirir", "Bütün trafiği geçirir", "Adresi NAT ile değiştirir"], "SYN-ACK’i görmediği için bağlantı onun gözünde hiç kurulmamıştır."],
["10.5.8.40 adresli bilgisayarın maskesi yanlışlıkla /16 yazılmış. Hangi hedefe ulaşamaz?", "10.5.20.7", ["10.5.8.33", "8.8.8.8", "Aynı VLAN’daki yazıcıya"], "/16 maskeye göre 10.5.20.7 içeride görünür. Ağ geçidine vermek yerine ARP ile arar ve bulamaz."],
["“Destination host unreachable” cevabı bilgisayarın kendi adresinden geliyor. Ne anlarsın?", "Paket yerel ağdan hiç çıkamamış", ["Uzaktaki sunucu kapatılmış", "Yoldaki üçüncü router paketi atmış", "Hedefteki güvenlik duvarı reddetmiş"], "Cevabı bilgisayarın kendisi üretmiştir. Hedefin MAC adresini öğrenememiştir."],
["Trunk’ta 10, 20 ve 30 varken “switchport trunk allowed vlan 40” yazıldı. Sonuç nedir?", "Yalnızca 40 kalır, diğerleri kesilir", ["40 listeye eklenir, 10, 20 ve 30 olduğu gibi taşınmaya devam eder", "Komut hata verir", "Port access moduna geçer"], "Komut listeyi değiştirir. Eklemek için add sözcüğü gerekir."],
["Elle adres verilince çalışan kamera DHCP ile adres alamıyor. Sunucu başka VLAN’da. Önce neye bakarsın?", "Ağ geçidindeki DHCP relay ayarına", ["Kameranın kablosuna ve PoE gücüne", "Trunk’ın hızına", "DNS sunucusunun kaydına"], "Elle adresle çalışması kabloyu, VLAN’ı ve trunk’ı temize çıkarır. DHCP yayını VLAN dışına relay ile taşınır."],
["Modem PADI gönderiyor, PADO gelmiyor. Hangi ihtimal elenir?", "Parolanın yanlış olması", ["VLAN numarasının yanlış olması", "Santral tarafında sorun olması", "Çerçevenin yolda atılması"], "Parola, oturum kurulduktan sonra denetlenir. İstek daha sunucuya ulaşmamış."],
["DNS kaydının TTL’i 86400. Taşımadan ne kadar önce düşürülmelidir?", "En az 24 saat", ["En az 5 dakika", "Kayıtla aynı anda", "Taşımadan 24 saat sonra"], "86400 saniye 24 saattir. Eski kopyaların hepsinin süresi dolmuş olmalı."]
],
proje: [
["84 kişinin yarısı aynı anda ortalama 4 Mbps kullanıyor. Gereken hat hızı nedir?", "168 Mbps", ["336 Mbps", "42 Mbps", "84 Mbps"], "84 × 0,5 × 4 = 168 Mbps."],
["36 telefon (7 W), 3 access point (20 W) ve 3 kamera (9 W) için PoE toplamı kaçtır?", "339 W", ["252 W", "312 W", "424 W"], "36 × 7 = 252, 3 × 20 = 60, 3 × 9 = 27. Toplam 339 W."],
["Bakırda priz ile kabin arasındaki sabit kablo en çok kaç metre olabilir?", "90 m", ["100 m", "55 m", "150 m"], "Toplam sınır 100 metredir, 10 metresi iki uçtaki patch kablolara ayrılır."],
["IP telefon kullanılan masaya bilgisayar için neden ikinci kablo gerekmez?", "Telefonun içinde küçük bir switch vardır", ["Bilgisayar her zaman Wi-Fi’dan bağlanmak zorundadır", "PoE veriyi de çoğaltır", "Telefon kendi verisini hiç göndermez"], "Bilgisayar telefona, telefon duvara bağlanır. İkisi ayrı VLAN’da taşınır."],
["10.40.10.0/23 ağının son adresi hangisidir?", "10.40.11.255", ["10.40.10.255", "10.40.12.255", "10.40.13.255"], "/23 iki tane /24 kapsar: 10 ve 11."],
["Kameraların VLAN’ı neden personelden ayrılır?", "Ele geçirilen kamera diğer cihazlara ulaşamasın", ["Kameralar yalnızca VLAN 40 numarasıyla çalışabildiği için", "PoE yalnızca ayrı VLAN’da çalışır", "Görüntü daha net olsun"], "VLAN numarası serbesttir. Amaç, zayıf cihazları ayırıp aralarına kural koymaktır."],
["VRRP’de kullanıcılara ağ geçidi olarak hangi adres verilir?", "Sanal adres", ["Birinci switch’in kendi adresi", "İkinci switch’in kendi adresi", "STP kökünün MAC adresi"], "Sanal adresi o an etkin olan cihaz üstlenir. Cihaz kapanınca kullanıcı ayarı değişmez."],
["Masa portunda BPDU Guard ne işe yarar?", "Porta switch takılırsa portu kapatır", ["Porta takılan telefona ek güç verir", "Trunk’ı kendiliğinden kurar", "Yanlış DHCP cevaplarını tek tek ayıklar"], "Uç portta BPDU görülmemelidir. Görülürse oraya bir switch takılmıştır."],
["Misafir kuralında 10.0.0.0/8 engellenmeden önce neden DHCP’ye izin verilir?", "Kira yenileme isteği içerideki sunucuya gider", ["Misafir ilk adresini DNS üzerinden aldığı için", "ACL en az iki satır istediği için", "İnternet trafiği DHCP içinde taşındığı için"], "Yenileme isteği doğrudan sunucu adresine gönderilir. İzin yoksa kira bitince bağlantı kopar."],
["Saniyede 5 ping giderken 15 paket kayboldu. Kesinti kaç saniyedir?", "3 saniye", ["15 saniye", "5 saniye", "0,3 saniye"], "Paketler 0,2 saniye arayla gider. 15 × 0,2 = 3."],
["4 kat switch’i, her biri 2 fiberle çekirdeğe bağlı. Bu hatlar için kaç fiber modül gerekir?", "16", ["8", "4", "32"], "Sekiz hat var, her hattın iki ucuna birer modül takılır."]
],
protokol: [
["TCP göndericisi üç yinelenen ACK alınca ne yapar?", "Süreyi beklemeden kayıp parçayı yeniden gönderir", ["Bağlantıyı kapatıp el sıkışmayı baştan başlatır", "Pencereyi iki katına çıkarır", "UDP’ye geçer"], "Buna hızlı yeniden gönderim denir. Yinelenen ACK’ler sonraki parçaların ulaştığını gösterir."],
["Yavaş başlangıçta tıkanıklık penceresi nasıl büyür?", "Her RTT’de yaklaşık iki katına çıkar", ["Her RTT’de bir parça artar", "Hiç değişmez", "Her ACK’te yarıya iner"], "Adı yavaş olsa da üstel büyür. Eşik değerine gelince doğrusal artışa geçer."],
["IPv4 başlığında IHL alanı 5 ise başlık kaç bayttır?", "20", ["5", "40", "60"], "IHL 4 baytlık birimlerle sayar: 5 × 4 = 20."],
["DF biti açık 1500 baytlık paket, MTU’su 1400 olan hatta gelirse ne olur?", "Atılır, gönderene ICMP mesajı döner", ["İkiye bölünüp karşı tarafta router’da birleştirilir", "Sıkıştırılıp geçirilir", "Başlığı silinip geçirilir"], "DF “bölme” demektir. Router ICMP tür 3 kod 4 ile izin verilen boyu bildirir."],
["Alıcı penceresi 65.535 bayt, RTT 100 ms. En yüksek hız yaklaşık kaçtır?", "5,2 Mbps", ["52 Mbps", "0,65 Mbps", "100 Mbps"], "65.535 × 8 = 524.280 bit. 0,1 saniyede bir gönderilir: yaklaşık 5,2 Mbps."],
["1 MHz bant genişliği ve 30 dB SNR için Shannon sınırı yaklaşık kaçtır?", "10 Mbps", ["30 Mbps", "1 Mbps", "3 Mbps"], "30 dB, 1000 kat demektir. log2(1001) yaklaşık 10. 1 MHz × 10 = 10 Mbps."],
["TTL değeri sıfıra inen paketi atan router ne gönderir?", "ICMP süre aşıldı mesajı", ["TCP RST", "ARP isteği", "ICMP yankı cevabı"], "traceroute bu mesajlardan yararlanarak yoldaki router’ları bulur."],
["IPv4 başlığındaki protokol alanı 17 ise içeride ne vardır?", "UDP", ["TCP", "ICMP", "OSPF"], "TCP 6, ICMP 1, OSPF 89 numaradır."],
["1500 baytlık paketin 1 Gbps hatta iletim süresi nedir?", "12 µs", ["1,2 µs", "120 µs", "1,5 ms"], "12.000 bit / 1.000.000.000 = 0,000012 saniye."],
["TCP’de alıcının “şimdilik gönderme” demesini hangi alan sağlar?", "Pencere", ["Sıra numarası", "Acil işaretçisi", "Kaynak port"], "Pencere 0 olunca gönderen durur, alıcı yer açınca yeni pencere bildirir."]
],
plan: [
["10.8.12.0/24 ile 10.8.15.0/24 arasındaki dört ağın özeti hangisidir?", "10.8.12.0/22", ["10.8.12.0/23", "10.8.8.0/22", "10.8.0.0/20"], "Dört tane /24 iki bit eder: /22. 12, 4’ün katı olduğu için sınırda başlar."],
["10.8.13.0/24 ile 10.8.16.0/24 arasındaki dört ağ neden tek bir /22 olmaz?", "Başlangıç dördün katı değil", ["Dört ağ hiçbir zaman özetlenemez, en az sekiz gerekir", "10 ile başlayan adresler özetlenmez", "/22 yalnızca IPv6’da vardır"], "/22 üçüncü oktette 4’er atlar: 12, 16, 20. Bu dört ağ iki bloğa yayılır."],
["0.0.3.255 wildcard’ı hangi maskeye karşılık gelir?", "/22", ["/24", "/23", "/21"], "255.255.255.255’ten çıkarırsan 255.255.252.0 kalır."],
["Router’lar arası hatta /31 kullanınca kaç adres kullanılabilir?", "2", ["0", "1", "4"], "Noktadan noktaya hatta ağ ve yayın adresine gerek yoktur, iki adres de kullanılır."],
["Bir /48 IPv6 aralığından kaç tane /64 çıkar?", "65.536", ["256", "16", "4.096"], "64 − 48 = 16 bit. 2 üzeri 16 = 65.536."],
["Tabloda 10.0.0.0/8, 10.1.0.0/16 ve 10.1.2.0/24 var. 10.1.3.9 hangisine gider?", "10.1.0.0/16", ["10.1.2.0/24", "10.0.0.0/8", "Varsayılan rotaya"], "Uyan öneklerin en uzunu seçilir. /24 bu adresi kapsamaz."],
["VLSM ile bölerken neden en büyük ağdan başlanır?", "Büyük bloklar kendi sınırına otursun, boşluk kalmasın", ["Küçük ağlar yayın adresi kullanamadığı için", "Router en büyük ağı ilk sıraya yazmak zorunda olduğu için", "DHCP yalnızca büyük ağda çalışır"], "Küçükten başlarsan büyük blok için sınıra kadar atlaman gerekir ve arada boşluk kalır."]
],
kampus: [
["LACP ile birleştirilmiş 2 × 10 Gbps hatta tek bir TCP akışı en çok kaç Gbps görür?", "10", ["20", "5", "40"], "Akış tek hatta sabitlenir ki paketlerin sırası bozulmasın."],
["VXLAN kaç farklı ağ numarası sağlar?", "Yaklaşık 16 milyon", ["4094", "65.536", "Yaklaşık 4 milyar"], "VNI 24 bittir: 2 üzeri 24 = 16.777.216."],
["IPv4 üzerinde VXLAN çerçeveye yaklaşık kaç bayt ekler?", "50", ["4", "20", "500"], "Dış Ethernet 14, IP 20, UDP 8, VXLAN 8 bayt. Bu yüzden taşıyan ağda MTU büyütülür."],
["STP’de kök köprü nasıl seçilir?", "En düşük köprü kimliği kazanır", ["En çok portu olan kazanır", "En yüksek MAC adresi kazanır", "İlk açılan switch kazanır"], "Kimlik öncelik ve MAC adresinden oluşur. Önceliği elle düşürerek seçimi sen yaparsın."],
["Ethernet çerçevesinin en küçük boyu kaç bayttır?", "64", ["46", "128", "1500"], "Kısa veri 46 bayta doldurulur, başlık ve FCS ile 64 olur."],
["MLAG bağlı sunucuya ne sağlar?", "İki ayrı switch’e tek bir LACP grubuyla bağlanmayı", ["Kabloyu 200 metreye kadar uzatmayı", "STP’yi hızlandırmayı", "Tek switch’teki iki portu ayrı VLAN’lara bölmeyi"], "İki switch karşıya tek cihaz gibi görünür. Biri kapanınca bağlantı sürer."],
["EVPN, MAC adreslerini switch’ler arasında ne ile dağıtır?", "BGP", ["OSPF", "STP", "ARP yayını"], "Adresler yayınla öğrenilmek yerine kontrol düzleminde duyurulur."],
["Leaf-spine yapısında her leaf nereye bağlanır?", "Bütün spine’lara", ["Yalnızca komşu leaf’e", "Tek bir spine’a", "Bütün leaf’lere"], "Böylece iki sunucu arasındaki yol her zaman aynı uzunluktadır."],
["OM4 fiberde 10GBASE-SR en çok yaklaşık kaç metre gider?", "400", ["82", "2000", "10.000"], "OM3’te 300, OM4’te 400 metredir. Daha uzağı için tek modlu fiber gerekir."],
["Uç portta PortFast ne kazandırır?", "Port hemen iletime geçer", ["Portun hızı iki katına çıkar", "Port trunk olur", "PoE gücü artar"], "Dinleme ve öğrenme beklenmez. Bu yüzden yalnızca uç cihaz bağlı portta açılır."]
],
rota: [
["Aynı önek hem statik hem OSPF ile öğrenildi. Hangisi tabloya girer?", "Statik", ["OSPF", "İkisi birden", "Hiçbiri"], "Yönetim uzaklığı küçük olan seçilir: statik 1, OSPF 110."],
["OSPF 10.1.0.0/16, statik 10.0.0.0/8 biliyor. 10.1.5.5 hangisine gider?", "OSPF’in /16 rotasına", ["Statiğin /8 rotasına", "Varsayılan rotaya", "İkisine sırayla"], "Önekler farklıysa önce en uzun eşleşmeye bakılır. Yönetim uzaklığı yalnızca aynı önekte karşılaştırılır."],
["OSPF referansı 100 Mbps iken 1 Gbps ve 10 Gbps hatların maliyeti nedir?", "İkisi de 1", ["1 ve 10", "10 ve 1", "100 ve 1000"], "En küçük maliyet 1’dir, aradaki fark görünmez. Referans bant genişliği bütün cihazlarda büyütülür."],
["Yayın ağında OSPF DR kapanırsa görevi kim üstlenir?", "BDR", ["En yeni açılan router", "En düşük kimlikli router", "Hiç kimse, ağ durur"], "BDR komşuluklarını önceden kurmuştur, geçiş çabuk olur."],
["BGP, kendi AS numarasını yol listesinde görünce ne yapar?", "Rotayı reddeder", ["Rotayı öne alır", "Oturumu kapatır", "Numarayı siler"], "Rota dönüp dolaşıp kendisine gelmiştir. Döngü böyle önlenir."],
["BGP komşuları hangi porttan konuşur?", "TCP 179", ["UDP 520", "TCP 443", "UDP 179"], "OSPF doğrudan IP üzerinde çalışır (protokol 89), BGP ise TCP kullanır."],
["Yerel tercih (local preference) neyi etkiler?", "Kurumdan çıkan trafiğin hangi hattı seçeceğini", ["Dışarıdan gelen trafiğin hangi operatörü seçeceğini", "OSPF alan numarasını", "Paketin TTL değerini"], "AS içinde yayılır ve yüksek olan kazanır. Gelen trafiği etkilemek için AS yolu uzatma gibi yöntemler kullanılır."],
["OSPF varken yedek duracak statik rotanın yönetim uzaklığı kaç olabilir?", "200", ["1", "90", "110"], "110’dan büyük olmalı ki OSPF rotası varken devreye girmesin. Buna yüzer statik rota denir."],
["Eşit maliyetli iki yol varsa router ne yapar?", "Akışları iki yola dağıtır", ["Her zaman ilk yolu kullanır", "İki yolu da kapatır", "Her paketi iki yoldan birden gönderir"], "Buna ECMP denir. Aynı akışın paketleri aynı yoldan gider."],
["VRRP ne tür bir arızayı gizler?", "Ağ geçidi cihazının kapanmasını", ["Kullanıcı kablosunun kopmasını", "DNS kaydının yanlış girilmesini", "Sunucu diskinin dolmasını"], "Sanal adresi yedek cihaz üstlenir, kullanıcıda ayar değişmez."]
],
isletme: [
["SNMPv2c yerine v3 kullanmanın asıl sebebi nedir?", "Kimlik doğrulama ve şifreleme sağlar", ["Daha çok cihazı aynı anda izleyebilir", "TCP zorunludur", "Yalnızca v3 trap gönderebilir"], "v2c’de topluluk adı ağda açık gider, yakalayan okur."],
["TLS 1.3’te ilk bağlantının el sıkışması kaç gidiş dönüş sürer?", "1", ["2", "3", "4"], "TLS 1.2’de 2’ydi. TCP’nin kendi el sıkışması buna dahil değildir."],
["5 dakikalık ortalama %40 görünüyor ama ses kesiliyor. En olası açıklama nedir?", "Ortalama, kısa süreli dolmaları gizliyor", ["%40 kullanımda paket kaybı her zaman olur", "Ses hiç bant genişliği kullanmaz", "Ölçüm yalnızca gece yapılır"], "Birkaç saniyelik %100 doluluk ortalamada kaybolur. Aralığı kısalt, kuyruk düşmelerine bak."],
["Ses paketleri genelde hangi DSCP sınıfıyla işaretlenir?", "EF (46)", ["BE (0)", "CS1 (8)", "AF11 (10)"], "EF, gecikmeye duyarlı trafiğe öncelikli kuyruk verilmesini ister."],
["Dijital imzayı üretmek için hangi anahtar kullanılır?", "İmzalayanın özel anahtarı", ["Alıcının açık anahtarı", "İmzalayanın açık anahtarı", "Ortak oturum anahtarı"], "Herkes açık anahtarla doğrulayabilir, ama yalnızca sahibi imzalayabilir."],
["İleri gizlilik (forward secrecy) ne sağlar?", "Sunucu anahtarı sonradan çalınsa da eski kayıtlar açılamaz", ["Parola hiçbir zaman değiştirilmek zorunda kalmaz", "Sertifikanın süresi dolmaz", "Trafik daha hızlı akar"], "Her oturum için geçici anahtar üretilir ve oturum bitince silinir."],
["Syslog’da en acil önem derecesi hangi sayıdır?", "0", ["7", "1", "10"], "0 acil durum, 7 hata ayıklama. Sayı küçüldükçe önem artar."],
["Otomasyonda bir işin “idempotent” olması ne demektir?", "Kaç kez çalışırsa çalışsın sonuç aynı olur", ["Yalnızca bir kez çalıştırılabilir", "Bütün cihazlarda aynı saniyede başlar", "Hata olunca durmaz"], "Ayar zaten doğruysa hiçbir şey değişmez. Bu yüzden güvenle tekrar çalıştırılır."],
["802.1X ne yapar?", "Kimlik doğrulanmadan portu trafiğe açmaz", ["Portları tek hatta birleştirir", "Kabloya güç verir", "VLAN etiketini çerçeveden siler"], "Kullanıcı veya cihaz, RADIUS sunucusunda doğrulandıktan sonra ağa alınır."],
["Genişletilmiş ACL’de sıra neden önemlidir?", "İlk uyan satır uygulanır, gerisine bakılmaz", ["Son satır her zaman önce okunur", "Satırlar numaraya göre toplanır", "Cihaz yalnızca ilk satırı saklar"], "Genel bir permit, altındaki özel deny satırını etkisiz bırakır."]
]
};
