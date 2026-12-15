import Reveal from "@/components/Reveal";

export default function SectionHead({
  id,
  label,
  title,
  intro,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <p className="label">{label}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-bold sm:text-5xl">
        {title}
      </h2>
      <div className="ruler mt-5" aria-hidden="true" />
      {intro && <p className="mt-4 max-w-2xl text-muted">{intro}</p>}
    </Reveal>
  );
}
