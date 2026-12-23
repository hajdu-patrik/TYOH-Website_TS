import { AboutText } from "./AboutText";

/**
 * The three paragraphs sit on the open ground of the page artwork, so their
 * width and position follow the artwork: one layout for phones, one for
 * tablets (640-1023px, where the text needs wider columns to stay readable)
 * and one for desktops.
 */
const POSITIONS = [
  "ml-[2vw] max-w-[85%] sm:ml-0 sm:mr-[15%] sm:mt-[2vw] sm:max-w-[54%] sm:self-end lg:mr-[20%] lg:max-w-[30%]",
  "mt-[-5vw] max-w-[65%] self-end sm:ml-[25%] sm:mt-[1vw] sm:max-w-[43%] sm:self-auto lg:max-w-[40%]",
  "ml-[2vw] mt-[-5vw] max-w-[85%] sm:ml-[17%] sm:mt-[1vw] sm:max-w-[52%] lg:mt-[-1.5vw] lg:max-w-[40%]",
];

const About: React.FC = () => {
  return (
    <section
      aria-label="About The Yard of Horror"
      className="shadowmobile | max-sm:texthalo mx-[4vw] flex min-h-[425vw] flex-col gap-[15vw] px-[1vw] text-justify text-[4.5vw] leading-snug tracking-tight sm:mx-[2vw] sm:min-h-[190vw] sm:gap-[4vw] sm:px-[2vw] sm:pt-[4vw] sm:text-[clamp(0.8125rem,1.8vw,0.9375rem)] sm:tracking-normal lg:gap-[10vw] lg:text-[1.4vw] lg:leading-normal"
    >
      {AboutText.map((item, index) => (
        <p key={item.id} className={POSITIONS[index]}>
          {item.paragraph}
        </p>
      ))}
    </section>
  );
};

export default About;
