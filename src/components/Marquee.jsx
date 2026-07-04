import './Marquee.css';

export default function Marquee({
  items = [],
  speed = 30,
  direction = 'left',
  separator = '✦',
  className = '',
}) {
  const animationClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';
  const animationDuration = `${speed}s`;

  return (
    <div className={`marquee-wrapper ${className}`}>
      <div
        className={`marquee-track ${animationClass}`}
        style={{ animationDuration }}
      >
        {[...Array(2)].map((_, dupeIndex) => (
          <div className="marquee-content" key={dupeIndex}>
            {items.map((item, index) => (
              <span className="marquee-item" key={`${dupeIndex}-${index}`}>
                <span className="marquee-text">{item}</span>
                <span className="marquee-separator">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
