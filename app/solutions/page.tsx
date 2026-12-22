"use client";
import { useEffect, useState } from "react";
import SolutionCard from "@/components/SolutionCard";
import EmptyState from "@/components/EmptyState";
import { exampleSolutions } from "@/lib/data";
import { getSolutions } from "@/lib/api";
import type { Solution } from "@/lib/types";

// Solution library: search saved solutions that helped people.
export default function Solutions() {
  const [real, setReal] = useState<Solution[]>([]);
  const [search, setSearch] = useState("");
  useEffect(() => { getSolutions().then(setReal); }, []);
  const source = real.length ? real : exampleSolutions;
  const list = source.filter((s) => s.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">Solution Library</h1>
      <p className="text-slate-600 mt-2">Solutions people shared, saved so the next person finds the answer fast.</p>
      <input className="input mt-6" placeholder="Search solutions... e.g. Wi-Fi" value={search} onChange={(e) => setSearch(e.target.value)} />
      {!real.length && <p className="text-slate-500 text-sm mt-4">Showing example solutions until real solutions are posted.</p>}
      <div className="space-y-4 mt-6">
        {list.length
          ? list.map((s) => <SolutionCard key={s._id} s={s} />)
          : <EmptyState title="No solutions found" text="Try another search word." />}
      </div>
    </section>
  );
}
