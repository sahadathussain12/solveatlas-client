import Link from "next/link";
import EmptyState from "@/components/EmptyState";

// No fake experts. This page fills from real helpful contributors later.
export default function Experts() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">Trusted Contributors & Experts</h1>
      <p className="text-slate-600 mt-2">
        People whose solutions really helped others will appear here. Expert labels are given
        only after moderator review — never bought, never faked.
      </p>
      <div className="mt-8">
        <EmptyState title="No experts yet" text="SolveAtlas is new. Help solve problems, get helpful votes, and become one of the first trusted contributors." />
      </div>
      <p className="text-center mt-6"><Link className="btn" href="/explore">Help Solve a Problem</Link></p>
    </section>
  );
}
