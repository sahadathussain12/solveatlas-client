import {categories} from "@/lib/data";import Link from "next/link";
export default function Categories(){return(<section className="max-w-7xl mx-auto px-4 py-12"><h1 className="text-4xl font-extrabold">Categories</h1>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">{categories.map(c=>(<Link key={c.name} href="/explore" className="card p-6 hover:border-teal-400"><div className="text-4xl">{c.icon}</div><h3 className="font-bold mt-3">{c.name}</h3><p className="text-slate-600 text-sm">{c.desc}</p></Link>))}</div></section>)}
