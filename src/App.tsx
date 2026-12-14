import { home } from './content/home'
import { site } from './content/site'

/** Página provisória da base (T025): valida cores e fontes. */
export default function App() {
  return (
    <>
      <header className="flex h-[72px] items-center bg-ink px-20">
        <span className="font-display text-[22px] text-cream">{site.ownerName}</span>
      </header>
      <main className="px-40 py-24">
        <h1 className="max-w-[1026px] font-display text-[56px] leading-[1.15]">{home.title}</h1>
      </main>
    </>
  )
}
