import { Suspense } from "react";
import { DetailSkeleton } from "@/components/Skeleton";
import { getContent } from "@/lib/server/content";
import { TopicScreen } from "@/screens/TopicScreen";

export function generateStaticParams() {
  return getContent().topics.map((topic) => ({ topicId: topic.id }));
}

type Params = Promise<{ topicId: string }>;

// Reading the URL suspends, so it sits inside its own boundary and navigation shows the skeleton at once.
export default function Page({ params }: { params: Params }) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Screen params={params} />
    </Suspense>
  );
}

async function Screen({ params }: { params: Params }) {
  const { topicId } = await params;
  return <TopicScreen topicId={topicId} />;
}
