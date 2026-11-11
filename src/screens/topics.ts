import type { IconName } from "@/components/Icon";
import type { TrustLabel } from "@/lib/content/release";
import type { PublicContent, PublicLesson } from "@/lib/content/views";
import { lessonState, type Progress } from "@/lib/ui/store";

type Topic = PublicContent["topics"][number];

/** Each topic's icon and colours, from the approved mockups. */
export const topicLook: Record<Topic["icon"], { icon: IconName; bg: string; fg: string }> = {
  bus: { icon: "bus", bg: "var(--b-mangga)", fg: "var(--b-ink)" },
  school: { icon: "school", bg: "var(--b-dagat-50)", fg: "var(--b-dagat-deep)" },
  shield: { icon: "shield", bg: "var(--b-gumamela-50)", fg: "var(--b-gumamela-deep)" },
  lock: { icon: "lock", bg: "var(--b-pandan-50)", fg: "var(--b-pandan-deep)" },
  home: { icon: "house", bg: "var(--b-ube-50)", fg: "var(--b-ube)" },
};

export function lessonsOf(content: PublicContent, topic: Topic): PublicLesson[] {
  return topic.lessonIds.flatMap((lid) => content.lessons.filter((l) => l.id === lid));
}

/** Lessons in the order the topics list them. */
export function orderedLessons(content: PublicContent): PublicLesson[] {
  return content.topics.flatMap((topic) => lessonsOf(content, topic));
}

export function doneCount(lessons: PublicLesson[], progress: Progress): number {
  return lessons.filter((l) => lessonState(progress[l.id], l.questions.map((q) => q.id)) === "done").length;
}

const trustOrder: TrustLabel[] = ["ai_draft_unchecked", "draft_unchecked", "source_checked", "legal_reviewed"];

/** The least-reviewed status in a group, so a group is never shown as better than its weakest part. */
export function weakestTrust(labels: TrustLabel[]): TrustLabel | null {
  if (labels.length === 0) return null;
  return labels.reduce((a, b) => (trustOrder.indexOf(a) <= trustOrder.indexOf(b) ? a : b));
}
