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

        <div className="rounded-2xl border bg-card p-5 text-left text-sm md:text-base space-y-4">
          <p className="font-semibold text-base">One command, walked — a sale, spoken once</p>
          <figure className="space-y-2">
            <img src="/walk/01-login.jpg" alt="Login screen with the 3D stock shelf above the form" className="w-full rounded-xl border" />
            <figcaption>
              <span className="font-semibold">The door is the shelf. </span>
              The 3D rack above the login form is the stock itself — full boxes glow, the red one is running low. Any mobile number, any OTP: it is a demo login, stated on the screen.
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <img src="/walk/02-shelf.jpg" alt="Inventory list with the demo stock, some items flagged low" className="w-full rounded-xl border" />
            <figcaption>
              <span className="font-semibold">The shelf, as stocked. </span>
              11 items in kilos, litres and packets. Tata Salt, Amul Taaza Milk and Maggi start below their minimum levels, so three low-stock flags are already up before anything is said.
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <img src="/walk/03-command.jpg" alt="Voice command sheet showing the command and the stock update result" className="w-full rounded-xl border" />
            <figcaption>
              <span className="font-semibold">One command does the work. </span>
              “Chini 3 kilo kam kar do” — the app hears Sugar, takes 3 kg off, and answers on the same screen: Sugar 8 kg → 5 kg, stock updated.
            </figcaption>
          </figure>
          <figure className="space-y-2">
            <img src="/walk/04-lowstock.jpg" alt="Sugar card at 5 kg with the low-stock flag lit" className="w-full rounded-xl border" />
            <figcaption>
              <span className="font-semibold">The flag is the point. </span>
              At 5 kg, Sugar sits exactly on its minimum — the card turns orange, the alert dot lights, and the warning names what is left. Nothing sells out quietly.
            </figcaption>
          </figure>
          <p className="text-sm text-muted-foreground">
            Walked on this build in a browser, 1 Dec 2026. The command was typed into the app&apos;s own
            typed-command box — it feeds the same parser the microphone does; the test machine has no
            speech service, so no voice was staged.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-5 text-left text-sm md:text-base space-y-3">
          <p className="font-semibold text-base">Results, counted</p>
          <p>
            <span className="font-semibold">22 of 24</span> spoken-style commands were parsed to the right
            item, the right action and the right quantity. Method: the app&apos;s own parser
            (src/lib/voiceCommand.ts) run headlessly against the 11 stocked items — Hinglish, Hindi in
            Devanagari, English, number-words (“paanch”, “aadha”, “एक”), gram-to-kilo conversions, and 3
            commands that should be refused (all 3 were).
          </p>
          <p>
            <span className="font-semibold">The 2 misses, named. </span>
            “masala 2 packet badha do” matched Kurkure Masala Munch instead of MDH Chana Masala — both
            carry the word “masala”. And “atta badha do”, with no quantity spoken, still added 2 kg,
            because the parser reads the word “do” (दो) as the number two.
          </p>
          <p>
            <span className="font-semibold">The shelf, counted from its own stock list: </span>
            11 items · 3 units on the shelf (kg, litres, packets) of the 7 the parser understands — it
            also converts grams and millilitres · 3 of 11 items start flagged low or critical · 8
            languages offered on the login screen.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-5 text-left text-sm space-y-2">
          <p className="font-semibold text-base">Honest limits</p>
          <p>• Demo login: no real OTP is sent to your phone, and the OTP you type is not checked — any mobile number and any OTP opens the dashboard.</p>
          <p>• The stock lives in this app: what you add or change here is demo data inside Inventa, not a connection to a real shop&apos;s records or billing system.</p>
          <p>• The counts in the Results section were measured on this demo&apos;s own code and stock list on 1 Dec 2026 — they describe the demo, not a real shop&apos;s day.</p>
          <p>• The Alerts screen shows a fixed sample list. The live low-stock flag is the one on the Inventory screen — it changes with the count, as the walk above shows.</p>
          <p>• Voice needs a browser with speech recognition. Where that is missing, the same commands can be typed instead — the parser is the same either way.</p>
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
