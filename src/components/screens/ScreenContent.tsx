import type { ScreenId } from '../../content/types'
import { ContactChannels } from '../contact/ContactChannels'
import { ContactForm } from '../contact/ContactForm'
import { AboutScreen } from './AboutScreen'
import { ContactScreen } from './ContactScreen'
import { EducationScreen } from './EducationScreen'
import { ExperienceScreen } from './ExperienceScreen'
import { HomeScreen } from './HomeScreen'
import { ProjectsScreen } from './ProjectsScreen'
import { SkillsScreen } from './SkillsScreen'

type Props = { id: ScreenId; onNavigate: (id: ScreenId) => void }

/** Conteúdo de cada tela, usado pelos dois layouts. */
export function ScreenContent({ id, onNavigate }: Props) {
  switch (id) {
    case 'home':
      return <HomeScreen onNavigate={onNavigate} />
    case 'sobre':
      return <AboutScreen />
    case 'experiencia':
      return <ExperienceScreen />
    case 'projetos':
      return <ProjectsScreen />
    case 'habilidades':
      return <SkillsScreen />
    case 'formacao':
      return <EducationScreen />
    case 'contato':
      return <ContactScreen channels={<ContactChannels />} form={<ContactForm />} />
  }
}
