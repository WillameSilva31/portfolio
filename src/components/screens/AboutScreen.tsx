import { about } from '../../content/about'
import { SectionTitle } from '../ui/SectionTitle'
import { screenBase } from './screenStyles'

/** Tela 02 · Sobre: foto circular + título e dois parágrafos. */
export function AboutScreen() {
  const { photo } = about
  return (
    <div className={`bg-cream ${screenBase}`}>
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center lg:gap-16 xl:gap-20">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="size-60 shrink-0 rounded-full object-cover shadow-photo lg:size-[320px] xl:size-[400px]"
        />
        <div className="flex max-w-[643px] flex-col gap-5">
          <SectionTitle>{about.title}</SectionTitle>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="text-[18px] leading-[1.6] text-muted">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
