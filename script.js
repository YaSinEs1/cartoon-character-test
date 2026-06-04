document.addEventListener("DOMContentLoaded", () => {
  const traitKeys = ["smart", "brave", "fun", "calm", "leader", "chaos"];

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const W = (smart = 0, brave = 0, fun = 0, calm = 0, leader = 0, chaos = 0) => ({
    smart,
    brave,
    fun,
    calm,
    leader,
    chaos,
  });

  const O = (text, weights) => ({ text, weights });
  const Q = (q, options) => ({ q, options });

  const characters = [
    {
      name: "ناروتو",
      desc: "پر انرژی، سماجتی و همیشه آماده‌ی جلو رفتن است.",
      traits: { smart: 1, brave: 5, fun: 3, calm: 1, leader: 3, chaos: 2 },
    },
    {
      name: "بتمن",
      desc: "آرام، دقیق و همیشه با برنامه جلو می‌رود.",
      traits: { smart: 5, brave: 2, fun: 1, calm: 4, leader: 3, chaos: 0 },
    },
    {
      name: "اسپایدرمن",
      desc: "شوخ، سریع و در عین حال مسئولیت‌پذیر است.",
      traits: { smart: 4, brave: 4, fun: 3, calm: 2, leader: 2, chaos: 1 },
    },
    {
      name: "سوپرمن",
      desc: "محکم، قابل‌اعتماد و اهل حمایت از بقیه است.",
      traits: { smart: 3, brave: 5, fun: 1, calm: 4, leader: 4, chaos: 0 },
    },
    {
      name: "گوکو",
      desc: "آزاد، پرانرژی و عاشق چالش‌های تازه است.",
      traits: { smart: 1, brave: 5, fun: 4, calm: 1, leader: 1, chaos: 2 },
    },
    {
      name: "لوفی",
      desc: "بی‌تکلف، ماجراجو و گاهی غیرقابل پیش‌بینی است.",
      traits: { smart: 1, brave: 4, fun: 4, calm: 0, leader: 2, chaos: 5 },
    },
    {
      name: "هری پاتر",
      desc: "وفادار، فکرشده و در موقعیت سخت جمع‌وجور می‌شود.",
      traits: { smart: 5, brave: 3, fun: 2, calm: 3, leader: 2, chaos: 1 },
    },
    {
      name: "آیرون‌من",
      desc: "باهوش، پر اعتماد به نفس و اهل راه‌حل ساختن است.",
      traits: { smart: 5, brave: 2, fun: 3, calm: 2, leader: 4, chaos: 1 },
    },
    {
      name: "هالک",
      desc: "احساساتش قوی است و وقتی فشار زیاد شود، مستقیم واکنش نشان می‌دهد.",
      traits: { smart: 1, brave: 5, fun: 1, calm: 0, leader: 0, chaos: 3 },
    },
    {
      name: "باب اسفنجی",
      desc: "شاد، مهربان و همیشه حال‌وهوای جمع را عوض می‌کند.",
      traits: { smart: 1, brave: 1, fun: 5, calm: 3, leader: 1, chaos: 1 },
    },
    {
      name: "شرک",
      desc: "ظاهر آرامی دارد ولی وقتش برسد حسابی غافلگیر می‌کند.",
      traits: { smart: 1, brave: 3, fun: 2, calm: 3, leader: 1, chaos: 4 },
    },
    {
      name: "سیمبا",
      desc: "رشد می‌کند، مسئولیت می‌پذیرد و روحیه‌ی رهبری دارد.",
      traits: { smart: 2, brave: 5, fun: 2, calm: 3, leader: 4, chaos: 0 },
    },
    {
      name: "کاپیتان آمریکا",
      desc: "منظم، باوجدان و آماده‌ی گرفتن مسئولیت است.",
      traits: { smart: 3, brave: 4, fun: 1, calm: 3, leader: 5, chaos: 0 },
    },
    {
      name: "باز لایتیر",
      desc: "هدف‌دار، با اعتماد به نفس و اهل جلو رفتن است.",
      traits: { smart: 3, brave: 3, fun: 2, calm: 3, leader: 4, chaos: 0 },
    },
    {
      name: "میکی ماوس",
      desc: "دوست‌داشتنی، سبک‌دل و خوش‌برخورد است.",
      traits: { smart: 1, brave: 1, fun: 5, calm: 3, leader: 2, chaos: 1 },
    },
    {
      name: "جری",
      desc: "زرنگ، سریع و همیشه یک راه فرار پیدا می‌کند.",
      traits: { smart: 3, brave: 1, fun: 4, calm: 2, leader: 1, chaos: 2 },
    },
    {
      name: "تام",
      desc: "پر از انرژی و واکنش‌های ناگهانی و بامزه است.",
      traits: { smart: 2, brave: 2, fun: 3, calm: 1, leader: 1, chaos: 4 },
    },
    {
      name: "دونالد داک",
      desc: "احساسی، پرجنب‌وجوش و خیلی زود واکنش نشان می‌دهد.",
      traits: { smart: 1, brave: 2, fun: 4, calm: 1, leader: 1, chaos: 3 },
    },
    {
      name: "گوفی",
      desc: "خالصانه بامزه، ساده و دوست‌داشتنی است.",
      traits: { smart: 1, brave: 1, fun: 5, calm: 2, leader: 1, chaos: 2 },
    },
    {
      name: "علاءالدین",
      desc: "باهوشِ خیابانی، خوش‌قلب و اهل فرصت‌سازی است.",
      traits: { smart: 3, brave: 3, fun: 4, calm: 2, leader: 2, chaos: 1 },
    },

    {
      name: "السا",
      desc: "آرام، کنترل‌شده و درون‌گراست اما عمق زیادی دارد.",
      traits: { smart: 3, brave: 2, fun: 1, calm: 5, leader: 2, chaos: 1 },
    },
    {
      name: "آنا",
      desc: "گرم، صمیمی و از بودن کنار آدم‌ها انرژی می‌گیرد.",
      traits: { smart: 2, brave: 3, fun: 4, calm: 2, leader: 2, chaos: 1 },
    },
    {
      name: "آریل",
      desc: "کنجکاو، احساسی و عاشق تجربه‌های تازه است.",
      traits: { smart: 1, brave: 2, fun: 4, calm: 3, leader: 1, chaos: 1 },
    },
    {
      name: "سیندرلا",
      desc: "آرام، مؤدب و صبور است و با وقار جلو می‌رود.",
      traits: { smart: 2, brave: 1, fun: 1, calm: 5, leader: 1, chaos: 0 },
    },
    {
      name: "بل",
      desc: "باهوش، باوقار و اهل فکر و فهم است.",
      traits: { smart: 5, brave: 1, fun: 1, calm: 4, leader: 2, chaos: 0 },
    },
    {
      name: "راپونزل",
      desc: "شاد، خلاق و پر از انرژیِ دوست‌داشتنی است.",
      traits: { smart: 2, brave: 2, fun: 5, calm: 2, leader: 1, chaos: 1 },
    },
    {
      name: "موانا",
      desc: "دلیر، مستقل و اهل راه‌افتادن به‌سمت مقصد است.",
      traits: { smart: 2, brave: 5, fun: 2, calm: 2, leader: 4, chaos: 0 },
    },
    {
      name: "مولان",
      desc: "محکم، عمل‌گرا و مسئولیت‌پذیر است.",
      traits: { smart: 3, brave: 5, fun: 1, calm: 2, leader: 4, chaos: 0 },
    },
    {
      name: "مریدا",
      desc: "سرسخت، آزاد و اهل تصمیم‌های خودی است.",
      traits: { smart: 1, brave: 4, fun: 2, calm: 2, leader: 1, chaos: 2 },
    },
    {
      name: "ونزدی",
      desc: "سرد، دقیق و دوست‌دار فضای متفاوت و خاص است.",
      traits: { smart: 4, brave: 1, fun: 1, calm: 3, leader: 0, chaos: 5 },
    },
    {
      name: "هرمیون",
      desc: "باهوش، منظم و همیشه آماده‌ی تحلیل کردن است.",
      traits: { smart: 5, brave: 2, fun: 1, calm: 3, leader: 3, chaos: 0 },
    },
    {
      name: "کتنیس",
      desc: "مقاوم، محافظ و در لحظه‌های سخت جدی می‌شود.",
      traits: { smart: 3, brave: 5, fun: 1, calm: 3, leader: 3, chaos: 0 },
    },
    {
      name: "باربی",
      desc: "پرشور، اجتماعی و اهل حال خوب ساختن است.",
      traits: { smart: 2, brave: 1, fun: 4, calm: 2, leader: 3, chaos: 1 },
    },
    {
      name: "دورا",
      desc: "کنجکاو، فعال و دوست‌دار کشف کردن است.",
      traits: { smart: 1, brave: 1, fun: 4, calm: 2, leader: 2, chaos: 0 },
    },
    {
      name: "یاسمین",
      desc: "قوی، بااعتمادبه‌نفس و استقلال‌طلب است.",
      traits: { smart: 3, brave: 3, fun: 2, calm: 2, leader: 4, chaos: 0 },
    },
    {
      name: "تینکربل",
      desc: "شیطون، پرانرژی و گاهی تند و تیز است.",
      traits: { smart: 1, brave: 2, fun: 4, calm: 1, leader: 1, chaos: 3 },
    },
    {
      name: "آلیس",
      desc: "خیال‌پرداز، کنجکاو و ذهنش همیشه در حال حرکت است.",
      traits: { smart: 4, brave: 1, fun: 2, calm: 2, leader: 1, chaos: 1 },
    },
    {
      name: "سفیدبرفی",
      desc: "مهربان، آرام و خیلی صمیمی با دیگران است.",
      traits: { smart: 1, brave: 1, fun: 2, calm: 5, leader: 1, chaos: 0 },
    },
    {
      name: "پوکاهونتاس",
      desc: "آرام، عمیق و در ارتباط با حس و طبیعت قوی است.",
      traits: { smart: 2, brave: 3, fun: 1, calm: 4, leader: 2, chaos: 0 },
    },
    {
      name: "وندی",
      desc: "آرام، مراقب و اهل همراهی و دل‌سوزی است.",
      traits: { smart: 2, brave: 1, fun: 2, calm: 4, leader: 2, chaos: 0 },
    },
  ];

  const questions = [
    Q("وقتی وارد جمع جدید می‌شی معمولاً چیکار می‌کنی؟", [
      O("آروم گوش می‌دم", W(2, 0, 0, 2, 0, 0)),
      O("زود صمیمی می‌شم", W(0, 0, 3, 0, 1, 0)),
      O("شوخی می‌کنم", W(0, 0, 4, 0, 0, 1)),
      O("بیشتر نگاه می‌کنم", W(3, 0, 0, 2, 0, 0)),
      O("سعی می‌کنم جمع را جلو ببرم", W(0, 2, 0, 0, 3, 0)),
      O("یه‌کم متفاوت رفتار می‌کنم", W(0, 0, 1, 0, 0, 4)),
    ]),
    Q("وقتی یه روز آزاد داری بیشتر دلت چی می‌خواد؟", [
      O("استراحت و خلوت", W(1, 0, 0, 3, 0, 0)),
      O("بیرون رفتن", W(0, 0, 3, 0, 1, 0)),
      O("تفریح و خنده", W(0, 0, 4, 0, 0, 1)),
      O("فکر کردن و مرتب کردن ذهنم", W(3, 0, 0, 2, 0, 0)),
      O("برنامه‌ریزی برای کارها", W(0, 1, 0, 0, 3, 0)),
      O("یک کار هیجانی و متفاوت", W(0, 2, 1, 0, 0, 3)),
    ]),
    Q("وقتی ناراحت می‌شی معمولاً چه‌کار می‌کنی؟", [
      O("ساکت می‌مونم", W(1, 0, 0, 3, 0, 0)),
      O("با یکی حرف می‌زنم", W(0, 0, 2, 1, 0, 0)),
      O("شوخی می‌کنم که حالم بهتر شه", W(0, 0, 3, 0, 0, 1)),
      O("همه چیز را توی ذهنم تحلیل می‌کنم", W(3, 0, 0, 2, 0, 0)),
      O("روبه‌رویش می‌ایستم", W(0, 2, 0, 0, 2, 0)),
      O("یه واکنش عجیب ازم درمیاد", W(0, 0, 1, 0, 0, 4)),
    ]),
    Q("وقتی یه مشکل سخت جلوت سبز می‌شه؟", [
      O("آروم می‌رم جلو", W(1, 0, 0, 3, 0, 0)),
      O("از یکی کمک می‌گیرم", W(0, 0, 2, 1, 0, 0)),
      O("سریع دست‌به‌کار می‌شم", W(0, 2, 1, 0, 1, 0)),
      O("اول خوب فکر می‌کنم", W(3, 0, 0, 2, 0, 0)),
      O("خودم جمعش می‌کنم", W(0, 2, 0, 0, 3, 0)),
      O("ریسک می‌کنم و می‌رم جلو", W(0, 2, 1, 0, 0, 3)),
    ]),
    Q("توی جمع دوستانت معمولاً چه نقشی داری؟", [
      O("آرامش می‌دم", W(1, 0, 0, 3, 0, 0)),
      O("حال خوب می‌سازم", W(0, 0, 4, 0, 0, 1)),
      O("شوخی و خنده", W(0, 0, 4, 0, 0, 1)),
      O("فکری و دقیق", W(3, 0, 0, 2, 0, 0)),
      O("جمع را هدایت می‌کنم", W(0, 2, 0, 0, 3, 0)),
      O("یه‌کم غیرقابل پیش‌بینی‌ام", W(0, 0, 1, 0, 0, 4)),
    ]),
    Q("وقتی یکی ناراحتت می‌کنه، بیشتر چه واکنشی داری؟", [
      O("ساکت می‌مونم", W(1, 0, 0, 3, 0, 0)),
      O("زود می‌بخشم", W(0, 0, 1, 2, 0, 0)),
      O("با شوخی ردش می‌کنم", W(0, 0, 3, 0, 0, 1)),
      O("خوب بررسی‌اش می‌کنم", W(3, 0, 0, 2, 0, 0)),
      O("جوابش را می‌دهم", W(0, 2, 0, 0, 2, 0)),
      O("یک‌دفعه تند می‌شم", W(0, 1, 0, 0, 0, 4)),
    ]),
    Q("وقتی به یه چیزی واقعاً علاقه پیدا می‌کنی، چطور پیش می‌ری؟", [
      O("آروم و پیوسته", W(1, 0, 0, 3, 0, 0)),
      O("با ذوق دنبال می‌کنم", W(0, 0, 4, 0, 1, 0)),
      O("با انرژی و هیجان", W(0, 1, 3, 0, 0, 1)),
      O("با فکر و دقت", W(4, 0, 0, 1, 0, 0)),
      O("هدف‌دار و جدی", W(0, 1, 0, 0, 4, 0)),
      O("با ریسک و سورپرایز", W(0, 2, 1, 0, 0, 3)),
    ]),
    Q("آخر هفته‌ی خوب برای تو بیشتر شبیه چیه؟", [
      O("خلوت و استراحت", W(1, 0, 0, 3, 0, 0)),
      O("دوست و جمع", W(0, 0, 3, 0, 1, 0)),
      O("خنده و سرگرمی", W(0, 0, 4, 0, 0, 1)),
      O("فکر و نظم دادن", W(3, 0, 0, 2, 0, 0)),
      O("کارهای مفید و هدف‌دار", W(0, 1, 0, 0, 3, 0)),
      O("یه چیز هیجانی و جدید", W(0, 2, 1, 0, 0, 3)),
    ]),
    Q("وقتی توی یه رقابت قرار می‌گیری، معمولاً چیکار می‌کنی؟", [
      O("آروم و بدون استرس", W(1, 0, 0, 3, 0, 0)),
      O("با انرژی وارد می‌شم", W(0, 2, 2, 0, 0, 0)),
      O("ازش لذت می‌برم", W(0, 0, 3, 0, 0, 1)),
      O("دقیق و حساب‌شده", W(4, 0, 0, 1, 0, 0)),
      O("فقط می‌خوام ببرم", W(0, 2, 0, 0, 3, 0)),
      O("ریسکی و پرهیجان", W(0, 2, 1, 0, 0, 3)),
    ]),
    Q("اگر اشتباه کنی، معمولاً چه‌کار می‌کنی؟", [
      O("قبولش می‌کنم", W(1, 0, 0, 3, 0, 0)),
      O("سعی می‌کنم جبران کنم", W(0, 1, 2, 0, 0, 0)),
      O("یه شوخی می‌کنم", W(0, 0, 3, 0, 0, 1)),
      O("می‌نشینم و تحلیلش می‌کنم", W(3, 0, 0, 2, 0, 0)),
      O("سریع درستش می‌کنم", W(0, 2, 0, 0, 3, 0)),
      O("یک‌دفعه از کوره در می‌رم", W(0, 1, 0, 0, 0, 4)),
    ]),
    Q("وقتی باید تصمیم بگیری، بیشتر به چی تکیه می‌کنی؟", [
      O("آرامش", W(1, 0, 0, 3, 0, 0)),
      O("حس و هیجان", W(0, 1, 2, 0, 0, 1)),
      O("دل و حال", W(0, 0, 3, 0, 0, 1)),
      O("منطق", W(4, 0, 0, 1, 0, 0)),
      O("مسئولیت", W(0, 1, 0, 0, 4, 0)),
      O("شجاعت", W(0, 3, 0, 0, 0, 2)),
    ]),
    Q("وقتی دوستت ازت کمک می‌خواد، معمولاً چه‌کار می‌کنی؟", [
      O("آرام گوش می‌دم", W(1, 0, 0, 3, 0, 0)),
      O("با دل و جون کمک می‌کنم", W(0, 1, 2, 1, 0, 0)),
      O("یه‌کم روحیه می‌دم", W(0, 0, 3, 0, 0, 1)),
      O("بهترین راه را پیدا می‌کنم", W(4, 0, 0, 1, 0, 0)),
      O("مسئولیتش را می‌پذیرم", W(0, 1, 0, 0, 4, 0)),
      O("یک راه عجیب ولی جواب‌دار پیدا می‌کنم", W(0, 1, 1, 0, 0, 4)),
    ]),
    Q("از کدوم حس بیشتر خوشت میاد؟", [
      O("آرامش", W(1, 0, 0, 4, 0, 0)),
      O("صمیمیت", W(0, 0, 3, 1, 0, 0)),
      O("خنده و سبک‌دلی", W(0, 0, 4, 0, 0, 1)),
      O("فهمیدن و یاد گرفتن", W(4, 0, 0, 1, 0, 0)),
      O("پیش رفتن و ساختن", W(0, 1, 0, 0, 4, 0)),
      O("غافلگیر کردن", W(0, 0, 1, 0, 0, 4)),
    ]),
    Q("توی جمع صمیمی بیشتر چطور می‌گذره؟", [
      O("آروم و راحت", W(1, 0, 0, 3, 0, 0)),
      O("گرم و صمیمی", W(0, 0, 3, 1, 1, 0)),
      O("پر از شوخی", W(0, 0, 4, 0, 0, 1)),
      O("گفت‌وگوی عمیق", W(4, 0, 0, 1, 0, 0)),
      O("مدیریت جمع", W(0, 1, 0, 0, 4, 0)),
      O("یه‌کم شلوغ و غیرمنتظره", W(0, 1, 1, 0, 0, 4)),
    ]),
    Q("وقتی تحت فشار می‌ری، بیشتر چه‌جوری می‌شی؟", [
      O("آروم می‌شم", W(1, 0, 0, 4, 0, 0)),
      O("جمع می‌کنم و جلو می‌رم", W(0, 2, 1, 0, 1, 0)),
      O("به شوخی می‌گیرم", W(0, 0, 3, 0, 0, 1)),
      O("دقیق‌تر فکر می‌کنم", W(4, 0, 0, 1, 0, 0)),
      O("جدی‌تر می‌شم", W(0, 2, 0, 0, 4, 0)),
      O("کمی انفجاری می‌شم", W(0, 1, 0, 0, 0, 4)),
    ]),
    Q("اگر یه فرصت خوب جلوت باشه، معمولاً چه کار می‌کنی؟", [
      O("آرام بررسی‌اش می‌کنم", W(1, 0, 0, 3, 0, 0)),
      O("جسارت می‌خوام و می‌رم", W(0, 3, 1, 0, 0, 0)),
      O("با ذوق می‌پرم وسط", W(0, 0, 4, 0, 0, 1)),
      O("اول حسابی می‌سنجم", W(4, 0, 0, 1, 0, 0)),
      O("برنامه می‌چینم", W(0, 1, 0, 0, 4, 0)),
      O("بدون معطلی ریسک می‌کنم", W(0, 2, 1, 0, 0, 3)),
    ]),
    Q("آخرش خودت رو بیشتر شبیه چی می‌بینی؟", [
      O("آرام و قابل‌اعتماد", W(1, 0, 0, 4, 0, 0)),
      O("دوست‌داشتنی و گرم", W(0, 0, 3, 1, 0, 0)),
      O("شاد و بامزه", W(0, 0, 4, 0, 0, 1)),
      O("باهوش و دقیق", W(5, 0, 0, 1, 0, 0)),
      O("رهبر و محکم", W(0, 2, 0, 0, 4, 0)),
      O("خاص و غیرمنتظره", W(0, 1, 1, 0, 0, 4)),
    ]),
  ];

  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const quizEl = document.getElementById("quiz");
  const resultEl = document.getElementById("result");
  const questionEl = document.getElementById("question");
  const mainCharEl = document.getElementById("mainChar");
  const percentEl = document.getElementById("percent");
  const descEl = document.getElementById("characterDesc");
  const answerButtons = Array.from(document.querySelectorAll(".btn"));

  let index = 0;
  let userTraits = Object.fromEntries(traitKeys.map(k => [k, 0]));

  function resetGame() {
    index = 0;
    userTraits = Object.fromEntries(traitKeys.map(k => [k, 0]));
    startBtn.style.display = "block";
    quizEl.classList.add("hidden");
    resultEl.classList.add("hidden");
    questionEl.textContent = "...";
    mainCharEl.textContent = "";
    percentEl.textContent = "";
    descEl.textContent = "";
    answerButtons.forEach(btn => {
      btn.textContent = "";
      btn.onclick = null;
    });
  }

  function addWeights(weights) {
    traitKeys.forEach(key => {
      userTraits[key] += weights[key] || 0;
    });
  }

  function renderQuestion() {
    if (index >= questions.length) {
      showResult();
      return;
    }

    const current = questions[index];
    questionEl.textContent = current.q;

    answerButtons.forEach((btn, i) => {
      const option = current.options[i];
      btn.textContent = option.text;
      btn.onclick = () => {
        addWeights(option.weights);
        index += 1;
        renderQuestion();
      };
    });
  }

  function normalizeVector(vec) {
    const total = traitKeys.reduce((sum, key) => sum + (vec[key] || 0), 0) || 1;
    const normalized = {};
    traitKeys.forEach(key => {
      normalized[key] = (vec[key] || 0) / total;
    });
    return normalized;
  }

  function rawSimilarity(userVec, charVec) {
    const u = normalizeVector(userVec);
    const c = normalizeVector(charVec);

    let sum = 0;
    traitKeys.forEach(key => {
      const d = u[key] - c[key];
      sum += d * d;
    });

    const dist = Math.sqrt(sum);
    const maxDist = Math.SQRT2;
    return clamp(Math.round((1 - dist / maxDist) * 100), 0, 100);
  }

  function showResult() {
    quizEl.classList.add("hidden");
    resultEl.classList.remove("hidden");

    const ranked = characters
      .map(character => ({
        character,
        similarity: rawSimilarity(userTraits, character.traits),
      }))
      .sort((a, b) => b.similarity - a.similarity);

    const best = ranked[0];
    const second = ranked[1] || { similarity: 0 };

    const gap = best.similarity - second.similarity;
    const confidencePenalty = Math.max(0, 14 - gap * 2.2);
    const finalPercent = clamp(Math.round(best.similarity - confidencePenalty), 35, 97);

    mainCharEl.textContent = `🎭 ${best.character.name}`;
    percentEl.textContent = `شباهت: ${finalPercent}%`;
    descEl.textContent = best.character.desc;
  }

  startBtn.addEventListener("click", () => {
    startBtn.style.display = "none";
    resultEl.classList.add("hidden");
    quizEl.classList.remove("hidden");
    renderQuestion();
  });

  restartBtn.addEventListener("click", () => {
    resetGame();
  });

  resetGame();
});