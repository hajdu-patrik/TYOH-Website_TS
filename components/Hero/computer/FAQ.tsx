import { useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "../../ui/Accordion";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { Faqs } from "./FAQText";

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number>(1);
  const handleOpen = (value: number) => {
    setOpen(open === value ? 0 : value);
  };

  return (
    <section aria-labelledby="faq-heading" className="shadowmobile | mb-[1vw] flex flex-col">
      <div className="mx-auto max-w-[90vw] overflow-hidden rounded-[3.5vw] px-[0.5vw] pb-[0.5vw] sm:max-w-[80vw]">
        <h2
          id="faq-heading"
          className="mb-[5vw] text-center text-[6vw] font-bold tracking-[0.15vw] sm:mb-[2vw] sm:text-[max(1.25rem,2vw)]"
        >
          Frequently Asked Questions
        </h2>
        {Faqs.map((faq) => (
          <Accordion
            open={open === faq.id}
            key={faq.id}
            draggable="false"
            className="questionanimation mb-[1vw] flex flex-col items-start rounded-2xl bg-[#342B22] px-[1vw] py-[0.5vw] font-[450] sm:mb-[0.5vw] sm:items-stretch"
          >
            {/* Kérdés */}
            <AccordionHeader
              onClick={() => handleOpen(faq.id)}
              className="flex min-h-11 w-full items-center justify-between rounded-xl py-[1vw] pl-[4vw] pr-[calc(1rem-2.5vw)] text-[5vw] font-semibold focus-visible:-outline-offset-2 sm:py-[0.32vw] sm:pl-[1.25vw] sm:pr-[calc(1rem-0.25vw)] sm:text-[max(1rem,1.5vw)] lg:min-h-8 lg:text-[max(0.9375rem,1.2vw)]"
            >
              <span className="text-left">{faq.question}</span>
              <ChevronDownIcon
                aria-hidden="true"
                className={`w-[5vw] shrink-0 sm:w-[max(1rem,1.7vw)] ${open === faq.id ? "rotate-180" : ""}`}
              />
            </AccordionHeader>
            {/* Válasz */}
            <AccordionBody className="my-[2vw] rounded-lg px-[2vw] text-justify text-[max(0.875rem,4vw)] font-light sm:my-[0.5vw] sm:px-[0.5vw] sm:text-[max(0.9375rem,1.6vw)] lg:text-[max(0.875rem,1.05vw)]">
              {faq.answer}
            </AccordionBody>
          </Accordion>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
