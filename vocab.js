
document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // BE BYEOL - THEMED VOCABULARY
    // ========================================

    const levelTabs = document.querySelectorAll(".level-tab");
    const unitList = document.getElementById("unitList");
    const selectedLevel = document.getElementById("selectedLevel");
    const unitCount = document.getElementById("unitCount");


    // ========================================
    // UNIT INFORMATION
    // ========================================

    const unitNames = {
        "1A": [
            "인사",
            "교실과 방",
            "가게",
            "일상생활",
            "식당",
            "날짜와 요일",
            "시간",
            "날씨"
        ],
           "1B": [
    "병원",
    "한국 생활",
    "교통",
    "전화",
    "옷과 외모",
    "초대와 약속",
    "가족",
    "여행"
        ],
           "2A": [
    "소개",
    "취미",
    "여행 경험",
    "쇼핑",
    "우체국과 은행",
    "하루 일과",
    "길 찾기",
    "모임",
    "건강한 생활"
],
"2B": [
    "학교생활",
    "음식",
    "외모와 성격",
    "감정",
    "인생",
    "집",
    "예절",
    "문화",
    "추억과 꿈"
],
"3A": [
    "새로운 출발",
    "날씨와 여행",
    "인터넷 콘텐츠",
    "약속과 만남",
    "음식과 조리법",
    "여가 생활",
    "소비와 절약",
    "한국 생활",
    "사건과 사고"
        ],
"3B": [
    "고장과 수리",
    "실수와 고민",
    "습관의 중요성",
    "연애와 결혼",
    "고향의 어제와 오늘",
    "건강한 몸과 마음",
    "일과 직업",
    "특별한 날",
    "연극"
]

    };
 

    // ========================================
    // VOCABULARY DATA
    // ========================================

    const vocabularyData = {

        "1A-1": [

            ["안녕하세요", "မင်္ဂလာပါ", "Hello", "Noun (Greeting)", "안녕하세요, 만나서 반갑습니다."],
            ["이름", "နာမည်", "Name", "Noun", "이름이 뭐예요?"],
            ["사람", "လူ၊ လူမျိုး", "Person", "Noun", "저는 미얀마 사람이에요."],
            ["나라", "နိုင်ငံ", "Country", "Noun", "어느 나라 사람이에요?"],
            ["한국", "ကိုရီးယား", "Korea", "Noun", "저는 한국에 가고 싶어요."],
            ["미얀마", "မြန်မာ", "Myanmar", "Noun", "제 고향은 미얀마예요."],
            ["미국", "အမေရိကန်", "USA", "Noun", "마크 씨는 미국 사람이에요."],
            ["일본", "ဂျပန်", "Japan", "Noun", "유미 씨는 일본 사람이에요."],
            ["중국", "တရုတ်", "China", "Noun", "왕밍 씨는 중국 사람이에요."],
            ["태국", "ထိုင်း", "Thailand", "Noun", "수진 씨는 태국에 있어요."],
            ["학생", "ကျောင်းသား/သူ", "Student", "Noun", "저는 대학교 학생이에요."],
            ["선생님", "ဆရာ/ဆရာမ", "Teacher", "Noun", "이분은 한국어 선생님이에요."],
            ["회사원", "ကုမ္ပဏီဝန်ထမ်း", "Office worker", "Noun", "오빠는 회사원이에요."],
            ["의사", "ဆရာဝန်", "Doctor", "Noun", "어머니는 의사예요."],
            ["간호사", "သူနာပြု", "Nurse", "Noun", "언니는 간호사예요."],
            ["요리사", "စားဖိုမှူး", "Chef / Cook", "Noun", "형은 요리사예요."],
            ["기자", "သတင်းထောက်", "Reporter / Journalist", "Noun", "민수 씨는 기자예요."],
            ["친구", "သူငယ်ချင်း", "Friend", "Noun", "이 사람은 제 친구예요."],
            ["네", "ဟုတ်ကဲ့", "Yes", "Noun (Exclamation)", "네, 저는 학생이에요."],
            ["아니요", "မဟုတ်ပါ", "No", "Noun (Exclamation)", "아니요, 저는 회사원이 아니에요."],
            ["만나다", "တွေ့ဆုံသည်", "To meet", "Action Verb", "오늘 친구를 만나요."],
            ["반갑다", "ဝမ်းသာသည်/ရင်းနှီးသည်", "To be glad to meet", "Quality Verb", "만나서 반갑습니다."],
            ["인사하다", "နှုတ်ဆက်သည်", "To greet", "Action Verb", "선생님께 인사해요."],
            ["소개하다", "မိတ်ဆက်သည်", "To introduce", "Action Verb", "제 친구를 소개할게요."],
            ["저", "ကျွန်တော်/ကျွန်မ (ယဉ်ကျေး)", "I (humble)", "Noun", "저는 이유진이에요."],
            ["나", "ငါ/ကျွန်တော် (ရင်းနှီး)", "I (informal)", "Noun", "나는 학생이야."],
            ["씨", "ကို/မ (ယဉ်ကျေးမှုနာမည်နောက်ဆက်)", "Mr./Ms. (title)", "Noun", "유진 씨는 학생이에요?"],
            ["선생님", "ဆရာ/ဆရာမ (ဂုဏ်ပြု)", "Teacher / Sir", "Noun", "선생님, 질문이 있어요."],
            ["국적", "နိုင်ငံသား/လူမျိုး", "Nationality", "Noun", "국적이 뭐예요?"],
            ["직업", "အလုပ်အကိုင်", "Occupation / Job", "Noun", "직업이 뭐예요?"],
            ["영국", "ဗြိတိန်/အင်္ဂလန်", "UK", "Noun", "그분은 영국 사람이에요."],
            ["캐나다", "ကနေဒါ", "Canada", "Noun", "캐나다에서 왔어요."],
            ["호주", "ဩစတြေးလျ", "Australia", "Noun", "호주 날씨가 좋아요."],
            ["베트남", "ဗီယက်နမ်", "Vietnam", "Noun", "베트남 음식이 맛있어요."],
            ["필리핀", "ဖိလစ်ပိုင်", "Philippines", "Noun", "필리핀 친구가 있어요."],
            ["대학생", "တက္ကသိုလ်ကျောင်းသား", "University student", "Noun", "저는 대학생이에요."],
            ["은행원", "ဘဏ်ဝန်ထမ်း", "Bank clerk", "Noun", "누나는 은행원이에요."],
            ["군인", "စစ်သား", "Soldier", "Noun", "삼촌은 군인이에요."],
            ["누구", "ဘယ်သူ", "Who", "Noun", "저 사람은 누구예요?"],
            ["정말", "တကယ်/အမှန်ပဲ", "Really / Truly", "Adverb", "정말 반가워요!"]

        ],
        
"1A-2": [

    ["교실", "စာသင်ခန်း", "Classroom", "Noun", "교실이 아주 넓어요."],
    ["방", "အခန်း", "Room", "Noun", "제 방에 침대가 있어요."],
    ["기숙사", "အဆောင်", "Dormitory", "Noun", "저는 기숙사에 살아요."],
    ["시계", "နာရီ", "Clock / Watch", "Noun", "이거는 시계예요."],
    ["가방", "လွယ်အိတ်/အိတ်", "Bag", "Noun", "이 가방은 나나 씨 가방이에요."],
    ["책상", "စားပွဲ", "Desk", "Noun", "책상 위에 책이 있어요."],
    ["의자", "ကုလားထိုင်", "Chair", "Noun", "교실에 의자가 많아요."],
    ["책", "စာအုပ်", "Book", "Noun", "이거는 한국어 책이에요."],
    ["공책", "မှတ်စုစာအုပ်", "Notebook", "Noun", "공책에 단어를 써요."],
    ["연필", "ခဲတံ", "Pencil", "Noun", "연필이 있어요?"],
    ["볼펜", "ဘောပင်", "Ballpoint pen", "Noun", "볼펜으로 이름을 써요."],
    ["지우개", "ခဲဖျက်", "Eraser", "Noun", "이거는 지우개예요."],
    ["칠판", "သင်ပုန်း", "Blackboard", "Noun", "칠판을 보세요."],
    ["창문", "ပြတင်းပေါက်", "Window", "Noun", "창문 밖에 나무가 있어요."],
    ["문", "တံခါး", "Door", "Noun", "문을 닫으세요."],
    ["침대", "အိပ်ရာ/ကုတင်", "Bed", "Noun", "방에 침대가 있어요."],
    ["컴퓨터", "ကွန်ပျူတာ", "Computer", "Noun", "책상 위에 컴퓨터가 있어요."],
    ["휴대폰", "မိုဘိုင်းဖုန်း", "Mobile phone", "Noun", "제 휴대폰은 여기 있어요."],
    ["우산", "ထီး", "Umbrella", "Noun", "가방 안에 우산이 있어요."],
    ["지갑", "ပိုက်ဆံအိတ်", "Wallet", "Noun", "지갑이 책상 위에 없어요."],
    ["물건", "ပစ္စည်း", "Thing / Object", "Noun", "교실에 물건이 많아요."],
    ["사전", "အဘိဓာန်", "Dictionary", "Noun", "한국어 사전이 있어요."],
    ["지도", "မြေပုံ", "Map", "Noun", "벽에 지도가 있어요."],
    ["거울", "မှန်", "Mirror", "Noun", "방에 거울이 있어요."],
    ["텔레비전", "တီဗွီ", "Television", "Noun", "거실에 텔레비전이 있어요."],
    ["냉장고", "ရေခဲသေတ္တာ", "Refrigerator", "Noun", "부엌에 냉장고가 있어요."],
    ["세탁기", "အဝတ်လျှော်စက်", "Washing machine", "Noun", "세탁기가 어디 있어요?"],
    ["소파", "ဆိုဖာ", "Sofa", "Noun", "소파에 앉으세요."],
    ["램프", "မီးအိမ်", "Lamp", "Noun", "책상 위에 램프가 있어요."],
    ["열쇠", "သော့", "Key", "Noun", "방 열쇠가 없어요."],
    ["신발", "ဖိနပ်", "Shoes", "Noun", "현관에 신발이 있어요."],
    ["모자", "ဦးထုပ်", "Hat / Cap", "Noun", "모자를 썼어요."],
    ["안경", "မျက်မှန်", "Glasses", "Noun", "안경이 어디 있어요?"],
    ["사진", "ဓာတ်ပုံ", "Photo / Picture", "Noun", "가족 사진이에요."],
    ["잡지", "မဂ္ဂဇင်း", "Magazine", "Noun", "잡지를 읽어요."],
    ["신문", "သတင်းစာ", "Newspaper", "Noun", "아침에 신문을 봐요."],
    ["비밀번호", "စကားဝှက်", "Password", "Noun", "와이파이 비밀번호가 뭐예요?"],
    ["넓다", "ကျယ်ဝန်းသည်", "To be wide / spacious", "Quality Verb", "이 방은 넓어요."],
    ["좁다", "ကျဉ်းမြောင်းသည်", "To be narrow", "Quality Verb", "길이 좁아요."],
    ["여기", "ဒီနေရာ", "Here", "Noun", "가방이 여기 있어요."]

],
    
"1A-3": [

    ["가게", "ဆိုင်", "Store / Shop", "Noun", "집 근처에 가게가 있어요."],
    ["편의점", "စတိုးဆိုင်ငယ်", "Convenience store", "Noun", "집 앞에 편의점이 있어요."],
    ["빵", "မုန့်/ပေါင်မုန့်", "Bread", "Noun", "이 빵 하나 주세요."],
    ["우유", "နို့", "Milk", "Noun", "편의점에서 우유를 사요."],
    ["물", "ရေ", "Water", "Noun", "물 하나 주세요."],
    ["과자", "မုန့် (အကြွပ်/သရေစာ)", "Snack / Biscuit", "Noun", "과자하고 주스 주세요."],
    ["사과", "ပန်းသီး", "Apple", "Noun", "사과 두 개 주세요."],
    ["오렌지", "လိမ္မော်သီး", "Orange", "Noun", "오렌지가 맛있어요."],
    ["커피", "ကော်ဖီ", "Coffee", "Noun", "커피 한 잔 주세요."],
    ["차", "လက်ဖက်ရည်", "Tea", "Noun", "따뜻한 차를 마셔요."],
    ["사다", "ဝယ်သည်", "To buy", "Action Verb", "마트에서 과일을 사요."],
    ["주다", "ပေးသည်", "To give", "Action Verb", "빵 하나 주세요."],
    ["있다", "ရှိသည်", "To exist / have", "Quality Verb", "앞에 약국이 있어요."],
    ["없다", "မရှိသည်", "To not exist", "Quality Verb", "지갑에 돈이 없어요."],
    ["앞", "အရှေ့", "Front", "Noun", "집 앞에 편의점이 있어요."],
    ["뒤", "အနောက်", "Back / Behind", "Noun", "학교 뒤에 공원이 있어요."],
    ["옆", "အဘေး", "Next to / Side", "Noun", "은행 옆에 카페가 있어요."],
    ["위", "အပေါ်", "On / Top", "Noun", "책상 위에 컵이 있어요."],
    ["아래", "အောက်", "Under / Below", "Noun", "의자 아래에 가방이 있어요."],
    ["안", "အထဲ", "Inside", "Noun", "가방 안에 책이 있어요."],
    ["마트", "စူပါမားကတ်", "Mart / Supermarket", "Noun", "마트에서 장을 봐요."],
    ["시장", "ဈေး", "Market", "Noun", "주말에 시장에 가요."],
    ["은행", "ဘဏ်", "Bank", "Noun", "은행 옆에 약국이 있어요."],
    ["약국", "ဆေးဆိုင်", "Pharmacy", "Noun", "약국에서 약을 사요."],
    ["병원", "ဆေးရုံ", "Hospital", "Noun", "병원이 멀어요."],
    ["우체국", "စာတိုက်", "Post office", "Noun", "우체국에 가요."],
    ["서점", "စာအုပ်ဆိုင်", "Bookstore", "Noun", "서점에서 책을 샀어요."],
    ["바나나", "ငှက်ပျောသီး", "Banana", "Noun", "바나나 세 개 주세요."],
    ["포도", "စပျစ်သီး", "Grapes", "Noun", "포도가 달아요."],
    ["계란", "ကြက်ဥ", "Egg", "Noun", "계란 한 판 주세요."],
    ["라면", "ခေါက်ဆွဲခြောက်", "Instant noodles", "Noun", "라면을 끓여요."],
    ["아이스크림", "ရေခဲမုန့်", "Ice cream", "Noun", "아이스크림 먹어요."],
    ["콜라", "ကိုလာ", "Cola", "Noun", "콜라 한 병 주세요."],
    ["개", "လုံး/ခု (ရေတွက်ပုံ)", "Counter (general items)", "Noun", "사과 두 개 주세요."],
    ["병", "ပုလင်း (ရေတွက်ပုံ)", "Counter (bottles)", "Noun", "물 세 병 주세요."],
    ["잔", "ခွက် (ရေတွက်ပုံ)", "Counter (cups/glasses)", "Noun", "커피 한 잔 주세요."],
    ["원", "ဝမ် (ကိုရီးယားငွေကြေး)", "Won (currency)", "Noun", "오천 원이에요."],
    ["얼마", "ဘယ်လောက်", "How much", "Noun", "이거 얼마예요?"],
    ["찾다", "ရှာသည်", "To look for / find", "Action Verb", "물건을 찾아요."],
    ["꼭", "မဖြစ်မနေ/သေချာပေါက်", "Definitely / Surely", "Adverb", "꼭 오세요."]

        ],

"1A-4": [

    ["가다", "သွားသည်", "To go", "Action Verb", "오늘 회사에 가요."],
    ["오다", "လာသည်", "To come", "Action Verb", "친구가 집에 와요."],
    ["공부하다", "စာလေ့လာသည်", "To study", "Action Verb", "저는 한국어를 공부해요."],
    ["일하다", "အလုပ်လုပ်သည်", "To work", "Action Verb", "오빠는 회사에서 일해요."],
    ["자다", "အိပ်သည်", "To sleep", "Action Verb", "방에서 자요."],
    ["먹다", "စားသည်", "To eat", "Action Verb", "식당에서 밥을 먹어요."],
    ["마시다", "သောက်သည်", "To drink", "Action Verb", "카페에서 커피를 마셔요."],
    ["읽다", "ဖတ်သည်", "To read", "Action Verb", "도서관에서 책을 읽어요."],
    ["쓰다", "ရေးသည်", "To write", "Action Verb", "공책에 일기를 써요."],
    ["보다", "ကြည့်သည်", "To watch / see", "Action Verb", "집에서 영화를 봐요."],
    ["듣다", "နားထောင်သည်", "To listen", "Action Verb", "음악을 들어요."],
    ["운동하다", "အားကစားလုပ်သည်", "To exercise", "Action Verb", "공원에서 운동해요."],
    ["쉬다", "အနားယူသည်", "To rest", "Action Verb", "집에서 쉬어요."],
    ["이야기하다", "စကားပြောသည်", "To talk / chat", "Action Verb", "친구하고 이야기해요."],
    ["집", "အိမ်", "House / Home", "Noun", "지금 집에 가요."],
    ["학교", "ကျောင်း", "School", "Noun", "학교에서 공부해요."],
    ["회사", "ကုမ္ပဏီ/ရုံး", "Company / Office", "Noun", "회사에 가요."],
    ["도서관", "စာကြည့်တိုက်", "Library", "Noun", "도서관에서 책을 빌려요."],
    ["카페", "ကော်ဖီဆိုင်", "Cafe", "Noun", "카페에서 친구를 만나요."],
    ["공원", "ပန်းခြံ", "Park", "Noun", "공원에서 산책해요."],
    ["배우다", "သင်ယူသည်", "To learn", "Action Verb", "한국어를 배워요."],
    ["가르치다", "သင်ကြားသည်", "To teach", "Action Verb", "친구에게 영어를 가르쳐요."],
    ["질문하다", "မေးခွန်းမေးသည်", "To ask a question", "Action Verb", "선생님께 질문해요."],
    ["대답하다", "ဖြေကြားသည်", "To answer", "Action Verb", "질문에 대답해요."],
    ["쓰다 (적다)", "ရေးမှတ်သည်", "To write down", "Action Verb", "노트에 메모를 써요."],
    ["걷다", "လမ်းလျှောက်သည်", "To walk", "Action Verb", "공원에서 걸어요."],
    ["타다", "စီးသည်", "To ride / take", "Action Verb", "버스를 타요."],
    ["기다리다", "စောင့်သည်", "To wait", "Action Verb", "친구를 기다려요."],
    ["보내다", "ပို့သည်/ဖြတ်သန်းသည်", "To send / spend time", "Action Verb", "메시지를 보내요."],
    ["영화관", "ရုပ်ရှင်ရုံ", "Movie theater", "Noun", "영화관에 가요."],
    ["백화점", "ကုန်တိုက်", "Department store", "Noun", "백화점에 가요."],
    ["교실", "စာသင်ခန်း", "Classroom", "Noun", "교실로 들어가요."],
    ["기차역", "ရထားဘူတာ", "Train station", "Noun", "기차역에 도착했어요."],
    ["공항", "လေဆိပ်", "Airport", "Noun", "공항에 가요."],
    ["숙제", "အိမ်စာ", "Homework", "Noun", "숙제를 해요."],
    ["수업", "အတန်း/သင်ခန်းစာ", "Class / Lesson", "Noun", "수업이 있어요."],
    ["시험", "စာမေးပွဲ", "Exam / Test", "Noun", "내일 시험이에요."],
    ["음악", "ဂီတ/သီချင်း", "Music", "Noun", "음악을 들어요."],
    ["지금", "အခု", "Now", "Adverb", "지금 뭐 해요?"],
    ["같이", "အတူတူ", "Together", "Adverb", "같이 공부해요."]

],
    "1A-5": [
        { korean: "식당", myanmar: "စားသောက်ဆိုင်", english: "Restaurant", partOfSpeech: "Noun", example: "식당에 가서 주문해요." },
        { korean: "비빔밥", myanmar: "ထမင်းသုပ်", english: "Bibimbap", partOfSpeech: "Noun", example: "비빔밥이 맛있어요." },
        { korean: "불고기", myanmar: "ဘူလ်ဂိုဂီ (အမဲသားကင်)", english: "Bulgogi", partOfSpeech: "Noun", example: "불고기하고 밥을 먹어요." },
        { korean: "김치찌개", myanmar: "ကင်ချီဟင်းရည်", english: "Kimchi stew", partOfSpeech: "Noun", example: "김치찌개가 매워요." },
        { korean: "냉면", myanmar: "ခေါက်ဆွဲအေး", english: "Cold noodles", partOfSpeech: "Noun", example: "여름에 냉면을 먹어요." },
        { korean: "주스", myanmar: "ဖျော်ရည်", english: "Juice", partOfSpeech: "Noun", example: "주스 세 병에 오천 원이에요." },
        { korean: "메뉴", myanmar: "မီနူး (စားဖွယ်စာရင်း)", english: "Menu", partOfSpeech: "Noun", example: "메뉴판 좀 주세요." },
        { korean: "가격", myanmar: "ဈေးနှုန်း", english: "Price", partOfSpeech: "Noun", example: "이 가방의 가격이 얼마예요?" },
        { korean: "돈", myanmar: "ပိုက်ဆံ", english: "Money", partOfSpeech: "Noun", example: "돈이 없어요." },
        { korean: "주문하다", myanmar: "မှာယူသည်", english: "To order", partOfSpeech: "Action Verb", example: "음식을 주문해요." },
        { korean: "맛있다", myanmar: "အရသာရှိသည်", english: "To be delicious", partOfSpeech: "Quality Verb", example: "이 식당 음식이 맛있어요." },
        { korean: "맛없다", myanmar: "အရသာမရှိသည်", english: "To not be delicious", partOfSpeech: "Quality Verb", example: "이 빵은 맛없어요." },
        { korean: "맵다", myanmar: "စပ်သည်", english: "To be spicy", partOfSpeech: "Quality Verb", example: "떡볶이가 아주 매워요." },
        { korean: "달다", myanmar: "ချိုသည်", english: "To be sweet", partOfSpeech: "Quality Verb", example: "케이크가 달아요." },
        { korean: "짜다", myanmar: "ငန်သည်", english: "To be salty", partOfSpeech: "Quality Verb", example: "국이 조금 짜요." },
        { korean: "쓰다", myanmar: "ခါးသည်", english: "To be bitter", partOfSpeech: "Quality Verb", example: "약이 써요." },
        { korean: "비싸다", myanmar: "ဈေးကြီးသည်", english: "To be expensive", partOfSpeech: "Quality Verb", example: "이 옷은 비싸요." },
        { korean: "싸다", myanmar: "ဈေးပေါသည်", english: "To be cheap", partOfSpeech: "Quality Verb", example: "마트 과일이 싸요." },
        { korean: "좋다", myanmar: "ကောင်းသည်", english: "To be good", partOfSpeech: "Quality Verb", example: "기분이 좋아요." },
        { korean: "많다", myanmar: "များသည်", english: "To be many / a lot", partOfSpeech: "Quality Verb", example: "식당에 사람이 많아요." },
        { korean: "김밥", myanmar: "ကင်ဘတ်", english: "Gimbap", partOfSpeech: "Noun", example: "김밥 두 줄 주세요." },
        { korean: "떡볶이", myanmar: "တော့ပိုကီ", english: "Tteokbokki", partOfSpeech: "Noun", example: "떡볶이가 매워요." },
        { korean: "삼겹살", myanmar: "ဝက်သားသုံးထပ်သားကင်", english: "Pork belly BBQ", partOfSpeech: "Noun", example: "저녁에 삼겹살 먹어요." },
        { korean: "갈비탕", myanmar: "နံရိုးစွပ်ပြုတ်", english: "Short rib soup", partOfSpeech: "Noun", example: "갈비탕이 따뜻해요." },
        { korean: "된장찌개", myanmar: "ပဲငပိဟင်းရည်", english: "Soybean paste stew", partOfSpeech: "Noun", example: "된장찌개 하나 주세요." },
        { korean: "국", myanmar: "ဟင်းရည်/စွပ်ပြုတ်", english: "Soup", partOfSpeech: "Noun", example: "국이 시원해요." },
        { korean: "밥", myanmar: "ထမင်း", english: "Cooked rice / Meal", partOfSpeech: "Noun", example: "밥 먹었어요?" },
        { korean: "반찬", myanmar: "ဟင်းပွဲငယ်/အရံဟင်း", english: "Side dish", partOfSpeech: "Noun", example: "반찬이 맛있어요." },
        { korean: "숟가락", myanmar: "ဇွန်း", english: "Spoon", partOfSpeech: "Noun", example: "숟가락 주세요." },
        { korean: "젓가락", myanmar: "တူ", english: "Chopsticks", partOfSpeech: "Noun", example: "젓가락이 필요해요." },
        { korean: "그릇", myanmar: "ပန်းကန်လုံး", english: "Bowl", partOfSpeech: "Noun", example: "밥 한 그릇 주세요." },
        { korean: "영수증", myanmar: "ဘောင်ချာ/ပြေစာ", english: "Receipt", partOfSpeech: "Noun", example: "영수증 주세요." },
        { korean: "계산하다", myanmar: "ရှင်းသည်/တွက်ချက်သည်", english: "To pay / calculate", partOfSpeech: "Action Verb", example: "카드로 계산해요." },
        { korean: "고르다", myanmar: "ရွေးချယ်သည်", english: "To choose / select", partOfSpeech: "Action Verb", example: "메뉴를 골라요." },
        { korean: "배고프다", myanmar: "ဗိုက်ဆာသည်", english: "To be hungry", partOfSpeech: "Quality Verb", example: "너무 배고파요." },
        { korean: "배부르다", myanmar: "ဗိုက်ပြည့်သည်", english: "To be full", partOfSpeech: "Quality Verb", example: "배불러요." },
        { korean: "싱겁다", myanmar: "ပေါ့သည် (အရသာ)", english: "To be bland / unsalted", partOfSpeech: "Quality Verb", example: "국이 조금 싱거워요." },
        { korean: "시다", myanmar: "ချဉ်သည်", english: "To be sour", partOfSpeech: "Quality Verb", example: "레몬이 셔요." },
        { korean: "너무", myanmar: "အလွန်/သိပ်ပြီး", english: "Too / Very", partOfSpeech: "Adverb", example: "너무 매워요." },
        { korean: "벌써", myanmar: "ပြီးနေပြီ/တောင်", english: "Already", partOfSpeech: "Adverb", example: "벌써 열 시예요." }
    ],

    "1A-6": [
        { korean: "월요일", myanmar: "တနင်္လာနေ့", english: "Monday", partOfSpeech: "Noun", example: "월요일에 학교에 가요." },
        { korean: "화요일", myanmar: "အင်္ဂါနေ့", english: "Tuesday", partOfSpeech: "Noun", example: "화요일에 회의가 있어요." },
        { korean: "수요일", myanmar: "ဗုဒ္ဓဟူးနေ့", english: "Wednesday", partOfSpeech: "Noun", example: "수요일에 한국어를 배워요." },
        { korean: "목요일", myanmar: "ကြာသပတေးနေ့", english: "Thursday", partOfSpeech: "Noun", example: "목요일에 친구를 만나요." },
        { korean: "금요일", myanmar: "သောကြာနေ့", english: "Friday", partOfSpeech: "Noun", example: "금요일에 영화를 볼 거예요." },
        { korean: "토요일", myanmar: "စနေနေ့", english: "Saturday", partOfSpeech: "Noun", example: "토요일에 친구를 만나요." },
        { korean: "일요일", myanmar: "တနင်္ဂနွေနေ့", english: "Sunday", partOfSpeech: "Noun", example: "일요일에 집에서 쉬어요." },
        { korean: "주말", myanmar: "ရုံးပိတ်ရက် (စနေ/တနင်္ဂနွေ)", english: "Weekend", partOfSpeech: "Noun", example: "주말에 뭐 할 거예요?" },
        { korean: "날짜", myanmar: "ရက်စွဲ", english: "Date", partOfSpeech: "Noun", example: "오늘 날짜가 며칠이에요?" },
        { korean: "생일", myanmar: "မွေးနေ့", english: "Birthday", partOfSpeech: "Noun", example: "내일이 제 생일이에요." },
        { korean: "오늘", myanmar: "ယနေ့", english: "Today", partOfSpeech: "Noun / Adverb", example: "오늘 날씨가 좋아요." },
        { korean: "내일", myanmar: "မနက်ဖြန်", english: "Tomorrow", partOfSpeech: "Noun / Adverb", example: "내일 만나요." },
        { korean: "어제", myanmar: "မနေ့က", english: "Yesterday", partOfSpeech: "Noun / Adverb", example: "어제 책을 샀어요." },
        { korean: "이번 주", myanmar: "ဒီအပတ်", english: "This week", partOfSpeech: "Noun", example: "이번 주에 시험이 있어요." },
        { korean: "다음 주", myanmar: "နောက်အပတ်", english: "Next week", partOfSpeech: "Noun", example: "다음 주에 여행을 갈 거예요." },
        { korean: "만나다", myanmar: "တွေ့ဆုံသည်", english: "To meet", partOfSpeech: "Action Verb", example: "카페에서 친구를 만나요." },
        { korean: "요리하다", myanmar: "ချက်ပြုတ်သည်", english: "To cook", partOfSpeech: "Action Verb", example: "집에서 불고기를 요리해요." },
        { korean: "청소하다", myanmar: "သန့်ရှင်းရေးလုပ်သည်", english: "To clean", partOfSpeech: "Action Verb", example: "주말에 방을 청소해요." },
        { korean: "쇼핑하다", myanmar: "ဈေးဝယ်ထွက်သည်", english: "To shop", partOfSpeech: "Action Verb", example: "백화점에서 쇼핑해요." },
        { korean: "전화하다", myanmar: "ဖုန်းဆက်သည်", english: "To call", partOfSpeech: "Action Verb", example: "친구에게 전화해요." },
        { korean: "년", myanmar: "နှစ်", english: "Year", partOfSpeech: "Noun", example: "2026년이에요." },
        { korean: "월", myanmar: "လ", english: "Month", partOfSpeech: "Noun", example: "12월이에요." },
        { korean: "일", myanmar: "ရက်", english: "Day", partOfSpeech: "Noun", example: "오늘 며칠이에요?" },
        { korean: "주", myanmar: "အပတ်", english: "Week", partOfSpeech: "Noun", example: "한 주가 빨라요." },
        { korean: "평일", myanmar: "ရုံးဖွင့်ရက်/ပုံမှန်နေ့", english: "Weekday", partOfSpeech: "Noun", example: "평일에 바빠요." },
        { korean: "휴일", myanmar: "အားလပ်ရက်", english: "Holiday", partOfSpeech: "Noun", example: "휴일에 여행해요." },
        { korean: "명절", myanmar: "ပွဲတော်နေ့", english: "Traditional holiday", partOfSpeech: "Noun", example: "설날은 명절이에요." },
        { korean: "약속", myanmar: "ချိန်းဆိုမှု", english: "Appointment / Promise", partOfSpeech: "Noun", example: "친구와 약속이 있어요." },
        { korean: "계획", myanmar: "အစီအစဉ်", english: "Plan", partOfSpeech: "Noun", example: "주말 계획이 뭐예요?" },
        { korean: "여행", myanmar: "ခရီးသွားခြင်း", english: "Travel / Trip", partOfSpeech: "Noun", example: "제주도로 여행 가요." },
        { korean: "모임", myanmar: "စုဝေးပွဲ/အစည်းအဝေး", english: "Gathering / Meetup", partOfSpeech: "Noun", example: "동아리 모임이 있어요." },
        { korean: "초대하다", myanmar: "ဖိတ်ခေါ်သည်", english: "To invite", partOfSpeech: "Action Verb", example: "친구를 초대했어요." },
        { korean: "준비하다", myanmar: "ပြင်ဆင်သည်", english: "To prepare", partOfSpeech: "Action Verb", example: "여행을 준비해요." },
        { korean: "취소하다", myanmar: "ဖျက်သိမ်းသည်", english: "To cancel", partOfSpeech: "Action Verb", example: "약속을 취소했어요." },
        { korean: "바꾸다", myanmar: "ပြောင်းလဲသည်", english: "To change", partOfSpeech: "Action Verb", example: "날짜를 바꿨어요." },
        { korean: "그제", myanmar: "မနေ့တစ်နေ့က", english: "Day before yesterday", partOfSpeech: "Noun / Adverb", example: "그제 친구를 만났어요." },
        { korean: "모레", myanmar: "သန်ဘက်ခါ", english: "Day after tomorrow", partOfSpeech: "Noun / Adverb", example: "모레 출발해요." },
        { korean: "일찍", myanmar: "စောစော", english: "Early", partOfSpeech: "Adverb", example: "일찍 도착했어요." },
        { korean: "늦게", myanmar: "နောက်ကျပြီး", english: "Late", partOfSpeech: "Adverb", example: "늦게 일어났어요." },
        { korean: "먼저", myanmar: "အရင်", english: "First / Ahead", partOfSpeech: "Adverb", example: "먼저 가세요." }
    ],

    "1A-7": [
        { korean: "시간", myanmar: "အချိန်", english: "Time", partOfSpeech: "Noun", example: "오늘 시간이 있어요?" },
        { korean: "아침", myanmar: "မနက်", english: "Morning", partOfSpeech: "Noun", example: "아침에 우유를 마셔요." },
        { korean: "점심", myanmar: "နေ့လယ်", english: "Lunch / Noon", partOfSpeech: "Noun", example: "열두 시에 점심을 먹어요." },
        { korean: "저녁", myanmar: "ညနေ", english: "Evening / Dinner", partOfSpeech: "Noun", example: "저녁에 친구를 만났어요." },
        { korean: "밤", myanmar: "ည", english: "Night", partOfSpeech: "Noun", example: "밤 열한 시에 자요." },
        { korean: "오전", myanmar: "မနက်ပိုင်း (AM)", english: "AM / Morning", partOfSpeech: "Noun", example: "오전 아홉 시에 일해요." },
        { korean: "오후", myanmar: "ညနေပိုင်း (PM)", english: "PM / Afternoon", partOfSpeech: "Noun", example: "오후 세 시에 집에 가요." },
        { korean: "일어나다", myanmar: "အိပ်ရာထသည်", english: "To get up / wake up", partOfSpeech: "Action Verb", example: "보통 몇 시에 일어나요?" },
        { korean: "씻다", myanmar: "ဆေးကြောသည် (မျက်နှာသစ်သည်)", english: "To wash", partOfSpeech: "Action Verb", example: "아침에 세수하고 씻어요." },
        { korean: "출발하다", myanmar: "ထွက်ခွာသည်", english: "To depart", partOfSpeech: "Action Verb", example: "여덟 시에 집에서 출발해요." },
        { korean: "도착하다", myanmar: "ရောက်ရှိသည်", english: "To arrive", partOfSpeech: "Action Verb", example: "회사에 아홉 시에 도착해요." },
        { korean: "시작하다", myanmar: "စတင်သည်", english: "To start", partOfSpeech: "Action Verb", example: "수업이 아홉 시에 시작해요." },
        { korean: "끝나다", myanmar: "ပြီးဆုံးသည်", english: "To finish / end", partOfSpeech: "Action Verb", example: "수업이 한 시에 끝나요." },
        { korean: "산책하다", myanmar: "လမ်းလျှောက်သည်", english: "To take a walk", partOfSpeech: "Action Verb", example: "공원에서 산책했어요." },
        { korean: "일기", myanmar: "ဒိုင်ယာရီ", english: "Diary", partOfSpeech: "Noun", example: "밤에 일기를 써요." },
        { korean: "보통", myanmar: "ပုံမှန်အားဖြင့်", english: "Usually", partOfSpeech: "Adverb", example: "보통 일곱 시에 일어나요." },
        { korean: "자주", myanmar: "မကြာခဏ", english: "Often", partOfSpeech: "Adverb", example: "카페에 자주 가요." },
        { korean: "가끔", myanmar: "တစ်ခါတစ်ရံ", english: "Sometimes", partOfSpeech: "Adverb", example: "가끔 영화를 봐요." },
        { korean: "항상", myanmar: "အမြဲတမ်း", english: "Always", partOfSpeech: "Adverb", example: "항상 열심히 공부해요." },
        { korean: "일찍", myanmar: "စောစော", english: "Early", partOfSpeech: "Adverb", example: "어제 일찍 잤어요." },
        { korean: "시", myanmar: "နာရီ (အချိန်)", english: "Hour / O'clock", partOfSpeech: "Noun", example: "지금 세 시예요." },
        { korean: "분", myanmar: "မိနစ်", english: "Minute", partOfSpeech: "Noun", example: "십 분만 기다려요." },
        { korean: "초", myanmar: "စက္ကန့်", english: "Second", partOfSpeech: "Noun", example: "오 초 남았어요." },
        { korean: "반", myanmar: "ခွဲ (နာရီဝက်)", english: "Half (30 minutes)", partOfSpeech: "Noun", example: "세 시 반에 만나요." },
        { korean: "새벽", myanmar: "မိုးသောက်ချိန်/နံနက်စောစော", english: "Dawn / Early morning", partOfSpeech: "Noun", example: "새벽에 일어났어요." },
        { korean: "낮", myanmar: "နေ့ခင်း", english: "Daytime", partOfSpeech: "Noun", example: "낮에는 따뜻해요." },
        { korean: "출근하다", myanmar: "ရုံးတက်သည်", english: "To go to work", partOfSpeech: "Action Verb", example: "여덟 시에 출근해요." },
        { korean: "퇴근하다", myanmar: "ရုံးဆင်းသည်", english: "To leave work", partOfSpeech: "Action Verb", example: "여섯 시에 퇴근해요." },
        { korean: "등교하다", myanmar: "ကျောင်းတက်သည်", english: "To go to school", partOfSpeech: "Action Verb", example: "일찍 등교해요." },
        { korean: "하교하다", myanmar: "ကျောင်းဆင်းသည်", english: "To leave school", partOfSpeech: "Action Verb", example: "세 시에 하교해요." },
        { korean: "세수하다", myanmar: "မျက်နှာသစ်သည်", english: "To wash one's face", partOfSpeech: "Action Verb", example: "일어나서 세수해요." },
        { korean: "양치하다", myanmar: "သွားတိုက်သည်", english: "To brush teeth", partOfSpeech: "Action Verb", example: "밥 먹고 양치해요." },
        { korean: "샤워하다", myanmar: "ရေချိုးသည်", english: "To shower", partOfSpeech: "Action Verb", example: "저녁에 샤워해요." },
        { korean: "갈아입다", myanmar: "အဝတ်လဲသည်", english: "To change clothes", partOfSpeech: "Action Verb", example: "옷을 갈아입어요." },
        { korean: "쉬다", myanmar: "အနားယူသည်", english: "To rest", partOfSpeech: "Action Verb", example: "잠깐 쉬어요." },
        { korean: "캠핑", myanmar: "စခန်းချခြင်း", english: "Camping", partOfSpeech: "Noun", example: "주말에 캠핑 가요." },
        { korean: "발표하다", myanmar: "တင်ပြသည်/ကြေညာသည်", english: "To present", partOfSpeech: "Action Verb", example: "한 주를 발표해요." },
        { korean: "돌아보다", myanmar: "ပြန်ကြည့်သည်/ပြန်သုံးသပ်သည်", english: "To look back / reflect", partOfSpeech: "Action Verb", example: "한 주를 돌아봐요." },
        { korean: "제일", myanmar: "အကောင်းဆုံး/အများဆုံး", english: "Most / Best", partOfSpeech: "Adverb", example: "제일 좋아하는 계절이에요." },
        { korean: "다시", myanmar: "ထပ်မံ/ပြန်လည်", english: "Again", partOfSpeech: "Adverb", example: "다시 말해 주세요." }
    ],

    "1A-8": [
        { korean: "날씨", myanmar: "ရာသီဥတု", english: "Weather", partOfSpeech: "Noun", example: "오늘 날씨가 어때요?" },
        { korean: "계절", myanmar: "ရာသီ (ဥတု ၄ ပါး)", english: "Season", partOfSpeech: "Noun", example: "어떤 계절을 좋아해요?" },
        { korean: "봄", myanmar: "နွေဦးရာသီ", english: "Spring", partOfSpeech: "Noun", example: "봄에 꽃이 피어요." },
        { korean: "여름", myanmar: "နွေရာသီ", english: "Summer", partOfSpeech: "Noun", example: "여름에는 아주 더워요." },
        { korean: "가을", myanmar: "ဆောင်းဦးရာသီ", english: "Autumn / Fall", partOfSpeech: "Noun", example: "가을은 시원해요." },
        { korean: "겨울", myanmar: "ဆောင်းရာသီ", english: "Winter", partOfSpeech: "Noun", example: "겨울에는 눈이 와요." },
        { korean: "비", myanmar: "မိုး", english: "Rain", partOfSpeech: "Noun", example: "토요일에는 비가 와요." },
        { korean: "눈", myanmar: "နှင်း", english: "Snow", partOfSpeech: "Noun", example: "밖에 눈이 와요." },
        { korean: "바람", myanmar: "လေ", english: "Wind", partOfSpeech: "Noun", example: "바람이 많이 불어요." },
        { korean: "구름", myanmar: "တိမ်", english: "Cloud", partOfSpeech: "Noun", example: "하늘에 구름이 많아요." },
        { korean: "덥다", myanmar: "ပူသည်", english: "To be hot", partOfSpeech: "Quality Verb", example: "오늘은 정말 더워요." },
        { korean: "춥다", myanmar: "အေးသည်", english: "To be cold", partOfSpeech: "Quality Verb", example: "겨울은 조금 추워요." },
        { korean: "따뜻하다", myanmar: "နွေးထွေးသည်", english: "To be warm", partOfSpeech: "Quality Verb", example: "봄 날씨가 따뜻해요." },
        { korean: "시원하다", myanmar: "အေးမြသည်", english: "To be cool", partOfSpeech: "Quality Verb", example: "가을 바람이 시원해요." },
        { korean: "맑다", myanmar: "ကြည်လင်သည်/သာယာသည်", english: "To be clear / sunny", partOfSpeech: "Quality Verb", example: "오늘 하늘이 맑아요." },
        { korean: "흐리다", myanmar: "တိမ်ထူသည်/အုံ့မှိုင်းသည်", english: "To be cloudy", partOfSpeech: "Quality Verb", example: "오늘은 날씨가 흐려요." },
        { korean: "불다", myanmar: "တိုက်သည် (လေတိုက်သည်)", english: "To blow", partOfSpeech: "Action Verb", example: "바람이 시원하게 불어요." },
        { korean: "조금", myanmar: "နည်းနည်း", english: "A little / A bit", partOfSpeech: "Adverb", example: "오늘 조금 추워요." },
        { korean: "아주", myanmar: "အလွန်", english: "Very", partOfSpeech: "Adverb", example: "여름은 아주 더워요." },
        { korean: "같이", myanmar: "အတူတူ", english: "Together", partOfSpeech: "Adverb", example: "주말에 같이 영화 볼까요?" },
        { korean: "기온", myanmar: "အပူချိန်", english: "Temperature", partOfSpeech: "Noun", example: "오늘 기온이 높아요." },
        { korean: "온도", myanmar: "အပူချိန် (ဒီဂရီ)", english: "Temperature", partOfSpeech: "Noun", example: "온도가 떨어졌어요." },
        { korean: "하늘", myanmar: "ကောင်းကင်", english: "Sky", partOfSpeech: "Noun", example: "하늘이 파래요." },
        { korean: "천둥", myanmar: "မိုးကြိုး", english: "Thunder", partOfSpeech: "Noun", example: "천둥이 쳐요." },
        { korean: "번개", myanmar: "လျှပ်စီး", english: "Lightning", partOfSpeech: "Noun", example: "번개가 번쩍여요." },
        { korean: "안개", myanmar: "မြူ", english: "Fog", partOfSpeech: "Noun", example: "아침에 안개가 꼈어요." },
        { korean: "태풍", myanmar: "တိုင်ဖွန်းမုန်တိုင်း", english: "Typhoon", partOfSpeech: "Noun", example: "태풍이 와요." },
        { korean: "장마", myanmar: "မိုးရာသီ (ဆက်တိုက်မိုးရွာ)", english: "Monsoon / Rainy season", partOfSpeech: "Noun", example: "장마가 시작됐어요." },
        { korean: "축제", myanmar: "ပွဲတော်", english: "Festival", partOfSpeech: "Noun", example: "계절 축제에 가요." },
        { korean: "우산", myanmar: "ထီး", english: "Umbrella", partOfSpeech: "Noun", example: "비가 와서 우산을 써요." },
        { korean: "코트", myanmar: "ကုတ်အင်္ကျီ", english: "Coat", partOfSpeech: "Noun", example: "겨울에 코트를 입어요." },
        { korean: "오다 (비/눈)", myanmar: "ရွာသည်/ကျသည်", english: "To fall (rain/snow)", partOfSpeech: "Action Verb", example: "눈이 많이 와요." },
        { korean: "그치다", myanmar: "ရပ်သည် (မိုးတိတ်သည်)", english: "To stop (rain)", partOfSpeech: "Action Verb", example: "비가 그쳤어요." },
        { korean: "피다", myanmar: "ပွင့်သည် (ပန်း)", english: "To bloom", partOfSpeech: "Action Verb", example: "봄에 꽃이 펴요." },
        { korean: "따뜻해지다", myanmar: "နွေးလာသည်", english: "To become warm", partOfSpeech: "Action Verb", example: "날씨가 따뜻해져요." },
        { korean: "추워지다", myanmar: "အေးလာသည်", english: "To become cold", partOfSpeech: "Action Verb", example: "밤에 추워져요." },
        { korean: "습하다", myanmar: "စိုစွတ်သည်/အိုက်စပ်သည်", english: "To be humid", partOfSpeech: "Quality Verb", example: "여름에 습해요." },
        { korean: "건조하다", myanmar: "ခြောက်သွေ့သည်", english: "To be dry", partOfSpeech: "Quality Verb", example: "겨울에 건조해요." },
        { korean: "꽤", myanmar: "တော်တော်လေး", english: "Quite / Fairly", partOfSpeech: "Adverb", example: "오늘 꽤 추워요." },
        { korean: "계속", myanmar: "ဆက်တိုက်", english: "Continuously / Keep", partOfSpeech: "Adverb", example: "비가 계속 와요." }
        ],
    "1B-9": [
    ["병원", "ဆေးရုံ", "Hospital", "Noun", "병원에 가서 의사를 만나요."],
    ["의사", "ဆရာဝန်", "Doctor", "Noun", "의사 선생님께 물어보세요."],
    ["환자", "လူနာ", "Patient", "Noun", "환자가 침대에 누워 있어요."],
    ["간호사", "သူနာပြု", "Nurse", "Noun", "간호사가 친절해요."],
    ["약", "ဆေး", "Medicine", "Noun", "약을 먹고 푹 쉬세요."],
    ["약국", "ဆေးဆိုင်", "Pharmacy", "Noun", "약국에서 약을 샀어요."],
    ["처방전", "ဆေးစာ (ဆရာဝန်ညွှန်ကြားချက်)", "Prescription", "Noun", "처방전을 약국에 주세요."],
    ["감기", "အအေးမိခြင်း", "Cold", "Noun", "감기에 걸려서 아파요."],
    ["열", "အဖျား", "Fever", "Noun", "열이 많이 나요."],
    ["기침", "ချောင်းဆိုးခြင်း", "Cough", "Noun", "기침을 계속 해요."],
    ["콧물", "နှာရည်", "Runny nose", "Noun", "콧물이 나고 머리가 아파요."],
    ["두통", "ခေါင်းကိုက်ခြင်း", "Headache", "Noun", "두통이 심해요."],
    ["치통", "သွားကိုက်ခြင်း", "Toothache", "Noun", "치통 때문에 치과에 가요."],
    ["복통", "ဗိုက်နာခြင်း", "Stomachache", "Noun", "복통이 있어요."],
    ["배탈", "ဗိုက်အောင့်/ဝမ်းပျက်ခြင်း", "Upset stomach", "Noun", "배탈이 나서 밥을 못 먹었어요."],
    ["머리", "ခေါင်း", "Head", "Noun", "머리가 너무 아파요."],
    ["목", "လည်ချောင်း/လည်ပင်း", "Throat / Neck", "Noun", "목이 아파서 말을 못 해요."],
    ["배", "ဗိုက်", "Stomach", "Noun", "배가 고파요."],
    ["이", "သွား", "Tooth", "Noun", "이가 아파요."],
    ["눈", "မျက်လုံး", "Eye", "Noun", "눈이 피곤해요."],
    ["아프다", "နာကျင်သည်/နေမကောင်းဖြစ်သည်", "To be sick / hurt", "Quality Verb", "오늘 몸이 많이 아파요."],
    ["피곤하다", "ပင်ပန်းသည်", "To be tired", "Quality Verb", "집에서 쉬고 싶어요. 정말 피곤해요."],
    ["바쁘다", "အလုပ်များသည်", "To be busy", "Quality Verb", "요즘 조금 바빠요."],
    ["슬프다", "ဝမ်းနည်းသည်", "To be sad", "Quality Verb", "영화를 보고 슬펐어요."],
    ["기쁘다", "ဝမ်းသာသည်", "To be glad / happy", "Quality Verb", "선물을 받아서 기뻐요."],
    ["예쁘다", "လှပသည်", "To be pretty", "Quality Verb", "꽃이 아주 예뻐요."],
    ["쓰다", "ခါးသည်", "To be bitter", "Quality Verb", "이 약은 조금 써요."],
    ["크다", "ကြီးသည်", "To be big", "Quality Verb", "방이 아주 커요."],
    ["작다", "သေးသည်", "To be small", "Quality Verb", "신발이 조금 작아요."],
    ["건강하다", "ကျန်းမာသည်", "To be healthy", "Quality Verb", "운동해서 건강해요."],
    ["쉬다", "အနားယူသည်", "To rest", "Action Verb", "오늘은 집에서 푹 쉬세요."],
    ["눕다", "လှဲသည်", "To lie down", "Action Verb", "침대에 누워서 쉬어요."],
    ["다치다", "ထိခိုက်ဒဏ်ရာရသည်", "To get hurt / injured", "Action Verb", "축구를 하다가 다리를 다쳤어요."],
    ["걸리다 (감기)", "မိသည်/ဖြစ်သည် (အအေးမိ)", "To catch (a cold)", "Action Verb", "감기에 걸렸어요."],
    ["나다 (열/콧물)", "ရှိသည်/ထွက်သည်", "To have/run (fever/nose)", "Action Verb", "열이 많이 나요."],
    ["주사", "ဆေးထိုးခြင်း", "Injection / Shot", "Noun", "병원에서 주사를 맞았어요."],
    ["소독하다", "ပိုးသတ်သည်", "To disinfect", "Action Verb", "상처를 소독하세요."],
    ["증상", "ရောဂါလက္ခဏာ", "Symptom", "Noun", "어떤 증상이 있어요?"],
    ["푹", "နှစ်နှစ်ခြိုက်ခြိုက်/ကောင်းကောင်း", "Deeply / Completely", "Adverb", "주말에 푹 쉬세요."],
    ["심하다", "ပြင်းထန်သည်", "To be severe", "Quality Verb", "기침이 심해요."]
],

"1B-10": [
    ["생활", "နေထိုင်မှုဘဝ", "Life / Living", "Noun", "한국 생활이 어떻습니까?"],
    ["문화", "ယဉ်ကျေးမှု", "Culture", "Noun", "저는 한국 문화를 좋아합니다."],
    ["작년", "မနှစ်က", "Last year", "Noun", "저는 작년 가을에 한국에 왔습니다."],
    ["올해", "ဒီနှစ်", "This year", "Noun", "올해 열심히 공부할 겁니다."],
    ["내년", "နောက်နှစ်", "Next year", "Noun", "내년에 졸업합니다."],
    ["지난주", "ပြီးခဲ့တဲ့အပတ်", "Last week", "Noun", "지난주에 시험을 봤습니다."],
    ["지난달", "ပြီးခဲ့တဲ့လ", "Last month", "Noun", "지난달에 이사했습니다."],
    ["다음달", "နောက်လ", "Next month", "Noun", "다음달에 여행 갈 겁니다."],
    ["대학교", "တက္ကသိုလ်", "University", "Noun", "대학교에서 한국어를 배웁니다."],
    ["대학 생활", "တက္ကသိုလ်ဘဝ", "University life", "Noun", "대학 생활이 재미있습니다."],
    ["기숙사", "အဆောင်", "Dormitory", "Noun", "기숙사에서 친구와 삽니다."],
    ["동아리", "ကလပ်/အသင်းအဖွဲ့", "Club / Circle", "Noun", "사진 동아리에 가입했습니다."],
    ["축제", "ပွဲတော်", "Festival", "Noun", "대학교 축제가 있습니다."],
    ["방학", "ကျောင်းပိတ်ရက်", "School vacation", "Noun", "방학에 고향에 갑니다."],
    ["시험", "စာမေးပွဲ", "Exam / Test", "Noun", "내일 시험이 있습니다."],
    ["숙제", "အိမ်စာ", "Homework", "Noun", "숙제를 다 했습니다."],
    ["발표", "တင်ပြခြင်း", "Presentation", "Noun", "한국 생활에 대해 발표합니다."],
    ["인터뷰", "အင်တာဗျူး", "Interview", "Noun", "인터뷰를 준비합니다."],
    ["뉴스", "သတင်း", "News", "Noun", "아침에 뉴스를 듣습니다."],
    ["블로그", "ဘလော့ဂ်", "Blog", "Noun", "블로그에 글을 씁니다."],
    ["살다", "နေထိုင်သည်", "To live", "Action Verb", "서울에서 삽니다."],
    ["이사하다", "အိမ်ပြောင်းသည်", "To move (house)", "Action Verb", "지난주에 이사했습니다."],
    ["입학하다", "ကျောင်းအပ်သည်/ဝင်ခွင့်ရသည်", "To enter (school)", "Action Verb", "올해 대학교에 입학했습니다."],
    ["졸업하다", "ဘွဲ့ရသည်", "To graduate", "Action Verb", "내년에 졸업할 겁니다."],
    ["가입하다", "အဖွဲ့ဝင်သည်", "To join / sign up", "Action Verb", "동아리에 가입했습니다."],
    ["준비하다", "ပြင်ဆင်သည်", "To prepare", "Action Verb", "발표문을 준비합니다."],
    ["좋아하다", "နှစ်သက်သည်", "To like", "Action Verb", "한국 음식을 좋아합니다."],
    ["싫어하다", "မုန်းသည်/မကြိုက်သည်", "To dislike", "Action Verb", "매운 음식을 싫어합니다."],
    ["적응하다", "အသားကျသည်", "To adapt / adjust", "Action Verb", "한국 생활에 잘 적응했습니다."],
    ["경험", "အတွေ့အကြုံ", "Experience", "Noun", "좋은 경험이었습니다."],
    ["추억", "အမှတ်တရ", "Memory", "Noun", "즐거운 추억을 만들었습니다."],
    ["고향", "ဇာတိမြေ", "Hometown", "Noun", "고향에서 왔습니다."],
    ["외국", "နိုင်ငံခြား", "Foreign country", "Noun", "외국 생활이 조금 힘듭니다."],
    ["외국인", "နိုင်ငံခြားသား", "Foreigner", "Noun", "외국인 친구가 많습니다."],
    ["열심히", "ကြိုးကြိုးစားစား", "Diligently / Hard", "Adverb", "열심히 공부하겠습니다."],
    ["잘", "ကောင်းကောင်း", "Well", "Adverb", "잘 지내고 있습니다."],
    ["모두", "အားလုံး", "All / Everyone", "Adverb", "모두 반갑습니다."],
    ["특히", "အထူးသဖြင့်", "Especially", "Adverb", "특히 김치찌개를 좋아합니다."],
    ["처음", "ပထမဆုံးအကြိမ်", "First time", "Noun / Adverb", "처음 한국에 왔습니다."],
    ["편리하다", "အဆင်ပြေချောမွေ့သည်", "To be convenient", "Quality Verb", "서울 생활이 편리합니다."]
],

"1B-11": [
    ["교통", "သယ်ယူပို့ဆောင်ရေး/ယာဉ်ကြော", "Transportation / Traffic", "Noun", "서울은 교통이 편리해요."],
    ["버스", "ဘတ်စ်ကား", "Bus", "Noun", "버스를 타고 학교에 가요."],
    ["지하철", "မြေအောက်ရထား", "Subway", "Noun", "지하철이 빨라요."],
    ["택시", "တက္ကစီ", "Taxi", "Noun", "택시를 잡아요."],
    ["기차", "ရထား", "Train", "Noun", "기차로 부산에 가려고 해요."],
    ["비행기", "လေယာဉ်ပျံ", "Airplane", "Noun", "비행기를 타고 여행 가요."],
    ["배", "သင်္ဘော/လှေ", "Ship / Boat", "Noun", "배로 제주도에 가요."],
    ["자전거", "စက်ဘီး", "Bicycle", "Noun", "자전거를 타요."],
    ["자동차", "ကား", "Car", "Noun", "자동차가 많아요."],
    ["정류장", "မှတ်တိုင် (ဘတ်စ်ကား)", "Bus stop", "Noun", "버스 정류장에서 기다려요."],
    ["역", "ဘူတာရုံ", "Station", "Noun", "서울역에서 여기까지 10분쯤 걸립니다."],
    ["공항", "လေဆိပ်", "Airport", "Noun", "공항에 가야 돼요."],
    ["터미널", "ကားဂိတ်ကြီး", "Terminal", "Noun", "버스 터미널에서 표를 사요."],
    ["노선", "လမ်းကြောင်း", "Route / Line", "Noun", "지하철 노선도를 봐요."],
    ["출구", "ထွက်ပေါက်", "Exit", "Noun", "3번 출구로 나가세요."],
    ["입구", "ဝင်ပေါက်", "Entrance", "Noun", "입구에서 만나요."],
    ["표", "လက်မှတ်", "Ticket", "Noun", "기차표를 예매했어요."],
    ["교통카드", "ယာဉ်စီးကတ်", "Transit card", "Noun", "교통카드를 충전해요."],
    ["요금", "ယာဉ်စီးခ", "Fare", "Noun", "버스 요금이 얼마예요?"],
    ["목적지", "ဦးတည်ရာနေရာ", "Destination", "Noun", "목적지에 도착했어요."],
    ["타다", "စီးသည်", "To ride / get on", "Action Verb", "지하철을 타요."],
    ["내리다", "ဆင်းသည်", "To get off", "Action Verb", "다음 역에서 내려요."],
    ["갈아타다", "ပြောင်းစီးသည်", "To transfer", "Action Verb", "시청역에서 2호선으로 갈아타요."],
    ["걸리다 (시간)", "ကြာသည် (အချိန်)", "To take (time)", "Action Verb", "20분쯤 걸려요."],
    ["걷다", "လမ်းလျှောက်သည်", "To walk", "Action Verb", "집까지 걸어가요."],
    ["운전하다", "မောင်းနှင်သည်", "To drive", "Action Verb", "아버지가 운전해요."],
    ["출발하다", "ထွက်ခွာသည်", "To depart", "Action Verb", "기차가 9시에 출발해요."],
    ["도착하다", "ရောက်ရှိသည်", "To arrive", "Action Verb", "부산에 도착했어요."],
    ["지나다", "ဖြတ်သန်းသွားသည်", "To pass by", "Action Verb", "정류장을 지나갔어요."],
    ["예매하다", "ကြိုတင်လက်မှတ်ဝယ်သည်", "To book in advance", "Action Verb", "비행기 표를 예매해요."],
    ["막히다", "ယာဉ်ကြောပိတ်သည်", "To be congested/jammed", "Action Verb", "퇴근 시간에 길이 막혀요."],
    ["가깝다", "နီးသည်", "To be near / close", "Quality Verb", "역이 집에서 가까워요."],
    ["멀다", "ဝေးသည်", "To be far", "Quality Verb", "학교가 조금 멀어요."],
    ["빠르다", "မြန်သည်", "To be fast", "Quality Verb", "지하철이 아주 빨라요."],
    ["느리다", "နှေးသည်", "To be slow", "Quality Verb", "버스가 조금 느려요."],
    ["복잡하다", "ရှုပ်ထွေးသည်/လူကျပ်သည်", "To be crowded / complex", "Quality Verb", "아침 지하철은 복잡해요."],
    ["길", "လမ်း", "Road / Street", "Noun", "길을 건너세요."],
    ["신호등", "မီးပွိုင့်", "Traffic light", "Noun", "신호등을 기다려요."],
    ["횡단보도", "လူကူးမျဉ်းကျား", "Crosswalk", "Noun", "횡단보도로 건너세요."],
    ["쯤", "လောက်/ခန့်", "About / Approximately", "Noun (Suffix)", "10분쯤 걸립니다."]
],

"1B-12": [
    ["전화", "ဖုန်း", "Telephone / Call", "Noun", "전화가 왔어요."],
    ["휴대폰", "မိုဘိုင်းဖုန်း", "Mobile phone", "Noun", "휴대폰을 잃어버렸어요."],
    ["전화번호", "ဖုန်းနံပါတ်", "Phone number", "Noun", "전화번호가 몇 번이에요?"],
    ["번호", "နံပါတ်", "Number", "Noun", "번호를 눌렀어요."],
    ["메시지", "မက်ဆေ့ချ် (စာတို)", "Message", "Noun", "메시지를 확인했어요."],
    ["문자", "စာတို (SMS)", "Text message", "Noun", "문자 보냈어요."],
    ["답장", "စာပြန်ခြင်း", "Reply", "Noun", "답장을 기다려요."],
    ["통화", "ဖုန်းပြောခြင်း", "Phone call / Conversation", "Noun", "통화 중이에요."],
    ["약속", "ချိန်းဆိုမှု", "Appointment / Plan", "Noun", "약속이 있어서 못 갔어요."],
    ["회의", "အစည်းအဝေး", "Meeting", "Noun", "지금 회의 중이에요."],
    ["배터리", "ဘတ်ထရီ", "Battery", "Noun", "배터리가 없어요."],
    ["소리", "အသံ", "Sound", "Noun", "소리가 잘 안 들려요."],
    ["진동", "တုန်ခါမှု", "Vibration", "Noun", "휴대폰을 진동으로 바꿨어요."],
    ["여보세요", "ဟယ်လို (ဖုန်းပြော)", "Hello (on phone)", "Noun (Exclamation)", "여보세요, 민수 씨 계세요?"],
    ["전화하다", "ဖုန်းဆက်သည်", "To call", "Action Verb", "이따가 전화할게요."],
    ["걸다 (전화)", "ဖုန်းခေါ်သည်", "To dial / make a call", "Action Verb", "친구에게 전화를 걸었어요."],
    ["받다 (전화)", "ဖုန်းကိုင်သည်", "To answer (a call)", "Action Verb", "전화를 못 받았어요."],
    ["끊다 (전화)", "ဖုန်းချသည်", "To hang up", "Action Verb", "이따가 다시 전화할게요. 끊어요."],
    ["바꾸다 (전화)", "ဖုန်းလွှဲပေးသည်", "To put someone on", "Action Verb", "잠깐만요, 바꿔 드릴게요."],
    ["보내다", "ပို့သည်", "To send", "Action Verb", "메시지를 보냈어요."],
    ["확인하다", "စစ်ဆေးသည်", "To check / confirm", "Action Verb", "문자를 확인하세요."],
    ["지내다", "နေထိုင်ဖြတ်သန်းသည်", "To spend time / be doing", "Action Verb", "요즘 잘 지내지요?"],
    ["들리다", "ကြားရသည်", "To be heard", "Action Verb", "목소리가 잘 들려요."],
    ["남기다 (메시지)", "မက်ဆေ့ချ်ချန်ထားသည်", "To leave (a message)", "Action Verb", "메시지를 남겨 주세요."],
    ["잘못 걸다", "ဖုန်းနံပါတ်မှားခေါ်သည်", "To dial wrong number", "Action Verb", "전화를 잘못 거셨어요."],
    ["통화하다", "ဖုန်းပြောသည်", "To talk on the phone", "Action Verb", "친구와 통화하고 있어요."],
    ["켜다", "ဖွင့်သည် (ဖုန်း/မီး)", "To turn on", "Action Verb", "휴대폰을 켰어요."],
    ["끄다", "ပိတ်သည် (ဖုန်း/မီး)", "To turn off", "Action Verb", "회의 중에는 휴대폰을 끄세요."],
    ["충전하다", "အားသွင်းသည်", "To charge", "Action Verb", "휴대폰을 충전해요."],
    ["기다리다", "စောင့်သည်", "To wait", "Action Verb", "잠시만 기다려 주세요."],
    ["바쁘다", "အလုပ်များသည်", "To be busy", "Quality Verb", "지금 조금 바빠요."],
    ["미안하다", "တောင်းပန်သည်", "To be sorry", "Quality Verb", "못 받아서 미안해요."],
    ["괜찮다", "အဆင်ပြေသည်", "To be okay / fine", "Quality Verb", "네, 괜찮아요."],
    ["조용하다", "တိတ်ဆိတ်သည်", "To be quiet", "Quality Verb", "여기는 조용해요."],
    ["시끄럽다", "ဆူညံသည်", "To be noisy", "Quality Verb", "밖이 너무 시끄러워요."],
    ["요즘", "ဒီတလော/ယခုတလော", "These days", "Adverb", "요즘 잘 지내지요?"],
    ["이따가", "ခဏနေရင်", "Later", "Adverb", "이따가 다시 전화할게요."],
    ["잠시만", "ခဏလေး", "Just a moment", "Adverb", "잠시만 기다리세요."],
    ["못", "မ...နိုင်ဘူး", "Cannot", "Adverb", "바빠서 못 갔어요."],
    ["다시", "ပြန်လည်/ထပ်မံ", "Again", "Adverb", "다시 전화해 주세요."]
        ],
    // ========================================
    // LEVEL 1B - UNIT 13
    // 옷과 외모 (Clothes & Appearance)
    // ========================================

    "1B-13": [
        ["옷", "အဝတ်အစား", "Clothes", "Noun", "싸고 예쁜 옷이 많아요."],
        ["외모", "အသွင်အပြင်", "Appearance", "Noun", "외모가 멋있어요."],
        ["바지", "ဘောင်းဘီ", "Pants", "Noun", "긴 바지를 자주 입어요."],
        ["청바지", "ဂျင်းဘောင်းဘီ", "Jeans", "Noun", "청바지를 좋아해요."],
        ["치마", "စကတ်", "Skirt", "Noun", "짧은 치마를 입었어요."],
        ["원피스", "ဂါဝန်", "Dress / One-piece", "Noun", "예쁜 원피스를 샀어요."],
        ["티셔츠", "တီရှပ်", "T-shirt", "Noun", "흰색 티셔츠를 입어요."],
        ["셔츠", "ရှပ်အင်္ကျီ", "Shirt", "Noun", "파란색 셔츠가 어울려요."],
        ["코트", "ကုတ်အင်္ကျီ", "Coat", "Noun", "겨울에 코트를 입어요."],
        ["재킷", "ဂျာကင်", "Jacket", "Noun", "재킷을 걸쳤어요."],
        ["모자", "ဦးထုပ်", "Hat / Cap", "Noun", "모자를 쓰고 있어요."],
        ["안경", "မျက်မှန်", "Glasses", "Noun", "안경을 썼어요."],
        ["신발", "ဖိနပ်", "Shoes", "Noun", "편한 신발을 신어요."],
        ["운동화", "အားကစားဖိနပ်", "Sneakers", "Noun", "운동화를 신고 걸어요."],
        ["구두", "ရှူးဖိနပ်/ဒေါက်ဖိနပ်", "Dress shoes", "Noun", "검은색 구두를 신었어요."],
        ["양말", "ခြေအိတ်", "Socks", "Noun", "양말을 신어요."],
        ["목도리", "မာဖလာ", "Scarf", "Noun", "목도리를 했어요."],
        ["입다", "ဝတ်သည် (အင်္ကျီ/ဘောင်းဘီ)", "To wear (clothes)", "Action Verb", "긴 바지를 입어요."],
        ["신다", "စီးသည် (ဖိနပ်/ခြေအိတ်)", "To wear (shoes/socks)", "Action Verb", "구두를 신었어요."],
        ["쓰다", "ဆောင်း/တပ်သည် (ဦးထုပ်/မျက်မှန်)", "To wear (hat/glasses)", "Action Verb", "안경을 썼어요."],
        ["하다 (목도리/시계)", "ပတ်/ဝတ်သည်", "To wear (accessories)", "Action Verb", "목도리를 했어요."],
        ["벗다", "ချွတ်သည်", "To take off", "Action Verb", "집에 와서 신발을 벗어요."],
        ["어울리다", "လိုက်ဖက်သည်", "To look good on / suit", "Action Verb", "그 옷이 잘 어울려요."],
        ["길다", "ရှည်သည်", "To be long", "Quality Verb", "머리가 길어요."],
        ["짧다", "တိုသည်", "To be short (length)", "Quality Verb", "치마가 짧아요."],
        ["크다 (키가)", "အရပ်ရှည်သည်", "To be tall", "Quality Verb", "형은 키가 커요."],
        ["작다 (키가)", "အရပ်ပုသည်", "To be short (height)", "Quality Verb", "동생은 키가 작아요."],
        ["멋있다", "ကြည့်ကောင်းသည်/ခန့်ညားသည်", "To be stylish / cool", "Quality Verb", "재킷이 정말 멋있네요."],
        ["귀엽다", "ချစ်စရာကောင်းသည်", "To be cute", "Quality Verb", "강아지가 귀여워요."],
        ["편하다", "သက်တောင့်သက်သာရှိသည်", "To be comfortable", "Quality Verb", "이 바지는 아주 편해요."],
        ["불편하다", "မသက်မသာဖြစ်သည်", "To be uncomfortable", "Quality Verb", "구두가 조금 불편해요."],
        ["싸다", "ဈေးပေါသည်", "To be cheap", "Quality Verb", "싸고 예쁜 옷이에요."],
        ["비싸다", "ဈေးကြီးသည်", "To be expensive", "Quality Verb", "코트가 비싸요."],
        ["색깔", "အရောင်", "Color", "Noun", "어떤 색깔을 좋아해요?"],
        ["빨간색", "အနီရောင်", "Red", "Noun", "빨간색 모자를 샀어요."],
        ["파란색", "အပြာရောင်", "Blue", "Noun", "파란색 셔츠예요."],
        ["검은색", "အမည်းရောင်", "Black", "Noun", "검은색 바지를 입었어요."],
        ["흰색", "အဖြူရောင်", "White", "Noun", "흰색 운동화예요."],
        ["머리", "ဆံပင်", "Hair", "Noun", "머리가 길고 예뻐요."],
        ["키", "အရပ်", "Height", "Noun", "키가 크고 멋있어요."]
    ],

    // ========================================
    // LEVEL 1B - UNIT 14
    // 초대와 약속 (Invitation & Plans)
    // ========================================

    "1B-14": [
        ["초대", "ဖိတ်ကြားခြင်း", "Invitation", "Noun", "초대해 줘서 고마워요."],
        ["초대장", "ဖိတ်စာ", "Invitation card", "Noun", "전시회 초대장을 받았어요."],
        ["파티", "ပါတီ", "Party", "Noun", "생일 파티에 가요."],
        ["선물", "လက်ဆောင်", "Gift / Present", "Noun", "선물을 준비했어요."],
        ["집들이", "အိမ်သစ်တက်ပွဲ", "Housewarming party", "Noun", "집들이에 초대받았어요."],
        ["생일", "မွေးနေ့", "Birthday", "Noun", "친구 생일 파티예요."],
        ["손님", "ဧည့်သည်", "Guest", "Noun", "손님이 오고 있어요."],
        ["주인", "အိမ်ရှင်", "Host / Owner", "Noun", "집 주인이 반겨 줘요."],
        ["포스터", "ပိုစတာ", "Poster / Flyer", "Noun", "파티 포스터를 만들어요."],
        ["라디오", "ရေဒီယို", "Radio", "Noun", "라디오 방송을 들어요."],
        ["축구", "ဘောလုံး", "Soccer", "Noun", "우리 집에 축구 보러 오세요."],
        ["야구", "ဘေ့စ်ဘော", "Baseball", "Noun", "야구 경기를 봐요."],
        ["영화", "ရုပ်ရှင်", "Movie", "Noun", "같이 영화 보러 갈까요?"],
        ["공연", "ဖျော်ဖြေပွဲ", "Performance / Show", "Noun", "공연을 보러 가요."],
        ["콘서트", "ဂီတဖျော်ဖြေပွဲ", "Concert", "Noun", "콘서트에 가고 싶어요."],
        ["전시회", "ပြပွဲ", "Exhibition", "Noun", "미술 전시회에 가요."],
        ["게임", "ဂိမ်း", "Game", "Noun", "친구와 게임을 해요."],
        ["초대하다", "ဖိတ်ကြားသည်", "To invite", "Action Verb", "친구들을 집에 초대했어요."],
        ["준비하다", "ပြင်ဆင်သည်", "To prepare", "Action Verb", "음식을 준비하고 있어요."],
        ["기다리다", "စောင့်သည်", "To wait", "Action Verb", "주스를 마시면서 기다리고 있어요."],
        ["가져가다", "ယူသွားသည်", "To take / bring along", "Action Verb", "케이크를 가져갈게요."],
        ["가져오다", "ယူလာသည်", "To bring", "Action Verb", "음료수를 가져오세요."],
        ["주다", "ပေးသည်", "To give", "Action Verb", "선물을 주었어요."],
        ["받다", "လက်ခံရရှိသည်", "To receive", "Action Verb", "초대장을 받았어요."],
        ["만들다", "ပြုလုပ်သည်", "To make", "Action Verb", "포스터를 만들고 있어요."],
        ["즐겁다", "ပျော်ရွှင်ဖွယ်ကောင်းသည်", "To be joyful / enjoyable", "Quality Verb", "즐거운 파티였어요."],
        ["재미있다", "စိတ်ဝင်စားစရာကောင်းသည်", "To be fun / interesting", "Quality Verb", "축구가 정말 재미있어요."],
        ["기쁘다", "ဝမ်းသာသည်", "To be happy / glad", "Quality Verb", "만나서 기뻐요."],
        ["고맙다", "ကျေးဇူးတင်သည်", "To be thankful", "Quality Verb", "초대해 줘서 고마워요."],
        ["미안하다", "တောင်းပန်သည်", "To be sorry", "Quality Verb", "늦어서 미안해요."],
        ["시간", "အချိန်", "Time", "Noun", "주말에 시간 있어요?"],
        ["날짜", "ရက်စွဲ", "Date", "Noun", "파티 날짜를 정해요."],
        ["장소", "နေရာ", "Place / Venue", "Noun", "모임 장소가 어디예요?"],
        ["케이크", "ကိတ်မုန့်", "Cake", "Noun", "케이크를 샀어요."],
        ["과일", "သစ်သီး", "Fruit", "Noun", "과일을 깎아요."],
        ["음료수", "အချိုရည်", "Beverage / Drink", "Noun", "음료수를 마시면서 이야기해요."],
        ["사진", "ဓာတ်ပုံ", "Photo", "Noun", "같이 사진을 찍어요."],
        ["찍다", "ရိုက်သည် (ဓာတ်ပုံ)", "To take (a photo)", "Action Verb", "사진을 찍고 있어요."],
        ["같이", "အတူတူ", "Together", "Adverb", "같이 파티를 해요."],
        ["꼭", "မဖြစ်မနေ/သေချာပေါက်", "Definitely / Be sure to", "Adverb", "꼭 오세요!"]
    ],

    // ========================================
    // LEVEL 1B - UNIT 15
    // 가족 (Family)
    // ========================================

    "1B-15": [
        ["가족", "မိသားစု", "Family", "Noun", "가족이 몇 명이에요?"],
        ["부모님", "မိဘများ", "Parents", "Noun", "부모님이 한국에 오실 거예요."],
        ["할아버지", "အဘိုး", "Grandfather", "Noun", "할아버지께서 건강하세요."],
        ["할머니", "အဘွား", "Grandmother", "Noun", "할머니 댁에 가요."],
        ["아버지", "အဖေ", "Father", "Noun", "아버지는 산에 자주 가세요."],
        ["어머니", "အမေ", "Mother", "Noun", "어머니는 요리를 잘하세요."],
        ["아빠", "အဖေ (ရင်းနှီး)", "Dad", "Noun", "아빠가 퇴근하셨어요."],
        ["엄마", "အမေ (ရင်းနှီး)", "Mom", "Noun", "엄마에게 전화했어요."],
        ["오빠", "အစ်ကို (မိန်းကလေးခေါ်)", "Older brother (f)", "Noun", "오빠는 회사원이에요."],
        ["언니", "အစ်မ (မိန်းကလေးခေါ်)", "Older sister (f)", "Noun", "언니는 대학생이에요."],
        ["형", "အစ်ကို (ယောက်ျားလေးခေါ်)", "Older brother (m)", "Noun", "형이 운동을 좋아해요."],
        ["누나", "အစ်မ (ယောက်ျားလေးခေါ်)", "Older sister (m)", "Noun", "누나가 친절해요."],
        ["동생", "မောင်/ညီ/ညီမ", "Younger sibling", "Noun", "동생이 둘 있어요."],
        ["남동생", "မောင်/ညီ", "Younger brother", "Noun", "남동생은 학생이에요."],
        ["여동생", "ညီမ", "Younger sister", "Noun", "여동생이 귀여워요."],
        ["남편", "ခင်ပွန်း", "Husband", "Noun", "남편이 요리해요."],
        ["아내", "ဇနီး", "Wife", "Noun", "아내가 선생님이에요."],
        ["아들", "သား", "Son", "Noun", "아들이 한 명 있어요."],
        ["딸", "သမီး", "Daughter", "Noun", "딸이 예뻐요."],
        ["댁", "အိမ် (ဂုဏ်ပြုစကား)", "Home (honorific)", "Noun", "할머니 댁에 갔어요."],
        ["분", "ဦး/ယောက် (ဂုဏ်ပြု)", "Person (honorific)", "Noun", "이분은 아버지세요."],
        ["성함", "နာမည် (ဂုဏ်ပြု)", "Name (honorific)", "Noun", "성함이 어떻게 되세요?"],
        ["연세", "အသက် (ဂုဏ်ပြု)", "Age (honorific)", "Noun", "연세가 많으세요."],
        ["계시다", "ရှိသည် (ဂုဏ်ပြု)", "To be / stay (hon.)", "Action Verb", "부모님이 집에 계세요."],
        ["주무시다", "အိပ်သည် (ဂုဏ်ပြု)", "To sleep (hon.)", "Action Verb", "할아버지께서 주무세요."],
        ["드시다", "စား/သောက်သည် (ဂုဏ်ပြု)", "To eat/drink (hon.)", "Action Verb", "진지 드세요."],
        ["잡수시다", "စားသည် (ဂုဏ်ပြု)", "To eat (hon.)", "Action Verb", "맛있게 잡수세요."],
        ["말씀하시다", "ပြောသည် (ဂုဏ်ပြု)", "To speak (hon.)", "Action Verb", "선생님께서 말씀하세요."],
        ["돌아가시다", "ကွယ်လွန်သည် (ဂုဏ်ပြု)", "To pass away (hon.)", "Action Verb", "할아버지께서 돌아가셨어요."],
        ["드리다", "ပေးသည် (လူကြီးအား)", "To give (humble)", "Action Verb", "할머니께 선물을 드렸어요."],
        ["두 손", "လက်နှစ်ဖက်", "Both hands", "Noun", "두 손으로 물건을 드려요."],
        ["명", "ယောက် (ရေတွက်ပုံ)", "Counter (people)", "Noun", "가족이 네 명이에요."],
        ["산", "တောင်", "Mountain", "Noun", "아버지는 산에 가세요."],
        ["등산", "တောင်တက်ခြင်း", "Hiking", "Noun", "등산을 자주 하세요."],
        ["고향", "ဇာတိမြေ", "Hometown", "Noun", "부모님이 고향에 계세요."],
        ["사진", "ဓာတ်ပုံ", "Photo", "Noun", "가족 사진이에요."],
        ["미래", "အနာဂတ်", "Future", "Noun", "미래의 가족을 소개해요."],
        ["건강하다", "ကျန်းမာသည်", "To be healthy", "Quality Verb", "부모님께서 건강하세요."],
        ["친절하다", "ကြင်နာ/ဖော်ရွေသည်", "To be kind", "Quality Verb", "언니가 아주 친절해요."],
        ["자주", "မကြာခဏ", "Often", "Adverb", "산에 자주 가세요."]
    ],

    // ========================================
    // LEVEL 1B - UNIT 16
    // 여행 (Travel)
    // ========================================

    "1B-16": [
        ["여행", "ခရီးသွားခြင်း", "Travel / Trip", "Noun", "방학에 여행을 가요."],
        ["여행지", "ခရီးသွားနေရာ", "Travel destination", "Noun", "유명한 여행지를 소개해요."],
        ["호텔", "ဟိုတယ်", "Hotel", "Noun", "호텔을 예약했어요."],
        ["한옥", "ကိုရီးယားရိုးရာအိမ်", "Hanok (Korean house)", "Noun", "한옥 스테이를 하고 싶어요."],
        ["절", "ဘုရားကျောင်း (ဗုဒ္ဓဘာသာ)", "Temple", "Noun", "템플 스테이를 해요."],
        ["바다", "ပင်လယ်", "Sea / Ocean", "Noun", "바다에 가고 싶어요."],
        ["해수욕장", "ပင်လယ်ကမ်းခြေ", "Beach", "Noun", "여름에 해수욕장에 가요."],
        ["산", "တောင်", "Mountain", "Noun", "가을에 산이 예뻐요."],
        ["섬", "ကျွန်း", "Island", "Noun", "제주도는 아름다운 섬이에요."],
        ["공원", "ပန်းခြံ", "Park", "Noun", "공원에서 쉬어요."],
        ["박물관", "ပြတိုက်", "Museum", "Noun", "박물관에 가 보세요."],
        ["유적지", "သမိုင်းဝင်နေရာ", "Historic site", "Noun", "경주 유적지를 구경해요."],
        ["안내", "လမ်းညွှန်", "Guide / Information", "Noun", "여행 안내 사이트를 봐요."],
        ["지도", "မြေပုံ", "Map", "Noun", "지도를 보면서 가요."],
        ["카메라", "ကင်မရာ", "Camera", "Noun", "카메라로 사진을 찍어요."],
        ["여권", "ပတ်စ်ပို့ (နိုင်ငံကူးလက်မှတ်)", "Passport", "Noun", "여권을 꼭 챙기세요."],
        ["짐", "အထုပ်အပိုး/ခရီးဆောင်အိတ်", "Luggage", "Noun", "짐을 싸고 있어요."],
        ["기념품", "အမှတ်တရလက်ဆောင်", "Souvenir", "Noun", "기념품을 샀어요."],
        ["사진", "ဓာတ်ပုံ", "Photo", "Noun", "여기에서 사진을 좀 찍어 주세요."],
        ["경치", "ရှုခင်း", "Scenery / View", "Noun", "경치가 정말 좋아요."],
        ["예약하다", "ကြိုတင်ဘွတ်ကင်လုပ်သည်", "To reserve / book", "Action Verb", "호텔 방을 예약했어요."],
        ["구경하다", "လှည့်လည်ကြည့်ရှုသည်", "To sightsee / look around", "Action Verb", "시장을 구경해요."],
        ["찍다", "ရိုက်သည် (ဓာတ်ပုံ)", "To take (a photo)", "Action Verb", "사진 좀 찍어 주세요."],
        ["싸다 (짐)", "အထုပ်ပြင်သည်", "To pack (luggage)", "Action Verb", "여행 짐을 싸요."],
        ["떠나다", "ထွက်ခွာသည်", "To leave / depart", "Action Verb", "내일 여행을 떠나요."],
        ["묵다", "တည်းခိုသည်", "To stay (at hotel)", "Action Verb", "호텔에서 묵어요."],
        ["소개하다", "မိတ်ဆက်ပေးသည်", "To introduce", "Action Verb", "고향을 소개할게요."],
        ["추천하다", "အကြံပြုသည်", "To recommend", "Action Verb", "좋은 식당을 추천해 주세요."],
        ["출발하다", "ထွက်ခွာသည်", "To depart", "Action Verb", "아침 일찍 출발해요."],
        ["도착하다", "ရောက်ရှိသည်", "To arrive", "Action Verb", "호텔에 도착했어요."],
        ["유명하다", "နာမည်ကြီးသည်", "To be famous", "Quality Verb", "부산은 해운대가 유명해요."],
        ["아름답다", "လှပသည်", "To be beautiful", "Quality Verb", "경치가 아름다워요."],
        ["깨끗하다", "သန့်ရှင်းသည်", "To be clean", "Quality Verb", "바다가 아주 깨끗해요."],
        ["조용하다", "တိတ်ဆိတ်သည်", "To be quiet", "Quality Verb", "절이 조용해요."],
        ["신나다", "စိတ်လှုပ်ရှားပျော်ရွှင်သည်", "To be excited", "Quality Verb", "여행이 너무 신나요."],
        ["즐겁다", "ပျော်ရွှင်ဖွယ်ကောင်းသည်", "To be enjoyable", "Quality Verb", "즐거운 여행 되세요."],
        ["계획", "အစီအစဉ်", "Plan", "Noun", "여행 계획을 써요."],
        ["고향", "ဇာတိမြေ", "Hometown", "Noun", "고향의 유명한 곳이에요."],
        ["꼭", "မဖြစ်မနေ/သေချာပေါက်", "Be sure to / Definitely", "Adverb", "시간이 있으면 꼭 가 보세요."],
        ["여기", "ဒီနေရာ", "Here", "Noun", "여기에서 기다릴게요."]
        ],
        // ========================================
    // LEVEL 2A - UNIT 01
    // 소개 (Introduction)
    // ========================================
    "2A-1": [
        ["소개하다","မိတ်ဆက်သည်","To introduce","Action Verb","반 친구를 소개할게요."],
        ["개인 정보","ကိုယ်ရေးအချက်အလက်","Personal information","Noun","개인 정보를 입력해요."],
        ["목적","ရည်ရွယ်ချက်","Purpose","Noun","한국어 공부 목적이 뭐예요?"],
        ["고향","ဇာတိမြေ","Hometown","Noun","제 고향은 춘천이에요."],
        ["호칭","ခေါ်ဝေါ်သုံးနှုန်းမှု (အမည်နာမ)","Form of address / Title","Noun","한국의 호칭을 배웠어요."],
        ["배우다","သင်ယူသည်","To learn","Action Verb","한국어를 배우려고 한국에 왔어요."],
        ["입학하다","ကျောင်းဝင်ခွင့်ရသည်/အပ်သည်","To enter (school)","Action Verb","대학교에 입학했어요."],
        ["유학하다","နိုင်ငံခြားတွင်ပညာသင်သည်","To study abroad","Action Verb","한국에서 유학하고 싶어요."],
        ["취직하다","အလုပ်ရသည်","To get a job","Action Verb","한국 회사에 취직하려고 해요."],
        ["살다","နေထိုင်သည်","To live","Action Verb","고향에서 가족과 살았어요."],
        ["태어나다","မွေးဖွားသည်","To be born","Action Verb","저는 양곤에서 태어났어요."],
        ["자라다","ကြီးပြင်းသည်","To grow up","Action Verb","작은 도시에서 자랐어요."],
        ["유명하다","နာမည်ကြီးသည်","To be famous","Quality Verb","춘천은 닭갈비가 유명합니다."],
        ["친절하다","ကြင်နာ/ဖော်ရွေသည်","To be kind","Quality Verb","고향 사람들이 친절해요."],
        ["조용하다","တိတ်ဆိတ်သည်","To be quiet","Quality Verb","우리 동네는 조용해요."],
        ["복잡하다","ရှုပ်ထွေးသည်/လူကျပ်သည်","To be crowded / complex","Quality Verb","도시는 조금 복잡해요."],
        ["깨끗하다","သန့်ရှင်းသည်","To be clean","Quality Verb","공기가 맑고 깨끗해요."],
        ["따뜻하다","နွေးထွေးသည်","To be warm","Quality Verb","고향 날씨가 따뜻해요."],
        ["넓다","ကျယ်ဝန်းသည်","To be wide / spacious","Quality Verb","공원이 아주 넓어요."],
        ["좁다","ကျဉ်းမြောင်းသည်","To be narrow","Quality Verb","골목이 좁아요."],
        ["많다","များသည်","To be many","Quality Verb","볼거리가 많아요."],
        ["적다","နည်းသည်","To be few / little","Quality Verb","사람이 적어요."],
        ["멀다","ဝေးသည်","To be far","Quality Verb","여기서 고향까지 멀어요."],
        ["가깝다","နီးသည်","To be near","Quality Verb","바다가 가까워요."],
        ["아주","အလွန်","Very","Adverb","아주 좋아요."],
        ["정말","တကယ်","Really","Adverb","정말 반가워요."],
        ["너무","အလွန်/သိပ်ပြီး","Too / Very","Adverb","너무 맛있어요."],
        ["조금","နည်းနည်း","A little","Adverb","조금 매워요."],
        ["꽤","တော်တော်လေး","Quite / Fairly","Adverb","꽤 넓어요."],
        ["별로","သိပ်ပြီး (မ...)","Not really","Adverb","별로 안 멀어요."],
        ["전혀","လုံးဝ (မ...)","Not at all","Adverb","전혀 몰라요."],
        ["도시","မြို့ကြီး","City","Noun","큰 도시에서 왔어요."],
        ["시골","ကျေးလက်/တောရွာ","Countryside","Noun","시골이 조용하고 좋아요."],
        ["인구","လူဦးရေ","Population","Noun","인구가 많아요."],
        ["특산물","ဒေသထွက်ကုန်","Local specialty","Noun","고향 특산물을 소개해요."],
        ["언어","ဘာသာစကား","Language","Noun","외국어를 배워요."],
        ["관심","စိတ်ဝင်စားမှု","Interest","Noun","한국 문화에 관심이 있어요."],
        ["전공","အထူးပြုဘာသာရပ်","Major","Noun","전공이 뭐예요?"],
        ["연락처","ဆက်သွယ်ရန်လိပ်စာ/ဖုန်း","Contact info","Noun","연락처를 알려 주세요."],
        ["나이","အသက်","Age","Noun","나이가 어떻게 되세요?"]
    ],

    // ========================================
    // LEVEL 2A - UNIT 02
    // 취미 (Hobby)
    // ========================================
    "2A-2": [
        ["취미","ဝါသနာ","Hobby","Noun","취미가 뭐예요?"],
        ["동호회","ကလပ်/ဝါသနာရှင်အသင်း","Club","Noun","동호회 회원을 모집해요."],
        ["회원","အဖွဲ့ဝင်","Member","Noun","회원이 많아요."],
        ["모집하다","ခေါ်ယူသည်/စုဆောင်းသည်","To recruit","Action Verb","새 회원을 모집합니다."],
        ["모이다","စုဝေးသည်","To gather / meet","Action Verb","매주 토요일에 모입니다."],
        ["광고","ကြော်ငြာ","Advertisement","Noun","동호회 광고를 봤어요."],
        ["활동","လှုပ်ရှားမှု","Activity","Noun","동호회 활동을 해요."],
        ["요리하다","ချက်ပြုတ်သည်","To cook","Action Verb","저는 요리하는 걸 좋아해요."],
        ["등산하다","တောင်တက်သည်","To hike","Action Verb","주말에 등산해요."],
        ["낚시하다","ငါးမျှားသည်","To fish","Action Verb","아버지는 낚시하는 걸 좋아해요."],
        ["수영하다","ရေကူးသည်","To swim","Action Verb","수영할 줄 알아요?"],
        ["기타","ဂစ်တာ","Guitar","Noun","기타를 칠 줄 알아요."],
        ["피아노","စန္ဒယား","Piano","Noun","피아노를 배워요."],
        ["치다 (악기/운동)","တီးသည်/ကစားသည်","To play (instrument/sport)","Action Verb","테니스를 쳐요."],
        ["그리다 (그림)","ဆွဲသည် (ပန်းချီ)","To draw / paint","Action Verb","그림을 그려요."],
        ["찍다 (사진)","ရိုက်သည် (ဓာတ်ပုံ)","To take (a photo)","Action Verb","사진 찍는 걸 좋아해요."],
        ["모으다","စုဆောင်းသည်","To collect","Action Verb","우표를 모아요."],
        ["뜨개질하다","သိုးမွှေးထိုးသည်","To knit","Action Verb","겨울에 뜨개질해요."],
        ["독서하다","စာဖတ်သည်","To read (books)","Action Verb","취미가 독서예요."],
        ["춤추다","ကသည်","To dance","Action Verb","춤추는 걸 좋아해요."],
        ["노래하다","သီချင်းဆိုသည်","To sing","Action Verb","노래 부르는 걸 좋아해요."],
        ["타다 (스키/자전거)","စီးသည်","To ride (ski/bike)","Action Verb","스키 탈 줄 몰라요."],
        ["알다","သိသည်/တတ်သည်","To know how to","Action Verb","운전할 줄 알아요."],
        ["모르다","မသိသည်/မတတ်သည်","To not know how to","Action Verb","수영할 줄 몰라요."],
        ["가입하다","အဖွဲ့ဝင်သည်","To join","Action Verb","동호회에 가입했어요."],
        ["신청하다","လျှောက်ထားသည်","To apply","Action Verb","온라인으로 신청해요."],
        ["매주","အပတ်တိုင်း","Every week","Adverb","매주 금요일에 모여요."],
        ["매일","နေ့တိုင်း","Every day","Adverb","매일 연습해요."],
        ["매달","လတိုင်း","Every month","Adverb","매달 한 번 만나요."],
        ["매년","နှစ်တိုင်း","Every year","Adverb","매년 여행 가요."],
        ["자주","မကြာခဏ","Often","Adverb","자주 연습해요."],
        ["가끔","တစ်ခါတစ်ရံ","Sometimes","Adverb","가끔 영화를 봐요."],
        ["항상","အမြဲတမ်း","Always","Adverb","항상 즐거워요."],
        ["언제나","အချိန်မရွေး/အမြဲ","Always / Anytime","Adverb","언제나 환영해요."],
        ["연습하다","လေ့ကျင့်သည်","To practice","Action Verb","기타를 연습해요."],
        ["실력","အရည်အချင်း/ကျွမ်းကျင်မှု","Skill","Noun","실력이 늘었어요."],
        ["초보","အစပြုသူ/အခြေခံ","Beginner","Noun","초보도 가입할 수 있어요."],
        ["관심","စိတ်ဝင်စားမှု","Interest","Noun","요리에 관심이 많아요."],
        ["즐겁다","ပျော်ရွှင်ဖွယ်ကောင်းသည်","To be enjoyable","Quality Verb","정말 즐거운 시간이에요."],
        ["재미있다","စိတ်ဝင်စားစရာကောင်းသည်","To be fun / interesting","Quality Verb","취미 생활이 재미있어요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 03
    // 여행 경험 (Travel Experiences)
    // ========================================
    "2A-3": [
        ["경험","အတွေ့အကြုံ","Experience","Noun","좋은 여행 경험이었어요."],
        ["기간","ကာလ","Period / Duration","Noun","여행 기간이 며칠이에요?"],
        ["박 (1박 2일)","ညအိပ် (၁ ညအိပ် ၂ ရက်)","Night (stay)","Noun","1박 2일 동안 다녀왔어요."],
        ["일 (2일)","ရက်","Day","Noun","3일 동안 머물렀어요."],
        ["다녀오다","သွားပြီးပြန်လာသည်","To go and come back","Action Verb","전주에 갔다 왔어요."],
        ["머무르다","တည်းခိုနေထိုင်သည်","To stay","Action Verb","호텔에 머물렀어요."],
        ["구경하다","လှည့်လည်ကြည့်ရှုသည်","To sightsee","Action Verb","한옥마을을 구경했어요."],
        ["체험하다","ကိုယ်တွေ့ခံစားလေ့လာသည်","To experience hands-on","Action Verb","한복을 체험했어요."],
        ["출발하다","ထွက်ခွာသည်","To depart","Action Verb","아침에 출발했어요."],
        ["도착하다","ရောက်ရှိသည်","To arrive","Action Verb","부산에 도착했어요."],
        ["떠나다","ထွက်ခွာသည်","To leave","Action Verb","여행을 떠났어요."],
        ["돌아오다","ပြန်လာသည်","To return","Action Verb","어제 서울로 돌아왔어요."],
        ["예약하다","ကြိုတင်ဘွတ်ကင်လုပ်သည်","To reserve / book","Action Verb","숙소를 예약했어요."],
        ["취소하다","ဖျက်သိမ်းသည်","To cancel","Action Verb","예약을 취소했어요."],
        ["패스","ပတ်စ်/လက်မှတ်","Pass (e.g., KORAIL Pass)","Noun","코레일 패스를 샀어요."],
        ["숙소","တည်းခိုခန်း","Accommodation","Noun","숙소가 깨끗했어요."],
        ["게스트하우스","ဧည့်ဂေဟာ","Guesthouse","Noun","게스트하우스에서 잤어요."],
        ["민속촌","ရိုးရာရွာ","Folk village","Noun","민속촌에 가 봤어요?"],
        ["놀이공원","ကစားကွင်း","Amusement park","Noun","놀이공원에 갔어요."],
        ["온천","ရေပူစမ်း","Hot spring","Noun","온천에서 쉬었어요."],
        ["박물관","ပြတိုက်","Museum","Noun","박물관을 구경했어요."],
        ["미술관","အနုပညာပြခန်း","Art gallery","Noun","미술관에 다녀왔어요."],
        ["유적지","သမိုင်းဝင်နေရာ","Historic site","Noun","경주 유적지가 유명해요."],
        ["경치","ရှုခင်း","Scenery / View","Noun","경치가 정말 아름다웠어요."],
        ["야경","ညရှုခင်း","Night view","Noun","부산 야경이 멋있었어요."],
        ["일출","နေထွက်ချိန်","Sunrise","Noun","바다에서 일출을 봤어요."],
        ["일몰","နေဝင်ချိန်","Sunset","Noun","일몰이 예뻤어요."],
        ["기념품","အမှတ်တရလက်ဆောင်","Souvenir","Noun","기념품을 샀어요."],
        ["엽서","ပို့စ်ကတ်","Postcard","Noun","엽서를 보냈어요."],
        ["짐","အထုပ်အပိုး/ခရီးဆောင်အိတ်","Luggage","Noun","짐을 챙겼어요."],
        ["동안","အတောအတွင်း","During / For","Noun","방학 동안 여행했어요."],
        ["잊다","မေ့သည်","To forget","Action Verb","그 여행을 못 잊어요."],
        ["기억나다","မှတ်မိသည်","To remember","Action Verb","좋은 추억이 기억나요."],
        ["신나다","စိတ်လှုပ်ရှားပျော်ရွှင်သည်","To be excited","Quality Verb","정말 신나는 여행이었어요."],
        ["아름답다","လှပသည်","To be beautiful","Quality Verb","바다가 아름다웠어요."],
        ["멋있다","ခန့်ညား/လှပသည်","To be cool / wonderful","Quality Verb","야경이 멋있었어요."],
        ["아쉽다","နှမြော/စိတ်မကောင်းဖြစ်သည်","To be regretful / a pity","Quality Verb","시간이 짧아서 아쉬웠어요."],
        ["힘들다","ပင်ပန်းခက်ခဲသည်","To be tiring / hard","Quality Verb","많이 걸어서 힘들었어요."],
        ["편하다","သက်တောင့်သက်သာရှိသည်","To be comfortable","Quality Verb","기차 여행이 편했어요."],
        ["꼭","မဖြစ်မနေ/သေချာပေါက်","Definitely / Be sure to","Adverb","부산에 꼭 가 보세요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 04
    // 쇼핑 (Shopping)
    // ========================================
    "2A-4": [
        ["쇼핑","ဈေးဝယ်ခြင်း","Shopping","Noun","쇼핑을 좋아해요."],
        ["상품","ကုန်ပစ္စည်း","Product / Goods","Noun","상품을 구매했어요."],
        ["구매하다","ဝယ်ယူသည်","To purchase","Action Verb","인터넷으로 구매했어요."],
        ["교환하다","လဲလှယ်သည်","To exchange","Action Verb","운동화를 교환하고 싶어요."],
        ["환불하다","ငွေပြန်အမ်းသည်","To refund","Action Verb","환불해 주세요."],
        ["문의하다","စုံစမ်းမေးမြန်းသည်","To inquire","Action Verb","교환에 대해 문의합니다."],
        ["할인","လျှော့ဈေး","Discount","Noun","할인 광고를 봤어요."],
        ["세일","အရောင်းပွဲတော်/လျှော့ဈေး","Sale","Noun","백화점에서 세일해요."],
        ["가격","ဈေးနှုန်း","Price","Noun","가격이 얼마예요?"],
        ["영수증","ဘောင်ချာ/ပြေစာ","Receipt","Noun","영수증을 가지고 왔어요."],
        ["현금","ငွေသား","Cash","Noun","현금으로 계산할게요."],
        ["카드","ကတ် (ဘဏ်ကတ်/ခရက်ဒစ်)","Card","Noun","카드로 결제할게요."],
        ["결제하다","ငွေပေးချေသည်","To pay","Action Verb","카드로 결제했어요."],
        ["계산하다","ငွေရှင်းသည်/တွက်သည်","To calculate / pay","Action Verb","여기서 계산해요."],
        ["거스름돈","ပြန်အမ်းငွေ","Change (money)","Noun","거스름돈 여기 있어요."],
        ["사이즈","အရွယ်အစား","Size","Noun","더 큰 사이즈 있어요?"],
        ["디자인","ဒီဇိုင်း","Design","Noun","디자인이 예뻐요."],
        ["색깔","အရောင်","Color","Noun","다른 색깔로 주세요."],
        ["무늬","အဆင်/ပုံစံ","Pattern","Noun","줄무늬가 예뻐요."],
        ["어울리다","လိုက်ဖက်သည်","To suit / look good on","Action Verb","이 옷이 잘 어울려요."],
        ["입어 보다","ဝတ်ကြည့်သည်","To try on (clothes)","Action Verb","입어 봐도 돼요?"],
        ["신어 보다","စီးကြည့်သည်","To try on (shoes)","Action Verb","신어 보고 싶어요."],
        ["쓰다 (모자/안경)","ဆောင်း/တပ်သည်","To wear (hat/glasses)","Action Verb","모자를 써 봤어요."],
        ["길다","ရှည်သည်","To be long","Quality Verb","이거보다 더 긴 거 있어요?"],
        ["짧다","တိုသည်","To be short","Quality Verb","소매가 조금 짧아요."],
        ["크다","ကြီးသည်","To be big","Quality Verb","옷이 너무 커요."],
        ["작다","သေးသည်","To be small","Quality Verb","신발이 작아요."],
        ["좁다","ကျဉ်းသည်/ကြပ်သည်","To be tight / narrow","Quality Verb","발이 조금 좁아요."],
        ["넓다","ကျယ်သည်/ချောင်သည်","To be loose / wide","Quality Verb","바지가 넓어요."],
        ["무겁다","လေးသည်","To be heavy","Quality Verb","가방이 무거워요."],
        ["가볍다","ပေါ့သည်","To be light","Quality Verb","이 운동화는 가벼워요."],
        ["두껍다","ထူသည်","To be thick","Quality Verb","코트가 두꺼워요."],
        ["얇다","ပါးသည်","To be thin","Quality Verb","셔츠가 얇아요."],
        ["깎다 (가격)","ဈေးဆစ်သည်/လျှော့သည်","To bargain / lower price","Action Verb","조금만 깎아 주세요."],
        ["포장하다","ထုပ်ပိုးသည်","To wrap / pack","Action Verb","선물 포장해 주세요."],
        ["택배","ပစ္စည်းပို့ဆောင်မှု","Delivery / Courier","Noun","택배로 보내 주세요."],
        ["시장","ဈေး","Market","Noun","유명한 시장에 갔어요."],
        ["점원","ဆိုင်ဝန်ထမ်း","Clerk / Salesperson","Noun","점원에게 물어보세요."],
        ["손님","ဖောက်သည်/ဧည့်သည်","Customer","Noun","손님이 많아요."],
        ["무료","အခမဲ့","Free","Noun","배송이 무료예요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 05
    // 우체국과 은행 (Post Offices & Banks)
    // ========================================
    "2A-5": [
        ["우체국","စာတိုက်","Post office","Noun","우체국에 소포 보내러 왔어요."],
        ["은행","ဘဏ်","Bank","Noun","은행에서 통장을 만들었어요."],
        ["소포","ပါဆယ်ထုပ်","Package / Parcel","Noun","소포를 보내려고 왔는데요."],
        ["택배","ပစ္စည်းပို့ဆောင်မှု","Courier / Delivery","Noun","택배 기사가 전화했어요."],
        ["편지","စာ","Letter","Noun","고향에 편지를 보냈어요."],
        ["엽서","ပို့စ်ကတ်","Postcard","Noun","엽서에 우표를 붙여요."],
        ["우표","တံဆိပ်ခေါင်း","Stamp","Noun","우표를 두 장 샀어요."],
        ["봉투","စာအိတ်","Envelope","Noun","편지 봉투 주세요."],
        ["상자","ပုံး/သေတ္တာ","Box","Noun","상자에 물건을 넣어요."],
        ["무게","အလေးချိန်","Weight","Noun","무게를 재요."],
        ["재다","တိုင်း/ချိန်သည်","To measure / weigh","Action Verb","소포 무게를 재요."],
        ["붙이다","ကပ်သည်","To stick / attach","Action Verb","우표를 붙여요."],
        ["보내다","ပို့သည်","To send","Action Verb","항공편으로 보내요."],
        ["부치다","ပို့သည် (စာ/ပါဆယ်)","To mail / ship","Action Verb","소포를 부쳤어요."],
        ["일반 우편","ရိုးရိုးစာ","Regular mail","Noun","일반 우편은 싸요."],
        ["등기","မှတ်ပုံတင်စာ","Registered mail","Noun","등기로 보내 주세요."],
        ["국제 특급 (EMS)","အပြည်ပြည်ဆိုင်ရာအမြန်စာ","EMS","Noun","EMS로 보내면 빨라요."],
        ["항공편","လေကြောင်း","Air mail","Noun","항공편으로 부칠게요."],
        ["선편","ရေကြောင်း","Surface mail","Noun","선편은 시간이 오래 걸려요."],
        ["주소","လိပ်စာ","Address","Noun","주소를 정확하게 쓰세요."],
        ["통장","ဘဏ်စာအုပ်","Bankbook","Noun","통장을 만들려고 해요."],
        ["체크카드","ဒက်ဘစ်ကတ်","Debit / Check card","Noun","체크카드를 발급받았어요."],
        ["현금인출기 (ATM)","အေတီအမ်စက်","ATM","Noun","ATM에서 돈을 찾아요."],
        ["비밀번호","လျှို့ဝှက်နံပါတ်","Password / PIN","Noun","비밀번호를 눌러 주세요."],
        ["누르다","နှိပ်သည်","To press","Action Verb","확인 버튼을 누르세요."],
        ["신분증","မှတ်ပုံတင်ကတ်","ID card","Noun","신분증이 필요해요."],
        ["계좌","ဘဏ်အကောင့်","Bank account","Noun","계좌 번호를 알려 주세요."],
        ["입금","ငွေသွင်းခြင်း","Deposit","Noun","현금을 입금했어요."],
        ["출금","ငွေထုတ်ခြင်း","Withdrawal","Noun","만 원을 출금했어요."],
        ["송금","ငွေလွှဲခြင်း","Remittance / Transfer","Noun","고향에 송금해요."],
        ["이체","အကောင့်လွှဲပြောင်းခြင်း","Account transfer","Noun","계좌 이체했어요."],
        ["환전","ငွေလဲခြင်း","Currency exchange","Noun","달러를 원으로 환전해요."],
        ["수수료","ဝန်ဆောင်ခ","Commission / Fee","Noun","수수료가 있어요."],
        ["잔액","လက်ကျန်ငွေ","Balance","Noun","잔액을 조회해요."],
        ["넣다","ထည့်သည်","To put in","Action Verb","카드를 넣으세요."],
        ["빼다 (카드)","ထုတ်သည်","To take out","Action Verb","카드를 빼세요."],
        ["찾다 (돈)","ထုတ်သည် (ငွေ)","To withdraw","Action Verb","돈을 찾으러 갔어요."],
        ["만들다","ပြုလုပ်သည်","To make / open","Action Verb","통장을 만들어요."],
        ["서명하다","လက်မှတ်ထိုးသည်","To sign","Action Verb","여기에 서명하세요."],
        ["도장","တံဆိပ်တုံး","Stamp / Seal","Noun","도장을 찍어요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 06
    // 하루 일과 (Daily Routine)
    // ========================================
    "2A-6": [
        ["하루 일과","နေ့စဉ်လုပ်ငန်းစဉ်","Daily routine","Noun","하루 일과를 써요."],
        ["집안일","အိမ်မှုကိစ္စ","Household chores","Noun","집안일을 분담해요."],
        ["분담하다","ခွဲဝေလုပ်ဆောင်သည်","To divide (work)","Action Verb","청소와 설거지를 분담했어요."],
        ["청소하다","သန့်ရှင်းရေးလုပ်သည်","To clean","Action Verb","토요일마다 청소를 해요."],
        ["청소기","ဖုန်စုပ်စက်","Vacuum cleaner","Noun","청소기를 돌려요."],
        ["쓸다","တံမြက်စည်းလှည်းသည်","To sweep","Action Verb","방을 쓸어요."],
        ["닦다","သုတ်သည်/တိုက်သည်","To wipe / mop","Action Verb","창문을 닦아요."],
        ["설거지하다","ပန်းကန်ဆေးသည်","To wash dishes","Action Verb","밥 먹고 설거지해요."],
        ["빨래하다","အဝတ်လျှော်သည်","To do laundry","Action Verb","주말에 빨래해요."],
        ["세탁기","အဝတ်လျှော်စက်","Washing machine","Noun","세탁기를 돌려요."],
        ["널다 (빨래)","အဝတ်လှန်းသည်","To hang laundry","Action Verb","베란다에 빨래를 널어요."],
        ["개다 (빨래)","အဝတ်ခေါက်သည်","To fold laundry","Action Verb","마른 빨래를 개어요."],
        ["다리다","မီးပူတိုက်သည်","To iron","Action Verb","셔츠를 다려요."],
        ["쓰레기","အမှိုက်","Trash / Garbage","Noun","쓰레기를 버려요."],
        ["분리배출","အမှိုက်ခွဲခြားစွန့်ပစ်ခြင်း","Waste sorting","Noun","쓰레기 분리배출을 해요."],
        ["버리다","စွန့်ပစ်သည်","To throw away","Action Verb","쓰레기를 버리러 가요."],
        ["정리하다","စီစဉ်သိမ်းဆည်းသည်","To organize / tidy up","Action Verb","책상을 정리해요."],
        ["치우다","ရှင်းလင်းသည်","To clear away","Action Verb","방을 치워요."],
        ["요리하다","ချက်ပြုတ်သည်","To cook","Action Verb","저녁을 요리해요."],
        ["장을 보다","ဈေးဝယ်ထွက်သည် (ချက်ဖို့)","To grocery shop","Action Verb","마트에서 장을 봐요."],
        ["일어나다","အိပ်ရာထသည်","To wake up","Action Verb","7시에 일어나요."],
        ["세수하다","မျက်နှာသစ်သည်","To wash face","Action Verb","먼저 세수해요."],
        ["양치하다","သွားတိုက်သည်","To brush teeth","Action Verb","양치를 해요."],
        ["샤워하다","ရေချိုးသည်","To shower","Action Verb","저녁에 샤워해요."],
        ["갈아입다","အဝတ်လဲသည်","To change clothes","Action Verb","외출복으로 갈아입어요."],
        ["화장하다","မိတ်ကပ်လိမ်းသည်","To put on makeup","Action Verb","외출 전에 화장해요."],
        ["출근하다","ရုံးတက်သည်","To go to work","Action Verb","8시에 출근해요."],
        ["퇴근하다","ရုံးဆင်းသည်","To leave work","Action Verb","6시에 퇴근해요."],
        ["끝나다","ပြီးဆုံးသည်","To finish / end","Action Verb","수업이 끝난 후에 갔어요."],
        ["휴식하다","အနားယူသည်","To take a rest","Action Verb","잠깐 휴식해요."],
        ["산책하다","လမ်းလျှောက်သည်","To take a walk","Action Verb","저녁에 산책해요."],
        ["일기","ဒိုင်ယာရီ","Diary","Noun","밤에 일기를 써요."],
        ["전","အရင် (မတိုင်ခင်)","Before","Noun","자기 전에 책을 읽어요."],
        ["후","အပြီး (နောက်)","After","Noun","운동한 후에 샤워해요."],
        ["마다","တိုင်း (နေ့တိုင်း/ပတ်တိုင်း)","Every","Noun (Suffix)","토요일마다 청소해요."],
        ["깨끗하다","သန့်ရှင်းသည်","To be clean","Quality Verb","집이 깨끗해졌어요."],
        ["더럽다","ညစ်ပတ်သည်","To be dirty","Quality Verb","방이 조금 더러워요."],
        ["어지럽다","ရှုပ်ပွနေသည်","To be messy","Quality Verb","책상이 어지러워요."],
        ["바쁘다","အလုပ်များသည်","To be busy","Quality Verb","평일에 너무 바빠요."],
        ["먼저","အရင်","First","Adverb","먼저 청소할게요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 07
    // 길 찾기 (Getting Directions)
    // ========================================
    "2A-7": [
        ["길","လမ်း","Road / Way","Noun","길을 안내해 주세요."],
        ["방향","ဦးတည်ရာ/ဘက်","Direction","Noun","이 방향으로 가세요."],
        ["왼쪽","ဘယ်ဘက်","Left side","Noun","왼쪽으로 가세요."],
        ["오른쪽","ညာဘက်","Right side","Noun","오른쪽에 영화관이 있어요."],
        ["직진","တည့်တည့်","Straight ahead","Noun","직진하세요."],
        ["똑바로","တည့်တည့်/ဖြောင့်ဖြောင့်","Straight","Adverb","똑바로 가세요."],
        ["사거리","လမ်းဆုံ (၄ လမ်းဆုံ)","Intersection (4-way)","Noun","사거리에서 돌아요."],
        ["삼거리","လမ်းခွ (၃ လမ်းဆုံ)","T-junction","Noun","삼거리가 나와요."],
        ["횡단보도","လူကူးမျဉ်းကျား","Crosswalk","Noun","횡단보도를 건너세요."],
        ["신호등","မီးပွိုင့်","Traffic light","Noun","신호등을 보세요."],
        ["육교","လူကူးခုံးကျော်တံတား","Overpass / Footbridge","Noun","육교를 건너가요."],
        ["지하도","မြေအောက်လူကူးလမ်း","Underpass","Noun","지하도로 내려가요."],
        ["골목","လမ်းကြား","Alley","Noun","이 골목으로 들어가세요."],
        ["모퉁이","လမ်းထောင့်","Corner","Noun","모퉁이를 도세요."],
        ["건너편","မျက်နှာချင်းဆိုင်ဘက်","Across / Opposite side","Noun","은행 건너편에 있어요."],
        ["맞은편","မျက်နှာချင်းဆိုင်ဘက်","Opposite side","Noun","맞은편으로 건너세요."],
        ["근처","အနီးအနား","Nearby / Vicinity","Noun","역 근처에 있어요."],
        ["가다 (쭉)","ဆက်သွားသည်","To go straight","Action Verb","쭉 가세요."],
        ["돌다","ကွေ့သည်","To turn","Action Verb","오른쪽으로 도세요."],
        ["건너다","ဖြတ်ကူးသည်","To cross","Action Verb","길을 건너세요."],
        ["지나다","ဖြတ်ကျော်သည်","To pass by","Action Verb","우체국을 지나가요."],
        ["들어가다","ဝင်သွားသည်","To enter","Action Verb","건물 안으로 들어가세요."],
        ["나가다","ထွက်သွားသည်","To go out","Action Verb","2번 출구로 나가세요."],
        ["올라가다","တက်သွားသည်","To go up","Action Verb","3층으로 올라가세요."],
        ["내려가다","ဆင်းသွားသည်","To go down","Action Verb","계단으로 내려가세요."],
        ["갈아타다","ပြောင်းစီးသည်","To transfer","Action Verb","2호선으로 갈아타세요."],
        ["세우다 (택시)","ရပ်သည် (ကား)","To stop / pull over","Action Verb","여기에서 세워 주세요."],
        ["안내하다","လမ်းညွှန်သည်","To guide / direct","Action Verb","길을 안내했어요."],
        ["알다","သိသည်","To know","Action Verb","어디에 있는지 알아요."],
        ["모르다","မသိသည်","To not know","Action Verb","길을 잘 몰라요."],
        ["헤매다","လမ်းပျောက်သည်/ဝေ့ဝဲနေသည်","To get lost / wander","Action Verb","길을 조금 헤맸어요."],
        ["교통약자 배려석","ဦးစားပေးထိုင်ခုံ","Priority seat","Noun","교통약자 배려석을 비워 둬요."],
        ["노선","လမ်းကြောင်း","Route / Line","Noun","버스 노선을 확인해요."],
        ["출구","ထွက်ပေါက်","Exit","Noun","1번 출구예요."],
        ["입구","ဝင်ပေါက်","Entrance","Noun","입구에서 기다릴게요."],
        ["막히다","လမ်းပိတ်သည်","To be jammed","Action Verb","퇴근 시간에 막혀요."],
        ["걸리다","ကြာသည် (အချိန်)","To take (time)","Action Verb","얼마나 걸릴까요?"],
        ["얼마나","ဘယ်လောက် (အချိန်/အကွာ)","How long / How much","Adverb","얼마나 걸려요?"],
        ["금방","ချက်ချင်း/ခဏလေး","Soon / Right away","Adverb","금방 도착해요."],
        ["쪽","ဘက်/အခြမ်း","Side / Direction","Noun","오른쪽으로 가세요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 08
    // 모임 (Gathering)
    // ========================================
    "2A-8": [
        ["모임","စုဝေးပွဲ/တွေ့ဆုံပွဲ","Gathering / Meetup","Noun","모임 계획을 세워요."],
        ["파티","ပါတီ","Party","Noun","축하 파티를 하기로 했어요."],
        ["축하하다","ဂုဏ်ပြုသည်","To congratulate","Action Verb","졸업을 축하해요."],
        ["집들이","အိမ်သစ်တက်ပွဲ","Housewarming party","Noun","집들이에 초대해요."],
        ["송별회","နှုတ်ဆက်ပွဲ","Farewell party","Noun","송별회를 열어요."],
        ["환영회","ကြိုဆိုပွဲ","Welcome party","Noun","신입생 환영회예요."],
        ["회식","ရုံး/အဖွဲ့လိုက်ညစာစားပွဲ","Company dinner","Noun","금요일에 회식이 있어요."],
        ["동창회","ကျောင်းဟောင်းသူငယ်ချင်းတွေ့ဆုံပွဲ","Alumni reunion","Noun","동창회에 갔어요."],
        ["초대하다","ဖိတ်ခေါ်သည်","To invite","Action Verb","친구들을 초대했어요."],
        ["참석하다","တက်ရောက်သည်","To attend","Action Verb","모임에 참석할게요."],
        ["빠지다","ပျက်ကွက်သည်","To be absent / skip","Action Verb","일이 있어서 빠졌어요."],
        ["준비하다","ပြင်ဆင်သည်","To prepare","Action Verb","제가 먹을 것을 준비할게요."],
        ["정하다","သတ်မှတ်သည်","To decide / set","Action Verb","날짜를 정했어요."],
        ["예약하다","ကြိုတင်ဘွတ်ကင်လုပ်သည်","To reserve","Action Verb","식당을 예약했어요."],
        ["모으다","စုဆောင်းသည်","To collect / gather","Action Verb","회비를 모아요."],
        ["회비","အဖွဲ့ဝင်ကြေး/စုပေါင်းငွေ","Membership fee / dues","Noun","회비는 만 원이에요."],
        ["장소","နေရာ","Place / Venue","Noun","모임 장소가 어디예요?"],
        ["일정","အစီအစဉ်/အချိန်ဇယား","Schedule","Noun","일정을 확인하세요."],
        ["선물","လက်ဆောင်","Gift / Present","Noun","휴지를 선물로 샀어요."],
        ["휴지","တစ်ရှူး","Toilet paper / Tissue","Noun","집들이 선물로 휴지를 샀어요."],
        ["세제","ဆပ်ပြာမှုန့်","Detergent","Noun","세제를 선물해요."],
        ["화분","ပန်းအိုး","Flower pot","Noun","작은 화분을 샀어요."],
        ["케이크","ကိတ်မုန့်","Cake","Noun","케이크에 초를 켜요."],
        ["풍선","ပူဖောင်း","Balloon","Noun","풍선으로 꾸몄어요."],
        ["꾸미다","အလှဆင်သည်","To decorate","Action Verb","방을 예쁘게 꾸몄어요."],
        ["나누다","မျှဝေသည်","To share / divide","Action Verb","이야기를 나눴어요."],
        ["즐기다","ပျော်ရွှင်စွာခံစားသည်","To enjoy","Action Verb","파티를 즐겼어요."],
        ["헤어지다","လမ်းခွဲသည်","To part ways / say goodbye","Action Verb","아쉬워하며 헤어졌어요."],
        ["연락하다","ဆက်သွယ်သည်","To contact","Action Verb","도착하면 연락하세요."],
        ["잊다","မေ့သည်","To forget","Action Verb","약속을 잊지 마세요."],
        ["기억하다","မှတ်မိသည်","To remember","Action Verb","꼭 기억할게요."],
        ["감사하다","ကျေးဇူးတင်သည်","To thank","Action Verb","와 주셔서 감사합니다."],
        ["기쁘다","ဝမ်းသာသည်","To be happy / glad","Quality Verb","정말 기뻐요."],
        ["반갑다","တွေ့ရတာဝမ်းသာသည်","To be glad to meet","Quality Verb","오랜만이라 반가워요."],
        ["아쉽다","နှမြော/စိတ်မကောင်းဖြစ်သည်","To be a pity / sad","Quality Verb","못 와서 아쉬워요."],
        ["즐겁다","ပျော်ရွှင်ဖွယ်ကောင်းသည်","To be enjoyable","Quality Verb","즐거운 모임이었어요."],
        ["오랜만","မတွေ့တာကြာပြီ","Long time no see","Noun","오랜만이에요!"],
        ["모두","အားလုံး","All / Everyone","Adverb","모두 같이 먹어요."],
        ["꼭","မဖြစ်မနေ","Definitely","Adverb","꼭 참석하세요."],
        ["아마","ဖြစ်နိုင်ချေရှိ/ထင်တယ်","Probably / Maybe","Adverb","아마 늦을 거예요."]
    ],

    // ========================================
    // LEVEL 2A - UNIT 09
    // 건강한 생활 (Healthy Life)
    // ========================================
    "2A-9": [
        ["건강","ကျန်းမာရေး","Health","Noun","건강이 제일 중요해요."],
        ["증상","ရောဂါလက္ခဏာ","Symptom","Noun","증상을 설명하세요."],
        ["상담하다","တိုင်ပင်ဆွေးနွေးသည်","To consult","Action Verb","건강에 대해 상담해요."],
        ["조언하다","အကြံပေးသည်","To advise","Action Verb","친구가 조언해 줬어요."],
        ["추천하다","အကြံပြုညွှန်းသည်","To recommend","Action Verb","좋은 병원을 추천해요."],
        ["붓다","ရောင်သည်","To be swollen","Action Verb","목이 부은 것 같아요."],
        ["낫다","သက်သာသည်/ပျောက်ကင်းသည်","To get better / recover","Action Verb","약을 먹고 다 나았어요."],
        ["앓다","ဖျားနာသည်","To suffer from","Action Verb","감기를 앓고 있어요."],
        ["토하다","အန်သည်","To vomit","Action Verb","속이 안 좋아서 토했어요."],
        ["설사하다","ဝမ်းလျှောသည်","To have diarrhea","Action Verb","배탈이 나서 설사해요."],
        ["기침하다","ချောင်းဆိုးသည်","To cough","Action Verb","기침이 계속 나요."],
        ["재채기하다","နှာချေသည်","To sneeze","Action Verb","재채기를 해요."],
        ["코피가 나다","နှာခေါင်းသွေးလျှံသည်","To have a nosebleed","Action Verb","코피가 났어요."],
        ["삐다","အကြောတင်သည်/ခေါက်သည်","To sprain","Action Verb","발목을 삐었어요."],
        ["부러지다","ကျိုးသည် (အရိုး)","To break (bone)","Action Verb","팔이 부러졌어요."],
        ["데다","အပူလောင်သည်","To get burned","Action Verb","뜨거운 물에 손을 데었어요."],
        ["베다","ဓားရှသည်","To get cut","Action Verb","칼에 손을 베었어요."],
        ["가렵다","ယားသည်","To be itchy","Quality Verb","피부가 가려워요."],
        ["어지럽다","မူးဝေသည်","To be dizzy","Quality Verb","머리가 어지러워요."],
        ["쓰러지다","လဲကျသည်/မေ့လဲသည်","To collapse / faint","Action Verb","갑자기 쓰러졌어요."],
        ["진통제","အကိုက်အခဲပျောက်ဆေး","Painkiller","Noun","편의점에서 진통제를 샀어요."],
        ["해열제","အဖျားကျဆေး","Fever reducer","Noun","열이 나서 해열제를 먹었어요."],
        ["소화제","အစာကြေဆေး","Digestive medicine","Noun","소화가 안 돼서 소화제를 먹었어요."],
        ["감기약","အအေးမိပျောက်ဆေး","Cold medicine","Noun","감기약을 먹는 게 어때요?"],
        ["안약","မျက်စဉ်းဆေး","Eye drops","Noun","눈이 아파서 안약을 넣어요."],
        ["파스","ကပ်ဆေး/အကိုက်အခဲပျောက်ပလာစတာ","Pain-relief patch","Noun","허리에 파스를 붙였어요."],
        ["연고","လိမ်းဆေး","Ointment","Noun","상처에 연고를 발라요."],
        ["밴드","ပလာစတာ","Band-aid","Noun","밴드를 붙였어요."],
        ["알약","ဆေးပြား/ဆေးလုံး","Pill / Tablet","Noun","알약을 삼켜요."],
        ["물약","ဆေးရည်","Liquid medicine","Noun","아이에게 물약을 줘요."],
        ["바르다","လိမ်းသည်","To apply (ointment)","Action Verb","연고를 바르세요."],
        ["붙이다","ကပ်သည်","To stick (patch/band)","Action Verb","파스를 붙이세요."],
        ["넣다 (안약)","ထည့်သည် (မျက်စဉ်း)","To put in (drops)","Action Verb","안약을 넣으세요."],
        ["피부가 좋다","အသားအရေကောင်းသည်","To have good skin","Quality Verb","피부가 좋아 보여요."],
        ["얼굴색","မျက်နှာအရောင်/အသွင်","Complexion","Noun","얼굴색이 안 좋아 보여요."],
        ["목소리","အသံ","Voice","Noun","목소리가 쉬었어요."],
        ["컨디션","ခန္ဓာကိုယ်အခြေအနေ","Physical condition","Noun","컨디션이 안 좋아요."],
        ["스트레스","စိတ်ဖိစီးမှု","Stress","Noun","스트레스를 받았어요."],
        ["규칙적","စည်းကမ်းတကျ/ပုံမှန်","Regular","Noun","규칙적으로 운동하세요."],
        ["푹","ကောင်းကောင်း/နှစ်နှစ်ခြိုက်ခြိုက်","Well / Deeply","Adverb","집에서 푹 쉬세요."]
        ],
    "2B-10": [
    ["학교생활", "ကျောင်းဘဝ", "School life", "Noun", "학교생활이 재미있어요."],
    ["시험공부", "စာမေးပွဲအတွက်စာလေ့လာခြင်း", "Studying for an exam", "Noun", "우리 같이 시험공부를 하자."],
    ["기숙사", "အဆောင်", "Dormitory", "Noun", "기숙사를 신청하려고 해요."],
    ["신청하다", "လျှောက်ထားသည်", "To apply", "Action Verb", "기숙사를 신청하려면 어떻게 해야 하나요?"],
    ["안내문", "ကြေညာစာ/လမ်းညွှန်စာ", "Notice / Guide", "Noun", "기숙사 신청 안내문을 읽어요."],
    ["게시판", "ကြော်ငြာသင်ပုန်း", "Bulletin board", "Noun", "학교 인터넷 게시판의 글을 봐요."],
    ["이메일", "အီးမေးလ်", "Email", "Noun", "교수님께 이메일을 보냈어요."],
    ["반말", "ရင်းနှီးစွာပြောသောစကား (ဗန်မာလ်)", "Informal speech", "Noun", "친한 친구에게는 반말을 써요."],
    ["존댓말", "ယဉ်ကျေးစွာပြောသောစကား (ဂျွန်ဒဲလ်မာလ်)", "Polite/honorific speech", "Noun", "선생님께는 존댓말을 써요."],
    ["전공", "အထူးပြုဘာသာရပ်", "Major", "Noun", "전공이 무엇인가요?"],
    ["강의", "ပို့ချချက်/သင်ခန်းစာ", "Lecture", "Noun", "강의를 열심히 들어요."],
    ["수강신청", "ဘာသာရပ်စာရင်းသွင်းခြင်း", "Course registration", "Noun", "내일 수강신청을 해요."],
    ["학기", "စာသင်နှစ်ဝက်", "Semester", "Noun", "이번 학기가 끝났어요."],
    ["방학", "ကျောင်းပိတ်ရက်", "School vacation", "Noun", "여름 방학이 기다려져요."],
    ["성적", "ရမှတ်/အဆင့်", "Grade / Score", "Noun", "시험 성적이 잘 나왔어요."],
    ["장학금", "ပညာသင်ဆု", "Scholarship", "Noun", "장학금을 받고 싶어요."],
    ["과제", "အိမ်စာ/တာဝန် (ပရောဂျက်)", "Assignment", "Noun", "과제를 제출했어요."],
    ["제출하다", "တင်သွင်းသည်", "To submit", "Action Verb", "내일까지 리포트를 제출하세요."],
    ["발표하다", "တင်ပြသည်", "To present", "Action Verb", "수업 시간에 발표를 했어요."],
    ["출석하다", "အတန်းတက်သည်", "To attend", "Action Verb", "매일 학교에 출석해요."],
    ["결석하다", "အတန်းပျက်သည်", "To be absent", "Action Verb", "아파서 결석했어요."],
    ["지각하다", "နောက်ကျသည်", "To be late", "Action Verb", "버스가 막혀서 지각했어요."],
    ["질문하다", "မေးခွန်းမေးသည်", "To ask a question", "Action Verb", "모르는 것은 질문하세요."],
    ["대답하다", "ဖြေကြားသည်", "To answer", "Action Verb", "질문에 잘 대답했어요."],
    ["복습하다", "ပြန်လည်လေ့လာသည်", "To review", "Action Verb", "배운 것을 복습해요."],
    ["예습하다", "ကြိုတင်လေ့လာသည်", "To preview", "Action Verb", "다음 단원을 예습해요."],
    ["합격하다", "စာမေးပွဲအောင်သည်", "To pass (an exam)", "Action Verb", "시험에 합격했어요."],
    ["떨어지다", "စာမေးပွဲကျသည်", "To fail (an exam)", "Action Verb", "시험에 떨어졌어요."],
    ["도서관", "စာကြည့်တိုက်", "Library", "Noun", "도서관에서 공부해요."],
    ["열람실", "စာဖတ်ခန်း", "Reading room", "Noun", "열람실이 조용해요."],
    ["학생증", "ကျောင်းသားကတ်", "Student ID", "Noun", "학생증을 챙기세요."],
    ["등록금", "ကျောင်းလခ", "Tuition fee", "Noun", "등록금을 냈어요."],
    ["동아리", "ကလပ်/အသင်းအဖွဲ့", "Club", "Noun", "동아리 활동을 해요."],
    ["선배", "စီနီယာ (ကျောင်းသားကြီး)", "Senior", "Noun", "선배에게 물어봤어요."],
    ["후배", "ဂျူနီယာ (ကျောင်းသားငယ်)", "Junior", "Noun", "후배를 도와줬어요."],
    ["동기", "အတန်းဖော်/တစ်နှစ်တည်းတက်သူ", "Classmate / Peer", "Noun", "대학교 동기예요."],
    ["조교", "လက်ထောက်ဆရာ", "Teaching assistant", "Noun", "조교님께 제출했어요."],
    ["교수님", "ပါမောက္ခ", "Professor", "Noun", "교수님 연구실에 갔어요."],
    ["유용하다", "အသုံးဝင်သည်", "To be useful", "Quality Verb", "정말 유용한 정보네요."],
    ["꼭", "မဖြစ်မနေ/သေချာပေါက်", "Definitely", "Adverb", "꼭 읽어 보세요."]
],

"2B-11": [
    ["순두부찌개", "တိုဟူးပျော့ဟင်းရည်", "Soft tofu stew", "Noun", "난 순두부찌개 먹을래."],
    ["냉면", "ခေါက်ဆွဲအေး", "Cold noodles", "Noun", "제가 먹어 본 냉면 중에서 제일 맛있었어요."],
    ["갈비", "နံရိုးကင်", "Grilled ribs", "Noun", "갈비가 아주 부드러워요."],
    ["삼계탕", "ကြက်ပေါင်းဂျင်ဆင်းစွပ်ပြုတ်", "Ginseng chicken soup", "Noun", "여름에 삼계탕을 먹어요."],
    ["부침개", "ကိုရီးယားအကြော်ပြား", "Korean pancake", "Noun", "비 오는 날 부침개를 먹어요."],
    ["해물파전", "ပင်လယ်စာကြက်သွန်မြိတ်ကြော်", "Seafood scallion pancake", "Noun", "해물파전이 바삭해요."],
    ["반찬", "အရံဟင်း", "Side dish", "Noun", "한국의 반찬 문화가 좋아요."],
    ["국물", "ဟင်းရည်/စွပ်ပြုတ်ရည်", "Broth / Soup", "Noun", "국물이 시원하고 맛있어요."],
    ["맛집", "စားသောက်ဆိုင်ကောင်း", "Must-eat restaurant", "Noun", "학교 근처 맛집을 소개해요."],
    ["후기", "သုံးသပ်ချက်/ရီဗျူး", "Review", "Noun", "식당 후기를 읽었어요."],
    ["평가", "အကဲဖြတ်ချက်", "Evaluation", "Noun", "음식 평가가 좋아요."],
    ["추천하다", "အကြံပြုညွှန်းသည်", "To recommend", "Action Verb", "맛있는 메뉴를 추천해 주세요."],
    ["주문하다", "မှာယူသည်", "To order", "Action Verb", "음식을 주문했어요."],
    ["배달하다", "ပို့ဆောင်သည် (အစားအစာ)", "To deliver", "Action Verb", "치킨을 배달시켜요."],
    ["굽다", "ကင်သည်", "To grill / bake", "Action Verb", "고기를 맛있게 구웠어요."],
    ["끓이다", "ပြုတ်သည်/တည်သည်", "To boil", "Action Verb", "찌개를 끓여요."],
    ["볶다", "ကြော်လှော်သည်", "To stir-fry", "Action Verb", "밥을 볶아요."],
    ["튀기다", "ဆီပူကြော်သည်", "To deep-fry", "Action Verb", "닭을 튀겼어요."],
    ["담그다 (김치)", "စိမ်/တည်သည် (ကင်ချီ)", "To make/pickle (kimchi)", "Action Verb", "김치를 담가요."],
    ["맵다", "စပ်သည်", "To be spicy", "Quality Verb", "김치찌개가 매워요."],
    ["달다", "ချိုသည်", "To be sweet", "Quality Verb", "과일이 달아요."],
    ["짜다", "ငန်သည်", "To be salty", "Quality Verb", "반찬이 조금 짜요."],
    ["싱겁다", "ပေါ့သည် (အရသာ)", "To be bland / unsalted", "Quality Verb", "국이 조금 싱거워요."],
    ["시다", "ချဉ်သည်", "To be sour", "Quality Verb", "레몬이 셔요."],
    ["쓰다", "ခါးသည်", "To be bitter", "Quality Verb", "커피가 써요."],
    ["고소하다", "ဆိမ့်သည်/မွှေးသည်", "To be savory / nutty", "Quality Verb", "참기름이 고소해요."],
    ["담백하다", "အဆီမပါဘဲအရသာရှင်းသည်", "To be light / clean taste", "Quality Verb", "국물이 담백해요."],
    ["느끼하다", "အီသည်", "To be greasy / rich", "Quality Verb", "튀김이 조금 느끼해요."],
    ["부드럽다", "နူးညံ့သည်", "To be soft / tender", "Quality Verb", "고기가 부드러워요."],
    ["질기다", "မာသည်/ဝါးရခက်သည်", "To be tough / chewy", "Quality Verb", "고기가 조금 질겨요."],
    ["신선하다", "လတ်ဆတ်သည်", "To be fresh", "Quality Verb", "회가 아주 신선해요."],
    ["바삭하다", "ကြွပ်ရွသည်", "To be crispy", "Quality Verb", "치킨이 바삭해요."],
    ["푸짐하다", "များပြားပြည့်စုံသည်", "To be generous / hearty", "Quality Verb", "양이 푸짐해요."],
    ["친절하다", "ဖော်ရွေကြင်နာသည်", "To be kind / friendly", "Quality Verb", "직원이 친절해요."],
    ["분위기", "ပတ်ဝန်းကျင်/အပြင်အဆင်", "Atmosphere", "Noun", "식당 분위기가 좋아요."],
    ["서비스", "ဝန်ဆောင်မှု", "Service", "Noun", "서비스가 아주 좋아요."],
    ["양", "ပမာဏ", "Amount / Portion", "Noun", "음식 양이 많아요."],
    ["재료", "ပါဝင်ပစ္စည်း", "Ingredient", "Noun", "신선한 재료를 써요."],
    ["중에서", "အထဲမှ", "Among / Out of", "Noun", "음식 중에서 냉면을 좋아해요."],
    ["제일", "အကောင်းဆုံး/အများဆုံး", "The most / best", "Adverb", "여기가 제일 맛있어요."]
],

"2B-12": [
    ["외모", "အသွင်အပြင်", "Appearance", "Noun", "외모가 단정해요."],
    ["성격", "စရိုက်လက္ခဏာ", "Personality", "Noun", "성격이 아주 좋아요."],
    ["이상형", "စံပြချစ်သူ/အကြိုက်ဆုံးပုံစံ", "Ideal type", "Noun", "친구의 이상형을 찾아요."],
    ["옷차림", "ဝတ်စားဆင်ယင်မှု", "Outfit / Attire", "Noun", "옷차림이 멋있어요."],
    ["스웨터", "ဆွယ်တာ", "Sweater", "Noun", "까만 스웨터를 입고 있어요."],
    ["정장", "အနောက်တိုင်းဝတ်စုံ (စွပ်ကျယ်/ကုတ်)", "Suit / Formal wear", "Noun", "면접 때 정장을 입어요."],
    ["목걸이", "ဆွဲကြိုး", "Necklace", "Noun", "금 목걸이를 했어요."],
    ["귀걸이", "နားကပ်", "Earrings", "Noun", "예쁜 귀걸이를 했어요."],
    ["반지", "လက်စွပ်", "Ring", "Noun", "반지를 꼈어요."],
    ["장갑", "လက်အိတ်", "Gloves", "Noun", "겨울에 장갑을 껴요."],
    ["넥타이", "နက်ကတိုင်", "Necktie", "Noun", "넥타이를 매요."],
    ["입다", "ဝတ်သည်", "To wear (clothes)", "Action Verb", "코트를 입고 있어요."],
    ["신다", "စီးသည်", "To wear (shoes/socks)", "Action Verb", "운동화를 신었어요."],
    ["쓰다", "ဆောင်း/တပ်သည်", "To wear (hat/glasses)", "Action Verb", "모자를 썼어요."],
    ["끼다", "စွပ်သည် (လက်စွပ်/လက်အိတ်)", "To wear (ring/gloves)", "Action Verb", "장갑을 꼈어요."],
    ["매다", "ချည်သည်/လွယ်သည် (နက်ကတိုင်/အိတ်)", "To tie / carry (tie/bag)", "Action Verb", "넥타이를 맸어요."],
    ["하다", "ဝတ်ဆင်သည် (အဆင်တန်ဆာ)", "To wear (accessories)", "Action Verb", "귀걸이를 했어요."],
    ["까맣다", "မည်းနက်သည်", "To be black", "Quality Verb", "까만 머리가 예뻐요."],
    ["하얗다", "ဖြူစွတ်သည်", "To be white", "Quality Verb", "하얀 셔츠를 입었어요."],
    ["빨갛다", "နီရဲသည်", "To be red", "Quality Verb", "빨간 치마가 어울려요."],
    ["파랗다", "ပြာလဲ့သည်", "To be blue", "Quality Verb", "파란 하늘을 봐요."],
    ["노랗다", "ဝါဝင်းသည်", "To be yellow", "Quality Verb", "노란 꽃이 피었어요."],
    ["동그랗다", "ဝိုင်းစက်သည်", "To be round", "Quality Verb", "얼굴이 동그래요."],
    ["친절하다", "ကြင်နာ/ဖော်ရွေသည်", "To be kind", "Quality Verb", "성격이 친절해요."],
    ["활발하다", "တက်ကြွဖျတ်လတ်သည်", "To be active / lively", "Quality Verb", "성격이 활발해요."],
    ["조용하다", "တိတ်ဆိတ်သည်", "To be quiet", "Quality Verb", "조용한 성격이에요."],
    ["성실하다", "ရိုးသားကြိုးစားသည်", "To be sincere / diligent", "Quality Verb", "아주 성실한 친구예요."],
    ["솔직하다", "ပွင့်လင်းရိုးသားသည်", "To be honest / frank", "Quality Verb", "솔직한 마음을 말해요."],
    ["부지런하다", "ဝီရိယရှိသည်", "To be diligent / hardworking", "Quality Verb", "아침에 부지런해요."],
    ["게으르다", "ပျင်းရိသည်", "To be lazy", "Quality Verb", "주말에는 조금 게을러요."],
    ["급하다", "စိတ်လောသည်/အလျင်လိုသည်", "To be impatient / urgent", "Quality Verb", "성격이 조금 급해요."],
    ["차분하다", "တည်ငြိမ်သည်", "To be calm", "Quality Verb", "차분한 사람이에요."],
    ["꼼꼼하다", "စေ့စပ်သေချာသည်", "To be meticulous", "Quality Verb", "일을 꼼꼼하게 해요."],
    ["예의 바르다", "ယဉ်ကျေးသိမ်မွေ့သည်", "To be polite", "Quality Verb", "예의 바른 학생이에요."],
    ["유머가 있다", "ဟာသဉာဏ်ရှိသည်", "To have a sense of humor", "Quality Verb", "유머가 있어서 재미있어요."],
    ["마음이 넓다", "စိတ်ထားကျယ်ပြန့်သည်", "To be generous / open-minded", "Quality Verb", "바다처럼 마음이 넓습니다."],
    ["날씬하다", "သွယ်လျသည်", "To be slim", "Quality Verb", "키가 크고 날씬해요."],
    ["잘생기다", "ချောမောသည် (ယောက်ျားလေး)", "To be handsome", "Quality Verb", "잘생긴 남자예요."],
    ["귀엽다", "ချစ်စရာကောင်းသည်", "To be cute", "Quality Verb", "웃는 모습이 귀여워요."],
    ["처럼", "ကဲ့သို့/လို", "Like / As", "Noun (Particle)", "바다처럼 마음이 넓어요."]
],

"2B-13": [
    ["감정", "ခံစားချက်", "Emotion / Feeling", "Noun", "감정을 솔직하게 표현해요."],
    ["인간관계", "လူမှုဆက်ဆံရေး", "Human relationship", "Noun", "인간관계가 중요해요."],
    ["속상하다", "စိတ်မကောင်းဖြစ်သည်/ဝမ်းနည်းသည်", "To be upset", "Quality Verb", "너무 속상하겠어요."],
    ["기쁘다", "ဝမ်းသာသည်", "To be glad / happy", "Quality Verb", "좋은 소식에 기뻐요."],
    ["슬프다", "ဝမ်းနည်းသည်", "To be sad", "Quality Verb", "슬픈 영화를 봤어요."],
    ["즐겁다", "ပျော်ရွှင်ဖွယ်ကောင်းသည်", "To be joyful", "Quality Verb", "즐거운 시간을 보냈어요."],
    ["행복하다", "ပျော်ရွှင်ချမ်းမြေ့သည်", "To be happy", "Quality Verb", "지금 정말 행복해요."],
    ["우울하다", "စိတ်ဓာတ်ကျသည်/ညှိုးငယ်သည်", "To be depressed / gloomy", "Quality Verb", "비가 와서 우울해요."],
    ["외롭다", "အထီးကျန်သည်", "To be lonely", "Quality Verb", "혼자 있어서 외로워요."],
    ["불안하다", "စိုးရိမ်ပူပန်သည်", "To be anxious", "Quality Verb", "시험 때문에 불안해요."],
    ["긴장하다", "စိတ်လှုပ်ရှား/တင်းမာသည်", "To be nervous", "Action Verb", "발표 전에 긴장했어요."],
    ["걱정하다", "စိုးရိမ်သည်", "To worry", "Action Verb", "너무 걱정하지 마세요."],
    ["화나다", "စိတ်ဆိုးသည်", "To get angry", "Action Verb", "친구 때문에 화났어요."],
    ["짜증나다", "စိတ်တို/စိတ်အနှောင့်အယှက်ဖြစ်သည်", "To get annoyed", "Action Verb", "길이 막혀서 짜증나요."],
    ["부끄럽다", "ရှက်သည်", "To be shy / embarrassed", "Quality Verb", "실수해서 부끄러웠어요."],
    ["창피하다", "ရှက်စရာကောင်းသည်", "To be ashamed / embarrassed", "Quality Verb", "넘어져서 창피했어요."],
    ["놀라다", "အံ့ဩ/လန့်သည်", "To be surprised", "Action Verb", "갑자기 불러서 놀랐어요."],
    ["무섭다", "ကြောက်စရာကောင်းသည်", "To be scary", "Quality Verb", "무서운 영화를 못 봐요."],
    ["답답하다", "စိတ်ကျဉ်းကျပ်သည်/မွန်းကျပ်သည်", "To be frustrated / stuffy", "Quality Verb", "결과가 안 나와서 답답해요."],
    ["편안하다", "စိတ်အေးချမ်းသည်", "To be peaceful / at ease", "Quality Verb", "마음이 편안해요."],
    ["감동하다", "စိတ်လှုပ်ရှားခံစားရသည်", "To be moved / touched", "Action Verb", "편지를 보고 감동했어요."],
    ["실망하다", "စိတ်ပျက်သည်", "To be disappointed", "Action Verb", "결과에 실망했어요."],
    ["후회하다", "နောင်တရသည်", "To regret", "Action Verb", "늦어서 후회해요."],
    ["부럽다", "အားကျသည်/မနာလိုဖြစ်သည်", "To be envious", "Quality Verb", "여행 가는 친구가 부러워요."],
    ["친해지다", "ရင်းနှီးလာသည်", "To become close", "Action Verb", "친구들과 친해지고 싶습니다."],
    ["사귀다", "ပေါင်းသင်းသည်/တွဲသည်", "To make friends / date", "Action Verb", "새 친구를 사귀었어요."],
    ["다투다", "ရန်ဖြစ်သည်/ငြင်းခုံသည်", "To argue / quarrel", "Action Verb", "친구와 다퉜어요."],
    ["싸우다", "ရန်ဖြစ်သည်", "To fight", "Action Verb", "동생과 싸웠어요."],
    ["화해하다", "ပြန်လည်သင့်မြတ်သည်", "To make up / reconcile", "Action Verb", "서로 사과하고 화해했어요."],
    ["사과하다", "တောင်းပန်သည်", "To apologize", "Action Verb", "먼저 사과했어요."],
    ["용서하다", "ခွင့်လွှတ်သည်", "To forgive", "Action Verb", "친구를 용서했어요."],
    ["위로하다", "နှစ်သိမ့်သည်", "To comfort / console", "Action Verb", "속상한 친구를 위로했어요."],
    ["공감하다", "ကိုယ်ချင်းစာနားလည်သည်", "To empathize", "Action Verb", "친구의 마음에 공감해요."],
    ["믿다", "ယုံကြည်သည်", "To trust / believe", "Action Verb", "친구를 믿어요."],
    ["이해하다", "နားလည်သည်", "To understand", "Action Verb", "서로 이해해야 해요."],
    ["배려하다", "ငဲ့ညှာထောက်ထားသည်", "To be considerate", "Action Verb", "다른 사람을 배려해요."],
    ["존중하다", "လေးစားသည်", "To respect", "Action Verb", "서로의 의견을 존중해요."],
    ["해결법", "ဖြေရှင်းနည်း", "Solution", "Noun", "좋은 해결법을 찾았어요."],
    ["감탄사", "အာမေဍိတ်စကား", "Exclamation", "Noun", "한국어의 감탄사를 배워요."],
    ["때문에", "ကြောင့်", "Because of", "Noun", "시험 때문에 긴장돼요."]
],

"2B-14": [
    ["인생", "ဘဝ", "Life", "Noun", "나의 인생에 대해 이야기해요."],
    ["근황", "လက်ရှိအခြေအနေ", "Current situation", "Noun", "친구의 근황을 물었어요."],
    ["꿈", "အိပ်မက်", "Dream", "Noun", "어렸을 때 꿈이 의사였어요."],
    ["어린 시절", "ငယ်ဘဝ", "Childhood", "Noun", "어린 시절을 떠올려요."],
    ["입학하다", "ကျောင်းဝင်ခွင့်ရသည်", "To enter (school)", "Action Verb", "대학교에 입학하게 됐어요."],
    ["졸업하다", "ဘွဲ့ရသည်", "To graduate", "Action Verb", "올해 졸업해요."],
    ["취직하다", "အလုပ်ရသည်", "To get a job", "Action Verb", "회사에 취직했어요."],
    ["퇴직하다", "အလုပ်ထွက်/အငြိမ်းစားယူသည်", "To retire / resign", "Action Verb", "아버지가 퇴직하셨어요."],
    ["결혼하다", "လက်ထပ်သည်", "To get married", "Action Verb", "언니가 결혼해요."],
    ["이혼하다", "ကွာရှင်းသည်", "To get divorced", "Action Verb", "이혼하게 됐어요."],
    ["태어나다", "မွေးဖွားသည်", "To be born", "Action Verb", "아기가 태어났어요."],
    ["자라다", "ကြီးပြင်းသည်", "To grow up", "Action Verb", "서울에서 자랐어요."],
    ["늙다", "အိုမင်းသည်", "To grow old", "Action Verb", "나이가 들어서 늙어요."],
    ["돌아가시다", "ကွယ်လွန်သည် (ဂုဏ်ပြု)", "To pass away (hon.)", "Action Verb", "할아버지가 돌아가셨어요."],
    ["환갑", "အသက် ၆၀ ပြည့်မွေးနေ့", "60th birthday", "Noun", "할머니 환갑 잔치를 했어요."],
    ["돌잔치", "၁ နှစ်ပြည့်မွေးနေ့ပွဲ", "1st birthday party", "Noun", "아기 돌잔치에 갔어요."],
    ["성공하다", "အောင်မြင်သည်", "To succeed", "Action Verb", "열심히 해서 성공했어요."],
    ["실패하다", "ကျရှုံးသည်", "To fail", "Action Verb", "실패를 두려워하지 마세요."],
    ["포기하다", "လက်လျှော့သည်", "To give up", "Action Verb", "끝까지 포기하지 않았어요."],
    ["노력하다", "ကြိုးစားသည်", "To make an effort", "Action Verb", "꿈을 위해 노력해요."],
    ["사고", "မတော်တဆမှု", "Accident", "Noun", "큰 사고가 났어요."],
    ["교통사고", "ယာဉ်မတော်တဆမှု", "Traffic accident", "Noun", "교통사고를 당했어요."],
    ["화재", "မီးလောင်မှု", "Fire", "Noun", "화재가 발생했어요."],
    ["도둑", "သူခိုး", "Thief", "Noun", "집에 도둑이 들었어요."],
    ["잃어버리다", "ပျောက်ဆုံးသည်", "To lose", "Action Verb", "지갑을 잃어버렸어요."],
    ["놓치다", "လွတ်သွားသည် (ကား/အခွင့်အရေး)", "To miss", "Action Verb", "막차를 놓쳤어요."],
    ["떨어뜨리다", "ပြုတ်ကျစေသည်", "To drop", "Action Verb", "휴대폰을 떨어뜨렸어요."],
    ["깨지다", "ကွဲသည်", "To break / shatter", "Action Verb", "컵이 깨졌어요."],
    ["고장나다", "ပျက်သည် (စက်ပစ္စည်း)", "To break down", "Action Verb", "컴퓨터가 고장났어요."],
    ["넘어진다 (넘어지다)", "လဲကျသည်", "To fall down", "Action Verb", "길에서 넘어졌어요."],
    ["부딪히다", "တိုက်မိသည်", "To bump into", "Action Verb", "사람과 부딪혔어요."],
    ["구하다", "ကယ်တင်သည်", "To save / rescue", "Action Verb", "사람을 구해 줬어요."],
    ["도와주다", "ကူညီသည်", "To help", "Action Verb", "어려울 때 도와줬어요."],
    ["고맙다", "ကျေးဇူးတင်သည်", "To be thankful", "Quality Verb", "고마운 사람을 만났어요."],
    ["감사하다", "ကျေးဇူးတင်သည်", "To thank", "Action Verb", "진심으로 감사합니다."],
    ["축하하다", "ဂုဏ်ပြုသည်", "To congratulate", "Action Verb", "입학을 축하해요."],
    ["운이 좋다", "ကံကောင်းသည်", "To be lucky", "Quality Verb", "정말 운이 좋았어요."],
    ["다행이다", "ကံကောင်း/တော်သေးသည်", "To be fortunate / a relief", "Quality Verb", "안 다쳐서 다행이에요."],
    ["덕분에", "ကျေးဇူးကြောင့်", "Thanks to", "Noun", "친구 덕분에 성공했어요."],
    ["적", "အတွေ့အကြုံ (အချိန်)", "Experience / Time", "Noun", "만난 적이 있습니다."]
],

"2B-15": [
    ["집", "အိမ်", "House", "Noun", "살고 싶은 집에 대해 말해요."],
    ["부동산", "အိမ်ခြံမြေရုံး", "Real estate agency", "Noun", "부동산에 가서 집을 알아봐요."],
    ["공유 주택", "အတူတကွမျှဝေနေထိုင်သောအိမ်", "Co-living / Share house", "Noun", "공유 주택에 살아요."],
    ["아파트", "တိုက်ခန်းတွဲ (အပါ့တ်မန့်)", "Apartment", "Noun", "아파트가 편리해요."],
    ["빌라", "အိမ်/ဗီလာ (အထပ်နိမ့်တိုက်ခန်း)", "Villa / Low-rise apt", "Noun", "조용한 빌라에 살아요."],
    ["원룸", "တစ်ခန်းတည်းအိမ်ခန်း (ဝမ်းရွန်း)", "Studio apartment", "Noun", "혼자서 원룸에 살아요."],
    ["오피스텔", "ရုံး/လူနေတိုက်ခန်း (အော်ဖစ်စတယ်)", "Officetel", "Noun", "역 근처 오피스텔이에요."],
    ["전세", "စပေါ်ငွေအများအပြားပေးငှားခြင်း (ဂျွန်ဆဲ)", "Key-money lease", "Noun", "전세로 집을 구했어요."],
    ["월세", "လစဉ်အိမ်လခပေးငှားခြင်း (ဝေါလ်ဆဲ)", "Monthly rent", "Noun", "월세가 50만 원이에요."],
    ["보증금", "စပေါ်ငွေ", "Security deposit", "Noun", "보증금이 500만 원이에요."],
    ["관리비", "စီမံခန့်ခွဲမှုစရိတ်", "Maintenance fee", "Noun", "관리비는 따로 내요."],
    ["계약하다", "စာချုပ်ချုပ်သည်", "To sign a contract", "Action Verb", "집을 계약했어요."],
    ["이사하다", "အိမ်ပြောင်းသည်", "To move house", "Action Verb", "다음 달에 이사해요."],
    ["구하다 (집)", "အိမ်ရှာသည်", "To look for (a house)", "Action Verb", "좋은 집을 구했어요."],
    ["거실", "ဧည့်ခန်း", "Living room", "Noun", "거실이 아주 넓어요."],
    ["부엌", "မီးဖိုချောင်", "Kitchen", "Noun", "부엌에서 요리해요."],
    ["안방", "အဓိကအိပ်ခန်း", "Master bedroom", "Noun", "안방에 침대가 있어요."],
    ["화장실", "ရေချိုးခန်း/အိမ်သာ", "Bathroom", "Noun", "화장실이 깨끗해요."],
    ["베란다", "ဝရန်တာ", "Balcony / Veranda", "Noun", "베란다에 빨래를 널어요."],
    ["현관", "အိမ်ဝင်ပေါက်", "Entryway", "Noun", "현관에 신발장이 있어요."],
    ["벽", "နံရံ", "Wall", "Noun", "벽에 가족사진이 걸려 있습니다."],
    ["천장", "မျက်နှာကြက်", "Ceiling", "Noun", "천장이 높아요."],
    ["바닥", "ကြမ်းပြင်", "Floor", "Noun", "바닥이 따뜻해요."],
    ["창문", "ပြတင်းပေါက်", "Window", "Noun", "창문으로 햇빛이 잘 들어와요."],
    ["햇빛", "နေရောင်ခြည်", "Sunlight", "Noun", "햇빛이 잘 들어요."],
    ["난방", "အပူပေးစနစ်", "Heating", "Noun", "난방이 잘 돼요."],
    ["에어컨", "အဲယားကွန်း", "Air conditioner", "Noun", "여름에 에어컨을 켜요."],
    ["걸리다", "ချိတ်ထားသည်", "To be hung", "Action Verb", "사진이 벽에 걸려 있어요."],
    ["놓이다", "တင်ထား/ချထားသည်", "To be placed", "Action Verb", "책상에 꽃이 놓여 있어요."],
    ["열리다", "ပွင့်နေသည်", "To be open", "Action Verb", "창문이 열려 있어요."],
    ["닫히다", "ပိတ်နေသည်", "To be closed", "Action Verb", "문이 닫혀 있어요."],
    ["켜지다", "ပွင့်နေသည် (မီး/တီဗွီ)", "To be turned on", "Action Verb", "불이 켜져 있어요."],
    ["꺼지다", "ပိတ်နေသည် (မီး/တီဗွီ)", "To be turned off", "Action Verb", "불이 꺼져 있어요."],
    ["조건", "အခြေအနေ/သတ်မှတ်ချက်", "Condition", "Noun", "주거 조건을 설명해요."],
    ["전망", "ရှုခင်းမြင်ကွင်း", "View", "Noun", "전망이 좋아요."],
    ["교통", "သယ်ယူပို့ဆောင်ရေး", "Transportation", "Noun", "교통이 편리해요."],
    ["조용하다", "တိတ်ဆိတ်သည်", "To be quiet", "Quality Verb", "동네가 조용해요."],
    ["넓다", "ကျယ်ဝန်းသည်", "To be spacious", "Quality Verb", "방이 넓어서 살기 좋아요."],
    ["밖에", "အပြင် (မ...ဘဲ)", "Only (with negative)", "Noun (Particle)", "오직 한 개밖에 없어요."],
    ["때문에", "ကြောင့်", "Because", "Noun", "넓기 때문에 좋아요."]
],

"2B-16": [
    ["예절", "ယဉ်ကျေးမှု/ကျင့်ဝတ်", "Etiquette / Manners", "Noun", "각국의 예절을 비교해요."],
    ["식사 예절", "စားသောက်ခြင်းယဉ်ကျေးမှု", "Table manners", "Noun", "한국의 식사 예절을 배웠어요."],
    ["공공 예절", "အများပြည်သူဆိုင်ရာယဉ်ကျေးမှု", "Public etiquette", "Noun", "공공 예절을 지켜요."],
    ["반말", "ရင်းနှီးသောစကား", "Informal speech", "Noun", "반말을 해도 돼요?"],
    ["존댓말", "ယဉ်ကျေးသောစကား", "Polite speech", "Noun", "어른께 존댓말을 써요."],
    ["예의", "ယဉ်ကျေးမှု", "Politeness / Courtesy", "Noun", "예의를 갖추세요."],
    ["지키다", "လိုက်နာသည်", "To keep / follow (rules)", "Action Verb", "규칙을 잘 지켜요."],
    ["어기다", "ချိုးဖောက်သည်", "To break (a rule)", "Action Verb", "약속을 어기면 안 돼요."],
    ["주의하다", "သတိထားသည်", "To be careful / pay attention", "Action Verb", "소음을 주의하세요."],
    ["조심하다", "ဂရုစိုက်သည်", "To be careful", "Action Verb", "말을 조심하세요."],
    ["양보하다", "ဦးစားပေး/လျှော့ပေးသည်", "To yield / give up seat", "Action Verb", "자리를 양보했어요."],
    ["떠들다", "ဆူညံစွာစကားပြောသည်", "To make noise / chat loudly", "Action Verb", "도서관에서 떠들면 안 됩니다."],
    ["만지다", "ထိကိုင်သည်", "To touch", "Action Verb", "작품을 만지면 안 돼요."],
    ["찍다 (사진)", "ရိုက်သည် (ဓာတ်ပုံ)", "To take (a photo)", "Action Verb", "공연 중에 사진을 찍으면 안 됩니다."],
    ["피우다 (담배)", "သောက်သည် (ဆေးလိပ်)", "To smoke", "Action Verb", "담배를 피우면 안 돼요."],
    ["버리다 (쓰레기)", "စွန့်ပစ်သည် (အမှိုက်)", "To throw away (trash)", "Action Verb", "쓰레기를 버리지 마세요."],
    ["서다 (줄을)", "တန်းစီသည်", "To stand in line", "Action Verb", "줄을 서서 기다려요."],
    ["새치기하다", "ကြားဖြတ်တန်းစီသည်", "To cut in line", "Action Verb", "새치기하면 안 돼요."],
    ["벗다 (신발)", "ချွတ်သည် (ဖိနပ်)", "To take off (shoes)", "Action Verb", "신발을 벗고 들어가세요."],
    ["끄다 (휴대폰)", "ပိတ်သည် (ဖုန်း)", "To turn off (phone)", "Action Verb", "휴대폰을 꺼 주세요."],
    ["진동", "တုန်ခါမှု", "Vibration", "Noun", "진동으로 해 주세요."],
    ["금연", "ဆေးလိပ်မသောက်ရ", "No smoking", "Noun", "여기는 금연 구역이에요."],
    ["주차", "ကားရပ်နားခြင်း", "Parking", "Noun", "주차 금지 구역이에요."],
    ["촬영", "ရိုက်ကူးခြင်း", "Photography / Filming", "Noun", "촬영 금지입니다."],
    ["금지", "တားမြစ်ချက်", "Prohibition", "Noun", "출입 금지예요."],
    ["노약자석", "ဦးစားပေးထိုင်ခုံ", "Priority seat", "Noun", "노약자석을 비워 두세요."],
    ["어른", "လူကြီး", "Elder / Adult", "Noun", "어른들께 인사해요."],
    ["먼저", "အရင်", "First", "Adverb", "어른이 먼저 드세요."],
    ["두 손", "လက်နှစ်ဖက်", "Both hands", "Noun", "두 손으로 물건을 받아요."],
    ["고개", "ဦးခေါင်း", "Head", "Noun", "고개를 숙여 인사해요."],
    ["숙이다", "ငုံ့သည်", "To bow / lower (head)", "Action Verb", "허리를 숙여요."],
    ["들다 (그릇)", "မသည်/ကိုင်သည် (ပန်းကန်)", "To lift (bowl)", "Action Verb", "밥그릇을 들고 먹지 않아요."],
    ["씹다", "ဝါးသည်", "To chew", "Action Verb", "입을 다물고 씹어요."],
    ["다물다", "ပိတ်ထားသည် (ပါးစပ်)", "To close (mouth)", "Action Verb", "입을 다무세요."],
    ["소리", "အသံ", "Sound / Noise", "Noun", "큰 소리로 통화하지 마세요."],
    ["차이", "ကွာခြားချက်", "Difference", "Noun", "문화 차이를 이해해요."],
    ["비교하다", "နှိုင်းယှဉ်သည်", "To compare", "Action Verb", "두 나라 예절을 비교해요."],
    ["실례하다", "အနှောင့်အယှက်ပေး/မယဉ်ကျေးဖြစ်သည်", "To be rude / excuse oneself", "Action Verb", "실례지만, 어디 가세요."],
    ["조용히", "တိတ်တဆိတ်", "Quietly", "Adverb", "조용히 하세요."],
    ["함부로", "မဆင်မခြင်/ပရမ်းပတာ", "Carelessly / Recklessly", "Adverb", "함부로 만지면 안 돼요."]
],

"2B-17": [
    ["문화", "ယဉ်ကျေးမှု", "Culture", "Noun", "한국 문화에 관심이 많아요."],
    ["공연", "ဖျော်ဖြေပွဲ", "Performance / Show", "Noun", "공연을 보러 가요."],
    ["콘서트", "ဂီတဖျော်ဖြေပွဲ", "Concert", "Noun", "콘서트 표를 사 놓았어요."],
    ["뮤지컬", "ဂီတပြဇာတ်", "Musical", "Noun", "뮤지컬이 재미있어요."],
    ["연극", "ပြဇာတ်", "Play / Theater", "Noun", "대학로에서 연극을 봤어요."],
    ["전시회", "ပြပွဲ", "Exhibition", "Noun", "사진 전시회에 갔어요."],
    ["음악회", "ဂီတပွဲတော်", "Music recital", "Noun", "클래식 음악회예요."],
    ["표", "လက်မှတ်", "Ticket", "Noun", "표를 미리 예매했어요."],
    ["좌석", "ထိုင်ခုံ", "Seat", "Noun", "좋은 좌석을 골랐어요."],
    ["무대", "စင်မြင့်", "Stage", "Noun", "무대가 정말 멋있었어요."],
    ["관객", "ပရိသတ်", "Audience", "Noun", "관객이 많았어요."],
    ["박수", "လက်ခုပ်", "Applause", "Noun", "박수를 쳐요."],
    ["응원하다", "အားပေးသည်", "To cheer", "Action Verb", "가수를 응원해요."],
    ["관람하다", "ကြည့်ရှုခံစားသည်", "To watch / view", "Action Verb", "공연을 관람했어요."],
    ["매진되다", "လက်မှတ်ကုန်သည်", "To be sold out", "Action Verb", "표가 다 매진됐어요."],
    ["명절", "ပွဲတော်နေ့", "Traditional holiday", "Noun", "추석은 큰 명절입니다."],
    ["설날", "ကိုရီးယားနှစ်သစ်ကူး", "Lunar New Year", "Noun", "설날에 떡국을 먹어요."],
    ["추석", "ကောက်သစ်စားပွဲတော် (ချူဆော့)", "Korean Thanksgiving", "Noun", "추석에 송편을 먹어요."],
    ["한복", "ဟန်ဘို့ (ရိုးရာဝတ်စုံ)", "Hanbok", "Noun", "명절에 한복을 입어요."],
    ["세배", "နှစ်သစ်ကူးကန်တော့ခြင်း", "New Year's bow", "Noun", "어른들께 세배를 드려요."],
    ["세뱃돈", "နှစ်သစ်ကူးမုန့်ဖိုး", "New Year's money", "Noun", "세뱃돈을 받았어요."],
    ["차례", "ဘိုးဘွားကန်တော့ခြင်း", "Ancestral rite", "Noun", "아침에 차례를 지내요."],
    ["떡국", "ဆန်ပြားဟင်းရည်", "Rice cake soup", "Noun", "설날에 떡국을 먹어요."],
    ["송편", "ဆန်မုန့် (ဆုံးဖြွန်း)", "Half-moon rice cake", "Noun", "송편을 빚어요."],
    ["전통", "ရိုးရာ", "Tradition", "Noun", "전통 놀이를 해요."],
    ["윷놀이", "ယွတ်နိုရီ (ရိုးရာတုတ်ချောင်းပစ်ကစား)", "Yutnori", "Noun", "가족과 윷놀이를 해요."],
    ["연날리기", "စွန်လွှတ်ခြင်း", "Kite flying", "Noun", "연날리기를 했어요."],
    ["보름달", "လပြည့်", "Full moon", "Noun", "보름달을 보면서 소원을 빌어요."],
    ["소원", "ဆုတောင်း/ဆန္ဒ", "Wish", "Noun", "소원을 빌었어요."],
    ["빌다 (소원을)", "ဆုတောင်းသည်", "To make a wish", "Action Verb", "건강을 빌었어요."],
    ["고향", "ဇာတိမြေ", "Hometown", "Noun", "명절에 고향에 내려가요."],
    ["내려가다 (고향)", "ပြန်သည် (ဇာတိမြေ)", "To go down (hometown)", "Action Verb", "부산에 내려가요."],
    ["풍습", "ဓလေ့ထုံးစံ", "Custom", "Noun", "명절 풍습을 소개해요."],
    ["의미", "အဓိပ္ပာယ်", "Meaning", "Noun", "뜻깊은 의미가 있어요."],
    ["유명인", "ထင်ရှားကျော်ကြားသူ", "Celebrity", "Noun", "유명한 사람을 소개해요."],
    ["인기", "ရေပန်းစားမှု", "Popularity", "Noun", "인기가 정말 많아요."],
    ["팬", "ပရိသတ် (ဖန်)", "Fan", "Noun", "저는 그 가수의 팬이에요."],
    ["관심", "စိတ်ဝင်စားမှု", "Interest", "Noun", "관심이 있는 문화예요."],
    ["뜻깊다", "အဓိပ္ပာယ်ပြည့်ဝသည်", "To be meaningful", "Quality Verb", "뜻깊은 하루였어요."],
    ["위해", "အတွက်", "For / In order to", "Noun", "보기 위해서 표를 샀어요."]
],

"2B-18": [
    ["추억", "အမှတ်တရ", "Memory", "Noun", "좋은 추억이 많아요."],
    ["꿈", "အိပ်မက်", "Dream", "Noun", "꿈을 이루고 싶어요."],
    ["미래", "အနာဂတ်", "Future", "Noun", "미래 계획을 세웠어요."],
    ["계획", "အစီအစဉ်", "Plan", "Noun", "앞으로의 계획을 말해요."],
    ["진로", "အသက်မွေးဝမ်းကြောင်းလမ်းကြောင်း", "Career path", "Noun", "유학생들의 진로를 알아봐요."],
    ["기억에 남다", "မှတ်မှတ်ရရရှိသည်", "To be memorable", "Action Verb", "기억에 남는 일이에요."],
    ["아쉽다", "နှမြော/စိတ်မကောင်းဖြစ်သည်", "To be regretful / a pity", "Quality Verb", "끝나서 좋기는 하지만 아쉬워요."],
    ["섭섭하다", "စိတ်မကောင်းဖြစ်သည် (ခွဲရလို့)", "To feel sad (parting)", "Quality Verb", "헤어져서 섭섭해요."],
    ["그리다 (그리워하다)", "လွမ်းဆွတ်သည်", "To miss / long for", "Action Verb", "고향이 그리워요."],
    ["시원섭섭하다", "ဝမ်းသာဝမ်းနည်းဖြစ်သည်", "To be bittersweet", "Quality Verb", "졸업하니까 시원섭섭해요."],
    ["뿌듯하다", "ကျေနပ်ပီတိဖြစ်သည်", "To feel proud / rewarded", "Quality Verb", "다 끝내서 뿌듯해요."],
    ["설레다", "ရင်ခုန်စိတ်လှုပ်ရှားသည်", "To be fluttered / excited", "Action Verb", "새 학기가 설레요."],
    ["두렵다", "စိုးရိမ်ကြောက်ရွံ့သည်", "To be afraid / fearful", "Quality Verb", "새로운 시작이 두려워요."],
    ["이루다 (꿈)", "အကောင်အထည်ဖော်သည်", "To achieve (a dream)", "Action Verb", "꿈을 꼭 이룰 거예요."],
    ["도전하다", "စိန်ခေါ်ကြိုးစားသည်", "To challenge", "Action Verb", "새로운 일에 도전해요."],
    ["노력하다", "ကြိုးစားသည်", "To try hard", "Action Verb", "계속 노력할 거예요."],
    ["발전하다", "တိုးတက်သည်", "To develop / improve", "Action Verb", "한국어가 많이 발전했어요."],
    ["변하다", "ပြောင်းလဲသည်", "To change", "Action Verb", "계절이 변하고 있어요."],
    ["따뜻해지다", "နွေးလာသည်", "To become warm", "Action Verb", "봄이 와서 따뜻해졌어요."],
    ["더워지다", "ပူလာသည်", "To become hot", "Action Verb", "날씨가 더워졌어요."],
    ["시원해지다", "အေးမြလာသည်", "To become cool", "Action Verb", "가을이 되어 시원해졌어요."],
    ["추워지다", "အေးလာသည်", "To become cold", "Action Verb", "바람이 불어 추워졌어요."],
    ["단풍", "ဆောင်းဦးသစ်ရွက်ရောင်စုံ", "Autumn foliage", "Noun", "단풍이 예쁘게 들었어요."],
    ["꽃샘추위", "နွေဦးအစအအေးလှိုင်း", "Early spring cold snap", "Noun", "꽃샘추위가 왔어요."],
    ["첫눈", "ပထမဆုံးနှင်း", "First snow", "Noun", "첫눈이 내렸어요."],
    ["개월", "လ (အရေအတွက်)", "Month (duration)", "Noun", "한국에 온 지 벌써 6개월이나 됐어요."],
    ["년", "နှစ်", "Year", "Noun", "1년 동안 잘 지냈어요."],
    ["시간", "အချိန်", "Time", "Noun", "시간이 정말 빨라요."],
    ["세월", "အချိန်ကာလ", "Time / Years", "Noun", "세월이 빠르게 흘러요."],
    ["유학생", "နိုင်ငံတကာကျောင်းသား", "International student", "Noun", "유학생 기사예요."],
    ["기사", "ဆောင်းပါး/သတင်း", "Article", "Noun", "신문 기사를 읽었어요."],
    ["방송", "ထုတ်လွှင့်မှု", "Broadcast", "Noun", "라디오 방송을 들었어요."],
    ["메시지", "မက်ဆေ့ချ်", "Message", "Noun", "친구에게 메시지를 써요."],
    ["편지", "စာ", "Letter", "Noun", "감사 편지를 썼어요."],
    ["헤어지다", "လမ်းခွဲသည်", "To part ways", "Action Verb", "친구들과 헤어지기 싫어요."],
    ["연락하다", "ဆက်သွယ်သည်", "To keep in touch", "Action Verb", "자주 연락해요."],
    ["응원하다", "အားပေးသည်", "To cheer / support", "Action Verb", "앞날을 응원해요."],
    ["벌써", "ပြီးနေပြီ/တောင်", "Already", "Adverb", "벌써 6개월이나 됐어요."],
    ["어느새", "မသိလိုက်မသိဘာသာ", "Before one knows it", "Adverb", "어느새 학기가 끝났어요."],
    ["앞으로", "နောင်တွင်/ရှေ့ဆက်", "In the future / From now on", "Adverb", "앞으로도 잘 부탁해요."]
]
    ,

        "3A-1": [
            ["출발", "ထွက်ခွာခြင်း/အစပြုခြင်း", "Departure / Start", "Noun", "새로운 출발을 응원합니다."],
            ["만남", "တွေ့ဆုံမှု", "Encounter / Meeting", "Noun", "소중한 만남을 기억해요."],
            ["설레다", "ရင်ခုန်စိတ်လှုပ်ရှားသည်", "To be excited / flutter", "Action Verb", "새 학기가 시작돼서 마음이 설레요."],
            ["긴장하다", "စိတ်လှုပ်ရှား/တင်းမာသည်", "To be nervous", "Action Verb", "면접 전에 너무 긴장했어요."],
            ["두근거리다", "ရင်တုန်သည်/နှလုံးခုန်မြန်သည်", "To pound (heart)", "Action Verb", "발표할 때 가슴이 두근거렸어요."],
            ["뿌듯하다", "ကျေနပ်ပီတိဖြစ်သည်", "To feel proud / rewarded", "Quality Verb", "숙제를 다 끝내서 뿌듯해요."],
            ["아쉬우다 (아쉽다)", "နှမြော/စိတ်မကောင်းဖြစ်သည်", "To be regretful / a pity", "Quality Verb", "방학이 끝나서 아쉽습니다."],
            ["섭섭하다", "စိတ်မကောင်းဖြစ်သည် (ခွဲခွာရ၍)", "To feel sad (parting)", "Quality Verb", "친구와 헤어져서 섭섭해요."],
            ["후련하다", "စိတ်ပေါ့ပါးရှင်းလင်းသည်", "To feel relieved", "Quality Verb", "시험이 끝나서 속이 후련해요."],
            ["답답하다", "စိတ်ကျဉ်းကျပ်သည်/မွန်းကျပ်သည်", "To be frustrated / stuffy", "Quality Verb", "일이 잘 안 풀려서 답답해요."],
            ["당황하다", "အံ့အားသင့်/ကယောင်ကတမ်းဖြစ်သည်", "To be flustered / panicked", "Action Verb", "갑자기 질문을 받아서 당황했어요."],
            ["실망하다", "စိတ်ပျက်သည်", "To be disappointed", "Action Verb", "기대보다 결과가 안 좋아서 실망했어요."],
            ["만족하다", "ကျေနပ်အားရသည်", "To be satisfied", "Action Verb", "이번 성적에 만족합니다."],
            ["안심하다", "စိတ်အေး/စိတ်ချသည်", "To feel relieved", "Action Verb", "잘 도착했다는 말을 듣고 안심했어요."],
            ["낯설다", "စိမ်းသည်/အသားမကျသေးသည်", "To be unfamiliar", "Quality Verb", "처음 와서 거리가 낯설어요."],
            ["익숙하다", "ရင်းနှီးကျွမ်းဝင်သည်", "To be familiar / used to", "Quality Verb", "이제 서울 생활에 익숙해졌어요."],
            ["적응하다", "အသားကျအောင်နေသည်", "To adapt / adjust", "Action Verb", "대학 생활에 잘 적응하고 있어요."],
            ["입학 설명회", "ကျောင်းဝင်ခွင့်ရှင်းလင်းပွဲ", "Admission info session", "Noun", "입학 설명회에 참석했습니다."],
            ["동아리", "ကလပ်/အသင်းအဖွဲ့", "Club / Circle", "Noun", "사진 동아리에 가입하려고 해요."],
            ["가입하다", "အဖွဲ့ဝင်သည်", "To join / sign up", "Action Verb", "온라인으로 가입했습니다."],
            ["탈퇴하다", "အဖွဲ့မှနုတ်ထွက်သည်", "To withdraw / quit", "Action Verb", "바빠서 동아리를 탈퇴했어요."],
            ["전달하다", "လက်ဆင့်ကမ်းပို့ဆောင်သည်", "To deliver / convey", "Action Verb", "정확한 정보를 전달해야 해요."],
            ["문의하다", "စုံစမ်းမေးမြန်းသည်", "To inquire", "Action Verb", "기숙사 생활에 대해 문의했어요."],
            ["호칭", "ခေါ်ဝေါ်သုံးနှုန်းမှု (အမည်နာမ)", "Form of address / Title", "Noun", "대학생들의 호칭 문화를 배웠어요."],
            ["선배", "စီနီယာ (ကျောင်းသားကြီး)", "Senior", "Noun", "선배에게 조언을 구했어요."],
            ["후배", "ဂျူနီယာ (ကျောင်းသားငယ်)", "Junior", "Noun", "후배를 잘 챙겨 줬어요."],
            ["동기", "တစ်နှစ်တည်းတက်သူ/အတန်းဖော်", "Classmate / Peer", "Noun", "대학교 동기들과 친해요."],
            ["복학생", "ကျောင်းပြန်တက်သူ", "Returning student", "Noun", "군대를 다녀온 복학생이에요."],
            ["신입생", "ကျောင်းသားသစ်", "Freshman", "Noun", "신입생 환영회에 갔어요."],
            ["휴학하다", "ကျောင်းခဏနားသည်", "To take a leave of absence", "Action Verb", "여행을 가려고 휴학했어요."],
            ["복학하다", "ကျောင်းပြန်တက်သည်", "To return to school", "Action Verb", "다음 학기에 복학할 거예요."],
            ["전공", "အထူးပြုဘာသာရပ်", "Major", "Noun", "전공 수업을 열심히 들어요."],
            ["교양", "အထွေထွေဘာသာရပ်", "General education", "Noun", "흥미로운 교양 과목을 골랐어요."],
            ["학점", "ခရက်ဒစ်/အမှတ်အဆင့်", "Credit / Grade point", "Noun", "이번 학기에 학점을 잘 받았어요."],
            ["강의실", "စာသင်ခန်း (တက္ကသိုလ်)", "Lecture room", "Noun", "강의실이 3층에 있어요."],
            ["학교 축제", "ကျောင်းပွဲတော်", "University festival", "Noun", "학교 축제 안내 방송을 들었어요."],
            ["조언하다", "အကြံပေးသည်", "To advise", "Action Verb", "교수님께서 좋은 조언을 해 주셨어요."],
            ["궁금하다", "သိချင်သည်", "To be curious / wonder", "Quality Verb", "기숙사 신청 방법이 궁금해요."],
            ["막상", "တကယ်တမ်းကြုံလာတော့", "When it actually happens", "Adverb", "막상 해 보니까 어렵지 않아요."],
            ["과연", "တကယ်ပဲလား/အမှန်တကယ်", "Really / Indeed", "Adverb", "과연 성공할 수 있을까요?"]
        ],

        "3A-2": [
            ["일기 예보", "မိုးလေဝသခန့်မှန်းချက်", "Weather forecast", "Noun", "일기 예보에서 비가 온대요."],
            ["꽃샘추위", "နွေဦးအစအအေးလှိုင်း", "Early spring cold snap", "Noun", "3월인데 꽃샘추위가 왔어요."],
            ["한파", "အအေးလှိုင်း (အလွန်အေး)", "Cold wave", "Noun", "한파 주의보가 내렸어요."],
            ["폭염", "အပူလှိုင်း (အလွန်ပူ)", "Heat wave", "Noun", "여름에 폭염이 계속돼요."],
            ["장마", "မိုးရာသီ (ဆက်တိုက်မိုးရွာ)", "Monsoon / Rainy season", "Noun", "장마철에는 우산을 꼭 챙기세요."],
            ["태풍", "တိုင်ဖွန်းမုန်တိုင်း", "Typhoon", "Noun", "태풍이 올라오고 있대요."],
            ["소나기", "မိုးသက်လေပြင်း/မိုးပြေး", "Rain shower", "Noun", "오후에 소나기가 내릴 텐데 조심하세요."],
            ["안개", "မြူ", "Fog", "Noun", "아침에 안개가 짙게 꼈어요."],
            ["미세먼지", "အမှုန်အမွှားညစ်ညမ်းမှု", "Fine dust", "Noun", "미세먼지가 심해서 마스크를 썼어요."],
            ["황사", "သဲမှုန်မုန်တိုင်း", "Yellow dust", "Noun", "봄에는 황사가 자주 와요."],
            ["기온", "အပူချိန်", "Temperature", "Noun", "기온이 영하로 떨어졌어요."],
            ["영상", "သုညဒီဂရီအထက်", "Above zero", "Noun", "오늘은 영상 10도예요."],
            ["영하", "သုညဒီဂရီအောက်", "Below zero", "Noun", "내일은 영하 5도래요."],
            ["습도", "စိုထိုင်းဆ", "Humidity", "Noun", "습도가 높아서 불쾌해요."],
            ["무덥다", "အိုက်စပ်ပူလောင်သည်", "To be sweltering / humid", "Quality Verb", "장마 뒤에는 아주 무더워요."],
            ["쌀쌀하다", "စိမ့်အေးသည်", "To be chilly", "Quality Verb", "아침저녁으로 날씨가 쌀쌀해요."],
            ["선선하다", "အေးမြသာယာသည်", "To be cool and refreshing", "Quality Verb", "가을 바람이 선선하게 불어요."],
            ["포근하다", "နွေးထွေးသာယာသည်", "To be cozy / mild", "Quality Verb", "오늘은 봄처럼 포근하네요."],
            ["개다", "ကြည်လင်လာသည် (မိုးတိတ်)", "To clear up (weather)", "Action Verb", "비가 그치고 하늘이 갰어요."],
            ["그치다", "ရပ်သည် (မိုး/နှင်း)", "To stop (rain/snow)", "Action Verb", "비가 곧 그칠 거예요."],
            ["내리다", "ကျသည်/ရွာသည်", "To fall (rain/snow)", "Action Verb", "밤새 눈이 많이 내렸어요."],
            ["휴가 계획", "အားလပ်ရက်အစီအစဉ်", "Vacation plan", "Noun", "여름 휴가 계획을 세웠어요."],
            ["변경하다", "ပြောင်းလဲသည်", "To change / alter", "Action Verb", "날씨 때문에 여행 계획을 변경했어요."],
            ["연기하다", "ရွှေ့ဆိုင်းသည်", "To postpone", "Action Verb", "태풍 때문에 출발을 연기했습니다."],
            ["취소하다", "ဖျက်သိမ်းသည်", "To cancel", "Action Verb", "비행기가 결항돼서 예약을 취소했어요."],
            ["안내서", "လမ်းညွှန်စာအုပ်", "Guidebook", "Noun", "여행 안내서를 꼼꼼히 읽었어요."],
            ["여행지", "ခရီးသွားနေရာ", "Travel destination", "Noun", "고향의 유명한 여행지를 소개해요."],
            ["명소", "ထင်ရှားသောနေရာ", "Famous spot / Attraction", "Noun", "부산은 해운대가 명소로 유명해요."],
            ["특산품", "ဒေသထွက်ကုန်", "Local specialty", "Noun", "그 지역의 특산품을 샀어요."],
            ["경비", "ကုန်ကျစရိတ်", "Expenses", "Noun", "여행 경비를 미리 계산했어요."],
            ["여정", "ခရီးစဉ်", "Itinerary", "Noun", "3박 4일 여정을 짰어요."],
            ["패키지여행", "အစီအစဉ်ပါခရီးစဉ်", "Package tour", "Noun", "부모님은 패키지여행을 선호해요."],
            ["자유여행", "လွတ်လပ်သောခရီးသွားခြင်း", "Independent travel", "Noun", "저는 자유여행이 더 편해요."],
            ["숙박하다", "တည်းခိုသည်", "To stay overnight", "Action Verb", "리조트에서 숙박할 거예요."],
            ["체크인하다", "အခန်းဝင်သည်", "To check in", "Action Verb", "오후 3시에 체크인했어요."],
            ["체크아웃하다", "အခန်းထွက်သည်", "To check out", "Action Verb", "오전 11시에 체크아웃합니다."],
            ["렌트하다", "ငှားရမ်းသည် (ကား)", "To rent", "Action Verb", "제주도에서 차를 렌트했어요."],
            ["환승하다", "ပြောင်းစီးသည်", "To transfer", "Action Verb", "인천공항에서 환승해요."],
            ["꽤", "တော်တော်လေး", "Quite / Fairly", "Adverb", "오늘 바람이 꽤 부네요."],
            ["잔뜩", "အများကြီး/အပြည့်", "A lot / Heavily", "Adverb", "하늘에 구름이 잔뜩 꼈어요."]
        ],

        "3A-3": [
            ["콘텐츠", "အကြောင်းအရာ/ကွန်တန့်", "Content", "Noun", "재미있는 인터넷 콘텐츠가 많아요."],
            ["방송", "ထုတ်လွှင့်မှု", "Broadcast", "Noun", "라디오 방송을 자주 들어요."],
            ["시청률", "ကြည့်ရှုမှုနှုန်း", "Viewership rating", "Noun", "그 드라마는 시청률이 높아요."],
            ["시청자", "ကြည့်ရှုသူပရိသတ်", "Viewer", "Noun", "시청자 의견을 반영했어요."],
            ["청취자", "နားဆင်သူပရိသတ်", "Listener", "Noun", "라디오 청취자가 사연을 보냈어요."],
            ["구독하다", "စာရင်းသွင်း/စောင့်ကြည့်သည်", "To subscribe", "Action Verb", "유튜브 채널을 구독했어요."],
            ["좋아요", "လိုက်ခ် (ကြိုက်နှစ်သက်မှု)", "Like (button)", "Noun", "영상에 좋아요를 눌렀어요."],
            ["댓글", "မှတ်ချက် (ကောမန့်)", "Comment", "Noun", "인터넷 기사 댓글을 읽었어요."],
            ["악플", "ဆိုးရွားသောမှတ်ချက်", "Malicious comment", "Noun", "악플을 달면 안 됩니다."],
            ["조회수", "ကြည့်ရှုမှုအရေအတွက်", "View count", "Noun", "조회수가 100만 회를 넘었어요."],
            ["업로드하다", "တင်သည် (အွန်လိုင်း)", "To upload", "Action Verb", "매일 영상을 업로드해요."],
            ["공유하다", "မျှဝေသည်", "To share", "Action Verb", "좋은 기사를 친구와 공유했어요."],
            ["평가하다", "အကဲဖြတ်သည်", "To evaluate / rate", "Action Verb", "즐겨 보는 프로그램을 평가해요."],
            ["제작하다", "ထုတ်လုပ်ဖန်တီးသည်", "To produce / create", "Action Verb", "직접 영상을 제작하고 싶어요."],
            ["편집하다", "တည်းဖြတ်သည်", "To edit", "Action Verb", "촬영한 영상을 편집하고 있어요."],
            ["자막", "စာတန်းထိုး", "Subtitle", "Noun", "한국어 자막을 켜고 봐요."],
            ["채널", "ချန်နယ်/လိုင်း", "Channel", "Noun", "요리 채널을 즐겨 봐요."],
            ["사연", "ဖြစ်ရပ်ဇာတ်လမ်း", "Story / Anecdote", "Noun", "라디오에 사연을 보냈어요."],
            ["기사", "ဆောင်းပါး/သတင်း", "Article", "Noun", "흥미로운 뉴스 기사를 봤어요."],
            ["보도하다", "သတင်းထုတ်ပြန်သည်", "To report (news)", "Action Verb", "방송에서 사건을 보도했어요."],
            ["흥미롭다", "စိတ်ဝင်စားဖွယ်ကောင်းသည်", "To be interesting", "Quality Verb", "정말 흥미로운 뉴스네요."],
            ["감동적이다", "ရင်ထဲထိစေသည်/စိတ်လှုပ်ရှားဖွယ်", "To be touching / moving", "Quality Verb", "그 이야기는 아주 감동적이에요."],
            ["유익하다", "အကျိုးရှိသည်", "To be informative / useful", "Quality Verb", "교육적인 내용이 유익해요."],
            ["지루하다", "ပျင်းစရာကောင်းသည်", "To be boring", "Quality Verb", "내용이 길어서 조금 지루했어요."],
            ["엉뚱하다", "မမျှော်လင့်ထား/ထူးဆန်းသည်", "To be off-the-wall / quirky", "Quality Verb", "엉뚱한 대답에 웃었어요."],
            ["공감하다", "ကိုယ်ချင်းစာနားလည်သည်", "To empathize / relate", "Action Verb", "주인공의 마음에 공감해요."],
            ["감탄하다", "ချီးကျူးအံ့ဩသည်", "To admire / marvel", "Action Verb", "동물의 지혜에 감탄했어요."],
            ["비판하다", "ဝေဖန်သည်", "To criticize", "Action Verb", "방송 내용을 비판했어요."],
            ["칭찬하다", "ချီးမွမ်းသည်", "To praise / compliment", "Action Verb", "댓글에서 많이 칭찬했어요."],
            ["응원하다", "အားပေးသည်", "To cheer / support", "Action Verb", "끝까지 응원하겠습니다."],
            ["놀라다", "အံ့ဩ/လန့်သည်", "To be surprised", "Action Verb", "뉴스를 보자마자 놀랐어요."],
            ["구하다", "ကယ်တင်သည်", "To rescue / save", "Action Verb", "사람을 구한 동물에 대한 기사예요."],
            ["화제가 되다", "လူပြောများသောအကြောင်းဖြစ်သည်", "To become a hot topic", "Action Verb", "그 영상이 큰 화제가 됐어요."],
            ["인기를 끌다", "ရေပန်းစားလာသည်", "To gain popularity", "Action Verb", "전 세계에서 인기를 끌어요."],
            ["실시간", "အချိန်နှင့်တစ်ပြေးညီ", "Real-time", "Noun", "실시간 검색어를 확인해요."],
            ["알고리즘", "အယ်လ်ဂိုရီသမ်", "Algorithm", "Noun", "알고리즘 덕분에 좋은 영상을 찾았어요."],
            ["자극적이다", "လှုံ့ဆော်မှုပြင်းသည်", "To be provocative / sensational", "Quality Verb", "너무 자극적인 제목은 싫어요."],
            ["솔직히", "ပွင့်ပွင့်လင်းလင်းပြောရရင်", "Honestly", "Adverb", "솔직히 별로 재미없었어요."],
            ["금세", "ချက်ချင်း/ခဏလေးအတွင်း", "Quickly / In no time", "Adverb", "금세 조회수가 올라갔어요."],
            ["과장하다", "ချဲ့ကားပြောသည်", "To exaggerate", "Action Verb", "내용을 너무 과장했어요."]
        ],

        "3A-4": [
            ["약속", "ချိန်းဆိုမှု", "Appointment / Plan", "Noun", "주말에 약속이 있나요?"],
            ["모임 장소", "တွေ့ဆုံမည့်နေရာ", "Meeting place", "Noun", "모임 장소를 강남역으로 정했어요."],
            ["제안하다", "အဆိုပြုသည်", "To suggest / propose", "Action Verb", "친구에게 주말 약속을 제안했어요."],
            ["정하다", "သတ်မှတ်သည်", "To decide / set", "Action Verb", "시간과 장소를 정했어요."],
            ["미루다", "ရွှေ့ဆိုင်းသည်", "To postpone / put off", "Action Verb", "약속을 다음 주로 미뤘어요."],
            ["당기다", "ရှေ့တိုးသည် (အချိန်)", "To move up (schedule)", "Action Verb", "시간을 30분 앞당겼어요."],
            ["취소하다", "ဖျက်သိမ်းသည်", "To cancel", "Action Verb", "급한 일이 생겨서 취소했어요."],
            ["지키다", "လိုက်နာ/ထိန်းသိမ်းသည်", "To keep (a promise)", "Action Verb", "약속 시간을 꼭 지켜요."],
            ["어기다", "ချိုးဖောက်သည်", "To break (a promise)", "Action Verb", "약속을 어기면 신뢰를 잃어요."],
            ["잡다 (약속)", "ချိန်းသည်", "To make (plans)", "Action Verb", "친구와 약속을 잡았어요."],
            ["참석하다", "တက်ရောက်သည်", "To attend", "Action Verb", "모임에 모두 참석하기로 했어요."],
            ["불참하다", "မတက်ရောက်နိုင်/ပျက်ကွက်သည်", "To not attend", "Action Verb", "사정이 있어서 불참합니다."],
            ["늦다", "နောက်ကျသည်", "To be late", "Action Verb", "길이 막혀서 10분 늦을 것 같아요."],
            ["예약하다", "ကြိုတင်ဘွတ်ကင်လုပ်သည်", "To reserve / book", "Action Verb", "식당을 미리 예약했어요."],
            ["확인하다", "စစ်ဆေးအတည်ပြုသည်", "To confirm / check", "Action Verb", "예약 내역을 확인해 주세요."],
            ["스튜디오", "စတူဒီယို", "Studio", "Noun", "사진 스튜디오 광고 글을 봤어요."],
            ["분위기", "ပတ်ဝန်းကျင်/အပြင်အဆင်", "Atmosphere", "Noun", "카페 분위기가 아주 좋아요."],
            ["시설", "အဆောက်အဦ/အထောက်အကူပြုပစ္စည်း", "Facility", "Noun", "호텔 시설이 깨끗하고 편리해요."],
            ["접근성", "သွားလာရလွယ်ကူမှု", "Accessibility", "Noun", "역 근처라 접근성이 좋아요."],
            ["주차장", "ကားပါကင်", "Parking lot", "Noun", "주차장이 넓어서 편해요."],
            ["위치", "တည်နေရာ", "Location", "Noun", "식당 위치가 어디쯤이에요?"],
            ["인테리어", "အတွင်းပိုင်းအပြင်အဆင်", "Interior", "Noun", "카페 인테리어가 감각적이에요."],
            ["조용하다", "တိတ်ဆိတ်သည်", "To be quiet", "Quality Verb", "이야기하기에 조용하고 좋아요."],
            ["아늑하다", "နွေးထွေးသက်သာသည်", "To be cozy", "Quality Verb", "조명이 아늑한 카페예요."],
            ["세련되다", "ခေတ်မီသပ်ရပ်သည်", "To be stylish / sophisticated", "Quality Verb", "디자인이 세련됐어요."],
            ["고급스럽다", "အဆင့်မြင့်/ခမ်းနားသည်", "To be luxurious", "Quality Verb", "고급스러운 레스토랑을 예약했어요."],
            ["친절하다", "ဖော်ရွေကြင်နာသည်", "To be kind / friendly", "Quality Verb", "직원이 정말 친절해요."],
            ["추천하다", "အကြံပြုညွှန်းသည်", "To recommend", "Action Verb", "모임에 좋은 식당을 추천해요."],
            ["후기", "သုံးသပ်ချက်/ရီဗျူး", "Review", "Noun", "방문 후기를 꼼꼼히 봤어요."],
            ["만석이다", "ထိုင်ခုံအားလုံးပြည့်နေသည်", "To be fully booked", "Quality Verb", "주말에는 항상 만석이에요."],
            ["대기하다", "စောင့်ဆိုင်းသည်", "To wait in line", "Action Verb", "20분쯤 대기해야 돼요."],
            ["놓치다", "လွတ်သွားသည်", "To miss", "Action Verb", "할인 기회를 놓쳤어요."],
            ["바뀌다", "ပြောင်းလဲသွားသည်", "To be changed", "Action Verb", "모임 장소가 바뀌었어요."],
            ["정해지다", "သတ်မှတ်ပြီးဖြစ်သည်", "To be decided", "Action Verb", "날짜가 드디어 정해졌어요."],
            ["열리다", "ကျင်းပ/ဖွင့်လှစ်သည်", "To be held / open", "Action Verb", "모임이 강남에서 열려요."],
            ["아무", "ဘယ်...မဆို", "Any", "Noun (Determiner)", "아무 날이나 다 괜찮아요."],
            ["미리", "ကြိုတင်၍", "In advance", "Adverb", "미리 예약하지 않으면 자리가 없어요."],
            ["막상", "တကယ်တမ်းကျတော့", "Actually / When it comes down to it", "Adverb", "막상 가 보니까 훨씬 좋았어요."],
            ["혹시", "အကယ်၍/တစ်ခုခုဆို", "By any chance", "Adverb", "혹시 이번 주 토요일에 시간 돼요?"],
            ["어쩌면", "ဖြစ်နိုင်ချေရှိ/ဒါမှမဟုတ်", "Maybe / Perhaps", "Adverb", "어쩌면 조금 늦을 수도 있어요."]
        ],

        "3A-5": [
            ["조리법", "ချက်ပြုတ်နည်း", "Recipe", "Noun", "새로운 조리법을 개발했어요."],
            ["재료", "ပါဝင်ပစ္စည်း", "Ingredient", "Noun", "신선한 재료를 준비하세요."],
            ["양념", "အရသာအနှစ်/အမွှေးအကြိုင်", "Seasoning / Marinade", "Noun", "양념이 잘 배어 있어요."],
            ["국", "ဟင်းရည် (အကြည်)", "Soup", "Noun", "아침에 따뜻한 국을 먹어요."],
            ["찌개", "ဟင်းရည် (အနှစ်/အပျစ်)", "Stew", "Noun", "된장찌개가 끓고 있어요."],
            ["고소하다", "ဆိမ့်သည်/မွှေးသည်", "To be savory / nutty", "Quality Verb", "참기름 향이 고소해요."],
            ["담백하다", "အဆီမပါဘဲအရသာရှင်းသည်", "To be light / clean taste", "Quality Verb", "국물이 깔끔하고 담백해요."],
            ["얼큰하다", "စပ်ပြီးအရသာရှိသည်", "To be spicy and refreshing", "Quality Verb", "국물이 얼큰해서 좋아요."],
            ["느끼하다", "အီသည်", "To be greasy / rich", "Quality Verb", "튀김을 많이 먹어서 느끼해요."],
            ["짭짤하다", "အနည်းငယ်ငန်ပြီးအရသာရှိသည်", "To be pleasantly salty", "Quality Verb", "반찬이 짭짤해서 밥과 잘 어울려요."],
            ["새콤달콤하다", "ချဉ်ချိုအရသာရှိသည်", "To be sweet and sour", "Quality Verb", "소스가 새콤달콤해요."],
            ["씁쓸하다", "အနည်းငယ်ခါးသည်", "To be slightly bitter", "Quality Verb", "차 맛이 씁쓸하네요."],
            ["바삭하다", "ကြွပ်ရွသည်", "To be crispy", "Quality Verb", "튀김옷이 바삭해요."],
            ["쫄깃하다", "ဝါးလို့ကောင်း/စေးပိုင်သည်", "To be chewy", "Quality Verb", "떡이 아주 쫄깃해요."],
            ["부드럽다", "နူးညံ့သည်", "To be soft / tender", "Quality Verb", "고기가 입에서 녹을 정도로 부드러워요."],
            ["썰다", "လှီးဖြတ်သည်", "To slice / chop", "Action Verb", "양파를 얇게 썰어 주세요."],
            ["다지다", "နုပ်နုပ်စဉ်းသည်", "To mince", "Action Verb", "마늘을 곱게 다져요."],
            ["껍질을 벗기다", "အခွံနွှာသည်", "To peel", "Action Verb", "감자 껍질을 벗기세요."],
            ["씻다", "ဆေးကြောသည်", "To wash", "Action Verb", "채소를 깨끗하게 씻어요."],
            ["볶다", "ကြော်လှော်သည်", "To stir-fry", "Action Verb", "기름을 두르고 볶아 주세요."],
            ["튀기다", "ဆီပူကြော်သည်", "To deep-fry", "Action Verb", "닭을 바삭하게 튀겼어요."],
            ["굽다", "ကင်သည်/ဖုတ်သည်", "To grill / bake", "Action Verb", "고기를 노릇노릇하게 구워요."],
            ["끓이다", "ပြုတ်သည်/တည်သည်", "To boil", "Action Verb", "물이 끓으면 면을 넣으세요."],
            ["삶다", "ပြုတ်သည် (ကြက်ဥ/အသား)", "To boil / simmer", "Action Verb", "계란을 10분 동안 삶아요."],
            ["찌다", "ပေါင်းသည်", "To steam", "Action Verb", "만두를 찜기에 쪄요."],
            ["무치다", "သုပ်သည် (အသီးအရွက်)", "To season / mix", "Action Verb", "시금치를 나물로 무쳤어요."],
            ["비비다", "နယ်သည်/သုပ်သည်", "To mix (rice/noodles)", "Action Verb", "고추장을 넣고 비벼 먹어요."],
            ["섞다", "ရောနှောသည်", "To mix / blend", "Action Verb", "소스를 잘 섞어 주세요."],
            ["붓다", "လောင်းထည့်သည်", "To pour", "Action Verb", "냄비에 물을 붓습니다."],
            ["넣다", "ထည့်သည်", "To put in", "Action Verb", "소금을 조금 넣어야 해요."],
            ["졸이다", "ရေခန်းအောင်ချက်သည်", "To simmer down / reduce", "Action Verb", "양념이 줄어들 때까지 졸여요."],
            ["익다", "ကျက်သည်", "To be cooked / ripe", "Action Verb", "고기가 다 익었어요."],
            ["타다", "တူးသည်", "To burn", "Action Verb", "불이 세서 음식이 탔어요."],
            ["간을 맞추다", "အရသာညှိသည်", "To season to taste", "Action Verb", "소금으로 간을 맞추세요."],
            ["약불", "မီးအေးအေး", "Low heat", "Noun", "약불에서 천천히 끓이세요."],
            ["센불", "မီးပြင်းပြင်း", "High heat", "Noun", "센불에서 빠르게 볶아요."],
            ["식히다", "အအေးခံသည်", "To cool down", "Action Verb", "음식을 잠시 식히세요."],
            ["데우다", "ပြန်နွှေးသည်", "To reheat", "Action Verb", "전자레인지에 데워 먹어요."],
            ["개발하다", "တီထွင်ဖော်ထုတ်သည်", "To develop", "Action Verb", "새로운 맛을 개발했어요."],
            ["골고루", "အညီအမျှ/နှံ့စပ်အောင်", "Evenly", "Adverb", "양념을 골고루 발라 주세요."]
        ],

        "3A-6": [
            ["여가 생활", "အားလပ်ချိန်လှုပ်ရှားမှု", "Leisure life", "Noun", "여가 생활을 건강하게 보내요."],
            ["색다르다", "ထူးခြားဆန်းသစ်သည်", "To be unique / different", "Quality Verb", "색다른 취미를 찾아보고 싶어요."],
            ["재능 나눔", "ပါရမီ/ကျွမ်းကျင်မှုမျှဝေခြင်း", "Talent sharing", "Noun", "일일 재능 나눔 수업을 했어요."],
            ["민화", "ရိုးရာပန်းချီ (မင်ဟွာ)", "Folk painting", "Noun", "민화 그리기에 도전했어요."],
            ["칼림바", "ကာလင်ဘာ (တူရိယာ)", "Kalimba", "Noun", "칼림바 연주 기사문을 읽었어요."],
            ["연주하다", "တီးခတ်ဖျော်ဖြေသည်", "To play (an instrument)", "Action Verb", "악기 연주 방법을 배웠어요."],
            ["동작", "လှုပ်ရှားမှုဟန်ပန်", "Motion / Movement", "Noun", "응원 동작 순서를 따라 해요."],
            ["뻗다", "ဆန့်ထုတ်သည်", "To stretch / extend", "Action Verb", "팔을 앞으로 쭉 뻗으세요."],
            ["구부리다", "ကွေးသည်", "To bend", "Action Verb", "무릎을 살짝 구부리세요."],
            ["굽히다", "ငုံ့သည်/ကွေးသည်", "To bend / stoop", "Action Verb", "허리를 앞으로 굽혀 주세요."],
            ["들다", "မသည်/မြှောက်သည်", "To lift / raise", "Action Verb", "손을 높이 들어 주세요."],
            ["내리다", "ချသည်/နိမ့်သည်", "To lower", "Action Verb", "팔을 천천히 내리세요."],
            ["돌리다", "လှည့်သည်", "To turn / rotate", "Action Verb", "목을 좌우로 돌리세요."],
            ["흔들다", "လှုပ်ခါသည်", "To shake / wave", "Action Verb", "손을 좌우로 흔들어요."],
            ["펴다", "ဖြန့်သည်/ဆန့်သည်", "To straighten / open", "Action Verb", "어깨를 똑바로 펴세요."],
            ["뛰다", "ပြေးသည်/ခုန်သည်", "To run / jump", "Action Verb", "제자리에서 가볍게 뛰어요."],
            ["숨을 쉬다", "အသက်ရှူသည်", "To breathe", "Action Verb", "깊게 숨을 들이마시고 내쉬세요."],
            ["스트레칭", "အကြောလျှော့ခြင်း", "Stretching", "Noun", "운동 전에 스트레칭이 필수예요."],
            ["근력 운동", "ကြွက်သားသန်မာစေသောလေ့ကျင့်ခန်း", "Strength training", "Noun", "헬스장에서 근력 운동을 해요."],
            ["유산소 운동", "ကာဒီယိုလေ့ကျင့်ခန်း", "Aerobic exercise", "Noun", "매일 30분 유산소 운동을 합니다."],
            ["요가", "ယောဂ", "Yoga", "Noun", "요가를 하면서 마음이 편해졌어요."],
            ["필라테스", "ပီလာတေးစ်", "Pilates", "Noun", "자세를 고치려고 필라테스를 해요."],
            ["등산", "တောင်တက်ခြင်း", "Hiking", "Noun", "주말마다 산에 올라가요."],
            ["수영", "ရေကူးခြင်း", "Swimming", "Noun", "수영 동작을 배우는 중이에요."],
            ["체험하다", "ကိုယ်တွေ့လေ့လာသည်", "To experience", "Action Verb", "원데이 클래스에서 도자기를 체험했어요."],
            ["공예", "လက်မှုပညာ", "Craft", "Noun", "가죽 공예에 관심이 생겼어요."],
            ["뜨개질", "သိုးမွှေးထိုးခြင်း", "Knitting", "Noun", "목도리를 직접 뜨개질했어요."],
            ["서예", "လက်ရေးလှပညာ", "Calligraphy", "Noun", "붓글씨와 서예를 배워요."],
            ["원데이 클래스", "တစ်ရက်တာသင်တန်း", "One-day class", "Noun", "주말에 원데이 클래스를 들었어요."],
            ["조사 결과", "စစ်တမ်းရလဒ်", "Survey result", "Noun", "여가 생활 조사 결과를 봤어요."],
            ["보람차다", "အကျိုးရှိပြီးကျေနပ်စရာကောင်းသည်", "To be rewarding", "Quality Verb", "재능 나눔이 정말 보람찼어요."],
            ["스트레스 해소", "စိတ်ဖိစီးမှုဖြေဖျောက်ခြင်း", "Stress relief", "Noun", "운동은 스트레스 해소에 좋아요."],
            ["건강해지다", "ကျန်းမာလာသည်", "To become healthy", "Action Verb", "꾸준히 운동해서 건강해졌어요."],
            ["체력", "ခန္ဓာကိုယ်ခွန်အား", "Stamina / Physical strength", "Noun", "체력을 기르려고 노력해요."],
            ["집중하다", "အာရုံစိုက်သည်", "To concentrate", "Action Verb", "그림을 그릴 때 집중해요."],
            ["포기하다", "လက်လျှော့သည်", "To give up", "Action Verb", "힘들어도 포기하지 마세요."],
            ["꾸준히", "စဉ်ဆက်မပြတ်", "Steadily / Consistently", "Adverb", "꾸준히 연습하면 잘하게 돼요."],
            ["살짝", "ဖြည်းဖြည်း/အနည်းငယ်", "Gently / Slightly", "Adverb", "고개를 살짝 숙이세요."],
            ["힘껏", "အားကုန်", "With all one's strength", "Adverb", "공을 힘껏 던졌습니다."],
            ["제대로", "စနစ်တကျ/မှန်ကန်စွာ", "Properly", "Adverb", "동작을 제대로 따라 해 보세요."]
        ],

        "3A-7": [
            ["소비 성향", "သုံးစွဲမှုပုံစံ/အလေ့အထ", "Spending tendency", "Noun", "소비 성향 변화에 대한 뉴스예요."],
            ["소비 습관", "သုံးစွဲမှုအကျင့်", "Spending habit", "Noun", "소비 습관을 고치려고 해요."],
            ["절약하다", "ချွေတာသည်", "To save / economize", "Action Verb", "생활비를 절약하는 편이에요."],
            ["저축하다", "ငွေစုသည်", "To save money", "Action Verb", "매달 월급의 절반을 저축해요."],
            ["낭비하다", "ဖြုန်းတီးသည်", "To waste", "Action Verb", "돈을 낭비하지 않도록 조심해요."],
            ["과소비", "အလွန်အကျွံသုံးစွဲခြင်း", "Overspending", "Noun", "과소비를 줄여야 해요."],
            ["충동구매", "စိတ်လိုက်မာန်ပါဝယ်ယူခြင်း", "Impulse buying", "Noun", "충동구매를 후회할 때가 많아요."],
            ["알뜰하다", "ချွေတာစနစ်ကျသည်", "To be frugal / thrifty", "Quality Verb", "그 친구는 아주 알뜰한 편이에요."],
            ["가계부", "အိမ်သုံးစရိတ်မှတ်စုစာအုပ်", "Household account book", "Noun", "매일 가계부를 씁니다."],
            ["예산", "ဘတ်ဂျက်/ခန့်မှန်းသုံးငွေ", "Budget", "Noun", "예산을 미리 세워 두었어요."],
            ["지출", "အသုံးစရိတ်", "Expenditure / Spending", "Noun", "이번 달 지출이 너무 많았어요."],
            ["수입", "ဝင်ငွေ", "Income", "Noun", "수입과 지출을 관리해요."],
            ["중고 거래", "တစ်ပတ်ရစ်အရောင်းအဝယ်", "Secondhand transaction", "Noun", "요즘 중고 거래가 활발해요."],
            ["중고품", "တစ်ပတ်ရစ်ပစ္စည်း", "Secondhand goods", "Noun", "중고품을 싸게 구입했어요."],
            ["판매하다", "ရောင်းချသည်", "To sell", "Action Verb", "인터넷에 물건을 판매하는 글을 썼어요."],
            ["구입하다", "ဝယ်ယူသည်", "To purchase", "Action Verb", "꼭 필요한 것만 구입해요."],
            ["거래하다", "အရောင်းအဝယ်လုပ်သည်", "To trade / deal", "Action Verb", "직거래로 안전하게 거래했어요."],
            ["직거래", "တိုက်ရိုက်အရောင်းအဝယ်", "Direct transaction", "Noun", "역 앞에서 직거래하기로 했어요."],
            ["택배 거래", "ပစ္စည်းပို့စနစ်ဖြင့်အရောင်းအဝယ်", "Delivery transaction", "Noun", "택배 거래는 배송비가 들어요."],
            ["배송비", "ပို့ဆောင်ခ", "Shipping fee", "Noun", "배송비 포함 가격이에요."],
            ["무료 나눔", "အခမဲ့မျှဝေပေးခြင်း", "Free giveaway", "Noun", "안 쓰는 책을 무료 나눔해요."],
            ["흥정하다", "ဈေးဆစ်သည်", "To bargain / negotiate", "Action Verb", "가격을 조금 흥정할 수 있을까요?"],
            ["에누리하다", "ဈေးလျှော့ပေး/ဆစ်သည်", "To give a discount / haggle", "Action Verb", "학생이라 조금 에누리해 줬어요."],
            ["상태", "အခြေအနေ (ပစ္စည်း)", "Condition", "Noun", "물건 상태가 아주 깨끗해요."],
            ["새 상품", "ပစ္စည်းအသစ်", "Brand-new item", "Noun", "거의 새 상품이나 마찬가지예요."],
            ["하자", "ချို့ယွင်းချက်/အနာအဆာ", "Defect / Flaw", "Noun", "특별한 하자는 없습니다."],
            ["스크래치", "ခြစ်ရာ", "Scratch", "Noun", "작은 스크래치가 하나 있어요."],
            ["입금하다", "ငွေလွှဲသွင်းသည်", "To deposit / wire money", "Action Verb", "확인 후 바로 입금할게요."],
            ["계좌 이체", "ဘဏ်အကောင့်လွှဲပြောင်းခြင်း", "Bank transfer", "Noun", "계좌 이체로 계산했습니다."],
            ["사기", "လိမ်လည်မှု", "Scam / Fraud", "Noun", "인터넷 사기를 조심해야 해요."],
            ["속담", "စကားပုံ", "Proverb", "Noun", "절약과 관련된 속담을 배웠어요."],
            ["고민하다", "စဉ်းစားတွေဝေသည်", "To worry / agonize over", "Action Verb", "살까 말까 고민하고 있어요."],
            ["망설이다", "တွေဝေတွန့်ဆုတ်သည်", "To hesitate", "Action Verb", "가격이 비싸서 망설였어요."],
            ["선호하다", "ပိုမိုနှစ်သက်သည်", "To prefer", "Action Verb", "온라인 쇼핑을 선호하는 편이에요."],
            ["합리적이다", "ဆင်ခြင်တုံတရားရှိ/သင့်တင့်သည်", "To be rational / reasonable", "Quality Verb", "합리적인 소비를 하세요."],
            ["현명하다", "ပညာရှိ/လိမ္မာပါးနပ်သည်", "To be wise / smart", "Quality Verb", "현명한 소비자가 되고 싶어요."],
            ["아깝다", "နှမြောစရာကောင်းသည်", "To be wasteful / regrettable", "Quality Verb", "돈이 너무 아까워요."],
            ["저렴하다", "ဈေးသက်သာသည်", "To be inexpensive", "Quality Verb", "저렴한 가격에 내놓았어요."],
            ["꽤", "တော်တော်လေး", "Quite", "Adverb", "꽤 많이 아꼈어요."],
            ["차라리", "ဒါထက်စာရင်/ပိုကောင်း", "Rather", "Adverb", "차라리 새 걸 사는 게 낫겠어요."]
        ],

        "3A-8": [
            ["문제", "ပြဿနာ", "Problem", "Noun", "집 문제 때문에 고민이에요."],
            ["해결", "ဖြေရှင်းခြင်း", "Solution / Resolution", "Noun", "문제를 잘 해결했습니다."],
            ["오해", "အထင်လွဲမှု", "Misunderstanding", "Noun", "문화 차이 때문에 오해가 생겼어요."],
            ["오해하다", "အထင်လွဲသည်", "To misunderstand", "Action Verb", "제 말을 오해하지 마세요."],
            ["풀다 (오해)", "ဖြေရှင်းသည် (အထင်လွဲမှု)", "To clear up (misunderstanding)", "Action Verb", "대화를 통해 오해를 풀었어요."],
            ["고장나다", "ပျက်သည်", "To break down", "Action Verb", "보일러가 고장났더라고요."],
            ["수리하다", "ပြင်ဆင်သည်", "To repair", "Action Verb", "기사님을 불러서 수리했어요."],
            ["새다 (물)", "ယိုစိမ့်သည်", "To leak (water)", "Action Verb", "천장에서 물이 새고 있어요."],
            ["막히다 (하수구)", "ပိတ်ဆို့သည်", "To be clogged", "Action Verb", "싱크대 하수구가 막혔어요."],
            ["끊기다 (전기/수도)", "ပြတ်တောက်သည်", "To be cut off", "Action Verb", "공사로 인해 물이 끊겼어요."],
            ["정전되다", "မီးပျက်သည်", "To have a blackout", "Action Verb", "갑자기 아파트가 정전됐어요."],
            ["층간 소음", "အထပ်ကြားဆူညံသံ", "Noise between floors", "Noun", "층간 소음 때문에 힘들어요."],
            ["안내 방송", "အသံလွှင့်ကြေညာချက်", "Announcement", "Noun", "아파트 안내 방송을 들었어요."],
            ["관리사무소", "စီမံခန့်ခွဲမှုရုံး", "Management office", "Noun", "관리사무소에 신고했습니다."],
            ["부동산", "အိမ်ခြံမြေ", "Real estate", "Noun", "부동산 직원과 상담했어요."],
            ["집주인", "အိမ်ရှင်", "Landlord", "Noun", "집주인께 연락드렸어요."],
            ["세입자", "အိမ်ငှား", "Tenant", "Noun", "세입자의 권리를 지켜요."],
            ["손동작", "လက်ဟန်ခြေဟန်", "Hand gesture", "Noun", "한국의 손동작을 배웠어요."],
            ["문화 차이", "ယဉ်ကျေးမှုကွာခြားချက်", "Cultural difference", "Noun", "문화 차이를 이해하는 게 중요해요."],
            ["겪다", "ကြုံတွေ့ရသည်", "To experience / go through", "Action Verb", "한국에서 겪은 어려움을 썼어요."],
            ["해결책", "ဖြေရှင်းနည်းလမ်း", "Solution", "Noun", "좋은 해결책을 찾았습니다."],
            ["대처하다", "ရင်ဆိုင်ဖြေရှင်းသည်", "To cope with / handle", "Action Verb", "문제 상황에 침착하게 대처해요."],
            ["신고하다", "တိုင်ကြား/သတင်းပို့သည်", "To report", "Action Verb", "경찰에 신고할 뻔했어요."],
            ["항의하다", "ကန့်ကွက်/တိုင်ကြားသည်", "To protest / complain", "Action Verb", "서비스 문제로 항의했어요."],
            ["사과하다", "တောင်းပန်သည်", "To apologize", "Action Verb", "정중하게 사과했습니다."],
            ["해명하다", "ရှင်းလင်းချက်ပေးသည်", "To explain / clarify", "Action Verb", "정확한 사실을 해명했어요."],
            ["전달하다", "ပို့ဆောင်/ပြောပြသည်", "To convey", "Action Verb", "정확한 사실을 전달하는 글을 써요."],
            ["당황하다", "ကယောင်ကတမ်းဖြစ်သည်", "To be flustered", "Action Verb", "갑자기 꺼져서 당황했어요."],
            ["불편하다", "အဆင်မပြေ/မသက်မသာဖြစ်သည်", "To be inconvenient", "Quality Verb", "엘리베이터가 고장나서 불편해요."],
            ["억울하다", "မတရားခံရ/ခံပြင်းသည်", "To feel wronged / unfair", "Quality Verb", "오해를 받아서 억울했어요."],
            ["황당하다", "အံ့ဩ/အဓိပ္ပာယ်မဲ့သည်", "To be absurd / dumbfounded", "Quality Verb", "정말 황당한 일을 겪었어요."],
            ["난처하다", "အခက်တွေ့သည်", "To be in a difficult spot", "Quality Verb", "대답하기가 난처하더라고요."],
            ["정확하다", "တိကျမှန်ကန်သည်", "To be accurate", "Quality Verb", "정확한 정보를 알려 주세요."],
            ["확실하다", "သေချာသည်", "To be certain", "Quality Verb", "확실한 이유를 몰라요."],
            ["흔하다", "အဖြစ်များသည်/သာမန်ဖြစ်သည်", "To be common", "Quality Verb", "유학생에게 흔한 오해예요."],
            ["드물다", "ရှားပါးသည်", "To be rare", "Quality Verb", "이런 일은 매우 드물어요."],
            ["함부로", "မဆင်မခြင်/ပရမ်းပတာ", "Carelessly", "Adverb", "함부로 판단하면 안 돼요."],
            ["하마터면", "ကံကောင်းလို့/မနည်း", "Almost / Nearly", "Adverb", "하마터면 넘어질 뻔했어요."],
            ["미처", "အချိန်မီမ.../မ...လိုက်ဘဲ", "Not yet / Couldn't in time", "Adverb", "미처 생각하지 못했어요."],
            ["결국", "နောက်ဆုံးတော့", "In the end / Eventually", "Adverb", "결국 문제를 잘 해결했어요."]
        ],

        "3A-9": [
            ["사건", "ဖြစ်ရပ်/အမှုအခင်း", "Incident / Case", "Noun", "큰 사건이 일어났어요."],
            ["사고", "မတော်တဆမှု", "Accident", "Noun", "사고 예방 뉴스를 봤어요."],
            ["부상", "ထိခိုက်ဒဏ်ရာ", "Injury", "Noun", "가벼운 부상을 입었어요."],
            ["다치다", "ဒဏ်ရာရသည်", "To get injured", "Action Verb", "동료가 발목을 다쳤다고요."],
            ["문병", "လူနာမေးသွားခြင်း", "Visiting a sick/injured person", "Noun", "주말에 친구 문병을 갈 거예요."],
            ["안부", "ကျန်းမာရေးသတင်းမေးခြင်း", "Regards", "Noun", "다친 동료에게 안부를 물었어요."],
            ["예방하다", "ကြိုတင်ကာကွယ်သည်", "To prevent", "Action Verb", "물놀이 사고를 예방해요."],
            ["안전", "လုံခြုံဘေးကင်းရေး", "Safety", "Noun", "에스컬레이터 안전 수칙을 지켜요."],
            ["구급차", "လူနာတင်ယာဉ်", "Ambulance", "Noun", "119에 신고해서 구급차를 불렀어요."],
            ["응급실", "အရေးပေါ်ဌာန", "Emergency room", "Noun", "응급실에 실려 갔어요."],
            ["골절", "အရိုးကျိုးခြင်း", "Fracture", "Noun", "다리 골절로 입원했어요."],
            ["멍이 들다", "အညိုအမဲစွဲသည်", "To get bruised", "Action Verb", "부딪혀서 무릎에 멍이 들었어요."],
            ["피가 나다", "သွေးထွက်သည်", "To bleed", "Action Verb", "손가락을 베어서 피가 나요."],
            ["깁스", "ကျောက်ပတ်တီး", "Plaster cast", "Noun", "팔에 깁스를 하고 있어요."],
            ["목발", "ချိုင်းထောက်", "Crutches", "Noun", "목발을 짚고 걸어요."],
            ["넘어지다", "လဲကျသည်", "To fall down", "Action Verb", "뛰다가 계단에서 넘어졌어요."],
            ["미끄러지다", "ချော်လဲသည်", "To slip", "Action Verb", "빗길에 미끄러졌어요."],
            ["부딪히다", "တိုက်မိသည်", "To bump / collide", "Action Verb", "자전거와 부딪힐 뻔했어요."],
            ["쓰러지다", "လဲကျမေ့လဲသည်", "To collapse", "Action Verb", "더위 때문에 쓰러졌어요."],
            ["익사", "ရေနစ်သေဆုံးမှု", "Drowning", "Noun", "물놀이 익사 사고를 조심하세요."],
            ["분실", "ပျောက်ဆုံးခြင်း", "Loss (of item)", "Noun", "분실 신고를 했습니다."],
            ["분실물 센터", "ပစ္စည်းပျောက်လက်ခံဌာန", "Lost & Found center", "Noun", "한국의 분실물 센터를 이용해요."],
            ["도난", "အခိုးခံရခြင်း", "Theft", "Noun", "자전거 도난 사고가 잦아요."],
            ["도둑", "သူခိုး", "Thief", "Noun", "도둑이 지갑을 훔쳐 갔어요."],
            ["훔치다", "ခိုးယူသည်", "To steal", "Action Verb", "누군가 가방을 훔쳤어요."],
            ["잃어버리다", "ပျောက်ဆုံးသည်", "To lose", "Action Verb", "카메라를 잃어버렸어요."],
            ["두고 내리다", "ချန်ထားခဲ့ပြီးဆင်းသည်", "To leave behind", "Action Verb", "지하철에 우산을 두고 내렸어요."],
            ["빠뜨리다", "ကျန်ခဲ့သည်/ပြုတ်ကျသည်", "To leave out / drop", "Action Verb", "지갑을 물에 빠뜨렸어요."],
            ["줍다", "ကောက်ယူသည်", "To pick up", "Action Verb", "길에서 주운 지갑을 맡겼어요."],
            ["맡기다", "အပ်နှံသည်", "To leave in someone's care", "Action Verb", "역무실에 분실물을 맡겼어요."],
            ["주인", "ပိုင်ရှင်", "Owner", "Noun", "가방 주인을 찾는 글을 썼어요."],
            ["특징", "ထူးခြားချက်/သွင်ပြင်လက္ခဏာ", "Characteristic / Feature", "Noun", "잃어버린 물건의 특징을 설명해요."],
            ["낡다", "ဟောင်းနွမ်းသည်", "To be old / worn out", "Quality Verb", "조금 낡은 검은색 가방이에요."],
            ["닳다", "ပွန်းပဲ့စားသွားသည်", "To be worn down", "Quality Verb", "모서리가 살짝 닳았어요."],
            ["손잡이", "လက်ကိုင်", "Handle", "Noun", "손잡이만 하얀색이에요."],
            ["끈", "ကြိုး", "Strap / String", "Noun", "가방 끈이 길어요."],
            ["놀라다", "ထိတ်လန့်အံ့ဩသည်", "To be startled / shocked", "Action Verb", "정말 많이 놀랐겠어요."],
            ["다행이다", "ကံကောင်း/တော်သေးသည်", "To be a relief", "Quality Verb", "크게 안 다쳐서 다행이에요."],
            ["갑자기", "ရုတ်တရက်", "Suddenly", "Adverb", "갑자기 차가 튀어나왔어요."],
            ["깜빡", "ခဏမေ့သွားခြင်း", "Momentarily forgetting", "Adverb", "깜빡 잊고 놓고 왔어요."]
        ],
    

    // ========================================
    // 3B - UNIT 10
    // 고장과 수리 (Malfunctions & Repairs)
    // ========================================

    "3B-10": [
        ["고장", "ပျက်စီးခြင်း", "Malfunction / Breakdown", "Noun", "전자 제품 고장 상황을 설명했어요."],
        ["수리", "ပြုပြင်ခြင်း", "Repair", "Noun", "수리 센터에 연락해서 수리를 요청했어요."],
        ["요청하다", "တောင်းဆိုသည်", "To request", "Action Verb", "기사님께 빠른 수리를 요청했습니다."],
        ["고장 나다", "ပျက်သည်", "To break down", "Action Verb", "세탁기가 갑자기 고장 났어요."],
        ["작동하다", "အလုပ်လုပ်သည်/လည်ပတ်သည်", "To operate / function", "Action Verb", "리모컨이 제대로 작동하지 않아요."],
        ["멈추다", "ရပ်တန့်သည်", "To stop", "Action Verb", "열차가 중간에 멈췄더니 늦었어요."],
        ["켜지다", "ပွင့်သည် (မီး/စက်)", "To turn on", "Action Verb", "전원이 켜지지 않아요."],
        ["꺼지다", "ပိတ်သွားသည်", "To turn off", "Action Verb", "화면이 자꾸 꺼져요."],
        ["연결하다", "ချိတ်ဆက်သည်", "To connect", "Action Verb", "케이블을 다시 연결해 보세요."],
        ["뽑다", "ဖြုတ်သည် (ပလပ်)", "To unplug / pull out", "Action Verb", "콘센트에서 플러그를 뽑았어요."],
        ["갈다", "လဲလှယ်သည်", "To replace / change", "Action Verb", "배터리를 새것으로 갈아야 해요."],
        ["조이다", "ကျပ်အောင်လုပ်သည်", "To tighten", "Action Verb", "나사를 꽉 조여 주세요."],
        ["풀리다", "ပြေလျော့သွားသည်", "To come loose", "Action Verb", "바퀴가 풀려서 위험했어요."],
        ["휘다", "ကွေးသွားသည်", "To bend / warp", "Action Verb", "자전거 바퀴가 휘었어요."],
        ["찌그러지다", "ပိန်ချိုင့်သွားသည်", "To be dented", "Action Verb", "차 문이 살짝 찌그러졌어요."],
        ["깨지다", "ကွဲသည်", "To shatter / break", "Action Verb", "액정이 깨져서 수리해야 해요."],
        ["긁히다", "ခြစ်မိသည်", "To be scratched", "Action Verb", "차체가 심하게 긁혔어요."],
        ["새다", "ယိုစိမ့်သည်", "To leak", "Action Verb", "냉장고에서 물이 새고 있어요."],
        ["막히다", "ပိတ်ဆို့သည်", "To be clogged", "Action Verb", "배수구가 막혔어요."],
        ["과열되다", "အပူလွန်ကဲသည်", "To overheat", "Action Verb", "노트북이 과열돼서 꺼졌어요."],
        ["소음", "ဆူညံသံ", "Noise", "Noun", "기계에서 이상한 소음이 나요."],
        ["진동", "တုန်ခါမှု", "Vibration", "Noun", "세탁기 진동이 너무 심해요."],
        ["부품", "အပိုပစ္စည်း/အစိတ်အပိုင်း", "Part / Component", "Noun", "부품을 주문해야 한대요."],
        ["보증 기간", "အာမခံကာလ", "Warranty period", "Noun", "보증 기간이 남았는지 확인하세요."],
        ["서비스 센터", "ဝန်ဆောင်မှုစင်တာ", "Service center", "Noun", "서비스 센터에 방문했어요."],
        ["기사", "စက်ပြင်ဆရာ/နည်းပညာရှင်", "Technician / Engineer", "Noun", "수리 기사님이 곧 오실 거예요."],
        ["설명서", "လမ်းညွှန်စာအုပ်", "User manual", "Noun", "냉장고 사용 설명서를 읽었어요."],
        ["전원", "ဓာတ်အား/ပါဝါ", "Power", "Noun", "전원을 껐다가 다시 켜 보세요."],
        ["콘센트", "ပလပ်ပေါက်", "Electrical outlet", "Noun", "콘센트가 헐거워요."],
        ["충전기", "အားသွင်းကြိုး", "Charger", "Noun", "충전기가 고장 났어요."],
        ["배터리", "ဘက်ထရီ", "Battery", "Noun", "배터리가 빨리 닳아요."],
        ["화면", "ဖန်သားပြင်", "Screen", "Noun", "화면이 까맣게 변했어요."],
        ["버튼", "ခလုတ်", "Button", "Noun", "버튼이 눌리지 않아요."],
        ["점검하다", "စစ်ဆေးသည်", "To inspect", "Action Verb", "전체적으로 점검을 받았어요."],
        ["교체하다", "အစားထိုးလဲလှယ်သည်", "To replace", "Action Verb", "필터를 교체했어요."],
        ["임시", "ယာယီ", "Temporary", "Noun", "임시로 사용해 보세요."],
        ["불편하다", "အဆင်မပြေဖြစ်သည်", "To be inconvenient", "Quality Verb", "고장 나서 정말 불편해요."],
        ["헐겁다", "ချောင်သည်", "To be loose", "Quality Verb", "나사가 헐거워졌어요."],
        ["튼튼하다", "ခိုင်ခံ့သည်", "To be sturdy", "Quality Verb", "이 제품은 아주 튼튼해요."],
        ["미리", "ကြိုတင်၍", "In advance", "Adverb", "수리 비용을 미리 물어보세요."]
    ],

    // ========================================
    // 3B - UNIT 11
    // 실수와 고민 (Mistakes & Concerns)
    // ========================================

    "3B-11": [
        ["실수", "အမှား", "Mistake", "Noun", "큰 실수를 해서 부끄러웠어요."],
        ["후회", "နောင်တ", "Regret", "Noun", "후회하는 일에 대해 이야기했어요."],
        ["고민", "စိုးရိမ်ပူပန်မှု/စဉ်းစားစရာ", "Concern / Worry", "Noun", "친구의 고민을 듣고 조언했어요."],
        ["해결", "ဖြေရှင်းခြင်း", "Resolution / Solution", "Noun", "고민 해결 방법을 찾았어요."],
        ["상담", "တိုင်ပင်ဆွေးနွေးခြင်း", "Consultation", "Noun", "인터넷 상담 글을 읽었어요."],
        ["저지르다", "ကျူးလွန်သည်/လုပ်မိသည်", "To commit (a mistake)", "Action Verb", "돌이킬 수 없는 실수를 저질렀어요."],
        ["착각하다", "မှားယွင်းထင်မှတ်သည်", "To mistake / misjudge", "Action Verb", "날짜를 착각해서 늦었어요."],
        ["혼동하다", "ရောထွေးသည်", "To confuse", "Action Verb", "두 단어를 자주 혼동해요."],
        ["빠뜨리다", "ချန်လှပ်/မေ့ကျန်ခဲ့သည်", "To omit / leave out", "Action Verb", "중요한 내용을 빠뜨렸어요."],
        ["잘못하다", "မှားသည်", "To do wrong", "Action Verb", "말을 잘못해서 오해가 생겼어요."],
        ["만회하다", "ပြန်လည်ကုစားသည်", "To make up for", "Action Verb", "다음 발표로 실수를 만회할게요."],
        ["수습하다", "ထိန်းသိမ်းဖြေရှင်းသည်", "To clean up / handle", "Action Verb", "상황을 빠르게 수습했어요."],
        ["반성하다", "ပြန်လည်သုံးသပ်/နောင်တရသည်", "To reflect on one's fault", "Action Verb", "행동을 깊이 반성했어요."],
        ["뉘우치다", "နောင်တရသည်", "To repent / regret", "Action Verb", "늦게서야 잘못을 뉘우쳤어요."],
        ["갈등하다", "စိတ်ဝိရောဓိဖြစ်သည်", "To be in inner conflict", "Action Verb", "진로 때문에 오래 갈등했어요."],
        ["망설이다", "တွန့်ဆုတ်သည်", "To hesitate", "Action Verb", "대답하기 전에 잠깐 망설였어요."],
        ["서두르다", "အလျင်လိုသည်", "To hurry / rush", "Action Verb", "서두르다가 서류를 놓고 왔어요."],
        ["방심하다", "ပေါ့ဆသည်", "To let one's guard down", "Action Verb", "방심하다가 시험에서 틀렸어요."],
        ["감당하다", "ရင်ဆိုင်နိုင်စွမ်းရှိသည်", "To handle / bear", "Action Verb", "감당하기 힘든 고민이었어요."],
        ["극복하다", "ကျော်လွှားသည်", "To overcome", "Action Verb", "어려움을 잘 극복했어요."],
        ["조언", "အကြံဉာဏ်", "Advice", "Noun", "현실적인 조언이 고마웠어요."],
        ["위로", "နှစ်သိမ့်မှု", "Comfort / Consolation", "Noun", "따뜻한 위로가 큰 힘이 됐어요."],
        ["공감", "ကိုယ်ချင်းစာနာမှု", "Empathy", "Noun", "친구의 공감에 눈물이 났어요."],
        ["책임", "တာဝန်", "Responsibility", "Noun", "자신의 실수에 책임을 져야 해요."],
        ["변명", "ဆင်ခြေ", "Excuse", "Noun", "변명 대신 사과를 했어요."],
        ["오타", "စာလုံးပေါင်းအမှား", "Typo", "Noun", "보고서에 오타가 있었어요."],
        ["지각", "နောက်ကျခြင်း", "Tardiness", "Noun", "지각할 뻔해서 뛰었어요."],
        ["결석", "ပျက်ကွက်ခြင်း", "Absence", "Noun", "일정을 잘못 봐서 결석했어요."],
        ["망치다", "ပျက်စီးစေသည်", "To ruin", "Action Verb", "요리를 태워서 망쳤어요."],
        ["꼬이다", "ရှုပ်ထွေးသွားသည်", "To get tangled / go wrong", "Action Verb", "계획이 자꾸 꼬여서 힘들어요."],
        ["뼈아프다", "နာကျင်စွာခံစားရသည်", "To be painful / bitter", "Quality Verb", "그 실수는 뼈아픈 교훈이었어요."],
        ["억울하다", "မတရားခံရသည်", "To feel wronged", "Quality Verb", "안 했는데 오해받아서 억울해요."],
        ["찜찜하다", "စိတ်ထဲမသိုးမသန့်ဖြစ်သည်", "To feel uneasy / lingering", "Quality Verb", "사과를 못 해서 찜찜해요."],
        ["허무하다", "အချည်းနှီးဖြစ်သည်", "To feel hollow / futile", "Quality Verb", "노력했는데 결과가 없어서 허무해요."],
        ["막막하다", "မျှော်လင့်ချက်မဲ့/လမ်းပျောက်သည်", "To feel lost / overwhelmed", "Quality Verb", "앞으로 뭘 해야 할지 막막해요."],
        ["심각하다", "ပြင်းထန်သည်", "To be serious", "Quality Verb", "문제가 생각보다 심각해요."],
        ["진심", "စိတ်ရင်း", "Sincerity", "Noun", "진심을 담아 편지를 썼어요."],
        ["뒤늦게", "နောက်ကျမှ", "Belatedly / Late", "Adverb", "뒤늦게 사실을 알았어요."],
        ["차마", "ရက်ရက်စက်စက်မ...နိုင်", "Cannot bring oneself to", "Adverb", "차마 거절할 수 없었어요."],
        ["결국", "နောက်ဆုံးတော့", "Eventually", "Adverb", "결국 털어놓고 상담했어요."]
    ],

    // ========================================
    // 3B - UNIT 12
    // 습관의 중요성 (Importance of Routines)
    // ========================================

    "3B-12": [
        ["습관", "အလေ့အထ", "Habit", "Noun", "좋은 습관을 만드는 게 중요해요."],
        ["버릇", "အကျင့်/အကျင့်ဆိုး", "Mannerism / Bad habit", "Noun", "고치고 싶은 버릇이 있어요."],
        ["계획", "အစီအစဉ်", "Plan", "Noun", "계획을 세우는 것보다 실천이 중요해요."],
        ["실천", "လက်တွေ့အကောင်အထည်ဖော်မှု", "Practice / Execution", "Noun", "실천 목록을 만들어 봤어요."],
        ["루틴", "ပုံမှန်လုပ်ဆောင်ချက်", "Routine", "Noun", "아침 루틴을 지키려고 해요."],
        ["고치다", "ပြုပြင်သည်", "To fix / break (a habit)", "Action Verb", "늦게 자는 버릇을 고쳤어요."],
        ["들다 (습관)", "စွဲသည်/ဖြစ်လာသည်", "To form (a habit)", "Action Verb", "어릴 때부터 독서 습관이 들었어요."],
        ["유지하다", "ထိန်းသိမ်းသည်", "To maintain", "Action Verb", "규칙적인 생활을 유지해요."],
        ["미루다", "ရွှေ့ဆိုင်းသည်", "To procrastinate", "Action Verb", "숙제를 마지막 날로 미루지 마세요."],
        ["작심삼일", "၃ ရက်သာခံသောစိတ်ဆန္ဒ", "Short-lived resolution", "Noun", "작심삼일로 끝나지 않으려고 해요."],
        ["결심하다", "ဆုံးဖြတ်ချက်ချသည်", "To resolve / decide", "Action Verb", "올해는 매일 운동하기로 결심했어요."],
        ["달성하다", "ပြည့်မြောက်အောင်မြင်သည်", "To achieve", "Action Verb", "목표를 달성해서 뿌듯해요."],
        ["어기다", "ချိုးဖောက်သည်", "To break (a rule/plan)", "Action Verb", "스스로 정한 규칙을 어겼어요."],
        ["방해하다", "နှောင့်ယှက်သည်", "To interfere / hinder", "Action Verb", "스마트폰이 공부에 방해가 돼요."],
        ["절제하다", "ထိန်းချုပ်သည်", "To exercise self-control", "Action Verb", "야식을 절제하려고 노력해요."],
        ["기록하다", "မှတ်တမ်းတင်သည်", "To record", "Action Verb", "운동 시간을 매일 기록해요."],
        ["점검하다", "ပြန်လည်စစ်ဆေးသည်", "To review / check", "Action Verb", "주간 계획을 점검했어요."],
        ["시키다", "စေခိုင်းသည်/ခိုင်းသည်", "To make someone do", "Action Verb", "다른 사람이 시킨 일도 해 봤어요."],
        ["따르다", "လိုက်နာသည်", "To follow", "Action Verb", "성공한 사람들의 습관을 따라 해요."],
        ["변하다", "ပြောင်းလဲသည်", "To change", "Action Verb", "작은 습관이 인생을 바꿔요."],
        ["편식", "အစားရွေးခြင်း", "Picky eating", "Noun", "편식을 줄이려고 채소를 먹어요."],
        ["야식", "ညစာနောက်ကျစားခြင်း", "Late-night snack", "Noun", "야식을 끊는 게 어려워요."],
        ["폭식", "အလွန်အကျွံစားခြင်း", "Binge eating", "Noun", "스트레스를 받으면 폭식해요."],
        ["기상", "အိပ်ရာထခြင်း", "Waking up", "Noun", "기상 시간을 일정하게 유지해요."],
        ["취침", "အိပ်ရာဝင်ခြင်း", "Going to bed", "Noun", "취침 전에는 휴대폰을 꺼요."],
        ["우선순위", "ဦးစားပေးအဆင့်", "Priority", "Noun", "우선순위를 정해서 일해요."],
        ["집중력", "အာရုံစူးစိုက်မှုစွမ်းအား", "Concentration", "Noun", "아침에 집중력이 가장 높아요."],
        ["의지", "စိတ်ဆန္ဒ/စိတ်ဓာတ်", "Willpower", "Noun", "의지가 약해질 때가 있어요."],
        ["동기 부여", "စိတ်အားထက်သန်မှုပေးခြင်း", "Motivation", "Noun", "동기 부여가 필요해요."],
        ["성취감", "အောင်မြင်မှုခံစားချက်", "Sense of accomplishment", "Noun", "목표를 이루면 성취감이 커요."],
        ["꾸준하다", "စဉ်ဆက်မပြတ်ရှိသည်", "To be consistent", "Quality Verb", "꾸준한 노력이 중요해요."],
        ["규칙적이다", "ပုံမှန်ဖြစ်သည်", "To be regular", "Quality Verb", "규칙적인 식사를 해요."],
        ["게으르다", "ပျင်းရိသည်", "To be lazy", "Quality Verb", "주말에는 게을러지고 싶어요."],
        ["부지런하다", "ဝီရိယရှိသည်", "To be diligent", "Quality Verb", "아침형 인간이라 부지런해요."],
        ["주도적", "ဦးဆောင်တက်ကြွသော", "Proactive", "Noun", "주도적으로 계획을 실천해요."],
        ["효과적", "ထိရောက်သော", "Effective", "Noun", "효과적인 공부법을 찾았어요."],
        ["아무리", "ဘယ်လောက်ပင်...ဖြစ်စေ", "No matter how", "Adverb", "아무리 바빠도 물은 마셔요."],
        ["일부러", "တမင်တကာ", "Intentionally", "Adverb", "일부러 산책 코스를 늘렸어요."],
        ["차츰", "တဖြည်းဖြည်း", "Gradually", "Adverb", "버릇이 차츰 나아졌어요."],
        ["착실히", "ခိုင်ခိုင်မာမာ/စနစ်တကျ", "Steadily / Faithfully", "Adverb", "착실히 준비해 왔어요."]
    ],

    // ========================================
    // 3B - UNIT 13
    // 연애와 결혼 (Dating & Marriage)
    // ========================================

    "3B-13": [
        ["연애", "ချစ်ကြိုက်ခြင်း/တွဲခြင်း", "Dating / Romance", "Noun", "연애의 조건에 대해 이야기했어요."],
        ["결혼", "လက်ထပ်ခြင်း", "Marriage", "Noun", "결혼에 대한 설문 조사를 봤어요."],
        ["조건", "သတ်မှတ်ချက်/အခြေအနေ", "Condition", "Noun", "이상형의 조건이 뭐예요?"],
        ["첫인상", "ပထမဆုံးထင်မြင်ချက်", "First impression", "Noun", "첫인상이 아주 좋았어요."],
        ["감정", "ခံစားချက်", "Emotion / Feeling", "Noun", "사람의 감정을 이해하기 어려워요."],
        ["소개팅", "မိတ်ဆက်ပေး၍တွေ့ဆုံခြင်း (blind date)", "Blind date", "Noun", "친구 소개로 소개팅에 나갔어요."],
        ["맞선", "စေ့စပ်/အိမ်ထောင်ဖက်ရှာတွေ့ဆုံခြင်း", "Arranged meeting", "Noun", "부모님 권유로 맞선을 봤어요."],
        ["연애결혼", "ချစ်ကြိုက်၍လက်ထပ်ခြင်း", "Love marriage", "Noun", "연애결혼을 원하는 사람이 많아요."],
        ["중매결혼", "စီစဉ်ပေး၍လက်ထပ်ခြင်း", "Arranged marriage", "Noun", "중매결혼에 대한 대화를 들었어요."],
        ["호감", "ကြိုက်နှစ်သက်သည့်စိတ်", "Favorable feeling", "Noun", "처음부터 호감이 갔어요."],
        ["매력", "ဆွဲဆောင်မှု", "Charm / Appeal", "Noun", "웃는 모습이 매력적이에요."],
        ["가치관", "တန်ဖိုးထားမှုအမြင်", "Values", "Noun", "가치관이 잘 맞아야 해요."],
        ["배려", "ငဲ့ညှာထောက်ထားမှု", "Consideration", "Noun", "서로에 대한 배려가 중요해요."],
        ["신뢰", "ယုံကြည်မှု", "Trust", "Noun", "신뢰가 쌓여야 해요."],
        ["존중", "လေးစားမှု", "Respect", "Noun", "의견을 존중해 주는 사람이 좋아요."],
        ["고백하다", "ဖွင့်ပြောသည် (ချစ်ကြောင်း)", "To confess (love)", "Action Verb", "용기를 내서 고백했어요."],
        ["사귀다", "တွဲသည်/ချစ်သူဖြစ်သည်", "To date / go out with", "Action Verb", "1년 동안 사귀었어요."],
        ["헤어지다", "လမ်းခွဲသည်", "To break up", "Action Verb", "서로를 위해 헤어졌어요."],
        ["청혼하다", "လက်ထပ်ခွင့်တောင်းသည်", "To propose marriage", "Action Verb", "반지를 주며 청혼했어요."],
        ["약혼하다", "စေ့စပ်သည်", "To get engaged", "Action Verb", "내년에 약혼할 예정이에요."],
        ["짝사랑하다", "တစ်ဖက်သတ်ချစ်သည်", "To have unrequited love", "Action Verb", "오랫동안 짝사랑했어요."],
        ["설레다", "ရင်ခုန်သည်", "To feel fluttered", "Action Verb", "연락이 오면 설레요."],
        ["끌리다", "ဆွဲဆောင်ခံရသည်", "To be drawn to", "Action Verb", "말투에 마음이 끌렸어요."],
        ["의지하다", "မှီခိုအားထားသည်", "To rely on", "Action Verb", "힘들 때 서로 의지해요."],
        ["맞추다", "ညှိနှိုင်းသည်/ကိုက်ညီအောင်လုပ်သည်", "To adjust / match", "Action Verb", "생활 패턴을 맞춰 가요."],
        ["다투다", "ငြင်းခုံသည်", "To quarrel / argue", "Action Verb", "사소한 일로 다퉜어요."],
        ["화해하다", "ပြန်လည်သင့်မြတ်သည်", "To make up", "Action Verb", "진심으로 사과하고 화해했어요."],
        ["이별", "ခွဲခွာခြင်း", "Separation / Breakup", "Noun", "이별은 늘 아파요."],
        ["예식장", "မင်္ဂလာခန်းမ", "Wedding hall", "Noun", "예식장을 예약했어요."],
        ["신혼여행", "ဟန်းနီးမွန်းခရီး", "Honeymoon", "Noun", "제주도로 신혼여행을 가요."],
        ["양가", "နှစ်ဖက်မိဘများ", "Both families", "Noun", "양가 부모님께 인사드렸어요."],
        ["축의금", "မင်္ဂလာလက်ဖွဲ့ငွေ", "Wedding gift money", "Noun", "축의금을 전달했어요."],
        ["성숙하다", "ရင့်ကျက်သည်", "To be mature", "Quality Verb", "사랑하면서 더 성숙해졌어요."],
        ["진실하다", "ရိုးသားမှန်ကန်သည်", "To be sincere", "Quality Verb", "진실한 마음이 느껴져요."],
        ["다정하다", "နွေးထွေးကြင်နာသည်", "To be affectionate", "Quality Verb", "말투가 아주 다정해요."],
        ["변함없다", "မပြောင်းလဲဘဲတည်မြဲသည်", "To be unwavering", "Quality Verb", "변함없는 사랑을 약속했어요."],
        ["평생", "တစ်သက်တာ", "Lifetime", "Noun", "평생을 함께하고 싶어요."],
        ["점차", "တဖြည်းဖြည်း", "Gradually", "Adverb", "마음이 점차 열렸어요."],
        ["진심으로", "စိတ်ရင်းနဲ့", "Sincerely", "Adverb", "진심으로 축하해요."],
        ["단단히", "ခိုင်ခိုင်မာမာ", "Firmly", "Adverb", "마음을 단단히 먹었어요."]
    ],

    // ========================================
    // 3B - UNIT 14
    // 고향의 어제와 오늘 (Hometown's Past & Future)
    // ========================================

    "3B-14": [
        ["도시", "မြို့ပြ", "City", "Noun", "도시 생활이 편리해요."],
        ["시골", "ကျေးလက်/တောရွာ", "Countryside", "Noun", "시골의 공기가 맑아요."],
        ["변화", "ပြောင်းလဲမှု", "Change", "Noun", "고향의 변화를 이야기했어요."],
        ["과거", "အတိတ်", "Past", "Noun", "과거와 현재를 비교해 봤어요."],
        ["현재", "ပစ္စုပ္ပန်", "Present", "Noun", "현재 모습이 많이 달라졌어요."],
        ["미래", "အနာဂတ်", "Future", "Noun", "미래에는 더 발전할 거예요."],
        ["농촌", "စိုက်ပျိုးရေးကျေးရွာ", "Farming village", "Noun", "농촌 학교에 대한 뉴스를 들었어요."],
        ["마을", "ရွာ", "Village", "Noun", "마을 발전에 대한 글을 읽었어요."],
        ["발전", "ဖွံ့ဖြိုးတိုးတက်မှု", "Development", "Noun", "지역 발전이 빨라졌어요."],
        ["개발", "ဖွံ့ဖြိုးတိုးတက်အောင်ဖော်ဆောင်ခြင်း", "Development / Exploitation", "Noun", "신도시 개발이 시작됐어요."],
        ["재개발", "ပြန်လည်တည်ဆောက်ရေး", "Redevelopment", "Noun", "오래된 동네가 재개발됐어요."],
        ["인구", "လူဦးရေ", "Population", "Noun", "젊은 인구가 줄어들었어요."],
        ["고령화", "သက်ကြီးရွယ်အိုဦးရေများပြားလာခြင်း", "Aging population", "Noun", "농촌의 고령화가 문제예요."],
        ["기반 시설", "အခြေခံအဆောက်အဦ", "Infrastructure", "Noun", "교통과 기반 시설이 좋아졌어요."],
        ["상권", "စီးပွားရေးရပ်ကွက်", "Commercial district", "Noun", "상권이 활기를 띠고 있어요."],
        ["전통 시장", "ရိုးရာဈေး", "Traditional market", "Noun", "전통 시장이 현대화됐어요."],
        ["한옥", "ကိုရီးယားရိုးရာအိမ်", "Hanok", "Noun", "한옥에 대한 기사를 읽었어요."],
        ["골목", "လမ်းကြား", "Alley", "Noun", "예쁜 골목길이 생겼어요."],
        ["자연환경", "သဘာဝပတ်ဝန်းကျင်", "Natural environment", "Noun", "자연환경을 보존해야 해요."],
        ["생태", "ဂေဟစနစ်", "Ecology", "Noun", "생태 공원이 조성됐어요."],
        ["줄어들다", "လျော့နည်းသွားသည်", "To decrease", "Action Verb", "논밭이 많이 줄어들었어요."],
        ["늘어나다", "တိုးပွားလာသည်", "To increase", "Action Verb", "관광객이 크게 늘어났어요."],
        ["사라지다", "ပျောက်ကွယ်သွားသည်", "To disappear", "Action Verb", "옛날 가게들이 사라졌어요."],
        ["들어서다", "တည်ဆောက်ပေါ်ထွက်လာသည်", "To be built / rise", "Action Verb", "큰 아파트 단지가 들어섰어요."],
        ["탈바꿈하다", "အသွင်ပြောင်းလဲသည်", "To transform", "Action Verb", "폐가가 카페로 탈바꿈했어요."],
        ["보존하다", "ထိန်းသိမ်းစောင့်ရှောက်သည်", "To preserve", "Action Verb", "문화유산을 잘 보존해야 해요."],
        ["유지하다", "ထိန်းသိမ်းသည်", "To maintain", "Action Verb", "조용한 분위기를 유지해요."],
        ["쇠퇴하다", "ဆုတ်ယုတ်သည်", "To decline", "Action Verb", "한때 번화했던 거리가 쇠퇴했어요."],
        ["활기차다", "တက်ကြွသွက်လက်သည်", "To be lively", "Quality Verb", "주말마다 거리가 활기차요."],
        ["한적하다", "ငြိမ်သက်အေးချမ်းသည်", "To be quiet / secluded", "Quality Verb", "시골길이 한적해서 좋아요."],
        ["현대적이다", "ခေတ်မီသည်", "To be modern", "Quality Verb", "건물이 현대적으로 바뀌었어요."],
        ["낙후되다", "ခေတ်နောက်ကျသည်", "To be underdeveloped", "Quality Verb", "시설이 낙후된 곳도 있어요."],
        ["장단점", "အားသာချက်နှင့်အားနည်းချက်", "Pros and cons", "Noun", "장단점을 비교해 봤어요."],
        ["주말 농장", "စနေ/တနင်္ဂနွေစိုက်ခင်း", "Weekend farm", "Noun", "주말 농장에서 채소를 키워요."],
        ["귀농", "ကျေးလက်သို့ပြန်လည်စိုက်ပျိုးနေထိုင်ခြင်း", "Returning to farming", "Noun", "귀농하는 청년들이 늘고 있어요."],
        ["추억", "အမှတ်တရ", "Memory", "Noun", "어릴 적 추억이 떠올라요."],
        ["당시", "ထိုအချိန်က", "At that time", "Noun", "당시에는 길이 좁았어요."],
        ["예전보다", "အရင်ကထက်", "Than before", "Adverb", "예전보다 훨씬 깨끗해졌어요."],
        ["몰라보게", "မမှတ်မိနိုင်လောက်အောင်", "Beyond recognition", "Adverb", "고향이 몰라보게 변했어요."],
        ["여전히", "ယခုတိုင်/ဆဲ", "Still", "Adverb", "인정은 여전히 따뜻해요."]
    ],

    // ========================================
    // 3B - UNIT 15
    // 건강한 몸과 마음 (Healthy Body & Mind)
    // ========================================

    "3B-15": [
        ["몸 상태", "ကိုယ်ခန္ဓာအခြေအနေ", "Physical condition", "Noun", "오늘 몸 상태가 어때요?"],
        ["정신 건강", "စိတ်ကျန်းမာရေး", "Mental health", "Noun", "정신 건강도 잘 관리해야 해요."],
        ["스트레스", "စိတ်ဖိစီးမှု", "Stress", "Noun", "스트레스 테스트 글을 읽었어요."],
        ["면역력", "ကိုယ်ခံအား", "Immunity", "Noun", "면역력을 높이는 음식을 먹어요."],
        ["체력", "ခန္ဓာကိုယ်ကြံ့ခိုင်မှု", "Stamina", "Noun", "체력이 떨어져서 피곤해요."],
        ["피로", "ပင်ပန်းနွမ်းနယ်မှု", "Fatigue", "Noun", "누적된 피로를 풀어야 해요."],
        ["불면증", "အိပ်မပျော်ခြင်း", "Insomnia", "Noun", "불면증 때문에 잠을 못 자요."],
        ["우울감", "စိတ်ဓာတ်ကျခြင်း", "Depression / Low mood", "Noun", "계절이 바뀌면 우울감이 와요."],
        ["불안감", "စိုးရိမ်ပူပန်မှု", "Anxiety", "Noun", "불안감을 줄이는 호흡을 해요."],
        ["소화 불량", "အစာမကြေခြင်း", "Indigestion", "Noun", "과식해서 소화 불량이 생겼어요."],
        ["근육통", "ကြွက်သားနာကျင်ခြင်း", "Muscle ache", "Noun", "운동 후에 근육통이 왔어요."],
        ["영양제", "အားဆေး", "Nutritional supplement", "Noun", "비타민 영양제를 챙겨 먹어요."],
        ["수면", "အိပ်စက်ခြင်း", "Sleep", "Noun", "충분한 수면이 중요해요."],
        ["명상", "တရားထိုင်ခြင်း", "Meditation", "Noun", "매일 10분 명상을 해요."],
        ["회복하다", "ပြန်လည်ကောင်းမွန်လာသည်", "To recover", "Action Verb", "컨디션이 빠르게 회복됐어요."],
        ["악화되다", "ပိုမိုဆိုးရွားလာသည်", "To worsen", "Action Verb", "쉬지 않으면 증상이 악화돼요."],
        ["예방하다", "ကြိုတင်ကာကွယ်သည်", "To prevent", "Action Verb", "질병을 예방하는 습관을 들여요."],
        ["관리하다", "ထိန်းသိမ်းစီမံသည်", "To manage / care for", "Action Verb", "건강을 꾸준히 관리해요."],
        ["풀다", "ဖြေလျှော့သည်", "To relieve / release", "Action Verb", "산책하면서 스트레스를 풀어요."],
        ["쌓이다", "စုပုံလာသည်", "To accumulate", "Action Verb", "피로가 쌓이지 않게 조심하세요."],
        ["견디다", "ခံနိုင်ရည်ရှိသည်/သည်းခံသည်", "To endure", "Action Verb", "힘든 시기를 잘 견뎠어요."],
        ["상담하다", "တိုင်ပင်ဆွေးနွေးသည်", "To consult", "Action Verb", "전문가와 상담을 받았어요."],
        ["진단하다", "ရောဂါရှာဖွေသည်", "To diagnose", "Action Verb", "정확하게 진단을 내렸어요."],
        ["처방하다", "ဆေးညွှန်းရေးသည်", "To prescribe", "Action Verb", "의사가 약을 처방해 줬어요."],
        ["단련하다", "လေ့ကျင့်သန်မာစေသည်", "To train / toughen", "Action Verb", "체력을 단련하고 있어요."],
        ["튼튼하다", "ကြံ့ခိုင်သန်မာသည်", "To be strong / sturdy", "Quality Verb", "튼튼한 몸을 만들어요."],
        ["개운하다", "လန်းဆန်းပေါ့ပါးသည်", "To feel refreshed", "Quality Verb", "샤워하고 나니 개운해요."],
        ["나른하다", "ပျင်းရိလေးလံသည်", "To feel drowsy / sluggish", "Quality Verb", "봄에는 몸이 나른해져요."],
        ["예민하다", "ထိခိုက်လွယ်/အာရုံစူးရှလွယ်သည်", "To be sensitive", "Quality Verb", "피곤하면 신경이 예민해져요."],
        ["무기력하다", "အားအင်ကုန်ခန်း/စိတ်မပါသည်", "To be lethargic", "Quality Verb", "무기력할 때 햇볕을 쬐어요."],
        ["활력", "တက်ကြွမှု", "Vitality", "Noun", "일상에 활력을 불어넣어요."],
        ["비법", "လျှို့ဝှက်နည်းလမ်း", "Secret method", "Noun", "자기만 아는 건강 비법이 있어요."],
        ["식단", "အစားအသောက်အစီအစဉ်", "Diet / Meal plan", "Noun", "균형 잡힌 식단을 유지해요."],
        ["수분", "ရေဓာတ်", "Moisture / Hydration", "Noun", "수분 섭취를 충분히 하세요."],
        ["검진", "ကျန်းမာရေးစစ်ဆေးမှု", "Checkup", "Noun", "정기 건강 검진을 받아요."],
        ["복용하다", "ဆေးသောက်သည်", "To take (medication)", "Action Verb", "식후에 약을 복용하세요."],
        ["조심하다", "ဂရုစိုက်သည်", "To be careful", "Action Verb", "감기 걸리지 않게 조심하세요."],
        ["푹", "ကောင်းကောင်း/နှစ်နှစ်ခြိုက်ခြိုက်", "Deeply / Well", "Adverb", "오늘은 푹 주무세요."],
        ["제때", "အချိန်မှန်", "On time", "Adverb", "밥을 제때 챙겨 먹어요."],
        ["되도록", "တတ်နိုင်သမျှ", "As much as possible", "Adverb", "되도록 일찍 자려고 해요."]
    ],

    // ========================================
    // 3B - UNIT 16
    // 일과 직업 (Work & Occupations)
    // ========================================

    "3B-16": [
        ["아르바이트", "အချိန်ပိုင်းအလုပ်", "Part-time job", "Noun", "카페에서 아르바이트를 했어요."],
        ["구직 활동", "အလုပ်ရှာဖွေမှု", "Job hunting", "Noun", "구직 사이트에서 정보를 찾아요."],
        ["근무 조건", "အလုပ်လုပ်ကိုင်မှုအခြေအနေ", "Working conditions", "Noun", "근무 조건과 업무를 확인했어요."],
        ["취업 박람회", "အလုပ်အကိုင်ပြပွဲ", "Job / Career fair", "Noun", "취업 박람회에 참가할 거예요."],
        ["채용", "ခန့်အပ်ခြင်း", "Hiring / Recruitment", "Noun", "신입 사원 모집 공고를 읽었어요."],
        ["공고", "ကြေညာချက်", "Notice / Announcement", "Noun", "채용 공고를 꼼꼼히 봤어요."],
        ["이력서", "ကိုယ်ရေးရာဇဝင် (CV)", "Resume", "Noun", "이력서를 작성해서 제출했어요."],
        ["자기소개서", "မိတ်ဆက်စာ", "Cover letter", "Noun", "자기소개서를 수정했어요."],
        ["면접", "အင်တာဗျူး", "Interview", "Noun", "내일 면접이 있어요."],
        ["합격", "အောင်မြင်ခြင်း/ရွေးချယ်ခံရခြင်း", "Acceptance / Passing", "Noun", "최종 합격을 축하해요."],
        ["업무", "လုပ်ငန်းတာဝန်", "Duties / Work", "Noun", "담당 업무를 파악했어요."],
        ["급여", "လစာ/လုပ်အားခ", "Salary / Wages", "Noun", "급여 조건을 협의했어요."],
        ["시급", "တစ်နာရီလုပ်အားခ", "Hourly wage", "Noun", "시급이 얼마인지 물어봤어요."],
        ["복지", "သက်သာချောင်ချိရေး", "Welfare / Benefits", "Noun", "복지 제도가 좋은 회사예요."],
        ["출퇴근", "ရုံးတက်ရုံးဆင်း", "Commuting", "Noun", "출퇴근 시간이 짧아서 좋아요."],
        ["야근", "ညဆိုင်းအလုပ်", "Overtime work", "Noun", "이번 주는 야근이 많아요."],
        ["휴가", "ခွင့်ရက်", "Vacation / Leave", "Noun", "연차 휴가를 썼어요."],
        ["동료", "လုပ်ဖော်ကိုင်ဖက်", "Colleague", "Noun", "직장 동료에게 이메일을 보냈어요."],
        ["상사", "အထက်လူကြီး", "Superior / Boss", "Noun", "상사께 보고를 드렸어요."],
        ["회식", "ရုံး/အဖွဲ့လိုက်ညစာစားပွဲ", "Company dinner", "Noun", "직장인의 회식 문화를 배웠어요."],
        ["지원하다", "လျှောက်ထားသည်", "To apply", "Action Verb", "그 회사에 지원했어요."],
        ["모집하다", "ခေါ်ယူသည်", "To recruit", "Action Verb", "신입 사원을 모집합니다."],
        ["면접을 보다", "အင်တာဗျူးဖြေသည်", "To have an interview", "Action Verb", "긴장했지만 면접을 잘 봤어요."],
        ["출근하다", "ရုံးတက်သည်", "To go to work", "Action Verb", "9시까지 출근해요."],
        ["퇴근하다", "ရုံးဆင်းသည်", "To leave work", "Action Verb", "칼퇴근을 했어요."],
        ["이직하다", "အလုပ်ပြောင်းသည်", "To change jobs", "Action Verb", "더 좋은 조건으로 이직했어요."],
        ["퇴사하다", "အလုပ်ထွက်သည်", "To resign", "Action Verb", "개인 사정으로 퇴사했어요."],
        ["승진하다", "ရာထူးတိုးသည်", "To be promoted", "Action Verb", "과장으로 승진했어요."],
        ["파견되다", "စေလွှတ်ခံရသည်", "To be dispatched", "Action Verb", "지점으로 파견됐어요."],
        ["협력하다", "ပူးပေါင်းဆောင်ရွက်သည်", "To cooperate", "Action Verb", "팀원들과 협력해서 일해요."],
        ["보람되다", "အကျိုးရှိ/ကျေနပ်ဖွယ်ဖြစ်သည်", "To be rewarding", "Quality Verb", "보람된 일이었어요."],
        ["까다롭다", "ခက်ခဲ/ရှုပ်ထွေးသည်", "To be demanding", "Quality Verb", "조건이 조금 까다로워요."],
        ["안정적이다", "တည်ငြိမ်သည်", "To be stable", "Quality Verb", "안정적인 직장을 원해요."],
        ["유연하다", "ပြောင်းလွယ်ပြင်လွယ်ရှိသည်", "To be flexible", "Quality Verb", "근무 시간이 유연해요."],
        ["경력", "လုပ်ငန်းအတွေ့အကြုံ", "Career / Experience", "Noun", "경력직을 뽑는 공고예요."],
        ["직무", "ရာထူး/လုပ်ငန်းကဏ္ဍ", "Job role", "Noun", "직무 설명을 읽었어요."],
        ["연봉", "နှစ်စဉ်လစာ", "Annual salary", "Noun", "연봉 협상을 했어요."],
        ["성실히", "ရိုးသားကြိုးစားစွာ", "Diligently", "Adverb", "성실히 근무했어요."],
        ["적극적으로", "တက်တက်ကြွကြွ", "Actively", "Adverb", "적극적으로 참여했어요."],
        ["무난히", "ချောချောမွေ့မွေ့", "Smoothly / Adequately", "Adverb", "면접을 무난히 통과했어요."]
    ],

    // ========================================
    // 3B - UNIT 17
    // 특별한 날 (Special Days)
    // ========================================

    "3B-17": [
        ["기념일", "နှစ်ပတ်လည်နေ့", "Anniversary", "Noun", "기념일 행사를 계획했어요."],
        ["추억", "အမှတ်တရ", "Memory", "Noun", "잊지 못할 기억이 됐어요."],
        ["한글날", "ဟန်ဂူလ်နေ့", "Hangeul Day", "Noun", "한글날에 대한 설명문을 읽었어요."],
        ["축하 메시지", "ဂုဏ်ပြုစာ", "Congratulatory message", "Noun", "결혼 축하 메시지를 보냈어요."],
        ["감사 카드", "ကျေးဇူးတင်ကတ်", "Thank-you card", "Noun", "감사 카드를 정성껏 썼어요."],
        ["생일", "မွေးနေ့", "Birthday", "Noun", "친구 생일 파티를 준비해요."],
        ["결혼기념일", "မင်္ဂလာနှစ်ပတ်လည်နေ့", "Wedding anniversary", "Noun", "부모님 결혼기념일 선물을 샀어요."],
        ["창립기념일", "တည်ထောင်သည့်နေ့", "Founding anniversary", "Noun", "회사 창립기념일이라 쉬어요."],
        ["졸업식", "ဘွဲ့နှင်းသဘင်", "Graduation ceremony", "Noun", "졸업식에 꽃다발을 들고 갔어요."],
        ["입학식", "ကျောင်းဖွင့်ပွဲ", "Entrance ceremony", "Noun", "입학식 사진을 찍었어요."],
        ["명절", "ပွဲတော်နေ့", "Traditional holiday", "Noun", "명절에 가족이 모였어요."],
        ["어버이날", "မိဘများနေ့", "Parents' Day", "Noun", "어버이날에 카네이션을 드렸어요."],
        ["스승의 날", "ဆရာများနေ့", "Teachers' Day", "Noun", "스승의 날에 감사 이메일을 썼어요."],
        ["어린이날", "ကလေးများနေ့", "Children's Day", "Noun", "어린이날에 놀이공원에 갔어요."],
        ["광복절", "လွတ်လပ်ရေးနေ့", "Liberation Day", "Noun", "광복절의 의미를 되새겼어요."],
        ["대회", "ပြိုင်ပွဲ", "Contest / Tournament", "Noun", "대회 참가에 대해 이야기했어요."],
        ["참가하다", "ပါဝင်ယှဉ်ပြိုင်သည်", "To participate", "Action Verb", "말하기 대회에 참가했어요."],
        ["기획하다", "စီမံရေးဆွဲသည်", "To plan / organize", "Action Verb", "이벤트를 기획하고 있어요."],
        ["기념하다", "အထိမ်းအမှတ်ပြုသည်", "To commemorate", "Action Verb", "그날을 특별히 기념했어요."],
        ["축하하다", "ဂုဏ်ပြုသည်", "To congratulate", "Action Verb", "결혼을 진심으로 축하해요."],
        ["감사하다", "ကျေးဇူးတင်သည်", "To thank", "Action Verb", "도움을 주셔서 감사해요."],
        ["전달하다", "ပေးပို့သည်", "To convey / deliver", "Action Verb", "마음을 담아 선물을 전달했어요."],
        ["마련하다", "ပြင်ဆင်စီစဉ်သည်", "To prepare / arrange", "Action Verb", "작은 자리를 마련했어요."],
        ["초대하다", "ဖိတ်ခေါ်သည်", "To invite", "Action Verb", "지인들을 초대했어요."],
        ["장식하다", "အလှဆင်သည်", "To decorate", "Action Verb", "꽃으로 행사장을 장식했어요."],
        ["남기다", "ချန်ထားသည်", "To leave (a record)", "Action Verb", "소중한 기록을 남겼어요."],
        ["회상하다", "ပြန်လည်အောက်မေ့သည်", "To recall / reminisce", "Action Verb", "그때를 회상해 봤어요."],
        ["감동받다", "စိတ်လှုပ်ရှားခံစားရသည်", "To be moved", "Action Verb", "편지를 읽고 크게 감동받았어요."],
        ["정성", "စေတနာ/ကြိုးပမ်းမှု", "Sincerity / Devotion", "Noun", "정성을 다해 준비했어요."],
        ["의미", "အဓိပ္ပာယ်", "Meaning", "Noun", "의미 있는 하루였어요."],
        ["꽃다발", "ပန်းစည်း", "Bouquet", "Noun", "꽃다발을 선물했어요."],
        ["현수막", "ဗီနိုင်း/ဆိုင်းဘုတ်", "Banner", "Noun", "환영 현수막을 걸었어요."],
        ["교내 방송", "ကျောင်းတွင်းအသံလွှင့်မှု", "School broadcast", "Noun", "교내 방송으로 소식을 들었어요."],
        ["특별하다", "ထူးခြားသည်", "To be special", "Quality Verb", "정말 특별한 날이었어요."],
        ["감격스럽다", "စိတ်လှုပ်ရှားဝမ်းမြောက်သည်", "To be deeply moved", "Quality Verb", "감격스러운 순간이었어요."],
        ["뿌듯하다", "ကျေနပ်ပီတိဖြစ်သည်", "To feel proud", "Quality Verb", "행사를 잘 마쳐서 뿌듯해요."],
        ["소중하다", "တန်ဖိုးထားဖွယ်ကောင်းသည်", "To be precious", "Quality Verb", "소중한 기억으로 남았어요."],
        ["정성껏", "စေတနာအပြည့်နဲ့", "Sincerely / Carefully", "Adverb", "정성껏 편지를 썼어요."],
        ["뜻깊게", "အဓိပ္ပာယ်ရှိရှိ", "Meaningfully", "Adverb", "뜻깊게 보냈어요."],
        ["오래도록", "ကြာရှည်စွာ", "For a long time", "Adverb", "오래도록 기억될 거예요."]
    ],

    // ========================================
    // 3B - UNIT 18
    // 연극 (Play)
    // ========================================

    "3B-18": [
        ["연극", "ပြဇာတ်", "Play / Theater", "Noun", "연극 ‘흥부와 놀부’를 봤어요."],
        ["대본", "ပြဇာတ်ညွှန်း", "Script", "Noun", "대본의 한 장면을 읽었어요."],
        ["장면", "မြင်ကွင်း", "Scene", "Noun", "가장 인상 깊은 장면이었어요."],
        ["결말", "ဇာတ်သိမ်း", "Ending", "Noun", "결말을 상상해서 썼어요."],
        ["등장인물", "ဇာတ်ကောင်များ", "Characters", "Noun", "등장인물의 성격이 뚜렷해요."],
        ["배우", "သရုပ်ဆောင်", "Actor / Actress", "Noun", "배우들의 연기가 훌륭했어요."],
        ["연출", "ဒါရိုက်တာပိုင်း/တင်ဆက်မှု", "Direction", "Noun", "연출이 참신했어요."],
        ["무대", "စင်မြင့်", "Stage", "Noun", "무대 배경이 예뻤어요."],
        ["소품", "ပြဇာတ်အသုံးအဆောင်", "Props", "Noun", "소품을 직접 만들었어요."],
        ["의상", "ဝတ်စုံ", "Costume", "Noun", "전통 의상을 입었어요."],
        ["조명", "မီးရောင်", "Lighting", "Noun", "조명이 분위기를 살렸어요."],
        ["음향", "အသံစနစ်", "Sound effects", "Noun", "음향 효과가 실감 났어요."],
        ["관객", "ပရိသတ်", "Audience", "Noun", "관객들의 반응이 뜨거웠어요."],
        ["박수", "လက်ခုပ်", "Applause", "Noun", "막이 내리자 박수가 터졌어요."],
        ["제비", "ပျံလွှားငှက်", "Swallow (bird)", "Noun", "제비가 박씨를 물어 왔어요."],
        ["박", "ဘူးသီး/ဘူးပင်", "Gourd", "Noun", "큰 박이 열렸어요."],
        ["욕심", "လောဘ", "Greed", "Noun", "욕심이 지나치면 화를 불러요."],
        ["마음씨", "စိတ်သဘောထား", "Heart / Disposition", "Noun", "흥부는 마음씨가 착해요."],
        ["배역", "ဇာတ်ကောင်နေရာ", "Role", "Noun", "주인공 배역을 맡았어요."],
        ["리허설", "ကြိုတင်လေ့ကျင့်မှု", "Rehearsal", "Noun", "공연 전에 리허설을 했어요."],
        ["연기하다", "သရုပ်ဆောင်သည်", "To act", "Action Verb", "감정을 살려서 연기했어요."],
        ["강조하다", "အလေးပေးပြောသည်", "To emphasize", "Action Verb", "자신이 한 말을 강조했어요."],
        ["상상하다", "စိတ်ကူးယဉ်သည်", "To imagine", "Action Verb", "결말을 상상해 봤어요."],
        ["완성하다", "ပြီးပြည့်စုံအောင်လုပ်သည်", "To complete", "Action Verb", "이야기를 끝까지 완성했어요."],
        ["표현하다", "ဖော်ပြသည်", "To express", "Action Verb", "표정으로 감정을 표현해요."],
        ["몰입하다", "စူးစိုက်နစ်မြုပ်သည်", "To immerse oneself", "Action Verb", "연극에 완전히 몰입했어요."],
        ["쫓아내다", "နှင်ထုတ်သည်", "To drive out / expel", "Action Verb", "놀부가 동생을 쫓아냈어요."],
        ["보답하다", "ကျေးဇူးဆပ်သည်", "To repay", "Action Verb", "은혜에 보답했어요."],
        ["뉘우치다", "နောင်တရသည်", "To repent", "Action Verb", "잘못을 깨닫고 뉘우쳤어요."],
        ["갈등하다", "ပဋိပက္ခဖြစ်သည်", "To conflict", "Action Verb", "두 형제의 갈등이 그려졌어요."],
        ["인색하다", "ကပ်စေးနှဲသည်", "To be stingy", "Quality Verb", "놀부는 아주 인색했어요."],
        ["너그럽다", "စိတ်သဘောထားကြီးသည်", "To be generous", "Quality Verb", "너그러운 마음이 돋보였어요."],
        ["극적이다", "ပြဇာတ်ဆန်/ဆွဲဆောင်မှုရှိသည်", "To be dramatic", "Quality Verb", "전개가 극적이었어요."],
        ["생생하다", "ရှင်သန်ထင်ရှားသည်", "To be vivid", "Quality Verb", "묘사가 생생했어요."],
        ["어색하다", "တောင့်တင်း/မသဘာဝကျသည်", "To be awkward", "Quality Verb", "처음에는 대사가 어색했어요."],
        ["권선징악", "ကောင်းမှုပြုသူအကျိုးပေး/မကောင်းမှုပြုသူဒဏ်ခံရ", "Poetic justice", "Noun", "권선징악의 교훈이 있어요."],
        ["교훈", "သင်ခန်းစာ", "Moral / Lesson", "Noun", "깊은 교훈을 주는 작품이에요."],
        ["실감 나게", "လက်တွေ့ဆန်စွာ", "Vividly / Realistically", "Adverb", "실감 나게 읽었어요."],
        ["단번에", "တစ်ခါတည်းနဲ့", "At once", "Adverb", "관객의 시선을 단번에 사로잡았어요."],
        ["끝내", "နောက်ဆုံးမှာ", "In the end / Finally", "Adverb", "끝내 화해하고 말았어요."]
    ]


    };


    

function createVocabularyList(words) {

    if (!words || words.length === 0) {
        return "<p>Vocabulary will be added soon.</p>";
    }

    return `
        <div class="vocabulary-word-list">

            ${words.map((word, index) => {

                const korean = Array.isArray(word) ? word[0] : word.korean;
                const myanmar = Array.isArray(word) ? word[1] : word.myanmar;
                const english = Array.isArray(word) ? word[2] : word.english;
                const partOfSpeech = Array.isArray(word) ? word[3] : word.partOfSpeech;
                const example = Array.isArray(word) ? word[4] : word.example;

                return `
                    <div class="vocabulary-word-item">

                        <button
                            type="button"
                            class="vocabulary-word-button"
                            aria-expanded="false"
                        >
                            <span class="vocabulary-word-number">
                                ${String(index + 1).padStart(2, "0")}
                            </span>

                            <span class="vocabulary-word-korean">
                                ${korean}
                            </span>
                        </button>

                        <div class="vocabulary-word-detail" hidden>

                            <div class="vocabulary-detail-row">
                                <span class="vocabulary-detail-label">
                                    MEANING (MYANMAR)
                                </span>
                                <p>${myanmar}</p>
                            </div>

                            <div class="vocabulary-detail-row">
                                <span class="vocabulary-detail-label">
                                    MEANING (ENGLISH)
                                </span>
                                <p>${english}</p>
                            </div>

                            <div class="vocabulary-detail-row">
                                <span class="vocabulary-detail-label">
                                    PART OF SPEECH
                                </span>
                                <p>${partOfSpeech}</p>
                            </div>

                            <div class="vocabulary-detail-row">
                                <span class="vocabulary-detail-label">
                                    EXAMPLE SENTENCE
                                </span>
                                <p class="vocabulary-example">
                                    ${example}
                                </p>
                            </div>

                        </div>

                    </div>
                `;

            }).join("")}

        </div>
    `;
}



   
    // ========================================
    // SHOW SELECTED LEVEL
    // ========================================

    function showLevel(level) {

        const unitTotal = ["1A", "1B"].includes(level) ? 8 : 9;

        
        // Starting unit numbers for each level
        const unitStartNumbers = {
            "1A": 1,
            "1B": 9,
            "2A": 1,
            "2B": 10,
            "3A": 1,
            "3B": 10,
            "4A": 1,
            "4B": 10,
            "5A": 1,
            "5B": 10,
            "6A": 1,
            "6B": 10
        };

        const startNumber = unitStartNumbers[level] || 1;

        selectedLevel.textContent = `Level ${level}`;

        unitCount.textContent =
            `${String(unitTotal).padStart(2, "0")} Units`;

        unitList.innerHTML = "";

        for (
            let i = startNumber;
            i < startNumber + unitTotal;
            i++
        ) {

            const unitNumber = String(i).padStart(2, "0");

            const unitName = unitNames[level]?.[i - startNumber] || "";

            const words = vocabularyData[`${level}-${i}`];

            const unitItem = document.createElement("div");



            // UNIT HTML

            unitItem.innerHTML = `

                <button
                    type="button"
                    class="themed-unit-button"
                    aria-expanded="false"
                >

                    <span class="themed-unit-number">
                        ${unitNumber}
                    </span>

                    <div class="themed-unit-info">
                        <h4>Unit ${unitNumber}</h4>
                        <p>${unitName || "Vocabulary Collection"}</p>
                    </div>

                    <span class="themed-unit-label">
                        ${unitName || `UNIT ${unitNumber}`}
                    </span>

                </button>

                <div class="themed-vocabulary-panel" hidden>
                    ${createVocabularyList(words)}
                </div>

            `;


            // ========================================
            // UNIT ACCORDION
            // ========================================

            const unitButton =
                unitItem.querySelector(".themed-unit-button");

            const vocabularyPanel =
                unitItem.querySelector(".themed-vocabulary-panel");


            unitButton.addEventListener("click", () => {

                const isOpen =
                    unitButton.getAttribute("aria-expanded") === "true";


                // Close all Units

                unitList.querySelectorAll(".themed-unit-button")
                    .forEach(button => {
                        button.setAttribute("aria-expanded", "false");
                    });

                unitList.querySelectorAll(".themed-vocabulary-panel")
                    .forEach(panel => {
                        panel.hidden = true;
                    });


                // Open selected Unit

                if (!isOpen) {

                    unitButton.setAttribute("aria-expanded", "true");

                    vocabularyPanel.hidden = false;

                }

            });


            // ========================================
            // WORD ACCORDION
            // ========================================

            unitItem.querySelectorAll(".vocabulary-word-button")
                .forEach(wordButton => {

                    wordButton.addEventListener("click", () => {

                        const isOpen =
                            wordButton.getAttribute("aria-expanded") === "true";

                        const wordItem =
                            wordButton.closest(".vocabulary-word-item");

                        const detail =
                            wordItem.querySelector(".vocabulary-word-detail");


                        // Close other words in this Unit

                        unitItem.querySelectorAll(".vocabulary-word-button")
                            .forEach(button => {
                                button.setAttribute("aria-expanded", "false");
                            });

                        unitItem.querySelectorAll(".vocabulary-word-detail")
                            .forEach(panel => {
                                panel.hidden = true;
                            });


                        // Open selected word

                        if (!isOpen) {

                            wordButton.setAttribute("aria-expanded", "true");

                            detail.hidden = false;

                        }

                    });

                });


            unitList.appendChild(unitItem);

        }

    }



    // ========================================
    // LEVEL TAB EVENTS
    // ========================================

    levelTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            levelTabs.forEach(item => {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            showLevel(tab.dataset.level);

        });

    });


    // ========================================
    // INITIAL LEVEL
    // ========================================

    showLevel("1A");

});
