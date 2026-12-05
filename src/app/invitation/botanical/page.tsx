
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const weddingDate = new Date("2027-10-16T16:00:00");

const photos = [
  "photo-1519741497674-611481863552",
  "photo-1537633552985-df8429e8048b",
  "photo-1511285560929-80b456fea0bc",
];

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function BotanicalInvitation() {
  const [opened, setOpened] = useState(false);
  const [language, setLanguage] = useState<"ru" | "ky">("ky");
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, weddingDate.getTime() - Date.now());

      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const ky = language === "ky";

  return (
    <main className="min-h-screen bg-[#e9e5d9] flex items-center justify-center p-4 max-sm:p-0">

  <div className="
    relative
    w-full max-w-[390px]
    h-[min(844px,calc(100dvh-32px))]
    overflow-y-auto overflow-x-hidden
    rounded-[42px]
    border-[9px] border-[#211916]
    bg-[#f5f2e9]
    shadow-2xl
    max-sm:max-w-none
    max-sm:h-[100dvh]
    max-sm:rounded-none
    max-sm:border-0
  ">

      {/* ENVELOPE */}
      {!opened && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#e9e5d9] p-6"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative w-full max-w-sm text-center"
          >
            <div className="relative rounded-t-[180px] rounded-b-xl border border-[#a9b69e] bg-[#faf9f2] px-8 pb-14 pt-24 shadow-2xl">
              <div className="absolute left-0 top-0 h-full w-full overflow-hidden rounded-t-[180px] rounded-b-xl">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900')] bg-cover bg-center opacity-20" />
              </div>

              <div className="relative">
                <p className="mb-5 font-serif text-sm tracking-[0.3em]">
                  WEDDING INVITATION
                </p>
                <div className="font-serif text-4xl italic">
                  Azamat
                  <span className="block my-2 text-2xl">&</span>
                  Aigerim
                </div>
                <div className="mx-auto my-7 h-px w-16 bg-[#a9b69e]" />
                <p className="text-sm tracking-[0.25em]">
                  16 . 10 . 2027
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setOpened(true)}
                  className="mt-10 rounded-full bg-[#496451] px-9 py-4 text-sm tracking-widest text-white shadow-lg"
                >
                  {ky ? "АЧУУ" : "ОТКРЫТЬ"}
                </motion.button>
              </div>
            </div>
            <p className="mt-6 font-serif text-sm italic text-[#788675]">
              A beautiful beginning...
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* LANGUAGE SWITCH */}
      <div className="fixed right-4 top-4 z-40 flex rounded-full border border-[#d3dacb] bg-[#faf9f2]/95 p-1 shadow-md">
        <button
          onClick={() => setLanguage("ky")}
          className={`rounded-full px-4 py-2 text-xs ${
            ky ? "bg-[#496451] text-white" : "text-[#496451]"
          }`}
        >
          KY
        </button>
        <button
          onClick={() => setLanguage("ru")}
          className={`rounded-full px-4 py-2 text-xs ${
            !ky ? "bg-[#496451] text-white" : "text-[#496451]"
          }`}
        >
          RU
        </button>
      </div>

      {/* HERO */}
      <section className="relative flex min-h-screen flex-col items-center justify-start px-5 pb-24 pt-28 text-center">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1800')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f5f2e9]/60 via-[#f5f2e9]/15 to-[#f5f2e9]/10" />
        </div>

        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-7 text-xs tracking-[0.35em]"
          >
            {ky ? "ҮЙЛӨНҮҮ ТОЮБУЗГА" : "НАША СВАДЬБА"}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4 }}
className="font-serif text-[46px] italic leading-[1.15] tracking-[-2px] sm:text-[52px]"          >
            Azamat
            <span className="my-2 block text-3xl">&</span>
            Aigerim
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mx-auto mt-9 w-fit rounded-full border border-[#aebba7] bg-[#faf9f2]/70 px-7 py-3 font-serif tracking-[0.2em]"
          >
            16 . 10 . 2027
          </motion.div>
        </div>

        <div className="relative z-10 mt-auto pt-40">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-3xl"
          >
            ↓
          </motion.div>
          <p className="mt-2 text-[10px] tracking-[0.3em]">
            SCROLL TO DISCOVER
          </p>
        </div>
      </section>

     
      {/* INTRODUCTION — EDITORIAL LETTER */}
      <section className="relative bg-[#f8f6ef] px-7 py-24 text-center">
        <Reveal>
          <p className="mb-5 text-[10px] tracking-[0.35em] text-[#9a9c83]">
            A DAY TO REMEMBER
          </p>

          <div className="mx-auto mb-8 h-px w-16 bg-[#aeb69e]" />

          <h2 className="font-serif text-[30px] italic leading-relaxed">
            {ky ? "Биздин өзгөчө күнгө" : "В этот особенный день"}
          </h2>

          <p className="mx-auto mt-6 max-w-[290px] font-serif text-[16px] leading-[2] text-[#687567]">
            {ky
              ? "Сиздерди жашообуздагы эң маанилүү көз ирмемдердин бирин биз менен бөлүшүүгө чакырабыз."
              : "Мы хотим разделить с вами один из самых прекрасных моментов нашей жизни."}
          </p>

          <div className="mt-10 font-serif text-[38px] italic text-[#87947b]">
            A <span className="text-[22px]">&</span> A
          </div>

          <p className="mt-3 text-[9px] tracking-[0.3em] text-[#929783]">
            WITH LOVE, ALWAYS
          </p>
        </Reveal>

        <div className="pointer-events-none absolute left-3 top-8 font-serif text-5xl text-[#c3c9ad]/50">
          ❧
        </div>
        <div className="pointer-events-none absolute bottom-5 right-3 rotate-180 font-serif text-5xl text-[#c3c9ad]/50">
          ❧
        </div>
      </section>

      {/* OUR STORY — PHOTO EDITORIAL */}
      <section className="bg-[#eeede3] px-5 pb-24 pt-16">
        <Reveal>
          <div className="mb-9 flex items-end justify-between">
            <div>
              <p className="mb-2 text-[9px] tracking-[0.3em] text-[#929783]">
                CHAPTER 01
              </p>
              <h2 className="font-serif text-[34px] italic">
                {ky ? "Биздин баяныбыз" : "Наша история"}
              </h2>
            </div>
            <span className="mb-2 font-serif text-xl italic text-[#9ca68e]">
              01 — 03
            </span>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative">
            <img
              src={`https://images.unsplash.com/${photos[0]}?w=1100`}
              alt="Our story"
              className="h-[390px] w-[88%] object-cover"
            />
            <div className="absolute -bottom-8 right-0 w-[52%] border-[7px] border-[#eeede3] bg-[#f8f6ef] p-2">
              <img
                src={`https://images.unsplash.com/${photos[1]}?w=700`}
                alt="Wedding memory"
                className="h-[170px] w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-10 mt-20 max-w-[220px]">
            <p className="font-serif text-[21px] italic leading-relaxed">
              "Every love story is beautiful, but ours is our favourite."
            </p>
            <p className="mt-4 text-[9px] tracking-[0.2em] text-[#929783]">
              AZAMAT & AIGERIM
            </p>
          </div>
        </Reveal>

        <Reveal>
          <img
            src={`https://images.unsplash.com/${photos[2]}?w=1000`}
            alt="A special moment"
            className="h-[310px] w-[85%] object-cover"
          />
        </Reveal>
      </section>

      {/* COUNTDOWN */}
      <section className="relative overflow-hidden bg-[#536957] px-5 py-24 text-center text-[#f7f5ed]">
        <Reveal>
          <p className="mb-5 text-[9px] tracking-[0.35em] opacity-70">
            CHAPTER 02 · THE DAY
          </p>

          <h2 className="font-serif text-[32px] italic">
            {ky ? "Биздин күнгө чейин" : "До нашей встречи"}
          </h2>

          <p className="mt-3 font-serif text-sm italic opacity-75">
            {ky ? "Бактылуу көз ирмемдерди күтөбүз" : "Считаем мгновения"}
          </p>

          <div className="mx-auto mt-14 grid max-w-[320px] grid-cols-4 gap-2">
            {[
              [time.days, ky ? "КҮН" : "ДНЕЙ"],
              [time.hours, ky ? "СААТ" : "ЧАСОВ"],
              [time.minutes, ky ? "МИНУТ" : "МИНУТ"],
              [time.seconds, ky ? "СЕК" : "СЕК"],
            ].map(([value, label]) => (
              <div key={String(label)} className="border-r border-white/25 last:border-0">
                <p className="font-serif text-[34px] tabular-nums">
                  {String(value).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[8px] tracking-[0.2em] opacity-70">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 h-px w-12 bg-[#d9d9bc]/70" />
          <p className="mt-5 font-serif text-lg italic">
            16 October 2027
          </p>
        </Reveal>

        <div className="pointer-events-none absolute -right-12 -top-10 rotate-45 font-serif text-[130px] text-white/5">
          ❧
        </div>
        <div className="pointer-events-none absolute -bottom-16 -left-10 -rotate-45 font-serif text-[150px] text-white/5">
          ❧
        </div>
      </section>

      {/* WEDDING DAY — TIMELINE */}
      <section className="bg-[#f8f6ef] px-7 py-24">
        <Reveal>
          <p className="mb-4 text-center text-[9px] tracking-[0.35em] text-[#929783]">
            CHAPTER 03 · CELEBRATION
          </p>
          <h2 className="mb-5 text-center font-serif text-[34px] italic">
            {ky ? "Той күнүнүн планы" : "День торжества"}
          </h2>
          <p className="mb-16 text-center font-serif text-sm italic text-[#87947b]">
            {ky ? "Ар бир көз ирмем маанилүү" : "Каждый момент особенный"}
          </p>
        </Reveal>

        <div className="relative mx-auto max-w-[300px]">
          <div className="absolute bottom-8 left-[37px] top-8 w-px bg-[#c4cbb9]" />

          {[
            {
              hour: "16:00",
              title: ky ? "Конокторду тосуп алуу" : "Сбор гостей",
              subtitle: "WELCOME",
              icon: "✧",
            },
            {
              hour: "17:00",
              title: ky ? "Салтанаттын башталышы" : "Начало торжества",
              subtitle: "CEREMONY",
              icon: "♡",
            },
            {
              hour: "19:00",
              title: ky ? "Кечки майрам" : "Праздничный вечер",
              subtitle: "CELEBRATION",
              icon: "✧",
            },
          ].map((item, i) => (
            <Reveal key={item.hour} delay={i * 0.12}>
              <div className="relative mb-12 flex items-center gap-6 last:mb-0">
                <div className="z-10 flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border border-[#c4cbb9] bg-[#f8f6ef] font-serif text-2xl text-[#70836e]">
                  {item.icon}
                </div>

                <div>
                  <p className="font-serif text-[27px]">{item.hour}</p>
                  <p className="mt-1 text-[9px] tracking-[0.2em] text-[#929783]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 font-serif text-[15px]">
                    {item.title}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section className="bg-[#e9e9dd] px-5 py-20">
        <Reveal>
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1100"
              alt="Wedding venue"
              className="h-[390px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">
              <p className="text-[9px] tracking-[0.35em]">
                CHAPTER 04 · LOCATION
              </p>
              <h2 className="mt-6 font-serif text-[36px] italic">
                {ky ? "Биз жолуга турган жер" : "Место нашей встречи"}
              </h2>
              <div className="my-6 h-px w-12 bg-white/70" />
              <p className="font-serif text-xl">Wedding Palace</p>
              <p className="mt-2 text-xs tracking-wider">
                Bishkek, Kyrgyzstan
              </p>

              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noreferrer"
                className="mt-8 border border-white/80 px-7 py-3 text-[9px] tracking-[0.2em] transition hover:bg-white hover:text-[#405849]"
              >
                {ky ? "КАРТАДАН КӨРҮҮ ↗" : "ОТКРЫТЬ КАРТУ ↗"}
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* RSVP */}
      <section className="relative bg-[#f8f6ef] px-7 py-28 text-center">
        <Reveal>
          <div className="mb-7 font-serif text-5xl text-[#9da98e]">❧</div>

          <p className="mb-5 text-[9px] tracking-[0.35em] text-[#929783]">
            CHAPTER 05 · RSVP
          </p>

          <h2 className="font-serif text-[36px] italic">
            {ky ? "Сизди күтөбүз" : "До скорой встречи"}
          </h2>

          <p className="mx-auto mt-6 max-w-[260px] font-serif text-[16px] leading-[1.9] text-[#687567]">
            {ky
              ? "Бул өзгөчө күнү биз менен бирге болушуңузду каалайбыз."
              : "Ваше присутствие станет самым ценным подарком для нас."}
          </p>

          <button
            onClick={() =>
              window.open(
                "https://wa.me/?text=" +
                  encodeURIComponent(
                    ky
                      ? "Саламатсыздарбы! Тойго катышуумду тастыктайм."
                      : "Здравствуйте! Подтверждаю своё присутствие на свадьбе."
                  ),
                "_blank"
              )
            }
            className="mt-10 rounded-full bg-[#536957] px-10 py-4 text-[10px] tracking-[0.2em] text-white shadow-lg transition hover:bg-[#3e5342]"
          >
            {ky ? "КАТЫШУУМДУ ТАСТЫКТАЙМ" : "ПОДТВЕРДИТЬ ПРИСУТСТВИЕ"}
          </button>

          <div className="mx-auto mb-8 mt-14 h-px w-16 bg-[#c2cbb6]" />

          <p className="font-serif text-[29px] italic">
            Azamat & Aigerim
          </p>

          <p className="mt-4 text-[9px] tracking-[0.3em] text-[#929783]">
            FOREVER BEGINS HERE
          </p>
        </Reveal>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#405849] px-6 py-16 text-center text-[#f5f2e9]">
        <div className="mb-5 font-serif text-5xl italic">A & A</div>
        <p className="text-xs tracking-[0.3em]">
          16 . 10 . 2027
        </p>
        <div className="mx-auto my-8 h-px w-16 bg-[#b8c1a9]" />
        <p className="font-serif text-sm italic">
          {ky ? "Сүйүү менен..." : "С любовью..."}
        </p>
        <p className="mt-12 text-[10px] tracking-widest opacity-60">
          MADE WITH LOVE · SUIUNCHU
        </p>
      </footer>

      </div>
</main>
  );
}
