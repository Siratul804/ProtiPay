import { Check } from "lucide-react";

import { QrCodeGraphic } from "@/components/dashboard/QrCodeGraphic";

/** Small storefront with a striped awning, drawn in CSS. */
export function Storefront({ withQr = false, withPlant = false }: { withQr?: boolean; withPlant?: boolean }) {
  return (
    <div className="relative flex items-end">
      {withQr && (
        <div className="relative z-10 -mr-6 mb-2 rounded-lg bg-white p-1.5 shadow-lg">
          <QrCodeGraphic className="size-14" />
        </div>
      )}
      <div className="relative w-52">
        {/* awning */}
        <div className="flex h-10 overflow-hidden rounded-t-2xl">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={i % 2 ? "flex-1 bg-[#4f7fd6]" : "flex-1 bg-white"} />
          ))}
        </div>
        <div className="flex h-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={`flex-1 rounded-b-full ${i % 2 ? "bg-[#4f7fd6]" : "bg-white"}`} />
          ))}
        </div>
        {/* body */}
        <div className="flex h-24 items-end gap-3 bg-[#3466c4] px-4 pt-3">
          <div className="mb-4 h-14 flex-1 rounded-md border-4 border-[#2a55a8] bg-linear-to-b from-[#ffd9a8] to-[#f6b36b]" />
          <div className="h-20 w-12 rounded-t-md border-4 border-[#2a55a8] bg-linear-to-b from-[#ffc58a] to-[#f39a4c]" />
        </div>
        <div className="h-3 rounded-b-md bg-[#173f8a]" />
      </div>
      {withPlant && (
        <div className="-ml-2 flex flex-col items-center">
          <div className="h-10 w-6 rounded-[50%_50%_10%_50%] bg-[#3aa45b]" />
          <div className="h-8 w-9 rounded-b-lg bg-[#2a2f45]" />
        </div>
      )}
    </div>
  );
}

/** QR stand next to a phone showing a success check. */
export function QrPhone() {
  return (
    <div className="flex items-end gap-3 pb-4">
      <div className="mb-2 rotate-[-6deg] rounded-xl bg-white p-2 shadow-xl">
        <QrCodeGraphic className="size-20" />
      </div>
      <div className="relative h-36 w-20 rotate-[8deg] rounded-2xl border-4 border-[#cfe0ff] bg-linear-to-b from-white to-[#dbe7ff] shadow-xl">
        <div className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-royal text-white">
          <Check className="size-6" strokeWidth={3} />
        </div>
      </div>
    </div>
  );
}

/** Rising bars next to a storefront. */
export function GrowthStore() {
  return (
    <div className="flex items-end gap-6">
      <div className="mb-4 flex items-end gap-1.5">
        {[24, 36, 52].map((h) => (
          <span key={h} style={{ height: h }} className="w-4 rounded-md bg-[#cfe0ff]" />
        ))}
      </div>
      <div className="origin-bottom scale-75">
        <Storefront />
      </div>
    </div>
  );
}
