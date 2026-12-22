import { ArrowDown, Layers, ShieldCheck } from 'lucide-react'
import Badge from './Badge'

export default function ComponentCard({ name, description, category, downloads, scanned }) {
  return (
    <article className="flex gap-4 rounded-lg border border-line p-4 transition-colors hover:border-brand/50 sm:gap-5 sm:p-6">
      <span className="grid size-12 shrink-0 place-items-center rounded border border-amber-200 bg-amber-50 text-amber-500 dark:border-amber-900 dark:bg-amber-950">
        <Layers className="size-6" />
      </span>
      <div className="min-w-0">
        <h3 className="truncate font-mono text-lg font-semibold">{name}</h3>
        <p className="mt-1 line-clamp-2 max-w-md text-sm leading-6 text-soft">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Badge>{category}</Badge>
          <Badge variant="success" icon={ArrowDown}>
            {downloads}
          </Badge>
          {scanned && (
            <Badge icon={ShieldCheck} iconClass="text-brand">
              Scanned by NVIDIA SkillSpector
            </Badge>
          )}
        </div>
      </div>
    </article>
  )
}
