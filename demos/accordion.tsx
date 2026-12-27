import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const questions = [
  { q: "Where is my order?", a: "It left the warehouse this morning. You will get a message when it is out for delivery." },
  { q: "Can I return it?", a: "Yes, within 14 days, as long as it has not been used." },
  { q: "Do you ship abroad?", a: "Not yet. We are starting with India." },
]

export default function Demo() {
  return (
    <Accordion type="single" collapsible defaultValue="0" className="max-w-md">
      {questions.map(({ q, a }, i) => (
        <AccordionItem key={q} value={String(i)}>
          <AccordionTrigger>{q}</AccordionTrigger>
          <AccordionContent>{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
