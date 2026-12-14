import { education } from '../../content/education'
import { site } from '../../content/site'
import { ExternalLink } from '../ui/ExternalLink'
import { SectionTitle } from '../ui/SectionTitle'
import { screenBase, screenInner } from './screenStyles'

const card = 'on-dark flex flex-col rounded-[5px] bg-ink p-7 text-cream shadow-hard'

/** Tela 06 · Formação e certificados. */
export function EducationScreen() {
  return (
    <div className={`bg-cream ${screenBase}`}>
      <div className={`gap-8 ${screenInner}`}>
        <SectionTitle>{education.title}</SectionTitle>
        <div className="grid gap-10 lg:grid-cols-[498fr_558fr] lg:gap-16">
          <ul className="flex flex-col gap-7">
            {education.degrees.map((d) => (
              <li key={d.course} className={`${card} gap-1.5`}>
                <h3 className="text-[22px] font-bold text-white">{d.course}</h3>
                <p className="text-[15px] leading-[1.4] font-bold text-blood-on-dark">{d.institution}</p>
                <p className="text-[15px] leading-[1.4]">{d.period}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-5">
            <div className={`${card} gap-3`}>
              <h3 className="text-[22px] font-bold text-white">{education.certificatesTitle}</h3>
              <ul className="flex list-disc flex-col gap-3 pl-5 text-[16px] leading-[1.5]">
                {education.certificates.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <ExternalLink href={site.certificatesUrl} className="self-start text-[15px] leading-[1.4] font-bold text-ink underline-offset-4 hover:underline">
              {education.certificatesCta}
            </ExternalLink>
          </div>
        </div>
      </div>
    </div>
  )
}
