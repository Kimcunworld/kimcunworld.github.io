// Đề luyện rút gọn · chỉ dùng kiến thức đã học
window.MOCKS = [
{
  id:"en-base-1", lang:"en", title:"Đề nền tảng số 1 (tuần 1, 2)", minutes:20, need:14,
  desc:"Nghe 5 câu · Đọc 5 câu · Ngữ pháp 8 câu · Viết 4 câu · Nói 3 câu",
  steps:[
    {type:"drill", name:"Nghe", intro:"Nghe tối đa 2 lần.", head:{audio:[
      {who:"W", t:"Hello, Moon Café. Can I help you?"},
      {who:"M", t:"Hi. Can I book a table for four people on Saturday?"},
      {who:"W", t:"Of course. What time?"},
      {who:"M", t:"At seven in the evening. My name is David Brown."},
      {who:"W", t:"OK. There's a free table near the window. Is that OK?"},
      {who:"M", t:"Great, thank you. Can I pay by card?"},
      {who:"W", t:"Yes, you can."}
    ], max:2}, items:[
      {type:"type", q:"Number of people: ______", ans:["4","four"], why:"a table for four people"},
      {type:"mcq", q:"Which day?", o:["Saturday","Sunday","Friday","Monday"], a:0, why:"on Saturday"},
      {type:"type", q:"Time: ______ p.m.", ans:["7","seven"], why:"At seven in the evening."},
      {type:"type", q:"Surname: ______", ans:["brown"], why:"David Brown"},
      {type:"mcq", q:"Where is the table?", o:["Near the window","Near the bar","Outside","Upstairs"], a:0, why:"near the window"}
    ]},
    {type:"drill", name:"Đọc", intro:"Đọc đoạn văn rồi trả lời.", head:{title:"Our new bar", minutes:6, passage:[
      "Last month, my team opened a new bar on the third floor of an old building. It is smaller than our first bar, but it is more comfortable. There are twelve tables and a long counter.",
      "We usually open at five in the afternoon and close at midnight. The bar is very busy on Friday and Saturday nights. Next month, we are going to add a small food menu."
    ]}, items:[
      {type:"mcq", q:"The new bar opened last year.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Last month."},
      {type:"mcq", q:"The new bar is bigger than the first bar.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"smaller than our first bar"},
      {type:"type", q:"How many tables are there? (NUMBER)", ans:["12","twelve"], why:"twelve tables"},
      {type:"mcq", q:"When does the bar close?", o:["At midnight","At five","At ten","At eleven"], a:0, why:"close at midnight"},
      {type:"mcq", q:"What are they going to add?", o:["A small food menu","More tables","A second floor","Live music"], a:0, why:"add a small food menu"}
    ]},
    {type:"drill", name:"Ngữ pháp", intro:"8 câu tổng hợp tuần 1, 2.", items:[
      {type:"mcq", q:"She ___ a manager.", o:["is","are","am"], a:0, why:"She is."},
      {type:"mcq", q:"He ___ work at nine every day.", o:["starts","start","starting"], a:0, why:"He + V-s."},
      {type:"type", q:"Yesterday I ___ (go) to the market.", ans:["went"], why:"go → went."},
      {type:"mcq", q:"There ___ some glasses on the table.", o:["are","is","has"], a:0, why:"số nhiều: are."},
      {type:"mcq", q:"How ___ sugar do you want?", o:["much","many","lot"], a:0, why:"sugar không đếm được."},
      {type:"type", q:"I ___ speak Korean. (không thể)", ans:["can't","cannot"], why:"can't."},
      {type:"mcq", q:"This chair is ___ than that one.", o:["more comfortable","comfortabler","most comfortable"], a:0, why:"more ... than."},
      {type:"correct", q:"She works very careful.", ans:["She works very carefully"], why:"Trạng từ: carefully."}
    ]},
    {type:"write", name:"Viết", title:"Quán tôi thích", prompt:"Viết 4 câu về một quán KC thích: ở đâu, có gì, so sánh với quán khác, kế hoạch lần tới.", min:30,
      bank:[["There is","có"],["It is ... than","nó ... hơn"],["delicious","ngon"],["I'm going to","tôi định"],["usually","thường"]],
      frames:["My favourite café is in ______.","There are ______.","It is ______er than ______.","Next week, I'm going to ______."],
      need:[["\\bthan\\b","Có so sánh hơn"],["\\b(there is|there are|there's)\\b","Có There is hoặc There are"]],
      checklist:["Có 4 câu","Có There is, There are","Có so sánh hơn","Có going to"],
      model:"My favourite café is in District 3. There are many plants and old records. It is quieter than the cafés near my office. Next week, I'm going to take my team there."},
    {type:"speak", name:"Nói", intro:"Trả lời mỗi câu 2 đến 3 câu, ghi âm và nghe lại.", items:[
      {q:"What do you do and where do you work?", model:"I'm a manager at a marketing company. I work in District 1 in Ho Chi Minh City."},
      {q:"What did you do last weekend?", model:"Last weekend I visited my parents. We cooked dinner together and watched a film."},
      {q:"What are you going to do next month?", model:"Next month I'm going to open a new bar with my team. I'm very excited."}
    ]}
  ]
},
{
  id:"zh-base-1", lang:"zh", title:"Đề HSK1 nền tảng số 1 (tuần 1, 2)", minutes:15, need:14,
  desc:"Nghe · Đọc · Viết chữ · Nói",
  steps:[
    {type:"drill", name:"Nghe", intro:"Nghe và chọn đúng.", items:[
      {type:"mcq", q:"Nghe và chọn nghĩa đúng", say:"你叫什么名字？", o:["Bạn tên gì?","Bạn bao nhiêu tuổi?","Bạn khỏe không?","Bạn là người nước nào?"], a:0, why:"你叫什么名字？"},
      {type:"mcq", q:"Nghe và chọn số đúng", say:"三十五", o:["35","53","15","305"], a:0, why:"三十五."},
      {type:"mcq", q:"Nghe: nhà người nói có mấy người?", say:"我家有四口人。", o:["4","3","5","10"], a:0, why:"四口人."},
      {type:"mcq", q:"Nghe và chọn câu đúng", say:"她是我朋友。", o:["<span class='zh'>她是我朋友。</span>","<span class='zh'>他是我朋友。</span>","<span class='zh'>她不是我朋友。</span>","<span class='zh'>我是她朋友。</span>"], a:0, why:"她是我朋友。"},
      {type:"mcq", q:"Nghe và chọn pinyin đúng", say:"中国", o:["Zhōngguó","Zhòngguó","Zhōngguǒ","Zōngguó"], a:0, why:"Zhōngguó."}
    ]},
    {type:"drill", name:"Đọc", intro:"Đọc và chọn đúng.", items:[
      {type:"mcq", q:"<span class='zh'>我不是中国人。</span> nghĩa là:", o:["Tôi không phải người Trung Quốc.","Tôi là người Trung Quốc.","Bạn là người Trung Quốc phải không?","Anh ấy không phải người Trung Quốc."], a:0, why:"不是: không phải."},
      {type:"mcq", q:"Chọn từ đúng: 我___中文名字。(Tôi không có tên tiếng Trung)", o:["<span class='zh'>没有</span>","<span class='zh'>不有</span>","<span class='zh'>不是</span>","<span class='zh'>很</span>"], a:0, why:"没有."},
      {type:"mcq", q:"Chọn câu hỏi tuổi người lớn:", o:["<span class='zh'>你多大？</span>","<span class='zh'>你几岁？</span>","<span class='zh'>你是多大？</span>","<span class='zh'>你大吗？</span>"], a:0, why:"你多大？"},
      {type:"order", q:"Sắp xếp: Chúng tôi cũng rất khỏe.", words:["我","们","也","很","好"], ans:["我们也很好"], zh:true, why:"我们也很好。"},
      {type:"pinyin", q:"Viết pinyin của: <span class='zh big'>朋友</span>", ans:["peng2you5","peng2you"], show:"péngyou"}
    ]},
    {type:"drill", name:"Viết chữ", intro:"Viết không có chữ mờ.", items:[
      {type:"hanzi", q:"Viết: <b>tôi</b>", chars:"我", outline:false},
      {type:"hanzi", q:"Viết: <b>nhà</b>", chars:"家", outline:false},
      {type:"hanzi", q:"Viết: <b>tên</b>", chars:"名字", outline:false}
    ]},
    {type:"speak", name:"Nói", lang:"zh", intro:"Tự giới thiệu 30 giây, ghi âm và nghe lại.", items:[
      {q:"Tự giới thiệu: tên, quốc tịch, tuổi, gia đình", model:"你好！我叫金文。我是越南人。我三十岁。我家有四口人。"}
    ]}
  ]
},
{
  id:"ko-base-1", lang:"ko", title:"Đề tiếng Hàn nền tảng số 1 (tuần 1, 2)", minutes:15, need:14,
  desc:"Chữ Hangul · Nghe · Đọc · Viết chữ · Nói",
  steps:[
    {type:"drill", name:"Chữ Hangul", intro:"Chọn cách đọc đúng.", items:[
      {type:"mcq", q:"<span class='ko big'>밥</span> đọc là:", o:["bap","bam","pab","bak"], a:0, why:"ㅂ cuối đọc p."},
      {type:"mcq", q:"<span class='ko big'>ㄱ + ㅗ + ㅇ</span> = ?", o:["<span class='ko'>공</span>","<span class='ko'>강</span>","<span class='ko'>곰</span>","<span class='ko'>곡</span>"], a:0, why:"공."},
      {type:"mcq", q:"Nghe và chọn âm đúng", say:"카", o:["<span class='ko'>카</span>","<span class='ko'>가</span>","<span class='ko'>까</span>"], a:0, why:"카: bật hơi."},
      {type:"mcq", q:"<span class='ko big'>입니다</span> đọc gần như:", o:["im-ni-đa","ip-ni-đa","in-ni-đa","i-ni-đa"], a:0, why:"ㅂ trước ㄴ đọc ㅁ."}
    ]},
    {type:"drill", name:"Nghe", intro:"Nghe và chọn đúng.", items:[
      {type:"mcq", q:"Nghe: người này làm nghề gì?", say:"저는 회사원입니다.", o:["Nhân viên công ty","Học sinh","Giáo viên","Bác sĩ"], a:0, why:"회사원."},
      {type:"mcq", q:"Nghe và chọn nghĩa đúng", say:"처음 뵙겠습니다.", o:["Lần đầu được gặp.","Tạm biệt.","Cảm ơn.","Xin lỗi."], a:0, why:"처음 뵙겠습니다."},
      {type:"mcq", q:"Nghe: cái này là gì?", say:"이것은 사전이 아닙니다. 책입니다.", o:["Quyển sách","Từ điển","Quyển vở","Cái cặp"], a:0, why:"책입니다."}
    ]},
    {type:"drill", name:"Đọc", intro:"Chọn đáp án đúng.", items:[
      {type:"mcq", q:"<span class='ko'>저___ 베트남 사람입니다.</span>", o:["<span class='ko'>는</span>","<span class='ko'>은</span>","<span class='ko'>이</span>","<span class='ko'>가</span>"], a:0, why:"저는."},
      {type:"mcq", q:"<span class='ko'>사전___ 아닙니다.</span>", o:["<span class='ko'>이</span>","<span class='ko'>가</span>","<span class='ko'>는</span>","<span class='ko'>을</span>"], a:0, why:"사전 có patchim: 이."},
      {type:"mcq", q:"Khách ra về, nhân viên nói:", o:["<span class='ko'>안녕히 가세요.</span>","<span class='ko'>안녕히 계세요.</span>","<span class='ko'>처음 뵙겠습니다.</span>","<span class='ko'>반갑습니다.</span>"], a:0, why:"Người ở lại nói 가세요."},
      {type:"order", q:"Sắp xếp: Đây là sách của ai?", words:["이것은","누구의","책입니까?"], ans:["이것은 누구의 책입니까?"], why:"이것은 누구의 책입니까?"}
    ]},
    {type:"drill", name:"Viết chữ", intro:"Viết không có chữ mờ.", items:[
      {type:"kowrite", q:"Viết chữ <b class='ko'>한</b>", chars:"한", outline:false},
      {type:"kowrite", q:"Viết chữ <b class='ko'>국</b>", chars:"국", outline:false},
      {type:"kowrite", q:"Viết chữ <b class='ko'>책</b>", chars:"책", outline:false}
    ]},
    {type:"speak", name:"Nói", lang:"ko", intro:"Tự giới thiệu, ghi âm và nghe lại.", items:[
      {q:"Tự giới thiệu: chào, tên, quốc tịch, nghề nghiệp", model:"안녕하세요? 처음 뵙겠습니다. 저는 화입니다. 베트남 사람입니다. 회사원입니다. 반갑습니다."}
    ]}
  ]
},
{
  id:"ielts-1", lang:"en", title:"Đề IELTS rút gọn số 1 (trung cấp)", minutes:30, need:60,
  desc:"Nghe 6 câu · Đọc 6 câu · Viết 120 từ · Nói Part 1, 2, 3",
  steps:[
    {type:"drill", name:"Listening", intro:"Section 1: điền thông tin. Nghe tối đa 2 lần như bài thi thật được nghe 1 lần, nên cố gắng ngay từ lượt đầu.", head:{audio:[
      {who:"W", t:"Good morning, Riverside Events. How can I help you?"},
      {who:"M", t:"Hi, I'd like to book a room for a company dinner on the fourteenth of March."},
      {who:"W", t:"Certainly. How many guests are you expecting?"},
      {who:"M", t:"About forty five."},
      {who:"W", t:"Then our Garden Room would be ideal. It holds up to fifty people, and it costs nine hundred dollars for the evening."},
      {who:"W", t:"Could I take your surname, please?"},
      {who:"M", t:"Yes, it's Thornton. T, H, O, R, N, T, O, N."},
      {who:"W", t:"Thank you. And would you like vegetarian meals?"},
      {who:"M", t:"Yes, please, for about ten people."}
    ], max:2}, items:[
      {type:"type", q:"Date of dinner: ______ March", ans:["14","14th","fourteenth","the 14th","the fourteenth"], why:"on the fourteenth of March."},
      {type:"type", q:"Number of guests: about ______", ans:["45","forty five"], why:"About forty five."},
      {type:"type", q:"Room: the ______ Room", ans:["garden"], why:"our Garden Room."},
      {type:"type", q:"Price: $ ______", ans:["900","nine hundred"], why:"nine hundred dollars."},
      {type:"type", q:"Surname: ______", ans:["thornton"], why:"T, H, O, R, N, T, O, N."},
      {type:"type", q:"Vegetarian meals for: ______ people", ans:["10","ten","about 10","about ten"], why:"for about ten people."}
    ]},
    {type:"drill", name:"Reading", intro:"10 phút cho 1 đoạn và 6 câu hỏi.", head:{title:"Working from home: a lasting change?", minutes:10, passage:[
      "Since 2020, the number of people who work from home at least one day a week has been growing in most developed economies. For many employees, the main attraction is time: a worker who used to commute for an hour each way has gained around ten hours a week.",
      "Employers' opinions have been more divided. Several surveys have found that productivity has remained stable or even improved for tasks that require concentration. However, managers have reported that training new staff has become harder, because junior employees learn a great deal simply by watching experienced colleagues.",
      "City centres have also felt the effects. Office occupancy in some business districts has fallen significantly, and a number of cafés and restaurants that depended on lunchtime customers have closed. Some local governments have been converting empty offices into housing, although the process is expensive and slow."
    ]}, items:[
      {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: Working from home has become less common since 2020.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Đoạn 1: has been growing."},
      {type:"type", q:"How many hours a week can a worker with a one hour commute each way gain? (NUMBER)", ans:["10","ten","around 10","around ten"], why:"has gained around ten hours a week."},
      {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: Productivity has fallen for tasks that require concentration.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Đoạn 2: remained stable or even improved."},
      {type:"mcq", q:"Why has training new staff become harder?", o:["Junior staff cannot easily watch experienced colleagues","Managers have less time","Training courses are more expensive","Junior staff prefer working alone"], a:0, why:"junior employees learn a great deal simply by watching experienced colleagues."},
      {type:"mcq", q:"TRUE, FALSE or NOT GIVEN: All restaurants in business districts have closed.", o:["TRUE","FALSE","NOT GIVEN"], a:1, why:"Chỉ a number of cafés and restaurants, không phải tất cả."},
      {type:"type", q:"What have some local governments been converting empty offices into? (ONE WORD)", ans:["housing"], why:"converting empty offices into housing."}
    ]},
    {type:"write", name:"Writing", title:"Task 2 rút gọn: một đoạn thân bài", prompt:"<i>Some people believe that employees should be allowed to work from home whenever they want. To what extent do you agree or disagree?</i><br>Viết <b>một đoạn thân bài</b> khoảng 120 từ: câu chủ đề, giải thích, ví dụ, câu kết đoạn.", min:110,
      checklist:["Câu chủ đề nêu rõ quan điểm của đoạn","Có giải thích vì sao","Có ví dụ cụ thể","Dùng thì hoàn thành ít nhất 1 lần một cách tự nhiên","Có câu kết đoạn nối về đề bài"],
      model:"One major advantage of flexible remote work is that it allows employees to use their time more productively. Commuting in large cities often takes more than an hour a day, and this time can instead be spent on focused work or on rest. For example, many companies that have introduced flexible arrangements since 2020 have reported stable or even higher productivity, particularly for tasks that require deep concentration. In addition, staff who can organise their own schedules tend to feel more trusted, which has a positive effect on motivation. However, this freedom works best when clear goals and regular progress reviews are in place. Therefore, I believe employees should have this option, provided that their performance is measured by results."
    },
    {type:"speak", name:"Speaking", intro:"Part 1 trả lời 2 đến 3 câu. Part 2 có 1 phút chuẩn bị rồi nói tới 2 phút. Part 3 trả lời dài, có lý do và ví dụ.", items:[
      {q:"Part 1 · Do you prefer working at home or in an office?", model:"I'd say I prefer the office, mainly because my job involves managing people on the floor. That said, I've been doing more paperwork at home recently, and it helps me concentrate."},
      {q:"Part 1 · How has your daily routine changed recently?", model:"Quite a lot, actually. I've been getting up earlier so that I can study English before work, and I've started to plan my day the night before."},
      {q:"Part 2 · Describe a skill you have been learning recently. You should say: what it is, how you have been learning it, why you decided to learn it, and explain how you feel about your progress.", prep:60, model:"I'd like to talk about Chinese, which I've been learning for a few months now. I've been studying with a textbook and a small website I use every day, and I practise writing characters with a pen on my tablet. I decided to learn it because we have more and more partners from China, and I want to talk to them directly. Honestly, progress has been slow, but I've noticed that I can now introduce myself and follow simple conversations, so I feel quite motivated."},
      {q:"Part 3 · Why do you think adults often find it difficult to learn new skills?", model:"I think the main reason is time. Most adults have been working full time for years, so they rarely have long periods to practise. Another reason is fear of making mistakes; children don't mind looking silly, but adults often do. That's why short daily practice tends to work better for adults than occasional long sessions."}
    ]}
  ]
},
{
  id:"hsk-1", lang:"zh", title:"Đề HSK rút gọn số 1 (trung cấp)", minutes:15, need:60,
  desc:"Nghe · Đọc · Viết chữ · Nói 1 phút",
  steps:[
    {type:"drill", name:"Nghe", intro:"Mỗi câu nghe tối đa 2 lần.", items:[
      {type:"mcq", q:"Nghe và chọn nghĩa đúng", say:"我跟你开玩笑呢，别生气。", o:["Tôi đùa với bạn thôi, đừng giận","Tôi giận bạn rồi","Bạn đừng nói đùa nữa","Tôi muốn làm quen với bạn"], a:0, why:"开玩笑 nói đùa, 别生气 đừng giận."},
      {type:"mcq", q:"Nghe và chọn nghĩa đúng", say:"他的性格不太好。", o:["Tính cách anh ấy không tốt lắm","Anh ấy không thích nói đùa","Anh ấy chưa tự giới thiệu","Anh ấy rất cởi mở"], a:0, why:"性格 tính cách, 不太好 không tốt lắm."},
      {type:"mcq", q:"Nghe và chọn chữ đúng", say:"自我介绍", o:["<span class='zh'>自我介绍</span>","<span class='zh'>自己学习</span>","<span class='zh'>介绍朋友</span>","<span class='zh'>开玩笑</span>"], a:0, why:"zìwǒ jièshào."}
    ]},
    {type:"drill", name:"Đọc", intro:"Chọn từ đúng điền vào chỗ trống.", items:[
      {type:"mcq", q:"<span class='zh'>这个菜看起来很普通，味道___很好。</span>", o:["<span class='zh'>却</span>","<span class='zh'>别</span>","<span class='zh'>也是</span>","<span class='zh'>不</span>"], a:0, why:"Trái với mong đợi: 却."},
      {type:"mcq", q:"<span class='zh'>你___生我的气，我不是故意的。</span>", o:["<span class='zh'>别</span>","<span class='zh'>却</span>","<span class='zh'>很</span>","<span class='zh'>的</span>"], a:0, why:"别 + động từ: đừng."},
      {type:"mcq", q:"<span class='zh'>我们第一次见面，先做个___吧。</span>", o:["<span class='zh'>自我介绍</span>","<span class='zh'>性格</span>","<span class='zh'>玩笑</span>","<span class='zh'>生气</span>"], a:0, why:"做个自我介绍: tự giới thiệu."}
    ]},
    {type:"drill", name:"Viết", intro:"Viết chữ không có chữ mờ, và sắp xếp câu.", items:[
      {type:"hanzi", q:"Viết: <b>tính cách</b>", chars:"性格"},
      {type:"hanzi", q:"Viết: <b>cười</b>", chars:"笑"},
      {type:"order", q:"Sắp xếp thành câu", words:["他","还在","生","老板","的气"], ans:["他还在生老板的气"], zh:true, why:"生 + người + 的气."}
    ]},
    {type:"speak", name:"Nói", lang:"zh", intro:"Nói liền 1 phút, ghi âm và nghe lại.", items:[
      {q:"请你介绍一下你的性格。(Hãy giới thiệu tính cách của bạn)", prep:30, model:"我的性格比较开朗，喜欢交朋友，也爱开玩笑。工作的时候我很认真，可是下班以后我很轻松。"}
    ]}
  ]
}
];
