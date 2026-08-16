import { FreshnessBadge } from "./FreshnessBadge";

export type LedgerEntry = {
  topic: string;
  sourceClass: string;
  reviewed: string;
  nextReview: string;
  owner: string;
  status: "verified" | "review-due" | "stale" | "illustrative";
};

export function SourceLedger({ entries }: { entries: LedgerEntry[] }) {
  return (
    <div className="source-ledger" role="region" aria-label="Research freshness ledger" tabIndex={0}>
      <table className="data-table">
        <caption>Research freshness ledger</caption>
        <thead><tr><th scope="col">Topic</th><th scope="col">Evidence class</th><th scope="col">Review</th><th scope="col">Owner</th></tr></thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.topic}>
              <th scope="row">{entry.topic}</th>
              <td>{entry.sourceClass}</td>
              <td><FreshnessBadge status={entry.status} reviewed={entry.reviewed} nextReview={entry.nextReview} /></td>
              <td>{entry.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
