import { SectionHeader } from "@/components/common/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_SECTION } from "@/lib/constants/landing";

/**
 * Frequently Asked Questions section built with the shadcn/ui Accordion component.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="faq-heading"
          eyebrow={FAQ_SECTION.eyebrow}
          heading={FAQ_SECTION.heading}
          subtitle={FAQ_SECTION.subtitle}
        />

        <div className="mt-10">
          <Accordion defaultValue={FAQ_SECTION.items[0].id}>
            {FAQ_SECTION.items.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="rounded-xl border-[#7898C7]/25 bg-[#F5F6F8]/45 shadow-[0_2px_10px_rgba(23,43,77,0.03)]"
              >
                <AccordionTrigger className="hover:bg-[#345C9C]/5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="border-t-[#7898C7]/20 bg-white text-[#172B4D]/75">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
