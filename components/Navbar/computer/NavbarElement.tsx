import { Hrefs } from "../handheld/DropdownItem";
import { Button } from "../../ui/Button";

const NavbarElement: React.FC = () => {
  return (
    <nav aria-label="Main" className="hidden bg:block">
      <ul className="flex items-center space-x-[2vw] p-[1vw] text-[max(0.9375rem,1.5vw)] font-bold 4xl:p-[2vw]">
        {Hrefs.map((item) => (
          <li key={item.id}>
            <Button as="a" variant="navDesktop" href={item.href} target="_blank" rel="noreferrer">
              {item.name}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavbarElement;
