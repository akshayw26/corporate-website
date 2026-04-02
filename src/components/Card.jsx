export default function Card({
  icon,
  gradient,
  tag,
  title,
  excerpt,
  linkText,
}) {
  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
      {/* Image Placeholder */}
      <div
        className={`aspect-video flex items-center justify-center text-5xl ${gradient}`}
      >
        {icon}
      </div>

      {/* Body */}
      <div className="p-6">
        <div className="text-xs font-bold tracking-[0.1em] uppercase text-prism-purple mb-3">
          {tag}
        </div>

        <h3 className="font-bold text-base text-text-dark mb-3 leading-snug">
          {title}
        </h3>

        <p className="text-sm text-text-mid leading-relaxed mb-6">{excerpt}</p>

        <span className="text-sm font-bold text-prism-purple inline-flex items-center gap-2 group">
          {linkText}
          <span className="transition-all group-hover:translate-x-2">→</span>
        </span>
      </div>
    </div>
  );
}
