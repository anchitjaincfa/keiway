type Freshness = "verified" | "review-due" | "stale" | "illustrative";

const labels: Record<Freshness, string> = {
  verified: "Verified",
  "review-due": "Review due",
  stale: "Needs review",
  illustrative: "Illustrative",
};

export function FreshnessBadge({ status, reviewed, nextReview }: {
  status: Freshness;
  reviewed?: string;
  nextReview?: string;
}) {
  return (
    <span className={"freshness-badge status-" + status}>
      <span className="status-dot" aria-hidden="true" />
      <span>{labels[status]}</span>
      {reviewed ? <span className="freshness-detail">Reviewed {reviewed}</span> : null}
      {nextReview ? <span className="freshness-detail">Next review {nextReview}</span> : null}
    </span>
  );
}
