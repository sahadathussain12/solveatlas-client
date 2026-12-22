export default function NewProblem(){return(<section className="max-w-3xl mx-auto px-4 py-12"><h1 className="text-4xl font-extrabold">Share a Problem</h1>
<p className="text-slate-600 mt-2">Explain clearly. What did you already try?</p>
<form className="card p-6 md:p-8 space-y-4 mt-8">
<input className="input" placeholder="Problem title" required minLength={10}/>
<textarea className="input" rows={5} placeholder="Describe your problem in detail" required/>
<div className="grid md:grid-cols-2 gap-4"><select className="input"><option>Technology</option><option>Software</option><option>Internet</option><option>Education</option><option>Home</option><option>Business</option><option>Daily Life</option><option>Travel</option></select>
<input className="input" placeholder="Country"/></div>
<textarea className="input" rows={3} placeholder="What have you already tried?"/>
<input className="input" placeholder="Tags, comma separated"/>
<button className="btn w-full">Post Problem</button></form></section>)}
