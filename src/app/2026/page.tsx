import Link from "next/link"
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function YearPage() {
  return (
    <main className="min-h-svh bg-muted/45">
      <div className="mx-auto flex min-h-svh w-full max-w-2xl flex-col px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="mb-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/25 underline-offset-4 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ArrowLeft className="size-4" />
          All guides
        </Link>

        <header className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Travel guides
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-[-0.04em]">2026</h1>
          <p className="mt-2 text-muted-foreground">Choose a city guide.</p>
        </header>

        <nav aria-label="2026 city guides" className="grid gap-4">
          <Link href="/2026/tokyo" className="group block rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <Card className="transition-colors group-hover:border-primary/40 group-hover:bg-primary/[0.03]">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <MapPin className="size-5 text-primary" />
                  Tokyo
                </CardTitle>
                <CardDescription>Japan · August 6–13, 2026</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-0 text-sm font-semibold text-primary">
                <span>Open destination</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/2026/taiwan" className="group block rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <Card className="transition-colors group-hover:border-primary/40 group-hover:bg-primary/[0.03]">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <MapPin className="size-5 text-primary" />
                  Taiwan
                </CardTitle>
                <CardDescription>Tainan + Taipei · December 11–17, 2026</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-0 text-sm font-semibold text-primary">
                <span>Open destination</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </CardContent>
            </Card>
          </Link>
        </nav>
      </div>
    </main>
  )
}
