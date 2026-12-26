export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  as = 'h2',
  className = '',
}) {
  const Tag = as;
  const alignment =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
      ? 'text-right items-end'
      : 'text-center items-center mx-auto';

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </Tag>
      {subtitle && (
        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
