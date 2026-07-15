import { Estadisticas } from '@/components/Estadisticas';
import { Explorador } from '@/components/Explorador';
import { Hero } from '@/components/Hero';
import { PapelPicado } from '@/components/PapelPicado';
import { PlanDelDia } from '@/components/PlanDelDia';
import { ProgresoProvider } from '@/components/ProgresoContext';
import { Ruleta } from '@/components/Ruleta';

export default function Home() {
  return (
    <ProgresoProvider>
      <Hero />
      <main>
        <Ruleta />
        <PlanDelDia />
        <Explorador />
        <Estadisticas />
      </main>
      <footer className="bg-tinta text-papel">
        <PapelPicado cantidad={30} />
        <div className="mx-auto max-w-4xl px-4 py-10 text-center">
          <p className="font-display text-2xl">Lotería CDMX 🎴</p>
          <p className="mt-2 font-semibold text-papel/70">
            189 cartas para pasear la Ciudad de México. ¡Corre y se va!
          </p>
        </div>
      </footer>
    </ProgresoProvider>
  );
}
