/* Sözlük: terim | kısa açıklama | anlatıldığı ders */
const SOZLUK = `802.1Q | Trunk hattında çerçeveye VLAN numarasını yazan etiket standardı. | switch-4
802.1X | Porta takılan cihazdan ağa girmeden önce kimlik isteyen standart. | hizmet-6
ACL | Trafiğe izin veren veya engelleyen, yukarıdan aşağıya okunan kural listesi. | hizmet-4
Anycast | Aynı IP adresinin birçok yerde bulunması. Trafik en yakınına gider. | ip-2
ARP | IP adresi bilinen komşunun MAC adresini soran protokol. | switch-2
ASIC | Paketleri donanımda işleyen özel yonga. | temel-2
Bant genişliği | Hattın saniyede taşıyabileceği en fazla veri. | temel-5
BDP | Bant genişliği ile gecikmenin çarpımı. Aynı anda yolda olabilecek veri miktarı. | temel-5
BGP | İnterneti oluşturan ağların birbirine rota duyurduğu protokol. | yol-7
Blok boyu | Bir alt ağın kapladığı adres sayısı. 256’dan maske değeri çıkarılarak bulunur. | subnet-2
BPDU Guard | Uç porta switch takılırsa portu kapatan koruma. | switch-5
Broadcast | Aynı ağdaki herkese giden yayın. | switch-3
CAM | MAC tablosunun tutulduğu, tam eşleşme arayan bellek. | temel-2
CDN | İçeriği kullanıcıya yakın sunuculardan dağıtan ağ. | temel-4
CGNAT | Operatörün birçok aboneyi tek genel IP arkasına koyması. | ip-4
CIDR | Maskenin /24 gibi bit sayısıyla yazılması ve adreslerin sınıfsız bölünmesi. | ip-2
CRC | Çerçevenin bozulup bozulmadığını gösteren hata denetim kodu. | switch-6
CSMA/CA | Wi-Fi’ın çarpışmayı önlemek için dinleyip beklediği yöntem. | switch-6
cwnd | TCP’nin ağı boğmamak için kendine koyduğu gönderim sınırı. | osi-6
dBm | 1 miliwatt’a göre ölçülen sinyal gücü. | kablo-6
DHCP | Cihazlara IP, maske, ağ geçidi ve DNS adresini kendiliğinden dağıtan hizmet. | hizmet-1
DHCP snooping | Sahte DHCP sunucularını switch’te engelleyen özellik. | hizmet-1
Dijkstra | Bir noktadan diğerlerine en düşük maliyetli yolu bulan algoritma. OSPF kullanır. | yol-6
DMZ | İnternete açık sunucuların iç ağdan ayrı tutulduğu bölge. | hizmet-4
DNS | Alan adlarını IP adresine çeviren sistem. | hizmet-2
DSCP | IP başlığında paketin önceliğini gösteren işaret. | hizmet-7
Dual stack | IPv4 ve IPv6’nın aynı cihazda birlikte çalışması. | ip-7
Duplex | Aynı anda gönderip alabilme (full) veya sırayla yapma (half). | temel-5
Dynamic ARP Inspection | Sahte ARP yanıtlarını switch’te durduran özellik. | hizmet-6
EtherChannel | Birkaç kabloyu tek hat gibi birleştirme. Standardı LACP’dir. | switch-5
EVPN | VXLAN ağlarında MAC ve IP bilgisini BGP ile dağıtan yöntem. | switch-7
FCS | Çerçevenin sonundaki, CRC sonucunu taşıyan alan. | switch-6
Füzyon ek | İki fiberin elektrik arkıyla kaynatılarak birleştirilmesi. | kablo-3
Gecikme | Paketin karşıya varma süresi. İletim, yayılma, kuyruk ve işlemeden oluşur. | temel-6
Hub | Gelen sinyali bütün portlara kopyalayan eski cihaz. | temel-2
ICMP | Ağ hatalarını bildiren ve ping’in kullandığı protokol. | ip-6
IPsec | IP paketlerini şifreleyen VPN altyapısı. | yol-5
IPv6 | 128 bit adres kullanan yeni IP sürümü. | ip-5
Jitter | Gecikmenin paketten pakete değişmesi. Ses ve görüntüyü bozar. | temel-5
Kapsülleme | Verinin her katmanda yeni bir başlıkla sarılması. | osi-2
Kira süresi | DHCP’nin verdiği adresin geçerli olduğu süre. | hizmet-1
LACP | Hat birleştirmenin standart protokolü. | switch-5
Leaf | Veri merkezinde sunucuların bağlandığı switch katı. | switch-7
Link bütçesi | Fiberde verici gücünden kayıplar çıkınca alıcıya kalan güç hesabı. | kablo-3
Loopback | Cihazın kendisini gösteren adres. IPv4’te 127.0.0.1. | ip-3
LSA | OSPF router’larının birbirine gönderdiği bağlantı bilgisi. | yol-4
MAC adresi | Ağ kartının 48 bitlik fiziksel adresi. | switch-1
Maske | IP adresinin ne kadarının ağ, ne kadarının cihaz olduğunu gösteren değer. | subnet-1
MIMO | Birden çok antenle aynı anda birden çok veri akışı gönderme. | kablo-6
MPLS | Paketleri kısa etiketlere bakarak taşıyan operatör tekniği. | yol-5
MSS | Bir TCP segmentinin taşıyabileceği en fazla veri. Genellikle 1460 bayt. | osi-2
MTU | Bir hattan tek parçada geçebilen en büyük paket boyu. Ethernet’te 1500 bayt. | osi-2
Multicast | Yalnızca ilgilenen cihazlara giden yayın. | ip-3
NAT | IP adresini yolda başka adrese çevirme. | ip-4
Native VLAN | Trunk’ta etiketsiz giden VLAN. | switch-4
NDP | IPv6’da ARP’ın yerini alan komşu bulma protokolü. | ip-7
NetFlow | Trafiği kimin, nereye, ne kadar yaptığını kaydeden özellik. | hizmet-7
NEXT | Kablonun yakın ucunda bir çiftten diğerine sızan gürültü. | kablo-1
OSI modeli | Ağ iletişimini yedi katmanda anlatan model. | osi-1
OSPF | Bağlantı durumuna göre en kısa yolu hesaplayan iç yönlendirme protokolü. | yol-4
OTDR | Fiberde arızanın kaçıncı metrede olduğunu gösteren ölçü cihazı. | kablo-5
OUI | MAC adresinin üreticiyi gösteren ilk 24 biti. | switch-1
Patch panel | Sabit kabloların sonlandırıldığı, ara kabloyla dağıtım yapılan panel. | kablo-7
PAT | Birçok cihazı tek IP’den, port numaralarıyla ayırarak çıkaran NAT türü. | ip-4
PMTUD | Yol boyunca geçebilecek en büyük paket boyunu bulma yöntemi. | ip-6
PoE | Ağ kablosundan elektrik verme. | kablo-4
Port | Aynı cihazdaki programları ayıran numara. | osi-5
Port security | Bir switch portuna bağlanabilecek MAC adreslerini sınırlama. | switch-1
PortFast | Uç cihaz portunu STP beklemesi olmadan açma. | switch-5
PUE | Veri merkezinin toplam enerjisinin bilişim enerjisine oranı. | kablo-7
QoS | Hat tıkanınca hangi trafiğin önce geçeceğini belirleme. | hizmet-7
QUIC | UDP üzerinde çalışan, HTTP/3’ün kullandığı taşıma protokolü. | osi-4
RFC | İnternet protokollerinin tanımlandığı belgeler. | temel-7
Router | Farklı ağları birbirine bağlayan, IP adresine bakan cihaz. | yol-1
RSTP | STP’nin saniyeler içinde toparlanan hızlı sürümü. | switch-5
RTT | Paketin gidip yanıtın dönmesi için geçen süre. Ping bunu ölçer. | temel-4
SFP | Switch’e takılan, değiştirilebilir fiber veya bakır alıcı-verici. | kablo-3
SLAAC | IPv6 cihazının kendi adresini sunucusuz oluşturması. | ip-7
SNMP | Ağ cihazlarından durum bilgisi okuyan izleme protokolü. | hizmet-7
SNR | Sinyalin gürültüye oranı. Yüksek olması iyidir. | kablo-6
Soket | IP adresi ile port numarasının birlikteliği. | osi-5
Spine | Veri merkezinde bütün leaf switch’leri birbirine bağlayan üst kat. | switch-7
SSH | Cihaza şifreli uzaktan bağlanma protokolü. | osi-5
Stateful | Bağlantıları hatırlayan ve yanıtlarına kendiliğinden izin veren güvenlik duvarı. | hizmet-4
Statik rota | Elle yazılan yönlendirme satırı. | yol-3
STP | Switch’ler arasında döngüyü önlemek için yedek hattı bekleten protokol. | switch-5
Subnet | Bir IP ağının bölünmüş küçük parçası. | subnet-1
SVI | Switch’te bir VLAN’ın IP adresi taşıyan sanal arayüzü. | switch-4
Switch | Aynı ağdaki cihazları bağlayan, MAC adresine bakan cihaz. | switch-1
Syslog | Cihazların olay kayıtlarını merkeze gönderdiği protokol. | hizmet-7
T568B | RJ45 konnektöründe damarların en yaygın dizilişi. | kablo-2
TCP | Teslimi ve sırayı garanti eden taşıma protokolü. | osi-3
TLS | Bağlantıyı şifreleyen protokol. HTTPS’in S’si. | hizmet-6
Topoloji | Cihazların birbirine bağlanış biçimi. | temel-3
Trunk | Birden çok VLAN’ı tek kablodan taşıyan hat. | switch-4
TTL | Paketin geçebileceği router sayısı. DNS’te ise kaydın saklanma süresi. | yol-2
UDP | Onay beklemeden gönderen hızlı taşıma protokolü. | osi-4
Üçlü el sıkışma | TCP bağlantısını açan SYN, SYN-ACK, ACK adımları. | osi-3
Varsayılan ağ geçidi | Başka ağlara giden trafiğin teslim edildiği router adresi. | yol-2
VLAN | Tek switch’i birbirinden ayrı sanal ağlara bölme. | switch-3
VLSM | Aynı ağı farklı boylarda alt ağlara bölme. | subnet-5
VPN | İnternet üzerinden şifreli özel bağlantı. | yol-5
VRRP | İki router’ı tek sanal ağ geçidi adresinin arkasına koyan protokol. | yol-5
VXLAN | Ethernet çerçevesini IP ağı üzerinden taşıyan, 16 milyon ağa izin veren yöntem. | switch-7
Wildcard | Maskenin tersi. OSPF ve ACL satırlarında kullanılır. | subnet-5
WPA3 | Wi-Fi’ın güncel şifreleme standardı. | hizmet-3
Yayın adresi | Alt ağdaki son adres. Ağdaki herkese gönderir. | subnet-2
Yakınsama | Değişiklikten sonra bütün router’ların aynı bilgiye ulaşması. | yol-4`
  .split('\n')
  .map((l) => l.split(' | '));
