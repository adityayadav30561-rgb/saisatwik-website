export default function Stars({ className = "size-4", fill = "#f5b301" }: { className?: string; fill?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label="Rated 4.8 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} data-star style={{ color: fill }}><svg viewBox="0 0 24 24" className={className} fill={i < 4 ? "currentColor" : "url(#half)"} stroke="currentColor" strokeWidth={1.2}>
          {i === 4 && <defs><linearGradient id="half"><stop offset="80%" stopColor={fill} /><stop offset="80%" stopColor="transparent" /></linearGradient></defs>}
          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
        </svg></span>
      ))}
    </span>
  );
}
