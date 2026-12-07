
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
