"use client";
import { ChangeEvent, useState } from "react";

export default function Home() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const buffer = await file.arrayBuffer();
    const base64 = `data:${file.type};base64,${Buffer.from(buffer).toString("base64")}`;
    const res = await fetch("/api/detect", {
      method: "POST",
      body: JSON.stringify({ image: base64 }),
    });
    setResult(await res.json());
    setLoading(false);
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl mb-4">Détection d’objets avec Hugging Face</h1>
      <input type="file" accept="image/*" onChange={handleUpload} />
      {loading && <p className="mt-4">⏳ Analyse en cours...</p>}
      <pre className="mt-4 bg-gray-100 p-2 text-xs">
        {JSON.stringify(result, null, 2)}
      </pre>
    </main>
  );
}