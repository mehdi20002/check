"use client";
import { ChangeEvent, useState } from "react";

export default function Home() {
  const [result, setResult] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);

  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const buffer = await file.arrayBuffer();
    const b64 = `data:${file.type};base64,${Buffer.from(buffer).toString("base64")}`;
    const r = await fetch("/api/detect", {
      method: "POST",
      body: JSON.stringify({ image: b64 }),
    });
    setResult(await r.json());
    setLoading(false);
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl mb-4">Détection d’objets</h1>
      <input type="file" accept="image/*" onChange={upload} />
      {loading && <p className="mt-4">⏳ Analyse…</p>}
      <pre className="mt-4 bg-gray-100 p-2 text-xs">
        {JSON.stringify(result, null, 2)}
      </pre>
    </main>
  );
}