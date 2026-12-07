/* Malee Social Ideas — content data for 7 Dec 2026–10 Jan 2027.
   Ideas are drafts. Product SKUs, packs, ingredients and serving instructions must be confirmed by the brand team.
   Checked 7 Dec 2026 ICT. "Verified" means a public page was opened, not that something is popular.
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
/* start must be a Monday. Five weeks: 7–13 Dec, 14–20 Dec, 21–27 Dec, 28 Dec–3 Jan, 4–10 Jan. Dates are calendar dates, not viewer-local. */
SI.PLAN = {start:"2026-12-07", weeks:5, en:"7 Dec 2026 – 10 Jan 2027", th:"7 ธ.ค. 2569 – 10 ม.ค. 2570", weekEn:"7–13 Dec 2026", weekTh:"7–13 ธ.ค. 2569"};
SI.EVENTS = [
  {d:"2026-12-07",en:"Substitute holiday for Father's Day, National Day and the birthday anniversary. Do not post a store closure, a belated Father's Day film, or a sale.",th:"วันหยุดชดเชยวันพ่อแห่งชาติ อย่าโพสต์ปิดร้าน อย่าถ่ายวันพ่อซ้ำ และอย่าทำเซล",k:"note",note:"Bank of Thailand notification, text checked 30 Nov 2026. Bangkok Insight, 2 Dec 2026, lists the same Monday. Not a Malee closure."},
  {d:"2026-12-10",en:"Constitution Day. No product tie-in on this board.",th:"วันรัฐธรรมนูญ ไม่ผูกสินค้าในแผนนี้",k:"note"},
  {d:"2026-12-12",en:"12.12 is a named Double Day. POINTX published a Shopee and Lazada window for 10–14 Dec 2026. KTC's TikTok Shop page still names 12.12. Not a Malee price or voucher.",th:"12.12 เป็นวันเลขเบิ้ลที่มีชื่อไว้ พอยท์เอกซ์ประกาศช่วง 10–14 ธ.ค. 2569 และหน้า TikTok Shop ของเคทีซียังระบุ 12.12 ไม่ใช่ราคาหรือคูปองของมาลี",k:"sale",note:"Do not copy either offer."},
  {d:"2026-12-15",to:"2026-12-19",en:"Royal Cremation period. No product post and no ceremony footage.",th:"ช่วงพระราชพิธี งดโพสต์สินค้า และงดภาพพระราชพิธี",k:"respect",note:"PRD, 11 Nov 2026: ceremonies 15–19 Dec. The Cabinet holiday and the Bank of Thailand bank holiday are 16 Dec. Bangkok Insight, 2 Dec 2026, still describes 16 Dec as that special holiday."},
  {d:"2026-12-25",en:"Christmas Day, Friday. It is not on the Bank of Thailand 2026 holiday list. A home table only. The 25th is not a legal pay date, and this board has no payday sale.",th:"วันคริสต์มาส วันศุกร์ ไม่อยู่ในรายการวันหยุด ธปท. ปี 2569 ใช้เป็นมุมโต๊ะที่บ้านเท่านั้น วันที่ 25 ไม่ใช่วันจ่ายค่าจ้างตามกฎหมาย และแผนนี้ไม่มีเซลวันจ่าย",k:"fest"},
  {d:"2026-12-31",en:"New Year's Eve. The Bank of Thailand lists this Thursday as a financial-institutions holiday. No firework footage.",th:"วันสิ้นปี ธปท. ระบุวันพฤหัสนี้เป็นวันหยุดสถาบันการเงิน ห้ามใช้ภาพพลุ",k:"fest"},
  {d:"2027-01-01",en:"New Year's Day. Bank of Thailand notification No. 37/2569 lists Friday 1 January 2027 as a financial-institutions holiday. Not a Malee sale.",th:"วันขึ้นปีใหม่ ประกาศ ธปท. ที่ 37/2569 ระบุวันศุกร์ที่ 1 มกราคม 2570 เป็นวันหยุดสถาบันการเงิน ไม่ใช่เซลของมาลี",k:"note"},
  {d:"2027-01-09",en:"National Children's Day, the second Saturday of January. No child is required on camera. The 2027 slogan was not opened. It is not on the Bank of Thailand 2027 list.",th:"วันเด็กแห่งชาติ เสาร์ที่สองของมกราคม ไม่ต้องมีเด็กในกล้อง รอบนี้ยังไม่ได้เปิดคำขวัญปี 2570 และไม่อยู่ในรายการวันหยุด ธปท. ปี 2570",k:"fest",note:"Wikipedia states the rule and lists B.E. 2570 as 9 January. Page read 7 Dec 2026."}
];
SI.OUTSIDE = [
  {d:"After Sun 10 Jan 2027",en:"This board stops on 10 Jan 2027. Do not invent a Malee New Year sale for 1 January. A 1 January retailer campaign was not opened as a Malee offer.",th:"แผนนี้จบวันที่ 10 ม.ค. 2570 อย่าแต่งโปรปีใหม่ของมาลีในวันที่ 1 ม.ค. รอบนี้ยังไม่ได้เปิดแคมเปญร้านวันปีใหม่มาเป็นข้อเสนอของมาลี"},
  {d:"Sun 21 Feb 2027",en:"Makha Bucha Day. Bank of Thailand notification No. 37/2569 lists Monday 22 February 2027 as the substitute holiday. It is outside this board.",th:"วันมาฆบูชา ประกาศ ธปท. ที่ 37/2569 ให้วันจันทร์ที่ 22 ก.พ. 2570 เป็นวันหยุดชดเชย อยู่นอกแผนนี้"},
  {d:"From Wed 1 Apr 2027",en:"One area-office school calendar (สพป.พะเยา เขต 1, academic year 2569) puts the long break at 1 April–15 May 2570. December on that calendar is still a teaching month. Do not post that school is out this week.",th:"ปฏิทิน สพป.พะเยา เขต 1 ปีการศึกษา 2569 ให้ปิดเทอมใหญ่ 1 เม.ย.–15 พ.ค. 2570 เดือนธันวาคมในปฏิทินนั้นยังเป็นเดือนเรียน อย่าโพสต์ว่าโรงเรียนปิดเทอมในสัปดาห์นี้"}
];
SI.SEASON = {en:"Cool-season context, not a forecast post and not a claim that Bangkok is cold. The Meteorological Department's winter outlook issued 3 Dec 2026 says the season started on 9 Nov 2026, runs to about February 2027, is milder than last year, and that the coldest stretch is about late December 2026 through January 2027. The 7-day forecast issued 6 Dec 2026 at 12:00 still describes cool-to-cold mornings in the upper country for 6–12 Dec, with unsettled storms possible 9–12 Dec. Temperatures are not copied here. Film at home.",
  th:"บริบทหน้าหนาว ไม่ใช่โพสต์พยากรณ์ และไม่ใช่คำกล่าวว่ากรุงเทพหนาว แนวโน้มฤดูหนาวของกรมอุตุนิยมวิทยาออก 3 ธ.ค. 2569 บอกว่าฤดูเริ่ม 9 พ.ย. 2569 ไปถึงราว ก.พ. 2570 หนาวเย็นน้อยกว่าปีที่แล้ว และช่วงหนาวที่สุดราวปลาย ธ.ค. 2569 ถึง ม.ค. 2570 พยากรณ์ 7 วันออก 6 ธ.ค. 2569 เวลา 12:00 น. ยังบอกว่าตอนบนของประเทศมีอากาศเย็นถึงหนาวในตอนเช้าช่วง 6–12 ธ.ค. และอาจมีฝนฟ้าคะนองช่วง 9–12 ธ.ค. ไม่ได้นำตัวเลขอุณหภูมิมาลงที่นี่ ถ่ายที่บ้าน"};
SI.SOURCES = [
  {t:"Bank of Thailand notification PDF No. 31/2568, text checked 30 Nov 2026. Saturday 5 December 2026 is H.M. King Bhumibol Adulyadej the Great’s Birthday, National Day and Father’s Day. Monday 7 December 2026 is the substitute holiday. Thursday 10 December 2026 is Constitution Day. Thursday 31 December 2026 is New Year’s Eve. Christmas Day is not on this list. This week’s check did not re-download the PDF. Bangkok Insight, published 2 Dec 2026 and read 7 Dec 2026, lists the same December dates.",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2568/EngPDF/25680162.pdf"},
  {t:"Bank of Thailand financial-institutions holiday page, opened 7 Dec 2026. The page still states that Wednesday 16 December 2026 is an additional special holiday for financial institutions and specialised financial institutions. It is not a Malee store-closure notice.",u:"https://www.bot.or.th/en/financial-institutions-holiday.html"},
  {t:"Bank of Thailand notification PDF No. 37/2569, announced 17 Aug 2026, text read 7 Dec 2026. Friday 1 January 2027 is New Year’s Day for financial institutions. Sunday 21 February 2027 is Makha Bucha Day, with Monday 22 February as the substitute. Saturday 9 January 2027 is not on this list.",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2569/EngPDF/25690175.pdf"},
  {t:"The Bangkok Insight, published 2 Dec 2026, article read 7 Dec 2026. It lists 7 Dec, 10 Dec, 16 Dec and 31 Dec 2026, and describes 31 Dec 2026–3 Jan 2027 as four consecutive days off. Used as a calendar recap, not as a Malee closure.",u:"https://www.thebangkokinsight.com/news/politics-general/general/1726630/"},
  {t:"Government Public Relations Department (thailand.prd.go.th), dated 11 Nov 2026, page opened 30 Nov 2026. The Cabinet on 10 Nov 2026 designated Wednesday 16 December 2026 as a special official holiday for the Royal Cremation. The ceremonies run 15–19 December 2026. Used only to keep product posts off those days. Not a filming guide. Not re-opened on 7 Dec.",u:"https://thailand.prd.go.th/en/content/category/detail/id/3324/iid/559233"},
  {t:"POINTX, published 3 Dec 2026, page read 7 Dec 2026. A Shopee and Lazada points promotion dated 10–14 December 2026. This shows 12.12 sits inside a live commerce window. The points rate is not repeated here. It is not a Malee discount, voucher, or Live slot.",u:"https://pointx.com/double-day-12-12-2026/"},
  {t:"KTC TikTok Shop promotion page, opened 7 Dec 2026. The campaign window is still 25 June 2026–31 December 2026, and it still names 12.12 among Double Day dates. The same page uses the word PAYDAY across that window. Baht amounts, minimum spends and codes on that page are not copied. It is not a Malee price, and it does not state that 25 December is a national pay date.",u:"https://www.ktc.co.th/promotion/online-shopping-services/online-shopping/tiktok-shop-codes"},
  {t:"Labour Protection Act B.E. 2541, section 70, via a LawNode text compared 19 Nov 2026, and a JOBTOPGUN explainer updated 3 Dec 2026, both read 7 Dec 2026. Monthly wages must be paid at least once a month, on the date in the contract. The law does not set the 25th. This is why the board does not call 25 December a payday sale.",u:"https://www.jobtopgun.com/article/salary-payday/"},
  {t:"Thai Wikipedia, National Children's Day, page read 7 Dec 2026. The day is the second Saturday of January. The page's year table lists B.E. 2570 as 9 January. The 2027 slogan was not on that page. No child is required in a Malee film.",u:"https://th.wikipedia.org/wiki/%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B9%80%E0%B8%94%E0%B9%87%E0%B8%81%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4_(%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%E0%B9%84%E0%B8%97%E0%B8%A2)"},
  {t:"Phayao Primary Educational Service Area Office 1, school open/close calendar for academic year 2569, PDF opened 7 Dec 2026. Term 2 starts 1 Nov 2569. December is marked as a teaching month, with public-holiday marks on 7 Dec, 10 Dec and 31 Dec, and New Year's Day on 1 Jan 2570. The long break on this calendar is 1 Apr–15 May 2570. This is one area office, not every school.",u:"https://www.pyo1.go.th/songserm/wp-content/uploads/2026/04/%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%97%E0%B8%B4%E0%B8%99%E0%B9%80%E0%B8%9B%E0%B8%B4%E0%B8%94%E0%B8%9B%E0%B8%B4%E0%B8%94%E0%B8%AA%E0%B8%96%E0%B8%B2%E0%B8%99%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2-2569.pdf"},
  {t:"Thai Meteorological Department winter outlook, issued 3 December 2026, text read 7 Dec 2026. The cool season started 9 November 2026, is expected to run to about February 2027, and is described as milder than the year before. The coldest period is about late December 2026 through January 2027. Degree figures in that file are not copied onto this board.",u:"https://www.tmd.go.th/media/climate/seasonal_announce/%E0%B8%84%E0%B8%B2%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%B2%E0%B8%A2%E0%B8%A4%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B8%A7%E0%B8%AF-%E0%B8%9B69-70_final-%E0%B8%AD%E0%B8%9E%E0%B9%80%E0%B8%94%E0%B8%95-1.pdf"},
  {t:"Thai Meteorological Department 7-day forecast, issued 6 December 2026 at 12:00, page opened 7 Dec 2026. For 6–12 December the upper country is described as cool to cold in the morning, with possible thunderstorms and gusts around 9–12 December. Degree figures are not copied here. This is not a Malee weather post.",u:"https://tmd.go.th/forecast/sevenday"},
  {t:"Thai Meteorological Department monthly outlook for December 2026, issued 3 November 2026, page opened 7 Dec 2026. Upper Thailand is described as cool, with cold spells in the north and northeast. Bangkok and vicinity: cool on some days. Degree figures are not copied here.",u:"https://tmd.go.th/forecast/monthly"},
  {t:"TokConnect Thailand TikTok roundup, updated 6 Dec 2026, page read 7 Dec 2026. For 28 Nov–4 Dec it listed Thai-costume tags, a TikTok Shop 12.12 tag, Father's Day tags and a Pattaya fireworks tag. Post and view counts on that page are not copied here. Those tags did not become Malee hashtags.",u:"https://tokconnect.com/trends/thailand/"},
  {t:"New Engen, Instagram trends note, page read 7 Dec 2026. It describes December formats that turn an everyday sound into a commercial Christmas song, plus gift-tree graphics and wrapping reveals. It is not a Thai measurement. Malee does not use that audio.",u:"https://newengen.com/insights/instagram-trends/"},
  {t:"Ad Addict, December 2026 content-day guide, published 24 Nov 2026, read 7 Dec 2026. It lists Christmas and many unofficial theme days. Those unofficial days did not set this plan.",u:"https://adaddictth.com/knowledge/Special-Day-December-2026"},
  {t:"Public X Thailand trends, WOEID 23424960, top 20 names, retrieved 7 Dec 2026 ICT. Volumes came back with the snapshot and are not shown. The names were concerts, series and other brands. They did not set this week’s plan.",u:"https://x.com/search?q=%23WilliamEstConcertD2"}
];
SI.IDEAS = [
 {id:1,code:"W1",d:"2026-12-08",p:["IG"],f:"Reel · 10–12 s",pl:"fun",easy:1,mins:18,t:"L",evidence:"editorial",tr:"cool",
  pr:"Approved Malee Coco coconut water · แพ็กน้ำมะพร้าวมาลีโคโค่ที่อนุมัติแล้ว",
  slot:"Suggested 12:00 ICT, Tue 8 Dec · เวลาที่แนะนำ 12:00 น. อังคาร 8 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"อากาศเย็นช่วงนี้ เทแก้วที่บ้านก็พอ",hEN:"Cool-season air. A glass at home is enough.",
  cTH:"เทน้ำมะพร้าวใส่แก้วที่บ้าน แล้วไปต่อวันของคุณ วันนี้คุณนั่งมุมไหน?",cEN:"Pour coconut water at home, then get on with your day. Where are you sitting?",
  shot:"Phone by a window. Open the approved pack, pour into a clear glass, hold for two seconds. Keep the real pour sound. No thermometer, no jacket added for the camera, no weather map. · มือถือข้างหน้าต่าง เปิดแพ็กที่อนุมัติ เทใส่แก้วใส ค้างสองวินาที ใช้เสียงเทจริง ไม่ใส่เทอร์โมมิเตอร์ ไม่ใส่เสื้อเพิ่มให้กล้อง และไม่ใส่แผนที่อากาศ",
  steps:["Set one clear glass by the window (5 min) · วางแก้วใสข้างหน้าต่าง (5 นาที)","Film the open and the pour, two takes (8 min) · ถ่ายตอนเปิดและตอนเท สองเทค (8 นาที)","Cut to 10–12 seconds and write the caption (5 min) · ตัดเหลือ 10–12 วินาทีแล้วเขียนแคปชัน (5 นาที)"],
  tags:"#มาลีโคโค่ #MaleeCoco #น้ำมะพร้าว #CoolSeason",
  srcNote:"Editorial pour. Season context: TMD winter outlook issued 3 Dec 2026, and the 7-day forecast issued 6 Dec 2026. Temperatures are not copied. Do not say Bangkok is cold.",
  confirm:"Use an approved Malee Coco pack and a room Malee can show.",
  caution:"Do not add a benefit line. The pour is only a drink in a glass. Monday 7 Dec is the substitute holiday: do not post a closure on that day."},
 {id:2,code:"W2",d:"2026-12-09",p:["TT","IG"],f:"TikTok · 12 s",pl:"com",easy:1,mins:22,t:"E",evidence:"editorial",tr:"pick",
  pr:"Approved Malee Coco coconut water and approved fruit juice · น้ำมะพร้าวมาลีโคโค่และน้ำผลไม้ที่อนุมัติแล้ว",
  slot:"Suggested 19:30 ICT, Wed 9 Dec · เวลาที่แนะนำ 19:30 น. พุธ 9 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"สองแก้ว เลือกแก้วเดียว",hEN:"Two glasses. Pick one.",
  cTH:"น้ำมะพร้าวหรือน้ำผลไม้ วันนี้คุณหยิบแก้วไหน? ทั้งสองแก้วไม่ใส่แอลกอฮอล์ คอมเมนต์เลข 1 หรือ 2",cEN:"Coconut water or fruit juice. Which glass today? No alcohol in either glass. Comment 1 or 2.",
  shot:"Phone overhead. Two clear glasses. Pour coconut water into the first, fruit juice into the second, then a finger points at one. Original pour sound only. No commercial song and no bottle of alcohol. · มือถือมุมบน แก้วใสสองใบ เทน้ำมะพร้าวลงใบแรก เทน้ำผลไม้ลงใบที่สอง แล้วนิ้วชี้ใบหนึ่ง ใช้เสียงเทของเราเอง ห้ามเพลงเชิงพาณิชย์ และห้ามขวดแอลกอฮอล์",
  steps:["Two glasses and the two approved packs (5 min) · แก้วสองใบกับแพ็กที่อนุมัติสองชิ้น (5 นาที)","Film three takes from above (12 min) · ถ่ายมุมบนสามเทค (12 นาที)","Cut to 12 seconds and write the caption (5 min) · ตัดเหลือ 12 วินาทีแล้วเขียนแคปชัน (5 นาที)"],
  tags:"#มาลี #MaleeCoco #น้ำมะพร้าว #เลือกแก้ว",
  srcNote:"Editorial this-or-that. New Engen's Instagram note, read 7 Dec 2026, describes December sound gags that use a commercial Christmas song. This film does not use that song. It is not a Thai view count.",
  confirm:"Brand team confirms the two packs may be shown together, and which is glass 1.",
  caution:"Do not say one glass is healthier. No unlicensed music. No alcohol in frame."},
 {id:3,code:"W3",d:"2026-12-12",p:["TT","IG"],f:"TikTok · 12 s",pl:"promo",easy:1,mins:22,t:"L",evidence:"verified",tr:"sale1212",
  pr:"Approved fruit-juice multipack · แพ็กน้ำผลไม้ที่อนุมัติแล้ว",
  slot:"Suggested 12:00 ICT, Sat 12 Dec · เวลาที่แนะนำ 12:00 น. เสาร์ 12 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"ก่อนวัน 12.12 เช็ก 3 ข้อนี้",hEN:"Before 12.12, check these three things.",
  cTH:"เสาร์ 12 ธันวาคม เช็กขนาดแพ็ก จำนวนที่ต้องการ และเงื่อนไขร้าน ราคาหรือของแถมต้องเป็นข้อที่ฝ่ายขายยืนยันแล้วเท่านั้น",cEN:"Saturday 12 December. Check pack size, the quantity you need, and the store’s terms. A price or a gift with purchase only if Sales has confirmed it.",
  shot:"Pack in frame, three fingers, then three short text cards: pack size, quantity, store terms. No checkout screen, no card logo, no personal data, no countdown of someone else's sale. · แพ็กในเฟรม ชูสามนิ้ว แล้วการ์ดข้อความสามใบ: ขนาดแพ็ก จำนวน เงื่อนไขร้าน ห้ามหน้าชำระเงิน โลโก้บัตร ข้อมูลส่วนตัว หรือนาฬิกานับถอยหลังของเซลคนอื่น",
  steps:["Hero shot of the approved pack (8 min) · ถ่ายภาพหลักของแพ็กที่อนุมัติ (8 นาที)","Film the three checks (10 min) · ถ่ายสามข้อที่ต้องเช็ก (10 นาที)","Cut to 12 seconds with no price (4 min) · ตัดเหลือ 12 วินาทีโดยไม่ใส่ราคา (4 นาที)"],
  tags:"#มาลี #1212 #เช็กก่อนช้อป #ShopCheck",
  srcNote:"POINTX, published 3 Dec 2026: a Shopee and Lazada window dated 10–14 Dec 2026. KTC TikTok Shop page, opened 7 Dec 2026: 12.12 is still a named Double Day through 31 Dec 2026. Rates and baht amounts from those pages are not copied.",
  confirm:"Sales must confirm any official store, SKU and terms before a link or an offer is added.",
  caution:"No invented discount, free shipping, or lowest-price claim. Do not copy a POINTX, KTC, Shopee, Lazada, or TikTok Shop offer onto Malee. Do not paste a platform campaign hashtag."},
 {id:4,code:"W4",d:"2026-12-13",p:["IG","FB"],f:"Carousel · 4 slides",pl:"fest",t:"E",evidence:"editorial",tr:"gift",
  pr:"Approved canned fruit · ผลไม้กระป๋องที่อนุมัติแล้ว",
  slot:"Suggested 19:00 ICT, Sun 13 Dec · เวลาที่แนะนำ 19:00 น. อาทิตย์ 13 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"เริ่มลิสต์ของขวัญบนโต๊ะ ไม่ใส่ราคา",hEN:"Start a gift list on the table. No price.",
  cTH:"อาทิตย์ 13 ธันวาคม วางผลไม้กระป๋องที่อนุมัติแล้ว แล้วเขียนชื่อคนที่จะมอบให้บนกระดาษเปล่า ราคายังไม่ใส่ คุณจะเขียนชื่อใคร?",cEN:"Sunday 13 December. Set out approved canned fruit and write a name on a blank card. No price yet. Whose name would you write?",
  shot:"Four overhead frames on one table: the can, the can in a plain box, a blank card, a hand writing a first name only. No price sticker, no alcohol, no ceremony image. · สี่ภาพมุมบนบนโต๊ะเดียว กระป๋อง กระป๋องในกล่องเรียบๆ การ์ดว่าง มือเขียนชื่อต้นอย่างเดียว ห้ามป้ายราคา แอลกอฮอล์ หรือภาพพระราชพิธี",
  steps:["Confirm the can and clear the table (8 min) · ตรวจกระป๋องและเก็บโต๊ะให้โล่ง (8 นาที)","Four overhead photos (12 min) · ถ่ายมุมบนสี่รูป (12 นาที)","Caption with no price (5 min) · แคปชันโดยไม่ใส่ราคา (5 นาที)"],
  tags:"#มาลี #ผลไม้กระป๋อง #ลิสต์ของขวัญ #GiftList",
  srcNote:"Editorial list for the gifting weeks ahead. Christmas Day is Friday 25 Dec 2026 and is not a Bank of Thailand holiday. This is not an advent calendar and not a hamper fair.",
  confirm:"Brand team confirms the SKU, shelf life and allergens from the label before the can is shown as a gift.",
  caution:"No price. No benefit line. Do not imply a charity tie-in or an OTOP fair."},
 {id:5,code:"W5",d:"2026-12-21",p:["IG"],f:"Carousel · 4 slides",pl:"fest",t:"E",evidence:"editorial",tr:"hamper",
  pr:"Approved canned fruit and approved UHT small packs · ผลไม้กระป๋องและนม UHT กล่องเล็กที่อนุมัติแล้ว",
  slot:"Suggested 19:00 ICT, Mon 21 Dec · เวลาที่แนะนำ 19:00 น. จันทร์ 21 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"กระเช้าปีใหม่ จัดบนโต๊ะที่บ้าน",hEN:"A New Year hamper, built on the table at home.",
  cTH:"จัดกระเช้าของขวัญปีใหม่ 2570 บนโต๊ะที่บ้าน ผลไม้กระป๋องและนมกล่องเล็กที่อนุมัติแล้ว ใส่เท่าที่ฉลากบอกว่าเก็บได้ คุณจะมอบให้ใคร?",cEN:"Build a 2027 New Year hamper on the table at home. Approved canned fruit and small UHT packs, only what the label says can be kept. Who would you give it to?",
  shot:"Overhead: an empty basket, packs go in one at a time, a plain ribbon, a blank gift tag. No alcohol bottle, no price sticker, no ceremony image. · มุมบน ตะกร้าว่าง ใส่แพ็กทีละชิ้น โบว์เรียบๆ ป้ายของขวัญว่าง ห้ามขวดแอลกอฮอล์ สติกเกอร์ราคา หรือภาพพระราชพิธี",
  steps:["Confirm the packs and the basket (10 min) · ตรวจแพ็กและตะกร้า (10 นาที)","Four overhead photos, same table (15 min) · ถ่ายมุมบนสี่รูปบนโต๊ะเดิม (15 นาที)","Write the caption with no price (5 min) · เขียนแคปชันโดยไม่ใส่ราคา (5 นาที)"],
  tags:"#มาลี #กระเช้าของขวัญ #NewYearHamper #ปีใหม่2570",
  srcNote:"Editorial. Post on Monday 21 Dec, after the 15–19 Dec period with no product posts. No 2027 hamper-fair announcement was opened on 7 Dec 2026.",
  confirm:"Brand team confirms which SKUs may sit together, plus shelf life and allergens from the label.",
  caution:"No alcohol in the basket. No price. Do not imply Malee is part of an OTOP fair. Do not add a benefit line."},
 {id:6,code:"W6",d:"2026-12-25",p:["TT","IG"],f:"TikTok · 12 s",pl:"fun",t:"E",evidence:"editorial",tr:"xmas",
  pr:"Approved canned fruit with Malee Coco coconut water · ผลไม้กระป๋องที่อนุมัติ กับน้ำมะพร้าวมาลีโคโค่",
  slot:"Suggested 19:30 ICT, Fri 25 Dec · เวลาที่แนะนำ 19:30 น. ศุกร์ 25 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"โต๊ะเพื่อน กับแก้วน้ำมะพร้าว",hEN:"A friends’ table, and a glass of coconut water.",
  cTH:"ศุกร์ 25 ธันวาคม จัดโต๊ะเล็กๆ ให้เพื่อนผู้ใหญ่ ผลไม้กระป๋องหนึ่งถ้วย น้ำมะพร้าวบนน้ำแข็ง แก้วนี้ไม่ใส่แอลกอฮอล์",cEN:"Friday 25 December. A small table for adult friends, one cup of canned fruit, coconut water over ice. No alcohol in the glass.",
  shot:"Phone overhead. Spoon the fruit into a cup, pour coconut water over ice, two glasses meet. Hands only, no faces required. Original sound, no carol. · มือถือมุมบน ตักผลไม้ลงถ้วย เทน้ำมะพร้าวบนน้ำแข็ง ชนแก้วสองใบ เห็นแค่มือ ไม่ต้องมีใบหน้า เสียงของเราเอง ไม่ใช้เพลงแครอล",
  steps:["Cup, ice, fruit and the coconut-water pack (8 min) · ถ้วย น้ำแข็ง ผลไม้ และแพ็กน้ำมะพร้าว (8 นาที)","Film the spoon, the pour and the toast (12 min) · ถ่ายช้อน การเท และการชนแก้ว (12 นาที)","Cut to 12 seconds (5 min) · ตัดเหลือ 12 วินาที (5 นาที)"],
  tags:"#มาลี #MaleeCoco #น้ำมะพร้าว #ChristmasTable",
  srcNote:"Editorial friends’ table. Christmas Day is Friday 25 Dec 2026 and is not on the Bank of Thailand 2026 holiday list. Section 70 of the Labour Protection Act does not set the 25th as a pay date (JOBTOPGUN, updated 3 Dec 2026). KTC's page uses the word PAYDAY inside its own card window. That word is not a Malee offer.",
  confirm:"Brand team confirms the fruit SKU can be shown with the coconut-water pack. Adults only, with consent for any hand that is recognisable.",
  caution:"No licensed music. Do not add a benefit line about the fruit. Do not call this a Thai public holiday. Do not post a payday sale. Sales must approve any price."},
 {id:7,code:"W7",d:"2026-12-31",p:["IG"],f:"Reel · 8–10 s",pl:"fest",t:"E",evidence:"verified",tr:"newyear",
  pr:"Approved plant-based drink · เครื่องดื่มจากพืชที่อนุมัติแล้ว",
  slot:"Suggested 20:00 ICT, Thu 31 Dec · เวลาที่แนะนำ 20:00 น. พฤหัส 31 ธ.ค. (ไม่ใช่เวลาที่วัดว่าดีที่สุด)",
  hTH:"นับถอยหลังด้วยแก้วที่ไม่มีแอลกอฮอล์",hEN:"Count down with a glass that has no alcohol.",
  cTH:"คืนวันสิ้นปี 31 ธันวาคม ยกแก้วเครื่องดื่มจากพืชที่บ้าน แก้วนี้ไม่ใส่แอลกอฮอล์ แล้วพบกันปี 2570",cEN:"New Year’s Eve, 31 December. Raise a plant-based glass at home. No alcohol in it. See you in 2027.",
  shot:"Your own string lights, a slow pour, a paper card that says 2570. No firework, no sky lantern, no crowd, no screen of someone else’s countdown. · ไฟเส้นของเราเอง เทช้าๆ การ์ดกระดาษเขียน 2570 ห้ามพลุ โคมลอย ภาพฝูงชน หรือหน้าจอนับถอยหลังของคนอื่น",
  steps:["Lights, glass and the approved pack (8 min) · ไฟ แก้ว และแพ็กที่อนุมัติ (8 นาที)","Film the pour and the card (10 min) · ถ่ายการเทและการ์ด (10 นาที)","Cut to 8–10 seconds (5 min) · ตัดเหลือ 8–10 วินาที (5 นาที)"],
  tags:"#มาลี #ปีใหม่2570 #NewYear2027 #PlantBased",
  srcNote:"Date: Bank of Thailand notification lists Thursday 31 Dec 2026 as New Year’s Eve. Notification No. 37/2569 lists Friday 1 Jan 2027 as New Year’s Day for financial institutions. The glass is an editorial suggestion. Bangkok Insight, 2 Dec 2026, describes 31 Dec–3 Jan as four days off. That is not a Malee closure.",
  confirm:"Use an approved plant-based SKU. Say only what the label says if anyone asks what is in it.",
  caution:"Do not add a benefit line. No firework. This is not a sale post."}
];
SI.THEMES = {week:"7–13 Dec 2026", weekTH:"7–13 ธ.ค. 2569",
  from:"Sources checked 7 Dec 2026 ICT. A verified line is a calendar or a campaign page that was opened. An editorial line is a filming suggestion, not a measured trend. No view or engagement numbers are used.",
  items:[
 {k:"sale1212",lead:1,th:"12.12 เสาร์นี้ เช็กสามข้อ",en:"12.12 this Saturday: three checks",
  why:"Saturday 12 December 2026 is this week. POINTX, published 3 Dec 2026, dates a Shopee and Lazada points window to 10–14 Dec 2026. KTC's TikTok Shop page, opened 7 Dec 2026, still names 12.12 as a Double Day inside a campaign through 31 Dec 2026. The points rate and the baht amounts are not repeated. Neither page is a Malee offer.",
  pr:"Approved fruit-juice multipack.",ids:[3],
  note:"Checklist only: pack size, quantity, store terms. No price unless Sales has confirmed it. Do not paste a platform campaign hashtag."},
 {k:"cool",th:"อากาศเย็น เทที่บ้าน",en:"Cool air, pour at home",
  why:"TMD's winter outlook issued 3 Dec 2026 says the cool season runs to about February 2027, is milder than last year, and that the coldest stretch is about late December through January. The 7-day forecast issued 6 Dec 2026 still describes cool-to-cold mornings in the upper country for 6–12 Dec, with possible storms 9–12 Dec. The glass is editorial. Temperatures are not copied.",
  pr:"Approved Malee Coco.",ids:[1],
  note:"Do not turn this into a Malee forecast, and do not say Bangkok is cold. Do not add a benefit line. Monday 7 Dec is a substitute holiday: no closure post."},
 {k:"pick",th:"สองแก้ว เสียงของเราเอง",en:"Two glasses, and our own sound",
  why:"New Engen's Instagram note, read 7 Dec 2026, describes December formats that use a commercial Christmas song. That note is not a Thai measurement, and Malee does not use that audio. This week's film is two approved glasses and the real pour.",
  pr:"Approved Malee Coco and approved fruit juice.",ids:[2],
  note:"No alcohol bottle in frame. No unlicensed song. Do not say one glass is healthier."},
 {k:"ahead",th:"ทางไปปีใหม่ เว้นช่วงพระราชพิธี",en:"The path to New Year, with a quiet gap",
  why:"PRD, 11 Nov 2026: royal ceremonies run 15–19 Dec, and 16 Dec is the special holiday. The Bank of Thailand holiday page, opened 7 Dec 2026, still lists 16 Dec. Christmas is Friday 25 Dec and is not on the 2026 bank list. Section 70 does not make the 25th a pay date. New Year's Eve is Thursday 31 Dec. Notification 37/2569 lists Friday 1 Jan 2027. Children's Day, the second Saturday of January, is Saturday 9 Jan 2027. A Phayao area school calendar shows December still in term.",
  pr:"Canned fruit on 13 Dec, canned fruit with UHT on 21 Dec, canned fruit with coconut water on 25 Dec, a plant-based drink on 31 Dec.",ids:[4,5,6,7],
  note:"No product post from 15 to 19 Dec, and no ceremony footage. No payday sale. No child required on 9 Jan. Do not post that school is out. No invented New Year sale."}
]};
SI.LATEST = {checked:"7 Dec 2026 ICT",
  intro:"Checked 7 Dec 2026 ICT. A verified line is a calendar fact or a page that was opened. An editorial line is a filming suggestion. Nothing here is a popularity, view, or engagement score. Volumes from the X snapshot and from the TikTok roundup are not shown.",
  items:[
 {k:"sale1212",kind:"verified",en:"12.12 is a named commerce day, not a Malee offer",th:"12.12 เป็นวันค้าที่มีชื่อไว้ ไม่ใช่ข้อเสนอของมาลี",
  what:"POINTX, published 3 Dec 2026 and read 7 Dec 2026, dates a Shopee and Lazada points promotion to 10–14 December 2026. The KTC TikTok Shop page, opened 7 Dec 2026, still runs through 31 Dec 2026 and still names 12.12 as a Double Day. The points rate and the baht amounts are not repeated.",
  use:"W3, Saturday 12 Dec, 12:00 ICT: a 12-second three-check film. Pack size, quantity, store terms.",
  limit:"Not proof of a Malee discount, voucher, or Live. Sales must approve any link and any price. Do not use a platform's campaign hashtag.",
  src:[{t:"POINTX, published 3 Dec 2026",u:"https://pointx.com/double-day-12-12-2026/"},{t:"KTC TikTok Shop page, opened 7 Dec 2026",u:"https://www.ktc.co.th/promotion/online-shopping-services/online-shopping/tiktok-shop-codes"}],risk:"Do not copy another company's offer"},
 {k:"cool",kind:"editorial",en:"Cool season is context for a home pour",th:"หน้าหนาวเป็นบริบทของแก้วที่บ้าน",
  what:"TMD's winter outlook issued 3 Dec 2026 places the season from 9 Nov 2026 to about February 2027, milder than last year, with the coldest stretch about late December through January. The 7-day forecast issued 6 Dec 2026 at 12:00 describes cool-to-cold mornings in the upper country for 6–12 Dec, and possible storms 9–12 Dec. The monthly page issued 3 Nov 2026 says Bangkok and vicinity are cool on some days. Degrees are not copied.",
  use:"W1, Tuesday 8 Dec, 12:00 ICT: a window pour of approved coconut water. The weather line stays in the source note.",
  limit:"Not a Malee forecast and not a verified social format. Do not say the city is cold. Do not add a benefit line.",
  src:[{t:"TMD winter outlook, issued 3 Dec 2026",u:"https://www.tmd.go.th/media/climate/seasonal_announce/%E0%B8%84%E0%B8%B2%E0%B8%94%E0%B8%AB%E0%B8%A1%E0%B8%B2%E0%B8%A2%E0%B8%A4%E0%B8%94%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B8%A7%E0%B8%AF-%E0%B8%9B69-70_final-%E0%B8%AD%E0%B8%9E%E0%B9%80%E0%B8%94%E0%B8%95-1.pdf"},{t:"TMD 7-day forecast, issued 6 Dec 2026",u:"https://tmd.go.th/forecast/sevenday"}],risk:"Do not add a benefit line"},
 {k:"pick",kind:"editorial",en:"A two-glass choice, with our own sound",th:"เลือกสองแก้ว ด้วยเสียงของเราเอง",
  what:"New Engen's December Instagram note, read 7 Dec 2026, describes formats that use a commercial Christmas song. That is an international format note, not a Thai score. Malee does not use that song.",
  use:"W2, Wednesday 9 Dec, 19:30 ICT: coconut water in one glass, fruit juice in the other, a comment of 1 or 2.",
  limit:"Do not rank the glasses. No unlicensed music. No alcohol in frame.",
  src:[{t:"New Engen Instagram trends, read 7 Dec 2026",u:"https://newengen.com/insights/instagram-trends/"}],risk:"Do not add a benefit line"},
 {k:"respect",kind:"verified",en:"15–19 Dec is a royal ceremony period, with no product post",th:"15–19 ธ.ค. เป็นช่วงพระราชพิธี งดโพสต์สินค้า",
  what:"PRD, dated 11 Nov 2026 and opened 30 Nov 2026: the Cabinet on 10 Nov designated 16 Dec 2026 as a special official holiday, and the ceremonies run 15–19 Dec. The Bank of Thailand holiday page, opened 7 Dec 2026, still lists 16 Dec as an additional bank holiday. Bangkok Insight, 2 Dec 2026, describes the same Wednesday.",
  use:"Leave 15–19 Dec empty of product posts. The hamper card is Monday 21 Dec, after that window.",
  limit:"Not a guide to the ceremony, a broadcast, or a portrait. Not a Malee closure announcement.",
  src:[{t:"PRD, 11 Nov 2026",u:"https://thailand.prd.go.th/en/content/category/detail/id/3324/iid/559233"},{t:"Bank of Thailand holiday page, opened 7 Dec 2026",u:"https://www.bot.or.th/en/financial-institutions-holiday.html"}],risk:"No ceremony footage, portrait, or emblem"},
 {k:"xmas",kind:"editorial",en:"Christmas is Friday 25 Dec, and the 25th is not a legal pay date",th:"คริสต์มาสคือศุกร์ 25 ธ.ค. และวันที่ 25 ไม่ใช่วันจ่ายตามกฎหมาย",
  what:"25 December 2026 is a Friday and is not on the Bank of Thailand 2026 holiday list. Section 70 of the Labour Protection Act requires wages at least once a month, on the contract date. JOBTOPGUN, updated 3 Dec 2026, says the law does not set the 25th. KTC's TikTok Shop page uses the word PAYDAY inside its own window through 31 Dec 2026. That page's baht terms are not copied, and they are not Malee's.",
  use:"W6, Friday 25 Dec, 19:30 ICT: a friends' table, canned fruit and coconut water, no alcohol, original sound.",
  limit:"Not a public-holiday claim, not a payday sale, and not a card offer. Sales must approve any price.",
  src:[{t:"JOBTOPGUN, updated 3 Dec 2026",u:"https://www.jobtopgun.com/article/salary-payday/"},{t:"KTC TikTok Shop page, opened 7 Dec 2026",u:"https://www.ktc.co.th/promotion/online-shopping-services/online-shopping/tiktok-shop-codes"}],risk:"Do not post a payday sale and do not add a benefit line"},
 {k:"newyear",kind:"verified",en:"New Year's Eve is Thursday 31 Dec, and 1 Jan 2027 is on the new bank list",th:"วันสิ้นปีคือพฤหัส 31 ธ.ค. และ 1 ม.ค. 2570 อยู่ในรายการ ธปท. แล้ว",
  what:"The 2026 Bank of Thailand notification lists Thursday 31 December 2026 as New Year’s Eve. Notification No. 37/2569, announced 17 Aug 2026 and read 7 Dec 2026, lists Friday 1 January 2027 as New Year’s Day for financial institutions. Bangkok Insight, 2 Dec 2026, describes 31 Dec 2026–3 Jan 2027 as four consecutive days off.",
  use:"W7, Thursday 31 Dec, 20:00 ICT: a plant-based glass at home, no alcohol, a paper card for 2570.",
  limit:"Not a sale, not a firework, and not a Malee closure for those four days.",
  src:[{t:"Bank of Thailand notification 37/2569, read 7 Dec 2026",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2569/EngPDF/25690175.pdf"},{t:"Bangkok Insight, 2 Dec 2026",u:"https://www.thebangkokinsight.com/news/politics-general/general/1726630/"}],risk:"No firework footage and no invented sale"},
 {k:"gift",kind:"editorial",en:"A gift list on the table, with no price",th:"ลิสต์ของขวัญบนโต๊ะ โดยไม่ใส่ราคา",
  what:"Christmas gifting sits about two weeks ahead of this Sunday. No Malee gift price was opened on 7 Dec 2026. Ad Addict's 24 Nov 2026 guide lists Christmas among many unofficial theme days. Those unofficial days are not this plan.",
  use:"W4, Sunday 13 Dec, 19:00 ICT: approved canned fruit and a blank name card.",
  limit:"Not a price, not an advent calendar, and not a fair partnership.",
  src:[{t:"Editorial suggestion written 7 Dec 2026. Christmas date is on the civil calendar.",u:""}],risk:"No price and no benefit line"},
 {k:"hamper",kind:"editorial",en:"The New Year hamper is a table idea, not a fair we verified",th:"กระเช้าปีใหม่เป็นไอเดียบนโต๊ะ ไม่ใช่งานที่เราตรวจแล้ว",
  what:"No 2027 hamper-fair announcement was opened on 7 Dec 2026.",
  use:"W5, Monday 21 Dec, 19:00 ICT: canned fruit and small UHT packs in a basket at home, after the quiet window.",
  limit:"Not an OTOP partnership and not a price. Shelf life comes from the label only.",
  src:[{t:"No 2027 fair page was opened. Editorial suggestion written 7 Dec 2026.",u:""}],risk:"No alcohol in the basket and no price"},
 {k:"children",kind:"verified",en:"Children's Day is Saturday 9 Jan 2027",th:"วันเด็กแห่งชาติตรงกับเสาร์ 9 ม.ค. 2570",
  what:"Thai Wikipedia, read 7 Dec 2026, says National Children's Day is the second Saturday of January, and its year table lists B.E. 2570 as 9 January. The 2027 slogan was not opened. Saturday 9 January 2027 is not on Bank of Thailand notification 37/2569.",
  use:"The calendar marks Saturday 9 Jan. There is no product film on that day in this plan. If a later week adds one, use consenting adults, or no people. Do not require a child on camera.",
  limit:"No slogan until an official one is opened. Not a bank holiday and not a sale.",
  src:[{t:"Thai Wikipedia, National Children's Day, read 7 Dec 2026",u:"https://th.wikipedia.org/wiki/%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B9%80%E0%B8%94%E0%B9%87%E0%B8%81%E0%B9%81%E0%B8%AB%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4_(%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%E0%B9%84%E0%B8%97%E0%B8%A2)"},{t:"Bank of Thailand notification 37/2569",u:"https://www.bot.or.th/content/dam/bot/fipcs/documents/FPG/2569/EngPDF/25690175.pdf"}],risk:"No child is required on camera"},
 {k:"school",kind:"verified",en:"December is still term time on one area school calendar",th:"ธันวาคมยังเป็นเดือนเรียนในปฏิทินเขตพื้นที่หนึ่ง",
  what:"The Phayao Primary Educational Service Area Office 1 calendar for academic year 2569, PDF opened 7 Dec 2026, starts term 2 on 1 Nov 2569 and marks December as a teaching month. Public-holiday marks on that page include 7 Dec, 10 Dec and 31 Dec, plus 1 Jan 2570. The long break is 1 Apr–15 May 2570. Other schools can differ.",
  use:"Do not post that school is out this week. There is no school-holiday film on this board.",
  limit:"One area office, not a national order. Not a reason to film a child's bag.",
  src:[{t:"สพป.พะเยา เขต 1 calendar, academic year 2569",u:"https://www.pyo1.go.th/songserm/wp-content/uploads/2026/04/%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%97%E0%B8%B4%E0%B8%99%E0%B9%80%E0%B8%9B%E0%B8%B4%E0%B8%94%E0%B8%9B%E0%B8%B4%E0%B8%94%E0%B8%AA%E0%B8%96%E0%B8%B2%E0%B8%99%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2-2569.pdf"}],risk:"Do not claim a national school holiday"}
 ],
 notChasing:{
  en:"What we are not chasing. Public X Thailand trends, top 20 names, retrieved 7 Dec 2026 ICT (WOEID 23424960). Volumes came back with the snapshot and are not shown. A Thailand TikTok roundup updated 6 Dec 2026 listed costume, fireworks and a shop-campaign tag for the previous week. Counts on that page are not shown either.",
  th:"สิ่งที่เราไม่ไปร่วม ชื่อ 20 อันดับบน X ประเทศไทย เก็บเมื่อ 7 ธ.ค. 2569 มีตัวเลขปริมาณกลับมาด้วย และไม่ได้นำมาแสดง รอบสรุป TikTok ประเทศไทยที่อัปเดต 6 ธ.ค. 2569 มีแท็กชุดไทย พลุ และแท็กแคมเปญร้านของสัปดาห์ก่อน ตัวเลขบนหน้านั้นก็ไม่ได้นำมาแสดง",
  items:[
    {t:"#WilliamEstConcertD2",u:"https://x.com/search?q=%23WilliamEstConcertD2",why:"Concert tag. Do not use the name, photos, or audio."},
    {t:"#BTS_WORLDTOUR_BANGKOK_DAY3",u:"https://x.com/search?q=%23BTS_WORLDTOUR_BANGKOK_DAY3",why:"Concert tag. Do not use the name, stage, or audio."},
    {t:"#FoolInLoveEP18",u:"https://x.com/search?q=%23FoolInLoveEP18",why:"Series tag. Do not use the title, stills, or cast."},
    {t:"JSCEAN MEDIHEAL POP UP",u:"https://x.com/search?q=JSCEAN%20MEDIHEAL%20POP%20UP",why:"Another brand’s event. Do not use the tag or imply a partnership."},
    {t:"Thai costume tags on a TikTok roundup",u:"https://tokconnect.com/trends/thailand/",why:"Updated 6 Dec 2026, for the week ending 4 Dec. Cultural listing. Do not dress the product, and do not use the listing as a sales hook. Counts on that page are not copied."},
    {t:"Pattaya fireworks tag on the same roundup",u:"https://tokconnect.com/trends/thailand/",why:"Do not use firework footage, at New Year or before. Counts are not copied."},
    {t:"A TikTok Shop 12.12 campaign tag",u:"https://tokconnect.com/trends/thailand/",why:"Named on that roundup. Do not paste it onto Malee. It is not proof Malee joined a shop campaign."},
    {t:"Ad Addict unofficial theme days",u:"https://adaddictth.com/knowledge/Special-Day-December-2026",why:"Published 24 Nov 2026. Christmas is already on this board. The unofficial food and theme days in that guide are not a Malee plan."}
  ],
  foot:"12.12, Christmas, New Year and Children's Day were not the X names in this snapshot. Father's Day was last Saturday. The 30 Nov–6 Dec cards stay in the archive on their original dates. A home pour, if you film one, uses Malee's own footage and audio."
 }
};
SI.TRENDS = [
 {en:"Window pour",th:"เทข้างหน้าต่าง",how:"One pack, one glass, the real pour sound. · หนึ่งแพ็ก หนึ่งแก้ว เสียงเทจริง",e:1},
 {en:"Two-glass choice",th:"เลือกสองแก้ว",how:"Coconut water and juice. Comment 1 or 2. Our own sound. · น้ำมะพร้าวกับน้ำผลไม้ ให้คอมเมนต์ 1 หรือ 2 ใช้เสียงของเรา",e:1},
 {en:"Three-point checklist",th:"เช็กสามข้อ",how:"Pack size, quantity, store terms. No price unless Sales approved it. · ขนาดแพ็ก จำนวน เงื่อนไขร้าน ไม่ใส่ราคาถ้าฝ่ายขายยังไม่อนุมัติ",e:1},
 {en:"Blank gift card",th:"การ์ดชื่อที่ยังว่าง",how:"One can and a first name. No price. · หนึ่งกระป๋องกับชื่อต้น ไม่ใส่ราคา",e:1},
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
