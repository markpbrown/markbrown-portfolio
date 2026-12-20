interface TechListProps {
  technologies: string[]
}

export const TechList = ({ technologies }: TechListProps) => (
  <ul
    aria-label="Technologies"
    className="mt-[.7em] flex flex-wrap gap-x-[.35em] font-semibold text-mint"
  >
    {technologies.map((technology) => (
      <li key={technology} className="whitespace-nowrap not-last:after:content-[',']">
        {technology}
      </li>
    ))}
  </ul>
)
