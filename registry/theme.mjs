// One source for the theme: scripts/registry.mjs turns this into app/theme.css (docs site, manual install)
// and public/r/theme.json (shadcn CLI).

// One matte material: a body, lighter keys that stand on it and darker slots cut into it.
// --lit is the only colour, for things that are switched on.
const light = {
  background: "#E9E8E5", foreground: "#1C1B1A",
  card: "#F8F7F5", "card-foreground": "#1C1B1A",
  popover: "#FAF9F7", "popover-foreground": "#1C1B1A",
  primary: "#242322", "primary-foreground": "#FAFAF8",
  secondary: "#DEDCD8", "secondary-foreground": "#1C1B1A",
  muted: "#DEDCD8", "muted-foreground": "#5E5C58",
  accent: "#EDECE9", "accent-foreground": "#1C1B1A",
  destructive: "#B3261E", success: "#1C6B3C", warning: "#7A4F00",
  border: "#D4D2CD", input: "#D4D2CD", ring: "#1C1B1A",
  "chart-1": "#C94208", "chart-2": "#2B6CC4", "chart-3": "#A07000", "chart-4": "#17805F",
  lit: "#C94208", "lit-foreground": "#FFFFFF", well: "#DDDBD7", knob: "#FBFBF9", panel: "#F0EFEC",
  hi: "#FFFFFF", low: "rgba(28, 28, 20, 0.06)", rim: "rgba(28, 28, 20, 0.1)",
  shade: "rgba(28, 28, 20, 0.1)", cut: "rgba(28, 28, 20, 0.17)", lip: "rgba(255, 255, 255, 0.85)",
}

const dark = {
  background: "#181716", foreground: "#EEEDEA",
  card: "#282726", "card-foreground": "#EEEDEA",
  popover: "#282726", "popover-foreground": "#EEEDEA",
  primary: "#EEEDEA", "primary-foreground": "#1C1B1A",
  secondary: "#32302F", "secondary-foreground": "#EEEDEA",
  muted: "#32302F", "muted-foreground": "#A6A39E",
  accent: "#363433", "accent-foreground": "#EEEDEA",
  destructive: "#FF8A7D", success: "#62C98D", warning: "#E3B454",
  border: "#403E3B", input: "#403E3B", ring: "#EEEDEA",
  "chart-1": "#F0682A", "chart-2": "#5590E6", "chart-3": "#B98312", "chart-4": "#2E9E70",
  lit: "#FF7433", "lit-foreground": "#1F0E04", well: "#100F0E", knob: "#E4E4E0", panel: "#1F1E1D",
  hi: "rgba(255, 255, 255, 0.12)", low: "rgba(0, 0, 0, 0.3)", rim: "rgba(0, 0, 0, 0.6)",
  shade: "rgba(0, 0, 0, 0.34)", cut: "rgba(0, 0, 0, 0.7)", lip: "rgba(255, 255, 255, 0.09)",
}

export const cssVars = {
  theme: {
    "ease-spring": "cubic-bezier(.3, 1.1, .4, 1)",
    "animate-pop-in": "pop-in 160ms cubic-bezier(.2,.8,.2,1)",
    "animate-pop-out": "pop-out 110ms ease-in forwards",
    "animate-fade-in": "fade-in 160ms ease-out",
    "animate-fade-out": "fade-out 140ms ease-in forwards",
    "animate-slide-in": "slide-in 280ms cubic-bezier(.2,.8,.2,1)",
    "animate-slide-out": "slide-out 200ms ease-in forwards",
    "animate-expand": "expand 200ms ease-out",
    "animate-collapse": "collapse 180ms ease-out",
    "animate-sweep": "sweep 1.3s ease-in-out infinite",
    "animate-spring-in": "spring-in 160ms ease-out",
    "animate-draw": "draw 260ms ease-out",
    "animate-trace": "draw 900ms cubic-bezier(.3,.7,.2,1)",
    "animate-flip-top": "flip-top 240ms ease-in",
    "animate-flip-bottom": "flip-bottom 240ms ease-out 240ms backwards",
    "animate-marquee": "marquee 24s linear infinite",
    "animate-grow": "grow 500ms cubic-bezier(.2,.8,.2,1) backwards",
  },
  light: { ...light, radius: "0.65rem" },
  dark,
}

// --lx and --ly point from the page to the light: 0,-1 is straight up. Every shadow is worked out
// from them, so changing the two numbers on any element turns all the shadows inside it.
const cast = (by, blur, color, inset = "") => `${inset}calc(var(--lx) * -1 * ${by}) calc(var(--ly) * -1 * ${by}) ${blur} ${color}`
const rim = "0px 0px 0px 1px var(--rim)"
const none = "0px 0px 0px 0px transparent"

export const css = {
  // --depth: 1 is normal, 0 is flat, 2 is twice as deep.
  "@layer base": { ":root": { "--lx": "-0.26", "--ly": "-0.97", "--depth": "1" } },
  // A key or a plate that stands N px high. All states have the same six layers, so one turns into the next.
  "@utility raised-*": {
    "--e": "calc(--value(integer) * 1px * var(--depth))",
    "box-shadow": [
      cast("1px", "0px", "var(--hi)", "inset "), cast("-1px", "0px", "var(--low)", "inset "), rim,
      cast("1px", "1px", "var(--shade)"), cast("var(--e)", "calc(var(--e) * 1.6)", "var(--shade)"),
      cast("calc(var(--e) * 3)", "calc(var(--e) * 5) calc(var(--e) * -1)", "var(--shade)"),
    ].join(", "),
  },
  // The same key while it is held down.
  "@utility pressed-*": {
    translate: "calc(var(--lx) * -0.5px * --value(integer)) calc(var(--ly) * -0.5px * --value(integer))",
    "box-shadow": [cast("2px", "4px", "var(--cut)", "inset "), cast("-1px", "0px", "transparent", "inset "), rim, none, none, none].join(", "),
  },
  // A slot cut into the surface. Goes with bg-well.
  "@utility carved": {
    "box-shadow": [cast("1px", "2px", "var(--cut)", "inset "), cast("3px", "6px", "var(--low)", "inset "), rim, cast("1px", "0px 1px", "var(--lip)"), none, none].join(", "),
  },
  // Menus and dialogs, well above the page.
  "@utility floating": {
    "box-shadow": [cast("1px", "0px", "var(--hi)", "inset "), rim, cast("4px", "8px", "var(--shade)"), cast("18px", "40px -8px", "var(--cut)")].join(", "),
  },
  // One tile that slides to whichever child has slide-on. Style the tile with before: classes.
  // Browsers without anchor positioning keep a still tile on the active child instead.
  "@utility slide-track": {
    position: "relative",
    "anchor-scope": "--on",
    "&::before": {
      content: '""', position: "absolute", "position-anchor": "--on", opacity: "0",
      top: "anchor(top)", right: "anchor(right)", bottom: "anchor(bottom)", left: "anchor(left)",
      transition: "top 280ms var(--ease-spring), right 280ms var(--ease-spring), bottom 280ms var(--ease-spring), left 280ms var(--ease-spring), opacity 120ms",
    },
    "&:has(> [data-on], > [data-state=on], > [data-state=active], > [aria-current=page])::before": { opacity: "1" },
  },
  "@utility slide-on": { "anchor-name": "--on" },
  // Not defined for people who ask for less motion, so nothing moves for them.
  "@media (prefers-reduced-motion: no-preference)": {
    "@keyframes pop-in": { from: { opacity: "0", transform: "translateY(4px) scale(.97)" } },
    "@keyframes pop-out": { to: { opacity: "0", transform: "scale(.97)" } },
    "@keyframes fade-in": { from: { opacity: "0" } },
    "@keyframes fade-out": { to: { opacity: "0" } },
    "@keyframes slide-in": { from: { transform: "var(--slide)" } },
    "@keyframes slide-out": { to: { transform: "var(--slide)" } },
    "@keyframes spring-in": { from: { opacity: "0", transform: "scale(.7)" } },
    "@keyframes sweep": { from: { left: "-40%" }, to: { left: "100%" } },
    "@keyframes draw": { from: { "stroke-dashoffset": "1" } },
    "@keyframes grow": { from: { transform: "scaleY(0)" } },
    "@keyframes flip-top": { from: { transform: "rotateX(0deg)" }, to: { transform: "rotateX(-90deg)" } },
    "@keyframes flip-bottom": { from: { transform: "rotateX(90deg)" }, to: { transform: "rotateX(0deg)" } },
    "@keyframes marquee": { to: { transform: "translateX(-100%)" } },
    "@keyframes expand": { from: { height: "0" }, to: { height: "var(--h)" } },
    "@keyframes collapse": { from: { height: "var(--h)" }, to: { height: "0" } },
  },
}

const block = (o, pad = "  ") =>
  Object.entries(o).map(([k, v]) => typeof v === "string" ? `${pad}${k}: ${v};` : `${pad}${k} {\n${block(v, pad + "  ")}\n${pad}}`).join("\n")
const vars = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [`--${k}`, v]))

export function toCss() {
  const colors = Object.keys(light).map((k) => [`--color-${k}`, `var(--${k})`])
  const radii = [["sm", "calc(var(--radius) * 0.5)"], ["md", "calc(var(--radius) * 0.7)"], ["lg", "var(--radius)"], ["xl", "calc(var(--radius) * 1.35)"], ["2xl", "calc(var(--radius) * 1.7)"]]
  return [
    "/* Diya UI theme. Generated from registry/theme.mjs. */",
    "@custom-variant dark (&:is(.dark *));",
    `:root {\n${block(vars(cssVars.light))}\n}`,
    `.dark {\n${block(vars(cssVars.dark))}\n}`,
    `@theme inline {\n${block(Object.fromEntries([...colors, ...radii.map(([k, v]) => [`--radius-${k}`, v]), ...Object.entries(vars(cssVars.theme))]))}\n}`,
    "@layer base {\n  * {\n    border-color: var(--border);\n  }\n  body {\n    background-color: var(--background);\n    color: var(--foreground);\n  }\n}",
    block(css, ""),
  ].join("\n\n") + "\n"
}
