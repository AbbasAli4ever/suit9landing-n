import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqData = [
  {
    id: "item-1",
    question: "How long does the recovery process take?",
  },
  {
    id: "item-2",
    question: "Which payment processors do you work with?",
  },
  {
    id: "item-3",
    question: "Do I need to provide account access?",
  },
  {
    id: "item-4",
    question: "What if my funds aren't recovered?",
  },
  {
    id: "item-5",
    question: "What's your success rate?",
  },
];

export const FAQSection = (): JSX.Element => {
  return (
    <section className="flex z-[9] w-full relative mt-20 flex-col items-center gap-14 px-4 sm:px-8 md:px-[120px] py-20">
      <div className="flex flex-col items-center gap-4 relative w-full max-w-[1200px]">
        <h2 className="relative mt-[-1.00px] [background:radial-gradient(50%_50%_at_2%_31%,rgba(227,147,36,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Inter',Helvetica] font-semibold text-transparent text-4xl sm:text-5xl md:text-[64px] text-center tracking-[-1.92px] leading-tight md:leading-[65px]">
          Frequently Asked
          <br />
          Questions
        </h2>

        <p className="relative w-full max-w-[848px] [font-family:'Inter',Helvetica] font-normal text-[#cad5e2] text-lg sm:text-xl text-center tracking-[-0.40px] leading-7">
          Everything you need to know about fund recovery
        </p>
      </div>

      <div className="flex flex-col w-full max-w-[1110px] items-start gap-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
          {faqData.slice(0, 3).map((faq) => (
            <Accordion
              key={faq.id}
              type="single"
              collapsible
              className="w-full"
            >
              <AccordionItem
                value={faq.id}
                className="rounded-xl overflow-hidden border border-solid border-[#1d1c20] shadow-regular-shadow-medium bg-transparent px-6 py-2"
              >
                <AccordionTrigger className="[font-family:'Inter',Helvetica] font-normal text-white text-base tracking-[-0.32px] leading-7 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent></AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
          {faqData.slice(3, 5).map((faq) => (
            <Accordion
              key={faq.id}
              type="single"
              collapsible
              className="w-full"
            >
              <AccordionItem
                value={faq.id}
                className="rounded-xl overflow-hidden border border-solid border-[#1d1c20] shadow-regular-shadow-medium bg-transparent px-6 py-2"
              >
                <AccordionTrigger className="[font-family:'Inter',Helvetica] font-normal text-white text-base tracking-[-0.32px] leading-7 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent></AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
};
