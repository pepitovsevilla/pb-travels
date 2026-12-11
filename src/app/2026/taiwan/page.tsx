import type { Metadata } from "next"

import { TaiwanGuide } from "@/components/taiwan/taiwan-guide"

export const metadata: Metadata = {
  title: "Taiwan · December 11–17, 2026",
  description: "Pepito and Bianca’s Tainan marathon and Taipei itinerary.",
}

export default function TaiwanPage() {
  return <TaiwanGuide />
}
