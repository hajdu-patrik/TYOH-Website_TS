import React, { createContext, useContext, useId, useMemo } from "react";

/**
 * Small local accordion (heading with a toggle button + collapsible body),
 * used by components/Hero/computer/FAQ.tsx.
 *
 * The body collapses through a `grid-template-rows: 0fr <-> 1fr` transition,
 * so no height is measured in JavaScript: the server HTML already has the
 * right height, and an open answer keeps fitting when its text re-wraps (for
 * example after a phone is rotated).
 */

interface AccordionContextValue {
  open: boolean;
  bodyId: string;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionState() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error(
      "AccordionHeader/AccordionBody must be used inside an <Accordion>."
    );
  }
  return context;
}

function mergeClassNames(...classes: Array<string | undefined | false>) {
  return classes.filter(Boolean).join(" ");
}

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ open, className, children, ...rest }, ref) => {
    const bodyId = useId();
    const contextValue = useMemo<AccordionContextValue>(
      () => ({ open, bodyId }),
      [open, bodyId]
    );
    return (
      <AccordionContext.Provider value={contextValue}>
        <div
          {...rest}
          ref={ref}
          className={mergeClassNames("relative w-full", className)}
        >
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = "Accordion";

export type AccordionHeaderProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const AccordionHeader = React.forwardRef<HTMLButtonElement, AccordionHeaderProps>(
  ({ className, children, ...rest }, ref) => {
    const { open, bodyId } = useAccordionState();
    return (
      <h3 className="w-full">
        <button
          {...rest}
          ref={ref}
          type="button"
          aria-expanded={open}
          aria-controls={bodyId}
          className={mergeClassNames("select-none", className)}
        >
          {children}
        </button>
      </h3>
    );
  }
);
AccordionHeader.displayName = "AccordionHeader";

export type AccordionBodyProps = React.HTMLAttributes<HTMLDivElement>;

export const AccordionBody = React.forwardRef<HTMLDivElement, AccordionBodyProps>(
  ({ className, children, ...rest }, ref) => {
    const { open, bodyId } = useAccordionState();
    return (
      <div
        id={bodyId}
        className={mergeClassNames(
          "grid w-full transition-[grid-template-rows,visibility] duration-200 ease-linear",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div {...rest} ref={ref} className={mergeClassNames("w-full", className)}>
            {children}
          </div>
        </div>
      </div>
    );
  }
);
AccordionBody.displayName = "AccordionBody";
