<p align="center"><img src="docs/logo.svg" alt="" width="72" height="72"></p>
<h1 align="center">Diya UI</h1>
<p align="center">100 React components for shadcn/ui, in light and dark. One light casts every shadow.</p>
<p align="center">
  <a href="https://wantedvikas.github.io/diya-ui/"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-C94208?style=for-the-badge"></a>
  <a href="https://wantedvikas.github.io/diya-ui/components/"><img alt="100 components" src="https://img.shields.io/badge/components-100-1C1B1A?style=for-the-badge"></a>
  <a href="LICENSE"><img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-1C1B1A?style=for-the-badge"></a>
  <a href="https://x.com/vikasfrontend"><img alt="Follow @vikasfrontend on X" src="https://img.shields.io/badge/follow-%40vikasfrontend-1C1B1A?style=for-the-badge&logo=x"></a>
</p>
<p align="center">
  <a href="https://wantedvikas.github.io/diya-ui/">Website</a> · <a href="https://wantedvikas.github.io/diya-ui/components/">Components</a> · <a href="https://wantedvikas.github.io/diya-ui/docs/">Install</a> · <a href="https://x.com/vikasfrontend">@vikasfrontend</a>
</p>

![Turning a knob on the home page moves the light, and all the shadows follow](docs/light.gif)

## Install

You need React and Tailwind CSS v4. If your project does not have shadcn/ui yet, set it up first:

```bash
npx shadcn@latest init
```

Then add a component. The first one also brings the theme, which replaces the colours in your CSS file.

```bash
npx shadcn@latest add https://wantedvikas.github.io/diya-ui/r/button.json
```

Or add everything:

```bash
npx shadcn@latest add https://wantedvikas.github.io/diya-ui/r/all.json
```

With pnpm use `pnpm dlx`, with yarn `yarn dlx`, and with bun `bunx --bun` in place of `npx`. Every component page also has the full file to copy by hand.

## Use

```tsx
import { Button } from "@/components/ui/button"

export default function Page() {
  return <Button variant="primary">Save</Button>
}
```

The files are yours. Change anything in them.

## Move the light

Every shadow is worked out from three numbers. Set them on the page, or on one element to change only that part.

```css
:root {
  --lx: -0.26;  /* left or right */
  --ly: -0.97;  /* up or down: -1 is straight above */
  --depth: 1;   /* 0 is flat, 2 is twice as deep */
}
```

Four Tailwind classes draw the surfaces, so your own parts can match: `raised-4`, `pressed-4`, `carved` and `floating`.

Dark mode is the `dark` class on any element.

## Components

**Actions**: [Button](https://wantedvikas.github.io/diya-ui/components/button/), [Button group](https://wantedvikas.github.io/diya-ui/components/button-group/), [Copy button](https://wantedvikas.github.io/diya-ui/components/copy-button/), [Hold button](https://wantedvikas.github.io/diya-ui/components/hold-button/), [Slide button](https://wantedvikas.github.io/diya-ui/components/slide-button/), [Speed dial](https://wantedvikas.github.io/diya-ui/components/speed-dial/), [Social button](https://wantedvikas.github.io/diya-ui/components/social-button/), [Toggle](https://wantedvikas.github.io/diya-ui/components/toggle/), [Toggle group](https://wantedvikas.github.io/diya-ui/components/toggle-group/)

**Forms**: [Input](https://wantedvikas.github.io/diya-ui/components/input/), [Input group](https://wantedvikas.github.io/diya-ui/components/input-group/), [Textarea](https://wantedvikas.github.io/diya-ui/components/textarea/), [Field](https://wantedvikas.github.io/diya-ui/components/field/), [Checkbox](https://wantedvikas.github.io/diya-ui/components/checkbox/), [Radio group](https://wantedvikas.github.io/diya-ui/components/radio-group/), [Radio cards](https://wantedvikas.github.io/diya-ui/components/radio-cards/), [Switch](https://wantedvikas.github.io/diya-ui/components/switch/), [Slider](https://wantedvikas.github.io/diya-ui/components/slider/), [Knob](https://wantedvikas.github.io/diya-ui/components/knob/), [XY pad](https://wantedvikas.github.io/diya-ui/components/xy-pad/), [Number input](https://wantedvikas.github.io/diya-ui/components/number-input/), [Password input](https://wantedvikas.github.io/diya-ui/components/password-input/), [Phone input](https://wantedvikas.github.io/diya-ui/components/phone-input/), [Keypad](https://wantedvikas.github.io/diya-ui/components/keypad/), [Verification code](https://wantedvikas.github.io/diya-ui/components/input-otp/), [Select](https://wantedvikas.github.io/diya-ui/components/select/), [Multi select](https://wantedvikas.github.io/diya-ui/components/multi-select/), [Combobox](https://wantedvikas.github.io/diya-ui/components/combobox/), [Tags input](https://wantedvikas.github.io/diya-ui/components/tags-input/), [Rating](https://wantedvikas.github.io/diya-ui/components/rating/), [Calendar](https://wantedvikas.github.io/diya-ui/components/calendar/), [Date picker](https://wantedvikas.github.io/diya-ui/components/date-picker/), [Time picker](https://wantedvikas.github.io/diya-ui/components/time-picker/), [File upload](https://wantedvikas.github.io/diya-ui/components/file-upload/), [Image picker](https://wantedvikas.github.io/diya-ui/components/image-picker/), [Color picker](https://wantedvikas.github.io/diya-ui/components/color-picker/), [Gradient picker](https://wantedvikas.github.io/diya-ui/components/gradient-picker/), [Text editor](https://wantedvikas.github.io/diya-ui/components/text-editor/), [Signature pad](https://wantedvikas.github.io/diya-ui/components/signature-pad/)

**Display**: [Card](https://wantedvikas.github.io/diya-ui/components/card/), [Avatar](https://wantedvikas.github.io/diya-ui/components/avatar/), [Badge](https://wantedvikas.github.io/diya-ui/components/badge/), [Badge group](https://wantedvikas.github.io/diya-ui/components/badge-group/), [Featured icon](https://wantedvikas.github.io/diya-ui/components/featured-icon/), [Kbd](https://wantedvikas.github.io/diya-ui/components/kbd/), [Separator](https://wantedvikas.github.io/diya-ui/components/separator/), [Accordion](https://wantedvikas.github.io/diya-ui/components/accordion/), [Table](https://wantedvikas.github.io/diya-ui/components/table/), [Tree view](https://wantedvikas.github.io/diya-ui/components/tree-view/), [Sortable list](https://wantedvikas.github.io/diya-ui/components/sortable-list/), [Stat](https://wantedvikas.github.io/diya-ui/components/stat/), [Number ticker](https://wantedvikas.github.io/diya-ui/components/number-ticker/), [Countdown](https://wantedvikas.github.io/diya-ui/components/countdown/), [Activity feed](https://wantedvikas.github.io/diya-ui/components/activity-feed/), [Message](https://wantedvikas.github.io/diya-ui/components/message/), [Credit card](https://wantedvikas.github.io/diya-ui/components/credit-card/), [Pricing card](https://wantedvikas.github.io/diya-ui/components/pricing-card/), [QR code](https://wantedvikas.github.io/diya-ui/components/qr-code/), [Code block](https://wantedvikas.github.io/diya-ui/components/code-block/), [Carousel](https://wantedvikas.github.io/diya-ui/components/carousel/), [Marquee](https://wantedvikas.github.io/diya-ui/components/marquee/), [Compare slider](https://wantedvikas.github.io/diya-ui/components/compare-slider/), [Video player](https://wantedvikas.github.io/diya-ui/components/video-player/), [Audio player](https://wantedvikas.github.io/diya-ui/components/audio-player/), [Skeleton](https://wantedvikas.github.io/diya-ui/components/skeleton/)

**Charts**: [Line chart](https://wantedvikas.github.io/diya-ui/components/line-chart/), [Bar chart](https://wantedvikas.github.io/diya-ui/components/bar-chart/), [Pie chart](https://wantedvikas.github.io/diya-ui/components/pie-chart/), [Radar chart](https://wantedvikas.github.io/diya-ui/components/radar-chart/), [Activity gauge](https://wantedvikas.github.io/diya-ui/components/activity-gauge/), [Gauge](https://wantedvikas.github.io/diya-ui/components/gauge/), [Heatmap](https://wantedvikas.github.io/diya-ui/components/heatmap/)

**Feedback**: [Alert](https://wantedvikas.github.io/diya-ui/components/alert/), [Toast](https://wantedvikas.github.io/diya-ui/components/toast/), [Progress](https://wantedvikas.github.io/diya-ui/components/progress/), [Progress circle](https://wantedvikas.github.io/diya-ui/components/progress-circle/), [Spinner](https://wantedvikas.github.io/diya-ui/components/spinner/), [Empty state](https://wantedvikas.github.io/diya-ui/components/empty-state/), [Inline CTA](https://wantedvikas.github.io/diya-ui/components/inline-cta/)

**Overlays**: [Dialog](https://wantedvikas.github.io/diya-ui/components/dialog/), [Alert dialog](https://wantedvikas.github.io/diya-ui/components/alert-dialog/), [Drawer](https://wantedvikas.github.io/diya-ui/components/drawer/), [Popover](https://wantedvikas.github.io/diya-ui/components/popover/), [Tooltip](https://wantedvikas.github.io/diya-ui/components/tooltip/), [Hover card](https://wantedvikas.github.io/diya-ui/components/hover-card/), [Dropdown menu](https://wantedvikas.github.io/diya-ui/components/dropdown-menu/), [Context menu](https://wantedvikas.github.io/diya-ui/components/context-menu/), [Menubar](https://wantedvikas.github.io/diya-ui/components/menubar/), [Command menu](https://wantedvikas.github.io/diya-ui/components/command/)

**Navigation**: [Tabs](https://wantedvikas.github.io/diya-ui/components/tabs/), [Breadcrumb](https://wantedvikas.github.io/diya-ui/components/breadcrumb/), [Pagination](https://wantedvikas.github.io/diya-ui/components/pagination/), [Stepper](https://wantedvikas.github.io/diya-ui/components/stepper/), [Navbar](https://wantedvikas.github.io/diya-ui/components/navbar/), [Sidebar](https://wantedvikas.github.io/diya-ui/components/sidebar/), [Resizable](https://wantedvikas.github.io/diya-ui/components/resizable/), [Page header](https://wantedvikas.github.io/diya-ui/components/page-header/), [Section header](https://wantedvikas.github.io/diya-ui/components/section-header/), [Section footer](https://wantedvikas.github.io/diya-ui/components/section-footer/), [Filter bar](https://wantedvikas.github.io/diya-ui/components/filter-bar/)

## Good to know

- Built on [Radix UI](https://www.radix-ui.com), [cmdk](https://github.com/pacocoursey/cmdk), [Sonner](https://sonner.emilkowal.ski), [React DayPicker](https://daypicker.dev), [input-otp](https://github.com/guilhermerodz/input-otp) and [Lucide](https://lucide.dev) icons. Only the components you add bring their packages.
- The sliding tile in toggle groups, tabs and menus uses CSS anchor positioning. A browser without it shows the tile in the right place, without the slide.
- The idea of lighting a whole set of components from one place comes from [neu](https://neu.beyondtheinnovation.com). The look and the code here are our own.
- Animations stay off for people who ask their system for less motion.

## Work on it

```bash
npm install
npm run dev        # http://localhost:8825
npm run typecheck
npm run check      # opens every page in light, dark and phone size (needs Chrome and the dev server)
```

A component is one file in `components/ui`, one example in `demos` and one entry in `registry/meta.mjs`. The theme lives in `registry/theme.mjs`. `npm run registry` builds the rest from these.

## Licence

[MIT](LICENSE). Made by [Vikas Ghodke](https://x.com/vikasfrontend).
