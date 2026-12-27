"use client";

import { useEffect, useState, type ReactNode } from "react";
import {getLicenses} from "@/hooks/testapi";
import {LicenseFormData} from "@/types/Profile/licenseFormData";

export default function LicenseList({ empty }: { empty: ReactNode }) {
    const [licenses, setLicenses] = useState<LicenseFormData[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getLicenses()
            .then(setLicenses)
            .catch((e) => setError(e.message));
    }, []);

    if (error) return <p className="text-sm text-red-500">{error}</p>;
    if (!licenses) return <p className="text-sm text-muted-foreground">Loading…</p>;
    if (licenses.length === 0) return empty;

    return (
        <ul className="space-y-3">
            {licenses.map((item) => (
                <li key={item.licenseKey} className="rounded-xl border border-border bg-card p-5">
                    <p className="font-semibold">{item.product}</p>
                    <code className="text-sm text-muted-foreground">{item.licenseKey}</code>
                </li>
            ))}
        </ul>
    );
}