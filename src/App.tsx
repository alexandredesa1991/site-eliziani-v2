import {useEffect, useState} from 'react';
import {About} from './components/About';
import {BookingModal, type BookingModalState} from './components/BookingModal';
import {Footer, Header} from './components/Chrome';
import {FaqAndReserve} from './components/FaqAndReserve';
import {GalleryReel} from './components/GalleryReel';
import {Hero} from './components/Hero';
import {Journey} from './components/Journey';
import {Modalities} from './components/Modalities';
import {MovementDepth} from './components/MovementDepth';
import {Services} from './components/Services';
import {useReducedMotion} from './hooks/useReducedMotion';
import {startScroll} from './lib/scroll';

export default function App() {
  const reduced = useReducedMotion();
  const [booking, setBooking] = useState<BookingModalState>({open: false});

  useEffect(() => startScroll(reduced), [reduced]);

  const openBooking = (opts?: {goal?: string; modality?: string}) => {
    setBooking({open: true, goal: opts?.goal, modality: opts?.modality});
  };

  return (
    <>
      <Header onOpenBooking={() => openBooking()} />
      <main>
        <Hero onOpenBooking={() => openBooking()} />
        <GalleryReel />
        <Services onSelectService={(goal) => openBooking({goal})} />
        <Journey />
        <Modalities onSelectModality={(modality) => openBooking({modality})} />
        <MovementDepth
          onOpenBooking={() =>
            openBooking({
              goal: 'Consulta Nutricional (Individual, Infantil, 60+, Casal ou Família)',
            })
          }
        />
        <About />
        <FaqAndReserve />
      </main>
      <Footer />
      <BookingModal state={booking} onClose={() => setBooking((s) => ({...s, open: false}))} />
    </>
  );
}
