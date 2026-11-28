import { notFound } from "next/navigation";
import { Score } from "../../components/Score";
import { Shell } from "../../components/Shell";
import { DIRECTIONS, DIR_KEYS, isDirKey } from "../../directions";

export function generateStaticParams() {
  return DIR_KEYS.map((dir) => ({ dir }));
}

export async function generateMetadata({ params }: { params: Promise<{ dir: string }> }) {
  const { dir } = await params;
  return { title: isDirKey(dir) ? `Score · ${DIRECTIONS[dir].name}` : "Eddy" };
}

export default async function Page({ params }: { params: Promise<{ dir: string }> }) {
  const { dir } = await params;
  if (!isDirKey(dir)) notFound();
  return (
    <Shell dir={dir} active="analyse">
      <Score dir={dir} />
    </Shell>
  );
}
