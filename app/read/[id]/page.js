import { notFound } from "next/navigation";
import { getAllWorks } from "../../../lib/works";
import ReaderPage from "../../../components/ReaderPage";

export function generateStaticParams() {
  return getAllWorks().map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const work = getAllWorks().find((w) => w.id === id);
  if (!work) return { title: "Not found — Lili" };
  return {
    title: `${work.title} — Lili`,
    description: work.excerpt.replace(/\n/g, " ").slice(0, 160),
  };
}

export default async function ReadPage({ params }) {
  const { id } = await params;
  const works = getAllWorks();
  const idx = works.findIndex((w) => w.id === id);
  if (idx === -1) notFound();

  const work = works[idx];
  const prev = works[(idx - 1 + works.length) % works.length];
  const next = works[(idx + 1) % works.length];

  return (
    <ReaderPage
      work={work}
      prev={{ id: prev.id, title: prev.title }}
      next={{ id: next.id, title: next.title }}
      num={idx + 1}
    />
  );
}
