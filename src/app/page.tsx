import { getContent } from "@/lib/server/content";

/**
 * Placeholder until the approved screens are built. It states plainly what
 * this build contains so nobody mistakes it for the finished app.
 */
export default function Home() {
  const content = getContent();
  const rows = [
    ["Content release", `${content.releaseVersion} (${content.mode})`],
    ["Lessons ready", String(content.lessons.size)],
    ["Practice questions ready", String(content.questions.size)],
  ];
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">LawLo</h1>
        <p className="mt-2 text-lg">Know your rights. Learn by doing.</p>
      </div>
      <p>
        The screens are still being designed. This build contains the content checks, scoring, the Ask
        pipeline and the voice endpoints, without the student-facing app.
      </p>
      <dl className="divide-y divide-black/10 rounded-xl border border-black/10">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 px-4 py-3 text-sm">
            <dt>{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm">
        No lesson content has been source-checked or legally reviewed yet.{" "}
        <a className="underline" href="/api/health">
          Check which services are connected.
        </a>
      </p>
    </main>
  );
}
