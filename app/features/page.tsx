import PageHeader from '@/components/PageHeader';
export default function FeaturesPage() {
  return (
    <main className="min-h-screen">
      <PageHeader title="Platform Features" description="Explore the tools we've built to make your business bankable and secure." />
      <section className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div className="p-8 border rounded-2xl">Unique QR IDs</div>
        <div className="p-8 border rounded-2xl">Immutable Ledger</div>
        <div className="p-8 border rounded-2xl">Auto-P&L Reporting</div>
      </section>
    </main>
  );
}