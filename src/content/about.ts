import foto from '../assets/images/foto.webp'
import type { AboutContent } from './types'

export const about: AboutContent = {
  title: 'Sobre mim',
  paragraphs: [
    'Sou desenvolvedor Full Stack e atuo como Residente Portuário em Inovação no Porto do Itaqui, onde transformo dificuldades em sistemas interativos: de um sistema de gestão de contratos a uma IA que analisa documentos jurídicos extensos.',
    'Comecei pelo front-end, avancei para o back-end e hoje trabalho com a aplicação inteira. Acredito que uma boa solução nasce de entender bem o problema antes de programar. Gosto de explicar minhas decisões técnicas, afinal é explicando que você mostra o que sabe e o caminho que vai seguir.',
  ],
  photo: { src: foto, alt: 'Foto de Willame Silva', width: 800, height: 800 },
}
