type KeyRow = { keys: string[]; does: string };

export type ComponentDoc = {
  /** One plain sentence: what it is for, with no jargon. */
  summary: string;
  /** Storybook story id. */
  story: string;
  /** Files in src/components that make up the component. */
  files: string[];
  keyboard: KeyRow[];
  /** What the component already does for assistive technology. */
  builtIn: string[];
  /** What the person using the component still has to do. */
  yours: string[];
};

const tab: KeyRow = { keys: ["Tab"], does: "Moves focus to it, with a visible outline." };

export const componentDocs: Record<string, ComponentDoc> = {
  accordion: {
    summary: "Accordions let people open and close sections of a page, so they can find one answer without reading everything.",
    story: "components-accordion--playground",
    files: ["Accordion"],
    keyboard: [
      { keys: ["Tab"], does: "Moves between section headings, skipping disabled ones." },
      { keys: ["Enter", "Space"], does: "Opens or closes the section." },
    ],
    builtIn: ["Each heading is a real button that says whether its section is open.", "Closed content is removed from the page, so nobody can tab into something hidden."],
    yours: ["Write headings that make sense when read as a list.", "Headings are level 3, so place the accordion under a level 2 heading."],
  },
  alert: {
    summary: "Alerts tell people something important about the page they are on, and stay until it is dealt with.",
    story: "components-alert--playground",
    files: ["Alert"],
    keyboard: [
      { keys: ["Tab"], does: "Moves to the dismiss button, if there is one." },
      { keys: ["Enter", "Space"], does: "Dismisses the alert." },
    ],
    builtIn: ["Screen readers announce an alert as soon as it appears.", "Each type has its own icon as well as its own colour."],
    yours: ["Say what happened in words. The icon’s meaning is not announced.", "Move focus somewhere sensible after an alert is dismissed."],
  },
  avatar: {
    summary: "Avatars show who a person is with a photo, their initials, or a plain icon.",
    story: "components-avatar--playground",
    files: ["Avatar"],
    keyboard: [],
    builtIn: ["A photo uses the person’s name as its description.", "The status dot is announced, for example “Status: online”."],
    yours: ["Show the person’s name next to initials. Two letters alone are hard to understand when read aloud."],
  },
  badge: {
    summary: "Badges label something with its status in one or two words.",
    story: "components-badge--playground",
    files: ["Badge"],
    keyboard: [],
    builtIn: ["The status is ordinary text, so it is read in place.", "In dot mode, the dot itself is skipped by screen readers."],
    yours: ["Always write the status. Colour alone does not reach everyone."],
  },
  breadcrumbs: {
    summary: "Breadcrumbs show where a page sits and let people jump back up a level.",
    story: "components-breadcrumbs--playground",
    files: ["Breadcrumbs"],
    keyboard: [
      { keys: ["Tab"], does: "Moves between links." },
      { keys: ["Enter"], does: "Opens the page." },
    ],
    builtIn: ["The trail is a navigation landmark named “Breadcrumb”.", "The last item is marked as the current page, and separators are skipped."],
    yours: ["Use the page’s real title for each label."],
  },
  button: {
    summary: "Buttons let people do something, such as save a form or delete a file.",
    story: "components-button--playground",
    files: ["Button"],
    keyboard: [tab, { keys: ["Enter", "Space"], does: "Presses it." }],
    builtIn: ["It is the browser’s own button, so it works with every assistive technology.", "While loading, it is marked busy and cannot be pressed twice."],
    yours: ["Start the label with a verb: “Save changes”, not “OK”.", "Give a button that only has an icon an aria-label."],
  },
  card: {
    summary: "Cards group related information so people can scan it as one thing.",
    story: "components-card--playground",
    files: ["Card"],
    keyboard: [{ keys: ["Tab"], does: "Moves to the card only when it is a link." }],
    builtIn: ["With href, the whole card is a real link that opens in a new tab like any other.", "The title is a level 3 heading."],
    yours: ["Do not put buttons or links inside a card that is itself a link.", "Place cards under a level 2 heading."],
  },
  "checkbox-radio": {
    summary: "Checkboxes let people pick any number of options. Radios let them pick exactly one.",
    story: "components-checkbox--playground",
    files: ["Checkbox", "Radio"],
    keyboard: [
      { keys: ["Tab"], does: "Moves to a checkbox, or into a group of radios." },
      { keys: ["Space"], does: "Ticks or unticks a checkbox." },
      { keys: ["Arrow keys"], does: "Move between radios that share a name." },
    ],
    builtIn: ["Both are the browser’s own controls.", "Clicking the label works, and the clickable area is at least 24px tall."],
    yours: ["Give radios in one group the same name.", "Wrap a group in a fieldset with a legend that asks the question."],
  },
  "empty-state": {
    summary: "Empty states explain why there is nothing here yet, and what to do next.",
    story: "components-emptystatecard--playground",
    files: ["EmptyStateCard"],
    keyboard: [{ keys: ["Tab"], does: "Moves between the actions." }, { keys: ["Enter", "Space"], does: "Presses the action." }],
    builtIn: ["The picture is decorative and is skipped by screen readers.", "Actions are Pulse buttons."],
    yours: ["If results disappear while someone is searching, announce the change."],
  },
  input: {
    summary: "Inputs let people type a short answer, such as a name or an email address.",
    story: "components-input--playground",
    files: ["Input"],
    keyboard: [tab],
    builtIn: ["The label is linked to the field, so clicking it moves focus there.", "Help and error text are read out with the field, and an error marks it as invalid."],
    yours: ["Always pass a label. A placeholder disappears as soon as someone types.", "Say how to fix an error, not only that there is one.", "Set type and autoComplete so browsers can help fill it in."],
  },
  modal: {
    summary: "Modals interrupt people to finish one short task or decision before they carry on.",
    story: "components-modal--playground",
    files: ["Modal"],
    keyboard: [
      { keys: ["Tab", "Shift + Tab"], does: "Move around inside the modal and never leave it." },
      { keys: ["Esc"], does: "Closes it and returns focus to where it was." },
    ],
    builtIn: ["Focus moves into the modal when it opens.", "The page behind stops scrolling.", "The title is announced as the name of the dialog."],
    yours: ["Always pass a title.", "Do not open one without the person asking for it."],
  },
  "segmented-control": {
    summary: "Segmented controls switch between a few views of the same thing, with every choice visible.",
    story: "components-segmentedcontrol--playground",
    files: ["SegmentedControl"],
    keyboard: [
      { keys: ["Tab"], does: "Moves to the selected option." },
      { keys: ["Arrow keys"], does: "Select the next or previous option, skipping disabled ones." },
    ],
    builtIn: ["Announced as a group of radio options, with the selected one marked."],
    yours: ["Pass an aria-label that names the group, such as “Chart period”."],
  },
  select: {
    summary: "Selects let people choose one option from a longer list.",
    story: "components-select--playground",
    files: ["Select"],
    keyboard: [tab, { keys: ["Space", "Arrow keys"], does: "Open the list or change the choice. This varies by browser." }, { keys: ["Letters"], does: "Jump to a matching option." }],
    builtIn: ["It is the browser’s own select, so phones show their usual picker.", "Help and error text are read out with the field."],
    yours: ["Always pass a label.", "Put options in an order people expect."],
  },
  switch: {
    summary: "Switches turn one setting on or off, straight away.",
    story: "components-switch--playground",
    files: ["Switch"],
    keyboard: [tab, { keys: ["Enter", "Space"], does: "Turns it on or off." }],
    builtIn: ["Announced as a switch that is on or off.", "While loading, it is marked busy and cannot be changed."],
    yours: ["Pass a label, or an aria-label if the label is elsewhere.", "Name the setting, not the state: “Email notifications”, not “Turn on”."],
  },
  table: {
    summary: "Tables let people compare rows of information, and sort or select them.",
    story: "components-table--playground",
    files: ["Table"],
    keyboard: [
      { keys: ["Tab"], does: "Moves through the table area, sortable headings, checkboxes and page buttons." },
      { keys: ["Enter", "Space"], does: "Sorts by the focused heading. Space ticks a row." },
      { keys: ["Arrow keys"], does: "Scroll sideways when the table is wider than the screen." },
    ],
    builtIn: ["It is a real table, so screen readers can read a cell with its heading.", "The sorted column and its direction are announced."],
    yours: ["With onRowClick, also put a link in the row. Clicking a row works only with a mouse or touch."],
  },
  tabs: {
    summary: "Tabs split one page into sections, showing one at a time.",
    story: "components-tabs--playground",
    files: ["Tabs"],
    keyboard: [
      { keys: ["Tab"], does: "Moves to the selected tab, then on into its content." },
      { keys: ["Left", "Right"], does: "Select the previous or next tab. Up and Down when vertical." },
      { keys: ["Home", "End"], does: "Select the first or last tab." },
    ],
    builtIn: ["Announced as tabs, with the selected one marked.", "Each tab is linked to its panel when you pass idBase."],
    yours: ["Pass the same idBase to Tabs and TabPanel.", "Pass an aria-label that says what the tabs are for."],
  },
  toast: {
    summary: "Toasts confirm that something just worked, then leave on their own.",
    story: "components-toast--playground",
    files: ["Toast"],
    keyboard: [
      { keys: ["Tab"], does: "Moves to the action or the dismiss button." },
      { keys: ["Enter", "Space"], does: "Presses it." },
    ],
    builtIn: ["Screen readers announce it politely, without interrupting."],
    yours: ["Set duration to 0 when there is an action such as Undo, so nobody has to race it.", "Never put the only copy of important information in a toast."],
  },
  tooltip: {
    summary: "Tooltips give a short hint about something when people point at it or focus on it.",
    story: "components-tooltip--playground",
    files: ["Tooltip"],
    keyboard: [{ keys: ["Tab"], does: "Shows the hint when its trigger gets focus." }, { keys: ["Esc"], does: "Hides the hint." }],
    builtIn: ["The hint is read out together with its trigger."],
    yours: ["Wrap something that can receive focus, such as a button.", "Keep essential information out of it: touch screens have no hover."],
  },
};
