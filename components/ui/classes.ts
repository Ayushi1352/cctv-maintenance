/*
  Sizes from 1024px up are in rem on a 1920px canvas
  (the root font is 100vw / 124 there, at most 15.5px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled). Phones and tablets use a 16px root font and their own sizes.
*/

/**
  The content box of every section: at most 1920px wide and centred, so on wider screens or when the browser is zoomed
  out the section background still fills the screen while the content stays where it is. Its side gutters are the same
  as the header's, so content lines up with the logo and the button: 16px on phones, 24px / 40px on tablets, 6rem from 1024px up.
*/
export const container = "mx-auto max-w-[124rem] px-4 sm:px-6 md:px-10 lg:px-[6rem]";

/** The space above and below every section (--section-gap is set on the page frame in the layout) */
export const sectionSpace = "py-[var(--section-gap)]";

/** Sections are reached by links under the fixed header, so they stop just below it */
export const scrollMargin = "scroll-mt-20 lg:scroll-mt-[9rem]";

/** The corner radius of cards, photos and panels: 6px on phones and tablets, 0.8rem from 1024px up */
export const radius = "rounded-md lg:rounded-[0.8rem]";

/** A white card with a thin border on the light bands */
export const cardClass = `border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:border-[0.0625rem] ${radius}`;

/** The fine grid drawn over the dark bands, like the overlay of a monitor */
export const gridOverlay =
  "bg-[linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] lg:bg-[size:4rem_4rem]";

/** The small label above a form field */
export const fieldLabel = "mb-2 block font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:mb-[0.8rem] lg:text-[1.15rem]";

/** Text fields, lists and the message box on light cards: a pale fill, a thin border, an amber border when in focus */
export const fieldClass =
  "block w-full min-w-0 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-tint)] px-4 py-3 font-sans text-[0.95rem] text-[var(--color-text)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_3px_var(--color-brand-12)] lg:rounded-[0.6rem] lg:border-[0.0625rem] lg:px-[1.6rem] lg:py-[1.2rem] lg:text-[1.2rem]";

/** The same field on graphite (the newsletter): a frosted field with light text */
export const darkFieldClass =
  "block w-full min-w-0 rounded-md border border-[var(--color-chalk-12)] bg-[var(--color-chalk-6)] px-4 py-3 font-sans text-[0.95rem] text-[var(--color-chalk)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-chalk-50)] focus:border-[var(--color-brand)] lg:rounded-[0.6rem] lg:border-[0.0625rem] lg:px-[1.6rem] lg:py-[1.2rem] lg:text-[1.2rem]";

/** Shared shape of the buttons: height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-11 gap-2.5 rounded-md px-5 text-[0.9rem] lg:h-[4.2rem] lg:gap-[0.8rem] lg:rounded-[0.6rem] lg:px-[2.4rem] lg:text-[1.15rem]";

/** Amber button with graphite text (the main action): a lighter amber on hover */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-brand)] font-sans font-bold text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brand-hover)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on graphite: a faint light outline, filled white with dark text on hover */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-chalk-30)] font-sans font-semibold text-[var(--color-chalk)] transition-colors duration-200 hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)] lg:border-[0.0625rem]";

/** Graphite button on white: turns amber with dark text on hover */
export const darkButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-ink)] font-sans font-semibold text-[var(--color-white)] transition-colors duration-200 hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on white: a soft outline, graphite outline on hover */
export const lightOutlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-border-strong)] bg-[var(--color-white)] font-sans font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-ink)] lg:border-[0.0625rem]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-200 group-hover:translate-x-1";

/** The pills over a filtered grid (services, projects, gallery, FAQ): the chosen one graphite, the others outlined */
export const pillClass = (selected: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 font-sans text-[0.88rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.1rem] lg:text-[1.15rem] ${
    selected
      ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-chalk)]"
      : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
  }`;

/** The row of pills: one sideways-scrolling row on phones, wrapped from 640px up */
export const pillRow = "-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:gap-[1.2rem] [&::-webkit-scrollbar]:hidden";

/** A band's background: white, light grey or graphite */
export const toneClass = (tone: "main" | "tint" | "dark" = "main") =>
  tone === "tint" ? "bg-[var(--color-bg-tint)]" : tone === "dark" ? "bg-[var(--color-ink)]" : "bg-[var(--color-bg-main)]";
