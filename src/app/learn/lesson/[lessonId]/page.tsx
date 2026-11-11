import { Suspense } from "react";
import { DetailSkeleton } from "@/components/Skeleton";
import { getContent } from "@/lib/server/content";
import { LessonFlow } from "@/screens/LessonFlow";

/** The build needs at least one page here even before any lesson is served; "none" shows "not found". */
export function generateStaticParams() {
  const ids = [...getContent().lessons.keys()];
  return (ids.length > 0 ? ids : ["none"]).map((lessonId) => ({ lessonId }));
}

type Params = Promise<{ lessonId: string }>;

// Reading the URL suspends, so it sits inside its own boundary and navigation shows the skeleton at once.
export default function Page({ params }: { params: Params }) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Screen params={params} />
    </Suspense>
  );
}

async function Screen({ params }: { params: Params }) {
  const { lessonId } = await params;
  return <LessonFlow lessonId={lessonId} />;
}
