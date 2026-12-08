import { plans } from "../data/plans";
import coverCard from "../assets/optimized/cafe-card-cover.webp";
import coverMobile from "../assets/optimized/cafe-mobile-cover.webp";
import heroBackground from "../assets/optimized/hero-1920.webp";
import heroBackgroundSmall from "../assets/optimized/hero-960.webp";
import ArrowIcon from "./ArrowIcon";
import { useEffect, useRef, useState } from "react";
import { m, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "framer-motion";

export default function Hero() {
  const example = plans[0];
  const figureRef = useRef<HTMLElement>(null);
  const isInView = useInView(figureRef, { amount: 0.1 });
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const reduceMotion = useReducedMotion();
  const floating = isInView && pageVisible && !reduceMotion;
  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);
  const wavePhase = useRef(0);
  const waveStrength = useRef(0);
  const cardY = useMotionValue(0);
  const desktopY = useMotionValue(0);
  const phoneY = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (!floating) {
      waveStrength.current = 0;
      cardY.set(0);
      desktopY.set(0);
      phoneY.set(0);
      return;
    }
    // One shared sine wave travels left to right: card, desktop, then phone.
    const frameDelta = Math.min(delta, 64);
    wavePhase.current = (wavePhase.current + frameDelta * Math.PI * 2 / 5400) % (Math.PI * 2);
    waveStrength.current = Math.min(1, waveStrength.current + frameDelta / 900);
    const amplitude = 5 * waveStrength.current;
    cardY.set(-amplitude * Math.sin(wavePhase.current));
    desktopY.set(-amplitude * Math.sin(wavePhase.current - Math.PI * 2 / 3));
    phoneY.set(-amplitude * Math.sin(wavePhase.current - Math.PI * 4 / 3));
  });
  return (
    <section className="relative isolate grid min-h-[calc(100svh-68px)] items-center bg-[#111110] px-5 py-10 text-white min-[761px]:min-h-[calc(100svh-85px)] min-[761px]:px-10 lg:min-h-[min(720px,calc(100svh-85px))] lg:px-[max(52px,calc((100%-1248px)/2))] lg:py-16" aria-labelledby="cover-title">
      <img className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[center_42%]" src={heroBackground} srcSet={`${heroBackgroundSmall} 960w, ${heroBackground} 1920w`} sizes="100vw" alt="" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#111110]/10 via-[#111110]/5 to-[#111110]" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-[1248px] grid-cols-[minmax(0,1fr)] items-center justify-items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
      <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:items-center lg:gap-6 lg:text-center">
        <h1 className="row-start-1 text-center text-[clamp(42px,10.8vw,68px)] leading-[1.04] font-medium! tracking-[-0.04em] lg:text-[clamp(64px,6vw,96px)] lg:leading-[1.02]" id="cover-title">Tu negocio,<br />de su tarjeta<br /><em className="font-[Georgia,serif] font-normal">a su web.</em></h1>
        <p className="row-start-2 max-w-[37ch] text-center text-base leading-relaxed text-white/90 lg:text-lg">Diseñamos tu página y tu tarjeta QR para que tus clientes te encuentren con un escaneo.</p>
        <a className="row-start-4 inline-flex min-h-13 w-full max-w-sm items-center justify-center gap-5 bg-white px-5 py-3.5 text-sm font-semibold text-[#20180f]! transition-colors hover:bg-[#f6debe] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:w-auto lg:text-base" href="#planes">Ver planes desde {example.price} UYU <ArrowIcon className="size-[18px] shrink-0" direction="down" /></a>
      </div>
      <m.figure ref={figureRef} className="row-start-3 m-0 w-full min-w-0 max-w-[600px] lg:col-start-2 lg:row-start-1">
        <div className="relative aspect-[1.32] overflow-hidden bg-[#d4b695]">
          <m.img style={{ y: desktopY }} className="absolute top-[12%] left-[6%] h-auto w-[87%] shadow-[0_12px_28px_#44312145]" src={example.image} srcSet={`${example.imageSmall} 640w, ${example.image} 1200w`} sizes="(max-width: 1023px) min(87vw, 522px), 44vw" alt="Página web de ejemplo para Café Aurora" width="1200" height="675" fetchPriority="high" />
          <m.img style={{ y: cardY }} className="absolute bottom-[8%] left-[5%] h-auto w-[48%] -rotate-8 shadow-[0_9px_15px_#33201355]" src={coverCard} alt="Tarjeta QR a juego con la web" width="900" height="500" />
          <m.div style={{ y: phoneY }} className="absolute right-[5%] bottom-[5%] aspect-[390/844] h-[80%] overflow-hidden will-change-transform rounded-[18px] border-4 border-[#20201e] bg-[#20201e] shadow-[5px_16px_24px_#33201355] after:absolute after:top-1 after:left-[36%] after:h-[5px] after:w-[28%] after:rounded-lg after:bg-[#20201e] lg:rounded-[26px] lg:border-[6px] lg:after:top-1.5 lg:after:h-2">
            <img className="h-full w-full object-cover object-top" src={coverMobile} alt="Versión móvil de la página de Café Aurora en un celular" width="1170" height="2532" />
          </m.div>
        </div>
        <figcaption className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 pt-3 text-center text-xs leading-relaxed lg:justify-between lg:text-left"><strong className="text-base font-semibold">Café Aurora</strong><span className="text-white/80">Web en escritorio y celular + tarjeta QR</span></figcaption>
      </m.figure>
      </div>
    </section>
  );
}

