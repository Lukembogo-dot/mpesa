import React from 'react';

type Item = {
  author: string;
  text: string;
  sentiment: string; // POSITIVE | NEGATIVE | NEUTRAL | MIXED
  scores: { [k: string]: number };
};

const defaultSample = `author,text,sentiment,emotion_scores
@michaelghebretnsae7990,Liverpool lives lifes ❤,POSITIVE,"{'Positive': 0.9378771781921387, 'Negative': 0.00015200326743070036, 'Neutral': 0.06175985187292099, 'Mixed': 0.0002109297929564491}"
@NoraHay-r1w,Sadio Mané is one of those BPL legends...,NEGATIVE,"{'Positive': 0.35473427176475525, 'Negative': 0.4304845929145813, 'Neutral': 0.08630059659481049, 'Mixed': 0.12848056852817535}"
@Ghost23-HTS,"Hey Rio , could you tell me what camera you use to shoot this video ?",NEUTRAL,"{'Positive': 0.028003836050629616, 'Negative': 0.0027506796177476645, 'Neutral': 0.969200074672699, 'Mixed': 4.543987233773805e-05}"
`;

export function parseCSV(raw: string): Item[] {
  if (!raw) return [];
  const lines = raw.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length <= 1) return [];
  const body = lines.slice(1);
  return body.map((l) => {
    const parts = l.split(/,(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/);
    const author = (parts[0] || '').trim();
    const text = (parts[1] || '').trim();
    const sentiment = ((parts[2] || '') as string).toUpperCase().trim();
    let scoresRaw = parts.slice(3).join(',').trim();
    if (scoresRaw.startsWith('"') && scoresRaw.endsWith('"')) scoresRaw = scoresRaw.slice(1, -1);
    // transform single-quoted pseudo-dict into valid JSON
    const jsonLike = scoresRaw.replace(/'(\w+)'/g, '"$1"').replace(/'/g, '"');
    let scores: { [k: string]: number } = {};
    try {
      scores = JSON.parse(jsonLike);
    } catch (e) {
      scores = {};
    }
    return { author, text, sentiment, scores } as Item;
  });
}

const colorFor = (sent: string) => {
  if (sent === 'POSITIVE') return 'bg-emerald-500';
  if (sent === 'NEGATIVE') return 'bg-rose-500';
  if (sent === 'NEUTRAL') return 'bg-slate-400';
  return 'bg-yellow-400';
};

type Props = { rawCsv?: string; filter?: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' | 'MIXED' };

const Results: React.FC<Props> = ({ rawCsv, filter }) => {
  const [csv, setCsv] = React.useState<string>(rawCsv ?? defaultSample);
  const [error, setError] = React.useState<string | null>(null);

  const items = React.useMemo(() => {
    try {
      return parseCSV(csv || '');
    } catch (e: any) {
      setError('Failed to parse CSV');
      return [];
    }
  }, [csv]);

  React.useEffect(() => setError(null), [csv]);

  const counts = items.reduce(
    (acc, it) => {
      const s = it.sentiment || 'NEUTRAL';
      acc.total += 1;
      if (s.includes('POS')) acc.positive += 1;
      else if (s.includes('NEG')) acc.negative += 1;
      else if (s.includes('NEU')) acc.neutral += 1;
      else acc.mixed += 1;
      return acc;
    },
    { total: 0, positive: 0, negative: 0, neutral: 0, mixed: 0 }
  );

  const pct = (n: number) => Math.round((n / Math.max(1, counts.total)) * 100);

  const grouped = {
    POSITIVE: items.filter((i) => i.sentiment.includes('POS')),
    NEGATIVE: items.filter((i) => i.sentiment.includes('NEG')),
    NEUTRAL: items.filter((i) => i.sentiment.includes('NEU')),
    MIXED: items.filter((i) => i.sentiment.includes('MIX')),
  } as Record<string, Item[]>;

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCsv(String(reader.result || ''));
    };
    reader.readAsText(f);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-4">Analysis Results</h2>

      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
        <div className="sm:col-span-2">
          <label className="block text-sm mb-2">Paste CSV or upload a file</label>
          <textarea
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            rows={6}
            className="w-full bg-white/5 rounded p-3 text-sm"
          />
          <div className="flex items-center gap-3 mt-3">
            <input type="file" accept=".csv,text/csv" onChange={handleFile} />
            <button
              className="btn btn-sm"
              onClick={() => setCsv(defaultSample)}
              type="button"
            >
              Load sample
            </button>
          </div>
          {error && <div className="text-rose-400 mt-2">{error}</div>}
        </div>

        <div className="p-4 rounded bg-white/5">
          <div className="text-sm text-white/80">Summary</div>
          <div className="mt-3 space-y-3">
            {[
              { key: 'POSITIVE', label: 'Positive', count: counts.positive },
              { key: 'NEUTRAL', label: 'Neutral', count: counts.neutral },
              { key: 'NEGATIVE', label: 'Negative', count: counts.negative },
              { key: 'MIXED', label: 'Mixed', count: counts.mixed },
            ].map((g) => (
              <div key={g.key}>
                <div className="flex justify-between text-sm">
                  <div>{g.label}</div>
                  <div className="font-semibold">{g.count}</div>
                </div>
                <div className="mt-2 bg-white/10 h-3 rounded overflow-hidden">
                  <div className={`${colorFor(g.key)} h-3 rounded-r`} style={{ width: `${pct(g.count)}%` }} />
                </div>
                <div className="text-xs text-white/60 mt-1">{pct(g.count)}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {Object.entries(grouped)
          .filter(([key]) => (filter ? key === filter : true))
          .map(([key, list]) => (
          <section key={key} className="bg-white/3 rounded p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <span className={`inline-block w-2 h-2 rounded ${colorFor(key)}`} />
              {key} <span className="ml-2 text-sm text-white/60">({list.length})</span>
            </h3>
            <div className="space-y-3 max-h-64 overflow-auto">
              {list.map((it, idx) => (
                <article key={idx} className="bg-white/5 rounded p-3">
                  <div className="text-sm text-white/80 font-semibold">{it.author}</div>
                  <p className="text-sm text-white/90 truncate">{it.text}</p>
                  <div className="mt-2 text-xs text-white/60">
                    {Object.entries(it.scores)
                      .slice(0, 3)
                      .map(([k, v]) => `${k}: ${(v * 100).toFixed(1)}%`)
                      .join(' • ')}
                  </div>
                </article>
              ))}
              {list.length === 0 && <div className="text-sm text-white/60">No items</div>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Results;
