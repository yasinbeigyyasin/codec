export type Lesson = {
  id: string;
  group: string;
  title: string;
  duration: string;
  summary: string;
  points: string[];
  code: string;
  exerciseId?: string;
};

export type ExerciseCase = {
  name: string;
  expression: string;
  expected: string | number | boolean | string[] | number[];
};

export type Exercise = {
  id: string;
  title: string;
  concept: string;
  level: "آسان" | "متوسط" | "پروژه";
  prompt: string;
  starterCode: string;
  hint: string;
  cases: ExerciseCase[];
};

export const RESULT_MARKER = "__CODEK_RESULTS__";

export const phaseOneLessons: Lesson[] = [
  {
    id: "welcome",
    group: "شروع ماجراجویی",
    title: "پایتون و اولین برنامه",
    duration: "۱۰ دقیقه",
    summary: "پایتون زبانی خوانا و همه‌کاره است. در این درس اولین خروجی‌ات را می‌گیری و می‌فهمی اجرای کد یعنی چه.",
    points: ["تابع print برای نمایش خروجی", "اجرای کد از بالا به پایین", "استفاده از Code Space بدون نصب پایتون"],
    code: 'print("Hello, Codek!")\nprint("I am learning Python")',
    exerciseId: "variables",
  },
  {
    id: "variables",
    group: "شروع ماجراجویی",
    title: "متغیرها و انواع داده",
    duration: "۱۵ دقیقه",
    summary: "متغیرها مثل جعبه‌هایی برای نگه‌داری اطلاعات‌اند. نوع داده مشخص می‌کند با آن اطلاعات چه کاری می‌توانی انجام بدهی.",
    points: ["int و float برای عدد", "str برای متن و bool برای درست/نادرست", "تبدیل نوع با int() و str()"],
    code: 'name = "Sara"\nage = 17\nheight = 1.70\nis_beginner = True\n\nprint(type(age))',
    exerciseId: "variables",
  },
  {
    id: "strings",
    group: "شروع ماجراجویی",
    title: "رشته‌ها و f-string",
    duration: "۱۵ دقیقه",
    summary: "با رشته‌ها کار کن، بخش‌هایی از متن را بردار و با f-string متغیرها را داخل جمله قرار بده.",
    points: ["متدها مثل upper و lower", "Slicing روی رشته", "قراردادن متغیر داخل f-string"],
    code: 'name = "Sara"\nage = 17\nmessage = f"Hello {name}! Next year: {age + 1}"\nprint(message)',
    exerciseId: "variables",
  },
  {
    id: "conditions",
    group: "تصمیم و تکرار",
    title: "شرط‌ها و منطق برنامه",
    duration: "۲۰ دقیقه",
    summary: "با if و else به برنامه یاد می‌دهی در شرایط مختلف تصمیم بگیرد؛ دقیقاً مثل قوانین یک بازی.",
    points: ["مقایسه با == و != و >=", "ترکیب شرط‌ها با and و or", "استفاده از elif برای چند حالت"],
    code: 'age = 17\n\nif age >= 18:\n    print("Adult")\nelif age >= 13:\n    print("Teenager")\nelse:\n    print("Child")',
    exerciseId: "can-ride",
  },
  {
    id: "loops",
    group: "تصمیم و تکرار",
    title: "حلقه‌های for و while",
    duration: "۲۵ دقیقه",
    summary: "حلقه‌ها کارهای تکراری را کوتاه می‌کنند. با range، break و continue جریان تکرار را کنترل می‌کنی.",
    points: ["تکرار روی range یا لیست", "توقف حلقه با break", "ردکردن یک مرحله با continue"],
    code: 'for number in range(1, 6):\n    if number == 4:\n        continue\n    print(number)',
    exerciseId: "sum-to",
  },
  {
    id: "lists",
    group: "داده‌ها و توابع",
    title: "لیست، Tuple و Slicing",
    duration: "۲۵ دقیقه",
    summary: "وقتی چند مقدار مرتبط داری، آن‌ها را در لیست نگه دار؛ بعد با اندیس و Slicing دقیقاً همان بخش لازم را بردار.",
    points: ["ساخت و تغییر لیست", "اندیس‌گذاری از صفر", "برش با list[start:stop]"],
    code: 'skills = ["Python", "Git", "SQL"]\nskills.append("FastAPI")\n\nprint(skills[0])\nprint(skills[1:3])',
    exerciseId: "double-numbers",
  },
  {
    id: "dictionaries",
    group: "داده‌ها و توابع",
    title: "Dictionary و Set",
    duration: "۲۵ دقیقه",
    summary: "دیکشنری اطلاعات را به شکل کلید و مقدار نگه می‌دارد و Set فقط مقادیر یکتا را حفظ می‌کند.",
    points: ["دسترسی با کلید به‌جای اندیس", "پیمایش با items()", "حذف تکراری‌ها با set"],
    code: 'learner = {"name": "Sara", "age": 17}\nlearner["city"] = "Berlin"\n\nfor key, value in learner.items():\n    print(key, value)',
    exerciseId: "double-numbers",
  },
  {
    id: "functions",
    group: "داده‌ها و توابع",
    title: "توابع و return",
    duration: "۳۰ دقیقه",
    summary: "تابع یک ماشین کوچک است: ورودی می‌گیرد، کاری انجام می‌دهد و نتیجه را برمی‌گرداند. کدت ماژولار و قابل استفاده‌ی مجدد می‌شود.",
    points: ["تعریف تابع با def", "پارامتر و مقدار بازگشتی", "آرگومان پیش‌فرض و lambda"],
    code: 'def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\n\nmessage = greet("Sara")\nprint(message)',
    exerciseId: "temperature",
  },
  {
    id: "comprehension",
    group: "داده‌ها و توابع",
    title: "List Comprehension",
    duration: "۲۰ دقیقه",
    summary: "برای ساخت لیست‌های تازه می‌توانی حلقه و تبدیل را در یک خط خوانا بنویسی؛ بدون اینکه خوانایی کد را قربانی کنی.",
    points: ["الگوی [expression for item in list]", "افزودن شرط به comprehension", "انتخاب بین حلقه و comprehension"],
    code: 'numbers = [1, 2, 3, 4, 5]\nsquares = [n ** 2 for n in numbers]\nevens = [n for n in numbers if n % 2 == 0]\n\nprint(squares)\nprint(evens)',
    exerciseId: "double-numbers",
  },
  {
    id: "git",
    group: "ابزار و قدم بعدی",
    title: "ترمینال و پنج دستور Git",
    duration: "۲۰ دقیقه",
    summary: "کدت را فقط روی سیستم خودت نگه ندار. با Git تغییرات را ثبت کن و روی GitHub یک سابقه‌ی قابل نمایش بساز.",
    points: ["git init و git status", "ثبت تغییرات با add و commit", "ارسال به GitHub با push"],
    code: 'git init\ngit status\ngit add .\ngit commit -m "My first Python project"\ngit push',
    exerciseId: "rps",
  },
];

export const phaseOneExercises: Exercise[] = [
  {
    id: "variables",
    title: "کارت معرفی",
    concept: "متغیرها و f-string",
    level: "آسان",
    prompt: "سه متغیر بساز: name برابر Codek، age برابر 17 و message برابر f\"Hello {name}!\". در پایان message را چاپ کن.",
    starterCode: '# متغیرها را کامل کن\nname = ""\nage = 0\nmessage = ""\n\nprint(message)',
    hint: "مقدار age یک عدد است و علامت نقل‌قول ندارد. برای message می‌توانی بنویسی: f\"Hello {name}!\"",
    cases: [
      { name: "مقدار name درست باشد", expression: "name", expected: "Codek" },
      { name: "مقدار age برابر 17 باشد", expression: "age", expected: 17 },
      { name: "پیام با f-string ساخته شده باشد", expression: "message", expected: "Hello Codek!" },
    ],
  },
  {
    id: "can-ride",
    title: "مجوز شهربازی",
    concept: "شرط‌ها",
    level: "آسان",
    prompt: "تابع can_ride را کامل کن؛ اگر height بزرگ‌تر یا مساوی 140 بود True و در غیر این صورت False برگرداند.",
    starterCode: 'def can_ride(height):\n    # شرط را اینجا بنویس\n    pass',
    hint: "می‌توانی مستقیم بنویسی return height >= 140؛ نتیجه‌ی این مقایسه خودش یک bool است.",
    cases: [
      { name: "قد 150 سانتی‌متر قبول است", expression: "can_ride(150)", expected: true },
      { name: "دقیقاً 140 سانتی‌متر قبول است", expression: "can_ride(140)", expected: true },
      { name: "قد 139 سانتی‌متر قبول نیست", expression: "can_ride(139)", expected: false },
    ],
  },
  {
    id: "sum-to",
    title: "جمع اعداد",
    concept: "حلقه for",
    level: "آسان",
    prompt: "تابع sum_to را طوری بنویس که با حلقه‌ی for مجموع همه‌ی اعداد از 1 تا n را برگرداند.",
    starterCode: 'def sum_to(n):\n    total = 0\n    # حلقه را اینجا بنویس\n\n    return total',
    hint: "از range(1, n + 1) استفاده کن و هر عدد را به total اضافه کن.",
    cases: [
      { name: "جمع 1 تا 5", expression: "sum_to(5)", expected: 15 },
      { name: "جمع 1 تا 10", expression: "sum_to(10)", expected: 55 },
      { name: "جمع فقط عدد 1", expression: "sum_to(1)", expected: 1 },
    ],
  },
  {
    id: "double-numbers",
    title: "دو برابرها",
    concept: "لیست و Comprehension",
    level: "متوسط",
    prompt: "تابع double_numbers را با List Comprehension کامل کن تا لیست تازه‌ای از دو برابر عددها برگرداند.",
    starterCode: 'def double_numbers(numbers):\n    # از List Comprehension استفاده کن\n    pass',
    hint: "الگو این است: [n * 2 for n in numbers]",
    cases: [
      { name: "دو برابر کردن سه عدد", expression: "double_numbers([1, 2, 3])", expected: [2, 4, 6] },
      { name: "کار با لیست خالی", expression: "double_numbers([])", expected: [] },
      { name: "کار با عدد منفی", expression: "double_numbers([-2, 0, 5])", expected: [-4, 0, 10] },
    ],
  },
  {
    id: "temperature",
    title: "تبدیل دما",
    concept: "توابع و محاسبه",
    level: "متوسط",
    prompt: "تابع celsius_to_fahrenheit را بنویس. فرمول: دمای سلسیوس × 9/5 + 32.",
    starterCode: 'def celsius_to_fahrenheit(celsius):\n    # فرمول را اینجا بنویس\n    pass',
    hint: "نتیجه را با return برگردان. برای صفر درجه باید عدد 32 به دست بیاید.",
    cases: [
      { name: "صفر سلسیوس", expression: "celsius_to_fahrenheit(0)", expected: 32 },
      { name: "صد سلسیوس", expression: "celsius_to_fahrenheit(100)", expected: 212 },
      { name: "دمای بدن", expression: "celsius_to_fahrenheit(37)", expected: 98.6 },
    ],
  },
  {
    id: "rps",
    title: "سنگ، کاغذ، قیچی",
    concept: "پروژه‌ی پایان فصل",
    level: "پروژه",
    prompt: "تابع winner را کامل کن. اگر بازیکن ببرد player، اگر کامپیوتر ببرد computer و برای تساوی draw برگردان.",
    starterCode: 'def winner(player, computer):\n    # اول تساوی را بررسی کن\n    # بعد سه حالتی که بازیکن می‌برد\n    pass',
    hint: "حالت‌های برد: rock مقابل scissors، paper مقابل rock و scissors مقابل paper.",
    cases: [
      { name: "سنگ قیچی را می‌برد", expression: 'winner("rock", "scissors")', expected: "player" },
      { name: "سنگ از کاغذ می‌بازد", expression: 'winner("rock", "paper")', expected: "computer" },
      { name: "حالت تساوی", expression: 'winner("paper", "paper")', expected: "draw" },
      { name: "قیچی کاغذ را می‌برد", expression: 'winner("scissors", "paper")', expected: "player" },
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