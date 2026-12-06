"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import LangSwitch from "./LangSwitch";
import {
  caps,
  formatDate,
  isCustomMessage,
  script,
  serif,
  type Invitation,
  useLang,
} from "./shared";

const TEXT = {
  ru: {
    eyebrow: "Наша свадьба",
    guests: "Дорогие гости",
    invite: "Сердечно приглашаем вас разделить с нами самый особенный день нашей жизни!",
    details: "Детали торжества",
    dateTime: "Дата и время",
    start: (time: string) => `Начало в ${time}`,
    until: "До нашего дня",
    daysLeft: (n: number) => {
      const last = n % 10;
      const teen = n % 100 >= 11 && n % 100 <= 14;
      const word = !teen && last === 1 ? "день" : !teen && last >= 2 && last <= 4 ? "дня" : "дней";
      return `${n} ${word} до свадьбы`;
    },
    today: "Этот день настал!",
    units: ["дней", "часов", "минут"],
    place: "Место проведения",
    map: "Открыть карту ↗",
    plan: "План торжества",
    program: "Программа дня",
    events: ["Сбор гостей", "Начало торжества", "Ужин и праздничная программа"],
    dressCode: "Дресс-код",
    dressText: "Будем рады видеть вас в нежных природных оттенках",
    welcome: "Будем рады вас видеть!",
    confirmBy: (date: string) => `Пожалуйста, подтвердите своё присутствие до ${date}`,
    confirm: "Подтвердить участие",
  },
  ky: {
    eyebrow: "Үйлөнүү тоюбуз",
    guests: "Урматтуу коноктор",
    invite: "Сиздерди жашообуздагы эң өзгөчө күндү биз менен бирге бөлүшүүгө чын жүрөктөн чакырабыз!",
    details: "Той тууралуу",
    dateTime: "Күнү жана убактысы",
    start: (time: string) => `Башталышы ${time}`,
    until: "Биздин күнгө чейин",
    daysLeft: (n: number) => `Тойго ${n} күн калды`,
    today: "Күтүлгөн күн келди!",
    units: ["күн", "саат", "мүнөт"],
    place: "Өтүүчү жайы",
    map: "Картаны ачуу ↗",
    plan: "Тойдун планы",
    program: "Күндүн программасы",
    events: ["Конокторду тосуп алуу", "Салтанаттын башталышы", "Кечки тамак жана майрамдык программа"],
    dressCode: "Дресс-код",
    dressText: "Назик жаратылыш түстөрүндө келсеңиздер кубанабыз",
    welcome: "Сиздерди күтөбүз!",
    confirmBy: (date: string) => `Катышууңузду ${date} чейин ырастап коюңузчу`,
    confirm: "Катышууну ырастоо",
  },
};

const DRESS_COLORS = ["#4c5743", "#8a9a7b", "#c3ceb6", "#e8e0cf", "#c9b29b"];

const card =
  "rounded-[22px] border border-[#aab89d]/80 bg-[#f7f8f3] px-[22px] py-7 text-center shadow-[0_18px_48px_rgba(76,87,67,0.08)]";
const heading = `${serif.className} text-[30px] italic leading-tight text-[#4c5743]`;
const muted = `${serif.className} text-base text-[#747c6b]`;

function Label({ children }: { children: string }) {
  return (
    <>
      <p className={`${caps.className} text-[10px] tracking-[0.18em] text-[#747c6b]`}>
        {children}
      </p>
      <div className="mx-auto my-2.5 h-px w-[38px] bg-[#aab89d]" />
    </>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className={`${card} ${className}`}
    >
      {children}
    </motion.section>
  );
}

function addHours(time: string, hours: number) {
  const [h, m] = time.split(":").map(Number);
  return `${String((h + hours + 24) % 24).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export default function InvitationView({
  data,
  rsvpHref,
}: {
  data: Invitation;
  rsvpHref: string;
}) {
  const [lang, setLang] = useLang();
  const [now, setNow] = useState<number | null>(null);
  const t = TEXT[lang];

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  // Время Бишкека (UTC+6)
  const start = Date.parse(`${data.date}T${data.time}:00+06:00`);
  const diff = now === null ? null : Math.max(0, start - now);
  const days = diff === null ? null : Math.floor(diff / 86400000);
  const countdown =
    diff === null
      ? ["–", "–", "–"]
      : [days, Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60];

  const day = new Date(`${data.date}T00:00:00Z`);
  const deadline = new Date(day.getTime() - 10 * 86400000);
  const mapUrl = `https://2gis.kg/search/${encodeURIComponent(`${data.venue} ${data.address}`)}`;
  const program = [-1, 0, 2].map((offset, i) => ({
    time: addHours(data.time, offset),
    event: t.events[i],
  }));

  return (
    <main lang={lang} className="min-h-screen bg-[#e9ebe3]">
      <div className="relative mx-auto max-w-[430px] bg-[#f9f9f4]">
        <div className="absolute right-3 top-3 z-20 rounded-full bg-[#f9f9f4]/90 p-1">
          <LangSwitch lang={lang} onChange={setLang} />
        </div>

        <header className="relative flex h-[760px] flex-col items-center bg-[#dde6df] bg-[url('/templates/botanical/hero.png')] bg-cover bg-center px-6 pt-[60px] text-center">
          <div className="h-px w-[38px] bg-[#aab89d]" />
          <p className={`${caps.className} my-3.5 text-[10px] tracking-[0.24em] text-[#4c5743]`}>
            {t.eyebrow}
          </p>
          <div className="w-full max-w-[285px] rounded-3xl border border-[#aab89d]/55 bg-[#f7f8f3]/80 px-6 pb-6 pt-7 shadow-[0_18px_54px_rgba(52,61,45,0.12)]">
            <h1 className={`${script.className} break-words text-[58px] leading-none text-[#4c5743]`}>
              {data.groom}
              <span className="block text-[29px] text-[#747c6b]">&amp;</span>
              {data.bride}
            </h1>
            <p className={`${caps.className} mt-2 text-[11px] tracking-[0.16em] text-[#747c6b]`}>
              {formatDate(day, lang)}
            </p>
          </div>
        </header>

        {/* Еловые ветки: прозрачный PNG */}
        <div
          aria-hidden
          className="pointer-events-none relative z-10 -mb-8 -mt-8 h-[161px] bg-[url('/templates/botanical/pine.png')] bg-[length:100%_100%]"
        />

        <div className="flex flex-col gap-7 px-[22px] pb-10 pt-8">
          <Card>
            <h2 className={`${script.className} text-[31px] text-[#4c5743]`}>{t.guests}</h2>
            <p className={`${serif.className} mt-3 break-words text-[17px] italic leading-snug text-[#343d2d]`}>
              {isCustomMessage(data.message) ? data.message : t.invite}
            </p>
            {data.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.photo} alt="" className="mt-5 h-64 w-full rounded-2xl object-cover" />
            )}
          </Card>

          <Card>
            <Label>{t.details}</Label>
            <h2 className={heading}>{t.dateTime}</h2>
            <p className={`${muted} mt-2.5`}>
              {formatDate(day, lang)} · {t.start(data.time)}
            </p>
          </Card>

          <Card className="!bg-[#f0f4ea]">
            <Label>{t.until}</Label>
            <h2 className={heading}>{days === null ? "…" : diff === 0 ? t.today : t.daysLeft(days)}</h2>
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {countdown.map((value, i) => (
                <div key={t.units[i]} className="rounded-2xl border border-[#aab89d]/55 bg-white/40 py-3.5">
                  <p className={`${serif.className} text-[27px] font-medium tabular-nums leading-none text-[#4c5743]`}>
                    {value}
                  </p>
                  <p className={`${caps.className} mt-1 text-[9px] tracking-[0.12em] text-[#747c6b]`}>
                    {t.units[i]}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="!px-3 !pt-3">
            <div className="mb-3 h-40 rounded-2xl border border-[#aab89d]/60 bg-[#dde6df] bg-[url('/templates/botanical/venue.png')] bg-cover bg-center" />
            <p className={`${caps.className} text-[10px] tracking-[0.18em] text-[#747c6b]`}>{t.place}</p>
            <h2 className={`${heading} mt-3 break-words`}>{data.venue}</h2>
            <p className={`${muted} mt-1`}>{data.address}</p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className={`${caps.className} mt-3 block rounded-xl border border-[#aab89d]/75 bg-[#eef3e8] py-3 text-[11px] tracking-[0.12em] text-[#4c5743]`}
            >
              {t.map}
            </a>
          </Card>

          <Card>
            <Label>{t.plan}</Label>
            <h2 className={heading}>{t.program}</h2>
            <ol className="mt-5 text-left">
              {program.map((item, i) => (
                <li key={item.time} className="flex gap-3">
                  <span className="w-12 text-right text-[13px] font-medium leading-5 text-[#4c5743]">{item.time}</span>
                  <span className="flex w-4 flex-col items-center">
                    <span className="mt-1.5 h-[7px] w-[7px] shrink-0 rounded-full bg-[#aab89d]" />
                    {i < program.length - 1 && <span className="w-px flex-1 bg-[#aab89d]/70" />}
                  </span>
                  <span className={`${muted} min-h-16 flex-1 leading-5`}>{item.event}</span>
                </li>
              ))}
            </ol>
          </Card>

          <Card>
            <Label>{t.details}</Label>
            <h2 className={heading}>{t.dressCode}</h2>
            <p className={`${muted} mt-2.5`}>{t.dressText}</p>
            <div className="mt-5 flex justify-center gap-2.5">
              {DRESS_COLORS.map((color) => (
                <span key={color} className="h-11 w-11 rounded-full border border-black/10" style={{ background: color }} />
              ))}
            </div>
          </Card>

          <Card className="!bg-[#eff4e9]">
            <h2 className={heading}>{t.welcome}</h2>
            <p className={`${muted} mt-3`}>{t.confirmBy(formatDate(deadline, lang, false))}</p>
            <Link
              href={rsvpHref}
              className={`${caps.className} mt-4 block rounded-xl bg-[#4c5743] py-3 text-[11px] tracking-[0.12em] text-white`}
            >
              {t.confirm}
            </Link>
          </Card>

          <p className={`${caps.className} pt-3 text-center text-[10px] tracking-[0.24em] text-[#4c5743]`}>
            made with love @suiunchu.kg
          </p>
        </div>
      </div>
    </main>
  );
}
