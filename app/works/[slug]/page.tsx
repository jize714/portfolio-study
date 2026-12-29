import { categories } from "@/data/categories";
import { getPublishedWorks } from "@/data/works";
import Link from "next/link";

// 미리 만들어 둘 주소 목록: 공개한 작업마다 하나씩
export function generateStaticParams() {
 return getPublishedWorks().map((work) => ({ slug: work.slug }));
}

export default async function WorkDetailPage({
 params,
}: PageProps<"/works/[slug]">) {
 const { slug } = await params;
 const work = getPublishedWorks().find((item) => item.slug === slug);
 if (!work) return null;

 const category = categories.find((item) => item.id === work.category);

 const video = work.media.find((item) => item.type !== "image");
 const chips = [
  category?.label,
  work.duration,
  work.period,
  video?.vertical ? "세로 9:16" : undefined,
  work.client,
 ].filter((chip) => chip !== undefined);

 return (
  <article className="px-4 pt-25.5 pb-13 lg:px-12 lg:pt-31.5 lg:pb-20">
   <div className="flex max-w-2xl flex-col gap-5">
    <p className="text-sm leading-tight font-bold">
     <Link
      href={`/works?category=${work.category}`}
      className="text-primary hover:underline"
     >
      {category?.label}
     </Link>
    </p>

    <h1
     className="text-3xl leading-tight font-extrabold 
                tracking-tight lg:text-5xl"
    >
     {work.title}
    </h1>

    <ul className="flex flex-wrap gap-1.5">
     {chips.map((chip) => (
      <li
       key={chip}
       className="rounded-sm border border-foreground/30 px-2 py-0.5
                text-sm leading-tight text-foreground/70 tabular-nums"
      >
       {chip}
      </li>
     ))}
    </ul>

    <p className="text-base leading-tight lg:text-lg">{work.summary}</p>

    <div
     className="mt-2 flex flex-col gap-1.5 text-base
                leading-tight lg:text-lg"
    >
     <div className="flex gap-3">
      <span className="w-16 shrink-0 text-meta-foreground">역할</span>
      <span>{work.role.join(" | ")}</span>
     </div>
     {work.tools.length > 0 && (
      <div className="flex gap-3">
       <span className="w-16 shrink-0 text-meta-foreground">도구</span>
       <span>{work.tools.join(" | ")}</span>
      </div>
     )}
    </div>
   </div>
  </article>
 );
}
