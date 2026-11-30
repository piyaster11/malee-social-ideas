/* Malee Social Ideas — content data for 30 Nov 2026–3 Jan 2027.
   Ideas are drafts. Product SKUs, packs, ingredients and serving instructions must be confirmed by the brand team.
   Checked 30 Nov 2026 ICT. "Verified" means a public page was opened, not that something is popular.
   No follower, view, engagement or reach numbers are stored here. */
window.SI = {};
SI.PLAT = {
  FB:{en:"Facebook",th:"เฟซบุ๊ก",cls:"fb"},
  IG:{en:"Instagram",th:"อินสตาแกรม",cls:"ig"},
  TT:{en:"TikTok",th:"ติ๊กต็อก",cls:"tt"}
};
SI.PILLAR = {
  rec:{en:"Easy recipes",th:"เมนูง่ายๆ",c:"#16a34a"},
  fun:{en:"Fun & trends",th:"สนุก/เทรนด์",c:"#f59e0b"},
  fest:{en:"Festivals & moments",th:"เทศกาล/ช่วงเวลา",c:"#dc2626"},
  com:{en:"Talk with fans",th:"คุยกับลูกค้า",c:"#7c3aed"},
  bts:{en:"Behind the scenes",th:"เบื้องหลัง",c:"#0891b2"},
  promo:{en:"Product & deals",th:"สินค้า/โปรฯ",c:"#db2777"}
};
/* Buckets only. Cards with `slot` show that suggested ICT time instead. These are not measured best times. */
SI.TIME = {L:{en:"Late morning to afternoon",th:"สายถึงบ่าย"}, E:{en:"Evening",th:"ช่วงค่ำ"}};
/* start must be a Monday. Five weeks: 30 Nov–6 Dec, 7–13 Dec, 14–20 Dec, 21–27 Dec, 28 Dec–3 Jan. Dates are calendar dates, not viewer-local. */
SI.PLAN = {start:"2026-11-30", weeks:5, en:"30 Nov 2026 – 3 Jan 2027", th:"30 พ.ย. 2569 – 3 ม.ค. 2570", weekEn:"30 Nov–6 Dec 2026", weekTh:"30 พ.ย.–6 ธ.ค. 2569"};
SI.EVENTS = [
  {d:"2026-12-05",en:"Father's Day, National Day, and the birthday anniversary. Family-table film only, after approval. No royal portrait, emblem, or discount.",th:"วันพ่อ วันชาติ และวันคล้ายวันพระบรมราชสมภพ ถ่ายโต๊ะครอบครัวได้เมื่ออนุมัติ ห้ามใช้พระบรมฉายาลักษณ์ ตรา หรือส่วนลด",k:"fest",note:"Bank of Thailand notification. This row is not an office-closure notice."},
  {d:"2026-12-07",en:"Substitute holiday because 5 Dec falls on Saturday. Do not post a store closure or a sale.",th:"วันหยุดชดเชย เพราะ 5 ธ.ค. ตรงกับเสาร์ อย่าโพสต์ปิดร้านหรือเซล",k:"note",note:"Bank of Thailand notification No. 31/2568."},
  {d:"2026-12-10",en:"Constitution Day. No product tie-in on this board.",th:"วันรัฐธรรมนูญ ไม่ผูกสินค้าในแผนนี้",k:"note"},
  {d:"2026-12-12",en:"12.12 is a named Double Day on a KTC TikTok Shop page that runs through 31 Dec 2026. Not a Malee price or voucher.",th:"12.12 มีชื่อเป็นวันเลขเบิ้ลในหน้า TikTok Shop ของเคทีซีที่ถึง 31 ธ.ค. 2569 ไม่ใช่ราคาหรือคูปองของมาลี",k:"sale",note:"Do not copy that card offer."},
  {d:"2026-12-15",to:"2026-12-19",en:"Royal Cremation period. No product post and no ceremony footage.",th:"ช่วงพระราชพิธี งดโพสต์สินค้า และงดภาพพระราชพิธี",k:"respect",note:"PRD, 11 Nov 2026: ceremonies 15–19 Dec. The Cabinet holiday and the Bank of Thailand bank holiday are 16 Dec."},
  {d:"2026-12-25",en:"Christmas Day, Friday. It is not on the Bank of Thailand 2026 holiday list. A home table only.",th:"วันคริสต์มาส วันศุกร์ ไม่อยู่ในรายการวันหยุด ธปท. ปี 2569 ใช้เป็นมุมโต๊ะที่บ้านเท่านั้น",k:"fest"},
  {d:"2026-12-31",en:"New Year's Eve. The Bank of Thailand lists this Thursday as a financial-institutions holiday. No firework footage.",th:"วันสิ้นปี ธปท. ระบุวันพฤหัสนี้เป็นวันหยุดสถาบันการเงิน ห้ามใช้ภาพพลุ",k:"fest"},
  {d:"2027-01-01",en:"New Year's Day on the civil calendar. The 2027 Bank of Thailand holiday list was not opened in this check.",th:"วันขึ้นปีใหม่ตามปฏิทิน รอบนี้ยังไม่ได้เปิดรายการวันหยุด ธปท. ปี 2570",k:"note"}
];
SI.OUTSIDE = [
  {d:"After Sun 3 Jan 2027",en:"This board stops on 3 Jan 2027. A 1 January shopping day was not opened on an official retailer page in this check. Do not invent a Malee New Year sale.",th:"แผนนี้จบวันที่ 3 ม.ค. 2570 รอบนี้ยังไม่ได้เปิดหน้าร้านอย่างเป็นทางการว่า 1 ม.ค. เป็นวันเซล อย่าแต่งโปรปีใหม่ของมาลี"}
];
SI.SEASON = {en:"Cool-season context, not a forecast post. The Meteorological Department outlook issued 9 Oct 2026 runs the cool season to about mid-February 2027 and says it is milder than last year. A TNN interview on 29 Nov 2026 describes another cool pulse around 6–7 Dec. Film at home.",
  th:"บริบทหน้าหนาว ไม่ใช่โพสต์พยากรณ์ แนวโน้มกรมอุตุนิยมวิทยาออก 9 ต.ค. 2569 ให้ฤดูหนาวไปถึงราวกลาง ก.พ. 2570 และหนาวเย็นน้อยกว่าปีที่แล้ว สัมภาษณ์ TNN เมื่อ 29 พ.ย. 2569 พูดถึงมวลอากาศเย็นอีกระลอกช่วง 6–7 ธ.ค. ถ่ายที่บ้าน"};
SI.SOURCES = [
  {t:"Bank of Thailand notification PDF No. 31/2568, text checked 30 Nov 2026. Saturday 5 December 2026 is H.M. King Bhumibol Adulyadej the Great’s Birthday, National Day and Father’s Day. Monday 7 December 2026 is the substitute holiday. Thursday 10 December 2026 is Constitution Day. Thursday 31 December 2026 is New Year’s Eve. Christmas Day is not on this list.",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2568/EngPDF/25680162.pdf"},
  {t:"Bank of Thailand financial-institutions holiday page, opened 30 Nov 2026. The page states that Wednesday 16 December 2026 has been declared an additional special holiday for financial institutions and specialised financial institutions. Thai Rath’s 17 Nov 2026 article had still described bank confirmation as pending. This page is the later bank source. It is not a Malee store-closure notice.",u:"https://www.bot.or.th/en/financial-institutions-holiday.html"},
  {t:"Government Public Relations Department (thailand.prd.go.th), dated 11 Nov 2026, page opened 30 Nov 2026. The Cabinet on 10 Nov 2026 designated Wednesday 16 December 2026 as a special official holiday for the Royal Cremation of H.M. Queen Sirikit The Queen Mother. The ceremonies run 15–19 December 2026. Used only to keep product posts off those days. Not a filming guide.",u:"https://thailand.prd.go.th/en/content/category/detail/id/3324/iid/559233"},
  {t:"KTC TikTok Shop promotion page, opened 30 Nov 2026. The page’s campaign window is 25 June 2026–31 December 2026, and it names 12.12 among Double Day dates (with 7.7, 8.8, 9.9, 10.10 and 11.11). This shows 12.12 is still a named commerce day inside that window. It is not a Malee discount, stock, voucher, or Live slot. Do not copy that page’s prices or terms onto Malee.",u:"https://www.ktc.co.th/promotion/online-shopping-services/online-shopping/tiktok-shop-codes"},
  {t:"KTC Shopee 12.12 page, opened 30 Nov 2026. Its promotion period is still headed 12 December 2568 (2025). It is last year’s page. It is not used as a 2026 offer, and its codes are not repeated here.",u:"https://www.ktc.co.th/promotion/online-shopping-services/online-shopping/shopee-1212"},
  {t:"Thai Meteorological Department cool-season outlook, issued 9 October 2026, text read 30 Nov 2026. The outlook places the cool season from about the third week of October 2026 to about mid-February 2027, and says the upper part of the country is expected to be milder than the year before. This is context for a home table, not a Malee weather forecast and not a social-trend score.",u:"https://www.tmd.go.th/media/climate/seasonal_announce/2569_%E0%B8%A0%E0%B8%8A_%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%99%E0%B8%9A_%E0%B8%84%E0%B8%B2%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%B2%E0%B8%A2%E0%B8%A4%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B8%A7%E0%B8%AF-%E0%B8%9B-2569-2570-1.pdf"},
  {t:"TNN Thailand, published 29 Nov 2026, article read 30 Nov 2026. An interview with the director of the forecast division describes the cool air then in place, and another cool pulse around 6–7 December 2026. Temperatures in that article are not copied onto this board.",u:"https://www.tnnthailand.com/tnnexclusive/253667/"},
  {t:"Amarin TV Spotlight, published 26 Nov 2026, article read 30 Nov 2026. It describes advent-calendar unboxing clips as a social format as Christmas approaches. No sales figure from that article is copied here. Malee is not making an advent calendar.",u:"https://www.amarintv.com/spotlight/business-marketing/563807"},
  {t:"New Engen, page last updated 19 Nov 2026, read 30 Nov 2026. A marketing note on TikTok and Instagram Christmas formats, including holiday drinks and narrower gift guides. It is not a Thai measurement. The Malee films adapted from it are editorial.",u:"https://newengen.com/insights/christmas-tiktok-instagram-trends/"},
  {t:"Public X Thailand trends, WOEID 23424960, top 20, retrieved 30 Nov 2026 ICT. Volumes came back with the snapshot and are not shown. The list was entertainment and fandom tags. It did not set this week’s plan.",u:"https://x.com/search?q=%23MarkTuan"}
];
SI.IDEAS = [
 {id:1,code:"D1",d:"2026-11-30",p:["IG"],f:"Reel · 10–12 s",pl:"fun",easy:1,mins:18,t:"L",evidence:"editorial",tr:"cool",
  pr:"Approved Malee Coco coconut water · แพ็กน้ำมะพร้าวมาลีโคโค่ที่อนุมัติแล้ว",
  slot:"Suggested 12:00 ICT, Mon 30 Nov · เวลาที่แนะนำ 12:00 น. จันทร์ 30 พ.ย. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"อากาศเย็น ก็ยังเทน้ำมะพร้าวได้",hEN:"Cool air, and coconut water still pours.",
  cTH:"ช่วงอากาศเย็นแบบนี้ เทน้ำมะพร้าวใส่แก้วที่บ้าน แล้วไปต่อวันของคุณ วันนี้คุณนั่งมุมไหน?",cEN:"On a cool day like this, pour coconut water at home, then get on with your day. Where are you sitting?",
  shot:"Phone by a window. Open the approved pack, pour into a clear glass, hold for two seconds. Keep the real pour sound. No extra jacket, no thermometer. · มือถือข้างหน้าต่าง เปิดแพ็กที่อนุมัติ เทใส่แก้วใส ค้างสองวินาที ใช้เสียงเทจริง ไม่ใส่เสื้อกันหนาวเพิ่ม ไม่ใส่เทอร์โมมิเตอร์",
  steps:["Set one clear glass by the window (5 min) · วางแก้วใสข้างหน้าต่าง (5 นาที)","Film the open and the pour, two takes (8 min) · ถ่ายตอนเปิดและตอนเท สองเทค (8 นาที)","Cut to 10–12 seconds and write the caption (5 min) · ตัดเหลือ 10–12 วินาทีแล้วเขียนแคปชัน (5 นาที)"],
  tags:"#มาลีโคโค่ #MaleeCoco #อากาศเย็น #CoolSeason",
  srcNote:"Season context: TMD outlook issued 9 Oct 2026, and a TNN interview dated 29 Nov 2026. The pour itself is an editorial suggestion, not a measured trend.",
  confirm:"Use an approved Malee Coco pack and a room Malee can show.",
  caution:"Do not add a benefit line. The pour is only a drink in a glass."},
 {id:2,code:"D2",d:"2026-12-02",p:["TT","IG"],f:"TikTok · 15 s recipe",pl:"rec",easy:1,mins:25,t:"E",evidence:"editorial",tr:"party",
  pr:"Approved Malee Coco and approved fruit juice · น้ำมะพร้าวมาลีโคโค่และน้ำผลไม้ที่อนุมัติแล้ว",
  slot:"Suggested 19:30 ICT, Wed 2 Dec · เวลาที่แนะนำ 19:30 น. พุธ 2 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"ม็อกเทลคริสต์มาส จากน้ำมะพร้าว ไม่ใส่แอลกอฮอล์",hEN:"A Christmas mocktail from coconut water, with no alcohol in the glass.",
  cTH:"น้ำมะพร้าว น้ำผลไม้ และน้ำแข็ง แก้วนี้ไม่ใส่แอลกอฮอล์ วันคริสต์มาสปีนี้ตรงกับศุกร์ 25 ธันวาคม คุณจะจัดโต๊ะแบบไหน?",cEN:"Coconut water, fruit juice and ice. No alcohol goes in this glass. Christmas Day this year is Friday 25 December. How would you set the table?",
  shot:"Phone overhead, three cuts: ice in the glass, pour coconut water, pour a little juice, one stir. Original sound only. No bottle of alcohol in frame. · มือถือมุมบน สามช็อต ใส่น้ำแข็ง เทน้ำมะพร้าว เทน้ำผลไม้เล็กน้อย คนหนึ่งครั้ง ใช้เสียงที่เราสร้างเอง ห้ามมีขวดแอลกอฮอล์ในเฟรม",
  steps:["Ice plus the two approved packs (5 min) · น้ำแข็งกับแพ็กที่อนุมัติสองชิ้น (5 นาที)","Film three takes from above (15 min) · ถ่ายมุมบนสามเทค (15 นาที)","Cut to 15 seconds and write the caption (5 min) · ตัดเหลือ 15 วินาทีแล้วเขียนแคปชัน (5 นาที)"],
  tags:"#มาลี #MaleeCoco #ม็อกเทล #ChristmasMocktail",
  srcNote:"Editorial. New Engen’s 19 Nov 2026 note describes holiday drinks as a TikTok and Instagram format. That note is not a Thai measurement. Amarin Spotlight, 26 Nov 2026, describes advent-calendar unboxings; this film is not one.",
  confirm:"Brand team confirms the two packs can be poured together, and the on-screen ratio.",
  caution:"Do not compare this glass with another drink. Christmas is not a Thai public holiday on the Bank of Thailand list. No unlicensed music."},
 {id:3,code:"D3",d:"2026-12-05",p:["IG"],f:"Reel · 12 s",pl:"fest",easy:1,mins:25,t:"L",evidence:"verified",tr:"father",
  pr:"Approved fruit juice at a family table · น้ำผลไม้ที่อนุมัติบนโต๊ะครอบครัว",
  slot:"Suggested 11:45 ICT, Sat 5 Dec · เวลาที่แนะนำ 11:45 น. เสาร์ 5 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"วันพ่อ ปีนี้ถามเรื่องเล็กๆ ที่โต๊ะ",hEN:"Father's Day: one small question at the table.",
  cTH:"วันพ่อแห่งชาติปีนี้ตรงกับวันเสาร์ที่ 5 ธันวาคม ถ้าผู้ใหญ่ในบ้านยินดี ชวนเล่ามื้อที่ชอบตอนเด็กๆ สักประโยค ใครไม่สะดวก ไม่ต้องออกกล้อง",cEN:"Father's Day this year is Saturday 5 December. If the adults at home are willing, one sentence about a favourite childhood meal. Anyone who prefers can stay off camera.",
  shot:"Consenting adult hands set two glasses, a handwritten question, one short answer. An adult may speak off camera. No child is required. No portrait, flag, or emblem. · มือของผู้ใหญ่ที่ยินยอมจัดแก้วสองใบ คำถามลายมือ คำตอบสั้นๆ เสียงผู้ใหญ่นอกกล้องได้ ไม่ต้องมีเด็ก ห้ามพระบรมฉายาลักษณ์ ธง หรือตรา",
  steps:["Set the table and write one question (8 min) · จัดโต๊ะและเขียนคำถามหนึ่งข้อ (8 นาที)","Film the question and one answer (12 min) · ถ่ายคำถามและคำตอบหนึ่งประโยค (12 นาที)","Write a warm caption with no offer (5 min) · เขียนแคปชันอบอุ่นโดยไม่มีข้อเสนอขาย (5 นาที)"],
  tags:"#มาลี #วันพ่อแห่งชาติ #FathersDay #เรื่องที่โต๊ะ",
  srcNote:"Date: Bank of Thailand notification, text checked 30 Nov 2026. Saturday 5 Dec 2026 is the commemorative day. Monday 7 Dec is the substitute holiday. The family question is still an editorial film and needs approval.",
  confirm:"Written consent for every person and voice. Cultural and brand review before anything about 5 Dec is published.",
  caution:"Warm, inclusive wording. No pressure around grief. No royal portrait, emblem, or implied endorsement. No discount built on the day."},
 {id:4,code:"D4",d:"2026-12-12",p:["IG"],f:"Carousel · 3 slides",pl:"promo",t:"L",evidence:"verified",tr:"sale1212",
  pr:"Approved fruit-juice multipack · แพ็กน้ำผลไม้ที่อนุมัติแล้ว",
  slot:"Suggested 12:00 ICT, Sat 12 Dec · เวลาที่แนะนำ 12:00 น. เสาร์ 12 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"ก่อนวัน 12.12 เช็ก 3 ข้อนี้",hEN:"Before 12.12, check these three things.",
  cTH:"12.12 ปีนี้ตรงกับวันเสาร์ที่ 12 ธันวาคม เช็กขนาดแพ็ก จำนวนที่ต้องการ และเงื่อนไขร้าน ราคาหรือของแถมต้องเป็นข้อที่ฝ่ายขายยืนยันแล้วเท่านั้น",cEN:"12.12 this year is Saturday 12 December. Check pack size, the quantity you need, and the store’s terms. A price or a gift with purchase only if Sales has confirmed it.",
  shot:"Pack hero, fingers counting three, then three text cards. No checkout screen, no card logo, no personal data. · ภาพหลักของแพ็ก นับสามด้วยนิ้ว แล้วการ์ดข้อความสามใบ ห้ามหน้าชำระเงิน โลโก้บัตร หรือข้อมูลส่วนตัว",
  steps:["Hero photo of the approved pack (8 min) · ถ่ายภาพหลักของแพ็กที่อนุมัติ (8 นาที)","Three text cards: pack size, quantity, store terms (12 min) · การ์ดสามใบ: ขนาดแพ็ก จำนวน เงื่อนไขร้าน (12 นาที)","Caption with no price (5 min) · แคปชันโดยไม่ใส่ราคา (5 นาที)"],
  tags:"#มาลี #1212 #เช็กก่อนช้อป #ShopCheck",
  srcNote:"KTC TikTok Shop page, opened 30 Nov 2026: 12.12 is named as a Double Day inside a campaign dated 25 Jun–31 Dec 2026. The KTC Shopee 12.12 page opened the same day is still headed 12 Dec 2025 and is not used.",
  confirm:"Sales must confirm any official store, SKU and terms before a link or an offer is added.",
  caution:"No invented discount, free shipping, or lowest-price claim. Do not copy a KTC, Shopee, Lazada, or TikTok Shop offer onto Malee."},
 {id:5,code:"D5",d:"2026-12-21",p:["IG"],f:"Carousel · 4 slides",pl:"fest",t:"E",evidence:"editorial",tr:"hamper",
  pr:"Approved canned fruit and approved UHT small packs · ผลไม้กระป๋องและนม UHT กล่องเล็กที่อนุมัติแล้ว",
  slot:"Suggested 19:00 ICT, Mon 21 Dec · เวลาที่แนะนำ 19:00 น. จันทร์ 21 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"กระเช้าปีใหม่ จัดบนโต๊ะที่บ้าน",hEN:"A New Year hamper, built on the table at home.",
  cTH:"จัดกระเช้าของขวัญปีใหม่ 2570 บนโต๊ะที่บ้าน ผลไม้กระป๋องและนมกล่องเล็กที่อนุมัติแล้ว ใส่เท่าที่ฉลากบอกว่าเก็บได้ คุณจะมอบให้ใคร?",cEN:"Build a 2027 New Year hamper on the table at home. Approved canned fruit and small UHT packs, only what the label says can be kept. Who would you give it to?",
  shot:"Overhead: an empty basket, packs go in one at a time, a plain ribbon, a blank gift tag. No alcohol bottle, no price sticker, no ceremony image. · มุมบน ตะกร้าว่าง ใส่แพ็กทีละชิ้น โบว์เรียบๆ ป้ายของขวัญว่าง ห้ามขวดแอลกอฮอล์ สติกเกอร์ราคา หรือภาพพระราชพิธี",
  steps:["Confirm the packs and the basket (10 min) · ตรวจแพ็กและตะกร้า (10 นาที)","Four overhead photos, same table (15 min) · ถ่ายมุมบนสี่รูปบนโต๊ะเดิม (15 นาที)","Write the caption with no price (5 min) · เขียนแคปชันโดยไม่ใส่ราคา (5 นาที)"],
  tags:"#มาลี #กระเช้าของขวัญ #NewYearHamper #ปีใหม่2570",
  srcNote:"Editorial. This check did not open a 2027 hamper-fair announcement. Provincial fair pages for the previous New Year are not this season. Post on 21 Dec, after the 15–19 Dec period with no product posts.",
  confirm:"Brand team confirms which SKUs may sit together, plus shelf life and allergens from the label.",
  caution:"No alcohol in the basket. No price. Do not imply Malee is part of an OTOP fair. Do not add a benefit line."},
 {id:6,code:"D6",d:"2026-12-25",p:["TT","IG"],f:"TikTok · 12 s",pl:"fun",t:"E",evidence:"editorial",tr:"xmas",
  pr:"Approved canned fruit with Malee Coco coconut water · ผลไม้กระป๋องที่อนุมัติ กับน้ำมะพร้าวมาลีโคโค่",
  slot:"Suggested 19:30 ICT, Fri 25 Dec · เวลาที่แนะนำ 19:30 น. ศุกร์ 25 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"โต๊ะเพื่อน กับแก้วน้ำมะพร้าว",hEN:"A friends’ table, and a glass of coconut water.",
  cTH:"ศุกร์ 25 ธันวาคม จัดโต๊ะเล็กๆ ให้เพื่อนผู้ใหญ่ ผลไม้กระป๋องหนึ่งถ้วย น้ำมะพร้าวบนน้ำแข็ง แก้วนี้ไม่ใส่แอลกอฮอล์",cEN:"Friday 25 December. A small table for adult friends, one cup of canned fruit, coconut water over ice. No alcohol in the glass.",
  shot:"Phone overhead. Spoon the fruit into a cup, pour coconut water over ice, two glasses meet. Hands only, no faces required. Original sound, no carol. · มือถือมุมบน ตักผลไม้ลงถ้วย เทน้ำมะพร้าวบนน้ำแข็ง ชนแก้วสองใบ เห็นแค่มือ ไม่ต้องมีใบหน้า เสียงของเราเอง ไม่ใช้เพลงแครอล",
  steps:["Cup, ice, fruit and the coconut-water pack (8 min) · ถ้วย น้ำแข็ง ผลไม้ และแพ็กน้ำมะพร้าว (8 นาที)","Film the spoon, the pour and the toast (12 min) · ถ่ายช้อน การเท และการชนแก้ว (12 นาที)","Cut to 12 seconds (5 min) · ตัดเหลือ 12 วินาที (5 นาที)"],
  tags:"#มาลี #MaleeCoco #ChristmasTable #โต๊ะเพื่อน",
  srcNote:"Editorial friends’ table. Christmas Day is Friday 25 Dec 2026 and is not on the Bank of Thailand 2026 holiday list. New Engen, 19 Nov 2026, describes holiday drinks; this is our own footage.",
  confirm:"Brand team confirms the fruit SKU can be shown with the coconut-water pack. Adults only, with consent for any hand that is recognisable.",
  caution:"No licensed music. Do not add a benefit line about the fruit. Do not call this a Thai public holiday."},
 {id:7,code:"D7",d:"2026-12-31",p:["IG"],f:"Reel · 8–10 s",pl:"fest",t:"E",evidence:"verified",tr:"newyear",
  pr:"Approved plant-based drink · เครื่องดื่มจากพืชที่อนุมัติแล้ว",
  slot:"Suggested 20:00 ICT, Thu 31 Dec · เวลาที่แนะนำ 20:00 น. พฤหัส 31 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"นับถอยหลังด้วยแก้วที่ไม่มีแอลกอฮอล์",hEN:"Count down with a glass that has no alcohol.",
  cTH:"คืนวันสิ้นปี 31 ธันวาคม ยกแก้วเครื่องดื่มจากพืชที่บ้าน แก้วนี้ไม่ใส่แอลกอฮอล์ แล้วพบกันปี 2570",cEN:"New Year’s Eve, 31 December. Raise a plant-based glass at home. No alcohol in it. See you in 2027.",
  shot:"Your own string lights, a slow pour, a paper card that says 2570. No firework, no sky lantern, no crowd, no screen of someone else’s countdown. · ไฟเส้นของเราเอง เทช้าๆ การ์ดกระดาษเขียน 2570 ห้ามพลุ โคมลอย ภาพฝูงชน หรือหน้าจอนับถอยหลังของคนอื่น",
  steps:["Lights, glass and the approved pack (8 min) · ไฟ แก้ว และแพ็กที่อนุมัติ (8 นาที)","Film the pour and the card (10 min) · ถ่ายการเทและการ์ด (10 นาที)","Cut to 8–10 seconds (5 min) · ตัดเหลือ 8–10 วินาที (5 นาที)"],
  tags:"#มาลี #ปีใหม่2570 #NewYear2027 #PlantBased",
  srcNote:"Date: Bank of Thailand notification lists Thursday 31 Dec 2026 as New Year’s Eve for financial institutions. The glass is an editorial suggestion. 1 Jan 2027 is New Year’s Day on the civil calendar; the 2027 BOT list was not opened.",
  confirm:"Use an approved plant-based SKU. Say only what the label says if anyone asks what is in it.",
  caution:"Do not add a benefit line. No firework. This is not a sale post."}
];
SI.THEMES = {week:"30 Nov–6 Dec 2026", weekTH:"30 พ.ย.–6 ธ.ค. 2569",
  from:"Sources checked 30 Nov 2026 ICT. A verified line is a calendar or a campaign page that was opened. An editorial line is a filming suggestion, not a measured trend. No view or engagement numbers are used.",
  items:[
 {k:"father",lead:1,th:"วันพ่อ เสาร์ 5 ธ.ค.",en:"Father's Day, Saturday 5 Dec",
  why:"Bank of Thailand notification, text checked 30 Nov 2026: Saturday 5 December 2026 is the birthday anniversary, National Day and Father’s Day. Monday 7 December is the substitute holiday. That Monday is a timing fact, not a Malee closure or a sale.",
  pr:"Approved fruit juice at a family table.",ids:[3],
  note:"Consenting adults, one small question, no child required. No royal portrait, emblem, implied endorsement, or discount tied to the day."},
 {k:"cool",th:"อากาศเย็น เทที่บ้าน",en:"Cool air, pour at home",
  why:"TMD’s outlook issued 9 Oct 2026 says the cool season runs to about mid-February 2027 and is milder than last year. TNN on 29 Nov 2026 reported a forecast-division interview describing another cool pulse around 6–7 Dec. The glass is editorial.",
  pr:"Approved Malee Coco.",ids:[1],
  note:"Do not turn the weather note into a Malee forecast. Do not add a benefit line."},
 {k:"party",th:"ซ้อมแก้วคริสต์มาส ที่ไม่มีแอลกอฮอล์",en:"Practice a Christmas glass, with no alcohol",
  why:"Christmas Day is Friday 25 December 2026, and it is not on the Bank of Thailand 2026 holiday list. New Engen’s note updated 19 Nov 2026 describes holiday drinks on TikTok and Instagram. That is an international format note, not a Thai score. This week’s film is a practice glass.",
  pr:"Approved Malee Coco and approved fruit juice.",ids:[2],
  note:"No alcohol bottle in frame. No unlicensed carol. The 25 Dec table is a later card."},
 {k:"ahead",th:"ทางไปปีใหม่ เว้นช่วงพระราชพิธี",en:"The path to New Year, with a quiet gap",
  why:"12.12 is Saturday 12 December. A KTC TikTok Shop page opened 30 Nov 2026 still names 12.12 as a Double Day through 31 Dec 2026. PRD, 11 Nov 2026: royal ceremonies run 15–19 Dec, and 16 Dec is the special holiday. The Bank of Thailand holiday page, opened 30 Nov 2026, also lists 16 Dec as a bank holiday. New Year’s Eve is Thursday 31 Dec.",
  pr:"Fruit juice on 12 Dec, canned fruit with UHT on 21 Dec, canned fruit with coconut water on 25 Dec, a plant-based drink on 31 Dec.",ids:[4,5,6,7],
  note:"No product post from 15 to 19 Dec, and no ceremony footage. Do not copy a card offer. The hamper is editorial: no 2027 fair announcement was opened. No invented New Year sale."}
]};
SI.LATEST = {checked:"30 Nov 2026 ICT",
  intro:"Checked 30 Nov 2026 ICT. A verified line is a calendar fact or a page that was opened. An editorial line is a filming suggestion. Nothing here is a popularity, view, or engagement score. Volumes from the X snapshot are not shown.",
  items:[
 {k:"father",kind:"verified",en:"Father's Day is Saturday 5 Dec 2026",th:"วันพ่อตรงกับเสาร์ 5 ธ.ค. 2569",
  what:"The Bank of Thailand notification lists Monday 7 December 2026 as the substitute for H.M. King Bhumibol Adulyadej the Great’s Birthday, National Day and Father’s Day, because the day itself is Saturday 5 December 2026. Text checked 30 Nov 2026.",
  use:"D3, Saturday 5 Dec, 11:45 ICT: one family-table question with consenting adults. Do not post a closure on Monday 7 Dec.",
  limit:"This board does not announce Malee’s offices or stores. No royal portrait, emblem, or implied endorsement.",
  src:[{t:"Bank of Thailand notification PDF, checked 30 Nov 2026",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2568/EngPDF/25680162.pdf"}],risk:"No royal image and no discount on the day"},
 {k:"cool",kind:"editorial",en:"Cool season is context for a home pour",th:"หน้าหนาวเป็นบริบทของแก้วที่บ้าน",
  what:"TMD’s 9 Oct 2026 outlook describes a cool season into about mid-February 2027, milder than the year before. TNN on 29 Nov 2026 quoted a forecast official on another cool pulse around 6–7 Dec. Temperatures from that article are not copied here.",
  use:"D1, Monday 30 Nov, 12:00 ICT: a window pour of approved coconut water. The weather line stays in the source note.",
  limit:"Not a Malee forecast and not a verified social format. Do not add a benefit line.",
  src:[{t:"TMD cool-season outlook, issued 9 Oct 2026",u:"https://www.tmd.go.th/media/climate/seasonal_announce/2569_%E0%B8%A0%E0%B8%8A_%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%99%E0%B8%9A_%E0%B8%84%E0%B8%B2%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%B2%E0%B8%A2%E0%B8%A4%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B8%A7%E0%B8%AF-%E0%B8%9B-2569-2570-1.pdf"},{t:"TNN, 29 Nov 2026",u:"https://www.tnnthailand.com/tnnexclusive/253667/"}],risk:"Do not add a benefit line"},
 {k:"party",kind:"editorial",en:"A no-alcohol Christmas glass is a suggestion",th:"แก้วคริสต์มาสที่ไม่มีแอลกอฮอล์เป็นข้อเสนอ",
  what:"25 December 2026 is a Friday and is not on the Bank of Thailand 2026 holiday list. New Engen, updated 19 Nov 2026, describes holiday drinks on TikTok and Instagram. Amarin Spotlight, 26 Nov 2026, describes advent-calendar unboxings. Neither is a Thai view count.",
  use:"D2, Wednesday 2 Dec, 19:30 ICT, is the practice glass. D6, Friday 25 Dec, 19:30 ICT, is the friends’ table.",
  limit:"Do not compare this glass with another drink. Do not film an advent calendar. No unlicensed music.",
  src:[{t:"New Engen, updated 19 Nov 2026",u:"https://newengen.com/insights/christmas-tiktok-instagram-trends/"},{t:"Amarin Spotlight, 26 Nov 2026",u:"https://www.amarintv.com/spotlight/business-marketing/563807"}],risk:"Do not add a benefit line"},
 {k:"sale1212",kind:"verified",en:"12.12 is a named Double Day, not a Malee offer",th:"12.12 เป็นวันเลขเบิ้ลที่มีชื่อไว้ ไม่ใช่ข้อเสนอของมาลี",
  what:"The KTC TikTok Shop page, opened 30 Nov 2026, runs 25 Jun 2026–31 Dec 2026 and names 12.12 as a Double Day. The KTC Shopee 12.12 page opened the same day is still dated 12 Dec 2025, so it is not this year’s source. No price from either page is repeated here.",
  use:"D4, Saturday 12 Dec, 12:00 ICT: a three-point checklist. Pack size, quantity, store terms.",
  limit:"Not proof of a Malee discount, voucher, or Live. Sales must approve any link and any price.",
  src:[{t:"KTC TikTok Shop page, opened 30 Nov 2026",u:"https://www.ktc.co.th/promotion/online-shopping-services/online-shopping/tiktok-shop-codes"}],risk:"Do not copy another company's offer"},
 {k:"respect",kind:"verified",en:"15–19 Dec is a royal ceremony period, with no product post",th:"15–19 ธ.ค. เป็นช่วงพระราชพิธี งดโพสต์สินค้า",
  what:"PRD, dated 11 Nov 2026 and opened 30 Nov 2026: the Cabinet on 10 Nov designated 16 Dec 2026 as a special official holiday, and the ceremonies run 15–19 Dec. The Bank of Thailand holiday page, opened 30 Nov 2026, states that 16 Dec is also an additional bank holiday.",
  use:"Leave 15–19 Dec empty of product posts. The hamper card is Monday 21 Dec, after that window.",
  limit:"Not a guide to the ceremony, a broadcast, or a portrait. Not a Malee closure announcement.",
  src:[{t:"PRD, 11 Nov 2026",u:"https://thailand.prd.go.th/en/content/category/detail/id/3324/iid/559233"},{t:"Bank of Thailand holiday page, opened 30 Nov 2026",u:"https://www.bot.or.th/en/financial-institutions-holiday.html"}],risk:"No ceremony footage, portrait, or emblem"},
 {k:"newyear",kind:"verified",en:"New Year's Eve is Thursday 31 Dec 2026",th:"วันสิ้นปีคือพฤหัส 31 ธ.ค. 2569",
  what:"The Bank of Thailand notification lists Thursday 31 December 2026 as New Year’s Eve. Friday 1 January 2027 is New Year’s Day on the civil calendar. The 2027 BOT holiday list was not opened in this check.",
  use:"D7, Thursday 31 Dec, 20:00 ICT: a plant-based glass at home, no alcohol in the glass, a paper card for 2570.",
  limit:"Not a sale, not a firework, and not a claim that 1 Jan has a confirmed retailer campaign.",
  src:[{t:"Bank of Thailand notification PDF, checked 30 Nov 2026",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2568/EngPDF/25680162.pdf"}],risk:"No firework footage and no invented sale"},
 {k:"hamper",kind:"editorial",en:"The New Year hamper is a table idea, not a fair we verified",th:"กระเช้าปีใหม่เป็นไอเดียบนโต๊ะ ไม่ใช่งานที่เราตรวจแล้ว",
  what:"No 2027 hamper-fair announcement was opened on 30 Nov 2026. Pages about provincial fairs for the previous New Year are a year old and are not used.",
  use:"D5, Monday 21 Dec, 19:00 ICT: canned fruit and small UHT packs in a basket at home, after the quiet window.",
  limit:"Not an OTOP partnership and not a price. Shelf life comes from the label only.",
  src:[{t:"No 2027 fair page was opened. Editorial suggestion written 30 Nov 2026.",u:""}],risk:"No alcohol in the basket and no price"}
 ],
 notChasing:{
  en:"What we are not chasing. Public X Thailand trends, top 20, retrieved 30 Nov 2026 ICT (WOEID 23424960). Volumes came back with the snapshot and are not shown. The entries we saw were entertainment and fandom tags. This list is not a reason to post.",
  th:"สิ่งที่เราไม่ไปร่วม ท็อป 20 เทรนด์ X ประเทศไทย เก็บเมื่อ 30 พ.ย. 2569 มีตัวเลขปริมาณกลับมาด้วย และไม่ได้นำมาแสดง ที่เห็นเป็นแท็กบันเทิงและแฟนด้อม รายการนี้ไม่ใช่เหตุผลให้โพสต์",
  items:[
    {t:"#MarkTuan",u:"https://x.com/search?q=%23MarkTuan",why:"Celebrity and fandom tag. Do not use the name, photos, or audio."},
    {t:"MAGIC LOVER Q12",u:"https://x.com/search?q=MAGIC%20LOVER%20Q12",why:"Series and fandom. Do not use the title, stills, or cast."},
    {t:"#COPTERBANKxMISTINE",u:"https://x.com/search?q=%23COPTERBANKxMISTINE",why:"Another brand’s collaboration. Do not use the tag or imply a partnership."},
    {t:"KENGNAMPING OHAE OHOH",u:"https://x.com/search?q=KENGNAMPING%20OHAE%20OHOH",why:"Fandom tag. Do not use the names or the clip."}
  ],
  foot:"Father’s Day, 12.12, Christmas and New Year were not the entries on this snapshot. Loy Krathong has passed and is not this week’s plan. A home pour or a hamper, if you film one, uses Malee’s own footage and audio."
 }
};
SI.TRENDS = [
 {en:"Window pour",th:"เทข้างหน้าต่าง",how:"One pack, one glass, the real pour sound. · หนึ่งแพ็ก หนึ่งแก้ว เสียงเทจริง",e:1},
 {en:"Three-cut mocktail",th:"ม็อกเทลสามช็อต",how:"Ice, coconut water, juice. No alcohol in the glass. · น้ำแข็ง น้ำมะพร้าว น้ำผลไม้ ไม่ใส่แอลกอฮอล์ในแก้ว",e:1},
 {en:"Family question",th:"คำถามที่โต๊ะ",how:"Consenting adults. Off camera is fine. · ผู้ใหญ่ที่ยินยอม ไม่ออกกล้องก็ได้",e:1},
 {en:"Three-point checklist",th:"เช็กสามข้อ",how:"Pack size, quantity, store terms. No price unless Sales approved it. · ขนาดแพ็ก จำนวน เงื่อนไขร้าน ไม่ใส่ราคาถ้าฝ่ายขายยังไม่อนุมัติ",e:1},
 {en:"Hamper flat-lay",th:"กระเช้ามุมบน",how:"Approved packs in a basket. No price tag. · แพ็กที่อนุมัติในตะกร้า ไม่ติดป้ายราคา",e:1},
 {en:"Friends’ table",th:"โต๊ะเพื่อน",how:"Hands and glasses. Original sound. · มือกับแก้ว เสียงของเราเอง",e:1},
 {en:"Countdown card",th:"การ์ดนับปี",how:"A paper card and a pour. No firework. · การ์ดกระดาษกับเสียงเท ไม่ใช้พลุ",e:1},
 {en:"Label answer",th:"ตอบจากฉลาก",how:"Say only what is printed on the pack. · พูดเท่าที่พิมพ์บนแพ็ก",e:1}
];
SI.COMPETITORS = [
 {b:"Tipco",cat:"Juice · น้ำผลไม้"},{b:"Doi Kham",cat:"Juice · น้ำผลไม้"},{b:"UFC Refresh",cat:"Coconut water · น้ำมะพร้าว"},
 {b:"Chabaa",cat:"Juice · น้ำผลไม้"},{b:"if (if-coconut)",cat:"Coconut water · น้ำมะพร้าว"},{b:"Foremost",cat:"Dairy · นม"},{b:"Dutch Mill",cat:"Dairy / yogurt drink · นม/นมเปรี้ยว"}
];
SI.COMP_COLS = [
 ["fb","FB page link","ลิงก์เพจ FB"],["ig","IG handle","ชื่อ IG"],["tt","TikTok handle","ชื่อ TikTok"],
 ["fol","Followers FB/IG/TT","ผู้ติดตาม FB/IG/TT"],["ppw","Posts per week","โพสต์/สัปดาห์"],["fmt","Most used format","รูปแบบที่ใช้บ่อย"],
 ["best","Best post this month (link)","โพสต์เด่นเดือนนี้ (ลิงก์)"],["note","What we can learn","เราเรียนรู้อะไรได้"],["chk","Date checked","วันที่เช็ก"]
];
SI.VIZ = [
 {k:"heat",en:"When people respond: a day × hour heatmap, after you upload real rows",th:"คนตอบช่วงไหน: ตารางสีวัน × ชั่วโมง หลังอัปโหลดแถวจริง"},
 {k:"bars",en:"Content pillar vs saves + shares per 1,000 reach, from your file",th:"หมวดเนื้อหา เทียบเซฟ+แชร์ต่อคนเห็น 1,000 คน จากไฟล์ของคุณ"},
 {k:"cal",en:"This calendar with each post's result on the date, once results exist",th:"ปฏิทินนี้พร้อมผลของแต่ละโพสต์ เมื่อมีผลแล้ว"},
 {k:"cloud",en:"Hashtag cloud from your own posts, not from a trend chart",th:"เมฆแฮชแท็กจากโพสต์ของเราเอง ไม่ใช่จากชาร์ตเทรนด์"},
 {k:"sov",en:"Competitor share of voice, only after the team fills the watch table",th:"สัดส่วนเสียงคู่แข่ง หลังทีมกรอกตารางติดตามแล้ว"},
 {k:"gal",en:"Top posts gallery ranked by saves, from your upload",th:"แกลเลอรีโพสต์เด่นเรียงตามเซฟ จากไฟล์ที่อัปโหลด"},
 {k:"line",en:"Follower line with post markers, from your upload",th:"เส้นผู้ติดตามพร้อมจุดวันที่โพสต์ จากไฟล์ที่อัปโหลด"},
 {k:"ab",en:"Hook scoreboard: which first line keeps people watching, from your tests",th:"ตารางฮุก: ประโยคแรกแบบไหนคนดูต่อ จากการทดสอบของคุณ"}
];
