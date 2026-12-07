import { COMPARE_ROWS, CPA_DISCLAIMER } from "@/lib/content"

export function CompareTable() {
    return (
        <>
            <div className="dl-table-wrap">
                <table className="dl-table">
                    <caption className="sr-only">Fluid-applied restoration compared with tear-off and replacement</caption>
                    <thead>
                        <tr><th scope="col">Financial &amp; Operational Metric</th><th scope="col">Fluid-Applied Restoration System</th><th scope="col">Traditional Membrane Tear-Off &amp; Replacement</th></tr>
                    </thead>
                    <tbody>
                        {COMPARE_ROWS.map(([m, a, b]) => (
                            <tr key={m}><th scope="row">{m}</th><td className="is-good">{a}</td><td>{b}</td></tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="dl-footnote">*{CPA_DISCLAIMER}</p>
        </>
    )
}

export function SpecTable({ spec }) {
    return (
        <>
            <div className="dl-table-wrap">
                <table className="dl-table">
                    <caption className="sr-only">{spec.h}</caption>
                    <thead><tr>{spec.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                    <tbody>
                        {spec.rows.map((r) => (
                            <tr key={r[0]}>
                                <th scope="row">{r[0]}</th>
                                {r.slice(1).map((c, i) => <td key={i} className={`mono ${i === r.length - 2 && spec.cols.length === 4 ? "is-good" : ""}`}>{c}</td>)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {spec.note && <p className="dl-footnote">{spec.note}</p>}
        </>
    )
}
