"use client"

import Link from "next/link"
import { useState, type ComponentType } from "react"
import {
  Activity,
  ArrowLeft,
  BedDouble,
  Bus,
  CakeSlice,
  CalendarDays,
  ExternalLink,
  Footprints,
  Landmark,
  ListChecks,
  Luggage,
  Map as MapIcon,
  MapPin,
  MoonStar,
  Plane,
  ShoppingBag,
  Sparkles,
  TrainFront,
  Utensils,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  bucketList,
  hotels,
  itineraryDoc,
  marathon,
  maybeSpots,
  taiwanDays,
  taiwanMap,
  tripDates,
  tripDetails,
  type PlaceLink,
  type TaiwanDay,
  type TimelineItem,
} from "@/data/taiwan"

const timelineIcons: Record<
  TimelineItem["icon"],
  ComponentType<{ className?: string }>
> = {
  run: Activity,
  luggage: Luggage,
  meal: Utensils,
  walk: Footprints,
  dessert: CakeSlice,
  train: TrainFront,
  bus: Bus,
  hotel: BedDouble,
  sight: Landmark,
  evening: MoonStar,
  flight: Plane,
  shopping: ShoppingBag,
}

const linkButton =
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-primary/15 bg-primary/5 px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function PlaceLinks({
  links,
  compact = false,
}: {
  links: PlaceLink[]
  compact?: boolean
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((item) => {
        const PrimaryIcon = item.kind === "map" ? MapPin : ExternalLink

        return (
          <a
            key={`${item.label}-${item.href}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkButton, compact && "px-2.5 text-xs")}
          >
            <PrimaryIcon className="size-3.5 shrink-0" />
            {item.label}
            <ExternalLink className="size-3 opacity-55" />
          </a>
        )
      })}
    </div>
  )
}

function FoodValue({
  links,
  fallback,
}: {
  links: PlaceLink[]
  fallback?: string
}) {
  if (!links.length) {
    return <span className="text-sm text-muted-foreground">{fallback ?? "—"}</span>
  }

  return (
    <div className="grid gap-2">
      {links.map((item) => (
        <div
          key={item.href}
          className="flex items-center justify-between gap-3 rounded-lg border bg-background/80 px-3 py-2"
        >
          <p className="font-semibold text-foreground">{item.label}</p>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border border-primary/15 bg-primary/5 px-3 text-xs font-semibold text-primary"
          >
            <MapPin className="size-3.5" />
            Maps
          </a>
        </div>
      ))}
    </div>
  )
}

function FoodRow({
  label,
  links,
  fallback,
}: {
  label: string
  links: PlaceLink[]
  fallback?: string
}) {
  return (
    <div className="grid gap-1 sm:grid-cols-[4.5rem_1fr] sm:gap-3">
      <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd>
        <FoodValue links={links} fallback={fallback} />
      </dd>
    </div>
  )
}

function SectionTrigger({
  icon: Icon,
  children,
}: {
  icon: ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <AccordionTrigger className="min-h-14 py-3 text-base hover:no-underline">
      <span className="flex items-center gap-2">
        <Icon className="size-4 text-primary" />
        {children}
      </span>
    </AccordionTrigger>
  )
}

function ReferenceAccordion() {
  const plannedDays = taiwanDays.filter((day) => day.status !== "completed")

  return (
    <Accordion
      multiple
      className="overflow-hidden rounded-2xl border bg-card shadow-sm"
    >
      <AccordionItem value="food" className="px-4">
        <SectionTrigger icon={Utensils}>Food spots</SectionTrigger>
        <AccordionContent className="pb-4">
          <div className="space-y-3">
            {plannedDays.map((day) => (
              <div
                key={day.id}
                className="rounded-xl border bg-background/65 p-3.5"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">
                      <span className="text-primary">Day {day.day}</span>
                      <span className="text-border"> · </span>
                      {day.date}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{day.area}</p>
                  </div>
                  <Badge variant="outline">{day.city}</Badge>
                </div>
                <dl className="grid gap-3">
                  {day.breakfast?.length ? (
                    <FoodRow label="Breakfast" links={day.breakfast} />
                  ) : null}
                  <FoodRow label="Lunch" links={day.lunch} fallback={day.lunchText} />
                  <FoodRow label="Dinner" links={day.dinner} fallback={day.dinnerText} />
                  {day.treats?.length ? (
                    <FoodRow label="Treats" links={day.treats} />
                  ) : null}
                </dl>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="marathon" className="px-4">
        <SectionTrigger icon={Activity}>Marathon</SectionTrigger>
        <AccordionContent className="pb-4">
          <p className="font-semibold">{marathon.title}</p>
          <p className="mb-3 text-sm text-muted-foreground">
            {marathon.date} · both running
          </p>
          <dl className="divide-y">
            {marathon.schedule.map((row) => (
              <div
                key={`${row.time}-${row.item}`}
                className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5 first:pt-0"
              >
                <dt className="text-sm font-semibold text-primary">{row.time}</dt>
                <dd className="text-sm">{row.item}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-muted-foreground">{marathon.note}</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="bucket-list" className="px-4">
        <SectionTrigger icon={ListChecks}>Bucket list</SectionTrigger>
        <AccordionContent className="pb-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Food
              </p>
              <ul className="space-y-2 text-sm">
                {bucketList.food.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-primary/55" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Experiences
              </p>
              <ul className="space-y-2 text-sm">
                {bucketList.experiences.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-primary/55" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="maybe" className="px-4">
        <SectionTrigger icon={Sparkles}>Maybe spots</SectionTrigger>
        <AccordionContent className="pb-4">
          <p className="mb-3 text-sm text-muted-foreground">
            Not locked in. Swap these in when a meal is open.
          </p>
          <div className="divide-y">
            {maybeSpots.map((spot) => (
              <div key={spot.place.href} className="grid gap-2 py-3 first:pt-0">
                <div>
                  <p className="font-semibold">{spot.place.label}</p>
                  {spot.note ? (
                    <p className="text-xs text-muted-foreground">{spot.note}</p>
                  ) : null}
                </div>
                <PlaceLinks links={[{ ...spot.place, label: "Open in Maps" }]} compact />
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="details" className="px-4">
        <SectionTrigger icon={Plane}>Trip details</SectionTrigger>
        <AccordionContent className="pb-4">
          <dl className="divide-y">
            {tripDetails.map((item) => (
              <div key={item.label} className="grid gap-1 py-3 first:pt-0 sm:grid-cols-[8rem_1fr]">
                <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
          <Separator className="my-3" />
          <PlaceLinks links={[hotels.tainan, hotels.taipei, itineraryDoc]} compact />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function MapAccordion() {
  return (
    <Accordion
      multiple
      className="mb-4 overflow-hidden rounded-2xl border bg-card shadow-sm"
    >
      <AccordionItem value="map" className="px-4">
        <SectionTrigger icon={MapIcon}>Our Taiwan map</SectionTrigger>
        <AccordionContent className="pb-4">
          <p className="mb-3 text-sm text-muted-foreground">
            Your saved food, hotel, and sightseeing pins in Google My Maps.
          </p>
          <div className="overflow-hidden rounded-xl border bg-muted">
            <iframe
              title="Taiwan 2026 Google My Maps"
              src={taiwanMap.embed}
              loading="lazy"
              allowFullScreen
              className="h-[22rem] w-full border-0"
            />
          </div>
          <a
            href={taiwanMap.viewer}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/25 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open map in Google Maps
            <ExternalLink className="size-3.5 opacity-60" />
          </a>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function TimelineEntry({ item, last }: { item: TimelineItem; last: boolean }) {
  const Icon = timelineIcons[item.icon]

  return (
    <div className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3">
      {!last ? (
        <span
          aria-hidden="true"
          className="absolute bottom-[-1.5rem] left-[1.34rem] top-10 w-px bg-border"
        />
      ) : null}
      <div
        className={cn(
          "relative z-10 grid size-11 place-items-center rounded-full border bg-card text-muted-foreground shadow-sm",
          item.tone === "meal" && "border-primary/30 bg-primary/10 text-primary",
          item.tone === "race" && "border-amber-300 bg-amber-50 text-amber-800"
        )}
      >
        <Icon className="size-4.5" />
      </div>
      <div className="min-w-0 pb-6">
        <div className="mb-2 flex min-h-11 flex-wrap items-center gap-2">
          <p
            className={cn(
              "text-xs font-extrabold uppercase tracking-[0.1em] text-muted-foreground",
              item.tone === "meal" && "text-primary",
              item.tone === "race" && "text-amber-800"
            )}
          >
            {item.label}
          </p>
          {item.badge ? <Badge variant="outline">{item.badge}</Badge> : null}
        </div>
        <Card
          className={cn(
            "gap-3 py-4",
            item.tone === "meal" && "border-l-4 border-l-primary",
            item.tone === "race" && "border-l-4 border-l-amber-400"
          )}
        >
          {item.title ? (
            <CardHeader className="px-4">
              <CardTitle className="text-[1.05rem] font-bold">
                {item.title}
              </CardTitle>
              {item.description ? (
                <CardDescription className="leading-relaxed">
                  {item.description}
                </CardDescription>
              ) : null}
            </CardHeader>
          ) : null}
          {(!item.title && item.description) ||
          item.bullets?.length ||
          item.links?.length ||
          item.callout ? (
            <CardContent className="space-y-3 px-4">
              {!item.title && item.description ? (
                <p className="leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              ) : null}
              {item.bullets?.length ? (
                <ul className="space-y-2 text-sm leading-relaxed">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-primary/55" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.links?.length ? <PlaceLinks links={item.links} /> : null}
              {item.callout ? (
                <Alert className="border-amber-200 bg-amber-50 text-amber-950">
                  <Sparkles className="size-4" />
                  <AlertDescription className="text-amber-900">
                    {item.callout}
                  </AlertDescription>
                </Alert>
              ) : null}
            </CardContent>
          ) : null}
        </Card>
      </div>
    </div>
  )
}

function DaySection({ day }: { day: TaiwanDay }) {
  return (
    <section id={day.id} className="scroll-mt-6 border-t py-8 first:border-0">
      <header className="mb-6 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="rounded-md">Day {day.day}</Badge>
          <Badge variant="outline">{day.city}</Badge>
          {day.status === "completed" ? (
            <Badge variant="secondary">Completed</Badge>
          ) : null}
          {day.status === "current" ? <Badge>Today</Badge> : null}
          {day.badge ? <Badge variant="secondary">{day.badge}</Badge> : null}
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight">{day.date}</h2>
        <p className="mt-1 text-muted-foreground">{day.subtitle}</p>
      </header>
      <div>
        {day.timeline.map((item, index) => (
          <TimelineEntry
            key={`${day.id}-${item.label}-${index}`}
            item={item}
            last={index === day.timeline.length - 1}
          />
        ))}
      </div>
    </section>
  )
}

// December 2026, Monday-first: Dec 7 starts the trip's week, Dec 20 ends it.
const leadingDates = [7, 8, 9, 10]
const trailingDates = [18, 19, 20]

function DateNavigator() {
  const [open, setOpen] = useState(false)

  function navigateTo(id: string) {
    setOpen(false)
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      window.history.replaceState(null, "", `#${id}`)
    })
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        type="button"
        size="icon"
        aria-label="Open trip calendar"
        onClick={() => setOpen(true)}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] z-40 size-14 rounded-full shadow-[0_8px_28px_rgba(13,109,100,.32)]"
      >
        <CalendarDays className="size-5" />
      </Button>
      <SheetContent
        side="bottom"
        className="max-h-[85svh] overflow-y-auto rounded-t-3xl px-0 pb-[calc(1rem+env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto w-full max-w-2xl">
          <SheetHeader className="px-5 pb-2">
            <SheetTitle className="text-xl">Taiwan dates</SheetTitle>
            <SheetDescription>{tripDates}</SheetDescription>
          </SheetHeader>
          <div className="px-5 pb-2">
            <div className="mb-3 grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-11"
                onClick={() => navigateTo("top")}
              >
                Top
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11"
                onClick={() => navigateTo("overview")}
              >
                Overview
              </Button>
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                <span
                  key={day}
                  className="py-1 text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  {day}
                </span>
              ))}
              {leadingDates.map((date) => (
                <span
                  key={date}
                  className="grid aspect-square min-h-11 place-items-center rounded-lg text-sm text-muted-foreground/40"
                >
                  {date}
                </span>
              ))}
              {taiwanDays.map((day) => (
                <button
                  key={day.id}
                  type="button"
                  className={cn(
                    "grid aspect-square min-h-11 place-items-center rounded-lg border bg-background text-base font-semibold transition-colors hover:bg-muted focus:outline-none",
                    day.status === "completed" && "border-transparent bg-muted/65 text-muted-foreground",
                    day.status === "current" && "border-primary bg-primary/10 text-primary"
                  )}
                  onClick={(event) => {
                    event.currentTarget.blur()
                    navigateTo(day.id)
                  }}
                  aria-label={`Go to ${day.date}`}
                >
                  {day.dateNumber}
                </button>
              ))}
              {trailingDates.map((date) => (
                <span
                  key={date}
                  className="grid aspect-square min-h-11 place-items-center rounded-lg text-sm text-muted-foreground/40"
                >
                  {date}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function TaiwanGuide() {
  return (
    <main id="top" className="min-h-svh bg-muted/45 pb-28">
      <header className="border-b bg-card">
        <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <Link
            href="/"
            className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" />
            All guides
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Pepito + Bianca
          </p>
          <h1 className="mt-1 text-4xl font-black tracking-[-0.04em]">Taiwan</h1>
          <p className="mt-1 text-muted-foreground">
            {tripDates} · Tainan + Taipei
          </p>
          <div className="mt-4 grid gap-1">
            {[
              { hotel: hotels.tainan, when: "Tainan · Dec 11–14" },
              { hotel: hotels.taipei, when: "Taipei · Dec 14–17" },
            ].map(({ hotel, when }) => (
              <div key={hotel.href} className="flex flex-wrap items-center gap-x-2">
                <a
                  href={hotel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/25 underline-offset-4"
                >
                  <MapPin className="size-4" />
                  {hotel.label}
                  <ExternalLink className="size-3.5 opacity-60" />
                </a>
                <span className="text-sm text-muted-foreground">{when}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <section id="overview" className="scroll-mt-6 py-8">
          <div className="mb-5">
            <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Three nights in Tainan around the marathon, then three in Taipei.
            </p>
          </div>
          <ReferenceAccordion />
          <div className="mt-4">
            <MapAccordion />
          </div>
        </section>

        <section
          id="itinerary"
          className="scroll-mt-6 border-t pb-2 pt-8"
        >
          <h2 className="text-2xl font-bold tracking-tight">Daily itinerary</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap the calendar at any time to jump between days.
          </p>
        </section>

        {taiwanDays.map((day) => (
          <DaySection key={day.id} day={day} />
        ))}
      </div>

      <DateNavigator />
    </main>
  )
}
