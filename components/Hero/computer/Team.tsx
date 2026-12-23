import { useState } from "react";
import {
  ArrowSmallLeftIcon,
  ArrowSmallRightIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { SliderData } from "../handheld/Sliderdata";

const ARROW_CLASS_NAME =
  "absolute top-[calc(40%-4px)] z-20 flex h-11 w-11 select-none items-center justify-center text-white hover:text-stone-400 sm:hidden";

/**
 * Phones show one gravestone at a time with arrows; from 640px all of them
 * stand side by side. Both layouts share the same list items.
 */
const Team: React.FC = () => {
  const [current, setCurrent] = useState<number>(0);
  const move = (step: number) => {
    setCurrent((index) => (index + step + SliderData.length) % SliderData.length);
  };

  return (
    <section
      aria-labelledby="team-heading"
      className="shadowmobile | mt-[216vw] flex min-h-[174vw] flex-col sm:mt-0 sm:min-h-[50vw]"
    >
      <h2
        id="team-heading"
        className="mb-[5vw] text-center text-[6vw] font-bold tracking-[0.15vw] sm:mb-[2vw] sm:text-[max(1.25rem,2vw)]"
      >
        Team
      </h2>
      <div className="relative">
        <button
          type="button"
          aria-label="Previous team member"
          onClick={() => move(-1)}
          className={`${ARROW_CLASS_NAME} left-3`}
        >
          <ArrowSmallLeftIcon aria-hidden="true" className="h-9 w-9" />
        </button>
        <button
          type="button"
          aria-label="Next team member"
          onClick={() => move(1)}
          className={`${ARROW_CLASS_NAME} right-3`}
        >
          <ArrowSmallRightIcon aria-hidden="true" className="h-9 w-9" />
        </button>
        <ul className="grid justify-items-center sm:flex sm:select-none sm:items-center sm:justify-center">
          {SliderData.map((slide, index) => (
            <li
              key={slide.id}
              className={`max-sm:col-start-1 max-sm:row-start-1 max-sm:transition-[transform,scale,opacity,visibility] max-sm:duration-1000 ${
                index === current
                  ? "max-sm:scale-[1.025]"
                  : "max-sm:invisible max-sm:opacity-0"
              }`}
            >
              <a href={slide.link} target="_blank" rel="noreferrer" className="block">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  sizes="(min-width: 640px) 19.1vw, 61.1vw"
                  draggable="false"
                  className="box h-[80vw] w-[80vw] object-contain sm:h-[25vw] sm:w-[25vw]"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Team;
