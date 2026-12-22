export default function NavSection({ title, children }) {
  return (
    <section className="border-line py-5 not-first:border-t">
      <h2 className="mb-3 px-3 font-mono text-sm font-semibold tracking-wider text-soft uppercase">
        {title}
      </h2>
      <ul className="space-y-1">{children}</ul>
    </section>
  )
}
