export default function SectionHeading({ children }) {
  return (
    <div>
      <h2 className="text-3xl font-bold text-zinc-50">{children}</h2>
      <div className="mt-2 h-0.5 w-12 bg-amber-400" />
    </div>
  );
}
