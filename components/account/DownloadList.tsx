"use client";

import { useEffect, useState, type ReactNode } from "react";

async function get<T>(path: string): Promise<T> {
    const res = await fetch(`/api/backend${path}`, { credentials: "include", cache: "no-store" });
    if (!res.ok) throw new Error(res.status === 401 ? "Please sign in" : "Something went wrong");
    return res.json();
}

export default function DownloadList({ empty }: { empty: ReactNode }) {
    const [products, setProducts] = useState<string[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        get<{ product: string }[]>("/licenses")
            .then((list) => setProducts([...new Set(list.map((l) => l.product))]))
            .catch((e) => setError(e.message));
    }, []);

    async function download(product: string) {
        setError(null);
        try {
            const { url } = await get<{ url: string }>(`/downloads/${encodeURIComponent(product)}`);
            window.location.assign(url);
        } catch {
            setError("Download failed");
        }
    }

    if (!products) return <p className="text-sm text-muted-foreground">{error ?? "Loading…"}</p>;
    if (products.length === 0) return empty;

    return (
        <>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <ul className="space-y-3">
                {products.map((product) => (
                    <li key={product} className="flex items-center justify-between rounded-xl border border-border bg-card p-5">
                        <span className="font-semibold">{product}</span>
                        <button onClick={() => download(product)} className="text-sm font-semibold text-primary">
                            Download
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
}