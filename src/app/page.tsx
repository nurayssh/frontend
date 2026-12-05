
"use client";

import { useState } from "react";
import { motion } from "motion/react";

const templates = [
  {
    id: "kyzgaldak",
    name: "Кызгалдак",
    category: "romantic",
    description: "Нежность и любовь",
    ornament: "❀",
    background: "linear-gradient(145deg, #f8e5e0, #fff8f2 55%, #e9c8c1)",
    accent: "#9B625C",
    text: "#633F3B",
  },
  {
    id: "ethno",
    name: "Этно",
    category: "ethnic",
    description: "Национальные мотивы",
    ornament: "❈",
    background: "linear-gradient(160deg, #f8e8d0, #fff8ed 60%, #d8c09d)",
    accent: "#A77B45",
    text: "#684A30",
  },
  {
    id: "burgundy",
    name: "Бургунди",
    category: "premium",
    description: "Роскошь и элегантность",
    ornament: "✧",
    background: "linear-gradient(145deg, #380916, #751D32 55%, #3C0B19)",
    accent: "#E4C58A",
    text: "#FFF1DD",
  },
  {
    id: "silk",
    name: "Шёлк",
    category: "minimal",
    description: "Классика в деталях",
    ornament: "✿",
    background: "linear-gradient(145deg, #e9d9c9, #fffaf2 45%, #e7d4c4)",
    accent: "#B68B70",
    text: "#725445",
  },
  {
    id: "hydrangea",
    name: "Гортензии",
    category: "romantic",
    description: "Свежесть и романтика",
    ornament: "❀",
    background: "linear-gradient(145deg, #d8e5f5, #f8faff 55%, #b9cde8)",
    accent: "#7898C0",
    text: "#3F587B",
  },
  {
    id: "sky",
    name: "Небесный",
    category: "romantic",
    description: "Лёгкость и мечты",
    ornament: "☼",
    background: "linear-gradient(160deg, #f3d9c9, #fff7ee 55%, #c7d7e8)",
    accent: "#B88779",
    text: "#74564D",
  },
  {
    id: "minimalism",
    name: "Минимализм",
    category: "minimal",
    description: "Современный стиль",
    ornament: "○",
    background: "linear-gradient(145deg, #eee5d9, #fffdf8 55%, #e5d8c8)",
    accent: "#B49A7A",
    text: "#665747",
  },
  {
    id: "mountains",
    name: "Горы",
    category: "ethnic",
    description: "Вдохновение природой",
    ornament: "⌁",
    background: "linear-gradient(180deg, #dce8f2, #f8f6ed 55%, #9eb5c6)",
    accent: "#6D879D",
    text: "#3F566B",
  },
  {
    id: "botanica",
    name: "Ботаника",
    category: "romantic",
    description: "Гармония природы",
    ornament: "❧",
    background: "linear-gradient(145deg, #dce5d5, #fffaf0 50%, #c4d2bd)",
    accent: "#809477",
    text: "#4C604B",
  },
  {
    id: "pearl",
    name: "Pearl Heart",
    category: "premium",
    description: "Жемчуг и благородство",
    ornament: "♡",
    background: "linear-gradient(145deg, #e8dfd6, #fffdf9 50%, #e4d7ca)",
    accent: "#B9A28F",
    text: "#725F52",
  },
];

const categories = [
  { id: "all", label: "Все шаблоны" },
  { id: "romantic", label: "Романтические" },
  { id: "ethnic", label: "Этнические" },
  { id: "minimal", label: "Лаконичные" },
  { id: "premium", label: "Премиум" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTemplates =
    activeCategory === "all"
      ? templates
      : templates.filter(
          (template) => template.category === activeCategory
        );

  return (
    <main className="min-h-screen overflow-hidden bg-[#F3F8FC] text-[#354653]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#DCE7EF] bg-[#F3F8FC]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
          <a href="#" className="flex items-center gap-2">
            <span className="text-3xl text-[#9DBBD1]">✿</span>
            <span className="font-serif text-2xl font-semibold">
              Suiunchu<span className="text-[#91B5D0]">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-[#71808C] lg:flex">
            <a href="#designs" className="transition hover:text-[#8DAFC7]">
              Дизайны
            </a>
            <a href="#features" className="transition hover:text-[#8DAFC7]">
              Возможности
            </a>
            <a href="#how" className="transition hover:text-[#8DAFC7]">
              Как это работает
            </a>
            <a href="#price" className="transition hover:text-[#8DAFC7]">
              Стоимость
            </a>
          </nav>

          <a
            href="#designs"
            className="rounded-full bg-[#8DAFC7] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#718FA8] sm:text-sm"
          >
            Создать приглашение
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-16 md:min-h-[720px] md:grid-cols-2 md:px-10 md:py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
          className="relative z-10"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="mb-6 text-[10px] font-semibold tracking-[0.25em] text-[#829FB6] sm:text-xs"
          >
            ЦИФРОВЫЕ ПРИГЛАШЕНИЯ НА ВАШ ОСОБЕННЫЙ ДЕНЬ
          </motion.p>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 1 }}
            className="font-serif text-[46px] leading-[1.08] sm:text-6xl lg:text-[76px]"
          >
            Ваша свадьба
            <br />
            <span className="italic text-[#91B5D0]">
              в едином стиле
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="mt-7 max-w-[570px] text-sm leading-7 text-[#71808C] sm:text-base sm:leading-8"
          >
            Создавайте красивые онлайн-приглашения,
            делитесь радостной новостью с близкими
            и собирайте ответы гостей в одном месте.
            Всё просто, удобно и с любовью к деталям.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#designs"
              className="rounded-full bg-[#8DAFC7] px-8 py-4 text-center text-sm font-medium text-white shadow-xl shadow-[#8DAFC7]/20 transition hover:-translate-y-1 hover:bg-[#718FA8]"
            >
              Создать проект бесплатно →
            </a>

            <a
              href="#designs"
              className="rounded-full border border-[#C5D8E6] bg-white/70 px-8 py-4 text-center text-sm transition hover:bg-white"
            >
              Смотреть дизайны
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-5 text-xs text-[#71808C]"
          >
            <span>✓ Бесплатный просмотр</span>
            <span>✓ Русский и кыргызский</span>
            <span>✓ Ответы гостей</span>
          </motion.div>
        </motion.div>

        {/* PHONE MOCKUP */}
        <div className="relative mx-auto flex min-h-[480px] w-full max-w-[520px] items-center justify-center md:min-h-[570px]">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[330px] w-[330px] rounded-full bg-[#DCEAF4] blur-3xl sm:h-[430px] sm:w-[430px]"
          />

          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 8 }}
            animate={{ opacity: 1, x: 0, rotate: 5 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="absolute left-[2%] top-[25%] hidden h-[340px] w-[220px] rounded-sm border border-white bg-cover bg-center shadow-2xl sm:block"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1519741497674-611481863552?w=700")',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative z-10 h-[440px] w-[225px] rounded-[40px] border-[7px] border-[#354653] bg-[#354653] p-1 shadow-2xl sm:h-[540px] sm:w-[280px]"
          >
            <div className="h-full w-full overflow-hidden rounded-[31px] bg-[#F9FCFE]">
              <div className="flex h-9 items-center justify-between px-5 text-[9px] font-semibold">
                <span>9:41</span>
                <span>● ● ●</span>
              </div>

              <div className="mx-3 flex h-5 items-center justify-center rounded-full bg-[#E4EDF4] text-[8px] text-[#71808C]">
                suiunchu.kg
              </div>

              <div className="relative flex h-[calc(100%-55px)] flex-col items-center overflow-hidden bg-[#F9FCFE] px-3 pt-10 text-center">
                <p className="text-[8px] tracking-[0.25em] text-[#8DAFC7]">
                  SAVE THE DATE
                </p>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 1.2 }}
                  className="mt-7 font-serif text-2xl italic text-[#819FB8] sm:text-3xl"
                >
                  Anna & Timur
                </motion.h3>

                <p className="mt-4 text-[9px] tracking-[0.2em] text-[#9DBBD1]">
                  ♡ 20 · 06 · 2027 ♡
                </p>

                <div className="mt-5 h-px w-16 bg-[#B8D0E2]" />

                <motion.div
                  animate={{ y: [0, -9, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-8 text-6xl"
                >
                  🦢
                </motion.div>

                <p className="mt-5 font-serif text-lg italic text-[#718FA8]">
                  Приглашаем вас
                </p>

                <p className="mt-2 text-[8px] text-[#8295A5]">
                  Разделить с нами этот особенный день
                </p>

                <div className="absolute bottom-0 left-0 right-0 h-[110px] bg-gradient-to-t from-[#DCEAF4] to-transparent" />

                <div className="absolute bottom-5 z-10 font-serif text-sm italic text-[#718FA8]">
                  With love ♡
                </div>
              </div>
            </div>
          </motion.div>

          {/* FLOATING NOTIFICATIONS */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[-2%] top-[28%] z-20 flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-3 shadow-xl sm:right-[-8%] sm:p-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C5D8E6] text-xl text-[#8DAFC7]">
              ✓
            </span>

            <div>
              <p className="text-[10px] font-semibold sm:text-sm">
                Гость подтвердил участие
              </p>
              <p className="mt-1 text-[9px] text-[#9BAAB5] sm:text-xs">
                Ответ на приглашение
              </p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[8%] left-[-3%] z-20 flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-3 shadow-xl sm:left-[-8%] sm:p-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C5D8E6] text-xl text-[#8DAFC7]">
              ♡
            </span>

            <div>
              <p className="text-[10px] font-semibold sm:text-sm">
                Ваш праздник
              </p>
              <p className="mt-1 text-[9px] text-[#9BAAB5] sm:text-xs">
                В одном красивом стиле
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DESIGNS */}
      <section
        id="designs"
        className="relative overflow-hidden border-t border-[#E8DCD2] bg-[#FBF7F2] px-5 py-20 md:px-10 md:py-28"
      >
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#EAD9CE]/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1400px]">
          <div className="text-center">
            <p className="text-xs tracking-[0.35em] text-[#A98672]">
              OUR COLLECTION
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#514139] sm:text-5xl">
              Дизайны для вашей истории
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#88796F]">
              Коллекция приглашений, созданных с любовью к каждой детали.
              Выберите оформление, которое расскажет вашу историю.
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-9 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full border px-5 py-3 text-xs transition ${
                  activeCategory === category.id
                    ? "border-[#E8D6C7] bg-[#EEDFD2] text-[#59473C]"
                    : "border-[#E8DCD2] bg-white/60 text-[#817168] hover:bg-white"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* TEMPLATE GRID */}
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
            {filteredTemplates.map((template, index) => (
              <motion.article
                key={template.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 5) * 0.07,
                }}
                whileHover={{ y: -6 }}
                className="group min-w-0 text-center"
              >
                <div
                  className="relative mx-auto aspect-[3/4.5] w-full overflow-hidden rounded-xl p-3 shadow-md transition duration-500 group-hover:shadow-xl sm:p-4"
                  style={{ background: template.background }}
                >
                  <div
                    className="absolute inset-2 rounded-lg border sm:inset-3"
                    style={{ borderColor: `${template.accent}80` }}
                  />

                  <div
                    className="absolute left-0 top-0 h-20 w-20 rounded-full opacity-30 blur-2xl"
                    style={{ backgroundColor: template.accent }}
                  />

                  <div
                    className="absolute bottom-0 right-0 h-24 w-24 rounded-full opacity-20 blur-2xl"
                    style={{ backgroundColor: template.accent }}
                  />

                  <div
                    className="relative flex h-full flex-col items-center justify-center px-2 text-center"
                    style={{ color: template.text }}
                  >
                    <span
                      className="text-2xl sm:text-3xl"
                      style={{ color: template.accent }}
                    >
                      {template.ornament}
                    </span>

                    <p className="mt-5 text-[7px] tracking-[0.3em] sm:text-[9px]">
                      СВАДЬБА
                    </p>

                    <div className="my-4 font-serif text-xl italic leading-tight sm:text-2xl">
                      Азамат
                      <br />
                      <span className="text-sm">&</span>
                      <br />
                      Айпери
                    </div>

                    <div
                      className="h-px w-8"
                      style={{ backgroundColor: template.accent }}
                    />

                    <p className="mt-4 text-[8px] tracking-[0.18em] sm:text-[9px]">
                      16 · 10 · 2027
                    </p>

                    <span
                      className="absolute bottom-4 text-2xl opacity-70"
                      style={{ color: template.accent }}
                    >
                      {template.ornament}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-serif text-lg text-[#514139] sm:text-xl">
                  {template.name}
                </h3>

                <p className="mt-1 text-[10px] text-[#8A7A70] sm:text-xs">
                  {template.description}
                </p>

                <a
                  href={`/create?design=${template.id}`}
                  className="mt-3 inline-flex rounded-full border border-[#DECBBB] px-5 py-2.5 text-xs text-[#59473C] transition hover:bg-[#EEDFD2]"
                >
                  Выбрать →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <p className="text-xs tracking-[0.3em] text-[#8DAFC7]">
              EVERYTHING IN ONE PLACE
            </p>

            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              Не просто приглашение
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: "✿",
                title: "Ваш уникальный дизайн",
                description:
                  "Имена, фотографии, дата, место проведения и красивые тексты.",
              },
              {
                icon: "♡",
                title: "Удобно для гостей",
                description:
                  "Гости открывают приглашение по ссылке и подтверждают участие.",
              },
              {
                icon: "✧",
                title: "Всё под контролем",
                description:
                  "Смотрите ответы гостей и количество приглашённых в одном месте.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-[#DCE7EF] bg-white/70 p-8 transition hover:shadow-lg"
              >
                <span className="text-3xl text-[#8DAFC7]">
                  {item.icon}
                </span>

                <h3 className="mt-6 font-serif text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#71808C]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how"
        className="bg-[#EAF2F8] px-6 py-20 md:px-12 md:py-24"
      >
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="text-xs tracking-[0.3em] text-[#8DAFC7]">
            EASY AS 1, 2, 3
          </p>

          <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
            Ваше приглашение за несколько шагов
          </h2>

          <div className="mt-14 grid gap-10 text-left md:grid-cols-3">
            {[
              [
                "01",
                "Выберите дизайн",
                "Найдите оформление, которое вам нравится.",
              ],
              [
                "02",
                "Добавьте детали",
                "Укажите имена, дату, место и фотографии.",
              ],
              [
                "03",
                "Поделитесь ссылкой",
                "Отправьте готовое приглашение близким.",
              ],
            ].map(([number, title, description], index) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <p className="font-serif text-5xl text-[#91B5D0]">
                  {number}
                </p>

                <h3 className="mt-5 font-serif text-2xl">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#71808C]">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE */}
      <section id="price" className="px-6 py-24 text-center">
        <p className="text-xs tracking-[0.3em] text-[#8DAFC7]">
          SIMPLE PRICING
        </p>

        <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
          Начните создавать бесплатно
        </h2>

        <p className="mt-5 text-sm text-[#71808C]">
          Создание и предварительный просмотр не требуют оплаты.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-10 max-w-sm rounded-3xl border border-[#DCE7EF] bg-white/80 p-9 shadow-xl shadow-[#8DAFC7]/10"
        >
          <p className="text-xs tracking-widest text-[#8DAFC7]">
            ONE INVITATION
          </p>

          <p className="mt-5 font-serif text-6xl">
            150 сом
          </p>

          <p className="mt-4 text-sm leading-6 text-[#71808C]">
            Разовая оплата за публикацию одного приглашения.
            Без подписки и оплаты за каждого гостя.
          </p>

          <a
            href="#designs"
            className="mt-8 block rounded-full bg-[#8DAFC7] px-7 py-4 text-sm text-white transition hover:bg-[#718FA8]"
          >
            Выбрать дизайн →
          </a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="bg-[#EAF2F8] px-6 py-14 text-center">
        <p className="font-serif text-3xl">
          Suiunchu<span className="text-[#91B5D0]">.</span>
        </p>

        <p className="mt-3 text-sm text-[#71808C]">
          Сүйүнчү — делитесь самыми счастливыми новостями.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#DCE7EF] px-6 py-8">
        <div className="mx-auto flex max-w-[1250px] flex-col gap-5 text-center text-xs text-[#71808C] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Suiunchu. Все права защищены.</p>

          <div className="flex justify-center gap-6">
            <a href="#features" className="hover:text-[#8DAFC7]">
              О сервисе
            </a>

            <a href="#price" className="hover:text-[#8DAFC7]">
              Стоимость
            </a>
          </div>

          <p>Made with love ♡</p>
        </div>
      </footer>
    </main>
  );
}

