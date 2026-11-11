import { getContent } from "@/lib/server/content";
import { LawDetail } from "@/screens/LawDetail";

/** The build needs at least one page here even before any law is served; "none" shows "not found". */
export function generateStaticParams() {
  const ids = [...getContent().sources.keys()];
  return (ids.length > 0 ? ids : ["none"]).map((sourceId) => ({ sourceId }));
}

export default async function Page({ params }: { params: Promise<{ sourceId: string }> }) {
  const { sourceId } = await params;
  return <LawDetail sourceId={sourceId} />;
}
