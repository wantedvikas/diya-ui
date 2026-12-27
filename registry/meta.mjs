// Order here is the order in the sidebar. props: [name, type, default, what it does],
// only for props we add; everything else is passed to the element or Radix part underneath.
const g = (group, list) => list.map(([slug, title, description, props = []]) => ({ slug, title, description, group, props }))

// Shared by several components. Installed with them, no page of their own.
export const parts = [{ slug: "chart-parts", title: "Chart parts", description: "Axis, tooltip, legend and table shared by the charts." }]

export const components = [
  ...g("Actions", [
    ["button", "Button", "A key you can press. It moves down when you do.", [
      ["variant", '"default" | "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"', '"default"', "How much the button stands out."],
      ["size", '"sm" | "default" | "lg" | "icon" | "icon-sm"', '"default"', "Height and padding."],
      ["asChild", "boolean", "false", "Style the child element instead, for example a link."],
    ]],
    ["button-group", "Button group", "Related buttons joined into one slab.", [
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Direction of the slab."],
    ]],
    ["copy-button", "Copy button", "Copies text and confirms it with a tick.", [
      ["value", "string", "required", "The text to copy."],
      ["children", "ReactNode", "none", "Leave empty for an icon-only button."],
    ]],
    ["hold-button", "Hold button", "Runs only after you hold it down, for things that cannot be undone.", [
      ["onConfirm", "() => void", "none", "Runs once the button was held long enough."],
      ["duration", "number", "1200", "How long to hold, in milliseconds."],
      ["done", "ReactNode", '"Done"', "Shown for a moment after it ran."],
      ["variant, size", "same as Button", "same as Button", "Look of the button."],
    ]],
    ["slide-button", "Slide button", "Drag the key to the end to confirm. Letting go early sends it back.", [
      ["onConfirm", "() => void", "none", "Runs when the key reaches the end."],
      ["children", "ReactNode", '"Slide to confirm"', "Text in the track."],
      ["done", "ReactNode", '"Confirmed"', "Shown for a moment after it ran."],
    ]],
    ["speed-dial", "Speed dial", "One round button that opens a few more.", [
      ["label", "string", "required", "Name for screen readers, and the text beside each action."],
      ["icon", "ReactNode", "plus", "Turns to a cross when open."],
      ["side", '"top" | "bottom"', '"top"', "Where the actions open."],
    ]],
    ["social-button", "Social button", "Sign-in buttons for Google, GitHub, X, Discord and Figma.", [
      ["provider", '"google" | "github" | "x" | "discord" | "figma"', "required", "Which logo and name to show."],
    ]],
    ["toggle", "Toggle", "A key that stays down while it is on."],
    ["toggle-group", "Toggle group", "Pick one view or several from a row, like a segmented control."],
  ]),
  ...g("Forms", [
    ["input", "Input", "A single line of text."],
    ["input-group", "Input group", "An input with icons, text or buttons in the same box."],
    ["textarea", "Textarea", "Longer text. The box grows as you type."],
    ["field", "Field", "Label, hint and error message wired to one control.", [
      ["label", "ReactNode", "required", "The visible label."],
      ["hint", "ReactNode", "none", "Help text under the control."],
      ["error", "ReactNode", "none", "Replaces the hint and marks the control invalid."],
    ]],
    ["checkbox", "Checkbox", "On, off, or partly on."],
    ["radio-group", "Radio group", "One choice from a short list."],
    ["radio-cards", "Radio cards", "One choice from a few options that need a line of explanation.", [
      ["title", "ReactNode", "required", "Name of the option (on RadioCard)."],
      ["description", "ReactNode", "none", "One line under the title (on RadioCard)."],
      ["icon", "ReactNode", "none", "Icon on the left (on RadioCard)."],
    ]],
    ["switch", "Switch", "Turns one setting on or off at once.", [
      ["size", '"sm" | "default" | "lg"', '"default"', "Track height."],
    ]],
    ["slider", "Slider", "Pick a number or a range by dragging. Works upright too."],
    ["knob", "Knob", "A dial you turn by dragging around it or with the arrow keys.", [
      ["value / defaultValue", "number", "0", "Controlled or starting value."],
      ["onValueChange", "(value: number) => void", "none", "Runs while the dial turns."],
      ["min, max, step", "number", "0, 100, 1", "Range and step."],
      ["size", "number", "132", "Width in px."],
    ]],
    ["xy-pad", "XY pad", "Two sliders in one: drag the puck across and up.", [
      ["value / defaultValue", "{ x: number, y: number }", "50, 50", "From 0 to 100, with 0,0 at the bottom left."],
      ["onValueChange", "(value: XY) => void", "none", "Runs while the puck moves."],
    ]],
    ["number-input", "Number input", "Type a number or step it with the buttons and arrow keys.", [
      ["value / defaultValue", "number", "0", "Controlled or starting value."],
      ["onValueChange", "(value: number) => void", "none", "Runs when the number is committed."],
      ["min, max, step", "number", "none, none, 1", "Limits and step."],
    ]],
    ["password-input", "Password input", "A password you can look at, with a list of what it still needs.", [
      ["showRules", "boolean", "false", "Show the bars and the list under the box."],
      ["rules", "{ label, test }[]", "length, letters, number, symbol", "What a good password needs. Check it on your server too."],
    ]],
    ["phone-input", "Phone input", "Country code and number in one box. Groups the digits while you type.", [
      ["value / defaultValue", "string", '""', "The full number, such as +919876543210."],
      ["onValueChange", "(value: string) => void", "none", "Gives the full number. It does not check that the number exists."],
      ["defaultCountry", "string", '"IN"', "Two-letter code of the first country."],
      ["countries", "PhoneCountry[]", "13 countries", "Your own list of code, name, dial and pattern."],
    ]],
    ["keypad", "Keypad", "Number keys for a PIN or an amount.", [
      ["value / defaultValue", "string", '""', "What was typed so far."],
      ["onValueChange", "(value: string) => void", "none", "Runs on every key."],
      ["maxLength", "number", "12", "No more keys after this many."],
      ["decimal", "boolean", "false", "Add a point key."],
    ]],
    ["input-otp", "Verification code", "One box per digit, with paste and SMS autofill."],
    ["select", "Select", "Pick one option from a menu."],
    ["multi-select", "Multi select", "Pick several options, with search.", [
      ["options", "{ value: string; label: string }[]", "required", "What can be picked."],
      ["value / defaultValue", "string[]", "[]", "Controlled or starting values."],
      ["onValueChange", "(value: string[]) => void", "none", "Runs on every change."],
      ["placeholder", "string", '"Select"', "Shown when nothing is picked."],
    ]],
    ["combobox", "Combobox", "A select you can search by typing.", [
      ["options", "{ value: string; label: string }[]", "required", "What can be picked."],
      ["value / defaultValue", "string", '""', "Controlled or starting value."],
      ["onValueChange", "(value: string) => void", "none", "Runs when the choice changes."],
      ["placeholder, searchPlaceholder", "string", '"Select", "Search"', "Texts for the empty states."],
    ]],
    ["tags-input", "Tags input", "Type and press Enter to add tags. Paste a comma list to add many.", [
      ["value / defaultValue", "string[]", "[]", "Controlled or starting tags."],
      ["onValueChange", "(value: string[]) => void", "none", "Runs on every change."],
      ["max", "number", "none", "Most tags allowed."],
    ]],
    ["rating", "Rating", "Stars to give a score, or to show an average.", [
      ["value / defaultValue", "number", "0", "Fractions work when readOnly."],
      ["onValueChange", "(value: number) => void", "none", "Runs when a star is picked."],
      ["max", "number", "5", "How many stars."],
      ["readOnly", "boolean", "false", "Show a score instead of asking for one."],
    ]],
    ["calendar", "Calendar", "A month to pick a day or a range from."],
    ["date-picker", "Date picker", "A calendar behind a button, for one date or a range.", [
      ["mode", '"single" | "range"', '"single"', "One date, or a start and an end."],
      ["value / defaultValue", "Date | DateRange", "none", "Controlled or starting value."],
      ["onValueChange", "(value) => void", "none", "Runs when the date changes."],
      ["placeholder", "string", '"Pick a date"', "Shown when empty."],
    ]],
    ["time-picker", "Time picker", "Wheels for hours and minutes that you scroll or step.", [
      ["value / defaultValue", "string", '"09:00"', "Always 24 hours, such as 18:30."],
      ["onValueChange", "(value: string) => void", "none", "Runs when a wheel stops on a new row."],
      ["hour12", "boolean", "true", "Show AM and PM."],
      ["minuteStep", "number", "1", "Minutes between two rows."],
    ]],
    ["file-upload", "File upload", "Drop files or browse, with type and size limits.", [
      ["onFilesChange", "(files: File[]) => void", "none", "Gives you the accepted files. Uploading them is up to your app."],
      ["accept", "string", "none", "Same as the input attribute, for example image/*."],
      ["maxSize", "number", "none", "Largest size in bytes."],
      ["multiple", "boolean", "true", "Allow more than one file."],
    ]],
    ["image-picker", "Image picker", "Choose from your images or add your own.", [
      ["images", "{ src: string; alt: string }[]", "required", "Images to choose from."],
      ["value / defaultValue", "string", '""', "The chosen src."],
      ["onValueChange", "(src: string, file?: File) => void", "none", "file is set when the image came from the device."],
    ]],
    ["color-picker", "Color picker", "Shade, hue and hex code in one panel.", [
      ["value / defaultValue", "string", '"#E07A10"', "A six digit hex colour."],
      ["onValueChange", "(hex: string) => void", "none", "Runs while you drag."],
    ]],
    ["gradient-picker", "Gradient picker", "Build a linear gradient from colour stops.", [
      ["value / defaultValue", "Gradient", "two stops", "{ angle: number; stops: { color: string; at: number }[] }"],
      ["onValueChange", "(value: Gradient) => void", "none", "Use toCss(value) to get the CSS."],
    ]],
    ["text-editor", "Text editor", "Bold, lists, quotes and links. Gives you HTML.", [
      ["defaultValue", "string", '""', "Starting HTML. Only pass HTML you trust."],
      ["onValueChange", "(html: string) => void", "none", "Runs on every edit. Clean the HTML on your server before you store it."],
    ]],
    ["signature-pad", "Signature pad", "Sign with a finger, a pen or the mouse. Gives you SVG.", [
      ["onValueChange", "(strokes: string[]) => void", "none", "SVG path data, one string per stroke."],
      ["defaultValue", "string[]", "[]", "Strokes to start with."],
    ]],
  ]),
  ...g("Display", [
    ["card", "Card", "A plate for related content.", [
      ["variant", '"raised" | "carved"', '"raised"', "On top of the page, or cut into it."],
    ]],
    ["avatar", "Avatar", "A photo or initials, on its own or in a stack.", [
      ["size", '"sm" | "default" | "lg"', '"default"', "Diameter."],
      ["status", '"online" | "away" | "offline"', "none", "Adds a status dot."],
    ]],
    ["badge", "Badge", "A short label for a state or a count.", [
      ["variant", '"default" | "primary" | "success" | "warning" | "destructive" | "outline"', '"default"', "Meaning of the badge."],
      ["dot", "boolean", "false", "Adds a dot in the same colour."],
    ]],
    ["badge-group", "Badge group", "A badge and a sentence, for a short announcement.", [
      ["label", "ReactNode", "required", "Text in the badge."],
      ["href", "string", "none", "Makes the whole thing a link."],
    ]],
    ["featured-icon", "Featured icon", "An icon in a small box, to open a card or a dialog.", [
      ["variant", '"default" | "primary" | "success" | "warning" | "destructive"', '"default"', "Colour of the icon."],
      ["shape", '"square" | "circle"', '"square"', "Shape of the box."],
      ["size", '"sm" | "default" | "lg"', '"default"', "Size of the box."],
    ]],
    ["kbd", "Kbd", "A keyboard key, for shortcuts."],
    ["separator", "Separator", "A thin line between things, with an optional label.", [
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Direction of the groove."],
      ["children", "ReactNode", "none", "Text or a button in the middle."],
    ]],
    ["accordion", "Accordion", "Questions that open to show their answers."],
    ["table", "Table", "Rows and columns, with sortable headers."],
    ["tree-view", "Tree view", "Folders and files you can open with the mouse or the arrow keys.", [
      ["items", "TreeItem[]", "required", "{ id, label, icon?, children? }"],
      ["defaultExpanded", "string[]", "[]", "Ids that start open."],
      ["selected / onSelect", "string, (id: string) => void", "none", "The chosen item."],
    ]],
    ["sortable-list", "Sortable list", "Rows you drag into order, or move with the arrow keys.", [
      ["items", "{ id, label, ... }[]", "required", "label names the row for screen readers."],
      ["onItemsChange", "(items) => void", "required", "Gives the list in its new order."],
      ["children", "(item) => ReactNode", "the label", "What a row shows."],
    ]],
    ["stat", "Stat", "One number, what it is, and how it changed.", [
      ["label, value", "ReactNode", "required", "What is measured, and the number."],
      ["change", "number", "none", "Change in percent. The sign picks the arrow."],
      ["downIsGood", "boolean", "false", "For numbers such as refunds, where less is better."],
      ["trend", "number[]", "none", "Draws a small line."],
    ]],
    ["number-ticker", "Number ticker", "A number whose digits roll to the new value.", [
      ["value", "number", "required", "The number to show."],
      ["locale", "string", '"en-US"', "Grouping, such as en-IN for lakhs."],
      ["format", "Intl.NumberFormatOptions", "none", "Currency, decimals or percent."],
    ]],
    ["countdown", "Countdown", "Time left on a flip clock.", [
      ["to", "string | number", "required", "The moment, with its time zone."],
      ["onEnd", "() => void", "none", "Runs once when it reaches zero."],
      ["labels", "string[]", "Days, Hours, Minutes, Seconds", "The four words under the cards."],
    ]],
    ["activity-feed", "Activity feed", "What happened, who did it, and when."],
    ["message", "Message", "Chat bubbles for both sides, with a sign for typing.", [
      ["from", '"me" | "them"', '"them"', "Side and colour of the bubble."],
      ["author, time", "ReactNode", "none", "Small line above the bubble."],
    ]],
    ["credit-card", "Credit card", "A payment card preview. Shows only what you pass in.", [
      ["name, expires", "string", "required", "Text on the card."],
      ["last4", "string", "required", "Only the last four digits, never the full number."],
      ["variant", '"default" | "primary"', '"default"', "Plain or lit."],
    ]],
    ["pricing-card", "Pricing card", "One plan with its price and what is in it.", [
      ["name, price, period, description", "string", "name and price required", "The top of the card."],
      ["features", "string[]", "required", "The list with ticks."],
      ["featured", "boolean", "false", "Dark card for the plan you suggest."],
    ]],
    ["qr-code", "QR code", "Turns text or a link into a code that scans.", [
      ["value", "string", "required", "What the code holds."],
      ["size", "number", "168", "Width in px."],
    ]],
    ["code-block", "Code block", "Code with a title, line numbers and a copy button.", [
      ["code", "string", "required", "The code."],
      ["title", "string", "none", "File name on top."],
      ["lineNumbers", "boolean", "false", "Adds numbers on the left."],
    ]],
    ["carousel", "Carousel", "Slides you swipe or step through."],
    ["marquee", "Marquee", "A row that keeps moving and stops under the mouse.", [
      ["duration", "number", "24", "Seconds for one round."],
      ["reverse", "boolean", "false", "Move to the right."],
    ]],
    ["compare-slider", "Compare slider", "Before and after, with a handle between them.", [
      ["before, after", "ReactNode", "required", "Two things of the same size."],
      ["defaultValue", "number", "50", "Where the handle starts, in percent."],
      ["beforeLabel, afterLabel", "string", "none", "Small labels in the corners."],
    ]],
    ["video-player", "Video player", "A video with play, seek, sound and full screen controls."],
    ["audio-player", "Audio player", "A track with play, mute and a wave you can seek in.", [
      ["title", "string", "required", "Name of the track."],
      ["artist, cover", "string", "none", "Second line and picture."],
      ["peaks", "number[]", "none", "Loudness from 0 to 1 along the track. Leave out for a plain bar."],
    ]],
    ["skeleton", "Skeleton", "Holds the place of content that is loading."],
  ]),
  ...g("Charts", [
    ["line-chart", "Line chart", "Change over time, for one or more series.", [
      ["data", "Record<string, string | number>[]", "required", "One object per point."],
      ["x", "string", "required", "Key of the label on the bottom axis."],
      ["series", "{ key: string; label: string }[]", "required", "Up to four lines."],
      ["area", "boolean", "false", "Fills under the line."],
      ["format", "(value: number) => string", "1,234", "How numbers are written."],
    ]],
    ["bar-chart", "Bar chart", "Compare amounts side by side.", [
      ["data, x, series, format", "same as Line chart", "", "The two charts take the same data."],
      ["stacked", "boolean", "false", "Puts the series on top of each other."],
    ]],
    ["pie-chart", "Pie chart", "Parts of a whole, up to four, as a ring.", [
      ["data", "{ label: string; value: number }[]", "required", "Up to four parts."],
      ["children", "ReactNode", "none", "Text in the middle."],
    ]],
    ["radar-chart", "Radar chart", "Several scores for one or two things.", [
      ["axes", "string[]", "required", "Names around the edge, three or more."],
      ["series", "{ label: string; values: number[] }[]", "required", "One value per axis."],
      ["max", "number", "100", "Value at the edge."],
    ]],
    ["activity-gauge", "Activity gauge", "Rings that fill towards a goal.", [
      ["rings", "{ label: string; value: number; max?: number }[]", "required", "Up to four, the first is outermost."],
      ["children", "ReactNode", "none", "Text in the middle."],
    ]],
    ["gauge", "Gauge", "A needle on a half circle, for a value with a normal range.", [
      ["value", "number", "required", "Where the needle points."],
      ["min, max", "number", "0, 100", "Ends of the scale."],
      ["label", "string", "required", "What is measured."],
      ["children", "ReactNode", "the value", "Text on the right, for example with a unit."],
    ]],
    ["heatmap", "Heatmap", "One square per day, with a stronger colour when there was more.", [
      ["data", "{ date, value }[]", "required", "Dates such as 2026-12-31."],
      ["label", "string", "required", "What is counted."],
      ["format", "(n: number) => string", "1,234", "How numbers are written."],
    ]],
  ]),
  ...g("Feedback", [
    ["alert", "Alert", "A message that stays on the page.", [
      ["variant", '"info" | "success" | "warning" | "destructive"', '"info"', "Icon and colour."],
      ["title", "ReactNode", "required", "The message in a few words."],
      ["onClose", "() => void", "none", "Adds a close button."],
    ]],
    ["toast", "Toast", "A short message that comes and goes on its own."],
    ["progress", "Progress", "How far along a task is, as a bar.", [
      ["value", "number | null", "null", "0 to 100. Leave it out when you do not know."],
      ["label", "string", "none", "Text above the bar, with the percentage."],
    ]],
    ["progress-circle", "Progress circle", "How far along a task is, as a ring.", [
      ["value", "number", "required", "0 to 100."],
      ["size", "number", "96", "Width in px."],
    ]],
    ["spinner", "Spinner", "Something is loading.", [
      ["variant", '"ring" | "dots" | "bars"', '"ring"', "Shape of the animation."],
      ["label", "string", '"Loading"', "Read out by screen readers."],
    ]],
    ["empty-state", "Empty state", "What to show when there is nothing yet.", [
      ["icon", "ReactNode", "none", "Icon in the hole."],
      ["title, description", "ReactNode", "required, none", "What is missing and what to do."],
      ["children", "ReactNode", "none", "Buttons."],
    ]],
    ["inline-cta", "Inline CTA", "Asks for one action in the middle of a page.", [
      ["title, description", "ReactNode", "required, none", "The offer."],
      ["icon", "ReactNode", "none", "Icon on the left."],
      ["children", "ReactNode", "none", "Buttons."],
    ]],
  ]),
  ...g("Overlays", [
    ["dialog", "Dialog", "A window on top of the page that needs an answer."],
    ["alert-dialog", "Alert dialog", "A question that must be answered. A click outside does not close it.", [
      ["variant", '"primary" | "destructive"', '"primary"', "Look of the action (on AlertDialogAction)."],
    ]],
    ["drawer", "Drawer", "A panel that slides in from an edge.", [
      ["side", '"right" | "left" | "top" | "bottom"', '"right"', "Edge it comes from (on DrawerContent)."],
    ]],
    ["popover", "Popover", "Extra content next to the thing you clicked."],
    ["tooltip", "Tooltip", "A name or hint on hover and focus."],
    ["hover-card", "Hover card", "A preview of a link while the mouse is on it.", [
      ["openDelay, closeDelay", "number", "300, 150", "Wait in milliseconds."],
    ]],
    ["dropdown-menu", "Dropdown menu", "Actions behind a button."],
    ["context-menu", "Context menu", "Actions on right click or long press."],
    ["menubar", "Menubar", "File, Edit, View: menus in a row, like a desktop app."],
    ["command", "Command menu", "Search for a page or an action from the keyboard."],
  ]),
  ...g("Navigation", [
    ["tabs", "Tabs", "Switch between views in the same place."],
    ["breadcrumb", "Breadcrumb", "Where this page sits, with links back up.", [
      ["items", "{ label: ReactNode; href?: string }[]", "required", "From the top down to this page."],
      ["max", "number", "none", "Hides the middle when there are more."],
    ]],
    ["pagination", "Pagination", "Move through pages of results.", [
      ["page, count", "number", "required", "Current page and how many there are."],
      ["onPageChange", "(page: number) => void", "required", "Runs when a page is picked."],
    ]],
    ["stepper", "Stepper", "Where you are in a set of steps.", [
      ["steps", "{ title: string; description?: string }[]", "required", "The steps in order."],
      ["current", "number", "required", "Index of the active step, from 0."],
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Direction."],
    ]],
    ["navbar", "Navbar", "The bar at the top, with a menu on small screens.", [
      ["brand", "ReactNode", "required", "Logo or name."],
      ["links", "{ label: string; href: string }[]", "required", "Main links."],
      ["current", "string", "none", "href of the current page."],
      ["children", "ReactNode", "none", "Buttons on the right."],
    ]],
    ["sidebar", "Sidebar", "Main navigation down the side."],
    ["resizable", "Resizable", "Two areas with an edge you can drag.", [
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Side by side or on top of each other."],
      ["defaultSize", "number", "50", "Size of the first area in percent. Double click goes back to it."],
      ["min, max", "number", "15, 85", "Limits in percent."],
      ["onSizeChange", "(percent: number) => void", "none", "Runs while you drag."],
    ]],
    ["page-header", "Page header", "Title of the page, with a line of context and actions.", [
      ["title, description", "ReactNode", "required, none", "Name of the page."],
      ["children", "ReactNode", "none", "Buttons on the right."],
    ]],
    ["section-header", "Section header", "Title of one part of a page.", [
      ["title, description", "ReactNode", "required, none", "Name of the section."],
      ["children", "ReactNode", "none", "Buttons on the right."],
    ]],
    ["section-footer", "Section footer", "The last row of a card or form, for a link and buttons."],
    ["filter-bar", "Filter bar", "Search, filters you can remove, and a sort menu in one row.", [
      ["search / onSearchChange", "string, (value: string) => void", "none", "The search text."],
      ["filters", "{ id: string; label: string }[]", "[]", "Filters that are on now."],
      ["onRemove", "(id: string) => void", "none", "Runs when a filter is removed."],
      ["children", "ReactNode", "none", "Menus on the right."],
    ]],
  ]),
]
