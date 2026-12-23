import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { Hrefs } from "./DropdownItem";
import { useRef, useState } from "react";
import useCloseMenu from "./Sidebarclose";
import { Button } from "../../ui/Button";

const MobileNavbar: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useCloseMenu(open, menuRef, buttonRef, () => setOpen(false));

  return (
    <nav
      aria-label="Main"
      ref={menuRef}
      className={`${
        open ? "bottom-0 min-h-screen w-[75%] p-5 pt-10" : "h-screen w-0 pt-5"
      } absolute inset-0 bg-[#1b282b] opacity-97 shadow-2xl shadow-[#005B61] transition-[width,padding] duration-300 bg:hidden`}
    >
      <Button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className={`h-11 pb-1 pt-2 ${open ? "w-14 pl-4" : "w-14 pl-5"}`}
      >
        {open ? (
          <XMarkIcon aria-hidden="true" className="h-8 w-8" />
        ) : (
          <Bars3Icon aria-hidden="true" className="h-8 w-8 drop-shadow-[0_1px_2px_#000]" />
        )}
      </Button>
      <ul
        id="mobile-menu"
        className={`mt-[8vw] flex flex-col overflow-hidden text-white transition-[visibility] duration-300 ${
          open ? "visible" : "invisible"
        }`}
      >
        {Hrefs.map((item) => (
          <li key={item.id}>
            <Button as="a" variant="navMobile" href={item.href}>
              <span className="font-bold italic">{item.name}</span>
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MobileNavbar;
