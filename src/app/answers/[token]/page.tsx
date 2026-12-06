import { notFound } from "next/navigation";
import { Suspense } from "react";
import { db } from "@/lib/db";

async function Content({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(token)) notFound();

  const client = db();
  const { data: invitation, error } = await client
    .from("invitations")
    .select("id, bride, groom")
    .eq("owner_token", token)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!invitation) notFound();

  const { data: answers, error: answersError } = await client
    .from("rsvps")
    .select("id, name, attending, guests, note")
    .eq("invitation_id", invitation.id)
    .order("created_at", { ascending: false });
  if (answersError) throw new Error(answersError.message);

  const coming = answers.filter((a) => a.attending);
  const total = coming.reduce((sum, a) => sum + a.guests, 0);

  return (
    <>
      <h1 className="font-serif text-3xl">
        {invitation.groom} & {invitation.bride}
      </h1>
      <p className="mt-1 text-sm text-[#71808C]">Ответы гостей. Обновите страницу, чтобы увидеть новые.</p>

      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        {[
          ["Придут, человек", total],
          ["Ответили «да»", coming.length],
          ["Не смогут", answers.length - coming.length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-3xl">{value}</p>
            <p className="mt-1 text-xs text-[#71808C]">{label}</p>
          </div>
        ))}
      </div>

      {answers.length === 0 && <p className="mt-8 text-center text-sm">Пока никто не ответил.</p>}

      <ul className="mt-6 space-y-3">
        {answers.map((a) => (
          <li key={a.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex justify-between gap-4">
              <span className="break-words font-medium">{a.name}</span>
              <span className="shrink-0 text-sm">{a.attending ? `Придёт · ${a.guests} чел.` : "Не сможет"}</span>
            </div>
            {a.note && <p className="mt-2 break-words text-sm text-[#71808C]">{a.note}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ token: string }> }) {
  return (
    <main className="min-h-screen bg-[#F3F8FC] px-5 py-10 text-[#354653]">
      <div className="mx-auto max-w-xl">
        <Suspense fallback={<p>Загрузка…</p>}>
          <Content params={params} />
        </Suspense>
      </div>
    </main>
  );
}
