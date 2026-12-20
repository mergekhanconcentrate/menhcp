// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"use client"

import DoodleCrewFooter from "@/components/ui/doodle-crew-footer"

export default function Demo() {
  // w-full matters: 21st centres demos in a flex wrapper, and a flex item
  // left at width:auto shrinks the wordmark to nothing.
  return (
    <div className="w-full">
      <DoodleCrewFooter />
    </div>
  )
}
