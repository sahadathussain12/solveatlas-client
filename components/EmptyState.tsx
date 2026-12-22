export default function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="card p-10 text-center">
      <div className="text-4xl">🌱</div>
      <h2 className="font-bold text-xl mt-3">{title}</h2>
      <p className="text-slate-600 mt-2">{text}</p>
    </div>
  );
}
