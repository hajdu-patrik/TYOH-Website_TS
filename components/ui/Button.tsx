import React from "react";

/**
 * Single reusable button/link-button component. The visual variants below are
 * the ones used by the navbar (desktop and mobile links) and the footer.
 *
 * Polymorphic `as` prop: renders whatever element the call site needs
 * (`a`, `button`, ...), forwards refs and all native props for that element,
 * and defaults `type="button"` when it renders a real `<button>`, so it can
 * never submit a form by accident.
 */

type ButtonVariant = "navDesktop" | "navMobile" | "footerLink";

const VARIANT_CLASS_NAMES: Record<ButtonVariant, string> = {
  // components/Navbar/computer/NavbarElement.tsx
  navDesktop: "shadowmobile | navanimation flex min-h-11 items-center p-2",
  // components/Navbar/handheld/MobileNavbar.tsx
  navMobile: "shadowmobile | navanimation mb-2 flex min-h-11 items-center px-4 py-2 text-xl",
  // components/Footer/Footer.tsx
  footerLink:
    "flex min-h-11 items-center px-2 text-[max(0.875rem,4vw)] font-extralight hover:underline sm:mr-24 sm:text-[max(0.875rem,1.5vw)] md:mr-32 lg:min-h-8",
};

type AsProp<C extends React.ElementType> = { as?: C };

type PropsToOmit<C extends React.ElementType, P> = keyof (AsProp<C> & P);

type PolymorphicComponentProp<
  C extends React.ElementType,
  Props = {},
> = React.PropsWithChildren<Props & AsProp<C>> &
  Omit<React.ComponentPropsWithoutRef<C>, PropsToOmit<C, Props>>;

type PolymorphicRef<C extends React.ElementType> =
  React.ComponentPropsWithRef<C>["ref"];

type ButtonOwnProps = { variant?: ButtonVariant };

export type ButtonProps<C extends React.ElementType = "button"> =
  PolymorphicComponentProp<C, ButtonOwnProps>;

type ButtonComponent = <C extends React.ElementType = "button">(
  props: ButtonProps<C> & { ref?: PolymorphicRef<C> }
) => React.ReactElement | null;

export const Button: ButtonComponent = React.forwardRef(
  <C extends React.ElementType = "button">(
    { as, variant, className, children, ...rest }: ButtonProps<C>,
    ref?: PolymorphicRef<C>
  ) => {
    const Component: React.ElementType = as || "button";
    const resolvedClassName = variant ? VARIANT_CLASS_NAMES[variant] : className;
    const extraProps: Record<string, unknown> = { ...rest };
    if (Component === "button" && extraProps.type === undefined) {
      extraProps.type = "button";
    }
    return (
      <Component ref={ref} className={resolvedClassName} {...extraProps}>
        {children}
      </Component>
    );
  }
) as unknown as ButtonComponent;

(Button as unknown as { displayName?: string }).displayName = "Button";
