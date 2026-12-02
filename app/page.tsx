import WorkCard from "@/components/WorkCard";
import { works } from "@/content/works";

export default function WorksPage() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {works.map((work) => (
        <figure key={work.image}>
          <WorkCard work={work} />
          <figcaption className="mt-2 truncate text-center text-sm">{work.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
