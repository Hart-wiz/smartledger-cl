export default function PageHeader({ title, description }: { title: string, description: string }) {
  return (
    <div className="pt-32 pb-16 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
        <p className="mt-4 text-xl text-slate-500 max-w-2xl leading-relaxed">{description}</p>
      </div>
    </div>
  );
}