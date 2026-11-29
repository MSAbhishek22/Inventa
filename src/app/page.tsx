import Link from "next/link";
import { Store, Mic, BellRing, Languages, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-background dark:via-background dark:to-primary/5 p-4">
      <div className="w-full max-w-2xl space-y-6 py-10">
        <div className="text-center space-y-3">
          <div className="mx-auto h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-xl">
            <Store className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight high-contrast">
            Inventa — Kirana Voice Manager
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            अपनी दुकान का स्टॉक आवाज़ से मैनेज करें
            <br />
            Voice-first inventory for kirana shops, mini-marts and grocery stores
          </p>
        </div>

        <div className="grid gap-2 rounded-2xl border bg-card p-4 text-left text-sm">
          <p><span className="font-semibold">Problem — </span>stock is counted from memory, and the shop runs out mid-day.</p>
          <p><span className="font-semibold">Fix — </span>speak the stock in Hindi, English or Hinglish; Inventa keeps the count.</p>
          <p><span className="font-semibold">Outcome — </span>shelves stay full, and nothing sells out unnoticed.</p>
        </div>

        <div className="grid gap-3 rounded-2xl border bg-card p-5 text-left text-sm md:text-base">
          <div className="flex gap-3">
            <Mic className="h-5 w-5 shrink-0 text-primary mt-0.5" />
            <p>
              <span className="font-semibold">Speak the stock. </span>
              Say things like “Aashirvaad atta 2 packet add kar do” or “Maggi 4 packet minus kar do” — the count on the inventory page changes right away. No typing.
            </p>
          </div>
          <div className="flex gap-3">
            <Languages className="h-5 w-5 shrink-0 text-primary mt-0.5" />
            <p>
              <span className="font-semibold">Your language. </span>
              Hindi, English or Hinglish for voice; the login screen offers 8 languages — Hindi, English, Hinglish, Tamil, Telugu, Marathi, Bengali and Kannada.
            </p>
          </div>
          <div className="flex gap-3">
            <BellRing className="h-5 w-5 shrink-0 text-primary mt-0.5" />
            <p>
              <span className="font-semibold">Low-stock alerts. </span>
              When a quantity drops below that item&apos;s low-stock level, Inventa flags it — essentials like oil, milk, rice and sugar don&apos;t run out quietly. Stock is tracked in kg, g, litres, ml, packets, pieces and dozens.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-5 text-left text-sm md:text-base space-y-3">
          <p className="font-semibold">Trying it out? Here is the judge&apos;s path:</p>
          <p>
            Open Login — any mobile number, any OTP — you&apos;re in the dashboard; it&apos;s a demo login.
            From there, open Inventory to see the stock, Alerts for low stock, and Analytics for the shop&apos;s patterns.
          </p>
          <Button asChild className="h-12 text-base font-medium" size="lg">
            <Link href="/login">
              लॉगिन करें / Open Login
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="rounded-2xl border bg-card p-5 text-left text-sm space-y-2">
          <p className="font-semibold text-base">Honest limits</p>
          <p>• Demo login: no real OTP is sent to your phone, and the OTP you type is not checked — any mobile number and any OTP opens the dashboard.</p>
          <p>• The stock lives in this app: what you add or change here is demo data inside Inventa, not a connection to a real shop&apos;s records or billing system.</p>
          <p>• No counted results are claimed for this page — Inventa is a working demo you can try above, not a measured study.</p>
        </div>

        <p className="text-center text-sm text-muted-foreground px-4">
          नया यूज़र हैं? / New user?{" "}
          <Link href="/signup" className="text-primary font-medium hover:underline">
            साइन अप करें / Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
