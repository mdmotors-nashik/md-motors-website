import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { buildProductFeed } from '../utils/productFeed';

export default function FeedSchemaPage() {
  const [copied, setCopied] = useState(false);

  const feed = useMemo(() => buildProductFeed(), []);
  const formattedJson = useMemo(() => JSON.stringify(feed, null, 2), [feed]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([formattedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'md-motors-product-feed.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SeoHead
        title="Product Feed Export Schema | MD Motors Nashik"
        description="Structured vehicle product feed preview prepared for future ChatGPT Business Profile Products integration."
        canonicalPath="/feed-schema"
      />

      <section className="py-12 lg:py-16 bg-[#F8FAFC] min-h-[75vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#126AA2]">
                Future Product Feed Readiness
              </p>
              <h1 className="text-3xl font-bold text-zinc-950 tracking-tight">
                Structured Vehicle Feed Preview
              </h1>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Generated directly from <code className="font-mono text-xs bg-zinc-200 px-1.5 py-0.5 rounded">src/data/inventory.json</code>. Each vehicle exposes standardized fields including <code className="font-mono text-xs">id</code>, <code className="font-mono text-xs">title</code>, <code className="font-mono text-xs">link</code>, <code className="font-mono text-xs">image_link</code>, <code className="font-mono text-xs">price</code>, <code className="font-mono text-xs">availability</code>, <code className="font-mono text-xs">vehicle_year</code>, <code className="font-mono text-xs">mileage</code>, <code className="font-mono text-xs">fuel_type</code>, <code className="font-mono text-xs">transmission</code>, and <code className="font-mono text-xs">vehicle_model</code>.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-zinc-900 bg-white border border-zinc-300 hover:border-zinc-900 rounded-md transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-[#126AA2]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1B86C9] hover:bg-[#126AA2] rounded-md transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download JSON</span>
              </button>
            </div>
          </div>

          <div className="bg-zinc-950 text-zinc-100 rounded-lg border border-zinc-800 p-5 overflow-x-auto">
            <pre className="text-xs font-mono leading-relaxed">{formattedJson}</pre>
          </div>
        </div>
      </section>
    </>
  );
}
