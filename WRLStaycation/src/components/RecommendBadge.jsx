import Icon, { Stars } from './Icon';

// Airbnb reviews carry a star rating; Facebook recommendations are yes/no, so they get a badge instead of stars.
export default function RecommendBadge({ review }) {
  if (review.source === 'airbnb') {
    return (
      <div className="rec-row">
        <Stars count={review.rating} size={14} />
        <span className="rec-tag">Airbnb review</span>
      </div>
    );
  }
  return (
    <div className="rec-row">
      <span className="rec-badge"><Icon name="heart" size={13} stroke={2} /> Recommends WRL Staycation</span>
      {(review.tags || []).map(t => <span key={t} className="rec-tag">{t}</span>)}
    </div>
  );
}
