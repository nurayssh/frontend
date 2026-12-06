import { notFound } from "next/navigation";
import { Suspense } from "react";
import InvitationView from "@/app/invitation/botanical/InvitationView";
import { getInvitation } from "@/lib/db";

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getInvitation(slug);
  if (!data) notFound();
  return <InvitationView data={data} rsvpHref={`/i/${slug}/rsvp`} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="p-10 text-center">Загрузка…</p>}>
      <Content params={params} />
    </Suspense>
  );
}
