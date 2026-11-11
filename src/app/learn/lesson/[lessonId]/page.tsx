import { getContent } from "@/lib/server/content";
import { LessonFlow } from "@/screens/LessonFlow";

/** The build needs at least one page here even before any lesson is served; "none" shows "not found". */
export function generateStaticParams() {
  const ids = [...getContent().lessons.keys()];
  return (ids.length > 0 ? ids : ["none"]).map((lessonId) => ({ lessonId }));
}

export default async function Page({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  return <LessonFlow lessonId={lessonId} />;
}
