
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { createInvitation } from "@/app/actions";

const designs = [
  {
    id: "kyzgaldak",
    name: "Кызгалдак",
    background: "linear-gradient(145deg, #f8e5e0, #fff8f2 55%, #e9c8c1)",
    accent: "#9B625C",
    text: "#633F3B",
    ornament: "❀",
  },
  {
    id: "ethno",
    name: "Этно",
    background: "linear-gradient(160deg, #f8e8d0, #fff8ed 60%, #d8c09d)",
    accent: "#A77B45",
    text: "#684A30",
    ornament: "❈",
  },
  {
    id: "burgundy",
    name: "Бургунди",
    background: "linear-gradient(145deg, #380916, #751D32 55%, #3C0B19)",
    accent: "#E4C58A",
    text: "#FFF1DD",
    ornament: "✧",
  },
  {
    id: "silk",
    name: "Шёлк",
    background: "linear-gradient(145deg, #e9d9c9, #fffaf2 45%, #e7d4c4)",
    accent: "#B68B70",
    text: "#725445",
    ornament: "✿",
  },
  {
    id: "hydrangea",
    name: "Гортензии",
    background: "linear-gradient(145deg, #d8e5f5, #f8faff 55%, #b9cde8)",
    accent: "#7898C0",
    text: "#3F587B",
    ornament: "❀",
  },
  {
    id: "sky",
    name: "Небесный",
    background: "linear-gradient(160deg, #f3d9c9, #fff7ee 55%, #c7d7e8)",
    accent: "#B88779",
    text: "#74564D",
    ornament: "☼",
  },
  {
    id: "minimalism",
    name: "Минимализм",
    background: "linear-gradient(145deg, #eee5d9, #fffdf8 55%, #e5d8c8)",
    accent: "#B49A7A",
    text: "#665747",
    ornament: "○",
  },
  {
    id: "mountains",
    name: "Горы",
    background: "linear-gradient(180deg, #dce8f2, #f8f6ed 55%, #9eb5c6)",
    accent: "#6D879D",
    text: "#3F566B",
    ornament: "⌁",
  },
  {
    id: "botanica",
    name: "Ботаника",
    background: "linear-gradient(145deg, #dce5d5, #fffaf0 50%, #c4d2bd)",
    accent: "#809477",
    text: "#4C604B",
    ornament: "❧",
  },
  {
    id: "pearl",
    name: "Pearl Heart",
    background: "linear-gradient(145deg, #e8dfd6, #fffdf9 50%, #e4d7ca)",
    accent: "#B9A28F",
    text: "#725F52",
    ornament: "♡",
  },
];

export default function CreatePage() {
      const router = useRouter();
  const [design, setDesign] = useState("kyzgaldak");
  const [bride, setBride] = useState("Айпери");
  const [groom, setGroom] = useState("Азамат");
  const [date, setDate] = useState("2027-10-16");
  const [time, setTime] = useState("16:00");
  const [venue, setVenue] = useState("Ресторан");
  const [address, setAddress] = useState("г. Бишкек");
  const [message, setMessage] = useState(
    "С огромной радостью приглашаем вас разделить с нами самый счастливый день нашей жизни!"
  );
  const [photo, setPhoto] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [links, setLinks] = useState<{ guests: string; answers: string } | null>(null);

  const saveInvitation = async () => {
    setSaving(true);
    setSaveError("");
    try {
      const result = await createInvitation({ design, bride, groom, date, time, venue, address, message });
      if (result.ok) {
        const origin = window.location.origin;
        setLinks({
          guests: `${origin}/i/${result.slug}`,
          answers: `${origin}/answers/${result.token}`,
        });
      } else setSaveError(result.error);
    } catch {
      setSaveError("Нет связи с сервером. Попробуйте ещё раз.");
    }
    setSaving(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedDesign = params.get("design");

    if (designs.some((item) => item.id === selectedDesign)) {
      setDesign(selectedDesign!);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo);
    };
  }, [photo]);

  const selected = designs.find((item) => item.id === design) ?? designs[0];

    const openInvitation = () => {
    const invitationData = {
      design,
      bride,
      groom,
      date,
      time,
      venue,
      address,
      message,
      photo,
    };

    sessionStorage.setItem(
      "suiunchu-invitation",
      JSON.stringify(invitationData)
    );

    router.push("/invitation/botanical");
  };

  const formattedDate = date
    ? date.split("-").reverse().join(".")
    : "Дата свадьбы";

  return (
    <main className="min-h-screen bg-[#F3F8FC] text-[#354653]">
      <header className="border-b border-[#DCE7EF] bg-white/90 px-5 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="font-serif text-2xl font-semibold">
            Suiunchu<span className="text-[#91B5D0]">.</span>
          </a>
          <span className="text-xs text-[#8295A5]">
            Создание приглашения
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="mb-10">
          <p className="text-xs tracking-[0.25em] text-[#8DAFC7]">
            YOUR SPECIAL DAY
          </p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl">
            Создайте своё приглашение
          </h1>
          <p className="mt-3 text-sm text-[#71808C]">
            Заполните информацию и наблюдайте, как меняется ваш дизайн.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <section className="space-y-7">
            <div className="rounded-3xl border border-[#DCE7EF] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl">1. Выберите дизайн</h2>
              <p className="mt-2 text-sm text-[#8295A5]">
                Выберите оформление для вашего приглашения.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {designs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDesign(item.id)}
                    className={`rounded-2xl border-2 p-2 text-left transition ${
                      design === item.id
                        ? "border-[#8DAFC7] bg-[#F3F8FC]"
                        : "border-transparent bg-[#F7F9FB] hover:border-[#DCE7EF]"
                    }`}
                  >
                    <div
                      className="flex h-24 items-center justify-center rounded-xl"
                      style={{ background: item.background }}
                    >
                      <span
                        className="font-serif text-4xl"
                        style={{ color: item.accent }}
                      >
                        {item.ornament}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium">{item.name}</p>
                    {design === item.id && (
                      <p className="mt-1 text-[10px] text-[#8DAFC7]">
                        Выбран ✓
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#DCE7EF] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl">2. Имена молодожёнов</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  Имя невесты
                  <input
                    value={bride}
                    onChange={(e) => setBride(e.target.value)}
                    placeholder="Имя невесты"
                    className="mt-2 w-full rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-3 outline-none focus:border-[#8DAFC7]"
                  />
                </label>
                <label className="text-sm">
                  Имя жениха
                  <input
                    value={groom}
                    onChange={(e) => setGroom(e.target.value)}
                    placeholder="Имя жениха"
                    className="mt-2 w-full rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-3 outline-none focus:border-[#8DAFC7]"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-3xl border border-[#DCE7EF] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl">3. Дата и время</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  Дата свадьбы
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-3 outline-none focus:border-[#8DAFC7]"
                  />
                </label>
                <label className="text-sm">
                  Время начала
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-3 outline-none focus:border-[#8DAFC7]"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-3xl border border-[#DCE7EF] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl">4. Место проведения</h2>
              <div className="mt-5 space-y-4">
                <label className="block text-sm">
                  Название ресторана
                  <input
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="Название ресторана"
                    className="mt-2 w-full rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-3 outline-none focus:border-[#8DAFC7]"
                  />
                </label>
                <label className="block text-sm">
                  Адрес
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Город, улица, адрес"
                    className="mt-2 w-full rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-3 outline-none focus:border-[#8DAFC7]"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-3xl border border-[#DCE7EF] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl">5. Текст приглашения</h2>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="mt-5 w-full resize-y rounded-xl border border-[#DCE7EF] bg-[#F9FBFD] p-4 text-sm leading-7 outline-none focus:border-[#8DAFC7]"
                placeholder="Напишите текст приглашения..."
              />
            </div>

            <div className="rounded-3xl border border-[#DCE7EF] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl">
                6. Фотография молодожёнов
              </h2>
              <p className="mt-2 text-sm text-[#8295A5]">
                Добавьте фотографию для вашего приглашения.
              </p>

              <div className="mt-5">
                <label className="inline-flex cursor-pointer items-center rounded-full bg-[#8DAFC7] px-6 py-3 text-sm text-white transition hover:bg-[#718FA8]">
                  {photo ? "Заменить фотографию" : "Загрузить фотографию"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;

                      if (!file.type.startsWith("image/")) {
                        alert("Пожалуйста, выберите изображение.");
                        return;
                      }

                      if (file.size > 10 * 1024 * 1024) {
                        alert("Размер фотографии не должен превышать 10 МБ.");
                        return;
                      }

                      setPhoto(URL.createObjectURL(file));
                      e.target.value = "";
                    }}
                  />
                </label>

                {photo && (
                  <button
                    type="button"
                    onClick={() => setPhoto(null)}
                    className="ml-3 text-sm text-red-400 hover:text-red-600"
                  >
                    Удалить
                  </button>
                )}
              </div>

              {photo && (
                <img
                  src={photo}
                  alt="Фотография молодожёнов"
                  className="mt-5 h-52 w-full rounded-2xl object-cover"
                />
              )}
            </div>
                        <button
              type="button"
              onClick={openInvitation}
              className="w-full rounded-full bg-[#8DAFC7] px-7 py-4 text-sm font-medium text-white shadow-lg transition hover:bg-[#718FA8]"
            >
              Посмотреть приглашение →
            </button>

            <button
              type="button"
              onClick={saveInvitation}
              disabled={saving}
              className="w-full rounded-full border border-[#8DAFC7] bg-white px-7 py-4 text-sm font-medium text-[#4f748f] disabled:opacity-60"
            >
              {saving ? "Сохраняем…" : "Сохранить и получить ссылки"}
            </button>

            {saveError && (
              <p role="alert" className="text-sm text-red-500">{saveError}</p>
            )}

            {links && (
              <div className="space-y-4 rounded-3xl border border-[#DCE7EF] bg-white p-6 text-sm">
                <p>
                  Ссылка для гостей:
                  <a href={links.guests} target="_blank" rel="noreferrer" className="block break-all underline">{links.guests}</a>
                </p>
                <p>
                  Ответы гостей (только для вас, сохраните эту ссылку):
                  <a href={links.answers} target="_blank" rel="noreferrer" className="block break-all underline">{links.answers}</a>
                </p>
                <p className="text-xs text-[#8295A5]">
                  Фотография пока не сохраняется. Изменения в форме после сохранения создадут новое приглашение.
                </p>
              </div>
            )}
          </section>

          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl">Предпросмотр</h2>
              <span className="rounded-full bg-[#E2EDF5] px-3 py-2 text-[10px] text-[#718FA8]">
                LIVE PREVIEW
              </span>
            </div>

            <motion.div
              key={design}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mx-auto min-h-[650px] max-w-[390px] overflow-hidden rounded-[28px] p-8 text-center shadow-2xl"
              style={{
                background: selected.background,
                color: selected.text,
              }}
            >
              <div
                className="pointer-events-none absolute inset-3 rounded-[20px] border"
                style={{ borderColor: `${selected.accent}80` }}
              />

              <div
                className="relative mt-12 text-xs tracking-[0.35em]"
                style={{ color: selected.accent }}
              >
                SAVE THE DATE
              </div>

              <div
                className="relative mt-12 font-serif text-4xl italic leading-tight"
                style={{ color: selected.text }}
              >
                {bride || "Имя невесты"}
                <br />
                <span className="text-2xl">&</span>
                <br />
                {groom || "Имя жениха"}
              </div>

              <div
                className="relative mt-7 text-sm tracking-[0.2em]"
                style={{ color: selected.accent }}
              >
                ♡ {formattedDate} ♡
              </div>

              <div
                className="relative mx-auto mt-7 h-px w-20"
                style={{ backgroundColor: selected.accent }}
              />

              {photo ? (
                <motion.img
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  src={photo}
                  alt="Молодожёны"
                  className="relative mx-auto mt-10 h-48 w-full max-w-[260px] rounded-2xl object-cover shadow-lg"
                />
              ) : (
                <div
                  className="relative mt-10 text-6xl"
                  style={{ color: selected.accent }}
                >
                  {selected.ornament}
                </div>
              )}

              <p className="relative mt-8 font-serif text-2xl italic">
                Дорогие гости!
              </p>

              <p className="relative mx-auto mt-5 max-w-[260px] text-sm leading-7 opacity-90">
                {message}
              </p>

              <div className="relative mt-10">
                <p
                  className="text-xs tracking-[0.25em]"
                  style={{ color: selected.accent }}
                >
                  LOCATION
                </p>
                <p className="mt-4 font-serif text-xl">
                  {venue || "Место проведения"}
                </p>
                <p className="mt-2 text-xs opacity-80">
                  {address || "Адрес"}
                </p>
              </div>

              <div className="relative mt-8">
                <p className="text-xs opacity-80">Начало в</p>
                <p className="mt-2 font-serif text-3xl">
                  {time || "--:--"}
                </p>
              </div>

              <div
                className="relative mt-12 text-xs tracking-[0.2em]"
                style={{ color: selected.accent }}
              >
                С ЛЮБОВЬЮ ♡
              </div>
            </motion.div>

            <p className="mx-auto mt-4 max-w-[390px] text-center text-xs leading-6 text-[#8295A5]">
              Это предварительный макет. Чтобы получить ссылку для гостей,
              сохраните приглашение.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
