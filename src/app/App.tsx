import { useState, useEffect, useRef } from "react";
import {
  Menu, X, Moon, Sun, Globe, Star, ArrowRight,
  Users, DollarSign, MapPin, MessageCircle, Calendar,
  Building2, BarChart3, Shield, ChevronDown, Check,
  Instagram, Twitter, Facebook,
} from "lucide-react";

type Lang = "ru" | "kg" | "en";

// ─── Translations ────────────────────────────────────────────────────────────

const T = {
  ru: {
    nav: {
      features: "Возможности", how: "Как работает",
      roles: "Роли", contacts: "Контакты", download: "Скачать",
    },
    hero: {
      badge: "Платформа мероприятий в Кыргызстане",
      line1: "Организуй", line2: "праздник", line3: "мечты",
      sub: "Toi App объединяет организаторов и владельцев площадок. Гости, бюджет, декор — всё в одном приложении.",
      ctaOrg: "Я организатор", ctaOwn: "У меня есть зал",
    },
    feat: {
      title: "Два режима — одно приложение",
      sub: "Toi App создан для двух ключевых участников каждого праздника",
      tabOrg: "Организатор", tabOwn: "Владелец зала",
      orgHead: "Всё для идеального мероприятия",
      ownHead: "Профессиональные инструменты для вашего зала",
      orgItems: [
        { title: "5-шаговый мастер", desc: "От идеи до готового мероприятия за минуты" },
        { title: "Поиск площадок", desc: "Карта залов с фильтрами, фото и отзывами" },
        { title: "Управление гостями", desc: "Список гостей, RSVP и рассылка приглашений" },
        { title: "Бюджет и расходы", desc: "Планировщик расходов с подробными отчётами" },
        { title: "WhatsApp интеграция", desc: "Связь с площадкой в один клик" },
        { title: "Декор и сервисы", desc: "Каталог украшений и подрядчиков" },
      ],
      ownItems: [
        { title: "Панель броней", desc: "Управление бронированиями в реальном времени" },
        { title: "Аналитика и доходы", desc: "Статистика загрузки и финансовые отчёты" },
        { title: "Безопасные платежи", desc: "Защищённые транзакции и депозиты" },
        { title: "Встроенный чат", desc: "Прямое общение с клиентами" },
        { title: "Google OAuth вход", desc: "Быстрый вход через Google-аккаунт" },
        { title: "Push-уведомления", desc: "Мгновенные оповещения о новых заявках" },
      ],
    },
    how: {
      title: "Как это работает",
      sub: "Три простых шага до идеального праздника",
      steps: [
        { n: "01", t: "Зарегистрируйтесь", d: "Телефон для организаторов, Google OAuth для владельцев залов" },
        { n: "02", t: "Найдите площадку", d: "Выбирайте из сотен verified залов по всему Кыргызстану" },
        { n: "03", t: "Организуйте и отметьте", d: "Управляйте деталями в приложении и наслаждайтесь праздником" },
      ],
    },
    stats: [
      { v: "500+", l: "Площадок" }, { v: "10 000+", l: "Мероприятий" },
      { v: "50 000+", l: "Гостей" }, { v: "3", l: "Языка" },
    ],
    testi: {
      title: "Что говорят пользователи",
      items: [
        { name: "Айгүл Байышбекова", role: "Организатор свадеб", text: "Toi App сэкономил мне недели работы. Нашла идеальный зал за 20 минут и управляла 200 гостями без стресса.", r: 5 },
        { name: "Манас Дюшеев", role: "Владелец Сарай Hall, Бишкек", text: "Заполняемость зала выросла на 40% после размещения в Toi App. Бронирования приходят даже ночью — система работает сама.", r: 5 },
        { name: "Зарина Калматова", role: "Организатор корпоративов", text: "Наконец-то есть нормальное приложение для тоев! Особенно нравится интеграция с WhatsApp и бюджетный планировщик.", r: 5 },
      ],
    },
    dl: {
      badge: "Бесплатно", title: "Скачай Toi App сегодня",
      sub: "Доступно для iOS и Android",
      ios: "Загрузить в App Store", and: "Загрузить в Google Play",
    },
    footer: {
      tag: "Платформа для мероприятий в Кыргызстане",
      cols: [
        { h: "Продукт", ls: ["Возможности", "Для организаторов", "Для владельцев", "Цены"] },
        { h: "Компания", ls: ["О нас", "Блог", "Карьера", "Пресса"] },
        { h: "Поддержка", ls: ["Помощь", "Контакты", "Конфиденциальность", "Условия"] },
      ],
      copy: "© 2025 Toi App. Все права защищены.",
    },
  },
  kg: {
    nav: {
      features: "Мүмкүнчүлүктөр", how: "Кантип иштейт",
      roles: "Ролдор", contacts: "Байланыш", download: "Жүктөө",
    },
    hero: {
      badge: "Кыргызстандагы той колдонмосу",
      line1: "Кечениңди", line2: "уюштур", line3: "кооз",
      sub: "Toi App уюштуруучуларды жана зал ээлерин бириктирет. Конокторду, бюджетти жана декорду — баарын бир жерден башкар.",
      ctaOrg: "Мен уюштуруучумун", ctaOwn: "Менин залым бар",
    },
    feat: {
      title: "Эки режим — бир колдонмо",
      sub: "Toi App той катышуучуларынын эки негизги роли үчүн жасалган",
      tabOrg: "Уюштуруучу", tabOwn: "Зал ээси",
      orgHead: "Идеалдуу иш-чара үчүн баары",
      ownHead: "Залыңыз үчүн кесипкөй куралдар",
      orgItems: [
        { title: "5 кадамдык чебер", desc: "Идеядан даяр иш-чарага мүнөттөрдө" },
        { title: "Зал издөө", desc: "Карта, фото жана пикирлер менен залдардын картасы" },
        { title: "Конокторду башкаруу", desc: "Тизме, RSVP, чакыруу каттарын жөнөтүү" },
        { title: "Бюджет жана чыгымдар", desc: "Отчёттор менен чыгым пландоочу" },
        { title: "WhatsApp интеграция", desc: "Бир чыкылдатуу менен залга байланыш" },
        { title: "Декор жана кызматтар", desc: "Жасалга жана подрядчылар каталогу" },
      ],
      ownItems: [
        { title: "Брондоо панели", desc: "Реалдуу убакытта брондоолорду башкар" },
        { title: "Аналитика жана киреше", desc: "Жүктөлүү статистикасы жана финансылык отчёттор" },
        { title: "Коопсуз төлөмдөр", desc: "Корголгон транзакциялар жана депозиттер" },
        { title: "Орнотулган чат", desc: "Кардарлар менен түз байланыш" },
        { title: "Google OAuth кириш", desc: "Google аккаунту аркылуу тез кириш" },
        { title: "Push-эскертмелер", desc: "Жаңы арыздар жөнүндө дароо эскертмелер" },
      ],
    },
    how: {
      title: "Бул кантип иштейт",
      sub: "Идеалдуу тойго чейин үч жөнөкөй кадам",
      steps: [
        { n: "01", t: "Катталыңыз", d: "Уюштуруучулар үчүн телефон, зал ээлери үчүн Google OAuth" },
        { n: "02", t: "Зал табыңыз", d: "Бүткүл Кыргызстан боюнча жүздөгөн верифицияланган залдан тандаңыз" },
        { n: "03", t: "Уюштуруп, белгилеңиз", d: "Бардык деталдарды колдонмодо башкарыңыз жана тойду жакшы өткөрүңүз" },
      ],
    },
    stats: [
      { v: "500+", l: "Зал" }, { v: "10 000+", l: "Иш-чара" },
      { v: "50 000+", l: "Конок" }, { v: "3", l: "Тил" },
    ],
    testi: {
      title: "Колдонуучулар эмне дейт",
      items: [
        { name: "Айгүл Байышбекова", role: "Той уюштуруучу", text: "Toi App мага жумалар бою убакытты үнөмдөдү. 20 мүнөттүн ичинде идеалдуу залды таптым жана 200 конокту стрессиз башкардым.", r: 5 },
        { name: "Манас Дюшеев", role: "Сарай Hall ээси, Бишкек", text: "Toi App тиркемесинен кийин залдын толушу 40%га өстү. Брондоолор түнү да келет — система өзү иштейт.", r: 5 },
        { name: "Зарина Калматова", role: "Корпоративдик иш-чара уюштуруучу", text: "Акыры тойлор үчүн нормалдуу колдонмо бар! Айрыкча WhatsApp интеграциясы жана бюджет пландоочусу жакты.", r: 5 },
      ],
    },
    dl: {
      badge: "Акысыз", title: "Toi App бүгүн жүктөңүз",
      sub: "iOS жана Android үчүн жеткиликтүү",
      ios: "App Store'дон жүктөө", and: "Google Play'ден жүктөө",
    },
    footer: {
      tag: "Кыргызстандагы иш-чаралар платформасы",
      cols: [
        { h: "Продукт", ls: ["Мүмкүнчүлүктөр", "Уюштуруучулар үчүн", "Зал ээлери үчүн", "Баалар"] },
        { h: "Компания", ls: ["Биз жөнүндө", "Блог", "Карьера", "Пресса"] },
        { h: "Колдоо", ls: ["Жардам", "Байланыш", "Купуялык", "Шарттар"] },
      ],
      copy: "© 2025 Toi App. Бардык укуктар корголгон.",
    },
  },
  en: {
    nav: {
      features: "Features", how: "How it works",
      roles: "Roles", contacts: "Contact", download: "Download",
    },
    hero: {
      badge: "Kyrgyzstan's Event Planning Platform",
      line1: "Organize your", line2: "dream", line3: "celebration",
      sub: "Toi App connects event organizers with top venues across Bishkek and Kyrgyzstan. Manage guests, budget, and decor — all in one app.",
      ctaOrg: "I'm an organizer", ctaOwn: "I have a venue",
    },
    feat: {
      title: "Two roles — one app",
      sub: "Toi App is built for the two key participants of every celebration",
      tabOrg: "Organizer", tabOwn: "Venue Owner",
      orgHead: "Everything for a perfect event",
      ownHead: "Professional tools for your venue",
      orgItems: [
        { title: "5-step wizard", desc: "From idea to ready event in minutes" },
        { title: "Venue search", desc: "Map of halls with filters, photos and reviews" },
        { title: "Guest management", desc: "Guest list, RSVP, invitation sending" },
        { title: "Budget tracking", desc: "Expense planner with detailed reports" },
        { title: "WhatsApp integration", desc: "Contact the venue in one click" },
        { title: "Decor & services", desc: "Catalog of decorations and vendors" },
      ],
      ownItems: [
        { title: "Booking dashboard", desc: "Manage bookings in real time" },
        { title: "Analytics & revenue", desc: "Occupancy stats and financial reports" },
        { title: "Secure payments", desc: "Protected transactions and deposits" },
        { title: "Built-in chat", desc: "Direct communication with clients" },
        { title: "Google OAuth login", desc: "Quick sign-in via Google account" },
        { title: "Push notifications", desc: "Instant alerts about new requests" },
      ],
    },
    how: {
      title: "How it works",
      sub: "Three simple steps to the perfect celebration",
      steps: [
        { n: "01", t: "Register", d: "Phone login for organizers, Google OAuth for venue owners" },
        { n: "02", t: "Find a venue", d: "Choose from hundreds of verified venues across Kyrgyzstan" },
        { n: "03", t: "Organize & celebrate", d: "Manage all details in the app and enjoy your celebration" },
      ],
    },
    stats: [
      { v: "500+", l: "Venues" }, { v: "10,000+", l: "Events" },
      { v: "50,000+", l: "Guests" }, { v: "3", l: "Languages" },
    ],
    testi: {
      title: "What users say",
      items: [
        { name: "Aygul B.", role: "Wedding Organizer", text: "Toi App saved me weeks of work. Found the perfect venue in 20 minutes and managed 200 guests without stress.", r: 5 },
        { name: "Manas D.", role: "Owner, Saray Hall, Bishkek", text: "Venue occupancy grew 40% after listing on Toi App. Bookings come in at night — the system works by itself.", r: 5 },
        { name: "Zarina K.", role: "Corporate Event Organizer", text: "Finally a proper app for tois! Especially love the WhatsApp integration and budget planner.", r: 5 },
      ],
    },
    dl: {
      badge: "Free to download", title: "Get Toi App today",
      sub: "Available for iOS and Android",
      ios: "Download on the App Store", and: "Get it on Google Play",
    },
    footer: {
      tag: "Event planning platform for Kyrgyzstan",
      cols: [
        { h: "Product", ls: ["Features", "For Organizers", "For Venue Owners", "Pricing"] },
        { h: "Company", ls: ["About", "Blog", "Careers", "Press"] },
        { h: "Support", ls: ["Help", "Contact", "Privacy", "Terms"] },
      ],
      copy: "© 2025 Toi App. All rights reserved.",
    },
  },
} as const;

// ─── Kyrgyz Ornament SVG ─────────────────────────────────────────────────────

function KoshkarOrnament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M24 24C24 12 14 7 8 14C3 20 7 30 16 28C22 27 24 20 19 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M56 24C56 12 66 7 72 14C77 20 73 30 64 28C58 27 56 20 61 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="76" y1="24" x2="108" y2="24" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M116 18L120 12L124 18L120 24Z" fill="currentColor" opacity="0.5" />
      <line x1="132" y1="24" x2="164" y2="24" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M184 24C184 12 174 7 168 14C163 20 167 30 176 28C182 27 184 20 179 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M216 24C216 12 226 7 232 14C237 20 233 30 224 28C218 27 216 20 221 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────

function PhoneMockup() {
  return (
    <div className="relative flex justify-center items-center">
      <div className="absolute w-80 h-80 rounded-full blur-3xl" style={{ background: "radial-gradient(circle, rgba(31,182,180,0.25) 0%, transparent 70%)" }} />
      <div className="relative" style={{ zIndex: 1 }}>
        <div className="w-60 h-[500px] rounded-[3rem] shadow-2xl overflow-hidden border-[5px]" style={{ borderColor: "#1e2a3a", background: "#0d1521" }}>
          <div className="w-full h-full relative overflow-hidden" style={{ background: "linear-gradient(160deg, #101c2c 0%, #0d1521 100%)" }}>
            {/* Notch */}
            <div className="flex justify-center pt-3 mb-2">
              <div className="w-24 h-5 rounded-full" style={{ background: "#0d1521" }} />
            </div>
            {/* Header */}
            <div className="px-4 flex justify-between items-center mb-3">
              <div>
                <p className="text-white text-sm font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Toi App</p>
                <p style={{ color: "#8B95A8", fontSize: "10px" }}>Бишкек, Кыргызстан</p>
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(31,182,180,0.15)", border: "1px solid rgba(31,182,180,0.3)" }}>
                <div className="w-4 h-4 rounded-full" style={{ background: "linear-gradient(135deg, #1FB6B4, #3B6EA5)" }} />
              </div>
            </div>
            {/* Search bar */}
            <div className="mx-4 mb-3 px-3 py-2 rounded-xl flex items-center gap-2" style={{ background: "rgba(255,255,255,0.06)" }}>
              <MapPin size={12} style={{ color: "#8B95A8" }} />
              <div className="h-2 rounded-full w-28" style={{ background: "rgba(255,255,255,0.15)" }} />
            </div>
            {/* Featured venue */}
            <div className="mx-4 mb-3 rounded-2xl overflow-hidden" style={{ background: "rgba(31,182,180,0.08)", border: "1px solid rgba(31,182,180,0.15)" }}>
              <div className="h-20 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=160&fit=crop&auto=format" alt="venue" className="w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #0d1521 0%, transparent 60%)" }} />
              </div>
              <div className="p-2.5">
                <div className="h-2 rounded w-28 mb-1" style={{ background: "rgba(255,255,255,0.35)" }} />
                <div className="h-1.5 rounded w-20 mb-2" style={{ background: "rgba(255,255,255,0.15)" }} />
                <div className="flex justify-between items-center">
                  <span style={{ color: "#D4A017", fontSize: "10px", fontWeight: 600 }}>от 45 000 сом</span>
                  <span style={{ color: "#1FB6B4", fontSize: "10px" }}>★★★★★</span>
                </div>
              </div>
            </div>
            {/* List */}
            {[
              { w: 24, color: "#1FB6B4" },
              { w: 20, color: "#D4A017" },
            ].map((item, i) => (
              <div key={i} className="mx-4 mb-2 flex gap-2 items-center p-2 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
                <div className="w-9 h-9 rounded-lg flex-shrink-0" style={{ background: `rgba(${item.color === "#1FB6B4" ? "31,182,180" : "212,160,23"},0.15)` }} />
                <div className="flex-1">
                  <div className="h-2 rounded mb-1" style={{ background: "rgba(255,255,255,0.25)", width: `${item.w * 4}px` }} />
                  <div className="h-1.5 rounded" style={{ background: "rgba(255,255,255,0.1)", width: "60px" }} />
                </div>
                <div className="h-5 w-12 rounded-lg" style={{ background: `rgba(${item.color === "#1FB6B4" ? "31,182,180" : "212,160,23"},0.2)` }} />
              </div>
            ))}
            {/* Bottom nav */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl py-2 px-4 flex justify-around" style={{ background: "rgba(19,24,38,0.95)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.06)" }}>
              {[Calendar, MapPin, Users, BarChart3].map((Icon, i) => (
                <div key={i} className="p-1.5 rounded-xl" style={{ background: i === 0 ? "rgba(31,182,180,0.15)" : "transparent" }}>
                  <Icon size={14} style={{ color: i === 0 ? "#1FB6B4" : "#4a5568" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Shadow phone behind */}
        <div className="absolute -right-6 top-10 w-52 h-[440px] rounded-[2.5rem] -z-10 blur-sm" style={{ background: "#0d1521", border: "4px solid rgba(31,182,180,0.08)", transform: "rotate(5deg)" }} />
      </div>
    </div>
  );
}

// ─── Feature Icon Map ─────────────────────────────────────────────────────────

const iconMap: Record<number, React.ComponentType<{ size?: number; className?: string }>> = {
  0: Calendar, 1: MapPin, 2: Users, 3: DollarSign, 4: MessageCircle, 5: Shield,
};
const iconMapOwn: Record<number, React.ComponentType<{ size?: number; className?: string }>> = {
  0: Building2, 1: BarChart3, 2: Shield, 3: MessageCircle, 4: Globe, 5: MessageCircle,
};

// ─── Stars ────────────────────────────────────────────────────────────────────

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={13} fill="#D4A017" style={{ color: "#D4A017" }} />
      ))}
    </div>
  );
}

// ─── Background Grid Pattern ──────────────────────────────────────────────────

function GridDot() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

// ─── App Store Buttons ────────────────────────────────────────────────────────

function StoreButton({ label, sub, icon }: { label: string; sub: string; icon: string }) {
  return (
    <button
      className="flex items-center gap-3 px-6 py-3.5 rounded-2xl border transition-all duration-200 hover:scale-105 hover:shadow-lg"
      style={{ background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}
    >
      <span className="text-2xl">{icon}</span>
      <div className="text-left">
        <p className="text-white/60 text-xs">{sub}</p>
        <p className="text-white font-semibold text-base leading-tight">{label}</p>
      </div>
    </button>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState<Lang>("ru");
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"org" | "own">("org");
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const t = T[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const langLabels: Record<Lang, string> = { ru: "РУС", kg: "КЫР", en: "ENG" };
  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.how, href: "#how" },
    { label: t.nav.roles, href: "#roles" },
    { label: t.nav.contacts, href: "#contacts" },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? dark ? "rgba(10,14,26,0.92)" : "rgba(248,250,249,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? `1px solid var(--border)` : "1px solid transparent",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1FB6B4, #3B6EA5)" }}>
              <span className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>T</span>
            </div>
            <span className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span style={{ color: "#1FB6B4" }}>Toi</span>
              <span className="text-foreground"> App</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 flex-1">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className="text-sm transition-colors duration-150 hover:text-primary" style={{ color: "var(--muted-foreground)" }}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3 ml-auto">
            {/* Language */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors duration-150 hover:bg-secondary"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Globe size={14} />
                <span>{langLabels[lang]}</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1.5 rounded-xl overflow-hidden shadow-xl border" style={{ background: "var(--card)", borderColor: "var(--border)", minWidth: "80px" }}>
                  {(["ru", "kg", "en"] as Lang[]).map(l => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className="flex items-center justify-between w-full px-4 py-2.5 text-sm transition-colors duration-150 hover:bg-secondary"
                    >
                      <span>{langLabels[l]}</span>
                      {lang === l && <Check size={12} style={{ color: "#1FB6B4" }} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-lg transition-colors duration-150 hover:bg-secondary"
              style={{ color: "var(--muted-foreground)" }}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Download CTA */}
            <a href="#download" className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:shadow-teal-500/20" style={{ background: "linear-gradient(135deg, #1FB6B4, #3B6EA5)" }}>
              {t.nav.download}
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button className="md:hidden ml-auto p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t px-6 py-4 flex flex-col gap-3" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-sm py-2">
                {l.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              {(["ru", "kg", "en"] as Lang[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors" style={{ borderColor: lang === l ? "#1FB6B4" : "var(--border)", color: lang === l ? "#1FB6B4" : "var(--muted-foreground)", background: lang === l ? "rgba(31,182,180,0.08)" : "transparent" }}>
                  {langLabels[l]}
                </button>
              ))}
              <button onClick={() => setDark(!dark)} className="ml-auto p-2 rounded-lg hover:bg-secondary">
                {dark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" style={{ background: dark ? "linear-gradient(135deg, #0A0E1A 0%, #0d1521 50%, #0a1220 100%)" : "linear-gradient(135deg, #F8FAF9 0%, #EEF7F7 50%, #F0F8FF 100%)" }}>
        <GridDot />
        {/* Teal glow top-right */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(31,182,180,0.12) 0%, transparent 65%)", transform: "translate(30%, -30%)" }} />
        {/* Gold glow bottom-left */}
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 65%)", transform: "translate(-30%, 30%)" }} />

        <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
          {/* Text */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border" style={{ background: "rgba(31,182,180,0.08)", borderColor: "rgba(31,182,180,0.2)", color: "#1FB6B4" }}>
              <span className="text-base">🇰🇬</span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}>
              <span className="block text-5xl lg:text-6xl font-bold text-foreground">{t.hero.line1}</span>
              <span className="block text-5xl lg:text-6xl font-bold italic" style={{ color: "#1FB6B4" }}>{t.hero.line2}</span>
              <span className="block text-5xl lg:text-6xl font-bold text-foreground">{t.hero.line3}</span>
            </h1>

            <p className="text-lg mb-10 max-w-md" style={{ color: "var(--muted-foreground)", lineHeight: 1.7 }}>
              {t.hero.sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-medium text-white transition-all duration-200 hover:opacity-90 hover:shadow-xl hover:-translate-y-0.5" style={{ background: "linear-gradient(135deg, #1FB6B4, #3B6EA5)", boxShadow: "0 4px 24px rgba(31,182,180,0.3)" }}>
                <Calendar size={16} />
                {t.hero.ctaOrg}
                <ArrowRight size={14} />
              </button>
              <button className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-medium transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5 border" style={{ background: "rgba(212,160,23,0.08)", borderColor: "rgba(212,160,23,0.3)", color: "#D4A017" }}>
                <Building2 size={16} />
                {t.hero.ctaOwn}
              </button>
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6">
              <div className="flex -space-x-2">
                {["#1FB6B4", "#D4A017", "#3B6EA5", "#B33A3A", "#A7D8F0"].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2" style={{ background: c, borderColor: dark ? "#0A0E1A" : "#F8FAF9" }} />
                ))}
              </div>
              <div>
                <Stars n={5} />
                <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                  50 000+ {lang === "en" ? "happy users" : lang === "kg" ? "бактылуу колдонуучу" : "довольных пользователей"}
                </p>
              </div>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </div>

        {/* Ornament divider */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center" style={{ color: "#1FB6B4", opacity: 0.4 }}>
          <KoshkarOrnament className="w-64" />
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-medium mb-3" style={{ color: "#1FB6B4", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {lang === "en" ? "Capabilities" : lang === "kg" ? "Мүмкүнчүлүктөр" : "Возможности"}
            </p>
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{t.feat.title}</h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--muted-foreground)" }}>{t.feat.sub}</p>
          </div>

          {/* Tab switcher */}
          <div className="flex justify-center mb-12">
            <div className="flex p-1 rounded-2xl border" style={{ background: "var(--secondary)", borderColor: "var(--border)" }}>
              {[
                { key: "org", label: t.feat.tabOrg },
                { key: "own", label: t.feat.tabOwn },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as "org" | "own")}
                  className="px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                  style={activeTab === tab.key
                    ? { background: "#1FB6B4", color: "#fff", boxShadow: "0 2px 12px rgba(31,182,180,0.3)" }
                    : { color: "var(--muted-foreground)" }
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-semibold text-center mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>
              {activeTab === "org" ? t.feat.orgHead : t.feat.ownHead}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {(activeTab === "org" ? t.feat.orgItems : t.feat.ownItems).map((item, i) => {
                const Icon = activeTab === "org" ? iconMap[i] ?? Calendar : iconMapOwn[i] ?? Building2;
                return (
                  <div
                    key={i}
                    className="group p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-default"
                    style={{ background: "var(--card)", borderColor: "var(--border)" }}
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors duration-200" style={{ background: activeTab === "org" ? "rgba(31,182,180,0.1)" : "rgba(212,160,23,0.1)" }}>
                      <Icon size={20} style={{ color: activeTab === "org" ? "#1FB6B4" : "#D4A017" }} />
                    </div>
                    <h4 className="font-semibold mb-2 text-foreground">{item.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how" className="py-24 relative overflow-hidden" style={{ background: dark ? "#080c18" : "#EEF7F7" }}>
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(0deg, currentColor 0, currentColor 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, currentColor 0, currentColor 1px, transparent 1px, transparent 60px)" }} />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="text-center mb-16">
            <p className="text-sm font-medium mb-3" style={{ color: "#D4A017", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {lang === "en" ? "Process" : lang === "kg" ? "Процесс" : "Процесс"}
            </p>
            <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{t.how.title}</h2>
            <p className="text-lg" style={{ color: "var(--muted-foreground)" }}>{t.how.sub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(31,182,180,0.3), transparent)" }} />

            {t.how.steps.map((step, i) => (
              <div key={i} className="relative text-center group">
                {/* Number */}
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 mb-6 relative transition-all duration-300 group-hover:scale-105" style={{ borderColor: "rgba(31,182,180,0.3)", background: dark ? "rgba(31,182,180,0.05)" : "rgba(31,182,180,0.08)" }}>
                  <span className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1FB6B4" }}>{step.n}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{step.t}</h3>
                <p className="text-sm leading-relaxed max-w-56 mx-auto" style={{ color: "var(--muted-foreground)" }}>{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section id="roles" style={{ background: "linear-gradient(135deg, #1FB6B4 0%, #3B6EA5 100%)" }}>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {t.stats.map((s, i) => (
              <div key={i} className="py-4">
                <div className="text-4xl lg:text-5xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{s.v}</div>
                <div className="text-sm uppercase tracking-widest opacity-80">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-medium mb-3" style={{ color: "#1FB6B4", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {lang === "en" ? "Reviews" : lang === "kg" ? "Пикирлер" : "Отзывы"}
            </p>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{t.testi.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testi.items.map((item, i) => (
              <div key={i} className="p-7 rounded-2xl border flex flex-col gap-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-default" style={{ background: "var(--card)", borderColor: "var(--border)" }}>
                <Stars n={item.r} />
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted-foreground)", fontStyle: "italic" }}>
                  "{item.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0" style={{ background: ["linear-gradient(135deg,#1FB6B4,#3B6EA5)", "linear-gradient(135deg,#D4A017,#B33A3A)", "linear-gradient(135deg,#3B6EA5,#1FB6B4)"][i] }}>
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{item.name}</p>
                    <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ornament */}
          <div className="flex justify-center mt-16" style={{ color: "#D4A017", opacity: 0.4 }}>
            <KoshkarOrnament className="w-64" />
          </div>
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section id="download" className="py-24 relative overflow-hidden" style={{ background: dark ? "#080c18" : "#0A0E1A" }}>
        <GridDot />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(31,182,180,0.15) 0%, transparent 65%)" }} />
        </div>
        <div className="max-w-2xl mx-auto px-6 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border" style={{ background: "rgba(212,160,23,0.1)", borderColor: "rgba(212,160,23,0.2)", color: "#D4A017" }}>
            ✦ {t.dl.badge}
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>{t.dl.title}</h2>
          <p className="text-lg mb-12" style={{ color: "rgba(255,255,255,0.5)" }}>{t.dl.sub}</p>

          <div className="flex flex-wrap justify-center gap-4">
            <StoreButton icon="🍎" sub={lang === "en" ? "Download on the" : lang === "kg" ? "Жүктөөгө болот" : "Загрузить в"} label="App Store" />
            <StoreButton icon="▶" sub={lang === "en" ? "Get it on" : lang === "kg" ? "Алуу:" : "Доступно в"} label="Google Play" />
          </div>

          <div className="flex justify-center mt-16" style={{ color: "rgba(31,182,180,0.3)" }}>
            <KoshkarOrnament className="w-48" />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="contacts" className="border-t py-16" style={{ background: dark ? "#060a14" : "#0D1015", borderColor: "rgba(255,255,255,0.05)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1FB6B4, #3B6EA5)" }}>
                  <span className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>T</span>
                </div>
                <span className="font-bold text-lg text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <span style={{ color: "#1FB6B4" }}>Toi</span> App
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.4)" }}>{t.footer.tag}</p>
              <div className="flex gap-3">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <button key={i} className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-150 hover:bg-white/10" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {t.footer.cols.map((col, i) => (
              <div key={i}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>{col.h}</p>
                <ul className="space-y-3">
                  {col.ls.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-sm transition-colors duration-150 hover:text-white" style={{ color: "rgba(255,255,255,0.5)" }}>{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{t.footer.copy}</p>
            <div className="flex items-center gap-2" style={{ color: "rgba(31,182,180,0.5)" }}>
              <KoshkarOrnament className="w-20" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
