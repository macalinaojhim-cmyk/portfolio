/**
 * Shared bento card shell: rounded card with an icon badge,
 * uppercase title, short description, and optional index label.
 */
export default function BentoCard({
  id,
  icon: Icon,
  title,
  desc,
  index,
  className = "",
  children,
}) {
  return (
    <section id={id} className={`card ${className}`.trim()}>
      <header className="card-head">
        <span className="card-icon" aria-hidden="true">
          {Icon ? <Icon /> : null}
        </span>
        <div className="card-head-text">
          <h2 className="card-title">{title}</h2>
          {desc && <p className="card-desc">{desc}</p>}
        </div>
        {index && <span className="card-index">{index}</span>}
      </header>
      <div className="card-body">{children}</div>
    </section>
  );
}
