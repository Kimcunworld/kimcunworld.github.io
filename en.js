// Tiếng Anh · lộ trình Beginner lên IELTS · đối chiếu Essential Grammar in Use
window.EN_PLAN = [
  {day:1, book:"Tuần 1 · Nền tảng", title:"Động từ to be · Âm /iː/ và /ɪ/"},
  {day:2, book:"Tuần 1 · Nền tảng", title:"Hiện tại đơn (khẳng định) · Đọc đuôi s, es"},
  {day:3, book:"Tuần 1 · Nền tảng", title:"Hiện tại đơn (phủ định, câu hỏi) · Trọng âm"},
  {day:4, book:"Tuần 1 · Nền tảng", title:"Hiện tại tiếp diễn · Âm /æ/ và /e/"},
  {day:5, book:"Tuần 1 · Nền tảng", title:"Quá khứ đơn: was, were, động từ có quy tắc"},
  {day:6, book:"Tuần 1 · Nền tảng", title:"Quá khứ đơn: động từ bất quy tắc"},
  {day:7, book:"Tuần 1 · Nền tảng", title:"Ôn tập tuần 1 · Câu hỏi Wh"},
  {day:8, book:"Tuần 2", title:"There is, there are · a, an, some, any"},
  {day:9, book:"Tuần 2", title:"Danh từ đếm được và không đếm được · How much, How many"},
  {day:10, book:"Tuần 2", title:"Can, can't: khả năng và lời đề nghị"},
  {day:11, book:"Tuần 2", title:"Tương lai: going to và will"},
  {day:12, book:"Tuần 2", title:"Tính từ và trạng từ"},
  {day:13, book:"Tuần 2", title:"So sánh hơn"},
  {day:14, book:"Tuần 2", title:"Ôn tập tuần 2"},
  {day:15, book:"Tuần 3", title:"So sánh nhất"},
  {day:16, book:"Tuần 3", title:"Giới từ thời gian: in, on, at"},
  {day:17, book:"Tuần 3", title:"Giới từ nơi chốn"},
  {day:18, book:"Tuần 3", title:"Sở hữu: my, your, 's"},
  {day:19, book:"Tuần 3", title:"Đại từ tân ngữ: me, him, her, them"},
  {day:20, book:"Tuần 3", title:"like, love + Ving · want to"},
  {day:21, book:"Tuần 3", title:"Ôn tập tuần 3"},
  {day:22, book:"Tuần 4", title:"Hiện tại hoàn thành: ever, never"},
  {day:23, book:"Tuần 4", title:"Hiện tại hoàn thành hay quá khứ đơn"},
  {day:24, book:"Tuần 4", title:"should, must, have to"},
  {day:25, book:"Tuần 4", title:"Câu điều kiện loại 1"},
  {day:26, book:"Tuần 4", title:"Từ nối: and, but, because, so"},
  {day:27, book:"Tuần 4", title:"Làm quen IELTS: mô tả xu hướng"},
  {day:28, book:"Tuần 4", title:"Làm quen IELTS: Speaking Part 1"},
  {day:29, book:"Tuần 4", title:"Ôn tập tổng hợp"},
  {day:30, book:"Kiểm tra", title:"Kiểm tra lại toàn diện"}
];

const W=(w,ipa,vi,ex,exVi)=>({id:w.replace(/\s+/g,"-"),w,ipa,vi,ex,exVi});
const GAME={type:"game",name:"Trò chơi nhanh",intro:"Ghép từ với nghĩa nhanh nhất có thể.",pairs:"vocab"};
const VOCAB_STEPS=[{type:"vocab",name:"Từ vựng",intro:"6 từ hôm nay. Bấm loa nghe, đọc theo 2 lần."},{type:"drill",name:"Luyện từ vựng",auto:"vocab",intro:"Nhìn nghĩa, gõ lại từ tiếng Anh. Có gợi ý chữ cái đầu."}];

window.EN_LESSONS = [
{
  day:1, title:"Động từ to be · Âm /iː/ và /ɪ/", book:"Tuần 1 · Nền tảng",
  vocab:[W("job","/dʒɒb/","công việc","What's your job?","Công việc của bạn là gì?"),W("manager","/ˈmænɪdʒə(r)/","người quản lý","I'm a manager.","Tôi là quản lý."),W("staff","/stɑːf/","nhân viên (cả đội)","Our staff are friendly.","Nhân viên của chúng tôi thân thiện."),W("customer","/ˈkʌstəmə(r)/","khách hàng","The customer is happy.","Khách hàng hài lòng."),W("busy","/ˈbɪzi/","bận","We are busy at weekends.","Chúng tôi bận vào cuối tuần."),W("friendly","/ˈfrendli/","thân thiện","She is very friendly.","Cô ấy rất thân thiện.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Động từ to be: am, is, are",blocks:[
      {h:"1. To be dùng để làm gì?",p:["Nói ai đó <b>là</b> gì, <b>ở</b> đâu, <b>như thế nào</b>: <i>I am a manager.</i> (Tôi là quản lý.)","<b>I</b> đi với <b>am</b> · <b>He, She, It</b> đi với <b>is</b> · <b>You, We, They</b> đi với <b>are</b>.","Khi nói thường viết tắt: I'm, he's, she's, it's, you're, we're, they're."]},
      {h:"2. Phủ định và câu hỏi",p:["Phủ định thêm <b>not</b> sau to be: I'm not, he isn't, they aren't.","Câu hỏi đưa to be lên đầu: <i>Are you busy?</i> Trả lời: <i>Yes, I am.</i> hoặc <i>No, I'm not.</i>"]},
      {table:{head:["Chủ ngữ","Khẳng định","Phủ định","Câu hỏi"],rows:[["I","I am","I am not","Am I ...?"],["He, She, It","is","is not (isn't)","Is he ...?"],["You, We, They","are","are not (aren't)","Are you ...?"]]}},
      {ex:[{t:"I'm a manager at a café.",vi:"Tôi là quản lý ở một quán cà phê."},{t:"She isn't busy today.",vi:"Hôm nay cô ấy không bận."},{t:"Are your staff friendly?",vi:"Nhân viên của bạn có thân thiện không?"}]},
      {trap:[["I busy today.","I am busy today.","Tiếng Việt không cần chữ “là” trước tính từ, nhưng tiếng Anh bắt buộc có to be."],["She are a manager.","She is a manager.","He, She, It luôn đi với is."]]},
      {tip:"<b>Phát âm hôm nay:</b> /iː/ trong <i>she, three, tea</i> kéo dài, môi kéo sang hai bên. /ɪ/ trong <i>is, it, busy</i> ngắn và thả lỏng."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"I ___ a manager.",o:["am","is","are"],a:0,why:"I đi với am."},
      {type:"mcq",q:"My staff ___ very friendly.",o:["are","is","am"],a:0,why:"staff (cả đội) thường đi với are."},
      {type:"type",q:"She ___ (be) busy today.",ans:["is"],why:"She đi với is."},
      {type:"type",q:"We ___ (be) at the café now.",ans:["are"],why:"We đi với are."},
      {type:"type",q:"Viết phủ định: He is a customer.<br>He ___ a customer.",ans:["is not"],why:"is not, viết tắt isn't."},
      {type:"order",q:"Sắp xếp thành câu hỏi",words:["Are","you","busy","today?"],ans:["Are you busy today?"],why:"Câu hỏi: to be đứng đầu."},
      {type:"correct",q:"I very busy at weekends.",ans:["I am very busy at weekends"],why:"Thiếu am."},
      {type:"mcq",q:"“Are you a manager?” Trả lời phủ định đúng:",o:["No, I'm not.","No, I amn't.","No, I not.","No, I isn't."],a:0,why:"No, I'm not."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"Hi, I'm Mai."},{t:"I'm a manager at a small café."},{t:"My staff are young and friendly."},{t:"We are very busy at weekends, but we aren't busy on Mondays."}],max:3},items:[
      {type:"mcq",q:"What is Mai's job?",o:["A manager","A customer","A teacher","A cook"],a:0,why:"I'm a manager."},
      {type:"mcq",q:"What are her staff like?",o:["Young and friendly","Old and busy","Quiet","Tired"],a:0,why:"young and friendly"},
      {type:"mcq",q:"When is the café NOT busy?",o:["On Mondays","At weekends","Every day","In the evening"],a:0,why:"we aren't busy on Mondays"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"My staff are young and friendly.",ans:["My staff are young and friendly"],why:"My staff are young and friendly."}
    ]},
    {type:"write",name:"Viết",title:"Giới thiệu bản thân",prompt:"Viết 3 câu giới thiệu bản thân: tên, công việc, nơi làm việc hoặc tính cách. Dùng am, is, are.",min:15,
      bank:[["My name is","tên tôi là"],["I am a","tôi là một"],["at","ở, tại"],["my job is","công việc của tôi"],["busy","bận"],["friendly","thân thiện"],["manager","quản lý"]],
      frames:["My name is ______.","I am a ______ at ______.","My job is ______, and my staff are ______."],
      need:[["\\b(am|is|are)\\b","Có dùng am, is hoặc are"]],
      checklist:["Có 3 câu","Mỗi câu có am, is hoặc are","Viết hoa chữ đầu câu và tên riêng","Có dấu chấm cuối câu"],
      model:"My name is Kim. I am a manager at a marketing agency. My job is busy but interesting, and my staff are very friendly."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm câu trả lời của KC.",items:[{q:"What's your name and what do you do?",model:"My name is Kim. I'm a manager at a marketing agency in Ho Chi Minh City."},{q:"Are you busy at work?",model:"Yes, I am. I'm very busy on weekdays, but I'm not busy on Sundays."}]},
    GAME
  ]
},
{
  day:2, title:"Hiện tại đơn (khẳng định) · Đọc đuôi s, es", book:"Tuần 1 · Nền tảng",
  vocab:[W("open","/ˈəʊpən/","mở cửa","The café opens at seven.","Quán mở cửa lúc bảy giờ."),W("close","/kləʊz/","đóng cửa","The shop closes at ten.","Cửa hàng đóng cửa lúc mười giờ."),W("start","/stɑːt/","bắt đầu","I start work at nine.","Tôi bắt đầu làm việc lúc chín giờ."),W("finish","/ˈfɪnɪʃ/","kết thúc","She finishes at six.","Cô ấy xong việc lúc sáu giờ."),W("usually","/ˈjuːʒuəli/","thường thường","I usually drink coffee.","Tôi thường uống cà phê."),W("every day","/ˈevri deɪ/","mỗi ngày","We work every day.","Chúng tôi làm việc mỗi ngày.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Hiện tại đơn: thói quen và sự thật",blocks:[
      {h:"1. Khi nào dùng?",p:["Nói về <b>thói quen</b>, việc lặp lại: <i>I start work at nine.</i>","Nói về <b>sự thật</b>, lịch cố định: <i>The café opens at seven.</i>","Hay đi với: every day, usually, always, often, on Mondays."]},
      {h:"2. Cách chia",p:["<b>I, You, We, They</b> + động từ nguyên mẫu: <i>I work.</i>","<b>He, She, It</b> + động từ thêm <b>s</b>: <i>She works.</i>","Thêm <b>es</b> sau o, ch, sh, s, x: go thành goes, watch thành watches, finish thành finishes.","Phụ âm + y đổi thành <b>ies</b>: study thành studies."]},
      {table:{head:["Đuôi","Đọc là","Ví dụ"],rows:[["Sau p, t, k, f","/s/","works, starts"],["Sau s, ch, sh, x","/ɪz/","closes, finishes"],["Các âm còn lại","/z/","opens, plays"]]}},
      {ex:[{t:"Our café opens at seven every morning.",vi:"Quán chúng tôi mở cửa lúc bảy giờ mỗi sáng."},{t:"My manager finishes work at six.",vi:"Quản lý của tôi xong việc lúc sáu giờ."},{t:"I usually start work at eight.",vi:"Tôi thường bắt đầu làm việc lúc tám giờ."}]},
      {trap:[["He go to work by bus.","He goes to work by bus.","He, She, It phải thêm s hoặc es."],["She studys English.","She studies English.","Phụ âm + y: đổi y thành ies."]]}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",items:[
      {type:"mcq",q:"The café ___ at 7 a.m.",o:["opens","open","opening"],a:0,why:"The café = it: thêm s."},
      {type:"type",q:"She ___ (start) work at 8.",ans:["starts"],why:"She + starts."},
      {type:"type",q:"He ___ (finish) at 6 p.m.",ans:["finishes"],why:"finish tận cùng sh: thêm es."},
      {type:"type",q:"My sister ___ (study) English every day.",ans:["studies"],why:"study: đổi y thành ies."},
      {type:"mcq",q:"We usually ___ coffee in the morning.",o:["drink","drinks","drinking"],a:0,why:"We + động từ nguyên mẫu."},
      {type:"mcq",q:"Đuôi s trong “works” đọc là:",o:["/s/","/z/","/ɪz/"],a:0,why:"work tận cùng âm /k/: đọc /s/."},
      {type:"mcq",q:"Đuôi es trong “closes” đọc là:",o:["/ɪz/","/s/","/z/"],a:0,why:"close tận cùng âm /z/: đọc /ɪz/."},
      {type:"correct",q:"He go to work by bus.",ans:["He goes to work by bus"],why:"He + goes."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",head:{audio:[{t:"Our café opens at seven every morning."},{t:"I usually start work at eight."},{t:"My manager finishes at six, and the café closes at ten."}],max:3},items:[
      {type:"mcq",q:"When does the café open?",o:["At seven","At eight","At six","At ten"],a:0,why:"opens at seven"},
      {type:"type",q:"The speaker starts work at ___.",ans:["8","eight"],why:"start work at eight"},
      {type:"mcq",q:"When does the café close?",o:["At ten","At six","At seven","At eight"],a:0,why:"the café closes at ten"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"I usually start work at eight.",ans:["I usually start work at eight","I usually start work at 8"],why:"I usually start work at eight."}
    ]},
    {type:"write",name:"Viết",title:"Một ngày làm việc của tôi",prompt:"Viết 3 câu về giờ giấc một ngày làm việc của KC.",min:18,
      bank:[["get up","thức dậy"],["start","bắt đầu"],["finish","kết thúc"],["opens","mở cửa"],["closes","đóng cửa"],["usually","thường"],["every day","mỗi ngày"]],
      frames:["I usually get up at ___.","I start work at ___ and finish at ___.","My office opens at ___ and closes at ___."],
      need:[["\\b(opens|closes|starts|finishes|works|goes)\\b","Có động từ thêm s hoặc es với he, she, it"]],
      checklist:["Có 3 câu","Đúng thì hiện tại đơn","He, She, It có thêm s","Có giờ giấc cụ thể"],
      model:"I usually get up at seven. I start work at nine and finish at six. My office opens at eight and closes at seven every day."},
    {type:"speak",name:"Nói",intro:"Nói đuổi theo mẫu rồi ghi âm.",items:[{q:"What time do you usually start work?",model:"I usually start work at nine o'clock, but on busy days I start at eight."},{q:"What does your company do?",model:"My company helps other businesses with marketing."}]},
    GAME
  ]
},
{
  day:3, title:"Hiện tại đơn (phủ định, câu hỏi) · Trọng âm", book:"Tuần 1 · Nền tảng",
  vocab:[W("drink","/drɪŋk/","uống, đồ uống","I drink coffee every day.","Tôi uống cà phê mỗi ngày."),W("order","/ˈɔːdə(r)/","gọi món","Can I order now?","Tôi gọi món bây giờ được không?"),W("menu","/ˈmenjuː/","thực đơn","Can I see the menu?","Cho tôi xem thực đơn được không?"),W("price","/praɪs/","giá","The price is good.","Giá tốt."),W("cheap","/tʃiːp/","rẻ","Street food is cheap.","Đồ ăn đường phố rẻ."),W("expensive","/ɪkˈspensɪv/","đắt","This bar is expensive.","Quán bar này đắt.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Phủ định và câu hỏi với do, does",blocks:[
      {h:"1. Phủ định",p:["I, You, We, They + <b>don't</b> + động từ nguyên mẫu: <i>I don't drink milk.</i>","He, She, It + <b>doesn't</b> + động từ nguyên mẫu: <i>She doesn't like tea.</i> (không thêm s nữa)"]},
      {h:"2. Câu hỏi",p:["<b>Do</b> + I, you, we, they + động từ? <i>Do you order online?</i>","<b>Does</b> + he, she, it + động từ? <i>Does the café open on Sundays?</i>","Trả lời ngắn: Yes, I do. No, she doesn't."]},
      {ex:[{t:"I don't drink milk.",vi:"Tôi không uống sữa."},{t:"Does she work here?",vi:"Cô ấy có làm ở đây không?"},{t:"Do you like the menu? Yes, I do.",vi:"Bạn có thích thực đơn không? Có."}]},
      {trap:[["He doesn't likes milk.","He doesn't like milk.","Sau doesn't dùng động từ nguyên mẫu."],["You like coffee?","Do you like coffee?","Câu hỏi cần do hoặc does ở đầu."]]},
      {tip:"<b>Trọng âm:</b> danh từ hai âm tiết thường nhấn âm đầu: <b>COF</b>fee, <b>WA</b>ter, <b>OR</b>der, <b>ME</b>nu. Ngoại lệ hay gặp: des<b>SERT</b>, ho<b>TEL</b>."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",items:[
      {type:"mcq",q:"I ___ like tea.",o:["don't","doesn't","not"],a:0,why:"I + don't."},
      {type:"mcq",q:"She ___ drink coffee.",o:["doesn't","don't","isn't"],a:0,why:"She + doesn't."},
      {type:"type",q:"___ you order online?",ans:["Do"],why:"you: dùng Do."},
      {type:"type",q:"___ the café open on Sundays?",ans:["Does"],why:"the café = it: dùng Does."},
      {type:"correct",q:"He doesn't likes milk.",ans:["He doesn't like milk"],why:"Sau doesn't là động từ nguyên mẫu."},
      {type:"order",q:"Sắp xếp thành câu hỏi",words:["Does","she","work","here?"],ans:["Does she work here?"],why:"Does + she + work?"},
      {type:"mcq",q:"“Do they like the menu?” Trả lời ngắn khẳng định:",o:["Yes, they do.","Yes, they like.","Yes, they does.","Yes, they are."],a:0,why:"Yes, they do."},
      {type:"mcq",q:"Từ nào nhấn âm thứ hai?",o:["dessert","coffee","water","order"],a:0,why:"des SERT là ngoại lệ."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",head:{audio:[{who:"W",t:"Hi, what would you like?"},{who:"M",t:"Can I see the menu, please?"},{who:"W",t:"Sure. The iced coffee is cheap, only thirty thousand dong."},{who:"M",t:"Great. I don't drink milk, so a black coffee, please."}],max:3},items:[
      {type:"mcq",q:"What does the man ask for first?",o:["The menu","The price","Some milk","The bill"],a:0,why:"Can I see the menu"},
      {type:"type",q:"The iced coffee costs ___ thousand dong.",ans:["30","thirty"],why:"thirty thousand dong"},
      {type:"mcq",q:"Why does he order a black coffee?",o:["He doesn't drink milk","It's cheap","It's hot","He likes sugar"],a:0,why:"I don't drink milk"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"I don't drink milk.",ans:["I don't drink milk"],why:"I don't drink milk."}
    ]},
    {type:"write",name:"Viết",title:"Sở thích ăn uống",prompt:"Viết 3 câu về đồ ăn, đồ uống KC thích và không thích.",min:18,
      bank:[["I like","tôi thích"],["I don't like","tôi không thích"],["cheap","rẻ"],["expensive","đắt"],["my favourite","yêu thích nhất"],["but","nhưng"]],
      frames:["I like ______, but I don't like ______.","My favourite café is ______. It isn't ______.","My friends usually drink ______."],
      need:[["\\b(don't|doesn't|do not|does not)\\b","Có câu phủ định với don't hoặc doesn't"]],
      checklist:["Có câu khẳng định và phủ định","Sau don't, doesn't là động từ nguyên mẫu","Viết hoa, có dấu chấm"],
      model:"I like black coffee, but I don't like milk tea. My favourite café is near my office. It isn't expensive, and the staff are friendly."},
    {type:"speak",name:"Nói",items:[{q:"Do you prefer coffee or tea?",model:"I prefer coffee. I don't drink tea very often."},{q:"Is food expensive in your city?",model:"Not really. Street food is cheap, but restaurants in the city centre are quite expensive."}],intro:"Nói đuổi theo mẫu rồi ghi âm."},
    GAME
  ]
},
{
  day:4, title:"Hiện tại tiếp diễn · Âm /æ/ và /e/", book:"Tuần 1 · Nền tảng",
  vocab:[W("wait","/weɪt/","chờ đợi","I'm waiting for a customer.","Tôi đang chờ một khách hàng."),W("prepare","/prɪˈpeə(r)/","chuẩn bị","The chef is preparing the food.","Bếp trưởng đang chuẩn bị đồ ăn."),W("clean","/kliːn/","lau dọn","They are cleaning the tables.","Họ đang lau bàn."),W("serve","/sɜːv/","phục vụ","We serve breakfast until ten.","Chúng tôi phục vụ bữa sáng đến mười giờ."),W("now","/naʊ/","bây giờ","I'm busy now.","Bây giờ tôi đang bận."),W("at the moment","/æt ðə ˈməʊmənt/","lúc này","She's working at the moment.","Lúc này cô ấy đang làm việc.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Hiện tại tiếp diễn: đang làm gì",blocks:[
      {h:"1. Cấu trúc",p:["am, is, are + <b>Ving</b>: <i>I am waiting.</i> <i>She is cleaning.</i> <i>They are serving.</i>","Dùng cho việc <b>đang xảy ra lúc nói</b>: now, at the moment, Look!, Listen!"]},
      {h:"2. Cách thêm ing",p:["Thường: work thành working.","Tận cùng e câm: bỏ e, make thành making, serve thành serving.","Một nguyên âm + một phụ âm ở cuối: gấp đôi phụ âm, run thành running, sit thành sitting."]},
      {table:{head:["Hiện tại đơn","Hiện tại tiếp diễn"],rows:[["Thói quen: She usually works at 9.","Lúc này: She is working now."],["Lịch cố định: The café opens at 5.","Đang diễn ra: We are opening the doors."]]}},
      {ex:[{t:"The staff are cleaning the tables.",vi:"Nhân viên đang lau bàn."},{t:"I'm waiting for my coffee.",vi:"Tôi đang đợi cà phê."},{t:"We aren't serving customers at the moment.",vi:"Lúc này chúng tôi chưa phục vụ khách."}]},
      {trap:[["They are serve the food now.","They are serving the food now.","Sau am, is, are cần Ving."],["I waiting for you.","I am waiting for you.","Không được bỏ am, is, are."]]},
      {tip:"<b>Phát âm:</b> /æ/ miệng mở rộng như cười to: <i>bag, cat, manager</i>. /e/ miệng mở vừa: <i>bed, ten, menu</i>."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",items:[
      {type:"mcq",q:"Look! The staff ___ the tables.",o:["are cleaning","clean","cleans"],a:0,why:"Look! là dấu hiệu đang xảy ra."},
      {type:"type",q:"I ___ (wait) for a customer now.",ans:["am waiting"],why:"I + am + waiting."},
      {type:"type",q:"She ___ (prepare) the drinks at the moment.",ans:["is preparing"],why:"prepare: bỏ e thêm ing."},
      {type:"mcq",q:"He usually ___ at 9, but today he ___ at 10.",o:["starts / is starting","is starting / starts","start / starting"],a:0,why:"usually: hiện tại đơn; today khác thường lệ: tiếp diễn."},
      {type:"correct",q:"They are serve the food now.",ans:["They are serving the food now"],why:"are + serving."},
      {type:"type",q:"Viết dạng Ving của “make”:",ans:["making"],why:"Bỏ e câm."},
      {type:"type",q:"Viết dạng Ving của “run”:",ans:["running"],why:"Gấp đôi n."},
      {type:"mcq",q:"Từ nào có âm /æ/?",o:["bag","bed","ten","menu"],a:0,why:"bag /bæɡ/."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",head:{audio:[{t:"Hello? Yes, I'm at the café now."},{t:"The staff are cleaning the tables, and the chef is preparing the food."},{t:"We aren't serving customers at the moment, because we open at five."}],max:3},items:[
      {type:"mcq",q:"Where is the speaker?",o:["At the café","At home","At the market","At the office"],a:0,why:"I'm at the café now."},
      {type:"mcq",q:"What is the chef doing?",o:["Preparing the food","Cleaning the tables","Serving customers","Waiting"],a:0,why:"the chef is preparing the food"},
      {type:"type",q:"The café opens at ___.",ans:["5","five"],why:"we open at five"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"The staff are cleaning the tables.",ans:["The staff are cleaning the tables"],why:"The staff are cleaning the tables."}
    ]},
    {type:"write",name:"Viết",title:"Mọi người đang làm gì?",prompt:"Tưởng tượng KC đang ở quán. Viết 3 câu mô tả mọi người đang làm gì.",min:15,
      bank:[["I am sitting","tôi đang ngồi"],["are cleaning","đang lau dọn"],["is preparing","đang chuẩn bị"],["is waiting for","đang đợi"],["at the moment","lúc này"]],
      frames:["I am ______ at the moment.","The staff are ______.","A customer is ______."],
      need:[["\\b(am|is|are)\\s+\\w+ing\\b","Có câu hiện tại tiếp diễn (am, is, are + Ving)"]],
      checklist:["Có 3 câu","Mỗi câu có am, is, are + Ving","Viết hoa, có dấu chấm"],
      model:"I am sitting at the bar at the moment. The staff are cleaning the tables, and a customer is waiting for his coffee."},
    {type:"speak",name:"Nói",intro:"Nói đuổi theo mẫu rồi ghi âm.",items:[{q:"What are you doing at the moment?",model:"At the moment, I'm learning English on my phone and drinking a cup of coffee."},{q:"What do you usually do after work?",model:"I usually go home and relax with my pets."}]},
    GAME
  ]
},
{
  day:5, title:"Quá khứ đơn: was, were, động từ có quy tắc", book:"Tuần 1 · Nền tảng",
  vocab:[W("yesterday","/ˈjestədeɪ/","hôm qua","I was busy yesterday.","Hôm qua tôi bận."),W("last week","/lɑːst wiːk/","tuần trước","We visited Da Lat last week.","Tuần trước chúng tôi đi Đà Lạt."),W("visit","/ˈvɪzɪt/","ghé thăm","I visited my parents.","Tôi đã về thăm bố mẹ."),W("cook","/kʊk/","nấu ăn","She cooked dinner.","Cô ấy đã nấu bữa tối."),W("invite","/ɪnˈvaɪt/","mời","They invited me to the party.","Họ đã mời tôi đến bữa tiệc."),W("enjoy","/ɪnˈdʒɔɪ/","thích, tận hưởng","Did you enjoy the music?","Bạn có thích âm nhạc không?")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Quá khứ đơn: việc đã xảy ra và kết thúc",blocks:[
      {h:"1. To be ở quá khứ",p:["I, He, She, It + <b>was</b> · You, We, They + <b>were</b>.","Phủ định: wasn't, weren't. Câu hỏi: <i>Were you busy?</i>"]},
      {h:"2. Động từ có quy tắc",p:["Thêm <b>ed</b>: visit thành visited, cook thành cooked. Tận cùng e chỉ thêm d: invite thành invited.","Phủ định: <b>didn't</b> + động từ nguyên mẫu: <i>I didn't cook.</i>","Câu hỏi: <b>Did</b> + chủ ngữ + động từ nguyên mẫu? <i>Did you enjoy it?</i>","Dấu hiệu: yesterday, last week, last night, two days ago, in 2020."]},
      {table:{head:["Đuôi ed","Đọc là","Ví dụ"],rows:[["Sau t, d","/ɪd/","visited, needed"],["Sau p, k, s, ch, sh, f","/t/","cooked, finished"],["Các âm còn lại","/d/","enjoyed, invited là /ɪd/ vì tận cùng t"]]}},
      {ex:[{t:"I was at the café yesterday.",vi:"Hôm qua tôi ở quán cà phê."},{t:"We invited our regular customers.",vi:"Chúng tôi đã mời khách quen."},{t:"Did you enjoy the party?",vi:"Bạn có thích bữa tiệc không?"}]},
      {trap:[["He didn't invited me.","He didn't invite me.","Sau didn't là động từ nguyên mẫu."],["I am busy yesterday.","I was busy yesterday.","yesterday là quá khứ: dùng was."]]}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",items:[
      {type:"mcq",q:"I ___ at the café yesterday.",o:["was","were","am"],a:0,why:"I + was."},
      {type:"mcq",q:"They ___ very busy last week.",o:["were","was","are"],a:0,why:"They + were."},
      {type:"type",q:"We ___ (visit) a new restaurant last week.",ans:["visited"],why:"visit + ed."},
      {type:"type",q:"She ___ (not / cook) dinner yesterday.",ans:["did not cook"],why:"didn't + cook."},
      {type:"order",q:"Sắp xếp thành câu hỏi",words:["Did","you","enjoy","the","party?"],ans:["Did you enjoy the party?"],why:"Did + you + enjoy?"},
      {type:"correct",q:"He didn't invited me.",ans:["He didn't invite me"],why:"didn't + invite."},
      {type:"mcq",q:"Đuôi ed trong “visited” đọc là:",o:["/ɪd/","/t/","/d/"],a:0,why:"visit tận cùng t."},
      {type:"mcq",q:"Đuôi ed trong “cooked” đọc là:",o:["/t/","/d/","/ɪd/"],a:0,why:"cook tận cùng âm /k/."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",head:{audio:[{t:"Last week, we invited our regular customers to a vinyl night."},{t:"I cooked some snacks, and my friends visited too."},{t:"Everyone enjoyed the music. It was a great night!"}],max:3},items:[
      {type:"mcq",q:"Who did they invite?",o:["Regular customers","New staff","Their family","Tourists"],a:0,why:"we invited our regular customers"},
      {type:"mcq",q:"What did the speaker cook?",o:["Some snacks","Dinner","A cake","Noodles"],a:0,why:"I cooked some snacks"},
      {type:"mcq",q:"How was the night?",o:["Great","Boring","Too busy","Quiet"],a:0,why:"It was a great night!"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"Everyone enjoyed the music.",ans:["Everyone enjoyed the music"],why:"Everyone enjoyed the music."}
    ]},
    {type:"write",name:"Viết",title:"Cuối tuần trước",prompt:"Viết 3 câu kể cuối tuần trước KC đã làm gì.",min:18,
      bank:[["Last weekend","cuối tuần trước"],["visited","đã thăm"],["cooked","đã nấu"],["stayed at home","ở nhà"],["enjoyed","đã thích"],["It was","nó đã"],["relaxing","thư giãn"]],
      frames:["Last weekend, I ______.","I visited ______, and we ______.","It was ______."],
      need:[["\\b\\w+ed\\b","Có động từ quá khứ thêm ed"],["\\b(was|were)\\b","Có was hoặc were"]],
      checklist:["Có 3 câu","Động từ chia quá khứ","Có từ chỉ thời gian quá khứ","Viết hoa, có dấu chấm"],
      model:"Last weekend, I stayed at home on Saturday. On Sunday, I visited my parents, and we cooked lunch together. It was relaxing."},
    {type:"speak",name:"Nói",intro:"Nói đuổi theo mẫu rồi ghi âm.",items:[{q:"What did you do last weekend?",model:"Last weekend, I visited my parents, and we cooked a big lunch together."},{q:"Did you enjoy your last holiday?",model:"Yes, I did. I travelled to Da Lat, and I really enjoyed the cool weather."}]},
    GAME
  ]
},
{
  day:6, title:"Quá khứ đơn: động từ bất quy tắc", book:"Tuần 1 · Nền tảng",
  vocab:[W("went","/went/","đã đi (go)","I went to the market.","Tôi đã đi chợ."),W("had","/hæd/","đã có, đã ăn (have)","We had lunch together.","Chúng tôi đã ăn trưa cùng nhau."),W("ate","/et/","đã ăn (eat)","She ate noodles.","Cô ấy đã ăn mì."),W("bought","/bɔːt/","đã mua (buy)","I bought some coffee beans.","Tôi đã mua ít hạt cà phê."),W("saw","/sɔː/","đã thấy, đã xem (see)","We saw a good film.","Chúng tôi đã xem một bộ phim hay."),W("took","/tʊk/","đã lấy, đã đi xe (take)","He took a taxi home.","Anh ấy đã bắt taxi về nhà.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Động từ bất quy tắc",blocks:[
      {h:"1. Không thêm ed",p:["Một số động từ rất hay dùng có dạng quá khứ riêng, phải học thuộc.","Phủ định và câu hỏi vẫn dùng <b>didn't</b>, <b>Did</b> + động từ <b>nguyên mẫu</b>: <i>I didn't go.</i> <i>Did you buy it?</i>"]},
      {table:{head:["Nguyên mẫu","Quá khứ","Nghĩa"],rows:[["go","went","đi"],["have","had","có, ăn"],["eat","ate","ăn"],["buy","bought","mua"],["see","saw","thấy, xem"],["take","took","lấy, đi xe"]]}},
      {ex:[{t:"Yesterday, I went to Ben Thanh Market.",vi:"Hôm qua tôi đi chợ Bến Thành."},{t:"We had lunch there.",vi:"Chúng tôi ăn trưa ở đó."},{t:"Did you buy anything?",vi:"Bạn có mua gì không?"}]},
      {trap:[["I didn't went to work.","I didn't go to work.","Sau didn't luôn là nguyên mẫu."],["She buyed a phone.","She bought a phone.","buy là động từ bất quy tắc."]]},
      {tip:"<b>Mẹo nhớ:</b> bought và brought (mang) đều có âm /ɔː/; saw và saw (cái cưa) viết giống nhau."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",items:[
      {type:"type",q:"I ___ (go) to the market yesterday.",ans:["went"],why:"go thành went."},
      {type:"type",q:"She ___ (buy) a new phone last week.",ans:["bought"],why:"buy thành bought."},
      {type:"type",q:"We ___ (have) dinner at a nice restaurant.",ans:["had"],why:"have thành had."},
      {type:"mcq",q:"They ___ a great film last night.",o:["saw","seed","see"],a:0,why:"see thành saw."},
      {type:"correct",q:"I didn't went to work yesterday.",ans:["I didn't go to work yesterday"],why:"didn't + go."},
      {type:"type",q:"He ___ (take) a taxi to the airport.",ans:["took"],why:"take thành took."},
      {type:"order",q:"Sắp xếp thành câu hỏi",words:["What","did","you","eat","for","lunch?"],ans:["What did you eat for lunch?"],why:"What + did + you + eat?"},
      {type:"mcq",q:"Quá khứ của eat là:",o:["ate","eated","eaten"],a:0,why:"eat thành ate."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",head:{audio:[{t:"Yesterday, I went to Ben Thanh Market with my friend."},{t:"We had lunch there, and I ate a delicious bowl of noodles."},{t:"Then I bought some coffee beans, and we took a taxi home."}],max:3},items:[
      {type:"mcq",q:"Where did she go?",o:["Ben Thanh Market","A cinema","Her office","The airport"],a:0,why:"I went to Ben Thanh Market"},
      {type:"mcq",q:"What did she eat?",o:["Noodles","Rice","Bread","Salad"],a:0,why:"a bowl of noodles"},
      {type:"mcq",q:"What did she buy?",o:["Coffee beans","Clothes","Tea","Fruit"],a:0,why:"I bought some coffee beans"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"We took a taxi home.",ans:["We took a taxi home"],why:"We took a taxi home."}
    ]},
    {type:"write",name:"Viết",title:"Hôm qua của tôi",prompt:"Viết 3 câu kể hôm qua KC đã đi đâu, ăn gì, làm gì.",min:18,
      bank:[["went to","đã đi đến"],["had","đã ăn, đã có"],["ate","đã ăn"],["bought","đã mua"],["took a taxi","đã đi taxi"],["After work","sau giờ làm"]],
      frames:["Yesterday, I went to ______.","I had ______ for lunch.","After work, I ______."],
      need:[["\\b(went|had|ate|bought|saw|took)\\b","Có động từ bất quy tắc ở quá khứ"]],
      checklist:["Có 3 câu","Dùng ít nhất 2 động từ bất quy tắc","Viết hoa, có dấu chấm"],
      model:"Yesterday, I went to the office early. I had rice and chicken for lunch. After work, I bought some fruit and took a taxi home."},
    {type:"speak",name:"Nói",intro:"Nói đuổi theo mẫu rồi ghi âm.",items:[{q:"What did you have for breakfast today?",model:"I had a bowl of pho and an iced coffee."},{q:"Where did you go last weekend?",model:"I went to a new café in District 1 with my friends."}]},
    GAME
  ]
},
{
  day:7, title:"Ôn tập tuần 1 · Câu hỏi Wh", book:"Tuần 1 · Nền tảng",
  vocab:[W("always","/ˈɔːlweɪz/","luôn luôn","I always drink coffee in the morning.","Tôi luôn uống cà phê vào buổi sáng."),W("often","/ˈɒfn/","thường","We often eat out.","Chúng tôi thường ăn ngoài."),W("sometimes","/ˈsʌmtaɪmz/","thỉnh thoảng","I sometimes go to the gym.","Thỉnh thoảng tôi đi tập gym."),W("never","/ˈnevə(r)/","không bao giờ","She never cooks.","Cô ấy không bao giờ nấu ăn."),W("weekend","/ˌwiːkˈend/","cuối tuần","See you at the weekend.","Hẹn gặp cuối tuần."),W("holiday","/ˈhɒlədeɪ/","kỳ nghỉ","Last holiday, I went to Phu Quoc.","Kỳ nghỉ trước tôi đi Phú Quốc.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Câu hỏi Wh và trạng từ tần suất",blocks:[
      {h:"1. Từ để hỏi",p:["<b>What</b> gì · <b>Where</b> ở đâu · <b>When</b> khi nào · <b>Who</b> ai · <b>How much</b> bao nhiêu tiền · <b>How often</b> bao lâu một lần.","Với động từ thường: Wh + do, does, did + chủ ngữ + động từ? <i>Where do you work?</i>","Với to be: Wh + am, is, are, was, were + chủ ngữ? <i>Where is the café?</i>"]},
      {h:"2. Trạng từ tần suất",p:["always (100%), often, sometimes, never (0%).","Đứng <b>trước</b> động từ thường, <b>sau</b> to be: <i>I always drink coffee.</i> <i>She is never late.</i>"]},
      {ex:[{t:"Where do you work? In District 1.",vi:"Bạn làm ở đâu? Ở Quận 1."},{t:"How much is the iced coffee?",vi:"Cà phê đá bao nhiêu tiền?"},{t:"How often do you go to the gym?",vi:"Bạn đi tập gym bao lâu một lần?"}]},
      {trap:[["Where you live?","Where do you live?","Câu hỏi Wh với động từ thường cần do, does, did."],["I drink always coffee.","I always drink coffee.","Trạng từ tần suất đứng trước động từ thường."]]}
    ]},
    {type:"drill",name:"Ôn tập tuần 1",intro:"10 câu tổng hợp các thì đã học trong tuần.",items:[
      {type:"mcq",q:"___ do you work? In District 1.",o:["Where","When","Who"],a:0,why:"Hỏi nơi chốn: Where."},
      {type:"mcq",q:"___ is the iced coffee? 30,000 dong.",o:["How much","How often","What"],a:0,why:"Hỏi giá: How much."},
      {type:"mcq",q:"___ do you go to the gym? Twice a week.",o:["How often","How much","Where"],a:0,why:"Hỏi tần suất: How often."},
      {type:"type",q:"She ___ (be) my manager.",ans:["is"],why:"She + is."},
      {type:"type",q:"He ___ (go) to work by bus every day.",ans:["goes"],why:"Hiện tại đơn, He + goes."},
      {type:"type",q:"Look! They ___ (dance).",ans:["are dancing"],why:"Look!: hiện tại tiếp diễn."},
      {type:"type",q:"I ___ (see) a good film last night.",ans:["saw"],why:"last night: quá khứ đơn."},
      {type:"correct",q:"Where you live?",ans:["Where do you live"],why:"Thiếu do."},
      {type:"order",q:"Sắp xếp thành câu hỏi",words:["What","time","does","the","café","open?"],ans:["What time does the café open?"],why:"What time + does + the café + open?"},
      {type:"mcq",q:"Câu nào đúng?",o:["I always drink coffee.","I drink always coffee.","Always I coffee drink.","I drink coffee always do."],a:0,why:"Trạng từ tần suất trước động từ thường."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",head:{audio:[{t:"I always drink coffee in the morning."},{t:"I sometimes go to the gym after work, but I never go on Sundays."},{t:"Last holiday, I went to Phu Quoc with my family."}],max:3},items:[
      {type:"mcq",q:"What does she always do in the morning?",o:["Drink coffee","Go to the gym","Cook breakfast","Read news"],a:0,why:"I always drink coffee"},
      {type:"mcq",q:"When does she never go to the gym?",o:["On Sundays","On Mondays","After work","In the morning"],a:0,why:"I never go on Sundays"},
      {type:"mcq",q:"Where did she go last holiday?",o:["Phu Quoc","Da Lat","Hanoi","Hoi An"],a:0,why:"I went to Phu Quoc"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"I never go on Sundays.",ans:["I never go on Sundays"],why:"I never go on Sundays."}
    ]},
    {type:"write",name:"Viết",title:"Thói quen và cuối tuần",prompt:"Viết 4 câu: 3 câu về thói quen (dùng always, sometimes, never) và 1 câu về cuối tuần trước.",min:20,
      bank:[["always","luôn luôn"],["sometimes","thỉnh thoảng"],["never","không bao giờ"],["after work","sau giờ làm"],["Last weekend","cuối tuần trước"],["went to","đã đi"]],
      frames:["I always ______ in the morning.","I sometimes ______ after work.","I never ______.","Last weekend, I ______."],
      need:[["\\b(always|often|sometimes|never)\\b","Có trạng từ tần suất"],["\\b(went|had|ate|bought|saw|took|\\w+ed)\\b","Có câu quá khứ"]],
      checklist:["Có 4 câu","Trạng từ tần suất đúng vị trí","Có 1 câu quá khứ","Viết hoa, có dấu chấm"],
      model:"I always drink coffee in the morning. I sometimes meet my friends after work. I never cook on weekdays, because I'm too busy. Last weekend, I went to the cinema."},
    {type:"speak",name:"Nói",intro:"Nói đuổi theo mẫu rồi ghi âm.",items:[{q:"How often do you drink coffee?",model:"I drink coffee every day, usually in the morning."},{q:"What do you usually do at weekends?",model:"At weekends, I sometimes visit my family, and I always spend some time with my pets."}]},
    GAME
  ]
},
{
  day:8, title:"There is, there are · a, an, some, any", book:"Tuần 2 · Nền tảng",
  vocab:[W("table","/ˈteɪbl/","cái bàn","There are ten tables in our café.","Quán chúng tôi có mười cái bàn."),W("chair","/tʃeə(r)/","cái ghế","Is there a chair for me?","Có ghế cho tôi không?"),W("glass","/ɡlɑːs/","cái ly thủy tinh","There are some glasses on the bar.","Có vài cái ly trên quầy."),W("bottle","/ˈbɒtl/","cái chai","There isn't any water in the bottle.","Trong chai không có nước."),W("kitchen","/ˈkɪtʃɪn/","nhà bếp","The kitchen is behind the bar.","Nhà bếp ở sau quầy bar."),W("fridge","/frɪdʒ/","tủ lạnh","There's some milk in the fridge.","Có ít sữa trong tủ lạnh.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"There is, there are: nói “có cái gì ở đâu”",blocks:[
      {h:"1. There is và there are",p:["Dùng để nói <b>có</b> cái gì ở một nơi: <i>There is a fridge in the kitchen.</i> (Trong bếp có một tủ lạnh.)","<b>There is</b> + danh từ số ít: There is a table. Viết tắt <b>There's</b>.","<b>There are</b> + danh từ số nhiều: There are two tables."]},
      {h:"2. a, an, some, any",p:["<b>a</b> trước âm phụ âm: a table, a chair. <b>an</b> trước âm nguyên âm: an egg, an office.","<b>some</b> (một vài, một ít) trong câu khẳng định: There are some glasses.","<b>any</b> trong câu phủ định và câu hỏi: There aren't any glasses. Are there any glasses?"]},
      {table:{head:["","Số ít","Số nhiều"],rows:[["Khẳng định","There is a chair.","There are some chairs."],["Phủ định","There isn't a chair.","There aren't any chairs."],["Câu hỏi","Is there a chair?","Are there any chairs?"]]}},
      {ex:[{t:"There's a big fridge in the kitchen.",vi:"Trong bếp có một tủ lạnh lớn."},{t:"There are some bottles on the table.",vi:"Có vài cái chai trên bàn."},{t:"Are there any free tables?",vi:"Còn bàn trống không?"}]},
      {trap:[["Have a table in the corner.","There is a table in the corner.","Tiếng Việt nói “có”, nhưng tiếng Anh dùng There is, không dùng have."],["There are some water.","There is some water.","water không đếm được, đi với is."]]},
      {tip:"<b>Phát âm hôm nay:</b> “There's a” đọc nối thành /ðeəzə/. Đầu lưỡi đặt nhẹ giữa hai răng khi đọc âm /ð/ trong <i>there</i>."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"There ___ a fridge in the kitchen.",o:["is","are","have"],a:0,why:"a fridge là số ít: There is."},
      {type:"mcq",q:"There ___ ten tables in the café.",o:["are","is","has"],a:0,why:"ten tables là số nhiều: There are."},
      {type:"mcq",q:"I need ___ egg.",o:["an","a","some"],a:0,why:"egg bắt đầu bằng âm nguyên âm: an."},
      {type:"type",q:"There are ___ glasses on the bar. (một vài)",ans:["some"],why:"Câu khẳng định dùng some."},
      {type:"type",q:"There aren't ___ chairs in the room.",ans:["any"],why:"Câu phủ định dùng any."},
      {type:"order",q:"Sắp xếp thành câu hỏi",words:["Are","there","any","free","tables?"],ans:["Are there any free tables?"],why:"Câu hỏi: Are there any ...?"},
      {type:"correct",q:"Have a bottle on the table.",ans:["There is a bottle on the table","There's a bottle on the table"],why:"Nói “có” ở đâu dùng There is."},
      {type:"mcq",q:"“Is there any milk?” Trả lời phủ định đúng:",o:["No, there isn't.","No, there aren't.","No, it isn't.","No, there not."],a:0,why:"milk không đếm được: No, there isn't."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"Welcome to my new café."},{t:"There are twelve tables and thirty chairs."},{t:"There's a big fridge in the kitchen, but there isn't a dishwasher."},{t:"Are there any questions?"}],max:3},items:[
      {type:"mcq",q:"How many tables are there?",o:["Twelve","Ten","Thirty","Twenty"],a:0,why:"There are twelve tables."},
      {type:"mcq",q:"What is in the kitchen?",o:["A big fridge","A dishwasher","Thirty chairs","A bar"],a:0,why:"There's a big fridge in the kitchen."},
      {type:"mcq",q:"Is there a dishwasher?",o:["No, there isn't.","Yes, there is.","Yes, there are.","We don't know."],a:0,why:"there isn't a dishwasher"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"There are twelve tables and thirty chairs.",ans:["There are twelve tables and thirty chairs","There are 12 tables and 30 chairs"],why:"There are twelve tables and thirty chairs."}
    ]},
    {type:"write",name:"Viết",title:"Quán của tôi có gì?",prompt:"Viết 3 câu mô tả một quán cà phê, quán bar hoặc văn phòng KC biết. Dùng There is, There are.",min:18,
      bank:[["There is a","có một"],["There are some","có vài"],["There isn't a","không có"],["table","bàn"],["chair","ghế"],["kitchen","bếp"],["fridge","tủ lạnh"],["bar","quầy bar"]],
      frames:["There is a ______ in the ______.","There are some ______ near the ______.","There isn't a ______, but there are ______."],
      need:[["\\bthere (is|are|'s|isn't|aren't)\\b","Có There is hoặc There are"]],
      checklist:["Có 3 câu","Số ít dùng is, số nhiều dùng are","some cho câu khẳng định, any cho phủ định","Có dấu chấm cuối câu"],
      model:"There is a long bar in the middle of our café. There are some small tables near the window. There isn't a TV, but there are many plants."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"What is there in your office?",model:"There are six desks and a big meeting table. There's a coffee machine in the corner."},{q:"Are there any good cafés near your home?",model:"Yes, there are some nice cafés near my home. There's a quiet one on my street."}]},
    GAME
  ]
},
{
  day:9, title:"Danh từ đếm được và không đếm được · How much, How many", book:"Tuần 2 · Nền tảng",
  vocab:[W("water","/ˈwɔːtə(r)/","nước","How much water do you drink?","Bạn uống bao nhiêu nước?"),W("milk","/mɪlk/","sữa","We need some milk for the latte.","Chúng ta cần ít sữa để pha latte."),W("sugar","/ˈʃʊɡə(r)/","đường","No sugar, please.","Không đường nhé."),W("bread","/bred/","bánh mì","There's some bread in the kitchen.","Trong bếp có ít bánh mì."),W("egg","/eɡ/","quả trứng","How many eggs do we need?","Chúng ta cần bao nhiêu quả trứng?"),W("a lot of","/ə lɒt əv/","nhiều","We sell a lot of coffee.","Chúng tôi bán rất nhiều cà phê.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Đếm được hay không đếm được?",blocks:[
      {h:"1. Hai loại danh từ",p:["<b>Đếm được</b>: đếm từng cái, có số nhiều: an egg, two eggs, three bottles.","<b>Không đếm được</b>: chất lỏng, chất bột, khái niệm. Không có số nhiều, không đi với a, an: water, milk, sugar, bread, money, information.","Muốn đếm thì thêm đơn vị: a glass of water, a bottle of milk, two spoons of sugar."]},
      {h:"2. How many và How much",p:["<b>How many</b> + danh từ số nhiều: How many eggs? How many customers?","<b>How much</b> + danh từ không đếm được: How much milk? How much sugar?","Hỏi giá: <i>How much is it?</i> How much are they?"]},
      {table:{head:["","Đếm được","Không đếm được"],rows:[["Hỏi số lượng","How many cups?","How much coffee?"],["Nhiều","a lot of cups, many cups","a lot of coffee, much coffee"],["Ít","a few cups","a little coffee"]]}},
      {ex:[{t:"How many customers come every day?",vi:"Mỗi ngày có bao nhiêu khách?"},{t:"How much milk do we have?",vi:"Chúng ta còn bao nhiêu sữa?"},{t:"Can I have a glass of water, please?",vi:"Cho tôi một ly nước nhé?"}]},
      {trap:[["How many sugar do you want?","How much sugar do you want?","sugar không đếm được: How much."],["I'd like two breads.","I'd like two pieces of bread.","bread không có số nhiều, dùng a piece of."]]},
      {tip:"<b>Mẹo:</b> trong câu khẳng định, <b>a lot of</b> dùng được cho cả hai loại, nên khi phân vân cứ dùng a lot of."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"How ___ eggs do we need?",o:["many","much","lot"],a:0,why:"eggs đếm được: How many."},
      {type:"mcq",q:"How ___ milk is in the fridge?",o:["much","many","a"],a:0,why:"milk không đếm được: How much."},
      {type:"mcq",q:"Chọn danh từ KHÔNG đếm được:",o:["sugar","bottle","egg","table"],a:0,why:"sugar là chất bột, không đếm được."},
      {type:"type",q:"Can I have a glass ___ water?",ans:["of"],why:"a glass of water."},
      {type:"type",q:"How ___ is this cake? (hỏi giá)",ans:["much"],why:"Hỏi giá: How much is ...?"},
      {type:"order",q:"Sắp xếp thành câu",words:["We","sell","a","lot","of","coffee."],ans:["We sell a lot of coffee."],why:"a lot of + danh từ."},
      {type:"correct",q:"How many sugar do you want?",ans:["How much sugar do you want"],why:"sugar không đếm được."},
      {type:"mcq",q:"I'd like two ___ of bread.",o:["pieces","breads","much","many"],a:0,why:"two pieces of bread."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"Let's check the fridge before we order."},{t:"We have six bottles of milk, but there isn't any cream."},{t:"How many eggs do we have? Only ten."},{t:"OK, we need a lot of eggs and two bags of sugar."}],max:3},items:[
      {type:"mcq",q:"How many bottles of milk are there?",o:["Six","Ten","Two","None"],a:0,why:"six bottles of milk"},
      {type:"mcq",q:"What is there NONE of?",o:["Cream","Milk","Eggs","Sugar"],a:0,why:"there isn't any cream"},
      {type:"mcq",q:"How many bags of sugar do they need?",o:["Two","Six","Ten","A lot"],a:0,why:"two bags of sugar"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"How many eggs do we have?",ans:["How many eggs do we have"],why:"How many eggs do we have?"}
    ]},
    {type:"write",name:"Viết",title:"Danh sách nhập hàng",prompt:"Viết 3 câu về nguyên liệu quán đang có và cần mua. Dùng a lot of, some, any, How much hoặc How many.",min:18,
      bank:[["We have","chúng tôi có"],["We need","chúng tôi cần"],["a bottle of","một chai"],["a bag of","một túi"],["some","một ít"],["any","nào (phủ định)"],["a lot of","nhiều"]],
      frames:["We have a lot of ______.","We don't have any ______.","We need ______ bottles of ______ and some ______."],
      need:[["\\b(some|any|a lot of|how much|how many)\\b","Có some, any, a lot of, How much hoặc How many"]],
      checklist:["Có 3 câu","Danh từ không đếm được không thêm s","Có đơn vị như a bottle of, a bag of","Có dấu chấm cuối câu"],
      model:"We have a lot of coffee beans. We don't have any fresh milk today. We need ten bottles of milk and some sugar."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"How much water do you drink every day?",model:"I drink about two litres of water every day, but I drink a lot of coffee too."},{q:"How many customers come to your café on Saturdays?",model:"On Saturdays, about two hundred customers come to our café."}]},
    GAME
  ]
},
{
  day:10, title:"Can, can't: khả năng và lời đề nghị", book:"Tuần 2 · Nền tảng",
  vocab:[W("speak","/spiːk/","nói (một ngôn ngữ)","Can you speak English?","Bạn nói được tiếng Anh không?"),W("drive","/draɪv/","lái xe","I can't drive a car.","Tôi không lái được ô tô."),W("help","/help/","giúp","Can I help you?","Tôi giúp gì được cho bạn?"),W("bring","/brɪŋ/","mang tới","Can you bring the menu, please?","Bạn mang thực đơn tới được không?"),W("pay","/peɪ/","trả tiền","Can I pay by card?","Tôi trả bằng thẻ được không?"),W("borrow","/ˈbɒrəʊ/","mượn","Can I borrow your pen?","Tôi mượn bút của bạn được không?")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Can: làm được và xin phép, nhờ vả",blocks:[
      {h:"1. Nói về khả năng",p:["<b>can</b> + động từ nguyên mẫu, dùng giống nhau cho mọi chủ ngữ: I can swim. She can speak English.","Phủ định: <b>can't</b> (cannot): He can't drive.","Câu hỏi: <b>Can</b> you ...? Trả lời: Yes, I can. No, I can't."]},
      {h:"2. Xin phép và nhờ vả lịch sự",p:["Xin phép: <i>Can I pay by card?</i> (Tôi trả bằng thẻ được không?)","Nhờ: <i>Can you bring the bill, please?</i> Lịch sự hơn: <b>Could</b> you ...?","Nhân viên phục vụ hay nói: <i>Can I help you?</i> Can I take your order?"]},
      {table:{head:["Mục đích","Mẫu câu","Ví dụ"],rows:[["Khả năng","S + can + V","I can make latte art."],["Xin phép","Can I + V?","Can I sit here?"],["Nhờ vả","Can / Could you + V?","Could you help me, please?"]]}},
      {ex:[{t:"Can I take your order?",vi:"Tôi ghi món cho anh chị nhé?"},{t:"Sorry, we can't accept cash after ten.",vi:"Xin lỗi, sau mười giờ chúng tôi không nhận tiền mặt."},{t:"Could you bring some water, please?",vi:"Bạn mang giúp ít nước nhé?"}]},
      {trap:[["She cans speak English.","She can speak English.","can không thêm s."],["I can to drive.","I can drive.","Sau can là động từ nguyên mẫu, không có to."]]},
      {tip:"<b>Phát âm hôm nay:</b> trong câu khẳng định, can đọc nhẹ /kən/: I can swim. Còn can't đọc rõ, kéo dài /kɑːnt/. Nghe kỹ độ dài để phân biệt."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"She ___ speak three languages.",o:["can","cans","can to"],a:0,why:"can giữ nguyên, sau là động từ nguyên mẫu."},
      {type:"mcq",q:"___ I pay by card?",o:["Can","Do","Am"],a:0,why:"Xin phép: Can I ...?"},
      {type:"type",q:"He is only 15. He ___ drive. (không thể)",ans:["can't","cannot","can not"],why:"Phủ định: can't."},
      {type:"type",q:"___ you bring the bill, please? (lịch sự)",ans:["could","can"],why:"Could you ... lịch sự hơn Can you ..."},
      {type:"mcq",q:"“Can you cook?” Trả lời khẳng định:",o:["Yes, I can.","Yes, I do.","Yes, I can cook it.","Yes, I am."],a:0,why:"Yes, I can."},
      {type:"order",q:"Sắp xếp thành câu",words:["Can","I","take","your","order?"],ans:["Can I take your order?"],why:"Câu nhân viên hay nói."},
      {type:"correct",q:"I can to speak English.",ans:["I can speak English"],why:"Bỏ to sau can."},
      {type:"mcq",q:"Câu nào dùng để NHỜ người khác?",o:["Could you help me?","Can I help you?","I can help.","She can't help."],a:0,why:"Could you ...? là nhờ người khác."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"Hello, can I help you?"},{t:"Yes, can I have a table for two, please?"},{t:"Of course. Can I get you anything to drink?"},{t:"Two iced teas, please. And can I pay by card?"},{t:"Sorry, we can only take cash today."}],max:3},items:[
      {type:"mcq",q:"How many people need a table?",o:["Two","One","Three","Four"],a:0,why:"a table for two"},
      {type:"mcq",q:"What do they order?",o:["Two iced teas","Two coffees","Water","Juice"],a:0,why:"Two iced teas, please."},
      {type:"mcq",q:"How can the customer pay today?",o:["Only cash","By card","By card or cash","By phone"],a:0,why:"we can only take cash today"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"Can I pay by card?",ans:["Can I pay by card"],why:"Can I pay by card?"}
    ]},
    {type:"write",name:"Viết",title:"Tôi làm được gì?",prompt:"Viết 3 câu về những việc KC làm được và không làm được, có thể kèm 1 câu nhờ ai đó.",min:16,
      bank:[["I can","tôi có thể"],["I can't","tôi không thể"],["speak","nói"],["drive","lái xe"],["cook","nấu ăn"],["Could you","bạn có thể ... không"],["well","giỏi"]],
      frames:["I can ______ very well.","I can't ______, but I can ______.","Could you ______, please?"],
      need:[["\\b(can|can't|cannot|could)\\b","Có can, can't hoặc could"]],
      checklist:["Có 3 câu","Sau can là động từ nguyên mẫu","Không thêm s sau can","Câu hỏi có dấu chấm hỏi"],
      model:"I can speak English and a little Chinese. I can't drive a car, but I can ride a motorbike. Could you teach me to cook, please?"},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"What can you do well?",model:"I can manage a team well, and I can make a good cup of coffee."},{q:"Hãy nhờ phục vụ mang hóa đơn một cách lịch sự",model:"Excuse me, could you bring the bill, please?"}]},
    GAME
  ]
},
{
  day:11, title:"Tương lai: going to và will", book:"Tuần 2 · Nền tảng",
  vocab:[W("tomorrow","/təˈmɒrəʊ/","ngày mai","I'm going to visit the supplier tomorrow.","Ngày mai tôi sẽ đi gặp nhà cung cấp."),W("next month","/nekst mʌnθ/","tháng sau","We're going to open next month.","Tháng sau chúng tôi sẽ khai trương."),W("plan","/plæn/","kế hoạch; lên kế hoạch","What are your plans for the weekend?","Cuối tuần bạn có kế hoạch gì?"),W("book","/bʊk/","đặt (bàn, phòng)","I'll book a table for six.","Tôi sẽ đặt bàn cho sáu người."),W("meet","/miːt/","gặp","I'm going to meet the team at ten.","Tôi sẽ gặp nhóm lúc mười giờ."),W("decide","/dɪˈsaɪd/","quyết định","I'll decide later.","Tôi sẽ quyết định sau.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Going to hay will?",blocks:[
      {h:"1. Be going to: kế hoạch đã định",p:["Dùng khi đã <b>quyết định từ trước</b>: <i>We're going to open a new bar next month.</i>","Cấu trúc: am, is, are + <b>going to</b> + động từ nguyên mẫu.","Còn dùng để đoán khi có dấu hiệu rõ: <i>Look at the clouds. It's going to rain.</i>"]},
      {h:"2. Will: quyết định ngay lúc nói, lời hứa, đề nghị",p:["Quyết định ngay: <i>The phone is ringing. I'll answer it.</i>","Hứa, đề nghị: <i>I'll send you the menu tonight.</i>","Cấu trúc: will (viết tắt 'll) + động từ nguyên mẫu. Phủ định: <b>won't</b>."]},
      {table:{head:["","Be going to","Will"],rows:[["Khi nào","Kế hoạch có từ trước","Quyết định ngay, hứa, đề nghị"],["Ví dụ","I'm going to meet the team at ten.","OK, I'll call him now."],["Phủ định","I'm not going to ...","I won't ..."]]}},
      {ex:[{t:"We're going to open a new bar next month.",vi:"Tháng sau chúng tôi sẽ mở một quán bar mới."},{t:"Don't worry, I'll book the table.",vi:"Đừng lo, tôi sẽ đặt bàn."},{t:"Are you going to come to the meeting?",vi:"Bạn có định đến buổi họp không?"}]},
      {trap:[["I going to meet him.","I'm going to meet him.","Thiếu am, is, are trước going to."],["I will to call you.","I will call you.","Sau will không có to."]]},
      {tip:"<b>Phát âm hôm nay:</b> trong lúc nói nhanh, going to thường đọc thành /ˈɡʌnə/ (gonna). KC chỉ cần nghe hiểu, khi viết vẫn viết going to."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"We ___ going to open next month.",o:["are","will","do"],a:0,why:"We are going to ..."},
      {type:"mcq",q:"The phone is ringing. I ___ answer it.",o:["'ll","am going to","going to"],a:0,why:"Quyết định ngay lúc nói: will."},
      {type:"type",q:"She ___ going to meet the supplier tomorrow.",ans:["is"],why:"She is going to ..."},
      {type:"type",q:"I promise I ___ be late again. (sẽ không)",ans:["won't","will not"],why:"Hứa phủ định: won't."},
      {type:"mcq",q:"Look at those clouds! It ___ rain.",o:["is going to","will to","goes to"],a:0,why:"Đoán có dấu hiệu rõ: is going to."},
      {type:"order",q:"Sắp xếp thành câu",words:["I'm","going","to","book","a","table."],ans:["I'm going to book a table."],why:"am going to + động từ."},
      {type:"correct",q:"I will to send you the menu tonight.",ans:["I will send you the menu tonight","I'll send you the menu tonight"],why:"Bỏ to sau will."},
      {type:"mcq",q:"“What are your plans for the weekend?” Trả lời đúng:",o:["I'm going to visit my parents.","I visit my parents yesterday.","I'm visit my parents.","I going to visit."],a:0,why:"Kế hoạch đã định: be going to."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"So, what's the plan for next month?"},{t:"We're going to open a small bar on the third floor."},{t:"I'm going to meet the designer tomorrow morning."},{t:"Great. I'll send you the budget tonight."}],max:3},items:[
      {type:"mcq",q:"What are they going to open?",o:["A small bar","A café","A shop","A restaurant"],a:0,why:"a small bar"},
      {type:"mcq",q:"Where is it?",o:["On the third floor","On the first floor","Downstairs","Next door"],a:0,why:"on the third floor"},
      {type:"mcq",q:"When is the speaker going to meet the designer?",o:["Tomorrow morning","Tonight","Next month","Today"],a:0,why:"tomorrow morning"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"I'll send you the budget tonight.",ans:["I'll send you the budget tonight","I will send you the budget tonight"],why:"I'll send you the budget tonight."}
    ]},
    {type:"write",name:"Viết",title:"Kế hoạch tuần tới",prompt:"Viết 3 câu về kế hoạch tuần tới của KC. Dùng be going to, có thể thêm 1 câu với will.",min:18,
      bank:[["I'm going to","tôi định"],["We're going to","chúng tôi định"],["next week","tuần sau"],["tomorrow","ngày mai"],["meet","gặp"],["I'll","tôi sẽ"],["plan","kế hoạch"]],
      frames:["Next week, I'm going to ______.","On ______, we're going to ______.","After that, I'll ______."],
      need:[["\\b(going to|will|'ll|won't)\\b","Có going to hoặc will"]],
      checklist:["Có 3 câu","Có am, is, are trước going to","Sau will và going to là động từ nguyên mẫu","Có mốc thời gian"],
      model:"Next week, I'm going to visit our new bar. On Wednesday, we're going to meet two new suppliers. After that, I'll write a short report for the team."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"What are you going to do this weekend?",model:"This weekend I'm going to relax at home and read a book. On Sunday I'm going to visit my parents."},{q:"Your colleague is busy. Offer to help.",model:"Don't worry, I'll call the supplier for you."}]},
    GAME
  ]
},
{
  day:12, title:"Tính từ và trạng từ", book:"Tuần 2 · Nền tảng",
  vocab:[W("quick","/kwɪk/","nhanh (tính từ)","He's a quick learner.","Anh ấy học nhanh."),W("quickly","/ˈkwɪkli/","một cách nhanh chóng","She works quickly.","Cô ấy làm việc nhanh."),W("careful","/ˈkeəfl/","cẩn thận (tính từ)","Be careful, the cup is hot.","Cẩn thận, ly nóng đấy."),W("carefully","/ˈkeəfəli/","một cách cẩn thận","Please check the bill carefully.","Vui lòng kiểm tra hóa đơn cẩn thận."),W("well","/wel/","tốt, giỏi (trạng từ)","Our team works well together.","Đội chúng tôi làm việc với nhau rất tốt."),W("hard","/hɑːd/","chăm chỉ; khó","They work very hard.","Họ làm việc rất chăm chỉ.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"Tính từ tả người, vật. Trạng từ tả hành động",blocks:[
      {h:"1. Tính từ",p:["Tính từ đứng <b>trước danh từ</b> hoặc <b>sau to be</b>: a careful waiter. The waiter is careful.","Tính từ không có số nhiều: two careful waiters (không viết carefuls)."]},
      {h:"2. Trạng từ",p:["Trạng từ mô tả <b>cách làm một hành động</b>, thường đứng sau động từ: He works carefully.","Cách tạo: tính từ + <b>ly</b>: quick thành quickly, careful thành carefully, easy thành easily.","Trường hợp đặc biệt: good thành <b>well</b>; fast, hard giữ nguyên."]},
      {table:{head:["Tính từ","Trạng từ","Ví dụ"],rows:[["quick","quickly","She serves quickly."],["careful","carefully","Check it carefully."],["good","well","He speaks English well."],["hard","hard","They work hard."],["fast","fast","He drives fast."]]}},
      {ex:[{t:"Our new barista is very careful.",vi:"Nhân viên pha chế mới của chúng tôi rất cẩn thận."},{t:"She makes coffee quickly and well.",vi:"Cô ấy pha cà phê nhanh và ngon."},{t:"It's a hard job, but they work hard.",vi:"Đây là việc vất vả, nhưng họ làm rất chăm chỉ."}]},
      {trap:[["He speaks English very good.","He speaks English very well.","Mô tả cách nói (động từ) dùng trạng từ well."],["She works hardly.","She works hard.","hardly nghĩa là hầu như không, khác hẳn hard."]]},
      {tip:"<b>Mẹo hỏi:</b> mô tả cái gì (danh từ) thì dùng tính từ; mô tả làm thế nào (động từ) thì dùng trạng từ."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"She is a ___ driver.",o:["careful","carefully","care"],a:0,why:"Đứng trước danh từ driver: tính từ."},
      {type:"mcq",q:"She drives ___.",o:["carefully","careful","care"],a:0,why:"Mô tả cách lái: trạng từ."},
      {type:"type",q:"He speaks English very ___. (giỏi)",ans:["well"],why:"good thành well."},
      {type:"type",q:"Please answer ___. (quick)",ans:["quickly"],why:"quick + ly."},
      {type:"mcq",q:"They work very ___ every day.",o:["hard","hardly","hards"],a:0,why:"hard giữ nguyên."},
      {type:"order",q:"Sắp xếp thành câu",words:["Our","team","works","well","together."],ans:["Our team works well together."],why:"works well together."},
      {type:"correct",q:"She makes coffee very good.",ans:["She makes coffee very well"],why:"Mô tả hành động: well."},
      {type:"mcq",q:"Câu nào đúng?",o:["The food is good.","The food is well.","The food is goodly.","The food good."],a:0,why:"Sau to be dùng tính từ: good."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"How is the new waiter?"},{t:"He's very friendly, and he works quickly."},{t:"But he isn't very careful with the bills."},{t:"OK, I'll train him carefully next week."}],max:3},items:[
      {type:"mcq",q:"How does the new waiter work?",o:["Quickly","Slowly","Badly","Carefully"],a:0,why:"he works quickly"},
      {type:"mcq",q:"What is the problem?",o:["He isn't careful with the bills.","He isn't friendly.","He is slow.","He is late."],a:0,why:"he isn't very careful with the bills"},
      {type:"mcq",q:"What will the manager do?",o:["Train him next week","Fire him","Pay him more","Call his parents"],a:0,why:"I'll train him carefully next week"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"He's very friendly, and he works quickly.",ans:["He's very friendly, and he works quickly","He is very friendly, and he works quickly","He's very friendly and he works quickly"],why:"He's very friendly, and he works quickly."}
    ]},
    {type:"write",name:"Viết",title:"Nhận xét một nhân viên",prompt:"Viết 3 câu nhận xét một nhân viên hoặc đồng nghiệp. Dùng ít nhất 1 tính từ và 1 trạng từ.",min:18,
      bank:[["careful","cẩn thận"],["carefully","một cách cẩn thận"],["quick","nhanh"],["quickly","một cách nhanh"],["friendly","thân thiện"],["well","tốt"],["hard","chăm chỉ"]],
      frames:["______ is a very ______ person.","She works ______ and ______.","She speaks to customers ______."],
      need:[["\\b\\w+ly\\b|\\bwell\\b|\\bhard\\b","Có ít nhất 1 trạng từ (đuôi ly, well, hard)"]],
      checklist:["Có 3 câu","Tính từ đi với danh từ hoặc sau to be","Trạng từ đi sau động từ","Có dấu chấm cuối câu"],
      model:"Lan is a very friendly person. She works quickly and carefully. She speaks to customers politely, so everyone likes her."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"Describe your best employee.",model:"My best employee is very careful. She works hard and she speaks to customers politely."},{q:"Can you cook well?",model:"I can cook quite well, but I cook slowly."}]},
    GAME
  ]
},
{
  day:13, title:"So sánh hơn", book:"Tuần 2 · Nền tảng",
  vocab:[W("big","/bɪɡ/","to, lớn","Our new bar is bigger than the old one.","Quán bar mới lớn hơn quán cũ."),W("small","/smɔːl/","nhỏ","This cup is smaller.","Ly này nhỏ hơn."),W("fast","/fɑːst/","nhanh","Grab is faster than the bus.","Grab nhanh hơn xe buýt."),W("slow","/sləʊ/","chậm","The internet is slower today.","Hôm nay mạng chậm hơn."),W("comfortable","/ˈkʌmftəbl/","thoải mái, êm","These chairs are more comfortable.","Những cái ghế này êm hơn."),W("popular","/ˈpɒpjələ(r)/","được ưa chuộng","Iced tea is more popular than hot tea.","Trà đá được ưa chuộng hơn trà nóng.")],
  steps:[
    {type:"explain",name:"Ngữ pháp",title:"So sánh hơn: bigger than, more popular than",blocks:[
      {h:"1. Tính từ ngắn (1 âm tiết)",p:["Thêm <b>er</b> + <b>than</b>: cheap thành cheaper than, fast thành faster than.","Tận cùng e chỉ thêm r: nice thành nicer.","Một nguyên âm + một phụ âm cuối thì gấp đôi phụ âm: big thành bigger, hot thành hotter.","Tận cùng y đổi thành ier: busy thành busier, easy thành easier."]},
      {h:"2. Tính từ dài (2 âm tiết trở lên)",p:["Dùng <b>more</b> + tính từ + than: more comfortable than, more popular than, more expensive than."]},
      {table:{head:["Loại","Gốc","So sánh hơn"],rows:[["Ngắn","cheap","cheaper than"],["Gấp đôi phụ âm","big","bigger than"],["Đuôi y","busy","busier than"],["Dài","popular","more popular than"],["Đặc biệt","good / bad","better / worse than"]]}},
      {ex:[{t:"Our new bar is bigger than the old one.",vi:"Quán bar mới lớn hơn quán cũ."},{t:"Saturday is busier than Monday.",vi:"Thứ bảy đông hơn thứ hai."},{t:"This menu is better than the old menu.",vi:"Thực đơn này tốt hơn thực đơn cũ."}]},
      {trap:[["This chair is more comfortabler.","This chair is more comfortable.","Không dùng cả more và er."],["Tea is more cheap than coffee.","Tea is cheaper than coffee.","Tính từ ngắn dùng er."],["Our café is gooder.","Our café is better.","good thành better."]]},
      {tip:"<b>Phát âm hôm nay:</b> than đọc nhẹ /ðən/ trong câu: bigger than đọc liền /ˈbɪɡə ðən/."}
    ]},
    {type:"drill",name:"Thực hành ngữ pháp",intro:"8 câu. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"type",q:"Our new bar is ___ than the old one. (big)",ans:["bigger"],why:"big: gấp đôi g, thêm er."},
      {type:"type",q:"Saturday is ___ than Monday. (busy)",ans:["busier"],why:"busy: đổi y thành ier."},
      {type:"mcq",q:"This chair is ___ than that one.",o:["more comfortable","comfortabler","more comfortabler"],a:0,why:"Tính từ dài: more + tính từ."},
      {type:"mcq",q:"The new menu is ___ than the old one.",o:["better","gooder","more good"],a:0,why:"good thành better."},
      {type:"type",q:"Grab is ___ than the bus. (fast)",ans:["faster"],why:"fast + er."},
      {type:"order",q:"Sắp xếp thành câu",words:["Iced","tea","is","more","popular","than","hot","tea."],ans:["Iced tea is more popular than hot tea."],why:"more popular than."},
      {type:"correct",q:"Coffee is more cheap than tea here.",ans:["Coffee is cheaper than tea here"],why:"cheap là tính từ ngắn: cheaper."},
      {type:"mcq",q:"Today is ___ than yesterday. (bad)",o:["worse","badder","more bad"],a:0,why:"bad thành worse."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"Which place is better for the party, the bar or the café?"},{t:"The bar is bigger, but the café is more comfortable."},{t:"The café is also cheaper."},{t:"OK, let's book the café. It's quieter too."}],max:3},items:[
      {type:"mcq",q:"Which place is bigger?",o:["The bar","The café","They're the same","The office"],a:0,why:"The bar is bigger"},
      {type:"mcq",q:"Which place is cheaper?",o:["The café","The bar","Both","Neither"],a:0,why:"The café is also cheaper."},
      {type:"mcq",q:"What do they decide?",o:["Book the café","Book the bar","Have the party at home","Wait"],a:0,why:"let's book the café"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"The bar is bigger, but the café is more comfortable.",ans:["The bar is bigger, but the café is more comfortable","The bar is bigger but the cafe is more comfortable","The bar is bigger, but the cafe is more comfortable"],why:"The bar is bigger, but the café is more comfortable."}
    ]},
    {type:"write",name:"Viết",title:"So sánh hai quán",prompt:"Viết 3 câu so sánh hai quán ăn, quán cà phê hoặc hai sản phẩm KC biết.",min:18,
      bank:[["bigger than","lớn hơn"],["cheaper than","rẻ hơn"],["more comfortable than","thoải mái hơn"],["more popular than","được ưa chuộng hơn"],["better than","tốt hơn"],["but","nhưng"]],
      frames:["______ is ______er than ______.","______ is more ______ than ______.","______ is ______, but ______ is better."],
      need:[["\\b(\\w+er|more \\w+|better|worse) than\\b","Có so sánh hơn với than"]],
      checklist:["Có 3 câu","Tính từ ngắn thêm er, tính từ dài dùng more","Có than","Có dấu chấm cuối câu"],
      model:"Vintage Culture is smaller than a normal club. It is more comfortable than many bars in District 1. The music is better and the drinks are more creative."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"Is your city bigger than your hometown?",model:"Yes, Ho Chi Minh City is much bigger and busier than my hometown, but my hometown is quieter."},{q:"Coffee or tea: which is more popular in Vietnam?",model:"I think coffee is more popular than tea, especially iced coffee with milk."}]},
    GAME
  ]
},
{
  day:14, title:"Ôn tập tuần 2", book:"Tuần 2 · Nền tảng",
  vocab:[W("service","/ˈsɜːvɪs/","dịch vụ, cách phục vụ","The service here is quick.","Phục vụ ở đây nhanh."),W("quality","/ˈkwɒləti/","chất lượng","The quality is better than before.","Chất lượng tốt hơn trước."),W("delicious","/dɪˈlɪʃəs/","ngon","The cake is delicious.","Bánh rất ngon."),W("crowded","/ˈkraʊdɪd/","đông đúc","It's crowded on Friday nights.","Tối thứ sáu rất đông."),W("quiet","/ˈkwaɪət/","yên tĩnh","The café is quieter in the morning.","Buổi sáng quán yên tĩnh hơn."),W("review","/rɪˈvjuː/","bài đánh giá","She wrote a good review.","Cô ấy viết một bài đánh giá tốt.")],
  steps:[
    {type:"explain",name:"Ôn tập",title:"Tóm tắt tuần 2",blocks:[
      {table:{head:["Chủ điểm","Nhớ nhanh","Ví dụ"],rows:[["There is / are","số ít is, số nhiều are","There are some tables."],["some / any","khẳng định some; phủ định, hỏi any","Are there any chairs?"],["How much / many","không đếm được much; đếm được many","How many eggs?"],["can / could","+ động từ nguyên mẫu","Could you help me?"],["going to / will","kế hoạch / quyết định ngay","I'm going to meet him. I'll call."],["tính từ / trạng từ","tả danh từ / tả hành động","careful, carefully"],["so sánh hơn","er than / more ... than","bigger than, more popular than"]]}},
      {h:"Đọc hiểu: bài đánh giá ngắn",p:["<i>There are a lot of cafés on my street, but Moon Café is my favourite. It is smaller than the other cafés, but it is more comfortable. The staff work quickly and the cakes are delicious. It is crowded at weekends, so I'm going to go on Monday morning. I'll bring my laptop.</i>"]},
      {ex:[{t:"It is smaller than the other cafés, but it is more comfortable.",vi:"Quán nhỏ hơn các quán khác nhưng thoải mái hơn."},{t:"It is crowded at weekends, so I'm going to go on Monday morning.",vi:"Cuối tuần đông nên tôi định đi sáng thứ hai."}]},
      {tip:"<b>Cách ôn:</b> làm hết phần dưới, câu nào sai sẽ vào sổ lỗi sai. Cuối tuần mở Ôn lỗi sai làm lại một lượt."}
    ]},
    {type:"drill",name:"Ôn tập tuần 2",intro:"10 câu tổng hợp. Câu sai sẽ quay lại cuối phần.",items:[
      {type:"mcq",q:"There ___ some milk in the fridge.",o:["is","are","have"],a:0,why:"milk không đếm được: is."},
      {type:"mcq",q:"How ___ customers came yesterday?",o:["many","much","lot"],a:0,why:"customers đếm được: many."},
      {type:"type",q:"Are there ___ free tables? (hỏi)",ans:["any"],why:"Câu hỏi dùng any."},
      {type:"type",q:"She ___ speak Korean, but she can speak Chinese. (không thể)",ans:["can't","cannot"],why:"can't."},
      {type:"mcq",q:"The phone is ringing. I ___ get it.",o:["'ll","'m going to","going"],a:0,why:"Quyết định ngay: will."},
      {type:"mcq",q:"He works very ___.",o:["carefully","careful","care"],a:0,why:"Tả hành động: trạng từ."},
      {type:"type",q:"This café is ___ than that one. (quiet)",ans:["quieter"],why:"quiet + er."},
      {type:"mcq",q:"Moon Café is ___ than the other cafés.",o:["more comfortable","comfortabler","most comfortable"],a:0,why:"more comfortable than."},
      {type:"correct",q:"I going to visit the new bar tomorrow.",ans:["I'm going to visit the new bar tomorrow","I am going to visit the new bar tomorrow"],why:"Thiếu am."},
      {type:"mcq",q:"Theo bài đọc, vì sao người viết đi vào sáng thứ hai?",o:["Cuối tuần quán đông","Quán đóng cửa cuối tuần","Bánh ngon hơn","Quán lớn hơn"],a:0,why:"It is crowded at weekends."}
    ]},
    ...VOCAB_STEPS,
    {type:"drill",name:"Nghe",intro:"Nghe tối đa 3 lần rồi trả lời.",head:{audio:[{t:"I'm going to write a review of the new restaurant."},{t:"The food is delicious and the service is quick."},{t:"But it's more expensive than the restaurant next door."},{t:"And it's very crowded, so you can't talk easily."}],max:3},items:[
      {type:"mcq",q:"What is the speaker going to write?",o:["A review","A menu","An email","A report"],a:0,why:"write a review"},
      {type:"mcq",q:"What is good about the restaurant?",o:["Delicious food and quick service","It's cheap","It's quiet","It's big"],a:0,why:"The food is delicious and the service is quick."},
      {type:"mcq",q:"What is the problem?",o:["It's expensive and crowded","The food is bad","The service is slow","It's far away"],a:0,why:"more expensive ... very crowded"},
      {type:"dictation",q:"Nghe và chép lại câu:",say:"The food is delicious and the service is quick.",ans:["The food is delicious and the service is quick"],why:"The food is delicious and the service is quick."}
    ]},
    {type:"write",name:"Viết",title:"Bài đánh giá ngắn",prompt:"Viết 4 câu đánh giá một quán KC thích. Dùng ít nhất 2 chủ điểm của tuần 2 (There is, can, going to, trạng từ, so sánh hơn).",min:25,
      bank:[["There are","có"],["delicious","ngon"],["quickly","nhanh"],["more ... than","... hơn"],["crowded","đông"],["I'm going to","tôi định"],["service","phục vụ"]],
      frames:["There are a lot of ______ on my street, but ______ is my favourite.","It is ______er than ______, and the ______ is delicious.","The staff work ______.","Next week, I'm going to ______."],
      need:[["\\b(\\w+er|more \\w+) than\\b","Có so sánh hơn"],["\\b(there is|there are|there's|can|going to|will|\\w+ly)\\b","Có thêm một chủ điểm khác của tuần 2"]],
      checklist:["Có 4 câu","Có so sánh hơn","Có ít nhất một chủ điểm khác","Không lỗi chia động từ"],
      model:"There are a lot of bars in District 1, but Vintage Culture is my favourite. It is quieter than other bars, and the cocktails are delicious. The bartenders work quickly and carefully. Next week, I'm going to bring my friends there."},
    {type:"speak",name:"Nói",intro:"Nghe mẫu, nói đuổi theo, rồi ghi âm.",items:[{q:"Tell me about your favourite café.",model:"My favourite café is small but very comfortable. There are a lot of plants, and the coffee is delicious. It's quieter than the cafés near my office."},{q:"What are you going to do next weekend?",model:"Next weekend I'm going to visit a new restaurant with my team. I'll write a review after that."}]},
    GAME
  ]
}
];
