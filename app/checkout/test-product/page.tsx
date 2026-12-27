import BuyButton from "@/components/checkout/BuyButton";

// Temporary page for testing Polar sandbox purchases
export default function TestProductCheckoutPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <div className="mx-auto max-w-xl space-y-4 p-8">
                <h1 className="text-2xl font-bold tracking-tight">test_product</h1>
                <p className="text-sm text-muted-foreground">
                    Sandbox purchase for testing. No real money is charged.
                </p>
                <BuyButton product="test_product" label="Buy test_product" />
            </div>
        </main>
    );
}
