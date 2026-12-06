import { notFound } from "next/navigation";
import { Suspense } from "react";
import RsvpView from "@/app/invitation/botanical/RsvpView";
import { getInvitation } from "@/lib/db";

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getInvitation(slug);
  if (!data) notFound();
  return <RsvpView data={data} backHref={`/i/${slug}`} slug={slug} />;
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="p-10 text-center">Загрузка…</p>}>
      <Content params={params} />
    </Suspense>
  );
}
