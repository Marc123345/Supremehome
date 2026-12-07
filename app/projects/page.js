import { site } from "@/lib/site"
import { meta, graph, breadcrumbSchema } from "@/lib/seo"
import JsonLd from "@/components/dl/JsonLd"
import { PROJECTS } from "@/lib/projects"
import PageHero from "@/components/dl/PageHero"
import BeforeAfter from "@/components/dl/BeforeAfter"
import ProjectGallery from "@/components/dl/ProjectGallery"
import CtaBand from "@/components/dl/CtaBand"

const path = "/projects/"
export const metadata = meta({
    title: `Roof Coating & Flat Roof Projects | ${site.name}`,
    description: "Photos from recent Drylanders flat roof coating and replacement jobs: seam detailing, white coatings, modified bitumen and cap sheet installations.",
    path,
    image: "/img/projects/p3-coating-1600.webp",
})

export default function Projects() {
    return (
        <>
            <JsonLd data={graph(breadcrumbSchema([{ name: "Our Work", path }]))} />
            <PageHero crumbs={[{ name: "Our Work", path }]} eyebrow="Recent Drylanders Jobs" h1="Our Work"
                sub="Photos from our own crews on recent flat roof coating and replacement jobs. Drag the slider to compare before and after." image="projects/p2-after" cta={false} />

            {PROJECTS.map((p, i) => (
                <section key={p.slug} id={p.slug} className={`dl-sec ${i % 2 ? "dl-sec--concrete" : ""}`} aria-labelledby={`${p.slug}-h`}>
                    <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
                        <div className="lg:col-span-4">
                            <p className="dl-eyebrow">{String(i + 1).padStart(2, "0")} · {p.type}</p>
                            <h2 id={`${p.slug}-h`} className="dl-h2 dl-h2--minor">{p.title}</h2>
                            <p className="mt-5 max-w-[60ch] leading-[1.7] text-[var(--text-muted)]">{p.summary}</p>
                        </div>
                        <div className="lg:col-span-8">
                            {p.beforeAfter && <BeforeAfter {...p.beforeAfter} className="mx-auto max-w-[520px]" />}
                            {p.photos.length > 0 && <ProjectGallery photos={p.photos} />}
                        </div>
                    </div>
                </section>
            ))}

            <CtaBand title="Want to know what your roof needs?" text="An on-site assessment tells you whether the roof can be coated or needs replacing, with photos and a written scope." />
        </>
    )
}
