import { Suspense } from "react";
import { DetailSkeleton } from "@/components/Skeleton";
import { getContent } from "@/lib/server/content";
import { LawDetail } from "@/screens/LawDetail";

/** The build needs at least one page here even before any law is served; "none" shows "not found". */
export function generateStaticParams() {
  const ids = [...getContent().sources.keys()];
  return (ids.length > 0 ? ids : ["none"]).map((sourceId) => ({ sourceId }));
}

type Params = Promise<{ sourceId: string }>;

// Reading the URL suspends, so it sits inside its own boundary and navigation shows the skeleton at once.
export default function Page({ params }: { params: Params }) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <Screen params={params} />
    </Suspense>
  );
}

async function Screen({ params }: { params: Params }) {
  const { sourceId } = await params;
  return <LawDetail sourceId={sourceId} />;
}
