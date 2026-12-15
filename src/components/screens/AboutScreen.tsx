import { about } from '../../content/about'
import { SectionTitle } from '../ui/SectionTitle'
import { SectionFrame } from './SectionFrame'

/**
 * Tela 02 · Sobre (spec 002 FR-050, FR-051): no computador, foto à esquerda e texto à direita;
 * no celular, foto (~150px) centralizada e texto embaixo. A foto encolhe com a altura (FR-003).
 */
export function AboutScreen() {
  const { photo } = about
  return (
    <SectionFrame className="bg-cream" title={<SectionTitle>{about.title}</SectionTitle>}>
      <div className="flex min-h-0 w-full max-w-[1120px] flex-col items-center gap-4 lg:flex-row lg:justify-center lg:gap-16">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="aspect-square h-[clamp(96px,18dvh,150px)] w-auto shrink-0 rounded-full object-cover shadow-photo lg:h-[clamp(200px,48dvh,400px)]"
        />
        <div className="flex max-w-[643px] flex-col gap-3 lg:gap-5">
          {about.paragraphs.map((p) => (
            <p
              key={p.slice(0, 20)}
              className="text-[clamp(13px,1.9dvh,16px)] leading-[1.5] text-muted lg:text-[clamp(15px,2.3dvh,18px)] lg:leading-[1.6]"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </SectionFrame>
  )
}
