import { MapPin } from "lucide-react";
import jan from "../images/jan.png";
import Logo from "../images/logo.svg";

const K = ({ children }: { children: string }) => (
  <span className="text-blue-600 dark:text-blue-300">"{children}"</span>
);
const S = ({ children }: { children: string }) => (
  <span className="text-emerald-600 dark:text-emerald-300">"{children}"</span>
);
const N = ({ children }: { children: number }) => (
  <span className="text-amber-600 dark:text-amber-300">{children}</span>
);
const P = ({ children }: { children: string }) => (
  <span className="text-slate-400 dark:text-slate-500">{children}</span>
);

const code =
  "font-mono text-xs leading-[1.4rem] text-slate-700 dark:text-slate-300 sm:text-[13px]";

interface Props {
  /** Year of the first open-source work. */
  since: number;
}

/**
 * One strap of the lanyard, with the logo printed on it in white.
 * It is a horizontal bar turned around the end that sits in the clip, so the logo
 * runs along it: up the left strap and down the right one, as on a real lanyard.
 * It is much longer than the gap above the badge: the rest runs up behind the
 * sticky page header.
 */
const Strap = ({ side }: { side: "left" | "right" }) => (
  <div
    className={`absolute bottom-[21px] flex h-[22px] w-[620px] items-center gap-5 bg-gradient-to-b from-blue-500 to-blue-600 px-6 ${
      side === "left"
        ? "left-1/2 -ml-1 origin-left rotate-[-101.8deg]"
        : "right-1/2 -mr-1 origin-right rotate-[101.8deg] justify-end"
    }`}
  >
    {Array.from({ length: 7 }, (_, i) => (
      <img
        key={i}
        src={Logo.src}
        alt=""
        width={58}
        height={13}
        className="h-[13px] w-auto shrink-0 brightness-0 invert"
      />
    ))}
  </div>
);

/**
 * The lanyard a badge hangs on: two straps that meet in a metal clip.
 * Decoration only. The badge seems to hang from the top of the page.
 */
const Lanyard = () => (
  <div aria-hidden="true" className="pointer-events-none relative z-10 -mb-[1.4rem] flex h-16 flex-col items-center justify-end sm:h-20">
    <Strap side="left" />
    <Strap side="right" />
    {/* Metal clip: a clamp that holds the straps, and a hook that goes through the slot. */}
    <span className="relative h-4 w-10 rounded-[5px] border border-slate-400/70 bg-gradient-to-b from-slate-100 to-slate-300 shadow-sm dark:border-slate-500/70 dark:from-slate-400 dark:to-slate-600" />
    <span className="relative -mt-px h-5 w-3 rounded-b-full border-2 border-t-0 border-slate-400 dark:border-slate-500" />
  </div>
);

/**
 * An ID badge on a lanyard: photo and name on top, and below them the claims of
 * a playful ID Token about the site owner. Only the payload: no header and no signature.
 * The name is the page's <h1>.
 */
const TokenCard = ({ since }: Props) => {
  // The badge swings around the point where the straps go behind the page header
  // (the hero's top padding above this element) and comes to rest slightly tilted.
  // The swing is smaller on phones, where there is little room beside the badge.
  return (
    <div className="rotate-[var(--badge-rest)] [--badge-rest:1.5deg] [--badge-swing:0.5deg] [transform-origin:50%_-3rem] motion-safe:animate-badge-swing sm:[--badge-swing:1.1deg] sm:[transform-origin:50%_-4rem] lg:[transform-origin:50%_-6rem]">
      <Lanyard />
      <div className="card relative overflow-hidden p-0 shadow-glow">
        {/* The slot the clip goes through. */}
        <span
          aria-hidden="true"
          className="mx-auto mt-3 block h-2.5 w-14 rounded-full border border-slate-200 bg-slate-100 shadow-inner dark:border-slate-700 dark:bg-slate-950"
        />
        <div className="flex flex-col items-center px-5 pb-5 pt-5 text-center sm:pb-6 sm:pt-6">
          <img
            src={jan.src}
            alt=""
            width={128}
            height={128}
            className="h-24 w-24 rounded-full object-cover shadow-md ring-4 ring-white dark:ring-slate-800 sm:h-32 sm:w-32"
          />
          <h1 className="mt-3 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:mt-4 sm:text-xl">
            Jan Škoruba
          </h1>
          <p className="mt-0.5 flex items-center justify-center gap-2.5 text-sm text-slate-500 dark:text-slate-400">
            Identity Engineer
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Prague
            </span>
          </p>
        </div>

        {/* On phones the badge is only photo and name; the claims would fill the whole screen. */}
        <pre
          className={`hidden overflow-x-auto border-t border-slate-200/80 px-4 py-3 dark:border-slate-800 sm:block ${code}`}
        >
          <code>
            <P>{"{"}</P>
            {"\n  "}
            <K>iss</K>
            <P>:</P> <S>https://skoruba.com</S>
            <P>,</P>
            {"\n  "}
            <K>sub</K>
            <P>:</P> <S>skoruba</S>
            <P>,</P>
            {"\n  "}
            <K>name</K>
            <P>:</P> <S>Jan Škoruba</S>
            <P>,</P>
            {"\n  "}
            <K>role</K>
            <P>:</P> <S>identity_engineer</S>
            <P>,</P>
            {"\n  "}
            <K>zoneinfo</K>
            <P>:</P> <S>Europe/Prague</S>
            <P>,</P>
            {"\n  "}
            <K>oss_since</K>
            <P>:</P> <N>{since}</N>
            <P>,</P>
            {"\n  "}
            <K>scope</K>
            <P>:</P> <S>openid oauth2.1 fapi2</S>
            {"\n"}
            <P>{"}"}</P>
          </code>
        </pre>
      </div>
    </div>
  );
};

export default TokenCard;
