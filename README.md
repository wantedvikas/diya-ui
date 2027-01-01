<p align="center"><img src="docs/logo.svg" alt="" width="72" height="72"></p>
<h1 align="center">Diya UI</h1>
<p align="center">200 React components for shadcn/ui, in light and dark. One light casts every shadow.</p>
<p align="center">
  <a href="https://diya-ui.vercel.app/"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-C94208?style=for-the-badge"></a>
  <a href="https://diya-ui.vercel.app/components/"><img alt="200 components" src="https://img.shields.io/badge/components-200-1C1B1A?style=for-the-badge"></a>
  <a href="LICENSE"><img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-1C1B1A?style=for-the-badge"></a>
  <a href="https://x.com/vikasfrontend"><img alt="Follow @vikasfrontend on X" src="https://img.shields.io/badge/follow-%40vikasfrontend-1C1B1A?style=for-the-badge&logo=x"></a>
</p>
<p align="center">
  <a href="https://diya-ui.vercel.app/">Website</a> · <a href="https://diya-ui.vercel.app/components/">Components</a> · <a href="https://diya-ui.vercel.app/docs/">Install</a> · <a href="https://x.com/vikasfrontend">@vikasfrontend</a>
</p>

![Turning a knob on the home page moves the light, and all the shadows follow](docs/light.gif)

## Install

You need React and Tailwind CSS v4. Run every command inside your project folder. If the project does not have shadcn/ui yet, set it up first:

```bash
npx shadcn@latest init
```

No project yet? Make a new Next.js one:

```bash
npx shadcn@latest init -t next -n my-app -d
cd my-app
```

Add the theme first. It replaces the colours in your CSS file.

```bash
npx shadcn@latest add wantedvikas/diya-ui/theme
```

Then add a component. It is read straight from this repository. If it asks to replace `button.tsx`, say yes.

```bash
npx shadcn@latest add wantedvikas/diya-ui/button
```

Or add everything:

```bash
npx shadcn@latest add wantedvikas/diya-ui/all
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

**Actions**: [Button](https://diya-ui.vercel.app/components/button/), [Button group](https://diya-ui.vercel.app/components/button-group/), [Copy button](https://diya-ui.vercel.app/components/copy-button/), [Hold button](https://diya-ui.vercel.app/components/hold-button/), [Slide button](https://diya-ui.vercel.app/components/slide-button/), [Speed dial](https://diya-ui.vercel.app/components/speed-dial/), [Social button](https://diya-ui.vercel.app/components/social-button/), [Toggle](https://diya-ui.vercel.app/components/toggle/), [Toggle group](https://diya-ui.vercel.app/components/toggle-group/), [Split button](https://diya-ui.vercel.app/components/split-button/), [Async button](https://diya-ui.vercel.app/components/async-button/), [Vote](https://diya-ui.vercel.app/components/vote/), [Reaction bar](https://diya-ui.vercel.app/components/reaction-bar/), [Share button](https://diya-ui.vercel.app/components/share-button/), [Theme switch](https://diya-ui.vercel.app/components/theme-switch/), [Back to top](https://diya-ui.vercel.app/components/back-to-top/), [Bulk actions](https://diya-ui.vercel.app/components/bulk-actions/)

**Forms**: [Input](https://diya-ui.vercel.app/components/input/), [Input group](https://diya-ui.vercel.app/components/input-group/), [Textarea](https://diya-ui.vercel.app/components/textarea/), [Field](https://diya-ui.vercel.app/components/field/), [Checkbox](https://diya-ui.vercel.app/components/checkbox/), [Radio group](https://diya-ui.vercel.app/components/radio-group/), [Radio cards](https://diya-ui.vercel.app/components/radio-cards/), [Switch](https://diya-ui.vercel.app/components/switch/), [Slider](https://diya-ui.vercel.app/components/slider/), [Knob](https://diya-ui.vercel.app/components/knob/), [XY pad](https://diya-ui.vercel.app/components/xy-pad/), [Number input](https://diya-ui.vercel.app/components/number-input/), [Password input](https://diya-ui.vercel.app/components/password-input/), [Phone input](https://diya-ui.vercel.app/components/phone-input/), [Keypad](https://diya-ui.vercel.app/components/keypad/), [Verification code](https://diya-ui.vercel.app/components/input-otp/), [Select](https://diya-ui.vercel.app/components/select/), [Multi select](https://diya-ui.vercel.app/components/multi-select/), [Combobox](https://diya-ui.vercel.app/components/combobox/), [Tags input](https://diya-ui.vercel.app/components/tags-input/), [Rating](https://diya-ui.vercel.app/components/rating/), [Calendar](https://diya-ui.vercel.app/components/calendar/), [Date picker](https://diya-ui.vercel.app/components/date-picker/), [Time picker](https://diya-ui.vercel.app/components/time-picker/), [File upload](https://diya-ui.vercel.app/components/file-upload/), [Image picker](https://diya-ui.vercel.app/components/image-picker/), [Color picker](https://diya-ui.vercel.app/components/color-picker/), [Gradient picker](https://diya-ui.vercel.app/components/gradient-picker/), [Text editor](https://diya-ui.vercel.app/components/text-editor/), [Signature pad](https://diya-ui.vercel.app/components/signature-pad/), [Autocomplete](https://diya-ui.vercel.app/components/autocomplete/), [Currency input](https://diya-ui.vercel.app/components/currency-input/), [Masked input](https://diya-ui.vercel.app/components/masked-input/), [Card input](https://diya-ui.vercel.app/components/card-input/), [Unit input](https://diya-ui.vercel.app/components/unit-input/), [Duration input](https://diya-ui.vercel.app/components/duration-input/), [Date field](https://diya-ui.vercel.app/components/date-field/), [Month picker](https://diya-ui.vercel.app/components/month-picker/), [Slot picker](https://diya-ui.vercel.app/components/slot-picker/), [Opening hours](https://diya-ui.vercel.app/components/opening-hours/), [Recurrence picker](https://diya-ui.vercel.app/components/recurrence-picker/), [Timezone select](https://diya-ui.vercel.app/components/timezone-select/), [Inline edit](https://diya-ui.vercel.app/components/inline-edit/), [Mention input](https://diya-ui.vercel.app/components/mention-input/), [Prompt input](https://diya-ui.vercel.app/components/prompt-input/), [Emoji picker](https://diya-ui.vercel.app/components/emoji-picker/), [Transfer list](https://diya-ui.vercel.app/components/transfer-list/), [Checkbox tree](https://diya-ui.vercel.app/components/checkbox-tree/), [Price range](https://diya-ui.vercel.app/components/price-range/), [Seat picker](https://diya-ui.vercel.app/components/seat-picker/), [Option picker](https://diya-ui.vercel.app/components/option-picker/), [Score scale](https://diya-ui.vercel.app/components/score-scale/), [Matrix question](https://diya-ui.vercel.app/components/matrix-question/), [Key value editor](https://diya-ui.vercel.app/components/key-value-editor/), [Rule builder](https://diya-ui.vercel.app/components/rule-builder/), [Image cropper](https://diya-ui.vercel.app/components/image-cropper/), [Coupon input](https://diya-ui.vercel.app/components/coupon-input/), [Pattern lock](https://diya-ui.vercel.app/components/pattern-lock/), [Ruler slider](https://diya-ui.vercel.app/components/ruler-slider/), [Equalizer](https://diya-ui.vercel.app/components/equalizer/), [Curve editor](https://diya-ui.vercel.app/components/curve-editor/), [Password generator](https://diya-ui.vercel.app/components/password-generator/), [Shortcut recorder](https://diya-ui.vercel.app/components/shortcut-recorder/), [Voice recorder](https://diya-ui.vercel.app/components/voice-recorder/), [Wizard](https://diya-ui.vercel.app/components/wizard/)

**Display**: [Card](https://diya-ui.vercel.app/components/card/), [Avatar](https://diya-ui.vercel.app/components/avatar/), [Badge](https://diya-ui.vercel.app/components/badge/), [Badge group](https://diya-ui.vercel.app/components/badge-group/), [Featured icon](https://diya-ui.vercel.app/components/featured-icon/), [Kbd](https://diya-ui.vercel.app/components/kbd/), [Separator](https://diya-ui.vercel.app/components/separator/), [Accordion](https://diya-ui.vercel.app/components/accordion/), [Table](https://diya-ui.vercel.app/components/table/), [Tree view](https://diya-ui.vercel.app/components/tree-view/), [Sortable list](https://diya-ui.vercel.app/components/sortable-list/), [Stat](https://diya-ui.vercel.app/components/stat/), [Number ticker](https://diya-ui.vercel.app/components/number-ticker/), [Countdown](https://diya-ui.vercel.app/components/countdown/), [Activity feed](https://diya-ui.vercel.app/components/activity-feed/), [Message](https://diya-ui.vercel.app/components/message/), [Credit card](https://diya-ui.vercel.app/components/credit-card/), [Pricing card](https://diya-ui.vercel.app/components/pricing-card/), [QR code](https://diya-ui.vercel.app/components/qr-code/), [Code block](https://diya-ui.vercel.app/components/code-block/), [Carousel](https://diya-ui.vercel.app/components/carousel/), [Marquee](https://diya-ui.vercel.app/components/marquee/), [Compare slider](https://diya-ui.vercel.app/components/compare-slider/), [Video player](https://diya-ui.vercel.app/components/video-player/), [Audio player](https://diya-ui.vercel.app/components/audio-player/), [Skeleton](https://diya-ui.vercel.app/components/skeleton/), [Comment thread](https://diya-ui.vercel.app/components/comment-thread/), [Attachment](https://diya-ui.vercel.app/components/attachment/), [Terminal](https://diya-ui.vercel.app/components/terminal/), [Lightbox](https://diya-ui.vercel.app/components/lightbox/), [Read more](https://diya-ui.vercel.app/components/read-more/), [Uptime](https://diya-ui.vercel.app/components/uptime/), [Clock](https://diya-ui.vercel.app/components/clock/), [Barcode](https://diya-ui.vercel.app/components/barcode/), [Story viewer](https://diya-ui.vercel.app/components/story-viewer/), [Split flap](https://diya-ui.vercel.app/components/split-flap/)

**Data**: [Data table](https://diya-ui.vercel.app/components/data-table/), [Spreadsheet](https://diya-ui.vercel.app/components/spreadsheet/), [Kanban](https://diya-ui.vercel.app/components/kanban/), [Gantt chart](https://diya-ui.vercel.app/components/gantt/), [Event calendar](https://diya-ui.vercel.app/components/event-calendar/), [Day schedule](https://diya-ui.vercel.app/components/day-schedule/), [Org chart](https://diya-ui.vercel.app/components/org-chart/), [Description list](https://diya-ui.vercel.app/components/description-list/), [JSON viewer](https://diya-ui.vercel.app/components/json-viewer/), [Diff viewer](https://diya-ui.vercel.app/components/diff-viewer/), [Log viewer](https://diya-ui.vercel.app/components/log-viewer/), [Virtual list](https://diya-ui.vercel.app/components/virtual-list/)

**Charts**: [Line chart](https://diya-ui.vercel.app/components/line-chart/), [Bar chart](https://diya-ui.vercel.app/components/bar-chart/), [Pie chart](https://diya-ui.vercel.app/components/pie-chart/), [Radar chart](https://diya-ui.vercel.app/components/radar-chart/), [Activity gauge](https://diya-ui.vercel.app/components/activity-gauge/), [Gauge](https://diya-ui.vercel.app/components/gauge/), [Heatmap](https://diya-ui.vercel.app/components/heatmap/), [Scatter chart](https://diya-ui.vercel.app/components/scatter-chart/), [Funnel chart](https://diya-ui.vercel.app/components/funnel-chart/), [Candlestick chart](https://diya-ui.vercel.app/components/candlestick-chart/), [Treemap](https://diya-ui.vercel.app/components/treemap/), [Waterfall chart](https://diya-ui.vercel.app/components/waterfall-chart/), [Bullet chart](https://diya-ui.vercel.app/components/bullet-chart/), [Cohort table](https://diya-ui.vercel.app/components/cohort-table/), [Usage bar](https://diya-ui.vercel.app/components/usage-bar/)

**Commerce**: [Product card](https://diya-ui.vercel.app/components/product-card/), [Cart](https://diya-ui.vercel.app/components/cart/), [Ticket](https://diya-ui.vercel.app/components/ticket/), [Rating breakdown](https://diya-ui.vercel.app/components/rating-breakdown/), [Feature table](https://diya-ui.vercel.app/components/feature-table/)

**AI**: [Thinking](https://diya-ui.vercel.app/components/thinking/), [Tool call](https://diya-ui.vercel.app/components/tool-call/), [Citation](https://diya-ui.vercel.app/components/citation/)

**Feedback**: [Alert](https://diya-ui.vercel.app/components/alert/), [Toast](https://diya-ui.vercel.app/components/toast/), [Progress](https://diya-ui.vercel.app/components/progress/), [Progress circle](https://diya-ui.vercel.app/components/progress-circle/), [Spinner](https://diya-ui.vercel.app/components/spinner/), [Empty state](https://diya-ui.vercel.app/components/empty-state/), [Inline CTA](https://diya-ui.vercel.app/components/inline-cta/), [Banner](https://diya-ui.vercel.app/components/banner/), [Poll](https://diya-ui.vercel.app/components/poll/), [Checklist](https://diya-ui.vercel.app/components/checklist/), [Feedback widget](https://diya-ui.vercel.app/components/feedback-widget/)

**Overlays**: [Dialog](https://diya-ui.vercel.app/components/dialog/), [Alert dialog](https://diya-ui.vercel.app/components/alert-dialog/), [Drawer](https://diya-ui.vercel.app/components/drawer/), [Popover](https://diya-ui.vercel.app/components/popover/), [Tooltip](https://diya-ui.vercel.app/components/tooltip/), [Hover card](https://diya-ui.vercel.app/components/hover-card/), [Dropdown menu](https://diya-ui.vercel.app/components/dropdown-menu/), [Context menu](https://diya-ui.vercel.app/components/context-menu/), [Menubar](https://diya-ui.vercel.app/components/menubar/), [Command menu](https://diya-ui.vercel.app/components/command/), [Notification center](https://diya-ui.vercel.app/components/notification-center/), [Cookie consent](https://diya-ui.vercel.app/components/cookie-consent/), [Tour](https://diya-ui.vercel.app/components/tour/), [Bottom sheet](https://diya-ui.vercel.app/components/bottom-sheet/), [Floating window](https://diya-ui.vercel.app/components/floating-window/), [Selection toolbar](https://diya-ui.vercel.app/components/selection-toolbar/), [Radial menu](https://diya-ui.vercel.app/components/radial-menu/)

**Navigation**: [Tabs](https://diya-ui.vercel.app/components/tabs/), [Breadcrumb](https://diya-ui.vercel.app/components/breadcrumb/), [Pagination](https://diya-ui.vercel.app/components/pagination/), [Stepper](https://diya-ui.vercel.app/components/stepper/), [Navbar](https://diya-ui.vercel.app/components/navbar/), [Sidebar](https://diya-ui.vercel.app/components/sidebar/), [Resizable](https://diya-ui.vercel.app/components/resizable/), [Page header](https://diya-ui.vercel.app/components/page-header/), [Section header](https://diya-ui.vercel.app/components/section-header/), [Section footer](https://diya-ui.vercel.app/components/section-footer/), [Filter bar](https://diya-ui.vercel.app/components/filter-bar/), [Dock](https://diya-ui.vercel.app/components/dock/), [Bottom navigation](https://diya-ui.vercel.app/components/bottom-nav/), [Table of contents](https://diya-ui.vercel.app/components/table-of-contents/), [Account switcher](https://diya-ui.vercel.app/components/account-switcher/), [Editor tabs](https://diya-ui.vercel.app/components/editor-tabs/), [Mega menu](https://diya-ui.vercel.app/components/mega-menu/), [Scroll area](https://diya-ui.vercel.app/components/scroll-area/), [Swipe row](https://diya-ui.vercel.app/components/swipe-row/)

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
node scripts/formulas.test.mjs
npm run check      # opens every page in light, dark and phone size (needs Chrome and the dev server)
```

A component is one file in `components/ui`, one example in `demos` and one entry in `registry/meta.mjs`. The theme lives in `registry/theme.mjs`. `npm run registry` builds the rest from these.

## Licence

[MIT](LICENSE). Made by [Vikas Ghodke](https://x.com/vikasfrontend).
