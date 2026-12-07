// Visual replacements for the old spec tables.

const nums = (s) => (String(s).match(/\d+(?:\.\d+)?/g) || []).map(Number)

// ASTM property cards. spec: { cols, rows: [property, method, minimum, typical?], note }
// With a "typical" column, each card shows a gauge: typical product range (amber band)
// against the ASTM minimum/maximum (marker). Without it, the ASTM value is shown large.
export function SpecCards({ spec }) {
    const hasTypical = spec.cols.length === 4
    return (
        <>
            <ul className="dl-spec">
                {spec.rows.map(([prop, method, min, typ]) => {
                    const lowerBetter = /^max/i.test(min) || /^</.test(String(typ || ""))
                    const m = nums(min)[0]
                    let t = nums(typ || "")
                    if (typ && /^</.test(typ)) t = [0, t[0]]
                    const gauge = hasTypical && m !== undefined && t.length
                    const top = gauge ? Math.max(m, ...t) * 1.18 : 0
                    const pc = (v) => `${(v / top) * 100}%`
                    return (
                        <li key={prop} className="dl-spec__card" data-reveal>
                            <div className="dl-spec__head">
                                <h3>{prop}</h3>
                                <span className="dl-spec__method">{method}</span>
                            </div>
                            <p className="dl-spec__value">{hasTypical ? typ : min}</p>
                            <p className="dl-spec__caption">{hasTypical ? "Typical high-solids product range" : "ASTM D6083 minimum"}</p>
                            {gauge && (
                                <div className="dl-spec__gauge" aria-hidden="true">
                                    <span className="dl-spec__band" style={{ left: pc(t.length > 1 ? t[0] : 0), width: pc(t.length > 1 ? t[1] - t[0] : t[0]) }} />
                                    <span className="dl-spec__min" style={{ left: pc(m) }} />
                                </div>
                            )}
                            {hasTypical && (
                                <p className="dl-spec__std"><span className="dl-spec__dot" aria-hidden="true" />ASTM {lowerBetter ? "maximum" : "minimum"}: <strong>{min.replace(/^(Minimum|Maximum)\s*/i, "")}</strong>{lowerBetter ? " (lower is better)" : ""}</p>
                            )}
                        </li>
                    )
                })}
            </ul>
            {spec.note && <p className="dl-footnote">{spec.note}</p>}
        </>
    )
}

// Dry-film-thickness tiers as three cards with a thickness bar. tiers: [label, text]
export function TierCards({ tiers }) {
    const milsText = tiers.map(([, d]) => d.match(/(\d+(?: to \d+)?) dry mils/i)?.[1] || String(nums(d)[0]))
    const mils = milsText.map((t) => Math.max(...nums(t)))
    const top = Math.max(...mils)
    return (
        <ol className="dl-tiers">
            {tiers.map(([label, d], i) => {
                const [, years] = label.match(/(\d+)/) || []
                return (
                    <li key={label} className="dl-tiers__card" data-reveal>
                        <span className="dl-tiers__years"><strong>{years}</strong> yr</span>
                        <h3>{label}</h3>
                        <div className="dl-tiers__bar" aria-hidden="true"><span style={{ width: `${(mils[i] / top) * 100}%` }} /></div>
                        <p className="dl-tiers__mils"><strong>{milsText[i]}</strong> dry mils minimum</p>
                        <p className="dl-tiers__text">{d}</p>
                    </li>
                )
            })}
        </ol>
    )
}
