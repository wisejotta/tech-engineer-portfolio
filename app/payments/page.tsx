import Image from "next/image"
import { ArrowUpRight, Check, Mail, MessageCircle, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const portraitUrl = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JC%20PROFILE%20SIN%20BG-U4wn1zit2KqWcu8g1vwVnYooKheRfZ.png"
const paymentUrl = "https://pay.yoco.com/infinite-care"
const proofMessage = "Hi Jetro, I have completed my payment for Infinite Care. Please find my proof of payment attached."
const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(proofMessage)}`

const steps = [
  "Open the secure Yoco payment page below.",
  "Complete your payment using your preferred method.",
  "Send your proof of payment via WhatsApp or email so it can be confirmed.",
]

export default function PaymentsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden noise">
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 md:px-10 md:py-12">
        <header className="flex items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight" aria-label="Return to Jetro Da Costa portfolio">
            JDC<span className="text-primary">.</span>
          </a>
          <a href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Back to portfolio
          </a>
        </header>

        <section className="flex flex-1 items-center py-16 md:py-20">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div className="max-w-xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-primary">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Secure payment
              </div>
              <h1 className="text-balance text-5xl font-bold tracking-tight md:text-7xl">
                Complete your <span className="text-primary text-glow">payment.</span>
              </h1>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
                Thank you for choosing Infinite Care. Use the secure Yoco checkout to make your payment, then share the proof so we can confirm it promptly.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="glow bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <a href={paymentUrl} target="_blank" rel="noopener noreferrer">
                    Pay with Yoco
                    <ArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="border-border/60 hover:border-primary/50 hover:bg-primary/5" asChild>
                  <a href="mailto:enilson.mvc@gmail.com?subject=Infinite%20Care%20payment%20proof&body=Hi%20Jetro%2C%20I%20have%20completed%20my%20payment%20for%20Infinite%20Care.%20Please%20find%20my%20proof%20of%20payment%20attached.">
                    Email proof
                    <Mail data-icon="inline-end" />
                  </a>
                </Button>
              </div>
              <p className="mt-4 font-mono text-xs text-muted-foreground">pay.yoco.com/infinite-care</p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="glass relative overflow-hidden rounded-[2rem] border border-primary/20 p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary">After payment</p>
                    <h2 className="mt-2 text-2xl font-semibold">Send your proof</h2>
                  </div>
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <Check className="size-5" aria-hidden="true" />
                  </div>
                </div>
                <ol className="mt-8 flex flex-col gap-5">
                  {steps.map((step, index) => (
                    <li key={step} className="flex gap-4 text-sm leading-relaxed text-muted-foreground">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-xs text-primary">{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <Button variant="outline" className="justify-start border-border/60 hover:border-primary/50 hover:bg-primary/5" asChild>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle data-icon="inline-start" /> WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" className="justify-start border-border/60 hover:border-primary/50 hover:bg-primary/5" asChild>
                    <a href="mailto:enilson.mvc@gmail.com">
                      <Mail data-icon="inline-start" /> Email
                    </a>
                  </Button>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Email: enilson.mvc@gmail.com</p>
              </div>
              <div className="pointer-events-none absolute -bottom-20 -right-16 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
              <Image src={portraitUrl} alt="Jetro Da Costa playing acoustic guitar" width={340} height={520} unoptimized className="pointer-events-none absolute -bottom-14 -right-16 hidden h-64 w-auto object-contain opacity-25 lg:block" />
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
