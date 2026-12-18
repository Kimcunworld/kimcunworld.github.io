// Ngân hàng bài luyện tập · đợt 2
window.TOCKY_LEGEND = [["↑","tăng"],["↓","giảm"],["→","dẫn đến, trở thành"],["=","là, bằng"],["≠","khác"],["&","và"],["w/","with"],["b/c","because"],["ppl","people"],["govt","government"],["k","nghìn (thousand)"],["m","triệu (million)"],["%","phần trăm"],["ex","ví dụ"]];

window.EN_TOCKY = [
  {lv:3,title:"Bài giảng ngắn: quán cà phê ở Sài Gòn", audio:[
    {t:"Today I'd like to look at how coffee shops have changed in Ho Chi Minh City over the last decade."},
    {t:"In 2015, there were roughly two thousand cafés in the city centre. By 2025, that number had risen to around five thousand."},
    {t:"The main reason was the growth of young office workers, who use cafés as places to work."},
    {t:"However, rents increased by about forty percent during the same period, so many small cafés closed after only one or two years."},
    {t:"Owners who survived usually did two things: they focused on takeaway orders, and they used social media for marketing."}
  ], items:[
    {type:"type", q:"Number of cafés in 2015: about ______", ans:["2000","2,000","two thousand"], why:"roughly two thousand cafés"},
    {type:"type", q:"Number of cafés by 2025: around ______", ans:["5000","5,000","five thousand"], why:"risen to around five thousand"},
    {type:"mcq", q:"What was the main reason for the growth?", o:["More young office workers","Cheaper rents","More tourists","Government support"], a:0, why:"the growth of young office workers"},
    {type:"type", q:"Rents increased by about ______ percent", ans:["40","forty"], why:"by about forty percent"},
    {type:"mcq", q:"What did surviving owners focus on?", o:["Takeaway orders and social media","Lower prices and bigger shops","Hiring more staff","Opening later at night"], a:0, why:"takeaway orders and social media"}
  ]},
  {lv:2,title:"Section 1: đăng ký lớp nấu ăn", audio:[
    {who:"M", t:"Hello, I'm calling about the Vietnamese cooking class on Saturday."},
    {who:"W", t:"Yes, the morning class starts at nine thirty and finishes at twelve."},
    {who:"W", t:"It costs thirty five dollars per person, and that includes all the ingredients."},
    {who:"W", t:"Please bring an apron. We provide knives and chopping boards."},
    {who:"W", t:"The class meets at 27 Le Loi Street, next to the post office."}
  ], items:[
    {type:"type", q:"Start time: ______", ans:["9:30","9.30","nine thirty","930"], why:"starts at nine thirty"},
    {type:"type", q:"Price per person: $ ______", ans:["35","thirty five"], why:"thirty five dollars"},
    {type:"type", q:"Bring: an ______ (ONE WORD)", ans:["apron"], why:"Please bring an apron"},
    {type:"type", q:"Address: ______ Le Loi Street", ans:["27"], why:"27 Le Loi Street"},
    {type:"type", q:"Next to the ______", ans:["post office"], why:"next to the post office"}
  ]}
];

window.XECAU_LABELS = {
  en:[["S","Chủ ngữ"],["V","Động từ chính"],["O","Tân ngữ, bổ ngữ"],["Y","Trạng ngữ (giới từ, to V)"],["X","Mệnh đề phụ (who, which, that)"],["Lt","Liên từ"]],
  zh:[["主","Chủ ngữ"],["谓","Vị ngữ (động từ)"],["宾","Tân ngữ"],["状","Trạng ngữ (thời gian, nơi chốn, 把, 跟)"],["补","Bổ ngữ"],["定","Định ngữ (…的)"]]
};
window.EN_XECAU = [{
  lv:1, title:"My café",
  steps:"Bước 1: tìm động từ chính (is, are, work, opens, served). Bước 2: ai hoặc cái gì làm việc đó, đứng trước động từ, là chủ ngữ S. Bước 3: phần ngay sau động từ là tân ngữ, bổ ngữ O. Bước 4: cụm chỉ thời gian, nơi chốn, tần suất là trạng ngữ Y.",
  sents:[
    {c:[["My name","S"],["is","V"],["Mai.","O"]], vi:"Tên tôi là Mai."},
    {c:[["I","S"],["work","V"],["at a small café in District 1.","Y"]], vi:"Tôi làm việc ở một quán cà phê nhỏ tại Quận 1."},
    {c:[["The café","S"],["opens","V"],["at seven every morning.","Y"]], vi:"Quán mở cửa lúc bảy giờ mỗi sáng."},
    {c:[["My staff","S"],["are","V"],["very friendly.","O"]], vi:"Nhân viên của tôi rất thân thiện."},
    {c:[["We","S"],["usually","Y"],["close","V"],["at ten.","Y"]], vi:"Chúng tôi thường đóng cửa lúc mười giờ."},
    {c:[["Yesterday,","Y"],["we","S"],["served","V"],["fifty customers.","O"]], vi:"Hôm qua chúng tôi đã phục vụ năm mươi khách."}
  ],
  items:[
    {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: Mai works at a big café.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Câu 2: a small café, quán nhỏ."},
    {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: The café opens at seven.", o:["TRUE","FALSE","NOT GIVEN"], a:0, why:"Câu 3: opens at seven every morning."},
    {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: Mai has five staff.", o:["TRUE","FALSE","NOT GIVEN"], a:2, why:"Bài không nói có bao nhiêu nhân viên."}
  ]
},{
  lv:3, title:"Night markets",
  steps:"Bước 1: tìm cụm trạng ngữ (giới từ, to V). Bước 2: tìm mệnh đề phụ (who, which, that). Bước 3: tìm liên từ và động từ chính. Bước 4: phần còn lại trước động từ là chủ ngữ, sau là tân ngữ. Bước 5: soát lại.",
  sents:[
    {c:[["In many Southeast Asian cities,","Y"],["night markets","S"],["have become","V"],["popular destinations","O"],["for both locals and tourists.","Y"]], vi:"Ở nhiều thành phố Đông Nam Á, chợ đêm đã trở thành điểm đến phổ biến của cả người dân địa phương lẫn khách du lịch."},
    {c:[["Vendors","S"],["who rent small stalls","X"],["usually","Y"],["sell","V"],["street food, clothes and souvenirs","O"],["at low prices.","Y"]], vi:"Những người bán hàng thuê các sạp nhỏ thường bán đồ ăn đường phố, quần áo và quà lưu niệm với giá rẻ."},
    {c:[["Although","Lt"],["the markets","S"],["create","V"],["jobs","O"],["for thousands of people,","Y"],["they","S"],["also","Y"],["produce","V"],["large amounts of waste.","O"]], vi:"Mặc dù các khu chợ tạo ra việc làm cho hàng nghìn người, chúng cũng thải ra rất nhiều rác."},
    {c:[["To solve this problem,","Y"],["some city councils","S"],["have introduced","V"],["rules","O"],["that require vendors to use paper packaging.","X"]], vi:"Để giải quyết vấn đề này, một số chính quyền thành phố đã đưa ra quy định yêu cầu người bán dùng bao bì giấy."},
    {c:[["Critics","S"],["argue","V"],["that the rules are difficult to enforce","X"],["in crowded areas.","Y"]], vi:"Những người phản đối cho rằng các quy định này khó thực thi ở những khu vực đông đúc."}
  ],
  items:[
    {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: Night markets attract only tourists.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Câu 1: for both locals and tourists."},
    {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: The vendors own their stalls.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Câu 2: vendors who rent small stalls, tức là đi thuê."},
    {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: Paper packaging is cheaper than plastic.", o:["TRUE","FALSE","NOT GIVEN"], a:2, why:"Bài không so sánh giá giấy và nhựa."}
  ]
}];
window.ZH_XECAU = [{
  lv:1, title:"Tự giới thiệu",
  steps:"Bước 1: tìm động từ chính (是, 叫, 学). Bước 2: phía trước động từ là chủ ngữ 主. Bước 3: 不, 也 đứng sát trước động từ là trạng ngữ 状. Bước 4: phía sau động từ là tân ngữ 宾.",
  sents:[
    {c:[["我","主"],["是","谓"],["越南人","宾"]], vi:"Tôi là người Việt Nam.", py:"Wǒ shì Yuènán rén."},
    {c:[["我","主"],["叫","谓"],["KC","宾"]], vi:"Tôi tên là KC.", py:"Wǒ jiào KC."},
    {c:[["他","主"],["不","状"],["是","谓"],["中国人","宾"]], vi:"Anh ấy không phải người Trung Quốc.", py:"Tā bú shì Zhōngguó rén."},
    {c:[["我们","主"],["也","状"],["是","谓"],["越南人","宾"]], vi:"Chúng tôi cũng là người Việt Nam.", py:"Wǒmen yě shì Yuènán rén."},
    {c:[["你","主"],["叫","谓"],["什么 名字","宾"]], vi:"Bạn tên là gì?", py:"Nǐ jiào shénme míngzi?"},
    {c:[["我","主"],["学","谓"],["中文","宾"]], vi:"Tôi học tiếng Trung.", py:"Wǒ xué Zhōngwén."}
  ]
},{
  lv:3, title:"Xé câu tiếng Trung",
  steps:"Trật tự câu tiếng Trung: (定) 主 + 状 (thời gian, nơi chốn, 把, 跟) + 谓 + 补 + (定) 宾. Tìm động từ chính trước, rồi xem cụm nào đứng trước động từ (thường là trạng ngữ) và sau động từ (bổ ngữ, tân ngữ).",
  sents:[
    {c:[["我们 公司","主"],["每天 早上 九点","状"],["开会","谓"]], vi:"Công ty chúng tôi họp lúc 9 giờ sáng mỗi ngày.", py:"Wǒmen gōngsī měitiān zǎoshang jiǔ diǎn kāihuì."},
    {c:[["那家 咖啡馆 的","定"],["老板","主"],["在 越南","状"],["开了","谓"],["三家 店","宾"]], vi:"Ông chủ của quán cà phê đó đã mở ba cửa hàng ở Việt Nam.", py:"Nà jiā kāfēiguǎn de lǎobǎn zài Yuènán kāi le sān jiā diàn."},
    {c:[["她","主"],["把 菜单","状"],["放","谓"],["在 桌子 上 了","补"]], vi:"Cô ấy đã đặt thực đơn lên bàn rồi.", py:"Tā bǎ càidān fàng zài zhuōzi shang le."},
    {c:[["我","主"],["昨天","状"],["跟 朋友","状"],["喝了","谓"],["两杯 咖啡","宾"]], vi:"Hôm qua tôi uống hai ly cà phê với bạn.", py:"Wǒ zuótiān gēn péngyou hē le liǎng bēi kāfēi."},
    {c:[["服务员","主"],["说","谓"],["得 很 快","补"]], vi:"Nhân viên phục vụ nói rất nhanh.", py:"Fúwùyuán shuō de hěn kuài."}
  ]
}];

window.EN_DOCDANG = [
  {lv:3,id:"tfng", t:"TRUE, FALSE, NOT GIVEN", tips:["<b>TRUE</b>: bài nói đúng ý câu hỏi, thường bằng từ đồng nghĩa (paraphrase).","<b>FALSE</b>: bài nói ngược lại câu hỏi.","<b>NOT GIVEN</b>: bài không có thông tin để khẳng định hay phủ định.","Cẩn thận từ chỉ mức độ: all, only, always, never, most, up to."],
   title:"Rooftop gardens", minutes:6, passage:["Rooftop gardens are becoming increasingly common in large cities. In Singapore, the government has offered grants since 2009 to building owners who install green roofs. Supporters claim that these gardens reduce indoor temperatures by up to five degrees Celsius, which lowers the demand for air conditioning.","However, installation is expensive, and older buildings often need structural work before a garden can be added. A recent survey found that most residents who live near rooftop gardens feel less stressed, although researchers admit that the survey was small."],
   items:[
    {type:"mcq", q:"Singapore began offering grants for green roofs in 2009.", o:["TRUE","FALSE","NOT GIVEN"], a:0, why:"has offered grants since 2009"},
    {type:"mcq", q:"Rooftop gardens always reduce temperatures by five degrees.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Bài nói up to five degrees (tối đa), không phải always."},
    {type:"mcq", q:"Older buildings may require extra work before a garden is installed.", o:["TRUE","FALSE","NOT GIVEN"], a:0, why:"older buildings often need structural work"},
    {type:"mcq", q:"Rooftop gardens are cheaper to install than solar panels.", o:["TRUE","FALSE","NOT GIVEN"], a:2, why:"Bài không nhắc tới tấm pin mặt trời."},
    {type:"mcq", q:"The survey about stress involved a large number of people.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"researchers admit that the survey was small"}
   ]},
  {lv:3,id:"heading", t:"Matching headings", tips:["Đọc câu chủ đề của đoạn, thường là câu đầu hoặc câu cuối.","Heading nói ý chính của cả đoạn, không phải một chi tiết.","Cẩn thận heading có từ giống hệt trong bài: thường là bẫy.","Gạch bỏ heading đã dùng."],
   title:"The four day work week", minutes:5, passage:["<b>A</b> Several companies in Europe have tested a four day week without reducing salaries. Managers wanted to know whether staff could produce the same results in less time.","<b>B</b> In most trials, output stayed the same or improved. Employees reported taking fewer sick days, and many said they spent the extra day with their families or on hobbies.","<b>C</b> Not every business can adopt the idea easily. Hospitals, restaurants and shops must stay open every day, so they would need more staff or complex rotas to give everyone a longer weekend."],
   items:[
    {type:"mcq", q:"Chọn heading cho đoạn A", o:["The purpose of the experiments","Positive results for workers and companies","Why some sectors face difficulties","How salaries were reduced"], a:0, why:"Đoạn A nói managers wanted to know: mục đích thử nghiệm. Salaries were NOT reduced nên heading 4 là bẫy."},
    {type:"mcq", q:"Chọn heading cho đoạn B", o:["Positive results for workers and companies","The purpose of the experiments","Government plans for new laws","Why some sectors face difficulties"], a:0, why:"output improved, fewer sick days: kết quả tích cực."},
    {type:"mcq", q:"Chọn heading cho đoạn C", o:["Why some sectors face difficulties","Positive results for workers and companies","How salaries were reduced","Government plans for new laws"], a:0, why:"Not every business can adopt: một số ngành gặp khó."}
   ]},
  {lv:2,id:"complete", t:"Sentence completion", tips:["Đọc kỹ giới hạn từ: NO MORE THAN TWO WORDS nghĩa là tối đa hai từ.","Đoán trước loại từ cần điền (danh từ, số, tính từ).","Đáp án lấy nguyên văn từ bài, câu hỏi thì được viết lại bằng từ đồng nghĩa.","Câu hỏi thường theo đúng thứ tự trong bài."],
   title:"How honeybees talk", minutes:4, passage:["Honeybees communicate the location of food through a movement known as the waggle dance. The angle of the dance shows the direction of the flowers in relation to the sun, while its length indicates the distance. Scientists have discovered that bees can also recognise human faces, although they use this skill mainly to remember flowers."],
   items:[
    {type:"type", q:"Bees show where food is by performing the ______. (NO MORE THAN TWO WORDS)", ans:["waggle dance"], why:"known as the waggle dance"},
    {type:"type", q:"The ______ of the dance tells other bees how far away the food is.", ans:["length"], why:"its length indicates the distance"},
    {type:"type", q:"The direction is shown in relation to the ______.", ans:["sun"], why:"in relation to the sun"},
    {type:"type", q:"Bees mainly use face recognition to remember ______.", ans:["flowers"], why:"mainly to remember flowers"}
   ]},
  {lv:3,id:"which", t:"Ý này ở đoạn nào", tips:["Đọc câu hỏi trước, gạch từ khóa và nghĩ trước các từ đồng nghĩa.","Câu hỏi không theo thứ tự đoạn văn.","Một đoạn có thể được dùng nhiều lần hoặc không dùng.","Tìm theo ý, không chỉ tìm từ giống nhau."],
   title:"Learning languages as an adult", minutes:5, passage:["<b>A</b> Many adults believe that it is too late to learn a new language after the age of thirty. Research does not support this view, although children do find pronunciation easier.","<b>B</b> Adults have important advantages. They can understand grammar rules quickly and often have clear goals, such as using the language at work.","<b>C</b> The biggest obstacle for adults is usually time. Short daily sessions, even fifteen minutes long, have been shown to work better than one long lesson a week.","<b>D</b> Technology has made self study easier. Apps can repeat words at the right moment, which helps learners move vocabulary into long term memory."],
   items:[
    {type:"mcq", q:"Đoạn nào nhắc tới một lịch học được khuyên dùng?", o:["A","B","C","D"], a:2, why:"Short daily sessions… work better."},
    {type:"mcq", q:"Đoạn nào nhắc tới một quan niệm sai phổ biến?", o:["A","B","C","D"], a:0, why:"believe that it is too late… Research does not support this view."},
    {type:"mcq", q:"Đoạn nào nhắc tới một công cụ giúp ghi nhớ?", o:["A","B","C","D"], a:3, why:"Apps can repeat words at the right moment."},
    {type:"mcq", q:"Đoạn nào nêu ví dụ về động lực học?", o:["A","B","C","D"], a:1, why:"clear goals, such as using the language at work."}
   ]}
];

window.EN_VIETKHOI = [
  {id:"t1-intro", t:"Task 1 · Mở bài", formula:"The + loại biểu đồ + illustrates / compares / gives information about + nội dung (đã diễn đạt lại) + nơi chốn + thời gian.",
   tips:["shows → illustrates, compares, gives information about","the number of → how many","from 2010 to 2020 → between 2010 and 2020, over a period of ten years","Không chép nguyên đề, đổi ít nhất 2 cụm."],
   prompt:"Đề: <i>The graph below shows the number of international tourists visiting three Asian countries between 2010 and 2020.</i><br>Viết <b>1 câu mở bài</b> diễn đạt lại đề.", min:15,
   checklist:["Có gọi tên loại biểu đồ","Đổi động từ shows","Đổi cụm the number of","Giữ đủ nơi chốn và thời gian"],
   model:"The line graph illustrates how many foreign tourists travelled to three Asian countries over a period of ten years, from 2010 to 2020."},
  {id:"t1-over", t:"Task 1 · Tổng quan", formula:"Overall, it is clear that + xu hướng chính + điểm nổi bật nhất. Không đưa số liệu cụ thể.",
   tips:["Nêu 2 ý: xu hướng chung và cái lớn nhất, nhỏ nhất","Dùng Overall, In general","Không có con số trong tổng quan"],
   prompt:"Dựa vào bảng (số liệu minh họa, đơn vị: triệu lượt khách), viết <b>đoạn tổng quan</b> 1 đến 2 câu.", min:25,
   table:{head:["Quốc gia","2010","2015","2020"],rows:[["Thailand","16","30","7"],["Japan","9","20","4"],["Vietnam","5","8","4"]]},
   checklist:["Bắt đầu bằng Overall","Nêu xu hướng chung","Nêu nước nổi bật nhất","Không có con số"],
   model:"Overall, all three countries saw a rise in tourist numbers during the first half of the period, followed by a sharp fall in 2020. Thailand attracted the most visitors throughout the decade."},
  {id:"t1-body", t:"Task 1 · Thân bài", formula:"Chọn 2 đến 3 điểm chính, mỗi câu có số liệu và so sánh: In 2010, A was…, compared with… / The figure for A rose to…, while B…",
   tips:["Nhóm dữ liệu theo thời gian hoặc theo đối tượng","Dùng compared with, while, whereas","Thay đổi động từ: rise, increase, double, drop, fall","Thì quá khứ đơn cho số liệu đã qua"],
   prompt:"Dùng bảng ở trên, viết <b>một đoạn thân bài</b> khoảng 60 đến 80 từ.", min:50,
   table:{head:["Quốc gia","2010","2015","2020"],rows:[["Thailand","16","30","7"],["Japan","9","20","4"],["Vietnam","5","8","4"]]},
   checklist:["Có số liệu cho cả ba nước","Có ít nhất 2 từ so sánh (while, compared with)","Dùng đa dạng động từ tăng giảm","Đúng thì quá khứ đơn"],
   model:"In 2010, Thailand received 16 million international visitors, compared with 9 million for Japan and 5 million for Vietnam. Over the following five years, the figure for Thailand almost doubled to 30 million, while Japan's more than doubled to 20 million. Vietnam grew more modestly, reaching 8 million. In 2020, however, numbers in all three countries dropped dramatically, falling to 7 million in Thailand and just 4 million in both Japan and Vietnam."},
  {id:"t2-intro", t:"Task 2 · Mở bài", formula:"Câu 1: diễn đạt lại đề. Câu 2: nêu quan điểm rõ ràng (thesis) và lý do chính.",
   tips:["Không mở đầu bằng câu quá chung chung","Trả lời đúng câu hỏi của đề (agree or disagree)","2 câu là đủ, khoảng 40 đến 60 từ"],
   prompt:"Đề: <i>Some people think that university education should be free for everyone. To what extent do you agree or disagree?</i><br>Viết <b>mở bài</b> 2 câu.", min:35,
   checklist:["Câu 1 diễn đạt lại đề","Câu 2 nêu rõ đồng ý hay không","Có lý do chính","Không chép nguyên câu đề"],
   model:"Whether higher education should be provided free of charge to all students is a widely debated issue. While I accept that this policy would place a heavy burden on public budgets, I largely agree that universities should be free, because talent should not depend on family income."},
  {id:"t2-body", t:"Task 2 · Thân bài (PEEL)", formula:"Point (câu chủ đề) → Explain (giải thích) → Example (ví dụ) → Link (câu kết nối về đề).",
   tips:["Mỗi đoạn chỉ một ý chính","Ví dụ cụ thể, có thể là một quốc gia, một nghiên cứu, một tình huống","Dùng từ nối: The main reason why…, For example…, As a result…"],
   prompt:"Cùng đề trên, viết <b>một đoạn thân bài</b> khoảng 100 đến 120 từ theo cấu trúc PEEL.", min:100,
   checklist:["Có câu chủ đề rõ ý","Có giải thích vì sao","Có ví dụ cụ thể","Có câu kết nối về đề","Dùng ít nhất 3 từ nối"],
   model:"The main reason why tuition should be free is that it gives every talented young person the same opportunity. When students from low income families have to pay high fees, many of them choose to start working instead of studying, even if they achieved excellent results at school. For example, in several Nordic countries where university education is publicly funded, a larger proportion of students from poorer backgrounds go on to higher education. As a result, free tuition not only benefits individuals but also allows society to make full use of its talent."},
  {id:"t2-concl", t:"Task 2 · Kết bài", formula:"In conclusion + nhắc lại quan điểm (bằng từ khác) + tóm tắt 2 ý chính. Không thêm ý mới.",
   tips:["Bắt đầu bằng In conclusion, To conclude","Đổi cách diễn đạt so với mở bài","2 câu, khoảng 35 đến 50 từ"],
   prompt:"Cùng đề trên, viết <b>kết bài</b> 2 câu.", min:30,
   checklist:["Bắt đầu bằng In conclusion","Nhắc lại quan điểm","Tóm tắt ý chính","Không có ý mới"],
   model:"In conclusion, although free university education is expensive for governments, I believe its benefits outweigh the costs. It gives all talented students an equal chance and helps the whole country develop its human potential."}
];

window.SVO_LABELS = {en:[["S","Chủ ngữ"],["V","Động từ"],["O","Tân ngữ"],["Y","Trạng ngữ"]], zh:[["S","Chủ ngữ"],["T","Thời gian"],["N","Nơi chốn"],["V","Động từ"],["O","Tân ngữ"]]};
window.EN_SVO = [
  {c:[["Doanh thu của quán","S"],["đã tăng","V"],["hai mươi phần trăm","O"],["trong năm nay","Y"]], model:["The café's revenue has increased by twenty percent this year.","Revenue at the café has risen by 20% this year."], up:"increase → rise, grow · nhớ giới từ <b>by</b> trước mức thay đổi"},
  {c:[["Nhiều người trẻ","S"],["thích","V"],["làm việc ở quán cà phê","O"],["vào cuối tuần","Y"]], model:["Many young people like working in cafés at weekends.","Many young people prefer to work in coffee shops at the weekend."], up:"like → prefer, enjoy · at weekends (Anh Anh), on weekends (Anh Mỹ)"},
  {c:[["Chính phủ","S"],["nên đầu tư","V"],["nhiều tiền hơn","O"],["vào giao thông công cộng","Y"]], model:["The government should invest more money in public transport."], up:"invest more money in → allocate more funding to · public transport (Anh Anh) = public transportation"},
  {c:[["Ô nhiễm không khí","S"],["gây ra","V"],["nhiều vấn đề sức khỏe nghiêm trọng","O"]], model:["Air pollution causes many serious health problems.","Air pollution leads to a number of severe health problems."], up:"cause → lead to, result in · serious → severe"},
  {c:[["Tôi","S"],["đã quản lý","V"],["đội ngũ này","O"],["được ba năm","Y"]], model:["I have managed this team for three years.","I have been leading this team for three years."], up:"manage → lead, supervise · có for + thời gian kéo dài đến nay: dùng thì hoàn thành"},
  {c:[["Mạng xã hội","S"],["giúp","V"],["các doanh nghiệp nhỏ tiếp cận nhiều khách hàng hơn","O"]], model:["Social media helps small businesses reach more customers.","Social media enables small businesses to reach a wider audience."], up:"help → enable … to · more customers → a wider audience"}
];
window.ZH_SVO = [
  {c:[["Tôi","S"],["làm việc","V"],["ở công ty","N"],["mỗi ngày","T"]], tiles:["我","每天","在公司","工作"], ans:["我每天在公司工作","每天我在公司工作"], vi:"Thời gian và nơi chốn đứng TRƯỚC động từ: 我 + 每天 + 在公司 + 工作."},
  {c:[["Chúng tôi","S"],["họp","V"],["lúc 9 giờ sáng","T"]], tiles:["我们","早上九点","开会"], ans:["我们早上九点开会","早上九点我们开会"], vi:"Giờ giấc đứng trước động từ."},
  {c:[["Cô ấy","S"],["mua","V"],["hai ly trà","O"],["ở quán đó","N"],["hôm qua","T"]], tiles:["她","昨天","在那家店","买了","两杯茶"], ans:["她昨天在那家店买了两杯茶","昨天她在那家店买了两杯茶"], vi:"Thứ tự: chủ ngữ + thời gian + nơi chốn + động từ + tân ngữ."},
  {c:[["Anh ấy","S"],["học","V"],["tiếng Trung","O"],["ở nhà","N"],["buổi tối","T"]], tiles:["他","晚上","在家","学","中文"], ans:["他晚上在家学中文","晚上他在家学中文"], vi:"Tiếng Việt để thời gian, nơi chốn cuối câu; tiếng Trung đưa lên trước động từ."},
  {c:[["Khách","S"],["đợi","V"],["ở cửa","N"],["mười phút","T"]], tiles:["客人","在门口","等了","十分钟"], ans:["客人在门口等了十分钟"], vi:"Ngoại lệ: <b>khoảng thời gian kéo dài</b> (mười phút) đứng SAU động từ."},
  {c:[["Quán chúng tôi","S"],["mở cửa","V"],["từ 5 giờ chiều","T"]], tiles:["我们店","从下午五点","开门"], ans:["我们店从下午五点开门"], vi:"从 + thời điểm đứng trước động từ."}
];

window.EN_SPEAK = {
  p1:[
    {q:"Part 1 · Do you work or are you a student?", model:"I work. I'm the chief operating officer at a marketing agency, so I spend most of my day managing people and making sure projects run smoothly."},
    {q:"Part 1 · What do you like most about your job?", model:"What I like most is that every day is different. One day I'm solving problems on the floor, and the next I'm planning campaigns with clients."},
    {q:"Part 1 · Do you prefer coffee or tea?", model:"Definitely coffee. I usually have an iced milk coffee in the morning, which is very typical in Saigon, and it really wakes me up."},
    {q:"Part 1 · How often do you use social media?", model:"Every day, mainly for work. I check our clients' pages several times a day, but I try not to scroll through my personal feed too much."},
    {q:"Part 1 · What do you usually do at weekends?", model:"It depends. If work is quiet, I relax at home with my pets, but quite often I visit our venues to see how the weekend service is going."},
    {q:"Part 1 · Is it easy to learn a new language?", model:"Not really, especially for adults with busy schedules. However, I've found that studying a little every day makes a huge difference."},
    {q:"Part 1 · Do you like cooking?", model:"I enjoy it, although I rarely have time. When I do cook, I usually make simple Vietnamese dishes for my family."},
    {q:"Part 1 · Do you enjoy listening to music?", model:"Yes, a lot. I'm particularly fond of vinyl records, because the sound feels warmer and it reminds me of the past."}
  ],
  p2:[
    {q:"Part 2 · Describe a café or restaurant you enjoy visiting. You should say: where it is, what it looks like, what you usually order, and explain why you like it.", prep:60, model:"I'd like to talk about a small vinyl bar in District 3 that I visit quite often. It's on the second floor of an old building, and it's decorated with wooden shelves full of records and warm yellow lights. I usually order a classic cocktail, and sometimes a coffee if I'm working. What I love about it is the atmosphere. The music is played from real vinyl records, so it feels nostalgic and relaxing at the same time, and the staff always remember regular customers."},
    {q:"Part 2 · Describe a person who has influenced your career. You should say: who this person is, how you met them, what they taught you, and explain how they influenced you.", prep:60, model:"The person I'd like to describe is my first manager. I met her when I joined a small agency after graduating. She taught me how to plan my work carefully and, more importantly, how to give honest feedback without upsetting people. Her influence has been huge, because I still use her methods when I manage my own team today."},
    {q:"Part 2 · Describe a skill you would like to learn. You should say: what it is, why you want to learn it, how you would learn it, and explain how it would help you.", prep:60, model:"A skill I'd really like to learn is Chinese calligraphy. I've always admired the balance and beauty of Chinese characters, and since I've started learning Chinese, I want to write them properly. I'd probably take a weekend class and practise a little every evening. I think it would help me remember characters better, and it would also be a relaxing hobby after work."}
  ],
  p3:[
    {q:"Part 3 · Why do people enjoy eating out?", model:"I think there are two main reasons. First, eating out is convenient, especially for busy professionals who don't have time to cook. Second, it's a social activity; restaurants and cafés give people a comfortable place to meet friends or clients."},
    {q:"Part 3 · Should companies allow staff to work flexible hours?", model:"In many cases, yes. Flexible hours can improve motivation, because employees feel trusted. However, it depends on the industry; in hospitality, for example, staff need to be present at fixed times to serve customers."},
    {q:"Part 3 · How has technology changed the way people learn?", model:"Technology has made learning much more flexible. People can study on their phones whenever they have a few spare minutes, and apps can track progress automatically. The downside is that it's easier to get distracted."},
    {q:"Part 3 · What makes a good manager?", model:"In my opinion, a good manager needs to be a clear communicator and a good listener. They should set clear goals, but they also need to understand their team's problems and support them when things go wrong."}
  ]
};

window.EN_PHANXA = [
  {q:"She ___ here since 2020.", o:["has worked","works","worked"], a:0},
  {q:"I ___ the report yesterday.", o:["finished","have finished","finish"], a:0},
  {q:"They ___ for an hour when the manager arrived.", o:["had been waiting","have waited","waited"], a:0},
  {q:"The menu ___ every season.", o:["is changed","changes by","is change"], a:0},
  {q:"Sales ___ steadily since January.", o:["have been rising","rise","were rising"], a:0},
  {q:"By the time we opened, the chef ___ everything.", o:["had prepared","has prepared","prepares"], a:0},
  {q:"If it rains, we ___ the event indoors.", o:["will hold","would hold","hold will"], a:0},
  {q:"If I ___ more time, I would travel more.", o:["had","have","will have"], a:0},
  {q:"This café is ___ than that one.", o:["busier","more busy","busiest"], a:0},
  {q:"It is the ___ restaurant in the city.", o:["most expensive","more expensive","expensivest"], a:0},
  {q:"I ___ him for ten years.", o:["have known","have been knowing","know"], a:0},
  {q:"Coffee ___ in more than 50 countries.", o:["is grown","grows by","is growing by"], a:0},
  {q:"While I ___ dinner, the phone rang.", o:["was cooking","cooked","have cooked"], a:0},
  {q:"We ___ two new staff last week.", o:["hired","have hired","hire"], a:0},
  {q:"Have you ever ___ abroad?", o:["worked","work","working"], a:0},
  {q:"The new rules ___ next month.", o:["will be introduced","will introduce","introduced"], a:0},
  {q:"She is not ___ to lift that box.", o:["strong enough","enough strong","too strong"], a:0},
  {q:"The room was ___ small for 50 people.", o:["too","enough","so much"], a:0},
  {q:"I wish I ___ Chinese fluently.", o:["spoke","speak","will speak"], a:0},
  {q:"If she had left earlier, she ___ the train.", o:["would have caught","would catch","will catch"], a:0},
  {q:"He ___ in Hanoi before he moved to Saigon.", o:["had lived","has lived","lives"], a:0},
  {q:"The project ___ by the end of this week.", o:["will be finished","will finish by","is finishing by"], a:0},
  {q:"I used to ___ tea, but now I prefer coffee.", o:["drink","drinking","drank"], a:0},
  {q:"Prices are ___ high as they were last year.", o:["as","so","than"], a:0},
  {q:"She has been working ___ 8 o'clock.", o:["since","for","from"], a:0},
  {q:"We have lived here ___ five years.", o:["for","since","during"], a:0},
  {q:"The number of tourists ___ by 30% in 2019.", o:["rose","has risen","rises"], a:0},
  {q:"Not only ___ late, but he also forgot the documents.", o:["was he","he was","he"], a:0},
  {q:"The woman ___ owns this bar is my friend.", o:["who","which","whose"], a:0},
  {q:"This is the café ___ we first met.", o:["where","which","who"], a:0}
];

window.ZH_SENT = [
  {w:["我","每天","喝","一杯","咖啡"], vi:"Mỗi ngày tôi uống một ly cà phê."},
  {w:["这家","店","的","咖啡","很","好喝"], vi:"Cà phê của quán này rất ngon."},
  {w:["你","想","喝","什么"], vi:"Bạn muốn uống gì?"},
  {w:["我们","下午","三点","开会"], vi:"3 giờ chiều chúng ta họp."},
  {w:["请","给我","一份","菜单"], vi:"Cho tôi xin một thực đơn."},
  {w:["他","比","我","忙"], vi:"Anh ấy bận hơn tôi."},
  {w:["这个","多少","钱"], vi:"Cái này bao nhiêu tiền?"},
  {w:["我","在","越南","工作"], vi:"Tôi làm việc ở Việt Nam."},
  {w:["别","生","我","的","气"], vi:"Đừng giận tôi."},
  {w:["她","的","性格","很","开朗"], vi:"Tính cách cô ấy rất cởi mở."},
  {w:["我","想","认识","你"], vi:"Tôi muốn làm quen với bạn."},
  {w:["今天","客人","很","多"], vi:"Hôm nay khách rất đông."}
];

window.ZH_SANDHI = [
  {q:"你好 đọc thực tế là:", o:["ní hǎo","nǐ hǎo","nì hǎo","ní hào"], a:0, why:"Hai thanh 3 liền nhau: thanh đầu đọc thành thanh 2."},
  {q:"不是 đọc thực tế là:", o:["bú shì","bù shì","bǔ shì","bū shì"], a:0, why:"不 trước thanh 4 đọc thành thanh 2."},
  {q:"一个 đọc thực tế là:", o:["yí ge","yì ge","yī ge","yǐ ge"], a:0, why:"一 trước thanh 4 đọc thành thanh 2."},
  {q:"一天 đọc thực tế là:", o:["yì tiān","yí tiān","yī tiān","yǐ tiān"], a:0, why:"一 trước thanh 1, 2, 3 đọc thành thanh 4."},
  {q:"很好 đọc thực tế là:", o:["hén hǎo","hěn hǎo","hèn hǎo","hēn hǎo"], a:0, why:"Hai thanh 3 liền nhau."},
  {q:"不去 đọc thực tế là:", o:["bú qù","bù qù","bǔ qù","bū qù"], a:0, why:"去 là thanh 4 nên 不 đọc thanh 2."}
];

// Cấp độ cho phản xạ ngữ pháp và bổ sung câu cấp 1, cấp 5
[3,1,4,2,3,4,2,4,2,2,3,2,2,1,2,3,3,3,4,5,4,3,3,3,2,2,2,5,3,3].forEach((lv,i)=>{if(window.EN_PHANXA[i])window.EN_PHANXA[i].lv=lv;});
[
 [1,"He ___ coffee every morning.",["drinks","drink","drinking"]],
 [1,"They ___ at the café now.",["are","is","be"]],
 [1,"I ___ busy yesterday.",["was","am","were"]],
 [1,"We ___ to the market last Sunday.",["went","go","goes"]],
 [1,"She ___ a new phone.",["has","have","having"]],
 [1,"There ___ many people in the bar tonight.",["are","is","be"]],
 [5,"Hardly ___ the meeting started when the power went off.",["had","has","did"]],
 [5,"___ I known about the problem, I would have acted.",["Had","If","Have"]],
 [5,"It is essential that every employee ___ the training.",["complete","completes","completed"]],
 [5,"No sooner had we opened ___ it started to rain.",["than","when","then"]],
 [5,"Seldom ___ such a busy evening.",["have we seen","we have seen","we saw"]],
 [5,"The proposal, ___ was rejected, will be revised.",["which","that","what"]]
].forEach(([lv,q,o])=>window.EN_PHANXA.push({lv,q,o,a:0}));
window.EN_SPEAK.p1.forEach(x=>x.lv=2);window.EN_SPEAK.p2.forEach(x=>x.lv=3);window.EN_SPEAK.p3.forEach(x=>x.lv=4);
window.EN_SVO.forEach((x,i)=>x.lv=i<2?2:3);window.ZH_SVO.forEach(x=>x.lv=2);

// Kho từ và khung câu cho Viết theo khối
window.WRITE_HELP={
 "t1-intro":{bank:[["illustrates","minh họa"],["compares","so sánh"],["gives information about","cung cấp thông tin về"],["how many","bao nhiêu"],["the proportion of","tỷ lệ"],["over a period of","trong khoảng thời gian"],["between ... and ...","giữa ... và ..."]],frames:["The line graph illustrates how many ______ visited ______ between ___ and ___."]},
 "t1-over":{bank:[["Overall","nhìn chung"],["it is clear that","có thể thấy rõ"],["saw a rise","có sự tăng"],["followed by a sharp fall","sau đó giảm mạnh"],["the most","nhiều nhất"],["throughout the period","suốt giai đoạn"]],frames:["Overall, it is clear that all three countries saw ______ until 2015, followed by ______ in 2020.","______ attracted the most visitors throughout the period."]},
 "t1-body":{bank:[["received","đón"],["compared with","so với"],["while / whereas","trong khi"],["almost doubled","tăng gần gấp đôi"],["more than doubled","tăng hơn gấp đôi"],["dropped dramatically","giảm mạnh"],["reaching","đạt mức"],["just","chỉ"]],frames:["In 2010, Thailand received ___ million visitors, compared with ___ million for Japan.","Over the next five years, the figure for Thailand ______ to ___ million, while Japan's ______.","In 2020, however, numbers in all three countries ______."]},
 "t2-intro":{bank:[["is a widely debated issue","là vấn đề gây tranh luận"],["free of charge","miễn phí"],["While I accept that","dù tôi thừa nhận rằng"],["I largely agree that","tôi phần lớn đồng ý rằng"],["place a burden on","tạo gánh nặng cho"],["public budgets","ngân sách công"]],frames:["Whether ______ should be free for everyone is a widely debated issue.","While I accept that ______, I largely agree that ______ because ______."]},
 "t2-body":{bank:[["The main reason why","lý do chính là"],["gives ... the same opportunity","cho ... cơ hội như nhau"],["low income families","gia đình thu nhập thấp"],["For example","ví dụ"],["As a result","kết quả là"],["not only ... but also","không chỉ ... mà còn"],["make full use of","tận dụng tối đa"]],frames:["The main reason why ______ is that ______.","When ______, many of them ______.","For example, in ______, ______.","As a result, ______."]},
 "t2-concl":{bank:[["In conclusion","tóm lại"],["although","mặc dù"],["outweigh","lớn hơn, vượt trội"],["an equal chance","cơ hội ngang nhau"],["develop its potential","phát triển tiềm năng"]],frames:["In conclusion, although ______, I believe ______.","It ______ and helps ______."]}
};

/* ---------- Bổ sung bài cấp 1 (người mới bắt đầu) ---------- */
window.EN_TOCKY.push({lv:1,title:"Thông báo ngắn ở quán cà phê",audio:[
  {t:"Good morning, everyone."},
  {t:"Today the café opens at seven and closes at ten."},
  {t:"We have two new drinks: iced peach tea and coconut coffee."},
  {t:"Coconut coffee costs forty thousand dong."},
  {t:"Please clean the tables every thirty minutes."}
],items:[
  {type:"type",q:"The café opens at ______",ans:["7","seven","7:00"],why:"opens at seven"},
  {type:"type",q:"The café closes at ______",ans:["10","ten","10:00"],why:"closes at ten"},
  {type:"mcq",q:"What are the new drinks?",o:["Iced peach tea and coconut coffee","Hot tea and black coffee","Orange juice and milk tea","Coconut tea and peach coffee"],a:0,why:"iced peach tea and coconut coffee"},
  {type:"type",q:"Coconut coffee: ______ thousand dong",ans:["40","forty"],why:"forty thousand dong"},
  {type:"type",q:"Clean the tables every ______ minutes",ans:["30","thirty"],why:"every thirty minutes"}
]});
window.EN_DOCDANG.push({lv:1,id:"tf-1",t:"Đúng hay sai (TRUE, FALSE)",tips:["Đọc câu hỏi trước, gạch chân từ khóa: tên, số, giờ.","Tìm từ khóa trong bài, đọc kỹ câu chứa nó.","Bài dùng từ khác nghĩa giống (paraphrase) vẫn có thể là TRUE."],
  title:"My workday",minutes:4,passage:["My name is Lan. I'm a manager at a small café in District 1. I start work at eight o'clock every morning. The café is very busy at lunchtime, but it is quiet in the afternoon. I usually finish at five. After work, I often go to the gym with my friend Mai."],
  items:[
    {type:"mcq",q:"Lan works in District 1.",o:["TRUE","FALSE","NOT GIVEN"],a:0,why:"a small café in District 1"},
    {type:"mcq",q:"Lan starts work at nine.",o:["TRUE","FALSE","NOT GIVEN"],a:1,why:"Bài nói eight o'clock."},
    {type:"mcq",q:"The café is quiet at lunchtime.",o:["TRUE","FALSE","NOT GIVEN"],a:1,why:"very busy at lunchtime"},
    {type:"mcq",q:"Lan's café sells cakes.",o:["TRUE","FALSE","NOT GIVEN"],a:2,why:"Bài không nói về bánh."},
    {type:"mcq",q:"Lan sometimes goes to the gym after work.",o:["TRUE","FALSE","NOT GIVEN"],a:0,why:"often go to the gym: thường đi, nên TRUE."}
  ]});
[
  {c:[["Tôi","S"],["là","V"],["quản lý","O"],["ở một quán cà phê","Y"]],model:["I am a manager at a café.","I'm a manager at a coffee shop."],up:"Câu có to be: S + am, is, are + danh từ."},
  {c:[["Quán chúng tôi","S"],["mở cửa","V"],["lúc bảy giờ","Y"],["mỗi sáng","Y"]],model:["Our café opens at seven every morning.","Our café opens at 7 every morning."],up:"Chủ ngữ số ít ở hiện tại đơn: opens."},
  {c:[["Cô ấy","S"],["đang pha","V"],["cà phê","O"],["bây giờ","Y"]],model:["She is making coffee now.","She's making coffee at the moment."],up:"Hiện tại tiếp diễn: am, is, are + V-ing."},
  {c:[["Hôm qua","Y"],["chúng tôi","S"],["đã bán","V"],["hai trăm ly","O"]],model:["Yesterday we sold two hundred cups.","We sold 200 cups yesterday."],up:"Quá khứ của sell là sold."}
].forEach(x=>{x.lv=1;window.EN_SVO.push(x);});
[
  {c:[["Tôi","S"],["là","V"],["người Việt Nam","O"]],tiles:["我","是","越南人"],ans:["我是越南人"],vi:"Câu với 是: S + 是 + N."},
  {c:[["Cô ấy","S"],["cũng","Y"],["là","V"],["bạn tôi","O"]],tiles:["她","也","是","我朋友"],ans:["她也是我朋友"],vi:"也 (cũng) đứng trước động từ."},
  {c:[["Nhà tôi","S"],["có","V"],["năm người","O"]],tiles:["我家","有","五口人"],ans:["我家有五口人"],vi:"有: có. Số người trong nhà đếm bằng 口."},
  {c:[["Anh ấy","S"],["không có","V"],["tên tiếng Trung","O"]],tiles:["他","没有","中文名字"],ans:["他没有中文名字"],vi:"Phủ định của 有 là 没有."}
].forEach(x=>{x.lv=1;window.ZH_SVO.push(x);});
[
  {q:"Beginner · What's your name and what do you do?",model:"My name is Kim. I'm a manager at a marketing company."},
  {q:"Beginner · Where do you live?",model:"I live in Ho Chi Minh City. It's a big and busy city."},
  {q:"Beginner · What time do you usually start work?",model:"I usually start work at nine o'clock and finish at six."},
  {q:"Beginner · What do you like to drink?",model:"I like iced coffee with milk. I drink it every morning."},
  {q:"Beginner · What did you do last weekend?",model:"Last weekend I visited my family and we had dinner together."}
].forEach(x=>{x.lv=1;window.EN_SPEAK.p1.push(x);});

/* Luyện viết hằng ngày: bài mẫu soạn sẵn (tiếng Anh khoảng 100 từ, tiếng Trung khoảng 90 chữ kèm pinyin từng chữ) */
window.VB_BANK={"en": [{"id": "en-cafe", "t": "My morning coffee", "s": ["Every morning I stop at a small coffee shop near my office.", "The barista already knows my order: an iced milk coffee with less sugar.", "While I wait, I check my messages and plan my day.", "The shop is always busy between seven and eight, so the staff work very quickly.", "I like watching how they prepare each drink with care.", "Sometimes I try something new, like a coconut coffee or a cold brew.", "A good cup of coffee gives me energy for the whole morning, and a friendly smile from the barista makes my day better."], "vi": "Mỗi sáng tôi ghé một quán cà phê nhỏ gần văn phòng. Người pha chế đã biết tôi gọi gì: một ly cà phê sữa đá ít đường. Trong lúc chờ, tôi xem tin nhắn và lên kế hoạch cho ngày mới. Quán lúc nào cũng đông từ bảy đến tám giờ, nên nhân viên làm việc rất nhanh. Tôi thích ngắm họ pha từng ly thật cẩn thận. Đôi khi tôi thử món mới, như cà phê dừa hay cold brew. Một ly cà phê ngon cho tôi năng lượng cả buổi sáng, và nụ cười thân thiện của người pha chế làm ngày của tôi tốt hơn."}, {"id": "en-rush", "t": "A busy Friday night", "s": ["Friday night is always the busiest time at our restaurant.", "By seven o'clock, every table is full and more guests are waiting at the door.", "The kitchen team works hard to send out dishes on time, and the servers move quickly between tables.", "When it is this busy, good communication is very important.", "We use short, clear words so nobody gets confused.", "If a dish is late, we tell the guests honestly and offer them a free drink.", "At the end of the night, everyone is tired, but we feel proud when guests leave happy and promise to come back."], "vi": "Tối thứ Sáu luôn là lúc đông nhất ở nhà hàng của chúng tôi. Đến bảy giờ, bàn nào cũng kín và còn nhiều khách đang chờ ở cửa. Đội bếp làm việc chăm chỉ để ra món đúng giờ, và phục vụ di chuyển thật nhanh giữa các bàn. Khi đông như vậy, giao tiếp tốt rất quan trọng. Chúng tôi dùng những từ ngắn, rõ ràng để không ai bị nhầm. Nếu món ra trễ, chúng tôi nói thật với khách và mời họ một ly nước miễn phí. Cuối buổi tối, ai cũng mệt, nhưng chúng tôi thấy tự hào khi khách ra về vui vẻ và hứa sẽ quay lại."}, {"id": "en-market", "t": "Shopping at the local market", "s": ["On Sunday mornings, I go to the local market to buy fresh food for the week.", "I prefer the market to the supermarket because the vegetables are fresher and the prices are often cheaper.", "I usually buy fish, pork, eggs, herbs and a lot of fruit.", "Some sellers know me well, so they keep the best things for me.", "I always compare prices before I buy, and sometimes I ask for a small discount.", "The market is noisy and crowded, but it is full of life.", "After shopping, I often have a bowl of noodle soup at a stall nearby."], "vi": "Sáng Chủ nhật, tôi đi chợ để mua đồ ăn tươi cho cả tuần. Tôi thích đi chợ hơn siêu thị vì rau tươi hơn và giá thường rẻ hơn. Tôi hay mua cá, thịt heo, trứng, rau thơm và nhiều trái cây. Vài người bán quen tôi nên họ để dành đồ ngon nhất cho tôi. Tôi luôn so giá trước khi mua, và đôi khi xin bớt một chút. Chợ ồn ào và đông đúc, nhưng tràn đầy sức sống. Đi chợ xong, tôi thường ăn một tô bún ở một quầy gần đó."}, {"id": "en-cocktail", "t": "Our new cocktail menu", "s": ["This month our bar launched a new cocktail menu inspired by Vietnamese flavours.", "Our bartenders spent weeks testing different ingredients such as lemongrass, passion fruit, coconut and pepper.", "The most popular drink so far is a gin cocktail with lemongrass and honey.", "It is fresh, light and easy to drink.", "We also created two drinks without alcohol for guests who do not drink.", "Each cocktail has a short story on the menu, so guests can learn about the ingredients.", "Many customers take photos of their drinks and share them online, which helps us attract new guests."], "vi": "Tháng này quầy bar của chúng tôi ra mắt thực đơn cocktail mới lấy cảm hứng từ hương vị Việt Nam. Các bartender đã mất nhiều tuần thử những nguyên liệu khác nhau như sả, chanh dây, dừa và tiêu. Món được yêu thích nhất đến giờ là một ly cocktail gin với sả và mật ong. Nó tươi mát, nhẹ và dễ uống. Chúng tôi cũng làm hai món không cồn cho khách không uống rượu. Mỗi ly cocktail có một câu chuyện ngắn trên thực đơn để khách hiểu về nguyên liệu. Nhiều khách chụp ảnh đồ uống và chia sẻ lên mạng, điều đó giúp chúng tôi thu hút khách mới."}, {"id": "en-complaint", "t": "When a guest is unhappy", "s": ["Last week a guest told me that her soup was too salty.", "I did not argue with her.", "First, I listened carefully and said sorry.", "Then I took the soup back to the kitchen and asked the chef to make a new one.", "While she was waiting, I brought her a small dessert for free.", "When the new soup arrived, she tasted it and smiled.", "Before she left, she thanked me for my quick help.", "From this experience, I learned that guests do not expect us to be perfect.", "They just want us to listen and solve the problem fast."], "vi": "Tuần trước một vị khách nói với tôi rằng món súp của cô ấy quá mặn. Tôi không cãi lại. Đầu tiên, tôi lắng nghe kỹ và xin lỗi. Sau đó tôi mang súp vào bếp và nhờ đầu bếp làm phần mới. Trong lúc cô ấy chờ, tôi mang cho cô một phần tráng miệng nhỏ miễn phí. Khi súp mới ra, cô ấy nếm thử và mỉm cười. Trước khi về, cô cảm ơn tôi vì đã giúp nhanh. Từ chuyện này, tôi học được rằng khách không mong chúng ta hoàn hảo. Họ chỉ muốn chúng ta lắng nghe và giải quyết vấn đề nhanh."}, {"id": "en-home", "t": "Cooking at home on the weekend", "s": ["I am usually too busy to cook during the week, so I enjoy cooking at home on the weekend.", "On Saturday afternoon, I choose a simple recipe and go shopping for the ingredients.", "Last weekend I made fried rice with shrimp and a light vegetable soup.", "My friends came over to help.", "One person washed the vegetables, another cut the meat, and I did the cooking.", "We talked, laughed and listened to music while we worked.", "The food was not perfect, but it tasted great because we made it together.", "Cooking at home also helps me save money."], "vi": "Trong tuần tôi thường quá bận để nấu ăn, nên tôi thích nấu ở nhà vào cuối tuần. Chiều thứ Bảy, tôi chọn một công thức đơn giản rồi đi mua nguyên liệu. Cuối tuần trước tôi làm cơm chiên tôm và một nồi canh rau thanh nhẹ. Bạn bè tôi đến phụ. Một người rửa rau, một người cắt thịt, còn tôi nấu. Chúng tôi vừa làm vừa nói chuyện, cười và nghe nhạc. Món ăn không hoàn hảo nhưng rất ngon vì chúng tôi cùng nhau làm. Nấu ăn ở nhà cũng giúp tôi tiết kiệm tiền."}, {"id": "en-train", "t": "Training a new waiter", "s": ["Today I trained a new waiter called Nam.", "He is friendly but he has never worked in a restaurant before.", "First, I showed him how to greet guests and lead them to their table.", "Next, I explained the menu and our most popular dishes, so he could give good suggestions.", "Then we practised taking orders and repeating them back to the guests to avoid mistakes.", "I also reminded him to check on each table a few minutes after the food arrives.", "Nam made some small mistakes, but he learned quickly.", "I believe he will be a great team member."], "vi": "Hôm nay tôi đào tạo một nhân viên phục vụ mới tên Nam. Cậu ấy thân thiện nhưng chưa từng làm ở nhà hàng. Đầu tiên, tôi chỉ cậu cách chào khách và dẫn khách đến bàn. Tiếp theo, tôi giải thích thực đơn và những món bán chạy nhất để cậu gợi ý món tốt. Sau đó chúng tôi tập nhận món và đọc lại cho khách để tránh sai sót. Tôi cũng nhắc cậu ghé hỏi thăm mỗi bàn vài phút sau khi món ra. Nam mắc vài lỗi nhỏ nhưng học rất nhanh. Tôi tin cậu ấy sẽ là một thành viên tuyệt vời của đội."}, {"id": "en-rain", "t": "A rainy afternoon in Saigon", "s": ["In the rainy season, it often rains heavily in Saigon in the late afternoon.", "The rain usually starts suddenly and stops after about an hour.", "When it rains, many people stop their motorbikes and wait under the roofs of shops.", "Some put on raincoats and keep riding through the flooded streets.", "For coffee shops and restaurants, rainy afternoons can be very quiet, so many places offer delivery or special hot drinks.", "I like rainy days because the air becomes cooler.", "I sit by the window with a cup of hot tea, read a book and listen to the rain."], "vi": "Vào mùa mưa, Sài Gòn thường mưa to vào cuối buổi chiều. Mưa thường đến bất chợt và tạnh sau khoảng một tiếng. Khi trời mưa, nhiều người dừng xe máy và trú dưới mái hiên các cửa hàng. Một số người mặc áo mưa và tiếp tục chạy qua những con đường ngập nước. Với quán cà phê và nhà hàng, những buổi chiều mưa có thể rất vắng, nên nhiều nơi có giao hàng hoặc đồ uống nóng đặc biệt. Tôi thích ngày mưa vì không khí mát hơn. Tôi ngồi cạnh cửa sổ với một tách trà nóng, đọc sách và nghe tiếng mưa."}, {"id": "en-booking", "t": "Taking a reservation", "s": ["Yesterday a customer called to book a table for his company dinner.", "He wanted a private room for twelve people on Saturday evening at half past six.", "I checked our booking system and luckily the room was still free.", "I asked about his budget and whether anyone had food allergies.", "He said two guests did not eat seafood, so I suggested a set menu with more meat and vegetables.", "I also wrote down his phone number and promised to send him the menu by message.", "Before we finished the call, I repeated all the details to make sure everything was correct."], "vi": "Hôm qua một khách gọi điện đặt bàn cho bữa tối của công ty anh ấy. Anh muốn một phòng riêng cho mười hai người vào tối thứ Bảy lúc sáu giờ rưỡi. Tôi kiểm tra hệ thống đặt bàn và may là phòng vẫn còn trống. Tôi hỏi về ngân sách và có ai dị ứng món nào không. Anh nói hai người khách không ăn hải sản, nên tôi gợi ý một thực đơn set có nhiều thịt và rau hơn. Tôi cũng ghi lại số điện thoại và hứa gửi thực đơn qua tin nhắn. Trước khi kết thúc cuộc gọi, tôi đọc lại mọi chi tiết để chắc chắn mọi thứ đều đúng."}], "zh": [{"id": "zh-zaoshang", "t": "我的早上", "s": [{"z": "我每天早上七点起床。", "p": "wǒ měi tiān zǎo shang qī diǎn qǐ chuáng 。"}, {"z": "起床以后，我先喝一杯水，然后洗脸刷牙。", "p": "qǐ chuáng yǐ hòu ， wǒ xiān hē yì bēi shuǐ ， rán hòu xǐ liǎn shuā yá 。"}, {"z": "我很喜欢喝咖啡，所以我常常去家旁边的咖啡店。", "p": "wǒ hěn xǐ huan hē kā fēi ， suǒ yǐ wǒ cháng cháng qù jiā páng biān de kā fēi diàn 。"}, {"z": "那里的服务员都认识我，知道我要一杯冰牛奶咖啡。", "p": "nà lǐ de fú wù yuán dōu rèn shi wǒ ， zhī dao wǒ yào yì bēi bīng niú nǎi kā fēi 。"}, {"z": "喝完咖啡，我就骑摩托车去公司。", "p": "hē wán kā fēi ， wǒ jiù qí mó tuō chē qù gōng sī 。"}, {"z": "路上车很多，但是我心情很好。", "p": "lù shàng chē hěn duō ， dàn shì wǒ xīn qíng hěn hǎo 。"}], "vi": "Tôi dậy lúc bảy giờ mỗi sáng. Dậy xong, tôi uống một ly nước trước, rồi rửa mặt đánh răng. Tôi rất thích uống cà phê nên thường đến quán cà phê cạnh nhà. Nhân viên ở đó đều quen tôi, biết tôi gọi một ly cà phê sữa đá. Uống cà phê xong, tôi chạy xe máy đến công ty. Trên đường xe rất đông nhưng tâm trạng tôi rất tốt."}, {"id": "zh-diancan", "t": "在咖啡店点饮料", "s": [{"z": "服务员：您好，请问您想喝点儿什么？", "p": "fú wù yuán ： nín hǎo ， qǐng wèn nín xiǎng hē diǎn r shén me ？"}, {"z": "客人：我要一杯热咖啡，不要糖。", "p": "kè rén ： wǒ yào yì bēi rè kā fēi ， bú yào táng 。"}, {"z": "服务员：好的，您要大杯还是小杯？", "p": "fú wù yuán ： hǎo de ， nín yào dà bēi hái shì xiǎo bēi ？"}, {"z": "客人：小杯就可以了。这里可以刷卡吗？", "p": "kè rén ： xiǎo bēi jiù kě yǐ le 。 zhè lǐ kě yǐ shuā kǎ ma ？"}, {"z": "服务员：可以，也可以用手机付钱。", "p": "fú wù yuán ： kě yǐ ， yě kě yǐ yòng shǒu jī fù qián 。"}, {"z": "请您稍等五分钟，咖啡马上就好。", "p": "qǐng nín shāo děng wǔ fēn zhōng ， kā fēi mǎ shàng jiù hǎo 。"}], "vi": "Phục vụ: Xin chào, anh muốn uống gì ạ? Khách: Cho tôi một ly cà phê nóng, không đường. Phục vụ: Dạ, anh lấy ly lớn hay ly nhỏ? Khách: Ly nhỏ là được rồi. Ở đây quẹt thẻ được không? Phục vụ: Được ạ, cũng có thể trả bằng điện thoại. Anh vui lòng chờ năm phút, cà phê sẽ xong ngay."}, {"id": "zh-mang", "t": "周末的晚上", "s": [{"z": "每个周末的晚上，我们的饭馆都特别忙。", "p": "měi ge zhōu mò de wǎn shang ， wǒ men de fàn guǎn dōu tè bié máng 。"}, {"z": "七点以后，所有的桌子都坐满了客人。", "p": "qī diǎn yǐ hòu ， suǒ yǒu de zhuō zi dōu zuò mǎn le kè rén 。"}, {"z": "厨师们在厨房里做菜，服务员在外面送菜。", "p": "chú shī men zài chú fáng lǐ zuò cài ， fú wù yuán zài wài miàn sòng cài 。"}, {"z": "有的客人等了很久，我们就送他们一杯饮料。", "p": "yǒu de kè rén děng le hěn jiǔ ， wǒ men jiù sòng tā men yì bēi yǐn liào 。"}, {"z": "虽然大家都很累，但是看到客人吃得很开心，", "p": "suī rán dà jiā dōu hěn lèi ， dàn shì kàn dào kè rén chī de hěn kāi xīn ，"}, {"z": "我们也觉得很高兴。", "p": "wǒ men yě jué de hěn gāo xìng 。"}], "vi": "Tối cuối tuần nào nhà hàng của chúng tôi cũng rất bận. Sau bảy giờ, tất cả các bàn đều kín khách. Các đầu bếp nấu món trong bếp, phục vụ mang món ra ngoài. Có khách chờ lâu, chúng tôi liền mời họ một ly nước. Tuy mọi người đều rất mệt, nhưng thấy khách ăn vui vẻ, chúng tôi cũng thấy rất vui."}, {"id": "zh-shichang", "t": "去市场买菜", "s": [{"z": "星期天上午，我和妈妈一起去市场买菜。", "p": "xīng qī tiān shàng wǔ ， wǒ hé mā ma yì qǐ qù shì chǎng mǎi cài 。"}, {"z": "市场里的人很多，也很热闹。", "p": "shì chǎng lǐ de rén hěn duō ， yě hěn rè nao 。"}, {"z": "我们买了鱼、鸡蛋、青菜和很多水果。", "p": "wǒ men mǎi le yú 、 jī dàn 、 qīng cài hé hěn duō shuǐ guǒ 。"}, {"z": "卖水果的阿姨说今天的芒果又甜又便宜。", "p": "mài shuǐ guǒ de ā yí shuō jīn tiān de máng guǒ yòu tián yòu pián yi 。"}, {"z": "妈妈问她多少钱一斤，然后买了两斤。", "p": "mā ma wèn tā duō shao qián yì jīn ， rán hòu mǎi le liǎng jīn 。"}, {"z": "回家以后，我们一起做了一顿好吃的午饭。", "p": "huí jiā yǐ hòu ， wǒ men yì qǐ zuò le yí dùn hǎo chī de wǔ fàn 。"}], "vi": "Sáng Chủ nhật, tôi và mẹ cùng đi chợ mua đồ ăn. Trong chợ rất đông người và rất náo nhiệt. Chúng tôi mua cá, trứng gà, rau xanh và nhiều trái cây. Cô bán trái cây nói xoài hôm nay vừa ngọt vừa rẻ. Mẹ hỏi cô bao nhiêu tiền một cân rồi mua hai cân. Về nhà, chúng tôi cùng nấu một bữa trưa ngon."}, {"id": "zh-jiweijiu", "t": "我们的新鸡尾酒", "s": [{"z": "这个月我们酒吧有了新的鸡尾酒菜单。", "p": "zhè ge yuè wǒ men jiǔ bā yǒu le xīn de jī wěi jiǔ cài dān 。"}, {"z": "调酒师用了越南的香茅、百香果和椰子。", "p": "diào jiǔ shī yòng le yuè nán de xiāng máo 、 bǎi xiāng guǒ hé yē zi 。"}, {"z": "最受欢迎的是一杯有香茅和蜂蜜的鸡尾酒。", "p": "zuì shòu huān yíng de shì yì bēi yǒu xiāng máo hé fēng mì de jī wěi jiǔ 。"}, {"z": "它的味道很清爽，女生特别喜欢。", "p": "tā de wèi dào hěn qīng shuǎng ， nǚ shēng tè bié xǐ huan 。"}, {"z": "我们还做了两种没有酒的饮料，", "p": "wǒ men hái zuò le liǎng zhǒng méi yǒu jiǔ de yǐn liào ，"}, {"z": "不喝酒的客人也可以试一试。", "p": "bù hē jiǔ de kè rén yě kě yǐ shì yi shì 。"}], "vi": "Tháng này quán bar của chúng tôi có thực đơn cocktail mới. Bartender dùng sả, chanh dây và dừa của Việt Nam. Được yêu thích nhất là ly cocktail có sả và mật ong. Vị của nó rất thanh mát, các bạn nữ đặc biệt thích. Chúng tôi còn làm hai loại đồ uống không cồn, khách không uống rượu cũng có thể thử."}, {"id": "zh-tuixian", "t": "客人说菜太咸了", "s": [{"z": "昨天有一位客人说她的汤太咸了。", "p": "zuó tiān yǒu yí wèi kè rén shuō tā de tāng tài xián le 。"}, {"z": "我没有跟她争论，先说了对不起。", "p": "wǒ méi yǒu gēn tā zhēng lùn ， xiān shuō le duì bu qǐ 。"}, {"z": "然后我把汤送回厨房，请厨师重新做一碗。", "p": "rán hòu wǒ bǎ tāng sòng huí chú fáng ， qǐng chú shī chóng xīn zuò yì wǎn 。"}, {"z": "她等的时候，我送了她一个小甜点。", "p": "tā děng de shí hou ， wǒ sòng le tā yí ge xiǎo tián diǎn 。"}, {"z": "新的汤来了，她尝了一口，笑着说很好喝。", "p": "xīn de tāng lái le ， tā cháng le yì kǒu ， xiào zhe shuō hěn hǎo hē 。"}, {"z": "我觉得听客人说话比什么都重要。", "p": "wǒ jué de tīng kè rén shuō huà bǐ shén me dōu zhòng yào 。"}], "vi": "Hôm qua có một vị khách nói canh của cô ấy mặn quá. Tôi không tranh cãi với cô ấy, trước tiên tôi xin lỗi. Sau đó tôi mang canh về bếp, nhờ đầu bếp nấu lại một bát. Lúc cô ấy chờ, tôi mời cô một phần tráng miệng nhỏ. Canh mới ra, cô nếm một ngụm, cười nói rất ngon. Tôi thấy lắng nghe khách nói quan trọng hơn bất cứ điều gì."}, {"id": "zh-huoguo", "t": "和朋友吃火锅", "s": [{"z": "上个星期五，我和三个朋友一起去吃火锅。", "p": "shàng ge xīng qī wǔ ， wǒ hé sān ge péng you yì qǐ qù chī huǒ guō 。"}, {"z": "那家火锅店很有名，我们排了半个小时的队。", "p": "nà jiā huǒ guō diàn hěn yǒu míng ， wǒ men pái le bàn ge xiǎo shí de duì 。"}, {"z": "我们点了牛肉、虾、豆腐和很多青菜。", "p": "wǒ men diǎn le niú ròu 、 xiā 、 dòu fu hé hěn duō qīng cài 。"}, {"z": "汤有一点儿辣，但是非常好吃。", "p": "tāng yǒu yì diǎn r là ， dàn shì fēi cháng hǎo chī 。"}, {"z": "我们一边吃一边聊天，聊了很久。", "p": "wǒ men yì biān chī yì biān liáo tiān ， liáo le hěn jiǔ 。"}, {"z": "吃完饭，大家都说下次还要再来。", "p": "chī wán fàn ， dà jiā dōu shuō xià cì hái yào zài lái 。"}], "vi": "Thứ Sáu tuần trước, tôi đi ăn lẩu cùng ba người bạn. Quán lẩu đó rất nổi tiếng, chúng tôi xếp hàng nửa tiếng. Chúng tôi gọi thịt bò, tôm, đậu phụ và nhiều rau xanh. Nước lẩu hơi cay nhưng cực kỳ ngon. Chúng tôi vừa ăn vừa trò chuyện, nói chuyện rất lâu. Ăn xong, mọi người đều nói lần sau còn muốn đến nữa."}, {"id": "zh-xinren", "t": "教新服务员", "s": [{"z": "今天我们饭馆来了一个新服务员，叫小明。", "p": "jīn tiān wǒ men fàn guǎn lái le yí ge xīn fú wù yuán ， jiào xiǎo míng 。"}, {"z": "他以前没有在饭馆工作过。", "p": "tā yǐ qián méi yǒu zài fàn guǎn gōng zuò guo 。"}, {"z": "我先教他怎么欢迎客人，怎么带客人去座位。", "p": "wǒ xiān jiào tā zěn me huān yíng kè rén ， zěn me dài kè rén qù zuò wèi 。"}, {"z": "然后我给他介绍了菜单和最好卖的菜。", "p": "rán hòu wǒ gěi tā jiè shào le cài dān hé zuì hǎo mài de cài 。"}, {"z": "客人点菜以后，要再说一遍，这样不会错。", "p": "kè rén diǎn cài yǐ hòu ， yào zài shuō yí biàn ， zhè yàng bú huì cuò 。"}, {"z": "小明学得很快，我相信他会做得很好。", "p": "xiǎo míng xué de hěn kuài ， wǒ xiāng xìn tā huì zuò de hěn hǎo 。"}], "vi": "Hôm nay nhà hàng của chúng tôi có một phục vụ mới tên Tiểu Minh. Trước đây cậu ấy chưa từng làm ở nhà hàng. Tôi dạy cậu cách chào đón khách và dẫn khách đến chỗ ngồi trước. Sau đó tôi giới thiệu thực đơn và những món bán chạy nhất. Sau khi khách gọi món, phải nhắc lại một lần, như vậy sẽ không sai. Tiểu Minh học rất nhanh, tôi tin cậu ấy sẽ làm tốt."}, {"id": "zh-xiayu", "t": "下雨天", "s": [{"z": "胡志明市的雨季常常在下午下大雨。", "p": "hú zhì míng shì de yǔ jì cháng cháng zài xià wǔ xià dà yǔ 。"}, {"z": "雨来得很快，一个小时以后就停了。", "p": "yǔ lái de hěn kuài ， yí ge xiǎo shí yǐ hòu jiù tíng le 。"}, {"z": "下雨的时候，很多人在商店门口等雨停。", "p": "xià yǔ de shí hou ， hěn duō rén zài shāng diàn mén kǒu děng yǔ tíng 。"}, {"z": "这时候咖啡店里的客人比较少，", "p": "zhè shí hou kā fēi diàn lǐ de kè rén bǐ jiào shǎo ，"}, {"z": "所以我们会给客人送热饮料和小蛋糕。", "p": "suǒ yǐ wǒ men huì gěi kè rén sòng rè yǐn liào hé xiǎo dàn gāo 。"}, {"z": "我很喜欢下雨天，因为天气变得凉快了。", "p": "wǒ hěn xǐ huan xià yǔ tiān ， yīn wèi tiān qì biàn de liáng kuai le 。"}], "vi": "Mùa mưa ở Thành phố Hồ Chí Minh thường mưa to vào buổi chiều. Mưa đến rất nhanh, một tiếng sau là tạnh. Lúc trời mưa, nhiều người đứng trước cửa hàng chờ tạnh mưa. Lúc này quán cà phê khá ít khách, nên chúng tôi tặng khách đồ uống nóng và bánh nhỏ. Tôi rất thích ngày mưa vì thời tiết trở nên mát mẻ."}]};
