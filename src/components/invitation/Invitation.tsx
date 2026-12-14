"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { Blossoms } from "@/components/decor/Blossoms";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/strings";
import { trackEvent } from "@/lib/api";
import { useLang } from "@/lib/lang-store";
import { useAutoScroll } from "@/lib/use-auto-scroll";
import { Cover } from "./Cover";
import { Gallery } from "./Gallery";
import { GiftBox } from "./GiftBox";
import { Guestbook } from "./Guestbook";
import { Header, HeroClipDefs } from "./Header";
import { InfoSection } from "./InfoSection";
import { LangSwitch } from "./LangSwitch";
import { ReceptionInfo } from "./ReceptionInfo";
import { MusicButton } from "./MusicButton";
import { Schedule } from "./Schedule";
import { Venue } from "./Venue";
import { useT } from "./context";

/** Background music: starts from the Open tap (browsers require a gesture) and pauses while the tab is hidden. */
function useMusic(src: string, volume: number) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const resumeOnVisible = useRef(false);

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = volume;
    a.play().catch(() => {
      // blocked or the file is missing; the button stays in the "off" state
    });
  }, [volume]);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) play();
    else a.pause();
  }, [play]);

  useEffect(() => {
    const onVisibility = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden && !a.paused) {
        a.pause();
        resumeOnVisible.current = true;
      } else if (!document.hidden && resumeOnVisible.current) {
        resumeOnVisible.current = false;
        play();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [play]);

  const element = <audio ref={audio} src={src} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />;
  return { element, playing, play, toggle };
}

function DressCode() {
  const { t } = useT();
  return (
    <section className="w-full px-4 sm:px-6">
      <SectionTitle>{t(ui.dressCode.title)}</SectionTitle>
      <ul className="mx-auto mt-7 grid w-full max-w-xs grid-cols-3 gap-2 text-center font-lora text-sm text-ink sm:mt-9">
        {invitation.dressCode.map(({ color, label }) => (
          <li key={color} className="flex flex-col items-center gap-2.5">
            <span aria-hidden="true" className="size-12 rounded-full border border-ink/20 sm:size-14" style={{ backgroundColor: color }} />
            <span>{t(label)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Closing() {
  const { t } = useT();
  const { thanksTitle, thanks, apologyTitle, apology } = ui.closing;
  return (
    <footer className="invitation-hero relative flex w-full flex-col items-center gap-12 px-8 pb-20 pt-16 text-center sm:px-12 md:gap-14 md:py-20">
      {[[thanksTitle, thanks], [apologyTitle, apology]].map(([title, message]) => (
        <div key={title.en} className="w-full max-w-[520px]">
          <h2 className="font-tnr text-xl font-semibold leading-relaxed km:font-names km:font-normal md:text-2xl">
            {t(title)}
          </h2>
          <div aria-hidden="true" className="mx-auto my-4 flex w-32 items-center gap-2 text-[var(--gold)]">
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-current" />
            <span className="size-1.5 rotate-45 bg-current" />
            <span className="h-px flex-1 bg-linear-to-r from-current to-transparent" />
          </div>
          <p className="font-lora text-sm leading-[1.9] md:text-base md:leading-[1.9]">{t(message)}</p>
        </div>
      ))}
    </footer>
  );
}

export function Invitation() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const { lang } = useLang();
  const music = useMusic(invitation.music.src, invitation.music.volume);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => trackEvent("view"), []);
  useEffect(() => {
    if (revealed) mainRef.current?.focus({ preventScroll: true });
  }, [revealed]);
  useAutoScroll(revealed, 51);

  const open = () => {
    if (opened) return;
    music.play(); // must run inside the tap handler to be allowed to autoplay
    trackEvent("open");
    setOpened(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {music.element}
      <AnimatePresence onExitComplete={() => setRevealed(true)}>
        {!opened && <Cover key="cover" onOpen={open} />}
      </AnimatePresence>

      <main ref={mainRef} tabIndex={-1} className="relative isolate min-h-screen w-full" inert={!revealed}>
        <div aria-hidden="true" className="invitation-backdrop pointer-events-none fixed inset-0">
          {opened && <Blossoms count={8} />}
        </div>
        <div className="relative flex w-full justify-center overflow-x-clip">
          <div className="invitation-paper relative isolate w-full max-w-[var(--column)] overflow-hidden bg-paper text-ink">
            <HeroClipDefs />

            <div className="relative z-10 flex flex-col items-center gap-14 md:gap-18">
              <Header opened={opened} />
              <InfoSection />
              <Gallery />
              <ReceptionInfo />
              <Venue />
              <DressCode />
              <Schedule />
              <Guestbook />
              <GiftBox />
              <Closing />
            </div>
          </div>
        </div>
      </main>

      {revealed && (
        <>
          <LangSwitch className="fixed top-5 z-40 right-[max(1.25rem,calc((100vw_-_var(--column))/2_+_1.25rem))]" />
          <MusicButton playing={music.playing} onToggle={music.toggle} />
        </>
      )}
    </MotionConfig>
  );
}
