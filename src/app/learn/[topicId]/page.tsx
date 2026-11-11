import { getContent } from "@/lib/server/content";
import { TopicScreen } from "@/screens/TopicScreen";

export function generateStaticParams() {
  return getContent().topics.map((topic) => ({ topicId: topic.id }));
}

export default async function Page({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  return <TopicScreen topicId={topicId} />;
}
