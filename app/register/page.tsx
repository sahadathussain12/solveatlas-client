export default function Page(){return(<section className="max-w-md mx-auto px-4 py-16"><div className="card p-8">
<h1 className="text-3xl font-extrabold">Create your account</h1><p className="text-slate-600 mt-2">Email/password and Google login with Better Auth.</p>
<form className="space-y-4 mt-6"><input className="input" placeholder="Your name" required/><input className="input" type="email" placeholder="Email" required/><input className="input" type="password" placeholder="Password" required/>
<button className="btn w-full">Register</button></form><button className="btn2 w-full mt-3">Continue with Google</button><p className="text-slate-600 text-sm mt-4">Already have an account? <a className="text-teal-600" href="/login">Login</a></p></div></section>)}
