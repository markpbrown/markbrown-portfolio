import type { Detail } from '@/content'

interface DetailListProps {
  details: Detail[]
}

export const DetailList = ({ details }: DetailListProps) => (
  <dl className="mt-[1.1em] grid gap-[.6em] border-t-3 border-paper/20 pt-[1em] tall:mt-[.9em] tall:gap-[.5em] tall:pt-[.9em] tiny:mt-[.6em] tiny:gap-[.3em] tiny:pt-[.6em] short:mt-[.7em] short:gap-[.35em] short:pt-[.7em]">
    {details.map(({ term, lines }) => (
      <div key={term}>
        <dt className="font-display text-[1.4em] leading-none text-lamp tall:text-[1.56em]">
          {term}
        </dt>
        {lines.map((line) => (
          <dd key={line} className="mt-[.1em]">
            {line}
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
