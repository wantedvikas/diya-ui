// Order here is the order in the sidebar. props: [name, type, default, what it does],
// only for props we add; everything else is passed to the element or Radix part underneath.
const g = (group, list) => list.map(([slug, title, description, props = []]) => ({ slug, title, description, group, props }))

// Shared by several components. Installed with them, no page of their own.
export const parts = [
  { slug: "chart-parts", title: "Chart parts", description: "Axis, tooltip, legend and table shared by the charts." },
  { slug: "segment-parts", title: "Segment parts", description: "The number boxes shared by the date field and the duration input." },
]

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
    ["split-button", "Split button", "A main action with its alternatives behind an arrow.", [
      ["actions", "{ label, icon?, onSelect, disabled? }[]", "required", "What the arrow offers."],
      ["variant, size", "same as Button", "same as Button", "Look of both halves."],
      ["menuLabel", "string", '"More options"', "Name of the arrow for screen readers."],
    ]],
    ["async-button", "Async button", "Waits for your promise, then shows if it worked.", [
      ["onClick", "() => Promise<unknown>", "required", "The button is busy until it settles."],
      ["pending, done, failed", "ReactNode", '"Saving", "Saved", "Try again"', "Text for each state."],
    ]],
    ["vote", "Vote", "Move something up or down, with its score in between.", [
      ["score", "number", "required", "The score without this person's vote."],
      ["value / defaultValue", "-1 | 0 | 1", "0", "This person's vote."],
      ["onValueChange", "(value: -1 | 0 | 1) => void", "none", "Pressing the same arrow again gives 0."],
      ["orientation", '"horizontal" | "vertical"', '"vertical"', "Direction."],
    ]],
    ["reaction-bar", "Reaction bar", "Emoji reactions with counts, and a button to add another.", [
      ["reactions", "{ emoji, label, count, mine? }[]", "required", "The reactions so far."],
      ["onToggle", "(emoji: string) => void", "none", "Runs when one is added or taken back."],
      ["choices", "{ emoji, label }[]", "six common ones", "What the add button offers."],
    ]],
    ["share-button", "Share button", "Copy a link or send it to an app.", [
      ["url", "string", "required", "The link to share."],
      ["text", "string", '""', "Goes before the link."],
    ]],
    ["theme-switch", "Theme switch", "Light, dark or the same as the device.", [
      ["value", '"light" | "dark" | "system"', "none", "Pass it to keep the choice yourself."],
      ["onValueChange", "(value) => void", "none", "Runs when the choice changes."],
      ["storageKey", "string", '"theme"', "Where the choice is kept when you do not pass value."],
    ]],
    ["back-to-top", "Back to top", "Shows up after some scrolling, with a ring for how far down you are.", [
      ["container", "RefObject<HTMLElement>", "the page", "The element that scrolls."],
      ["after", "number", "200", "Scroll this many px before it shows."],
    ]],
    ["bulk-actions", "Bulk actions", "A bar that appears once rows are selected.", [
      ["count", "number", "required", "How many are selected. The bar hides at 0."],
      ["onClear", "() => void", "required", "Runs on the cross and on Escape."],
      ["children", "ReactNode", "none", "Buttons."],
    ]],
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
    ["autocomplete", "Autocomplete", "A text box that suggests, but lets you type anything.", [
      ["suggestions", "string[]", "required", "What to suggest. Only the ones that match are shown."],
      ["value / defaultValue", "string", '""', "Controlled or starting text."],
      ["onValueChange", "(value: string) => void", "none", "Runs on typing and on picking."],
      ["limit", "number", "6", "Most suggestions at once."],
    ]],
    ["currency-input", "Currency input", "An amount that groups its digits while you type.", [
      ["value / defaultValue", "number | null", "null", "The amount as a number."],
      ["onValueChange", "(value: number | null) => void", "none", "null when the box is empty."],
      ["currency", "string", '"INR"', "Three-letter code. Sets the sign and the decimals."],
      ["locale", "string", '"en-IN"', "Grouping and separators."],
    ]],
    ["masked-input", "Masked input", "Keeps text in a fixed shape, such as a PAN or a vehicle number.", [
      ["pattern", "string", "required", "9 is a digit, A a letter, * either. Anything else is written as it is."],
      ["value / defaultValue", "string", '""', "The text in its shape."],
      ["onValueChange", "(value: string, complete: boolean) => void", "none", "complete is true once every place is filled."],
    ]],
    ["card-input", "Card input", "Card number, expiry and CVC in one box. Finds the card brand and typing mistakes.", [
      ["onValueChange", "(card: Card) => void", "none", "{ number, expires, cvc, brand, complete }. Hand it to your payment provider, do not store it."],
    ]],
    ["unit-input", "Unit input", "A measurement you can read and type in more than one unit.", [
      ["units", "{ name: string; size: number }[]", "required", "size is how many of the first unit fit in one of this."],
      ["value / defaultValue", "number | null", "null", "Always in the first unit."],
      ["onValueChange", "(value: number | null) => void", "none", "Also in the first unit."],
      ["decimals", "number", "1", "Rounding of what is shown."],
    ]],
    ["duration-input", "Duration input", "Hours, minutes and seconds, each typed or stepped on its own.", [
      ["value / defaultValue", "number", "0", "In seconds."],
      ["onValueChange", "(seconds: number) => void", "none", "Runs on every change."],
      ["seconds", "boolean", "true", "Show the seconds."],
    ]],
    ["date-field", "Date field", "Type a date, part by part. Good for a date of birth.", [
      ["value / defaultValue", "string", '""', "Such as 1998-11-04."],
      ["onValueChange", "(value: string) => void", "none", "Empty until the date is complete and real."],
      ["order", '"dmy" | "mdy" | "ymd"', '"dmy"', "Order of the parts."],
      ["name", "string", "none", "Sends the value with a form."],
    ]],
    ["month-picker", "Month picker", "Pick a month of a year.", [
      ["value / defaultValue", "string", '""', "Such as 2026-12."],
      ["onValueChange", "(value: string) => void", "none", "Runs when a month is picked."],
      ["min, max", "string", "none", "First and last month allowed."],
      ["defaultYear", "number", "from the value", "Year to open on. Needed when there is no value."],
    ]],
    ["slot-picker", "Slot picker", "Pick a day, then a free time on that day.", [
      ["days", "{ date: string; slots: { time: string; taken?: boolean }[] }[]", "required", "date is 2026-12-31, time is 18:30."],
      ["value / defaultValue", "string", '""', "Such as 2026-12-31T18:30."],
      ["onValueChange", "(value: string) => void", "none", "Runs when a time is picked."],
    ]],
    ["opening-hours", "Opening hours", "Open and closing time for each day of the week.", [
      ["value / defaultValue", "Hours", "Mon to Sat, 10:00 to 20:00", "Seven of { open, from, to }, Monday first."],
      ["onValueChange", "(value: Hours) => void", "none", "Runs on every change."],
    ]],
    ["recurrence-picker", "Recurrence picker", "How often something repeats, with a sentence that says it back.", [
      ["value / defaultValue", "Recurrence", "every week", "{ every, unit, days }"],
      ["onValueChange", "(value: Recurrence) => void", "none", "toRule(value) gives an RRULE for calendars."],
    ]],
    ["timezone-select", "Timezone select", "Every time zone with its offset, and search.", [
      ["value / defaultValue", "string", '"Asia/Kolkata"', "An IANA name."],
      ["onValueChange", "(value: string) => void", "none", "Runs when the zone changes."],
    ]],
    ["inline-edit", "Inline edit", "Text you click to change in place.", [
      ["value / defaultValue", "string", '""', "Controlled or starting text."],
      ["onValueChange", "(value: string) => void", "none", "Runs on Enter and when you click away. Escape puts the old text back."],
      ["placeholder", "string", '"Add text"', "Shown when empty."],
    ]],
    ["mention-input", "Mention input", "A message box that finds people when you type @.", [
      ["people", "{ id, name, detail?, avatar? }[]", "required", "Who can be mentioned."],
      ["value / defaultValue", "string", '""', "The text, with mentions as @Name."],
      ["onValueChange", "(value: string, ids: string[]) => void", "none", "ids are the people named in the text."],
    ]],
    ["prompt-input", "Prompt input", "The message box of an AI chat, with files and a stop button.", [
      ["onSubmit", "(text: string, files: File[]) => void", "required", "Runs on Enter. Shift and Enter makes a new line."],
      ["busy", "boolean", "false", "Turns the send button into stop."],
      ["onStop", "() => void", "none", "Runs when stop is pressed."],
      ["accept", "string", "none", "File types, for example image/*."],
      ["children", "ReactNode", "none", "More controls beside the file button."],
    ]],
    ["emoji-picker", "Emoji picker", "Search and pick an emoji, also with the arrow keys.", [
      ["onPick", "(emoji: string) => void", "required", "Runs when one is picked."],
      ["groups", "{ name: string; emojis: [string, string][] }[]", "five groups", "Your own set, as emoji and search words."],
    ]],
    ["transfer-list", "Transfer list", "Move items between two lists.", [
      ["items", "{ id: string; label: string }[]", "required", "Everything, in the order to show."],
      ["value / defaultValue", "string[]", "[]", "Ids in the second list."],
      ["onValueChange", "(value: string[]) => void", "none", "Runs on every move."],
      ["titles", "[string, string]", '["Available", "Chosen"]', "Names of the lists."],
    ]],
    ["checkbox-tree", "Checkbox tree", "Nested choices. A parent shows when only some of its children are on.", [
      ["items", "{ id, label, children? }[]", "required", "The tree."],
      ["value / defaultValue", "string[]", "[]", "Ids of the lowest items that are on."],
      ["onValueChange", "(value: string[]) => void", "none", "Runs on every change."],
    ]],
    ["price-range", "Price range", "A range slider under a chart of how many things cost what.", [
      ["counts", "number[]", "required", "How many items fall in each equal step from min to max."],
      ["min, max", "number", "required", "Ends of the range."],
      ["value / defaultValue", "[number, number]", "min and max", "The chosen range."],
      ["onValueChange", "(value: [number, number]) => void", "none", "Runs while you drag."],
      ["format", "(value: number) => string", "1,234", "How prices are written."],
    ]],
    ["seat-picker", "Seat picker", "A seat map for a hall, a bus or a plane.", [
      ["rows", "{ name: string; seats: string }[]", "required", "One sign per seat: o is free, x is taken, a space is a gap."],
      ["value / defaultValue", "string[]", "[]", "Chosen seats, such as C7."],
      ["onValueChange", "(value: string[]) => void", "none", "Runs on every change."],
      ["max", "number", "10", "Most seats at once."],
      ["front", "ReactNode", '"Screen"', "What the rows look at."],
    ]],
    ["option-picker", "Option picker", "Colour, size and other choices of a product, with sold out ones crossed.", [
      ["options", "{ name, values: { label, color? }[] }[]", "required", "Give a value a color to show a swatch."],
      ["inStock", "Record<string, string>[]", "required", "One object per variant you can buy."],
      ["value / defaultValue", "Record<string, string>", "first in stock", "The choice, such as { Colour: \"Brass\" }."],
      ["onValueChange", "(value) => void", "none", "Runs on every change."],
    ]],
    ["score-scale", "Score scale", "A score from 0 to 10, as in would you recommend us.", [
      ["value / defaultValue", "number", "none", "Controlled or starting score."],
      ["onValueChange", "(value: number) => void", "none", "Runs when a score is picked."],
      ["min, max", "number", "0, 10", "Ends of the scale."],
      ["low, high", "string", '"Not likely", "Very likely"', "Words under the ends."],
    ]],
    ["matrix-question", "Matrix question", "Several statements, one scale.", [
      ["rows, columns", "string[]", "required", "The statements, and the answers on top."],
      ["value / defaultValue", "Record<string, string>", "{}", "The answer for each statement."],
      ["onValueChange", "(value) => void", "none", "Runs on every answer."],
    ]],
    ["key-value-editor", "Key value editor", "Pairs of names and values, such as environment variables.", [
      ["value / defaultValue", "{ key: string; value: string }[]", "[]", "The pairs."],
      ["onValueChange", "(value) => void", "none", "Runs on every change."],
      ["secret", "boolean", "false", "Hides the values behind dots, with an eye to show them."],
    ]],
    ["rule-builder", "Rule builder", "Conditions such as amount is above 500, joined by all or any.", [
      ["fields", "{ name, type, options? }[]", "required", 'type is "text", "number" or "choice". options are for choice.'],
      ["value / defaultValue", "RuleSet", "no rules", "{ match: \"all\" | \"any\", rules: { field, is, value }[] }"],
      ["onValueChange", "(value: RuleSet) => void", "none", "Use passes(value, item, fields) to test an object."],
    ]],
    ["image-cropper", "Image cropper", "Drag and zoom a picture inside a fixed frame.", [
      ["src, alt", "string", "required", "The picture."],
      ["aspect", "number", "1", "Width divided by height of the frame."],
      ["round", "boolean", "false", "A round frame, for profile pictures."],
      ["onCropChange", "(area: Area) => void", "none", "Give it to cropImage(src, area, width) to get a file."],
    ]],
    ["coupon-input", "Coupon input", "A code to apply, with the saving or the reason it failed.", [
      ["onApply", "(code: string) => Promise<ReactNode>", "required", "Return the text for a good code. Throw an Error for a bad one."],
      ["onRemove", "() => void", "none", "Runs when the code is taken off."],
    ]],
    ["pattern-lock", "Pattern lock", "Nine dots to join, like the lock of a phone.", [
      ["onComplete", "(pattern: number[]) => void", "required", "Dots 1 to 9 in order, once the finger lifts."],
      ["state", '"idle" | "right" | "wrong"', '"idle"', "Colour of the line after a try."],
      ["minLength", "number", "4", "Shorter patterns are dropped."],
    ]],
    ["ruler-slider", "Ruler slider", "Slide a ruler under a mark, for height, weight or an amount.", [
      ["value / defaultValue", "number", "min", "Controlled or starting value."],
      ["onValueChange", "(value: number) => void", "none", "Runs while the ruler moves."],
      ["min, max, step", "number", "0, 100, 1", "Range and step."],
      ["unit", "string", "none", "Shown after the number."],
    ]],
    ["equalizer", "Equalizer", "A slider for each band, with presets.", [
      ["bands", "string[]", "six bands", "Names under the sliders."],
      ["presets", "Record<string, number[]>", "Flat, Bass, Voice", "One number per band."],
      ["value / defaultValue", "number[]", "all 0", "From -12 to 12."],
      ["onValueChange", "(value: number[]) => void", "none", "Runs on every change."],
    ]],
    ["curve-editor", "Curve editor", "Shape the easing of an animation and watch it run.", [
      ["value / defaultValue", "[x1, y1, x2, y2]", "0.3, 1.1, 0.4, 1", "As in cubic-bezier()."],
      ["onValueChange", "(value: Curve) => void", "none", "Runs while you drag."],
    ]],
    ["password-generator", "Password generator", "Makes a strong password on the device.", [
      ["defaultLength", "number", "16", "Length to start with."],
      ["onValueChange", "(password: string) => void", "none", "Runs for every new password."],
    ]],
    ["shortcut-recorder", "Shortcut recorder", "Press the keys you want for a shortcut.", [
      ["value / defaultValue", "string", '""', "Such as Meta+Shift+K."],
      ["onValueChange", "(value: string) => void", "none", "Empty when it is cleared."],
    ]],
    ["voice-recorder", "Voice recorder", "Record a voice note, see the level and listen before you send it.", [
      ["onRecord", "(audio: Blob) => void", "none", "Runs when recording stops."],
      ["maxSeconds", "number", "120", "Stops by itself after this long."],
    ]],
    ["wizard", "Wizard", "A long form in steps, with back and next.", [
      ["steps", "{ title, content, ready? }[]", "required", "ready: false keeps the next button off."],
      ["onFinish", "() => void", "required", "Runs on the last step."],
      ["finish", "ReactNode", '"Finish"', "Text of the last button."],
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
    ["comment-thread", "Comment thread", "Comments with answers below them, and a box to answer.", [
      ["comments", "{ id, author, time, text, avatar?, replies? }[]", "required", "The comments, oldest first."],
      ["onReply", "(id: string, text: string) => void", "none", "Adds a reply button to each comment."],
    ]],
    ["attachment", "Attachment", "A file with its size, how much is uploaded, or why it failed.", [
      ["name", "string", "required", "File name. Its ending picks the icon."],
      ["size", "number", "none", "In bytes."],
      ["progress", "number", "none", "0 to 100 while it uploads."],
      ["error", "string", "none", "What went wrong."],
      ["onRetry, onRemove", "() => void", "none", "Add the two buttons."],
      ["href", "string", "none", "Makes the name a download link."],
    ]],
    ["terminal", "Terminal", "Commands that type themselves, with their output.", [
      ["lines", "{ type: \"in\" | \"out\"; text: string }[]", "required", "Commands and what they print."],
      ["title", "string", '"Terminal"', "Text on top."],
      ["speed", "number", "38", "Milliseconds per letter."],
    ]],
    ["lightbox", "Lightbox", "Small pictures that open large, with next and back.", [
      ["images", "{ src, alt, thumb? }[]", "required", "alt is also the caption."],
    ]],
    ["read-more", "Read more", "Cuts long text after a few lines. The button only shows if something is hidden.", [
      ["lines", "number", "3", "Lines to show."],
      ["more, less", "string", '"Read more", "Show less"', "Text of the button."],
    ]],
    ["uptime", "Uptime", "One bar per day for a status page.", [
      ["label", "string", "required", "Name of the service."],
      ["days", "{ date, state, note? }[]", "required", 'state is "up", "slow" or "down". Oldest first.'],
    ]],
    ["clock", "Clock", "A clock face for any time zone.", [
      ["timeZone", "string", "of the device", "Such as Asia/Kolkata."],
      ["label", "ReactNode", "none", "Text under the clock, for example a city."],
      ["size", "number", "168", "Width in px."],
      ["seconds", "boolean", "true", "Show the second hand."],
    ]],
    ["barcode", "Barcode", "Turns letters and digits into a Code 128 barcode that scans.", [
      ["value", "string", "required", "Plain letters, digits and signs."],
      ["height", "number", "72", "Height of the bars in px."],
      ["showValue", "boolean", "true", "Write the value under the bars."],
    ]],
    ["story-viewer", "Story viewer", "Pictures that move on by themselves. Tap to skip, hold to pause.", [
      ["stories", "{ src, alt, title? }[]", "required", "The pictures in order."],
      ["duration", "number", "5", "Seconds per picture."],
      ["onEnd", "() => void", "none", "Runs after the last one."],
    ]],
    ["split-flap", "Split flap", "Text on a departure board. Every letter flips until it is right.", [
      ["value", "string", "required", "The text. Change it and the board turns."],
      ["length", "number", "length of the text", "How many flaps there are."],
    ]],
  ]),
  ...g("Data", [
    ["data-table", "Data table", "A table that sorts, selects and turns pages by itself.", [
      ["columns", "{ key, label, align?, format?, sortable? }[]", "required", "format gets the value and the row."],
      ["rows", "{ id: string, ... }[]", "required", "All rows. Filter them before you pass them."],
      ["pageSize", "number", "10", "Rows per page."],
      ["selected / onSelectedChange", "string[], (ids) => void", "none", "Pass both to add checkboxes."],
      ["empty", "ReactNode", '"Nothing here"', "Shown when there are no rows."],
    ]],
    ["spreadsheet", "Spreadsheet", "Cells to type in, with formulas such as =SUM(B2:B5).", [
      ["value / defaultValue", "string[][]", "required", "Rows of cells, as typed."],
      ["onValueChange", "(value: string[][]) => void", "none", "Runs on every change."],
      ["format", "(value: number) => string", "1,234.56", "How results of formulas are written."],
    ]],
    ["kanban", "Kanban", "Cards you drag from column to column, or move with the arrow keys.", [
      ["columns", "{ id, title, cards }[]", "required", "Each card needs an id and a title."],
      ["onColumnsChange", "(columns) => void", "required", "Gives the columns after a move."],
      ["children", "(card) => ReactNode", "the title", "What a card shows."],
    ]],
    ["gantt", "Gantt chart", "Tasks on a calendar, with how far each one is.", [
      ["tasks", "{ id, label, start, end, progress? }[]", "required", "Dates such as 2027-01-11. Both days count."],
      ["today", "string", "none", "Draws a line on this day."],
    ]],
    ["event-calendar", "Event calendar", "A month with what happens on each day.", [
      ["events", "{ date, title, time?, color? }[]", "required", "color is 1 to 4, from the chart colours."],
      ["month", "string", "required", "Month to open on, such as 2027-01."],
      ["onPick", "(date: string) => void", "none", "Runs when a day is picked."],
    ]],
    ["day-schedule", "Day schedule", "One day by the hour. Things at the same time sit side by side.", [
      ["events", "{ id, title, start, end, detail? }[]", "required", "Times such as 09:30."],
      ["from, to", "number", "8, 20", "First and last hour."],
      ["now", "string", "none", "Draws a line at this time."],
      ["onPick", "(id: string) => void", "none", "Makes the events buttons."],
    ]],
    ["org-chart", "Org chart", "Who works with whom, as a tree.", [
      ["root", "{ id, name, role?, avatar?, team? }", "required", "The person on top, with their team."],
    ]],
    ["description-list", "Description list", "The facts about one thing, as names and values.", [
      ["items", "{ label, value, copy? }[]", "required", "copy adds a button that copies this text."],
    ]],
    ["json-viewer", "JSON viewer", "Data you can open level by level.", [
      ["data", "unknown", "required", "Anything JSON can hold."],
      ["open", "number", "2", "Levels that start open."],
    ]],
    ["diff-viewer", "Diff viewer", "What changed between two texts, line by line.", [
      ["before, after", "string", "required", "The two texts."],
      ["title", "string", "none", "File name on top."],
      ["context", "number", "3", "Unchanged lines around a change. The rest folds away."],
    ]],
    ["log-viewer", "Log viewer", "Log lines with search and levels. Stays at the end while new ones come in.", [
      ["lines", "{ time, level, text }[]", "required", 'level is "info", "warning" or "error".'],
      ["height", "number", "280", "Height in px."],
    ]],
    ["virtual-list", "Virtual list", "Thousands of rows, of which only the visible ones are drawn.", [
      ["count", "number", "required", "How many rows there are."],
      ["rowHeight", "number", "required", "Height of every row in px."],
      ["height", "number", "320", "Height of the list in px."],
      ["children", "(index: number) => ReactNode", "required", "Draws one row."],
    ]],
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
    ["scatter-chart", "Scatter chart", "Points on two scales, to see if one number follows the other.", [
      ["series", "{ label, points: { x, y, label? }[] }[]", "required", "Up to four groups of points."],
      ["xLabel, yLabel", "string", "required", "Names of the two scales."],
      ["formatX, formatY", "(value: number) => string", "1,234", "How numbers are written."],
      ["height", "number", "280", "Height in px."],
    ]],
    ["funnel-chart", "Funnel chart", "How many people are left after each step.", [
      ["data", "{ label, value }[]", "required", "The steps, in order."],
      ["format", "(value: number) => string", "1,234", "How numbers are written."],
      ["height", "number", "180", "Height of the shapes in px."],
    ]],
    ["candlestick-chart", "Candlestick chart", "Where a price opened, closed, and how far it moved.", [
      ["data", "{ label, open, high, low, close }[]", "required", "One candle each. Filled means the price fell."],
      ["format", "(value: number) => string", "1,234", "How prices are written."],
      ["height", "number", "260", "Height in px."],
    ]],
    ["treemap", "Treemap", "Parts of a whole as tiles. A bigger tile is a bigger part.", [
      ["data", "{ label, value }[]", "required", "Values above zero."],
      ["format", "(value: number) => string", "1,234", "How numbers are written."],
      ["height", "number", "280", "Height in px."],
    ]],
    ["waterfall-chart", "Waterfall chart", "How a number went up and down on its way to the total.", [
      ["data", "{ label, value, total? }[]", "required", "Changes. A bar with total shows the sum so far."],
      ["format", "(value: number) => string", "1,234", "How numbers are written."],
      ["height", "number", "260", "Height in px."],
    ]],
    ["bullet-chart", "Bullet chart", "A result, its target, and what counts as good.", [
      ["value, target, max", "number", "required", "The result, the goal and the end of the scale."],
      ["label", "string", "required", "What is measured."],
      ["bands", "number[]", "[]", "Values where the background gets lighter."],
      ["format", "(value: number) => string", "1,234", "How numbers are written."],
    ]],
    ["cohort-table", "Cohort table", "How many people came back, month after month.", [
      ["data", "{ label, size, values }[]", "required", "values are percentages, the first one for month 1."],
      ["unit", "string", '"Month"', "What each column counts."],
    ]],
    ["usage-bar", "Usage bar", "What fills up a limit, in one bar.", [
      ["items", "{ label, value }[]", "required", "Up to four parts."],
      ["max", "number", "required", "The limit."],
      ["label", "string", "required", "What is being used."],
      ["format", "(value: number) => string", "1,234", "How numbers are written."],
    ]],
  ]),
  ...g("Commerce", [
    ["product-card", "Product card", "A product with its picture, price and a button that says it worked.", [
      ["name, image", "string", "required", "The name is also the text for the picture."],
      ["price, oldPrice", "ReactNode", "none", "oldPrice is struck through."],
      ["note", "ReactNode", "none", "Small line under the name."],
      ["badge", "ReactNode", "none", "Sits on the picture."],
      ["onAdd", "() => void | Promise<void>", "none", "Shows the add button. Waits if it returns a promise."],
      ["saved / defaultSaved / onSavedChange", "boolean, (saved) => void", "false", "State of the heart."],
    ]],
    ["cart", "Cart", "What is in the bag, with amounts, removal and the total.", [
      ["items", "{ id, name, price, quantity, image?, note? }[]", "required", "Price of one piece."],
      ["onItemsChange", "(items) => void", "required", "Gives the items after a change."],
      ["format", "(value: number) => string", "required", "How money is written."],
      ["extras", "{ label, value }[]", "[]", "Delivery, tax or a discount. Added to the total."],
      ["children", "ReactNode", "none", "The button at the end."],
    ]],
    ["ticket", "Ticket", "A ticket with a part to tear off.", [
      ["title", "ReactNode", "required", "The event."],
      ["details", "{ label, value }[]", "required", "Date, gate, seat and so on."],
      ["stub", "ReactNode", "required", "Goes on the part to tear off, such as a barcode."],
      ["torn", "boolean", "false", "Tears the stub away."],
    ]],
    ["rating-breakdown", "Rating breakdown", "The average and how many gave each number of stars.", [
      ["counts", "number[]", "required", "Five numbers, for five stars down to one."],
      ["value / onValueChange", "number | null, (stars) => void", "none", "Makes the rows buttons, to filter reviews."],
    ]],
    ["feature-table", "Feature table", "Plans next to each other, with what each one has.", [
      ["plans", "{ id, name, price?, action? }[]", "required", "One column each."],
      ["groups", "{ title, rows: { label, values } }[]", "required", "values has one entry per plan: true, false or text."],
      ["featured", "string", "none", "id of the plan that stands out."],
    ]],
  ]),
  ...g("AI", [
    ["thinking", "Thinking", "What the model is working on. Folds away when the answer is ready.", [
      ["busy", "boolean", "false", "Opens it and counts the seconds."],
      ["seconds", "number", "counted", "How long it took, if you saved it."],
      ["children", "ReactNode", "required", "ThinkingStep items or text."],
      ["ThinkingStep state", '"done" | "busy"', '"done"', "Mark of one step."],
    ]],
    ["tool-call", "Tool call", "A tool the model used, with what went in and what came out.", [
      ["name", "string", "required", "Name of the tool."],
      ["state", '"running" | "done" | "failed" | "ask"', "required", "ask shows two buttons."],
      ["input, output", "unknown", "none", "Shown as text or JSON."],
      ["onAllow, onDeny", "() => void", "none", "Run from the buttons."],
    ]],
    ["citation", "Citation", "A small number in the text that shows its source.", [
      ["index", "number", "required", "The number."],
      ["title, url", "string", "required", "The source. Only http and https links open."],
      ["quote", "string", "none", "The words it came from."],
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
    ["banner", "Banner", "One line across the top for news that concerns everyone.", [
      ["children", "ReactNode", "required", "The message."],
      ["action", "ReactNode", "none", "A link or a small button."],
      ["onClose", "() => void", "none", "Shows the close button."],
      ["lit", "boolean", "false", "Orange instead of black, for something urgent."],
    ]],
    ["poll", "Poll", "One question. The results show once you voted.", [
      ["question", "string", "required", "What you ask."],
      ["options", "{ id, label, votes }[]", "required", "Votes without the one of this person."],
      ["value / defaultValue", "string", "none", "id this person voted for."],
      ["onValueChange", "(id: string) => void", "none", "Runs on a vote."],
      ["closed", "boolean", "false", "Shows the results and takes no votes."],
    ]],
    ["checklist", "Checklist", "First steps, with how many are done.", [
      ["title", "string", "required", "Name of the list."],
      ["steps", "{ id, title, text?, action? }[]", "required", "text and action show when the step is open."],
      ["done", "string[]", "required", "ids of the finished steps."],
      ["onDoneChange", "(done: string[]) => void", "required", "Runs when a step is checked."],
    ]],
    ["feedback-widget", "Feedback widget", "A button that asks how it went, with a face and a few words.", [
      ["onSend", "(feedback: { mood, text }) => void | Promise<void>", "required", "mood is 1 to 4. If the promise fails, the text stays."],
      ["label", "string", '"Feedback"', "Text of the button."],
      ["question", "string", '"How was it?"', "Title of the form."],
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
    ["notification-center", "Notification center", "A bell with a count, and the list behind it.", [
      ["items", "{ id, title, text?, time, read?, icon? }[]", "required", "Newest first."],
      ["onItemsChange", "(items) => void", "required", "Runs when items are read."],
      ["onOpenItem", "(id: string) => void", "none", "Runs when one is picked."],
    ]],
    ["cookie-consent", "Cookie consent", "Asks once, and saying no is as easy as saying yes.", [
      ["groups", "{ id, label, text, required? }[]", "required", "Kinds of cookies. Required ones cannot be turned off."],
      ["onSave", "(allowed: string[]) => void", "required", "ids that are allowed. Save them and hide the box."],
      ["children", "ReactNode", "a short text", "What the box says."],
    ]],
    ["tour", "Tour", "Shows a new person around, one part of the page at a time.", [
      ["steps", "{ target, title, text }[]", "required", "target is a CSS selector."],
      ["step", "number | null", "required", "The step on show. null hides the tour."],
      ["onStepChange", "(step: number | null) => void", "required", "Runs on next, back and close."],
    ]],
    ["bottom-sheet", "Bottom sheet", "A panel from below that you pull up, or push away.", [
      ["snaps", "number[]", "[0.5, 0.9]", "Heights it rests at, as parts of the screen."],
      ["title", "string", "required", "Name of the sheet."],
      ["open / onOpenChange", "boolean, (open) => void", "inner state", "From BottomSheet, for your own state."],
    ]],
    ["floating-window", "Floating window", "A small window you can move, resize and fold.", [
      ["title", "string", "required", "Text in the bar."],
      ["defaultPosition", "{ x, y }", "{ x: 16, y: 16 }", "Inside the nearest positioned parent."],
      ["defaultSize", "{ width, height }", "{ width: 280, height: 200 }", "Size in px."],
      ["onClose", "() => void", "none", "Shows the close button."],
    ]],
    ["selection-toolbar", "Selection toolbar", "Buttons that show up over the words you select.", [
      ["actions", "{ label, icon, onPick }[]", "required", "onPick gets the selected text."],
      ["children", "ReactNode", "required", "The text it works on."],
    ]],
    ["radial-menu", "Radial menu", "Actions in a circle, all equally close.", [
      ["label", "string", "required", "Name of the button."],
      ["items", "{ label, icon, onPick }[]", "required", "Three to eight actions."],
      ["radius", "number", "84", "Distance from the middle in px."],
    ]],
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
    ["dock", "Dock", "A row of apps that grow under the pointer.", [
      ["items", "{ label, icon, href?, onPick?, active? }[]", "required", "active puts a light under it."],
      ["size", "number", "48", "Size of an icon in px."],
      ["grow", "number", "22", "How many px it gains at most."],
    ]],
    ["bottom-nav", "Bottom navigation", "The main places of a phone app, within reach of the thumb.", [
      ["items", "{ id, label, icon, count? }[]", "required", "Three to five places."],
      ["value / defaultValue", "string", "first item", "id of the place you are in."],
      ["onValueChange", "(id: string) => void", "none", "Runs when another one is picked."],
    ]],
    ["table-of-contents", "Table of contents", "Headings of a long page, with a mark on the one you are reading.", [
      ["items", "{ id, label, level? }[]", "required", "id of each heading. level 2 is set in."],
      ["container", "RefObject<HTMLElement>", "the page", "Pass it if the text scrolls inside a box."],
    ]],
    ["account-switcher", "Account switcher", "Which shop or team you are in, and a way to another one.", [
      ["accounts", "{ id, name, detail?, avatar? }[]", "required", "Everything you can switch to."],
      ["value / defaultValue", "string", "first account", "id of the current one."],
      ["onValueChange", "(id: string) => void", "none", "Runs on a switch."],
      ["children", "ReactNode", "none", "More DropdownMenuItem rows, such as Add a shop."],
    ]],
    ["editor-tabs", "Editor tabs", "Open files in a row, with a dot for what is not saved.", [
      ["tabs", "{ id, label, changed? }[]", "required", "The open files."],
      ["value", "string", "required", "id of the one on show."],
      ["onValueChange", "(id: string) => void", "required", "Runs when another tab is picked."],
      ["onClose", "(id: string) => void", "none", "Runs from the cross, a middle click or Delete."],
      ["onAdd", "() => void", "none", "Shows the plus."],
    ]],
    ["mega-menu", "Mega menu", "A menu bar that opens wide panels.", [
      ["MegaMenuItem label", "string", "required", "Text in the bar."],
      ["MegaMenuItem href", "string", "none", "Makes it a plain link without a panel."],
      ["MegaMenuLink", "title, text?, icon?, href", "required", "One entry of a panel."],
    ]],
    ["scroll-area", "Scroll area", "A box that scrolls with a thin bar that looks the same everywhere.", [
      ["orientation", '"vertical" | "horizontal" | "both"', '"vertical"', "Which way it scrolls."],
      ["type", '"auto" | "always" | "hover" | "scroll"', '"auto"', "When the bar shows."],
    ]],
    ["swipe-row", "Swipe row", "A row that slides aside and shows what you can do with it.", [
      ["actions", "{ label, icon, onPick, danger? }[]", "required", "Behind the row, on the right."],
      ["children", "ReactNode", "required", "The row."],
    ]],
  ]),
]
