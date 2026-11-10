/** Skeleton in the shapes of the screen that is loading, so nothing jumps when it arrives. */
export default function Loading() {
  return (
    <div className="in" aria-busy="true">
      <div className="skel" style={{ width: "40%" }} />
      <div className="skel" style={{ height: 34, width: "80%" }} />
      <div className="skel" style={{ height: 178, borderRadius: 26 }} />
      <div className="skel" style={{ width: "25%" }} />
      <div className="bento">
        <div className="skel" style={{ height: 194, borderRadius: 22, gridRow: "span 2" }} />
        <div className="skel" style={{ height: 92, borderRadius: 22 }} />
        <div className="skel" style={{ height: 92, borderRadius: 22 }} />
      </div>
    </div>
  );
}
