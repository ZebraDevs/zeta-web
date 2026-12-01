# Dropdown

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2364-5903&m=dev

## Template/Dropdown

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2669-10309&m=dev

### Layer structure

- Template/Dropdown (COMPONENT)
  - Template/Dropdown/Trigger Component (FRAME)
    - Template/Dropdown/Trigger Component/Button (INSTANCE)
  - Template/Dropdown/Dropdown Menu (INSTANCE)

### Dimensions (measured in Figma)

| Layer                                                 | Width | Height | Sizing (H / V) | Auto layout                 |
| ----------------------------------------------------- | ----- | ------ | -------------- | --------------------------- |
| Template/Dropdown                                     | 76    | 36     | HUG / HUG      | VERTICAL, — / —             |
| Trigger Component                                     | 76    | 36     | HUG / HUG      | VERTICAL, — / —             |
| Trigger Component/Button                              | 76    | 36     | HUG / FIXED    | HORIZONTAL, CENTER / CENTER |
| Trigger Component/Button/Label                        | 52    | 20     | HUG / HUG      | HORIZONTAL, CENTER / CENTER |
| Trigger Component/Button/Label/Label (text: "Button") | 44    | 20     | HUG / HUG      | —                           |

### Resolved tokens (default variant: Open=false, Position=bottom, Align=left)

| Layer                                | Field          | Raw     | Token                                  |
| ------------------------------------ | -------------- | ------- | -------------------------------------- |
| Template/Dropdown                    | itemSpacing    | 10      | —                                      |
| Trigger Component                    | itemSpacing    | 10      | —                                      |
| Trigger Component/Button             | height         | 36      | control.sm                             |
| Trigger Component/Button             | fill[0]        | #1f69ff | interactive.primary.background.default |
| Trigger Component/Button             | stroke[0]      | #1f69ff | interactive.primary.border.default     |
| Trigger Component/Button             | cornerRadius   | 4       | radius.element-sm                      |
| Trigger Component/Button             | strokeWeight   | 0       | stroke.base                            |
| Trigger Component/Button             | padding.left   | 12      | space.md                               |
| Trigger Component/Button             | padding.right  | 12      | space.md                               |
| Trigger Component/Button             | padding.top    | 4       | space.2xs                              |
| Trigger Component/Button             | padding.bottom | 4       | space.2xs                              |
| Trigger Component/Button/Label       | padding.left   | 4       | space.2xs                              |
| Trigger Component/Button/Label       | padding.right  | 4       | space.2xs                              |
| Trigger Component/Button/Label/Label | fill[0]        | #ffffff | interactive.primary.foreground.default |
| Trigger Component/Button/Label/Label | fontSize       | 14      | label.medium.font size                 |
| Trigger Component/Button/Label/Label | lineHeight     | 20      | label.medium.line height               |
| Trigger Component/Button/Label/Label | letterSpacing  | 0       | label.medium.letter spacing            |

### Token changes by property

| Property | Value | Layer                                                                                          | Field          | Token                                  |
| -------- | ----- | ---------------------------------------------------------------------------------------------- | -------------- | -------------------------------------- |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | fill[0]        | surface.overlay                        |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | cornerRadius   | radius.element-md                      |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | itemSpacing    | space.3xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | padding.left   | space.card                             |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | padding.right  | space.card                             |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | padding.top    | space.card                             |
| Open     | true  | Template/Dropdown/Dropdown Menu                                                                | padding.bottom | space.card                             |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content                                                        | itemSpacing    | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | height         | control.md                             |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | fill[0]        | interactive.ghost.background.default   |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | cornerRadius   | radius.sm                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | itemSpacing    | space.sm                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | padding.left   | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | padding.right  | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | padding.top    | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]                                           | padding.bottom | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Leading Icon                              | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Leading Icon/Verified                     | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Leading Icon/Verified                     | height         | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Leading Icon/Verified/Icon                | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Label                                     | padding.left   | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Label                                     | padding.right  | space.xl                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Label/Label                               | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Label/Label                               | fontSize       | label.medium.font size                 |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Label/Label                               | lineHeight     | label.medium.line height               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[1]/Label/Label                               | letterSpacing  | label.medium.letter spacing            |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | height         | control.md                             |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | fill[0]        | interactive.ghost.background.default   |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | cornerRadius   | radius.sm                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | itemSpacing    | space.sm                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | padding.left   | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | padding.right  | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | padding.top    | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]                                           | padding.bottom | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Leading Icon                              | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Leading Icon/Verified                     | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Leading Icon/Verified                     | height         | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Leading Icon/Verified/Icon                | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Label                                     | padding.left   | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Label                                     | padding.right  | space.xl                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Label/Label                               | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Label/Label                               | fontSize       | label.medium.font size                 |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Label/Label                               | lineHeight     | label.medium.line height               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Menu Item[2]/Label/Label                               | letterSpacing  | label.medium.letter spacing            |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container                                         | itemSpacing    | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | height         | control.md                             |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | fill[0]        | interactive.ghost.background.default   |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | cornerRadius   | radius.sm                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | itemSpacing    | space.sm                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | padding.left   | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | padding.right  | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | padding.top    | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]                            | padding.bottom | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Leading Icon               | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Leading Icon/Verified      | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Leading Icon/Verified      | height         | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Leading Icon/Verified/Icon | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Label                      | padding.left   | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Label                      | padding.right  | space.xl                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Label/Label                | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Label/Label                | fontSize       | label.medium.font size                 |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Label/Label                | lineHeight     | label.medium.line height               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[1]/Label/Label                | letterSpacing  | label.medium.letter spacing            |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | height         | control.md                             |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | fill[0]        | interactive.ghost.background.default   |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | cornerRadius   | radius.sm                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | itemSpacing    | space.sm                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | padding.left   | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | padding.right  | space.md                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | padding.top    | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]                            | padding.bottom | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Leading Icon               | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Leading Icon/Verified      | width          | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Leading Icon/Verified      | height         | control.icon-sm                        |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Leading Icon/Verified/Icon | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Label                      | padding.left   | space.2xs                              |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Label                      | padding.right  | space.xl                               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Label/Label                | fill[0]        | interactive.neutral.foreground.default |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Label/Label                | fontSize       | label.medium.font size                 |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Label/Label                | lineHeight     | label.medium.line height               |
| Open     | true  | Template/Dropdown/Dropdown Menu/Content/Slot Container/Menu Item[2]/Label/Label                | letterSpacing  | label.medium.letter spacing            |

## Menu Item

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2402-6508&m=dev

### Overview

A single row inside a Dropdown Menu, with a leading element, a label and an optional trailing icon. Six states cover resting, hover, selection, focus and disabled, and Type chooses what sits in the leading position. The row fills the width of the menu that holds it, so its own width is never set directly. Selection is a light brand tint behind the row.

### Property Breakdown

| Property        | Type           | Default   | Description                                                                                                                                                                                                    |
| --------------- | -------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| State           | Default        | true      | The resting row.                                                                                                                                                                                               |
| State           | hover          | -         | Documents the pointer-over treatment. The implementation drives this, so choosing it in a layout freezes the row in a state it should not be in.                                                               |
| State           | selected       | -         | The row's option is currently chosen. It shows a light brand tint behind the row, with the label and leading element unchanged.                                                                                |
| State           | focus          | -         | Keyboard focus, drawn as a ring on all four edges with the background left alone. It is the only state that adds a border, which is what keeps it tellable apart from selected.                                |
| State           | selected focus | -         | Both at once, for a keyboard user moving across an already-chosen option. Without it the two would be indistinguishable, which is the reason it exists.                                                        |
| State           | disabled       | -         | The option is unavailable. Only the label changes, so the difference between available and unavailable rests on contrast alone.                                                                                |
| Type            | Icon           | true      | A leading Icon instance you set yourself. The glyph is exposed, so the row is configured from the menu without detaching.                                                                                      |
| Type            | radio          | -         | Names the row as a single-choice option. The leading element is a real Radio Button at Size=medium with no label, which shows the row's choice.                                                                |
| Type            | checkbox       | -         | Names the row as a multi-choice option. The leading element is a real Checkbox at Size=medium with no label, which shows the row's choice.                                                                     |
| Type            | custom         | -         | Replaces the leading Icon with an empty slot, for a leading element the icon library cannot supply such as an avatar or a colour swatch. Nothing is provided by default, so the slot stays blank until filled. |
| Rounded         | false          | true      | Square corners, for a row inside a square menu panel. Match the panel rather than choosing per row.                                                                                                            |
| Rounded         | true           | -         | Softened corners, for a rounded panel. Mixing the two inside one menu makes the rows look misaligned against the panel.                                                                                        |
| Label           | text           | Menu Item | The option's name. The row fills the menu's width and the text neither wraps nor truncates, so a long label widens the entire menu.                                                                            |
| Leading Element | true           | true      | Shows the leading element: the Icon, the Checkbox or Radio Button, or the slot.                                                                                                                                |
| Leading Element | false          | -         | Hides it and the label shifts to the leading edge. A menu mixing rows with and without it loses the alignment that makes a list scannable.                                                                     |
| Trailing Icon   | false          | true      | —                                                                                                                                                                                                              |
| Trailing Icon   | true           | -         | Adds an icon at the trailing edge, for a submenu arrow or an external-link mark. The label already reserves room on that side, so it takes space from the text.                                                |

### States & Triggers

| State          | Trigger                  | Duration | What changes                                                                                                                                                                                                           |
| -------------- | ------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default        | Resting                  | —        | A fully transparent ghost background with the label on interactive/neutral/foreground/default.                                                                                                                         |
| hover          | Pointer over the row     | —        | The ghost background rises to 5 percent opacity. The label and the leading element do not change.                                                                                                                      |
| selected       | The option is chosen     | —        | A background on interactive/ghost/background/selected, which is brand primary at 10 percent. The label moves to foreground/primary, which looks the same as the resting label. Selected now reads stronger than hover. |
| focus          | Keyboard focus           | —        | A 1px ring on border/focus is drawn on all four edges, inside the row's own bounds. The background stays fully transparent.                                                                                            |
| selected focus | Focus on a chosen option | —        | The selected tint and the focus ring together. It is the only state carrying both.                                                                                                                                     |
| disabled       | State set to disabled    | —        | The background stays transparent and the label moves to interactive/neutral/foreground/disabled.                                                                                                                       |

### Behavior & Motion Intent

| Type         | Description                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Motion       | No transition is defined. Every state change is colour or opacity only, with no movement, scale or elevation.                                     |
| Click target | The whole row is the click target. Clicking anywhere on a checkbox row toggles it, and on a radio row selects it and clears the other radio rows. |
| Focus ring   | Drawn inside the row's own bounds rather than outside, so it never overlaps the neighbouring row or the panel's padding.                          |
| Reflow       | The row fills the width of the menu that holds it and its height is fixed, so a longer label reflows the menu rather than the row.                |

### Content & Slot

| Property        | Type                                                      | Description                                                                                                                                                                                         |
| --------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Label           | text property                                             | The option's name. No truncation and no wrapping, the menu widens instead.                                                                                                                          |
| Leading Icon    | exposed nested Icon, Type Icon                            | Pinned to Size=small with Framed off and left exposed, so the glyph is set per instance from the menu. See the Icon Metadata frame. It arrives holding Verified, which suits almost no real option. |
| Leading control | nested Checkbox or Radio Button, Types checkbox and radio | Size=medium with no label, 40px including its touch target. Checked should follow the row's selection, and disabled should follow the row.                                                          |
| Leading Slot    | slot, Type custom only                                    | Replaces the leading Icon when Type is custom. It carries no suggested components and is empty by default, so it stays blank until something is placed in it.                                       |
| Trailing Icon   | exposed nested Icon                                       | Hidden until Trailing Icon is turned on, then a 16px glyph at the trailing edge. Also pinned to Size=small with Framed off and left exposed.                                                        |

### Anatomy

1. **Row** — The outer horizontal frame. Fills the width of the menu that holds it and keeps a fixed height, so rows line up whatever they contain.
2. **Leading element** — An exposed Icon for the Icon type, a real Checkbox or Radio Button for those types, and an empty slot for custom.
3. **Label** — A wrapper frame holding the text. Its own padding sets the text away from the leading element and reserves room on the trailing side.
4. **Trailing Icon** — An exposed Icon at the trailing edge, hidden until its toggle is turned on.

### How to use

**Do:**

- Set the leading glyph on every Icon row. It holds Verified by default, which says nothing about the option the row represents.
- Match Rounded to the menu panel that holds the row, rather than choosing it row by row.

**Don't:**

- Don't use the Icon type for a choice. Use checkbox or radio, which draw the real control.
- Don't rely on selection alone being obvious. Selected is a 10 percent brand tint, which can fade on a busy or tinted surface.

### Accessibility & Content Guidelines

- Selection is carried by a light brand tint, with no visible change to the label or the leading element. It needs to be conveyed in code as well.
- Focus is drawn as a ring inside the row's bounds and is the only state adding a border, which is what keeps it distinguishable from selection.
- Radio and checkbox rows draw the real control. The row's role still has to be set in code.
- Disabled changes the label colour only, so the difference between an available and an unavailable option is contrast alone.
- The leading icon decorates or repeats the label rather than replacing it, so the label has to stand on its own.

### Layout & Theming Intents

| Property                   | Type              | Description                                                                                                                                                                                                                                                                                                                                        |
| -------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Width                      | Fill              | Fills the menu that holds it, drawn at 221px. The row never hugs its label, so the menu's width sets it.                                                                                                                                                                                                                                           |
| Height                     | Fixed             | control/md at every variant.                                                                                                                                                                                                                                                                                                                       |
| Padding                    | Fixed per Type    | space/2xs top and bottom, space/md left and right. Checkbox and radio rows use space/none on the leading side, so the 40px control starts at the edge and its box lines up with an Icon row's glyph.                                                                                                                                               |
| Gap                        | Fixed             | space/sm between the leading element, the label and the trailing icon. Checkbox and radio rows use space/none, because the control's 40px target already spaces the label.                                                                                                                                                                         |
| Label inset                | Fixed             | The label wrapper adds space/xs on its leading edge and reserves space/xl on its trailing edge, which keeps labels clear of a trailing icon even when one is not shown.                                                                                                                                                                            |
| Radius                     | Fixed per Rounded | radius/none when false, radius/sm when true.                                                                                                                                                                                                                                                                                                       |
| Leading and trailing icons | Fixed             | Both 16px Icon instances at Size=small with Framed off. Checkbox and radio rows lead with a 40px control instead.                                                                                                                                                                                                                                  |
| Border                     | Fixed per State   | None at rest. Focus and selected focus add a 1px ring on border/focus, drawn on all four edges inside the row.                                                                                                                                                                                                                                     |
| Label type                 | Fixed             | label/medium.                                                                                                                                                                                                                                                                                                                                      |
| Colour                     | Theming           | Backgrounds come from the interactive/ghost family: transparent at rest, 5 percent on hover, a 10 percent brand tint on selected, and transparent again on focus and disabled. The label is interactive/neutral/foreground/default, foreground/primary when selected (the same colour), and interactive/neutral/foreground/disabled when disabled. |

### Layer structure

- Menu Item (COMPONENT)
  - Menu Item/Leading Icon (INSTANCE, icon: verified)
  - Menu Item/Label (FRAME)
    - Menu Item/Label/Label (TEXT)
  - Menu Item/Trailing Icon (INSTANCE, icon: chevron_right)
  - Menu Item/Leading Slot (SLOT)

### Dimensions (measured in Figma)

| Layer                           | Width | Height | Sizing (H / V) | Auto layout                 |
| ------------------------------- | ----- | ------ | -------------- | --------------------------- |
| Menu Item                       | 221   | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER |
| Leading Icon                    | 16    | 16     | FIXED / FIXED  | VERTICAL, — / —             |
| Leading Icon/Verified           | 16    | 16     | FILL / FILL    | —                           |
| Leading Icon/Verified/Icon      | 16    | 16     | —              | —                           |
| Label                           | 173   | 20     | FILL / HUG     | HORIZONTAL, — / CENTER      |
| Label/Label (text: "Menu Item") | 70    | 20     | HUG / HUG      | —                           |

### Resolved tokens (default variant: State=Default, Type=Icon, Rounded=false)

| Layer                      | Field          | Raw       | Token                                  |
| -------------------------- | -------------- | --------- | -------------------------------------- |
| Menu Item                  | height         | 40        | control.md                             |
| Menu Item                  | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Menu Item                  | cornerRadius   | 0         | radius.none                            |
| Menu Item                  | itemSpacing    | 8         | space.sm                               |
| Menu Item                  | padding.left   | 12        | space.md                               |
| Menu Item                  | padding.right  | 12        | space.md                               |
| Menu Item                  | padding.top    | 4         | space.2xs                              |
| Menu Item                  | padding.bottom | 4         | space.2xs                              |
| Leading Icon               | width          | 16        | control.icon-sm                        |
| Leading Icon/Verified      | width          | 16        | control.icon-sm                        |
| Leading Icon/Verified      | height         | 16        | control.icon-sm                        |
| Leading Icon/Verified/Icon | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Label                      | padding.left   | 4         | space.2xs                              |
| Label                      | padding.right  | 24        | space.xl                               |
| Label/Label                | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Label/Label                | fontSize       | 14        | label.medium.font size                 |
| Label/Label                | lineHeight     | 20        | label.medium.line height               |
| Label/Label                | letterSpacing  | 0         | label.medium.letter spacing            |

### Token changes by property

| Property | Value          | Layer                                            | Field          | Token                                   |
| -------- | -------------- | ------------------------------------------------ | -------------- | --------------------------------------- |
| State    | hover          | Menu Item                                        | fill[0]        | interactive.ghost.background.hover      |
| State    | selected       | Menu Item                                        | fill[0]        | interactive.ghost.background.selected   |
| State    | selected       | Menu Item/Leading Icon/Verified/Icon             | fill[0]        | foreground.primary                      |
| State    | selected       | Menu Item/Label/Label                            | fill[0]        | foreground.primary                      |
| State    | focus          | Menu Item                                        | fill[0]        | interactive.ghost.background.focused    |
| State    | focus          | Menu Item                                        | stroke[0]      | border.focus                            |
| State    | focus          | Menu Item                                        | strokeWeight   | stroke.thin                             |
| State    | selected focus | Menu Item                                        | fill[0]        | interactive.ghost.background.selected   |
| State    | selected focus | Menu Item                                        | stroke[0]      | border.focus                            |
| State    | selected focus | Menu Item                                        | strokeWeight   | stroke.thin                             |
| State    | disabled       | Menu Item                                        | fill[0]        | interactive.ghost.background.disabled   |
| State    | disabled       | Menu Item/Leading Icon/Verified/Icon             | fill[0]        | interactive.neutral.foreground.disabled |
| State    | disabled       | Menu Item/Label/Label                            | fill[0]        | interactive.neutral.foreground.disabled |
| Type     | checkbox       | Menu Item                                        | itemSpacing    | —                                       |
| Type     | checkbox       | Menu Item                                        | padding.left   | —                                       |
| Type     | checkbox       | Menu Item/Leading Icon                           | width          | —                                       |
| Type     | checkbox       | Menu Item/Leading Icon/Verified                  | width          | —                                       |
| Type     | checkbox       | Menu Item/Leading Icon/Verified                  | height         | —                                       |
| Type     | checkbox       | Menu Item/Leading Icon/Verified/Icon             | fill[0]        | —                                       |
| Type     | checkbox       | Menu Item/Leading Icon/Target                    | width          | control.target-min                      |
| Type     | checkbox       | Menu Item/Leading Icon/Target                    | height         | control.target-min                      |
| Type     | checkbox       | Menu Item/Leading Icon/Target/Box                | width          | control.icon-sm                         |
| Type     | checkbox       | Menu Item/Leading Icon/Target/Box                | height         | control.icon-sm                         |
| Type     | checkbox       | Menu Item/Leading Icon/Target/Box                | stroke[0]      | interactive.selection.border.default    |
| Type     | checkbox       | Menu Item/Leading Icon/Target/Box                | cornerRadius   | radius.xs                               |
| Type     | checkbox       | Menu Item/Leading Icon/Target/Box                | strokeWeight   | stroke.thick                            |
| Type     | radio          | Menu Item                                        | itemSpacing    | —                                       |
| Type     | radio          | Menu Item                                        | padding.left   | —                                       |
| Type     | radio          | Menu Item/Leading Icon                           | width          | —                                       |
| Type     | radio          | Menu Item/Leading Icon                           | cornerRadius   | radius.none                             |
| Type     | radio          | Menu Item/Leading Icon/Verified                  | width          | —                                       |
| Type     | radio          | Menu Item/Leading Icon/Verified                  | height         | —                                       |
| Type     | radio          | Menu Item/Leading Icon/Verified/Icon             | fill[0]        | —                                       |
| Type     | radio          | Menu Item/Leading Icon/Radio Button              | width          | control.target-min                      |
| Type     | radio          | Menu Item/Leading Icon/Radio Button              | height         | control.target-min                      |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | height         | control.icon-sm                         |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | stroke[0]      | interactive.selection.border.default    |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | cornerRadius   | radius.pill                             |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | strokeWeight   | stroke.thick                            |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | padding.left   | space.3xs                               |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | padding.right  | space.3xs                               |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | padding.top    | space.3xs                               |
| Type     | radio          | Menu Item/Leading Icon/Radio Button/Radio Button | padding.bottom | space.3xs                               |
| Type     | custom         | Menu Item/Leading Icon                           | width          | —                                       |
| Type     | custom         | Menu Item/Leading Icon/Verified                  | width          | —                                       |
| Type     | custom         | Menu Item/Leading Icon/Verified                  | height         | —                                       |
| Type     | custom         | Menu Item/Leading Icon/Verified/Icon             | fill[0]        | —                                       |
| Rounded  | true           | Menu Item                                        | cornerRadius   | radius.sm                               |

## Dropdown Menu

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2666-6863&m=dev

### Overview

The surface a dropdown opens onto, a floating panel holding a list of Menu Item rows. It brings its own menu surface and elevation, so it needs nothing behind it. Two built-in rows sit above a slot that takes the rest. Rounded sets the corner treatment and Compact tightens the inset for a menu with little room to spare. Place it through the Dropdown Template so its position relative to a trigger comes from a property rather than from nudging it by hand.

### Property Breakdown

| Property   | Type  | Default | Description                                                                                                                                                                   |
| ---------- | ----- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rounded    | false | true    | Square corners, for a panel sitting against surfaces and inputs that are also square. The rows inside square off with it.                                                     |
| Rounded    | true  | -       | Softened corners, for a panel that should read as a floating object rather than part of the surface beneath. The rows round with it, so panel and contents stay in agreement. |
| Compact    | false | true    | The default inset. Use it unless the menu has to fit a rail that cannot spare the room.                                                                                       |
| Compact    | true  | -       | Tightens the inset for a cramped rail. A long list then reads as one dense block.                                                                                             |
| More Items | true  | true    | Shows the slot below the two built-in rows, which is where the rest of the menu goes.                                                                                         |
| More Items | false | -       | Hides the slot along with everything placed in it, leaving only the two built-in rows. Fine for a deliberately short menu, but it will also hide content someone else added.  |

### States & Triggers

| State  | Trigger | Duration | What changes                                                                                                                                                                    |
| ------ | ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Static | —       | —        | The panel has no interaction states of its own. Hover, selection, focus and disabled all live on the Menu Item rows inside it, so the menu never changes appearance on its own. |

### Behavior & Motion Intent

| Type      | Description                                                                                                                                                                   |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Motion    | No transition is defined. Opening and closing is driven by the Dropdown Template's Open property, which is a variant switch rather than something that animates here.         |
| Elevation | The panel carries the Shadow/medium style, two stacked drop shadows. That is the only thing separating it from the surface beneath, and it does not change with any property. |
| Reflow    | Both axes hug their content, so the panel grows with the number and width of the rows placed in it. A long label widens the whole menu rather than wrapping inside a row.     |

### Content & Slot

| Property              | Type                   | Description                                                                                                                                                                                                                                                                                                   |
| --------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Slot Container        | slot, holds Menu Item  | Where the rest of the menu goes, below the two built-in rows. It takes two Menu Item instances by default. See the Menu Item Metadata frame. Figma only: the default variant stores its slot content separately from the other three, so content placed there does not carry when Rounded or Compact changes. |
| Built-in rows         | fixed nested instances | Two Menu Item instances above the slot, pinned to the menu's own Rounded value. Neither is a slot, so changing them means overriding the nested instance.                                                                                                                                                     |
| Leading icon on a row | exposed nested Icon    | Every Menu Item leaves its leading Icon exposed, so the glyph is reachable from the menu without detaching. See the Icon Metadata frame.                                                                                                                                                                      |
| Row count             | not constrained        | Nothing caps how many rows the slot holds. The panel neither scrolls nor limits its height, so a menu long enough to run past the viewport is a design decision rather than one the component prevents.                                                                                                       |

### Anatomy

1. **Panel** — The outer frame. Hugs its content on both axes and carries the menu surface, the radius and the elevation.
2. **Content** — The vertical stack inside the padding, holding the two built-in rows and then the slot.
3. **Slot Container** — The open region for additional Menu Item rows. More Items hides it as a whole, along with anything inside it.

### How to use

**Do:**

- Place the menu through the Dropdown Template so its position relative to a trigger comes from a property rather than manual nudging.
- Keep Rounded consistent with the surfaces around it. The rows inherit the choice, so the panel and its contents stay in agreement.

**Don't:**

- Don't fill the slot and then switch Rounded. Each Rounded variant holds that slot's content separately, so the content will not come with you.
- Don't add a background or shadow behind the menu. It already carries its own surface and elevation, and a second one reads as two stacked panels.

### Accessibility & Content Guidelines

- The panel is a container and announces nothing itself. The rows inside carry the meaning, so each needs a clear label.
- Elevation is the only thing separating the menu from the content behind it. Check Shadow/medium reads on the surfaces you open it over, because there is no border.
- The panel neither traps focus nor caps its own height. Both belong to the implementation.
- Rows are the interactive targets, not the panel. Keyboard movement between them has to be built in code, nothing here models it.

### Layout & Theming Intents

| Property  | Type              | Description                                                                                                                                                                                                       |
| --------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Size      | Hug on both axes  | 213×196px at the default density and 201×184px when Compact is true, growing with whatever is placed inside. There is no fixed width, so the longest row sets the panel width.                                    |
| Padding   | Fixed             | space/card on all four sides, dropping to space/xs when Compact is true.                                                                                                                                          |
| Gap       | Fixed             | space/2xs between rows, both in the built-in stack and inside the slot. The panel's own item spacing is space/3xs, or none when Compact is true, but it holds a single content frame so that spacing never shows. |
| Radius    | Fixed per Rounded | radius/none when Rounded is false, radius/element-md when true. The rows inside take radius/none and radius/sm respectively, a lighter step than the panel itself.                                                |
| Elevation | Fixed             | The Shadow/medium effect style, two stacked drop shadows. Applied to the panel only and unchanged by any property.                                                                                                |
| Colour    | Theming           | The panel is surface/menu and binds nothing else. Every other colour in the menu comes from the rows.                                                                                                             |

### Layer structure

- Dropdown Menu (COMPONENT)
  - Dropdown Menu/Content (FRAME)
    - Dropdown Menu/Content/Menu Item[1] (INSTANCE)
    - Dropdown Menu/Content/Menu Item[2] (INSTANCE)
    - Dropdown Menu/Content/Slot Container (SLOT)

### Dimensions (measured in Figma)

| Layer                                                               | Width | Height | Sizing (H / V) | Auto layout                 |
| ------------------------------------------------------------------- | ----- | ------ | -------------- | --------------------------- |
| Dropdown Menu                                                       | 213   | 196    | HUG / HUG      | VERTICAL, — / —             |
| Content                                                             | 189   | 172    | HUG / HUG      | VERTICAL, — / —             |
| Content/Menu Item[1]                                                | 189   | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER |
| Content/Menu Item[1]/Leading Icon                                   | 16    | 16     | FIXED / FIXED  | VERTICAL, — / —             |
| Content/Menu Item[1]/Leading Icon/Verified                          | 16    | 16     | FILL / FILL    | —                           |
| Content/Menu Item[1]/Leading Icon/Verified/Icon                     | 16    | 16     | —              | —                           |
| Content/Menu Item[1]/Label                                          | 141   | 20     | FILL / HUG     | HORIZONTAL, — / CENTER      |
| Content/Menu Item[1]/Label/Label (text: "Menu Item")                | 70    | 20     | HUG / HUG      | —                           |
| Content/Menu Item[2]                                                | 189   | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER |
| Content/Menu Item[2]/Leading Icon                                   | 16    | 16     | FIXED / FIXED  | VERTICAL, — / —             |
| Content/Menu Item[2]/Leading Icon/Verified                          | 16    | 16     | FILL / FILL    | —                           |
| Content/Menu Item[2]/Leading Icon/Verified/Icon                     | 16    | 16     | —              | —                           |
| Content/Menu Item[2]/Label                                          | 141   | 20     | FILL / HUG     | HORIZONTAL, — / CENTER      |
| Content/Menu Item[2]/Label/Label (text: "Menu Item")                | 70    | 20     | HUG / HUG      | —                           |
| Content/Slot Container                                              | 189   | 84     | FILL / HUG     | VERTICAL, — / —             |
| Content/Slot Container/Menu Item[1]                                 | 189   | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER |
| Content/Slot Container/Menu Item[1]/Leading Icon                    | 16    | 16     | FIXED / FIXED  | VERTICAL, — / —             |
| Content/Slot Container/Menu Item[1]/Leading Icon/Verified           | 16    | 16     | FILL / FILL    | —                           |
| Content/Slot Container/Menu Item[1]/Leading Icon/Verified/Icon      | 16    | 16     | —              | —                           |
| Content/Slot Container/Menu Item[1]/Label                           | 141   | 20     | FILL / HUG     | HORIZONTAL, — / CENTER      |
| Content/Slot Container/Menu Item[1]/Label/Label (text: "Menu Item") | 70    | 20     | HUG / HUG      | —                           |
| Content/Slot Container/Menu Item[2]                                 | 189   | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER |
| Content/Slot Container/Menu Item[2]/Leading Icon                    | 16    | 16     | FIXED / FIXED  | VERTICAL, — / —             |
| Content/Slot Container/Menu Item[2]/Leading Icon/Verified           | 16    | 16     | FILL / FILL    | —                           |
| Content/Slot Container/Menu Item[2]/Leading Icon/Verified/Icon      | 16    | 16     | —              | —                           |
| Content/Slot Container/Menu Item[2]/Label                           | 141   | 20     | FILL / HUG     | HORIZONTAL, — / CENTER      |
| Content/Slot Container/Menu Item[2]/Label/Label (text: "Menu Item") | 70    | 20     | HUG / HUG      | —                           |

### Resolved tokens (default variant: Rounded=false, Compact=false)

| Layer                                                          | Field          | Raw       | Token                                  |
| -------------------------------------------------------------- | -------------- | --------- | -------------------------------------- |
| Dropdown Menu                                                  | fill[0]        | #ffffff   | surface.overlay                        |
| Dropdown Menu                                                  | cornerRadius   | 0         | radius.none                            |
| Dropdown Menu                                                  | itemSpacing    | 2         | space.3xs                              |
| Dropdown Menu                                                  | padding.left   | 12        | space.card                             |
| Dropdown Menu                                                  | padding.right  | 12        | space.card                             |
| Dropdown Menu                                                  | padding.top    | 12        | space.card                             |
| Dropdown Menu                                                  | padding.bottom | 12        | space.card                             |
| Content                                                        | itemSpacing    | 4         | space.2xs                              |
| Content/Menu Item[1]                                           | height         | 40        | control.md                             |
| Content/Menu Item[1]                                           | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Content/Menu Item[1]                                           | cornerRadius   | 0         | radius.none                            |
| Content/Menu Item[1]                                           | itemSpacing    | 8         | space.sm                               |
| Content/Menu Item[1]                                           | padding.left   | 12        | space.md                               |
| Content/Menu Item[1]                                           | padding.right  | 12        | space.md                               |
| Content/Menu Item[1]                                           | padding.top    | 4         | space.2xs                              |
| Content/Menu Item[1]                                           | padding.bottom | 4         | space.2xs                              |
| Content/Menu Item[1]/Leading Icon                              | width          | 16        | control.icon-sm                        |
| Content/Menu Item[1]/Leading Icon/Verified                     | width          | 16        | control.icon-sm                        |
| Content/Menu Item[1]/Leading Icon/Verified                     | height         | 16        | control.icon-sm                        |
| Content/Menu Item[1]/Leading Icon/Verified/Icon                | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Menu Item[1]/Label                                     | padding.left   | 4         | space.2xs                              |
| Content/Menu Item[1]/Label                                     | padding.right  | 24        | space.xl                               |
| Content/Menu Item[1]/Label/Label                               | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Menu Item[1]/Label/Label                               | fontSize       | 14        | label.medium.font size                 |
| Content/Menu Item[1]/Label/Label                               | lineHeight     | 20        | label.medium.line height               |
| Content/Menu Item[1]/Label/Label                               | letterSpacing  | 0         | label.medium.letter spacing            |
| Content/Menu Item[2]                                           | height         | 40        | control.md                             |
| Content/Menu Item[2]                                           | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Content/Menu Item[2]                                           | cornerRadius   | 0         | radius.none                            |
| Content/Menu Item[2]                                           | itemSpacing    | 8         | space.sm                               |
| Content/Menu Item[2]                                           | padding.left   | 12        | space.md                               |
| Content/Menu Item[2]                                           | padding.right  | 12        | space.md                               |
| Content/Menu Item[2]                                           | padding.top    | 4         | space.2xs                              |
| Content/Menu Item[2]                                           | padding.bottom | 4         | space.2xs                              |
| Content/Menu Item[2]/Leading Icon                              | width          | 16        | control.icon-sm                        |
| Content/Menu Item[2]/Leading Icon/Verified                     | width          | 16        | control.icon-sm                        |
| Content/Menu Item[2]/Leading Icon/Verified                     | height         | 16        | control.icon-sm                        |
| Content/Menu Item[2]/Leading Icon/Verified/Icon                | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Menu Item[2]/Label                                     | padding.left   | 4         | space.2xs                              |
| Content/Menu Item[2]/Label                                     | padding.right  | 24        | space.xl                               |
| Content/Menu Item[2]/Label/Label                               | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Menu Item[2]/Label/Label                               | fontSize       | 14        | label.medium.font size                 |
| Content/Menu Item[2]/Label/Label                               | lineHeight     | 20        | label.medium.line height               |
| Content/Menu Item[2]/Label/Label                               | letterSpacing  | 0         | label.medium.letter spacing            |
| Content/Slot Container                                         | itemSpacing    | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[1]                            | height         | 40        | control.md                             |
| Content/Slot Container/Menu Item[1]                            | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Content/Slot Container/Menu Item[1]                            | cornerRadius   | 0         | radius.none                            |
| Content/Slot Container/Menu Item[1]                            | itemSpacing    | 8         | space.sm                               |
| Content/Slot Container/Menu Item[1]                            | padding.left   | 12        | space.md                               |
| Content/Slot Container/Menu Item[1]                            | padding.right  | 12        | space.md                               |
| Content/Slot Container/Menu Item[1]                            | padding.top    | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[1]                            | padding.bottom | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[1]/Leading Icon               | width          | 16        | control.icon-sm                        |
| Content/Slot Container/Menu Item[1]/Leading Icon/Verified      | width          | 16        | control.icon-sm                        |
| Content/Slot Container/Menu Item[1]/Leading Icon/Verified      | height         | 16        | control.icon-sm                        |
| Content/Slot Container/Menu Item[1]/Leading Icon/Verified/Icon | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Slot Container/Menu Item[1]/Label                      | padding.left   | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[1]/Label                      | padding.right  | 24        | space.xl                               |
| Content/Slot Container/Menu Item[1]/Label/Label                | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Slot Container/Menu Item[1]/Label/Label                | fontSize       | 14        | label.medium.font size                 |
| Content/Slot Container/Menu Item[1]/Label/Label                | lineHeight     | 20        | label.medium.line height               |
| Content/Slot Container/Menu Item[1]/Label/Label                | letterSpacing  | 0         | label.medium.letter spacing            |
| Content/Slot Container/Menu Item[2]                            | height         | 40        | control.md                             |
| Content/Slot Container/Menu Item[2]                            | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Content/Slot Container/Menu Item[2]                            | cornerRadius   | 0         | radius.none                            |
| Content/Slot Container/Menu Item[2]                            | itemSpacing    | 8         | space.sm                               |
| Content/Slot Container/Menu Item[2]                            | padding.left   | 12        | space.md                               |
| Content/Slot Container/Menu Item[2]                            | padding.right  | 12        | space.md                               |
| Content/Slot Container/Menu Item[2]                            | padding.top    | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[2]                            | padding.bottom | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[2]/Leading Icon               | width          | 16        | control.icon-sm                        |
| Content/Slot Container/Menu Item[2]/Leading Icon/Verified      | width          | 16        | control.icon-sm                        |
| Content/Slot Container/Menu Item[2]/Leading Icon/Verified      | height         | 16        | control.icon-sm                        |
| Content/Slot Container/Menu Item[2]/Leading Icon/Verified/Icon | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Slot Container/Menu Item[2]/Label                      | padding.left   | 4         | space.2xs                              |
| Content/Slot Container/Menu Item[2]/Label                      | padding.right  | 24        | space.xl                               |
| Content/Slot Container/Menu Item[2]/Label/Label                | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Content/Slot Container/Menu Item[2]/Label/Label                | fontSize       | 14        | label.medium.font size                 |
| Content/Slot Container/Menu Item[2]/Label/Label                | lineHeight     | 20        | label.medium.line height               |
| Content/Slot Container/Menu Item[2]/Label/Label                | letterSpacing  | 0         | label.medium.letter spacing            |

### Token changes by property

| Property | Value | Layer                                             | Field          | Token             |
| -------- | ----- | ------------------------------------------------- | -------------- | ----------------- |
| Rounded  | true  | Dropdown Menu                                     | cornerRadius   | radius.element-md |
| Rounded  | true  | Dropdown Menu/Content/Menu Item[1]                | cornerRadius   | radius.sm         |
| Rounded  | true  | Dropdown Menu/Content/Menu Item[2]                | cornerRadius   | radius.sm         |
| Rounded  | true  | Dropdown Menu/Content/Slot Container/Menu Item[1] | cornerRadius   | radius.sm         |
| Rounded  | true  | Dropdown Menu/Content/Slot Container/Menu Item[2] | cornerRadius   | radius.sm         |
| Compact  | true  | Dropdown Menu                                     | itemSpacing    | —                 |
| Compact  | true  | Dropdown Menu                                     | padding.left   | space.xs          |
| Compact  | true  | Dropdown Menu                                     | padding.right  | space.xs          |
| Compact  | true  | Dropdown Menu                                     | padding.top    | space.xs          |
| Compact  | true  | Dropdown Menu                                     | padding.bottom | space.xs          |

## Dropdown Template (documentation only)

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2364-5903&m=dev

### Overview

A pattern rather than a component, pairing a trigger with a Dropdown Menu and placing the menu relative to it. Open shows or hides the menu, Position picks which side it opens on and Align pins which edges line up. The menu is positioned absolutely and sits outside the template's bounds, so a layout only reserves the trigger's space. This is a condensed record, the panel and its rows are documented in their own frames.

### Property Breakdown

| Property          | Type          | Default | Description                                                                                                                                                               |
| ----------------- | ------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Open              | false         | true    | The resting state, trigger only. The menu is still present but hidden, so anything placed in it is kept.                                                                  |
| Open              | true          | -       | Reveals the menu. Only one closed variant is built, so Position and Align have no effect until Open is true.                                                              |
| Position          | bottom        | true    | Opens below the trigger. The default, and the right choice unless the trigger sits low in the viewport.                                                                   |
| Position          | top           | -       | Opens above the trigger, for a trigger near the bottom of the view.                                                                                                       |
| Position          | right         | -       | Opens to the trailing side, for a trigger in a narrow column or a side rail.                                                                                              |
| Position          | left          | -       | Opens to the leading side, for a trigger near the trailing edge of the view.                                                                                              |
| Align             | left          | true    | With Position bottom or top, lines the menu's leading edge up with the trigger's.                                                                                         |
| Align             | right         | -       | With Position bottom or top, lines the trailing edges up instead, for a trigger near the trailing edge.                                                                   |
| Align             | top           | -       | With Position left or right, lines the top edges up. It has no effect while Position is bottom or top.                                                                    |
| Align             | bottom        | -       | With Position left or right, lines the bottom edges up. It has no effect while Position is bottom or top.                                                                 |
| Trigger Component | instance swap | Button  | The control the menu opens from. Button and Icon Button are the suggested options, and the instance stays exposed so the trigger's own label and flavour remain editable. |

### Content & Slot

| Property          | Type                                         | Description                                                                                                                                                                     |
| ----------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Trigger Component | instance swap, prefers Button or Icon Button | The control the menu opens from. Swap it through the property rather than replacing the layer, and the instance stays exposed so the trigger's own properties remain reachable. |
| Dropdown Menu     | exposed nested instance                      | The panel itself, pinned to Rounded=true. Exposed, so its More Items toggle and its slot are reachable from the template. See the Dropdown Menu Metadata frame.                 |
| Menu content      | through the nested menu                      | Rows go into the menu's slot, not into the template. The template surfaces the Rounded=true slot, so anything placed here belongs to that variant of the menu.                  |

### Accessibility & Content Guidelines

- Open is a static variant, not a behaviour. Showing and hiding the menu, returning focus to the trigger and closing on escape all belong to the implementation.
- The menu sits outside the template's bounds, so nothing here stops it opening off-screen. Flipping Position near a viewport edge is the implementation's job.
- The trigger needs an accessible name and a state saying whether the menu is open. Neither is modelled here.
- Rows inside the menu are the interactive targets. Keyboard movement between them is not modelled by this pattern.

### Layout & Theming Intents

| Property           | Type                 | Description                                                                                                                                                                               |
| ------------------ | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bounds             | Hug the trigger only | 76×36px, the size of its trigger. The menu is absolutely positioned and sits outside those bounds, so a layout containing this pattern reserves no space for the open menu.               |
| Offset             | Fixed                | The menu clears the trigger by 8px on whichever side Position selects.                                                                                                                    |
| Alignment          | Fixed per Align      | Align pins opposite edges together. With Position bottom or top the menu's leading or trailing edge lines up with the trigger's, with Position left or right its top or bottom edge does. |
| Fill and elevation | None on the template | The template paints nothing of its own. The surface and the shadow both belong to the menu.                                                                                               |
