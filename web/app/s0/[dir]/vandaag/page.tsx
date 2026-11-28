import { notFound } from "next/navigation";
import { Shell } from "../../components/Shell";
import { Vandaag } from "../../components/Vandaag";
import { DIRECTIONS, DIR_KEYS, isDirKey } from "../../directions";
import { weekFor } from "../../model";

export function generateStaticParams() {
  return DIR_KEYS.map((dir) => ({ dir }));
}

export async function generateMetadata({ params }: { params: Promise<{ dir: string }> }) {
  const { dir } = await params;
  return { title: isDirKey(dir) ? `Vandaag · ${DIRECTIONS[dir].name}` : "Eddy" };
}

export default async function Page({ params, searchParams }: { params: Promise<{ dir: string }>; searchParams: Promise<{ status?: string }> }) {
  const { dir } = await params;
  const { status } = await searchParams;
  if (!isDirKey(dir)) notFound();
  const busy = status === "drukke-week";
  return (
    <Shell dir={dir} active="vandaag">
      <Vandaag key={busy ? "busy" : "normal"} dir={dir} week={weekFor(busy)} />
    </Shell>
  );
}
