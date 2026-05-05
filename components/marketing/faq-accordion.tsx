import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQJsonLd } from "@/components/seo/json-ld";

export interface FAQItem {
  id?: string;
  question: string;
  answer: string;
}

export function FaqAccordion({
  faqs,
  defaultOpen,
  withSchema = true,
}: {
  faqs: FAQItem[];
  defaultOpen?: string;
  withSchema?: boolean;
}) {
  return (
    <>
      {withSchema && <FAQJsonLd faqs={faqs} />}
      <Accordion type="single" collapsible defaultValue={defaultOpen}>
        {faqs.map((faq, index) => {
          const value = faq.id ?? `faq-${index}`;
          return (
            <AccordionItem key={value} value={value} className="border-border">
              <AccordionTrigger className="py-5 text-left text-base font-medium md:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </>
  );
}
