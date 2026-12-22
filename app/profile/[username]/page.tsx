import EmptyState from "@/components/EmptyState";

// Public profile shell. Real profile data comes from the API after login setup.
export default async function Profile({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <div className="card p-8 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-teal-500 text-white text-3xl font-extrabold flex items-center justify-center">
          {username.slice(0, 1).toUpperCase()}
        </div>
        <h1 className="text-3xl font-extrabold mt-4">@{username}</h1>
        <p className="text-slate-600 mt-2">Problems, solutions and helpful votes will appear here from the database.</p>
      </div>
      <div className="mt-6">
        <EmptyState title="Nothing here yet" text="When this person posts problems or solutions, they will show on this profile." />
      </div>
    </section>
  );
}
