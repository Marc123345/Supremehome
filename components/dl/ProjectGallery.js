// Project photos at a uniform 4:5 frame (most originals are portrait phone shots).
export default function ProjectGallery({ photos }) {
    return (
        <div className="dl-gallery">
            {photos.map((p) => (
                <figure key={p.src} data-reveal>
                    <a href={`/img/projects/${p.src}-1600.webp`} className="dl-gallery__frame" target="_blank" rel="noopener" aria-label={`${p.caption}: open full-size photo`}>
                        <img src={`/img/projects/${p.src}-800.webp`} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
                    </a>
                    <figcaption>{p.caption}</figcaption>
                </figure>
            ))}
        </div>
    )
}
