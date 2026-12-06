"use client";

import Link from "next/link";
import { useState } from "react";
import LangSwitch from "./LangSwitch";
import { submitRsvp } from "@/app/actions";
import { script, serif, useLang, type Invitation } from "./shared";

const TEXT = {
  ru: {
    back: "← Приглашение",
    label: "Подтверждение участия",
    title: "Вы придёте на той?",
    hint: "Ваш ответ поможет нам подготовиться.",
    name: "Имя и фамилия *",
    namePlaceholder: "Напишите ваше имя",
    attend: "Вы будете? *",
    yes: "Приду",
    no: "Не смогу",
    count: "Сколько всего человек придёт?",
    countHint: "Считайте и себя.",
    note: "Пожелание или комментарий",
    notePlaceholder: "Если хотите, оставьте сообщение",
    send: "Отправить ответ",
    required: "* Обязательные поля",
    received: "Ваш ответ принят",
    thanks: "Спасибо!",
    seeYou: "Мы ждём вас!",
    sorry: "Жаль, что не получится.",
    yours: "Ваш ответ",
    participation: "Участие",
    guests: "Количество гостей",
    people: (n: number) => `${n} чел.`,
    edit: "Изменить ответ",
    demo: "Демо-режим: ответ пока никуда не отправляется.",
    love: "С любовью,",
    sending: "Отправляем…",
    failed: "Не получилось отправить. Попробуйте ещё раз.",
  },
  ky: {
    back: "← Чакыруу",
    label: "Катышууну ырастоо",
    title: "Тойго келесизби?",
    hint: "Жообуңуз бизге даярданууга жардам берет.",
    name: "Аты-жөнүңүз *",
    namePlaceholder: "Атыңызды жазыңыз",
    attend: "Катышасызбы? *",
    yes: "Келем",
    no: "Келе албайм",
    count: "Жалпы канча адам келесиз?",
    countHint: "Өзүңүздү кошуп эсептеңиз.",
    note: "Каалооңуз же эскертүүңүз",
    notePlaceholder: "Кааласаңыз, билдирүү калтырыңыз",
    send: "Жоопту жөнөтүү",
    required: "* Милдеттүү талаалар",
    received: "Жообуңуз кабыл алынды",
    thanks: "Рахмат!",
    seeYou: "Сизди күтөбүз!",
    sorry: "Келе албай турганыңыз өкүнүчтүү.",
    yours: "Сиздин жообуңуз",
    participation: "Катышуу",
    guests: "Коноктордун саны",
    people: (n: number) => `${n} адам`,
    edit: "Жоопту өзгөртүү",
    demo: "Демо-режим: жооп азырынча эч жакка жөнөтүлбөйт.",
    love: "Сүйүү менен,",
    sending: "Жөнөтүлүүдө…",
    failed: "Жөнөтүлбөй калды. Кайра аракет кылыңыз.",
  },
};

const field = "mt-2 w-full rounded-md border border-[#cfd5c8] bg-white px-4 py-3.5 text-base outline-none focus:border-[#4c5743]";
const primary = "w-full rounded-md bg-[#4c5743] py-4 text-sm font-medium text-white";

export default function RsvpView({
  data,
  backHref,
  slug,
}: {
  data: Invitation;
  backHref: string;
  slug?: string; // без slug это демо: ответ не сохраняется
}) {
  const [lang, setLang] = useLang();
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [count, setCount] = useState(1);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [rsvpId, setRsvpId] = useState<string>();
  const t = TEXT[lang];
  const couple = `${data.groom} & ${data.bride}`;

  const choice = (active: boolean) =>
    `rounded-md border py-3.5 text-sm ${
      active ? "border-[#4c5743] bg-[#e9eedf] font-medium" : "border-[#cfd5c8] bg-white"
    }`;

  return (
    <main lang={lang} className="min-h-screen bg-[#e9ebe3] text-[#3f4737]">
      <div className="mx-auto flex min-h-screen max-w-[430px] flex-col bg-[#fbfcf7]">
        <nav className="flex items-center justify-between px-6 py-3 text-sm">
          <Link href={backHref}>{t.back}</Link>
          <LangSwitch lang={lang} onChange={setLang} />
        </nav>
        <div className="h-[132px] bg-[#dde6df] bg-[url('/templates/botanical/hero.png')] bg-cover bg-center" />
        <p className={`${script.className} px-6 pt-5 text-center text-[38px]`}>{couple}</p>

        <div className="flex-1 px-6 py-8">
          {sent ? (
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.15em] text-[#747c6b]">{t.received}</p>
              <h1 className={`${serif.className} mt-3 text-5xl`}>{t.thanks}</h1>
              <p className="mt-3 text-[#747c6b]">{attending ? t.seeYou : t.sorry}</p>

              <dl className="mt-8 space-y-4 rounded-md bg-[#edf0e7] p-5 text-left text-sm">
                <p className="text-xs uppercase">{t.yours}</p>
                <div className="flex justify-between">
                  <dt>{t.participation}</dt>
                  <dd className="font-medium">{attending ? t.yes : t.no}</dd>
                </div>
                {attending && (
                  <div className="flex justify-between">
                    <dt>{t.guests}</dt>
                    <dd className="font-medium">{t.people(count)}</dd>
                  </div>
                )}
              </dl>

              {slug ? <div className="h-6" /> : <p className="my-6 text-xs text-[#9b625c]">{t.demo}</p>}
              <button type="button" onClick={() => setSent(false)} className={primary}>
                {t.edit}
              </button>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!slug) return setSent(true);
                setPending(true);
                setFailed(false);
                try {
                  const result = await submitRsvp(slug, { id: rsvpId, name, attending, guests: count, note });
                  if (result.ok) {
                    setRsvpId(result.id);
                    setSent(true);
                  } else setFailed(true);
                } catch {
                  setFailed(true);
                }
                setPending(false);
              }}
              className="space-y-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-[#747c6b]">{t.label}</p>
                <h1 className={`${serif.className} mt-2 text-[38px] leading-tight`}>{t.title}</h1>
                <p className="mt-2 text-sm text-[#747c6b]">{t.hint}</p>
              </div>

              <label className="block text-sm font-medium">
                {t.name}
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePlaceholder} className={`${field} font-normal`} />
              </label>

              <fieldset>
                <legend className="mb-2 text-sm font-medium">{t.attend}</legend>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" aria-pressed={attending} onClick={() => setAttending(true)} className={choice(attending)}>{t.yes}</button>
                  <button type="button" aria-pressed={!attending} onClick={() => setAttending(false)} className={choice(!attending)}>{t.no}</button>
                </div>
              </fieldset>

              {attending && (
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">{t.count}</legend>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((n) => (
                      <button key={n} type="button" aria-pressed={count === n} onClick={() => setCount(n)} className={`rounded-md border py-3 ${count === n ? "border-[#4c5743] bg-[#4c5743] text-white" : "border-[#cfd5c8] bg-white"}`}>
                        {n}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#747c6b]">{t.countHint}</p>
                </fieldset>
              )}

              <label className="block text-sm font-medium">
                {t.note}
                <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t.notePlaceholder} className={`${field} font-normal`} />
              </label>

              {failed && <p role="alert" className="text-center text-sm text-[#9b3d35]">{t.failed}</p>}
              <button type="submit" disabled={pending} className={`${primary} disabled:opacity-60`}>
                {pending ? t.sending : t.send}
              </button>
              <p className="text-center text-xs text-[#747c6b]">{t.required}</p>
            </form>
          )}
        </div>

        <footer className="pb-10 text-center">
          <p className={`${serif.className} text-lg`}>{t.love}</p>
          <p className={`${script.className} text-3xl`}>{couple}</p>
        </footer>
      </div>
    </main>
  );
}
