import ComponentCard from './ComponentCard'

export default function CardGrid({ items, view }) {
  if (items.length === 0) {
    return <p className="py-20 text-center text-soft">Nothing matches. Try another search.</p>
  }

  return (
    <div className={`grid gap-6 ${view === 'grid' ? 'xl:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <ComponentCard key={item.id} {...item} />
      ))}
    </div>
  )
}
