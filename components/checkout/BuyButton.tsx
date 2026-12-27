"use client";

import { useState } from "react";

export default function BuyButton({ product, label }: { product: string; label: string }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function buy() {
        setBusy(true);
        setError(null);
        try {
            const res = await fetch(`/api/backend/checkout/${encodeURIComponent(product)}`, {
                method: "POST",
                credentials: "include",
            });
            if (!res.ok) {
                const messages: Record<number, string> = {
                    401: "Please sign in first",
                    409: "You already own this product",
                };
                throw new Error(messages[res.status] ?? "Checkout is unavailable");
            }
            const { url } = await res.json();
            window.location.assign(url);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Checkout is unavailable");
            setBusy(false);
        }
    }

    return (
        <div className="space-y-2">
            <button
                onClick={buy}
                disabled={busy}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
                {busy ? "Opening checkout…" : label}
            </button>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}
