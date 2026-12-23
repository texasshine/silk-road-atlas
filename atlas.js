const eras=[
['All eras','200 BCE – 1600 CE','See how overland and maritime networks overlapped across centuries.'],
['Antiquity','200 BCE – 300 CE','Pepper reaches Roman Egypt while camel caravans carry incense through the Negev.'],
['Early medieval','301 – 800','Sogdian merchants connect oasis communities and the markets of Tang China.'],
['Ocean trade','801 – 1200','A cargo lost near Belitung reveals the scale of ceramic exports.'],
['Caravan cities','1201 – 1400','Markets in Central Asia, the Sahara and the Indian Ocean exchange distant goods.'],
['Port cities','1401 – 1497','Melaka grows into a meeting place for merchants sailing on different monsoons.'],
['Cape passage','1498 – 1600','Portuguese fleets enter a trading world already connected by long-distance shipping.']]
const layers=[
['Overland Silk Roads','#ffbc55','mountain','Caravan routes around the Taklamakan and across Central Asia.'],
['Maritime Silk Roads','#5de8dc','sailboat','Chinese export ports, Southeast Asian straits and the open ocean.'],
['Spice Routes','#ff7958','leaf','From pepper vines and island groves to distant kitchen tables.'],
['Incense Routes','#efacdf','flame','Aromatic resins from southern Arabia moved through desert trading towns.'],
['Tea Horse Road','#a9dd7b','footprints','Mountain paths linking southwestern China and the Tibetan Plateau.'],
['Trans-Saharan Trade','#f4de98','sun','North African markets and the gold economies of the Sahel.'],
['Indian Ocean Trade','#75b7ff','waves','Swahili ports, inland markets and seasonal sailing routes.'],
['European Exploration','#bd9eff','compass','Cape voyages and Portuguese attempts to control Indian Ocean shipping.']]
const sources=[
['UNESCO · Chang’an–Tianshan corridor','https://whc.unesco.org/en/list/1442/'],
['Encyclopaedia Iranica · Sogdian trade','https://www.iranicaonline.org/articles/sogdian-trade/'],
['UNESCO · Zarafshan–Karakum corridor','https://whc.unesco.org/en/list/1675/'],
['Smarthistory · The Belitung wreck','https://smarthistory.org/indian-ocean-belitung-wreck/'],
['UNESCO · Quanzhou','https://whc.unesco.org/en/list/1561/'],
['UNESCO · Sailing East to West','https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/sailing%20east%20to%20west.pdf'],
['Indian Horizons · Excavations at Berenike','https://www.iccr.gov.in/sites/default/files/2022-02/indian%20horizons%20july%20TO%20september%202016%28VOL%2063%29_compressed.pdf#page=17'],
['UNESCO · The trade in spices','https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/the%20trade%20in%20spices.pdf'],
['World History Encyclopedia · Clove, nutmeg and mace','https://www.worldhistory.org/article/1849/the-early-history-of-clove-nutmeg--mace/'],
['Visit Tuscany · San Gimignano saffron','https://www.visittuscany.com/en/flavors/pdo-san-gimignano-saffron/'],
['UNESCO · Desert cities in the Negev','https://whc.unesco.org/en/list/1107/'],
['UNESCO · Land of Frankincense','https://whc.unesco.org/en/list/1010/'],
['Visit Beijing · Tea and horse caravans','https://english.visitbeijing.com.cn/article/47ONAfUKoIy'],
['The Met · Trans-Saharan gold trade','https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century'],
['The Met · Kilwa Kisiwani','https://www.metmuseum.org/perspectives/kilwa-kisiwani-songo-mnara'],
['Smarthistory · Kilwa pot sherds','https://smarthistory.org/kilwa-pot-sherds/'],
['The Mariners’ Museum · Vasco da Gama','https://exploration.marinersmuseum.org/subject/vasco-da-gama/'],
['UNESCO · European trade empires','https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/the%20european%20trade%20empires.pdf'],
['Ethnobiology Letters · Sichuan peppercorn','https://ojs.ethnobiology.org/index.php/ebl/article/view/1842'],
['World History Encyclopedia · The spice trade','https://www.worldhistory.org/article/1777/the-spice-trade--the-age-of-exploration/'],
['UNESCO · Silk Roads overview','https://www.unesco.org/en/silk-roads/about-silk-roads'],
['UNESCO · Great Zimbabwe','https://whc.unesco.org/en/list/364/'],
['UNESCO · Porcelain exports','https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/changing_current_of_chinese_export_porcelain.pdf'],
['UNESCO · Melaka and George Town','https://whc.unesco.org/en/list/1223/']]
const places={}
function add(id,name,x,y,note){places[id]={id,name,p:[x,y],note}}
add('xi','Chang’an',108.94,34.26,'Today’s Xi’an. Merchants leaving the capital for Central Asia entered the narrow Hexi Corridor between desert and high mountains.')
add('du','Dunhuang',94.66,40.14,'At the edge of the desert, travelers chose among routes around the Tarim Basin. The Mogao caves preserve traces of the religious communities that met here.')
add('tu','Turpan',89.18,42.95,'Water from surrounding mountains sustained an oasis on the northern approach to the Taklamakan.')
add('ku','Kucha',82.94,41.72,'At the foot of the Tian Shan, the oasis linked travelers moving between Turpan and Kashgar.')
add('ka','Kashgar',75.99,39.47,'Traders converged at the western edge of the Tarim Basin before crossing high passes into Central Asia.')
add('sa','Samarkand',66.97,39.65,'Sogdian merchants from this region established communities deep into China. Family connections helped goods pass between distant markets.')
add('bu','Bukhara',64.42,39.77,'Merchants crossed an irrigated oasis here before facing the dry country toward Merv. The city became a center for textiles and trade.')
add('me','Merv',62.18,37.66,'The Murghab River fans out into the desert. Its water supported successive walled cities where travelers could replenish supplies.')
add('kh','Khotan',79.93,37.11,'An oasis on the southern rim of the Taklamakan, Khotan was especially known for jade and later silk production.')
add('lo','Loulan',89.89,40.5,'Near the shifting waters of Lop Nor, this ancient settlement helped connect the approaches to the Tarim Basin. The marker indicates the ruin area.')
add('fe','Ferghana',71.78,40.38,'The valley, marked approximately, was famous in Han China for horses. Acquiring strong mounts was a strategic concern for the Han court.')
add('ta','Taraz',71.37,42.9,'Markets along the Talas valley connected steppe herders with merchants moving between Central Asia and China.')
add('sy','Suyab',75.19,42.8,'The ruins at Ak-Beshim mark a settlement where Sogdian traders and Turkic rulers met on routes north of the mountains.')
add('al','Almaliq',80.56,44.23,'Near today’s China–Kazakhstan border, the Ili valley gave travelers access to pasture and passages through the Tian Shan.')
add('qo','Quanzhou',118.58,24.88,'Song and Yuan shipping connected local kilns and workshops with merchants from across Asia. Stone bridges, docks and places of worship survive.')
add('gu','Guangzhou',113.27,23.13,'Ships gathered export goods at the Pearl River estuary. This port is a plausible departure point for the Belitung voyage, though the ship’s precise itinerary is unknown.')
add('ch','Changsha',112.96,28.2,'Kilns in the region produced painted bowls in enormous numbers. Tens of thousands survived together in a single ninth-century shipwreck.')
add('be','Belitung',107.56,-2.74,'A ship built in a western Indian Ocean tradition sank near this island. Its cargo gives a rare view of one shipment before it was divided among buyers.')
add('ma','Melaka',102.25,2.19,'Merchants could wait here for the monsoon to change or hand cargo to another crew. Portugal seized the port in 1511.')
add('sr','Sri Lanka',80.22,6.03,'This marker near Galle represents the island’s southern coast. Cinnamon came from the inner bark of trees grown on the island.')
add('ko','Kozhikode',75.78,11.25,'Known to European visitors as Calicut, this Malabar port brought pepper from inland gardens to ships bound for western markets.')
add('mu','Malabar Coast',76.2,10.18,'The moist hills of southwest India supplied black pepper. This approximate coastal marker does not claim a precise location for ancient Muziris.')
add('br','Berenike',35.47,23.91,'Archaeologists found a large cache of Indian pepper in a vessel at the Red Sea port. Surviving seeds make a stronger case for trade than a line drawn on a map.')
add('cp','Coptos',32.81,26,'Cargo crossed the Eastern Desert with pack animals. At Coptos it could transfer to boats on the Nile.')
add('ax','Alexandria',29.92,31.2,'Egypt’s Mediterranean port linked Nile traffic with seagoing merchants. Goods arriving here included Indian pepper and, much later, saffron from Italy.')
add('ad','Aden',45.04,12.79,'A sheltered harbor near the Red Sea entrance made Aden a useful point for exchanging cargo between sailing regions.')
add('je','Jeddah',39.17,21.49,'Red Sea shipping carried spices north. The port also served pilgrims traveling inland to Mecca.')
add('su','Suez',32.55,29.96,'Before the modern canal, cargo had to leave the ship to cross toward Cairo and the Mediterranean.')
add('ca','Cairo',31.24,30.04,'Merchants in the Mamluk capital taxed and traded valuable Asian imports before they reached Mediterranean buyers.')
add('ve','Venice',12.34,45.44,'Venetian merchants redistributed spices from eastern Mediterranean markets to customers across Europe.')
add('tn','Ternate',127.38,.79,'Cloves are unopened flower buds. Their tiny original growing region in northern Maluku gave these islands unusual importance in distant markets.')
add('ba','Banda Islands',129.91,-4.52,'Nutmeg and mace grow on the same fruit. The seed yields nutmeg, while its lacy covering becomes mace.')
add('ja','Java',112.66,-6.95,'A north-coast marker represents the Javanese ports where island traders collected and redistributed spices.')
add('sg','San Gimignano',11.04,43.47,'Medieval records document saffron from this Tuscan town traveling as far as North Africa and the eastern Mediterranean.')
add('pi','Pisa',10.4,43.72,'One of the Italian markets for Tuscan saffron. The Arno connected the city to the coast.')
add('ge','Genoa',8.93,44.41,'This maritime republic was an important Italian market for saffron from San Gimignano.')
add('tns','Tunis',10.18,36.81,'A documented North African destination for Tuscan saffron. Its journey reverses the familiar picture of spices flowing only west.')
add('dh','Dhofar',54.06,17.11,'Incisions in Boswellia trees release a fragrant resin. Hardened drops of frankincense could travel long distances without spoiling.')
add('sh','Shisr',53.65,18.25,'Water made this desert oasis an important stop for caravans moving away from the frankincense region.')
add('mr','Ma’rib',45.33,15.46,'Irrigation supported this South Arabian center close to caravan trails leading north toward the Hejaz.')
add('he','Hegra',37.95,26.79,'Wells sustained a Nabataean city in northwest Arabia. The tombs cut into sandstone record the wealth of its inhabitants.')
add('pe','Petra',35.44,30.33,'Nabataean merchants used water storage and desert experience to connect Arabian caravans to Mediterranean buyers.')
add('av','Avdat',34.77,30.79,'Cisterns and farms supported a settlement along the incense trail through the Negev.')
add('ga','Gaza',34.46,31.5,'At the Mediterranean end of a caravan corridor, resins could be sold onward to communities around the sea.')
add('pu','Pu’er',100.97,22.79,'Yunnan tea could be compressed into portable cakes for pack transport over mountain paths.')
add('da','Dali',100.16,25.69,'The basin around Lake Erhai linked tea-growing lands in the south with upland markets to the north.')
add('li','Lijiang',100.23,26.87,'Caravans reorganized at the edge of higher mountain country. Pack animals and local guides were essential beyond this point.')
add('lh','Lhasa',91.13,29.65,'Tea reached the Tibetan Plateau by several mountain corridors. The trade also moved animals and goods toward China.')
add('ya','Ya’an',103,29.98,'Tea from western Sichuan moved toward Tibet as compressed bricks that could survive lengthy transport.')
add('kd','Kangding',101.96,30.05,'A meeting place between the Sichuan basin and the Tibetan uplands, where tea changed hands and transport methods.')
add('si','Western Sichuan',103.55,31.4,'A regional marker for early evidence of Zanthoxylum. The fragrant husk produces the distinctive numbing sensation of Sichuan pepper.')
add('sj','Sijilmasa',-4.27,31.28,'Merchants on the northern edge of the Sahara received gold from the south. The oasis supported the long journeys involved.')
add('aw','Awdaghust',-10.4,17.33,'A southern desert trading town where merchants exchanged goods with the gold-producing regions farther south.')
add('tg','Taghaza',-4.99,23.6,'Workers cut slabs from desert salt deposits. Caravans carried the heavy blocks south to markets in the Sahel.')
add('ti','Timbuktu',-3,16.77,'A short journey from the Niger River connected caravan traffic to river commerce. Scholars and manuscripts moved through the city alongside merchandise.')
add('gz','Great Zimbabwe',30.93,-20.27,'Gold from the interior moved toward coastal markets through regional exchange. The stone walls still mark a major center of power.')
add('so','Sofala',34.73,-20.16,'This port on the Mozambique coast connected inland gold networks with Swahili seafarers.')
add('ki','Kilwa',39.52,-8.96,'Chinese ceramics and local pottery survive together here. The mix of broken vessels helps reconstruct household life in a prosperous Swahili port.')
add('ho','Hormuz',56.46,27.06,'The narrow entrance to the Persian Gulf gave merchants access to markets in Iran and Iraq. The center of trade shifted between mainland and island.')
add('ls','Lisbon',-9.14,38.71,'Vasco da Gama left the Tagus in 1497. The voyage sought a direct Portuguese connection to the spice markets of India.')
add('cv','Cape Verde',-23.6,15,'After calling in the islands, the expedition swung well into the Atlantic to find favorable winds.')
add('cg','Cape of Good Hope',18.48,-34.36,'Rounding southern Africa brought Portuguese ships toward the Indian Ocean, where merchants had already traded for centuries.')
add('mo','Mozambique Island',40.74,-15.04,'The Portuguese encountered a prosperous Indian Ocean trading community here in 1498.')
add('mi','Malindi',40.12,-3.22,'A pilot from Malindi helped guide the Portuguese crossing to the Malabar Coast.')
add('go','Goa',73.83,15.5,'Conquered in 1510, Goa became a base for Portuguese naval power, commerce and administration in Asia.')
const routes=[]
function route(layer,years,title,date,goods,path,story,refs,kind='Trade corridor'){
let points=path.split(' ').map(id=>places[id]||{p:id.split(',').map(Number)})
routes.push({id:routes.length,layer,years,title,date,goods:goods.split('|'),points,stops:points.filter(p=>p.id),story,refs,kind})}
route(0,'1','Horses for the Han','2nd–1st century BCE','Horses|Silk','fe ka kh lo du xi','The Han court sought mounts from Ferghana. The southern oasis route shown here illustrates one way across the basin. The precise trail of an individual horse is unknown.',[0,20])
route(0,'234','The silk caravans','5th–14th centuries','Silk|Horses','xi 103.7,36 100,39 du tu ku ka fe sa bu me','A bolt of silk might change hands many times. Follow one possible chain of markets around the northern edge of the desert. Sogdian traders were especially influential from the fifth to eighth centuries.',[0,1,2])
route(0,'234','North of the Tian Shan','6th–14th centuries','Silk|Horses','tu 88,43.8 al sy ta sa','Pasture drew caravans toward the valleys north of the mountains. This branch shows why the Silk Roads are better understood as a network.',[0,1])
route(1,'3','The lost cargo','9th century','Ceramics','ch gu 112,19 111,12 108,5 107,1 be','A ship carrying Tang ceramics sank near Belitung. The kilns and the wreck are evidence. The southern port and sailing line are a reconstruction of how the cargo may have reached the wreck site.',[3],'Shipwreck evidence')
route(1,'34','Kilns to the coast','10th–14th centuries','Ceramics|Silk','qo 118.8,23 114,19 110,12 107,6 104.6,1.2 103.6,1.16 100,4 96,6.7 86,5.5 sr','Export ceramics could move through the straits into the Bay of Bengal. Sri Lanka was one of several places where a cargo might pass to another crew.',[4,5,22])
route(1,'56','Through the straits','15th–16th centuries','Ceramics|Silk','gu 114,20 111,13 108,6 104.8,1.4 103.6,1.16 ma','Melaka grew rich as a place to unload, store and sell goods between monsoons. Its location helped link Chinese ports to the Indian Ocean.',[23,22,5])
route(2,'1','Pepper for Rome','1st century CE','Black pepper','mu 71,9 55,12 49,13 45,12.3 43.3,12.6 41,16 38.4,20 br cp 31,27 ax','A vessel of pepper found at Berenike connects India to Roman Egypt. The road to the Nile and the river journey show how pepper could continue toward Mediterranean markets.',[6,5,7],'Excavated cargo')
route(2,'45','Pepper to Venice','13th–15th centuries','Black pepper','ko 65,13 52,14 ad 43.2,12.6 41,16 je 36,25 su ca ax 27,33 22,35 18.8,38 18.6,40 ve','Pepper changed carriers as it moved from the Arabian Sea through Egypt. Follow the shifts between ships, overland transport and Mediterranean galleys.',[7,19])
route(2,'456','Cinnamon across the sea','Medieval to 16th century','Cinnamon','sr 79,5.7 77,6.5 64,10 52,13 ad','Sri Lankan bark traveled west on a network of ships timed to seasonal winds. The line links two trading regions across the open sea.',[5,7])
route(2,'56','From the clove islands','15th–16th centuries','Cloves','tn 126,.3 125,-1.9 124,-5.9 119,-6.4 ja 110,-5.4 107,-4 105,-1 104.7,1.1 103.5,1.15 ma 99,5.3 95,6.5 84,5.5 sr 78,5.4 76,7 ko','Traders carried dried flower buds from Maluku through island ports. At the straits, other crews could take them west. The line combines several legs of exchange.',[8,7,23])
route(2,'56','Two spices, one fruit','15th–16th centuries','Nutmeg|Mace','ba 125,-6.6 119,-7 ja 110,-5.4 107,-4 105,-1 104.7,1.1 103.5,1.15 ma','The Banda Islands supplied both nutmeg and its red covering, mace. A small harvest from a few islands could be divided into shipments for many markets.',[8,7])
route(2,'4','Saffron heads east','13th–14th centuries','Saffron','sg pi 9.7,43 10,41.5 11.5,38 13,36.4 18,34 ax','Records identify Pisa and Alexandria among the buyers of Tuscan saffron. The connecting line illustrates a possible coastal passage. There is no single ship’s log behind it.',[9],'Recorded markets')
route(2,'4','A market in Tunis','13th–14th centuries','Saffron','sg ge 8.5,43 7.8,41 7.7,39 9.8,37.5 tns','Merchants exported Tuscan saffron to Genoa and Tunis. The route shows their geographic relationship without assuming every export passed through Genoa.',[9],'Recorded markets')
route(3,'1','The frankincense trail','Around the 1st century CE','Frankincense','dh sh mr 39.6,21 he pe av ga','Resin from southern Arabia reached Mediterranean buyers by caravan. This composite links the Omani production landscape to the Nabataean trade and the better-preserved Negev section.',[10,11])
route(4,'456','Tea over the mountains','Late medieval and later','Tea|Horses','pu da li 98.5,28 97,30.5 lh','Tea could travel north in compressed cakes. Horses were valuable in exchange. A single line simplifies a braid of steep paths across the plateau.',[12])
route(4,'3456','The Sichuan branch','Song period and later','Tea|Horses','ya kd 98.2,30.3 96.5,31.1 lh','Porters and pack animals moved Sichuan tea toward the highlands. At upland trading towns the loads could change carriers.',[12])
route(5,'3','Gold across the sands','9th–11th centuries','Gold|Salt','aw -9,21 -6,26 sj','Gold reached northern merchants via the Sahel. Caravans also took salt south. These exchanges involved coerced labor and the trafficking of enslaved people.',[13])
route(5,'45','The salt caravans','14th–15th centuries','Salt|Gold','ti tg sj','Caravans supplied desert salt to the Niger markets. Gold moved toward the Mediterranean, helping connect the economy of Mali to distant buyers.',[13])
route(6,'45','Gold to the Swahili coast','13th–15th centuries','Gold','gz so 37,-19 41.4,-16 41.5,-11 ki','Gold moved from the Zimbabwe plateau through intermediaries to ports such as Sofala. Kilwa became a powerful broker in western Indian Ocean trade.',[14,21])
route(6,'345','Monsoon crossings','10th–15th centuries','Ceramics|Textiles','sr 79,5.5 76,7 ko 61,16 58,21 58,24.3 ho','The monsoon periodically reversed prevailing winds. Crews planned outward and return legs months apart, creating opportunities for merchants based in multiple ports.',[5,22])
route(6,'45','Ceramics in Kilwa','13th–15th centuries','Ceramics|Textiles','ko 59,6 50,1 44,-5 ki','Fragments of Asian ceramics found on the Swahili coast connect everyday meals to ocean trade. The map sketches a possible Indian link in a longer relay.',[14,15,22],'Archaeological finds')
route(7,'6','Around the Cape','1497–1498','Black pepper','ls -11,36 -18,26 cv -29,1 -28,-14 -13,-28 12,-33 cg 19,-35.5 25,-35 33,-30 37,-23 mo 41,-9 mi 52,3 66,9 ko','Vasco da Gama sailed from Lisbon to India in search of direct access to spices. These are selected calls on the outward voyage. Pepper was a goal, not the outward cargo.',[16],'Recorded voyage')
route(7,'6','Ports under pressure','Early 16th century','Cloves|Black pepper','ho 58,24 62,20 go 74,9 78,5.5 82,5 95,6.4 99,5.2 ma','Portuguese forces seized ports and tried to control shipping through violence and licensing. This line links strategic bases acquired at different dates.',[17,19],'Strategic connections')
route(4,'123456','Sichuan pepper','Regional history','Sichuan pepper','si','The earliest evidence reviewed by Jacques and d’Alpoim Guedes reaches back to the fourth millennium BCE in western Sichuan. Zanthoxylum belongs to the citrus family. Its use predates American chiles in China by thousands of years. Evidence for local use alone cannot establish an export itinerary.',[18],'Regional evidence')
const goods=[...new Set(routes.flatMap(r=>r.goods))].sort(),all=Object.values(places)
