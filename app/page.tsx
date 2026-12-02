import Image from "next/image";
import { works } from "@/content/works";

export default function WorksPage() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {works.map((work) => (
        <figure key={work.image}>
          <div className="relative aspect-square">
            <Image
              src={work.image}
              alt={work.caption}
              fill
              sizes="33vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 truncate text-center text-sm">{work.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
