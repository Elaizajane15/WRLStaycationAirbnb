// Shared banner for inner pages: rounded photo card with the title centered on it.
export default function PageHeader({ image, tag, title, height = 420 }) {
  return (
    <header className="page-card" style={{ height }}>
      <div className="parallax-layer" data-parallax="0.25">
        <img src={image} alt="" className="kenburns" />
      </div>
      <div className="page-card-shade" />
      <div className="page-card-content" data-scroll-fade>
        <p className="tag hero-fade" style={{ '--d': '150ms' }}>{tag}</p>
        <h1 className="serif hero-line" style={{ fontSize: 'clamp(40px,5.5vw,72px)', fontWeight: 500, lineHeight: 1.05, marginTop: 14, '--d': '300ms' }}>
          <span>{title}</span>
        </h1>
      </div>
    </header>
  );
}
