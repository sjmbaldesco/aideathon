/**
 * Placeholder in the shape of a detail screen (back button, title, a card, a list),
 * shown while a lesson, topic or law page reads its URL. Nothing jumps when it arrives.
 */
export function DetailSkeleton() {
  return (
    <div className="in" aria-busy="true">
      <div className="skel" style={{ width: 44, height: 44, borderRadius: 999 }} />
      <div className="skel" style={{ height: 34, width: "75%" }} />
      <div className="skel" style={{ width: "45%" }} />
      <div className="skel" style={{ height: 200, borderRadius: 22 }} />
      <div className="skel" style={{ height: 64, borderRadius: 20 }} />
      <div className="skel" style={{ height: 64, borderRadius: 20 }} />
    </div>
  );
}
