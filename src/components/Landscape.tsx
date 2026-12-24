import s from "./Landscape.module.css";

export default function Landscape() {
  return (
    <svg aria-hidden="true" className={s.scene} viewBox="0 0 780 360" xmlns="http://www.w3.org/2000/svg">
     <defs>
      <linearGradient id="haze" x2="0" y2="1">
       <stop stopColor="var(--tone0, #99c7c3)"/><stop offset=".63" stopColor="var(--tone1, #ffedce)"/><stop offset="1" stopColor="var(--tone2, #83b6b3)"/>
      </linearGradient>
      <linearGradient id="mist" x2="0" y2="1">
       <stop stopColor="var(--tone3, #477e81)"/><stop offset="1" stopColor="var(--tone4, #d2dfce)"/>
      </linearGradient>
      <radialGradient id="light"><stop stopColor="var(--tone5, #fff0bc)"/><stop offset="1" stopColor="var(--tone6, #ffdaa1)" stopOpacity="0"/></radialGradient>
     </defs>
     <path fill="url(#haze)" d="M0 0h780v360H0z"/>
     <g className={s.stars} fill="#e0ffff">
      {Array.from({ length: 42 }, (_, i) => <circle key={i} cx={210 + i*137 % 570} cy={10+i*i*17 % 116} r={i%4 === 0 ? 1.5 : .8} />)}
     </g>
     <circle fill="url(#light)" cx="522" cy="116" r="170"/>
     <circle fill="var(--tone7, #fff8dc)" cx="522" cy="116" r="45"/>
     <path fill="var(--tone8, #fffcf0)" opacity=".55" d="M315 108l104-4 61 4zm169 24 113-5 88 5zm-67 6 55-2 60 2z"/>
     <path fill="var(--tone9, #869f9b)" opacity=".48" d="M0 140l120 15 78-25 50 22 43-4 40 15 57 8 48-15 40 12 53-17 18 3 89-39 44 13 100-37v141H0z"/>
     <path fill="url(#mist)" d="M0 100l157 50 51-1 78 27 31-4 77 28 66-10 39 1 85-28 20 1 65-26 29 8 82-28v116H0z"/>
     <path fill="var(--tone10, #396f73)" d="M0 150l145 16 65-8 54 15 21 1 58 26 46 8 38 18H0zm495 76 73-23 26-3 80-34 30 5 76-32v87z"/>
     <path className={s.ripples} fill="var(--tone11, #ffefca)" d="M0 226h780v3H0zm470 11h95l-57 3zm24 8h58l-24 2zm-23 12h106l-64 3zm14 14h59l-40 3zm-20 18h101l-69 2z"/>
     <path fill="var(--tone12, #20555a)" d="M780 188q-42 3-100 32t-117 36l217 7zM0 165l201 31 76 37 100 16 79 31-456 5z"/>
     <path fill="var(--tone13, #103b41)" d="M780 237l-57 23-35 5-63 29-51 9-58 27-140 30h404z"/>
     <g className={s.boat} transform="translate(434 262)">
      <path fill="#153b42" d="M-19 0h40l-7 5h-26zM0-36h1V0H0z"/>
      <path fill="#fff3d8" d="M-1-35V-3h-15Q-6-13-1-35"/>
      <path fill="#df906d" d="M3-29L16-4H3Z"/>
      <path fill="#193a40" opacity=".4" d="M-16 9h34l-22 2zm6 5h23l-10 2z"/>
     </g>
     <g className={s.birds} fill="none" stroke="var(--tone14, #17484c)" strokeWidth="2" strokeLinecap="round">
      <path d="M366 89q9-2 15 6 3-9 14-11m-66 31q7-1 11 4 3-7 10-8m58-43q5-1 9 4 2-6 8-7"/>
     </g>
    </svg>
  );
}
