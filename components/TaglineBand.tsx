import Section from "./Section";
import Reveal from "./Reveal";
import { ScriptInitial } from "./ui";

export default function TaglineBand() {
  return (
    <Section bg="slate500" compact containerClassName="max-w-4xl text-center">
      <Reveal>
        <div className="mx-auto mb-8 h-px w-12 bg-ivory/40" />
        <p className="font-serif font-light italic leading-[1.18] text-balance text-[1.9rem] sm:text-4xl md:text-[3.1rem]">
          <ScriptInitial className="mr-0.5 inline-block -translate-y-1 align-middle text-[2.1em] not-italic text-cream">
            C
          </ScriptInitial>
          uidar do seu sorriso é cuidar de você.
        </p>
        <div className="mx-auto mt-8 h-px w-12 bg-ivory/40" />
      </Reveal>
    </Section>
  );
}
