export type ExerciseCase = {
  name: string;
  expression: string;
  expected: string | number | boolean | string[] | number[];
};

export type Exercise = {
  id: string;
  lessonId: string;
  lessonTitle: string;
  examNumber: 1 | 2 | 3;
  title: string;
  concept: string;
  level: "آسان" | "متوسط" | "پروژه";
  prompt: string;
  starterCode: string;
  hint: string;
  cases: ExerciseCase[];
  mode?: "python" | "terminal";
  commands?: string[];
};

export const RESULT_MARKER = "__CODEK_RESULTS__";

const lessons = {
  welcome: "پایتون و اولین برنامه",
  variables: "متغیرها و انواع داده",
  strings: "رشته‌ها و f-string",
  conditions: "شرط‌ها و منطق برنامه",
  loops: "حلقه‌های for و while",
  lists: "لیست، Tuple و Slicing",
  dictionaries: "Dictionary و Set",
  functions: "توابع و return",
  comprehension: "List Comprehension و lambda",
  git: "ترمینال و پنج دستور Git",
} as const;

export const phaseOneExercises: Exercise[] = [
  // درس ۱ — سه آزمون
  {
    id: "welcome-1",
    lessonId: "welcome",
    lessonTitle: lessons.welcome,
    examNumber: 1,
    title: "کارت معرفی",
    concept: "متغیرها و print",
    level: "آسان",
    prompt: "دو متغیر بساز: name برابر Codek و message برابر Hello, Codek!؛ بعد message را با print نمایش بده.",
    starterCode: '# مقدارها را کامل کن\nname = ""\nmessage = ""\n\nprint(message)',
    hint: "متن باید داخل نقل‌قول باشد. برای این تمرین لازم نیست از f-string استفاده کنی؛ message دقیقاً همان متنی است که باید چاپ شود.",
    cases: [
      { name: "نام درست ذخیره شده باشد", expression: "name", expected: "Codek" },
      { name: "پیام درست ساخته شده باشد", expression: "message", expected: "Hello, Codek!" },
    ],
  },
  {
    id: "welcome-2",
    lessonId: "welcome",
    lessonTitle: lessons.welcome,
    examNumber: 2,
    title: "متن یا محاسبه؟",
    concept: "تفاوت رشته و عبارت",
    level: "آسان",
    prompt: "result را برابر حاصل 7 * 6 قرار بده و text را برابر متن 7 * 6. بعد هر دو را در دو خط جدا چاپ کن.",
    starterCode: "result = 0\ntext = \"\"\n\nprint(result)\nprint(text)",
    hint: "برای محاسبه نقل‌قول نگذار تا حاصل ضرب ساخته شود. برای نگه‌داشتن خود عبارت، آن را داخل نقل‌قول بنویس.",
    cases: [
      { name: "حاصل ضرب محاسبه شده باشد", expression: "result", expected: 42 },
      { name: "عبارت به شکل متن ذخیره شده باشد", expression: "text", expected: "7 * 6" },
    ],
  },
  {
    id: "welcome-3",
    lessonId: "welcome",
    lessonTitle: lessons.welcome,
    examNumber: 3,
    title: "برنامه‌ی سه‌مرحله‌ای",
    concept: "ترتیب اجرای دستورها",
    level: "آسان",
    prompt: "سه متغیر step_1 و step_2 و step_3 بساز و به ترتیب در آن‌ها بنویس Learn، Practice، Build. سپس هر سه را به ترتیب چاپ کن.",
    starterCode: 'step_1 = ""\nstep_2 = ""\nstep_3 = ""\n\n# سه متغیر را به ترتیب چاپ کن',
    hint: "سه print جدا بنویس. خروجی باید سه خط باشد: اول Learn، بعد Practice و در پایان Build.",
    cases: [
      { name: "مرحله‌ی اول", expression: "step_1", expected: "Learn" },
      { name: "مرحله‌ی دوم", expression: "step_2", expected: "Practice" },
      { name: "مرحله‌ی سوم", expression: "step_3", expected: "Build" },
    ],
  },

  // درس ۲ — سه آزمون
  {
    id: "variables-1",
    lessonId: "variables",
    lessonTitle: lessons.variables,
    examNumber: 1,
    title: "چهار نوع داده",
    concept: "int، float، str و bool",
    level: "آسان",
    prompt: "این چهار متغیر را بساز: name برابر Sara از نوع str، age برابر 17 از نوع int، height برابر 1.68 از نوع float و is_student برابر True.",
    starterCode: 'name = ""\nage = 0\nheight = 0.0\nis_student = False',
    hint: "عدد صحیح و اعشاری نقل‌قول ندارند. True و False هم با حرف بزرگ شروع می‌شوند و نقل‌قول نمی‌گیرند.",
    cases: [
      { name: "نام از نوع متن باشد", expression: "name", expected: "Sara" },
      { name: "سن عدد صحیح باشد", expression: "age", expected: 17 },
      { name: "قد عدد اعشاری باشد", expression: "height", expected: 1.68 },
      { name: "وضعیت دانش‌آموزی درست باشد", expression: "is_student", expected: true },
    ],
  },
  {
    id: "variables-2",
    lessonId: "variables",
    lessonTitle: lessons.variables,
    examNumber: 2,
    title: "به‌روزرسانی مقدار",
    concept: "انتساب دوباره",
    level: "آسان",
    prompt: "score را از 10 شروع کن و با یک انتساب تازه 5 واحد اضافه کن. سپس lives را از 3 به 2 برسان.",
    starterCode: "score = 10\nlives = 3\n\n# مقدارهای تازه را به متغیرها نسبت بده",
    hint: "مقدار قبلی را بخوان، محاسبه کن و دوباره به همان نام نسبت بده: score = score + 5.",
    cases: [
      { name: "امتیاز به 15 رسیده باشد", expression: "score", expected: 15 },
      { name: "یک جان کم شده باشد", expression: "lives", expected: 2 },
    ],
  },
  {
    id: "variables-3",
    lessonId: "variables",
    lessonTitle: lessons.variables,
    examNumber: 3,
    title: "تبدیل ورودی متنی",
    concept: "int و float",
    level: "متوسط",
    prompt: "age_text متن 17 را دارد. آن را به int تبدیل و در age ذخیره کن؛ سپس next_year_age را برابر age + 1 قرار بده. price_text را هم به float تبدیل کن.",
    starterCode: 'age_text = "17"\nprice_text = "12.5"\n\n# تبدیل‌ها را اینجا انجام بده',
    hint: "از int(age_text) و float(price_text) استفاده کن. بعد از تبدیل می‌توانی با age محاسبه انجام بدهی.",
    cases: [
      { name: "سن به عدد تبدیل شده باشد", expression: "age", expected: 17 },
      { name: "سن سال بعد محاسبه شده باشد", expression: "next_year_age", expected: 18 },
      { name: "قیمت به float تبدیل شده باشد", expression: "price", expected: 12.5 },
    ],
  },

  // درس ۳ — سه آزمون
  {
    id: "strings-1",
    lessonId: "strings",
    lessonTitle: lessons.strings,
    examNumber: 1,
    title: "شکار کاراکترها",
    concept: "اندیس و len",
    level: "آسان",
    prompt: "word برابر Python است. کاراکتر اول را در first، کاراکتر آخر را در last و تعداد کاراکترها را در length ذخیره کن.",
    starterCode: 'word = "Python"\n\n# از اندیس و len استفاده کن',
    hint: "اندیس اول 0 و اندیس آخر 1- است. برای تعداد کاراکترها len(word) را صدا بزن.",
    cases: [
      { name: "کاراکتر اول", expression: "first", expected: "P" },
      { name: "کاراکتر آخر", expression: "last", expected: "n" },
      { name: "طول رشته", expression: "length", expected: 6 },
    ],
  },
  {
    id: "strings-2",
    lessonId: "strings",
    lessonTitle: lessons.strings,
    examNumber: 2,
    title: "برش و پاک‌سازی",
    concept: "Slicing و متدهای رشته",
    level: "آسان",
    prompt: "از کلمه‌ی Programming سه حرف اول را در start و سه حرف آخر را در end ذخیره کن. سپس cleaned را برابر متن text بدون فاصله‌های ابتدا و انتها قرار بده.",
    starterCode: 'word = "Programming"\ntext = "  Python  "\n\n# برش‌ها و پاک‌سازی را انجام بده',
    hint: "word[:3] سه حرف اول و word[-3:] سه حرف آخر را می‌دهد. strip() فاصله‌های ابتدا و انتها را حذف می‌کند.",
    cases: [
      { name: "سه حرف اول", expression: "start", expected: "Pro" },
      { name: "سه حرف آخر", expression: "end", expected: "ing" },
      { name: "متن پاک‌سازی شده", expression: "cleaned", expected: "Python" },
    ],
  },
  {
    id: "strings-3",
    lessonId: "strings",
    lessonTitle: lessons.strings,
    examNumber: 3,
    title: "جمله‌ساز خودکار",
    concept: "f-string و محاسبه داخل {} ",
    level: "متوسط",
    prompt: "با name و age و f-string دو متغیر بساز: bio دقیقاً Sara is 17 years old. و next_year دقیقاً Next year: 18 باشد.",
    starterCode: 'name = "Sara"\nage = 17\n\n# دو f-string بنویس',
    hint: "حرف f را قبل از نقل‌قول بگذار. برای سن سال بعد می‌توانی داخل {} بنویسی age + 1.",
    cases: [
      { name: "معرفی کامل ساخته شده باشد", expression: "bio", expected: "Sara is 17 years old." },
      { name: "محاسبه داخل f-string انجام شده باشد", expression: "next_year", expected: "Next year: 18" },
    ],
  },

  // درس ۴ — سه آزمون
  {
    id: "conditions-1",
    lessonId: "conditions",
    lessonTitle: lessons.conditions,
    examNumber: 1,
    title: "مجوز شهربازی",
    concept: "مقایسه و return",
    level: "آسان",
    prompt: "تابع can_ride را کامل کن؛ اگر height بزرگ‌تر یا مساوی 140 بود True و در غیر این صورت False برگرداند.",
    starterCode: "def can_ride(height):\n    # شرط را اینجا بنویس\n    pass",
    hint: "می‌توانی مستقیم بنویسی return height >= 140؛ نتیجه‌ی این مقایسه خودش یک bool است.",
    cases: [
      { name: "قد 150 سانتی‌متر قبول است", expression: "can_ride(150)", expected: true },
      { name: "دقیقاً 140 سانتی‌متر قبول است", expression: "can_ride(140)", expected: true },
      { name: "قد 139 سانتی‌متر قبول نیست", expression: "can_ride(139)", expected: false },
    ],
  },
  {
    id: "conditions-2",
    lessonId: "conditions",
    lessonTitle: lessons.conditions,
    examNumber: 2,
    title: "کارنامه",
    concept: "if، elif و else",
    level: "متوسط",
    prompt: "تابع grade بنویس: نمره‌ی 90 یا بیشتر A، نمره‌ی 60 تا 89 حرف B و کمتر از 60 حرف C برگرداند.",
    starterCode: "def grade(score):\n    # زنجیره‌ی if / elif / else را کامل کن\n    pass",
    hint: "اول شرط نمره‌ی 90 و بعد 60 را بررسی کن. اگر هیچ‌کدام درست نبود، return \"C\" انجام بده.",
    cases: [
      { name: "نمره‌ی 95", expression: 'grade(95)', expected: "A" },
      { name: "نمره‌ی 75", expression: 'grade(75)', expected: "B" },
      { name: "نمره‌ی 40", expression: 'grade(40)', expected: "C" },
      { name: "مرز قبولی", expression: 'grade(60)', expected: "B" },
    ],
  },
  {
    id: "conditions-3",
    lessonId: "conditions",
    lessonTitle: lessons.conditions,
    examNumber: 3,
    title: "دروازه‌ی ورود",
    concept: "and و or",
    level: "متوسط",
    prompt: "تابع can_login بنویس. فقط اگر username برابر admin و password برابر 1234 باشد True برگرداند؛ در هر حالت دیگر False.",
    starterCode: "def can_login(username, password):\n    # دو شرط را ترکیب کن\n    pass",
    hint: "از == برای مقایسه استفاده کن. چون هر دو شرط باید درست باشند، آن‌ها را با and ترکیب کن.",
    cases: [
      { name: "اطلاعات کاملاً درست", expression: 'can_login("admin", "1234")', expected: true },
      { name: "رمز اشتباه", expression: 'can_login("admin", "0000")', expected: false },
      { name: "نام کاربری اشتباه", expression: 'can_login("sara", "1234")', expected: false },
    ],
  },

  // درس ۵ — سه آزمون
  {
    id: "loops-1",
    lessonId: "loops",
    lessonTitle: lessons.loops,
    examNumber: 1,
    title: "جمع اعداد",
    concept: "for و range",
    level: "آسان",
    prompt: "تابع sum_to را طوری بنویس که با حلقه‌ی for مجموع همه‌ی اعداد از 1 تا n را برگرداند.",
    starterCode: "def sum_to(n):\n    total = 0\n    # حلقه را اینجا بنویس\n\n    return total",
    hint: "از range(1, n + 1) استفاده کن و هر عدد را به total اضافه کن. حد پایانی range شامل نمی‌شود.",
    cases: [
      { name: "جمع 1 تا 5", expression: "sum_to(5)", expected: 15 },
      { name: "جمع 1 تا 10", expression: "sum_to(10)", expected: 55 },
      { name: "جمع فقط عدد 1", expression: "sum_to(1)", expected: 1 },
    ],
  },
  {
    id: "loops-2",
    lessonId: "loops",
    lessonTitle: lessons.loops,
    examNumber: 2,
    title: "شمارش زوج‌ها",
    concept: "حلقه و شمارنده",
    level: "متوسط",
    prompt: "تابع count_even را بنویس که روی لیست numbers حرکت کند و تعداد عددهای زوج را برگرداند.",
    starterCode: "def count_even(numbers):\n    count = 0\n    # با for و if شمارنده را زیاد کن\n\n    return count",
    hint: "عدد زوج با n % 2 == 0 شناخته می‌شود. هر بار شرط درست بود، count = count + 1 انجام بده.",
    cases: [
      { name: "دو عدد زوج", expression: "count_even([1, 2, 3, 4])", expected: 2 },
      { name: "همه زوج", expression: "count_even([2, 8, 10])", expected: 3 },
      { name: "لیست خالی", expression: "count_even([])", expected: 0 },
    ],
  },
  {
    id: "loops-3",
    lessonId: "loops",
    lessonTitle: lessons.loops,
    examNumber: 3,
    title: "ردکردن ضرب‌های ۳",
    concept: "continue و ساخت لیست",
    level: "متوسط",
    prompt: "تابع without_multiples_of_three را بنویس؛ عددهای 1 تا limit را در لیست بگذارد، اما مضرب‌های 3 را با continue رد کند.",
    starterCode: "def without_multiples_of_three(limit):\n    result = []\n    # با for و continue لیست را بساز\n\n    return result",
    hint: "در حلقه بنویس if number % 3 == 0: continue و بعد از آن number را append کن. range(1, limit + 1) را فراموش نکن.",
    cases: [
      { name: "عددهای 1 تا 10", expression: "without_multiples_of_three(10)", expected: [1, 2, 4, 5, 7, 8, 10] },
      { name: "عددهای 1 تا 5", expression: "without_multiples_of_three(5)", expected: [1, 2, 4, 5] },
      { name: "فقط عدد 1", expression: "without_multiples_of_three(1)", expected: [1] },
    ],
  },

  // درس ۶ — سه آزمون
  {
    id: "lists-1",
    lessonId: "lists",
    lessonTitle: lessons.lists,
    examNumber: 1,
    title: "لیست مهارت‌ها",
    concept: "append و تغییر عضو",
    level: "آسان",
    prompt: "به skills مقدار SQL را اضافه کن و عضو اول را از Python به Python 3 تغییر بده. سپس length را برابر تعداد اعضا قرار بده.",
    starterCode: 'skills = ["Python", "Git"]\n\n# لیست را تغییر بده و length را بساز',
    hint: "از skills.append(\"SQL\") و سپس skills[0] = \"Python 3\" استفاده کن. len(skills) تعداد اعضا را می‌دهد.",
    cases: [
      { name: "لیست نهایی درست باشد", expression: "skills", expected: ["Python 3", "Git", "SQL"] },
      { name: "تعداد اعضا درست باشد", expression: "length", expected: 3 },
    ],
  },
  {
    id: "lists-2",
    lessonId: "lists",
    lessonTitle: lessons.lists,
    examNumber: 2,
    title: "برش میانی",
    concept: "Slicing لیست",
    level: "آسان",
    prompt: "تابع middle را کامل کن تا با Slicing فقط سه عضو اندیس‌های 1، 2 و 3 را به شکل یک لیست تازه برگرداند.",
    starterCode: "def middle(items):\n    # برش را return کن\n    pass",
    hint: "الگوی items[1:4] از اندیس 1 شروع می‌شود و اندیس 4 را شامل نمی‌شود.",
    cases: [
      { name: "برش از لیست پنج‌عضوی", expression: "middle([10, 20, 30, 40, 50])", expected: [20, 30, 40] },
      { name: "برش از لیست رشته‌ها", expression: 'middle(["a", "b", "c", "d"])', expected: ["b", "c", "d"] },
      { name: "لیست کوتاه‌تر از محدوده", expression: "middle([1, 2])", expected: [2] },
    ],
  },
  {
    id: "lists-3",
    lessonId: "lists",
    lessonTitle: lessons.lists,
    examNumber: 3,
    title: "ویرایش سبد خرید",
    concept: "remove و تغییر با اندیس",
    level: "متوسط",
    prompt: "از items یک مقدار book حذف کن؛ بعد notebook را به انتها اضافه کن و در پایان عضو اندیس 1 را به pencil تغییر بده.",
    starterCode: 'items = ["pen", "book", "book"]\n\n# حذف، افزودن و تغییر را انجام بده',
    hint: "remove(\"book\") فقط اولین book را حذف می‌کند. بعد append و در پایان items[1] = \"pencil\" را انجام بده.",
    cases: [
      { name: "ترتیب نهایی سبد خرید", expression: "items", expected: ["pen", "pencil", "notebook"] },
      { name: "فقط سه عضو باقی بماند", expression: "len(items)", expected: 3 },
    ],
  },

  // درس ۷ — سه آزمون
  {
    id: "dictionaries-1",
    lessonId: "dictionaries",
    lessonTitle: lessons.dictionaries,
    examNumber: 1,
    title: "شناسنامه",
    concept: "کلید و مقدار",
    level: "آسان",
    prompt: "learner از قبل ساخته شده. مقدار name را در learner_name و مقدار age را در learner_age ذخیره کن؛ بعد سن learner را 18 کن.",
    starterCode: 'learner = {"name": "Sara", "age": 17}\n\n# با کلیدها بخوان و مقدار age را عوض کن',
    hint: "از learner[\"name\"] و learner[\"age\"] استفاده کن. برای تغییر سن بنویس learner[\"age\"] = 18.",
    cases: [
      { name: "نام درست خوانده شده باشد", expression: "learner_name", expected: "Sara" },
      { name: "سن اولیه درست خوانده شده باشد", expression: "learner_age", expected: 17 },
      { name: "سن در Dictionary به‌روز شده باشد", expression: 'learner["age"]', expected: 18 },
    ],
  },
  {
    id: "dictionaries-2",
    lessonId: "dictionaries",
    lessonTitle: lessons.dictionaries,
    examNumber: 2,
    title: "مقدار پیش‌فرض",
    concept: "get و افزودن کلید",
    level: "متوسط",
    prompt: "city را با get بخوان؛ اگر کلید وجود ندارد مقدار Unknown برگردد. بعد کلید city را با مقدار Berlin به learner اضافه کن و has_city را True قرار بده.",
    starterCode: 'learner = {"name": "Sara"}\n\n# get، افزودن کلید و ساخت has_city',
    hint: "اول learner.get(\"city\", \"Unknown\") را ذخیره کن؛ بعد learner[\"city\"] = \"Berlin\" و در پایان \"city\" in learner را در has_city بگذار.",
    cases: [
      { name: "مقدار پیش‌فرض گرفته شده باشد", expression: "city", expected: "Unknown" },
      { name: "شهر به Dictionary اضافه شده باشد", expression: 'learner["city"]', expected: "Berlin" },
      { name: "وجود کلید بررسی شده باشد", expression: "has_city", expected: true },
    ],
  },
  {
    id: "dictionaries-3",
    lessonId: "dictionaries",
    lessonTitle: lessons.dictionaries,
    examNumber: 3,
    title: "مهارت‌های یکتا",
    concept: "Set و حذف تکراری",
    level: "متوسط",
    prompt: "با set کردن skills یک مجموعه‌ی unique_skills بساز. سپس sorted_skills را برابر نسخه‌ی مرتب‌شده‌ی آن قرار بده تا ترتیب خروجی ثابت شود.",
    starterCode: 'skills = ["Python", "Git", "Python", "SQL", "Git"]\n\n# Set و نسخه‌ی مرتب‌شده را بساز',
    hint: "unique_skills = set(skills) تکراری‌ها را حذف می‌کند. sorted(unique_skills) یک لیست مرتب برمی‌گرداند.",
    cases: [
      { name: "تعداد مهارت‌های یکتا", expression: "len(unique_skills)", expected: 3 },
      { name: "مهارت‌ها مرتب و بدون تکرار باشند", expression: "sorted_skills", expected: ["Git", "Python", "SQL"] },
    ],
  },

  // درس ۸ — سه آزمون
  {
    id: "functions-1",
    lessonId: "functions",
    lessonTitle: lessons.functions,
    examNumber: 1,
    title: "تبدیل دما",
    concept: "تابع و return",
    level: "متوسط",
    prompt: "تابع celsius_to_fahrenheit را بنویس. فرمول: دمای سلسیوس × 9/5 + 32.",
    starterCode: "def celsius_to_fahrenheit(celsius):\n    # فرمول را اینجا بنویس و نتیجه را برگردان\n    pass",
    hint: "نتیجه را با return برگردان. برای صفر درجه باید عدد 32 به دست بیاید.",
    cases: [
      { name: "صفر سلسیوس", expression: "celsius_to_fahrenheit(0)", expected: 32 },
      { name: "صد سلسیوس", expression: "celsius_to_fahrenheit(100)", expected: 212 },
      { name: "دمای بدن", expression: "celsius_to_fahrenheit(37)", expected: 98.6 },
    ],
  },
  {
    id: "functions-2",
    lessonId: "functions",
    lessonTitle: lessons.functions,
    examNumber: 2,
    title: "سلام قابل تنظیم",
    concept: "پارامتر پیش‌فرض",
    level: "متوسط",
    prompt: "تابع greet را با پارامتر name و پارامتر greeting با مقدار پیش‌فرض Hello بنویس؛ خروجی دقیقاً Hello, Sara! باشد.",
    starterCode: "def greet(name, greeting=\"Hello\"):\n    # رشته‌ی خوش‌آمد را return کن\n    pass",
    hint: "از f-string استفاده کن: f\"{greeting}, {name}!\". لازم نیست خودت مقدار پیش‌فرض را دوباره بسازی.",
    cases: [
      { name: "استفاده از مقدار پیش‌فرض", expression: 'greet("Sara")', expected: "Hello, Sara!" },
      { name: "تغییر سلام", expression: 'greet("Ali", "Salam")', expected: "Salam, Ali!" },
    ],
  },
  {
    id: "functions-3",
    lessonId: "functions",
    lessonTitle: lessons.functions,
    examNumber: 3,
    title: "جمع ورودی‌های دلخواه",
    concept: "*args و حلقه",
    level: "متوسط",
    prompt: "تابع total را با *numbers بنویس تا هر تعداد عدد بگیرد، جمعشان را با حلقه حساب کند و برگرداند.",
    starterCode: "def total(*numbers):\n    result = 0\n    # روی numbers حلقه بزن و جمع را برگردان\n    pass",
    hint: "numbers داخل تابع مثل یک Tuple است. از for number in numbers استفاده و بعد result را return کن.",
    cases: [
      { name: "جمع سه عدد", expression: "total(2, 4, 6)", expected: 12 },
      { name: "جمع دو عدد", expression: "total(10, 5)", expected: 15 },
      { name: "بدون هیچ عددی", expression: "total()", expected: 0 },
    ],
  },

  // درس ۹ — سه آزمون
  {
    id: "comprehension-1",
    lessonId: "comprehension",
    lessonTitle: lessons.comprehension,
    examNumber: 1,
    title: "دو برابرها",
    concept: "الگوی Comprehension",
    level: "متوسط",
    prompt: "تابع double_numbers را با List Comprehension کامل کن تا لیست تازه‌ای از دو برابر عددها برگرداند.",
    starterCode: "def double_numbers(numbers):\n    # از List Comprehension استفاده کن\n    pass",
    hint: "الگو این است: [n * 2 for n in numbers]",
    cases: [
      { name: "دو برابر کردن سه عدد", expression: "double_numbers([1, 2, 3])", expected: [2, 4, 6] },
      { name: "کار با لیست خالی", expression: "double_numbers([])", expected: [] },
      { name: "کار با عدد منفی", expression: "double_numbers([-2, 0, 5])", expected: [-4, 0, 10] },
    ],
  },
  {
    id: "comprehension-2",
    lessonId: "comprehension",
    lessonTitle: lessons.comprehension,
    examNumber: 2,
    title: "فیلتر زوج‌ها",
    concept: "شرط داخل Comprehension",
    level: "متوسط",
    prompt: "تابع even_numbers را با List Comprehension بنویس تا فقط عددهای زوج را در لیست تازه نگه دارد.",
    starterCode: "def even_numbers(numbers):\n    # تبدیل و فیلتر را در یک عبارت بنویس\n    pass",
    hint: "اول n for n in numbers را بنویس و بعد شرط if n % 2 == 0 را به انتهای آن اضافه کن.",
    cases: [
      { name: "فیلتر لیست مخلوط", expression: "even_numbers([1, 2, 3, 4, 5, 6])", expected: [2, 4, 6] },
      { name: "همه فرد", expression: "even_numbers([1, 3, 5])", expected: [] },
      { name: "همه زوج", expression: "even_numbers([2, 8])", expected: [2, 8] },
    ],
  },
  {
    id: "comprehension-3",
    lessonId: "comprehension",
    lessonTitle: lessons.comprehension,
    examNumber: 3,
    title: "تمیزکردن نام‌ها",
    concept: "فراخوانی متد در Comprehension",
    level: "پروژه",
    prompt: "تابع clean_names را با List Comprehension بنویس؛ روی هر نام strip و سپس capitalize اجرا کن.",
    starterCode: "def clean_names(names):\n    # هر نام را پاک‌سازی و استاندارد کن\n    pass",
    hint: "عبارت تبدیل می‌شود name.strip().capitalize() و بخش for بعد از آن می‌آید: [name.strip().capitalize() for name in names]",
    cases: [
      { name: "سه نام مخلوط", expression: 'clean_names(["sara", "ALI", "Reza"])', expected: ["Sara", "Ali", "Reza"] },
      { name: "فاصله‌های اضافی", expression: 'clean_names(["  mina  "])', expected: ["Mina"] },
      { name: "لیست خالی", expression: "clean_names([])", expected: [] },
    ],
  },

  // درس ۱۰ — سه آزمون ترمینالی
  {
    id: "git-1",
    lessonId: "git",
    lessonTitle: lessons.git,
    examNumber: 1,
    title: "ساختن مخزن",
    concept: "pwd، ls و git init",
    level: "آسان",
    mode: "terminal",
    prompt: "در ترمینال سه دستور را به ترتیب بنویس: اول مسیر فعلی را ببین، بعد فهرست فایل‌ها را بگیر و در پایان Git را در پوشه فعال کن.",
    starterCode: "# سه دستور را به ترتیب، هر کدام در یک خط بنویس\n",
    hint: "دستورها به ترتیب pwd و ls و git init هستند. نیازی به علامت $ در ابتدای خط نیست.",
    commands: ["pwd", "ls", "git init"],
    cases: [
      { name: "مشاهده‌ی مسیر فعلی", expression: "", expected: "pwd" },
      { name: "دیدن فهرست فایل‌ها", expression: "", expected: "ls" },
      { name: "فعال‌سازی Git", expression: "", expected: "git init" },
    ],
  },
  {
    id: "git-2",
    lessonId: "git",
    lessonTitle: lessons.git,
    examNumber: 2,
    title: "اولین commit",
    concept: "git add و git commit",
    level: "متوسط",
    mode: "terminal",
    prompt: "فایل main.py را برای ثبت آماده کن، سپس آن را با پیام Add main.py در یک commit ثبت کن و در پایان وضعیت را بررسی کن.",
    starterCode: "# سه دستور را به ترتیب بنویس\n",
    hint: "اول git add main.py، بعد git commit -m \"Add main.py\" و در پایان git status.",
    commands: ["git add main.py", 'git commit -m "Add main.py"', "git status"],
    cases: [
      { name: "آماده‌سازی فایل", expression: "", expected: "git add main.py" },
      { name: "ساخت commit با پیام درست", expression: "", expected: 'git commit -m "Add main.py"' },
      { name: "بررسی وضعیت بعد از ثبت", expression: "", expected: "git status" },
    ],
  },
  {
    id: "git-3",
    lessonId: "git",
    lessonTitle: lessons.git,
    examNumber: 3,
    title: "ارسال به GitHub",
    concept: "remote، branch و push",
    level: "پروژه",
    mode: "terminal",
    prompt: "مخزن راه‌دور را با نام origin و نشانی https://github.com/sara/python-projects.git متصل کن؛ نام شاخه را main بگذار و سپس آن را به origin بفرست و upstream را تنظیم کن.",
    starterCode: "# سه دستور اتصال و ارسال را بنویس\n",
    hint: "دستورها: git remote add origin <URL>، بعد git branch -M main و در پایان git push -u origin main.",
    commands: [
      "git remote add origin https://github.com/sara/python-projects.git",
      "git branch -M main",
      "git push -u origin main",
    ],
    cases: [
      { name: "اتصال مخزن راه‌دور", expression: "", expected: "git remote add origin https://github.com/sara/python-projects.git" },
      { name: "نام‌گذاری شاخه‌ی اصلی", expression: "", expected: "git branch -M main" },
      { name: "ارسال و تنظیم upstream", expression: "", expected: "git push -u origin main" },
    ],
  },
];

export function buildTestCode(cases: ExerciseCase[]): string {
  const payload = JSON.stringify(JSON.stringify(cases));
  return `
import json as __codek_json
__codek_cases = __codek_json.loads(${payload})
__codek_results = []
for __codek_case in __codek_cases:
    try:
        __codek_actual = eval(__codek_case["expression"], globals())
        __codek_expected = __codek_case["expected"]
        __codek_results.append({
            "name": __codek_case["name"],
            "passed": __codek_actual == __codek_expected,
            "actual": str(__codek_actual),
            "expected": str(__codek_expected)
        })
    except Exception as __codek_error:
        __codek_results.append({
            "name": __codek_case["name"],
            "passed": False,
            "error": str(__codek_error)
        })
print("${RESULT_MARKER}" + __codek_json.dumps(__codek_results, ensure_ascii=False))
`;
}

export function checkTerminalCommands(code: string, commands: string[]): {
  passed: boolean;
  actual: string;
  expected: string;
}[] {
  const normalize = (value: string) => value.trim().replace(/\s+/g, " ");
  const lines = code
    .split("\n")
    .map(normalize)
    .filter((line) => line.length > 0 && !line.startsWith("#"));

  return commands.map((command, index) => ({
    passed: lines[index] === normalize(command),
    actual: lines[index] ?? "دستوری نوشته نشده",
    expected: command,
  }));
}
