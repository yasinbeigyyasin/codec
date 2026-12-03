import type { Lesson } from "../lesson-types";

export const lesson10: Lesson = {
  id: "git",
  group: "ابزار و قدم بعدی",
  title: "ترمینال و پنج دستور Git",
  duration: "۵۰ دقیقه",
  summary:
    "با ترمینال در فایل‌سیستم حرکت می‌کنی، سه ناحیه‌ی Git را می‌فهمی، commitهای خوانا می‌سازی و پروژه را به GitHub می‌فرستی.",
  points: [
    "ترمینال محل اجرای دستور در پوشه‌ی فعلی است",
    "Git تاریخچه را با commit نگه می‌دارد",
    "Staging ناحیه‌ی آماده‌سازی commit است",
    "GitHub نسخه‌ی راه‌دور پروژه را میزبانی می‌کند",
  ],
  sections: [
    {
      title: "ترمینال، مسیر و پوشه‌ی فعلی",
      body: [
        "ترمینال محیطی متنی برای فرمان‌دادن به سیستم‌عامل است. بسیاری از دستورها نسبت به «پوشه‌ی فعلی» کار می‌کنند؛ یعنی اول باید بدانی کجایی. pwd مسیر فعلی را نشان می‌دهد، ls فهرست فایل‌ها را می‌دهد و cd نام‌پوشه وارد آن پوشه می‌شود. cd .. یک سطح به عقب برمی‌گردد.",
        "مسیر دقیق مهم است. اگر در پوشه‌ی اشتباه git init یا ساخت فایل را اجرا کنی، نتیجه در جای دیگری ساخته می‌شود. پیش از دستور حساس، pwd و ls را اجرا کن. در سیستم‌های مختلف ظاهر مسیر فرق دارد؛ مثلاً /home/sara در لینوکس یا C:\\Users\\Sara در ویندوز.",
      ],
      bullets: [
        "pwd: من الآن در کدام پوشه‌ام؟",
        "ls: این پوشه چه فایل‌هایی دارد؟",
        "cd projects: ورود به پوشه‌ی projects",
        "mkdir python-projects: ساختن پوشه‌ی تازه",
      ],
    },
    {
      title: "Git چه مشکلی را حل می‌کند؟",
      body: [
        "Git یک سیستم کنترل نسخه است. بدون آن ممکن است فایل‌هایی مثل final-v2 و final-final بسازی و ندانی کدام تغییر چه زمانی انجام شده. Git تغییرات را در قالب commit نگه می‌دارد تا تاریخچه داشته باشی، نسخه‌ها را مقایسه کنی و در صورت نیاز برگردی.",
        "با git init پوشه به Repository تبدیل می‌شود. Git یک پوشه‌ی مخفی .git می‌سازد که تاریخچه و تنظیمات را نگه می‌دارد؛ آن را دستی تغییر نده. Git ابزار روی سیستم توست، اما GitHub سرویس اینترنتی برای میزبانی Repository و همکاری است؛ این دو یکی نیستند.",
      ],
    },
    {
      title: "سه ناحیه و چرخه‌ی add و commit",
      body: [
        "فایل تغییرکرده اول در Working Directory است. git status نشان می‌دهد چه چیزی تغییر کرده و چه چیزی برای ثبت آماده است. با git add main.py تغییر را وارد Staging Area می‌کنی؛ یعنی انتخاب می‌کنی کدام تغییرها در commit بعدی باشند.",
        "git commit از موارد Staged یک Snapshot با پیام می‌سازد. هر commit بهتر است یک تغییر مشخص و قابل توضیح ثبت کند. پیام Add number guessing game از update یا final گویاتر است. اگر add را فراموش کنی، commit چیزی برای ثبت ندارد. با git log می‌توانی تاریخچه را ببینی.",
      ],
      bullets: [
        "Working Directory: فایل‌هایی که روی آن‌ها کار می‌کنی.",
        "Staging Area: تغییرهایی که برای commit بعدی انتخاب شده‌اند.",
        "Repository: تاریخچه‌ی commitهای ثبت‌شده.",
      ],
    },
    {
      title: "GitHub، remote و push",
      body: [
        "برای انتشار، یک Repository در GitHub می‌سازی و نشانی آن را به‌عنوان remote به پروژه‌ی محلی وصل می‌کنی. نام رایج remote، origin است. git remote add origin URL این اتصال را می‌سازد و git branch -M main نام شاخه‌ی اصلی را main می‌گذارد.",
        "git push کامیت‌های محلی را به نسخه‌ی راه‌دور می‌فرستد. با -u در git push -u origin main اتصال شاخه‌ها را تنظیم می‌کنی تا دفعات بعد git push کافی باشد. README توضیح می‌دهد پروژه چیست و چطور اجرا می‌شود؛ برای نمونه‌کار Ausbildung این بخش به‌اندازه‌ی خود کد مهم است.",
      ],
    },
  ],
  examples: [
    {
      title: "ساختن پوشه و ورود به آن",
      code: "mkdir python-projects\ncd python-projects\npwd",
      output: "/home/sara/python-projects",
      explanation:
        "mkdir پوشه می‌سازد، cd وارد آن می‌شود و pwd مسیر فعلی را نشان می‌دهد. مسیر خروجی روی سیستم تو متفاوت است؛ مهم این است که بعد از cd واقعاً داخل پوشه‌ی پروژه باشی.",
      language: "bash",
    },
    {
      title: "دیدن وضعیت پیش از ثبت",
      code: "git status\ngit add main.py\ngit status",
      output: "On branch main\nUntracked files:\n  main.py\n\nChanges to be committed:\n  new file:   main.py",
      explanation:
        "status اول نشان می‌دهد main.py هنوز Untracked است؛ یعنی Git آن را دنبال نمی‌کند. بعد از add، همان فایل در بخش Changes to be committed دیده می‌شود. جزئیات خروجی ممکن است فرق کند، اما نقش Staging Area همین است.",
      language: "bash",
    },
    {
      title: "ساختن commit با پیام خوانا",
      code: 'git add main.py\ngit commit -m "Add first Python exercise"\ngit log --oneline',
      output: "[main (root-commit) abc1234] Add first Python exercise\n 1 file changed, 3 insertions(+)\nabc1234 Add first Python exercise",
      explanation:
        "add فایل را آماده و commit از آن یک نسخه‌ی ثبت‌شده می‌سازد. شناسه‌ی کوتاه abc1234 روی سیستم تو فرق می‌کند. log --oneline تاریخچه را خلاصه نشان می‌دهد و پیام خوب پیدا کردن تغییر را آسان می‌کند.",
      language: "bash",
    },
    {
      title: "اتصال و ارسال به GitHub",
      code: "git remote add origin https://github.com/sara/python-projects.git\ngit branch -M main\ngit push -u origin main",
      output: "Enumerating objects: 5, done.\nWriting objects: 100% (5/5), 320 bytes | 320.00 KiB/s, done.\nbranch 'main' set up to track 'origin/main'.",
      explanation:
        "remote add نشانی راه‌دور را با نام origin ثبت می‌کند. branch -M نام شاخه را main می‌گذارد و push کامیت‌ها را می‌فرستد. گزینه‌ی u باعث می‌شود دفعات بعد بتوانی فقط git push بنویسی.",
      language: "bash",
    },
  ],
  mistakes: [
    "اجرای دستورها در پوشه‌ی اشتباه؛ همیشه با pwd و ls مطمئن شو کجا هستی.",
    "فراموش‌کردن git add و انتظار ثبت تغییرات با commit.",
    "نوشتن پیام commit مبهم یا ثبت تغییرات زیاد و نامرتبط در یک commit.",
    "فکر‌کردن Git و GitHub یک چیزند؛ Git ابزار نسخه‌بندی و GitHub سرویس میزبانی است.",
    "تغییر دستی پوشه‌ی .git؛ این پوشه متعلق به Git است.",
    "گذاشتن رمز یا اطلاعات محرمانه در Repository و push کردن آن به GitHub.",
  ],
  quiz: [
    {
      question: "کدام دستور وضعیت فایل‌های تغییرکرده و آماده‌شده را نشان می‌دهد؟",
      options: ["git commit", "git status", "git push", "git init"],
      answer: 1,
      explanation: "status پیش از add و commit کمک می‌کند بفهمی چه تغییراتی در Working Directory و Staging Area وجود دارد.",
    },
    {
      question: "ترتیب درست ثبت و ارسال یک تغییر کدام است؟",
      options: [
        "push ← commit ← add",
        "add ← commit ← push",
        "commit ← add ← push",
        "add ← push ← commit",
      ],
      answer: 1,
      explanation: "اول تغییرات را با add آماده می‌کنی، بعد commit می‌سازی و در پایان با push به GitHub می‌فرستی.",
    },
    {
      question: "چرا git add پیش از commit لازم است؟",
      options: [
        "چون add کد را روی GitHub می‌فرستد",
        "چون add تغییرهای موردنظر را وارد Staging Area می‌کند تا commit ثبتشان کند",
        "چون add جایگزین commit است",
        "چون add همه‌ی خطاها را اصلاح می‌کند",
      ],
      answer: 1,
      explanation: "commit از Snapshot ناحیه‌ی Staged استفاده می‌کند. اگر فایل تغییرکرده را add نکرده باشی، در commit بعدی ثبت نمی‌شود.",
    },
  ],
};
