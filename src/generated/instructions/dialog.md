# Dialog

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2526-316&m=dev

## Dialog

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2896-877&m=dev

### Overview

A modal message that interrupts the current task until the user responds or dismisses it. A header carries the message's flavour and title, a body holds the message itself, and an optional footer offers one to three action buttons or two custom slots. Turning showFooter off removes the footer, leaving an informational dialog with nothing to decide.

### Property Breakdown

| Property   | Type    | Default | Description                                                                                                                                                           |
| ---------- | ------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Flavour    | default | true    | The dialog's neutral baseline, with no severity implied. Use it for confirmations and other messages that are not warning the user about anything.                    |
| Flavour    | error   | -       | The header icon switches to the error glyph. Use it only when the message reports something that failed or blocks the user from continuing, not for a milder warning. |
| Flavour    | info    | -       | The header icon switches to the info glyph. Use it for a message the user should read but that needs no decision or urgency attached to it.                           |
| Flavour    | success | -       | The header icon switches to the success glyph. Use it to confirm that an action already completed, not to ask the user to confirm one.                                |
| Flavour    | warning | -       | The header icon switches to the warning glyph. Use it when the user can still proceed but should be made aware of a consequence first.                                |
| Shape      | round   | true    | Matches the surrounding surface and its other rounded controls. Also sets the shape of every button in the footer, the two cannot be mixed within one dialog.         |
| Shape      | sharp   | -       | Matches a square surface. Carries through to the footer’s action buttons as well.                                                                                     |
| showFooter | true    | true    | Shows the footer and its action buttons.                                                                                                                              |
| showFooter | false   | -       | Removes the footer entirely, the dialog hugs to the header and body alone. Use it only for a message with nothing for the user to decide.                             |

### Behavior & Motion Intent

| Type   | Description                                                                                                  |
| ------ | ------------------------------------------------------------------------------------------------------------ |
| Motion | No transition is defined for the dialog's own header, body or footer arrangement across any of its variants. |

### Content & Slot

| Property | Type                   | Description                                                                                                                                                                                                                                                                                                           |
| -------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header   | Dialog Header instance | Fixed to a single Header instance in every variant, holding a leading icon, the title and a close icon. Both the icon and the close icon are always shown, Dialog does not expose either as a property. The leading icon's glyph changes with Flavour, set directly by Dialog rather than through an exposed binding. |
| Body     | Any content            | Holds whatever content the message needs to show, with no fixed type or structure of its own in this file.                                                                                                                                                                                                            |
| Footer   | Dialog Footer instance | Fixed to a single Footer instance, hidden entirely when showFooter is off. Every variant uses the same three button layout, a Tertiary action on one side and a Secondary and Primary pair on the other. Which layout shows is fixed by Dialog, not an exposed property.                                              |

### Anatomy

1. **Header** — A single Dialog Header instance, fixed in every variant. Holds the leading icon, the title and the close icon.
2. **Body** — An open content area with no fixed structure of its own in this file.
3. **Footer** — A single Dialog Footer instance, hidden entirely when showFooter is off.
4. **Outer padding** — 12px on every side of the dialog itself, independent of each section’s own padding.

### How to use

**Do:**

- Keep the footer to one clear action when only one response is needed. The Actions preset for one button exists for exactly this case.
- Turn showFooter off only for a message the user reads with nothing to decide. The footer is removed entirely, not replaced with an empty bar.

**Don't:**

- Don't rely on Flavour to recolour anything beyond the header icon. Every value binds that icon to the same colour token, so the body and the footer's buttons need their own styling if the message calls for it.
- Don't use the custom Actions value for a plain one, two or three button footer. The fixed presets already set each button's role and position, the custom slots exist for content that does not fit them.

### Accessibility & Content Guidelines

- The dialog's own header, body and footer carry no keyboard or focus behaviour beyond what the close icon and the footer's buttons already define on their own. Nothing in this file marks how the dialog traps focus or returns it when it closes, so that behaviour needs confirming outside Figma.

### Layout & Theming Intents

| Property               | Type                         | Description                                                                                                                                                                     |
| ---------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Width                  | Tentative                    | 480px is a tentative max-width. In code the width follows the page width up to it, and each project can set its own max-width.                                                  |
| Height                 | Hug                          | Hugs the stack of header, body and footer with no gap between them. Shrinks by the footer’s own height, 64px, when showFooter is off.                                           |
| Padding                | Fixed                        | 12px on every side of the dialog itself. The header, body and footer sit flush against each other inside it.                                                                    |
| Header padding and gap | Fixed                        | 12px on every side, 8px between the leading icon, title and close icon.                                                                                                         |
| Body padding           | Fixed                        | 12px on three sides and 24px at the bottom, wider than the others to keep the footer’s buttons clear of the last line of content.                                               |
| Footer                 | Inherit width, fixed padding | Never holds it’s own width and fills the dialog rather than hugging, with 12px padding on every side. Its content is pushed to the two opposite ends rather than spaced evenly. |
| Radius                 | Fixed per Shape              | 0 for sharp, 6px for round. Chosen per dialog rather than inherited, and it sets the corner radius of every button in the footer as well.                                       |
| Header icon colour     | Fixed                        | Every Flavour value binds the leading icon to the same foreground/primary token. Flavour changes which glyph shows, never its colour.                                           |

### Layer structure

- Dialog (COMPONENT)
  - Dialog/_Dialog Header (INSTANCE)
  - Dialog/Dialog Body (SLOT)
  - Dialog/_Dialog Footer (INSTANCE)

### Dimensions (measured in Figma)

| Layer                                                                                                                    | Width | Height | Sizing (H / V) | Auto layout                        |
| ------------------------------------------------------------------------------------------------------------------------ | ----- | ------ | -------------- | ---------------------------------- |
| Dialog                                                                                                                   | 480   | 222    | FIXED / HUG    | VERTICAL, — / —                    |
| _Dialog Header                                                                                                           | 454   | 48     | FILL / HUG     | HORIZONTAL, — / CENTER             |
| _Dialog Header/Title                                                                                                     | 402   | 24     | FILL / HUG     | HORIZONTAL, — / CENTER             |
| _Dialog Header/Title/Block                                                                                               | 24    | 24     | FIXED / FIXED  | —                                  |
| _Dialog Header/Title/Block/Icon                                                                                          | 24    | 24     | —              | —                                  |
| _Dialog Header/Title/Dialog Title                                                                                        | 104   | 24     | HUG / HUG      | —                                  |
| _Dialog Header/Icon                                                                                                      | 20    | 20     | FIXED / FIXED  | VERTICAL, — / —                    |
| _Dialog Header/Icon/Close                                                                                                | 20    | 20     | FILL / FILL    | —                                  |
| _Dialog Header/Icon/Close/Icon                                                                                           | 20    | 20     | —              | —                                  |
| Dialog Body                                                                                                              | 454   | 84     | FILL / HUG     | VERTICAL, CENTER / CENTER          |
| Dialog Body/Content                                                                                                      | 430   | 48     | FILL / HUG     | VERTICAL, — / —                    |
| Dialog Body/Content/Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. | 432   | 48     | FIXED / HUG    | —                                  |
| _Dialog Footer                                                                                                           | 454   | 64     | FILL / HUG     | HORIZONTAL, SPACE_BETWEEN / CENTER |
| _Dialog Footer/Tertiary                                                                                                  | 90    | 40     | HUG / FIXED    | HORIZONTAL, CENTER / CENTER        |
| _Dialog Footer/Tertiary/Label                                                                                            | 66    | 24     | HUG / HUG      | HORIZONTAL, CENTER / CENTER        |
| _Dialog Footer/Tertiary/Label/Label                                                                                      | 50    | 24     | HUG / HUG      | —                                  |
| _Dialog Footer/Right Button Group                                                                                        | 188   | 40     | HUG / HUG      | HORIZONTAL, — / CENTER             |
| _Dialog Footer/Right Button Group/Secondary                                                                              | 90    | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER        |
| _Dialog Footer/Right Button Group/Secondary/Label                                                                        | 66    | 24     | HUG / HUG      | HORIZONTAL, CENTER / CENTER        |
| _Dialog Footer/Right Button Group/Secondary/Label/Label                                                                  | 50    | 24     | HUG / HUG      | —                                  |
| _Dialog Footer/Right Button Group/Primary                                                                                | 90    | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER        |
| _Dialog Footer/Right Button Group/Primary/Label                                                                          | 66    | 24     | HUG / HUG      | HORIZONTAL, CENTER / CENTER        |
| _Dialog Footer/Right Button Group/Primary/Label/Label                                                                    | 50    | 24     | HUG / HUG      | —                                  |

### Resolved tokens (default variant: Flavour=default, Shape=round)

| Layer                                                                                                                    | Field          | Raw       | Token                                  |
| ------------------------------------------------------------------------------------------------------------------------ | -------------- | --------- | -------------------------------------- |
| Dialog                                                                                                                   | fill[0]        | #ffffff   | surface.overlay                        |
| Dialog                                                                                                                   | stroke[0]      | #ced2db   | border.default                         |
| Dialog                                                                                                                   | cornerRadius   | 6         | radius.element-md                      |
| Dialog                                                                                                                   | strokeWeight   | 1         | stroke.thin                            |
| Dialog                                                                                                                   | padding.left   | 12        | space.md                               |
| Dialog                                                                                                                   | padding.right  | 12        | space.md                               |
| Dialog                                                                                                                   | padding.top    | 12        | space.md                               |
| Dialog                                                                                                                   | padding.bottom | 12        | space.md                               |
| _Dialog Header                                                                                                           | height         | 48        | control.lg                             |
| _Dialog Header                                                                                                           | cornerRadius   | 0         | radius.none                            |
| _Dialog Header                                                                                                           | itemSpacing    | 8         | space.sm                               |
| _Dialog Header                                                                                                           | padding.left   | 12        | space.md                               |
| _Dialog Header                                                                                                           | padding.right  | 12        | space.md                               |
| _Dialog Header                                                                                                           | padding.top    | 12        | space.md                               |
| _Dialog Header                                                                                                           | padding.bottom | 12        | space.md                               |
| _Dialog Header/Title                                                                                                     | itemSpacing    | 8         | space.sm                               |
| _Dialog Header/Title/Block/Icon                                                                                          | fill[0]        | #0c0d0e   | foreground.primary                     |
| _Dialog Header/Title/Dialog Title                                                                                        | fill[0]        | #0c0d0e   | foreground.primary                     |
| _Dialog Header/Title/Dialog Title                                                                                        | fontSize       | 20        | title.large.font size                  |
| _Dialog Header/Title/Dialog Title                                                                                        | lineHeight     | 24        | title.large.line height                |
| _Dialog Header/Title/Dialog Title                                                                                        | letterSpacing  | 0         | title.large.letter spacing             |
| _Dialog Header/Icon                                                                                                      | width          | 20        | control.icon-md                        |
| _Dialog Header/Icon/Close                                                                                                | height         | 20        | control.icon-md                        |
| _Dialog Header/Icon/Close/Icon                                                                                           | fill[0]        | #0c0d0e   | foreground.primary                     |
| Dialog Body                                                                                                              | cornerRadius   | 0         | radius.none                            |
| Dialog Body                                                                                                              | padding.left   | 12        | space.md                               |
| Dialog Body                                                                                                              | padding.right  | 12        | space.md                               |
| Dialog Body                                                                                                              | padding.top    | 12        | space.md                               |
| Dialog Body                                                                                                              | padding.bottom | 24        | space.section                          |
| Dialog Body/Content/Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. | fill[0]        | #0c0d0e   | foreground.primary                     |
| Dialog Body/Content/Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. | fontSize       | 16        | body.medium.font size                  |
| Dialog Body/Content/Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. | lineHeight     | 24        | body.medium.line height                |
| Dialog Body/Content/Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore. | letterSpacing  | 0         | body.medium.letter spacing             |
| _Dialog Footer                                                                                                           | padding.left   | 12        | space.md                               |
| _Dialog Footer                                                                                                           | padding.right  | 12        | space.md                               |
| _Dialog Footer                                                                                                           | padding.top    | 12        | space.md                               |
| _Dialog Footer                                                                                                           | padding.bottom | 12        | space.md                               |
| _Dialog Footer/Tertiary                                                                                                  | height         | 40        | control.md                             |
| _Dialog Footer/Tertiary                                                                                                  | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| _Dialog Footer/Tertiary                                                                                                  | stroke[0]      | #1f69ff   | interactive.ghost.border.default       |
| _Dialog Footer/Tertiary                                                                                                  | cornerRadius   | 4         | radius.element-sm                      |
| _Dialog Footer/Tertiary                                                                                                  | strokeWeight   | 0         | stroke.base                            |
| _Dialog Footer/Tertiary                                                                                                  | padding.left   | 12        | space.md                               |
| _Dialog Footer/Tertiary                                                                                                  | padding.right  | 12        | space.md                               |
| _Dialog Footer/Tertiary                                                                                                  | padding.top    | 4         | space.2xs                              |
| _Dialog Footer/Tertiary                                                                                                  | padding.bottom | 4         | space.2xs                              |
| _Dialog Footer/Tertiary/Label                                                                                            | padding.left   | 8         | space.sm                               |
| _Dialog Footer/Tertiary/Label                                                                                            | padding.right  | 8         | space.sm                               |
| _Dialog Footer/Tertiary/Label/Label                                                                                      | fill[0]        | #0e53e5   | interactive.ghost.foreground.default   |
| _Dialog Footer/Tertiary/Label/Label                                                                                      | fontSize       | 16        | label.large.font size                  |
| _Dialog Footer/Tertiary/Label/Label                                                                                      | lineHeight     | 24        | label.large.line height                |
| _Dialog Footer/Tertiary/Label/Label                                                                                      | letterSpacing  | 0         | label.large.letter spacing             |
| _Dialog Footer/Right Button Group                                                                                        | itemSpacing    | 8         | space.sm                               |
| _Dialog Footer/Right Button Group/Secondary                                                                              | height         | 40        | control.md                             |
| _Dialog Footer/Right Button Group/Secondary                                                                              | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| _Dialog Footer/Right Button Group/Secondary                                                                              | stroke[0]      | #ced2db   | interactive.neutral.border.default     |
| _Dialog Footer/Right Button Group/Secondary                                                                              | cornerRadius   | 4         | radius.element-sm                      |
| _Dialog Footer/Right Button Group/Secondary                                                                              | strokeWeight   | 1         | stroke.thin                            |
| _Dialog Footer/Right Button Group/Secondary                                                                              | padding.left   | 12        | space.md                               |
| _Dialog Footer/Right Button Group/Secondary                                                                              | padding.right  | 12        | space.md                               |
| _Dialog Footer/Right Button Group/Secondary                                                                              | padding.top    | 4         | space.2xs                              |
| _Dialog Footer/Right Button Group/Secondary                                                                              | padding.bottom | 4         | space.2xs                              |
| _Dialog Footer/Right Button Group/Secondary/Label                                                                        | padding.left   | 8         | space.sm                               |
| _Dialog Footer/Right Button Group/Secondary/Label                                                                        | padding.right  | 8         | space.sm                               |
| _Dialog Footer/Right Button Group/Secondary/Label/Label                                                                  | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| _Dialog Footer/Right Button Group/Secondary/Label/Label                                                                  | fontSize       | 16        | label.large.font size                  |
| _Dialog Footer/Right Button Group/Secondary/Label/Label                                                                  | lineHeight     | 24        | label.large.line height                |
| _Dialog Footer/Right Button Group/Secondary/Label/Label                                                                  | letterSpacing  | 0         | label.large.letter spacing             |
| _Dialog Footer/Right Button Group/Primary                                                                                | height         | 40        | control.md                             |
| _Dialog Footer/Right Button Group/Primary                                                                                | fill[0]        | #1f69ff   | interactive.primary.background.default |
| _Dialog Footer/Right Button Group/Primary                                                                                | stroke[0]      | #1f69ff   | interactive.primary.border.default     |
| _Dialog Footer/Right Button Group/Primary                                                                                | cornerRadius   | 4         | radius.element-sm                      |
| _Dialog Footer/Right Button Group/Primary                                                                                | strokeWeight   | 0         | stroke.base                            |
| _Dialog Footer/Right Button Group/Primary                                                                                | padding.left   | 12        | space.md                               |
| _Dialog Footer/Right Button Group/Primary                                                                                | padding.right  | 12        | space.md                               |
| _Dialog Footer/Right Button Group/Primary                                                                                | padding.top    | 4         | space.2xs                              |
| _Dialog Footer/Right Button Group/Primary                                                                                | padding.bottom | 4         | space.2xs                              |
| _Dialog Footer/Right Button Group/Primary/Label                                                                          | padding.left   | 8         | space.sm                               |
| _Dialog Footer/Right Button Group/Primary/Label                                                                          | padding.right  | 8         | space.sm                               |
| _Dialog Footer/Right Button Group/Primary/Label/Label                                                                    | fill[0]        | #ffffff   | interactive.primary.foreground.default |
| _Dialog Footer/Right Button Group/Primary/Label/Label                                                                    | fontSize       | 16        | label.large.font size                  |
| _Dialog Footer/Right Button Group/Primary/Label/Label                                                                    | lineHeight     | 24        | label.large.line height                |
| _Dialog Footer/Right Button Group/Primary/Label/Label                                                                    | letterSpacing  | 0         | label.large.letter spacing             |

### Token changes by property

| Property | Value   | Layer                                              | Field        | Token              |
| -------- | ------- | -------------------------------------------------- | ------------ | ------------------ |
| Flavour  | error   | Dialog/_Dialog Header/Title/Block/Icon             | fill[0]      | —                  |
| Flavour  | error   | Dialog/_Dialog Header/Title/Error/Icon             | fill[0]      | foreground.primary |
| Flavour  | info    | Dialog/_Dialog Header/Title/Block/Icon             | fill[0]      | —                  |
| Flavour  | info    | Dialog/_Dialog Header/Title/Info/Icon              | fill[0]      | foreground.primary |
| Flavour  | success | Dialog/_Dialog Header/Title/Block/Icon             | fill[0]      | —                  |
| Flavour  | success | Dialog/_Dialog Header/Title/Verified/Icon          | fill[0]      | foreground.primary |
| Flavour  | warning | Dialog/_Dialog Header/Title/Block/Icon             | fill[0]      | —                  |
| Flavour  | warning | Dialog/_Dialog Header/Title/Warning/Icon           | fill[0]      | foreground.primary |
| Shape    | sharp   | Dialog                                             | cornerRadius | radius.none        |
| Shape    | sharp   | Dialog/_Dialog Footer/Tertiary                     | cornerRadius | radius.none        |
| Shape    | sharp   | Dialog/_Dialog Footer/Right Button Group/Secondary | cornerRadius | radius.none        |
| Shape    | sharp   | Dialog/_Dialog Footer/Right Button Group/Primary   | cornerRadius | radius.none        |

## _Dialog Header

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2644-3298&m=dev

### Layer structure

- _Dialog Header (COMPONENT)
  - _Dialog Header/Title (FRAME)
    - _Dialog Header/Title/Block (INSTANCE)
    - _Dialog Header/Title/Dialog Title (TEXT)
  - _Dialog Header/Icon (INSTANCE, icon: close)

### Dimensions (measured in Figma)

| Layer              | Width | Height | Sizing (H / V) | Auto layout            |
| ------------------ | ----- | ------ | -------------- | ---------------------- |
| _Dialog Header     | 456   | 48     | FIXED / HUG    | HORIZONTAL, — / CENTER |
| Title              | 404   | 24     | FILL / HUG     | HORIZONTAL, — / CENTER |
| Title/Block        | 24    | 24     | FIXED / FIXED  | —                      |
| Title/Block/Icon   | 24    | 24     | —              | —                      |
| Title/Dialog Title | 104   | 24     | HUG / HUG      | —                      |
| Icon               | 20    | 20     | FIXED / FIXED  | VERTICAL, — / —        |
| Icon/Close         | 20    | 20     | FILL / FILL    | —                      |
| Icon/Close/Icon    | 20    | 20     | —              | —                      |

### Resolved tokens (default variant: _Dialog Header)

| Layer              | Field          | Raw     | Token                      |
| ------------------ | -------------- | ------- | -------------------------- |
| _Dialog Header     | height         | 48      | control.lg                 |
| _Dialog Header     | cornerRadius   | 0       | radius.none                |
| _Dialog Header     | itemSpacing    | 8       | space.sm                   |
| _Dialog Header     | padding.left   | 12      | space.md                   |
| _Dialog Header     | padding.right  | 12      | space.md                   |
| _Dialog Header     | padding.top    | 12      | space.md                   |
| _Dialog Header     | padding.bottom | 12      | space.md                   |
| Title              | itemSpacing    | 8       | space.sm                   |
| Title/Block/Icon   | fill[0]        | #0c0d0e | foreground.primary         |
| Title/Dialog Title | fill[0]        | #0c0d0e | foreground.primary         |
| Title/Dialog Title | fontSize       | 20      | title.large.font size      |
| Title/Dialog Title | lineHeight     | 24      | title.large.line height    |
| Title/Dialog Title | letterSpacing  | 0       | title.large.letter spacing |
| Icon               | width          | 20      | control.icon-md            |
| Icon/Close         | height         | 20      | control.icon-md            |
| Icon/Close/Icon    | fill[0]        | #0c0d0e | foreground.primary         |

## _Dialog Footer

Source: https://www.figma.com/design/hvRmnZZOZrmTW0wf8hbrt5/The-Zebra-Design-System?node-id=2644-3185&m=dev

### Layer structure

- _Dialog Footer (COMPONENT)
  - _Dialog Footer/Tertiary (INSTANCE)
  - _Dialog Footer/Right Button Group (FRAME)
    - _Dialog Footer/Right Button Group/Secondary (INSTANCE)
    - _Dialog Footer/Right Button Group/Primary (INSTANCE)
  - _Dialog Footer/Secondary (INSTANCE)
  - _Dialog Footer/Primary (INSTANCE)
  - _Dialog Footer/Left Action (SLOT)
  - _Dialog Footer/Right Action (SLOT)

### Dimensions (measured in Figma)

| Layer                                    | Width | Height | Sizing (H / V) | Auto layout                        |
| ---------------------------------------- | ----- | ------ | -------------- | ---------------------------------- |
| _Dialog Footer                           | 480   | 64     | FIXED / HUG    | HORIZONTAL, SPACE_BETWEEN / CENTER |
| Tertiary                                 | 90    | 40     | HUG / FIXED    | HORIZONTAL, CENTER / CENTER        |
| Tertiary/Label                           | 66    | 24     | HUG / HUG      | HORIZONTAL, CENTER / CENTER        |
| Tertiary/Label/Label                     | 50    | 24     | HUG / HUG      | —                                  |
| Right Button Group                       | 188   | 40     | HUG / HUG      | HORIZONTAL, — / CENTER             |
| Right Button Group/Secondary             | 90    | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER        |
| Right Button Group/Secondary/Label       | 66    | 24     | HUG / HUG      | HORIZONTAL, CENTER / CENTER        |
| Right Button Group/Secondary/Label/Label | 50    | 24     | HUG / HUG      | —                                  |
| Right Button Group/Primary               | 90    | 40     | FIXED / FIXED  | HORIZONTAL, CENTER / CENTER        |
| Right Button Group/Primary/Label         | 66    | 24     | HUG / HUG      | HORIZONTAL, CENTER / CENTER        |
| Right Button Group/Primary/Label/Label   | 50    | 24     | HUG / HUG      | —                                  |

### Resolved tokens (default variant: Actions=3)

| Layer                                    | Field          | Raw       | Token                                  |
| ---------------------------------------- | -------------- | --------- | -------------------------------------- |
| _Dialog Footer                           | padding.left   | 12        | space.md                               |
| _Dialog Footer                           | padding.right  | 12        | space.md                               |
| _Dialog Footer                           | padding.top    | 12        | space.md                               |
| _Dialog Footer                           | padding.bottom | 12        | space.md                               |
| Tertiary                                 | height         | 40        | control.md                             |
| Tertiary                                 | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Tertiary                                 | stroke[0]      | #1f69ff   | interactive.ghost.border.default       |
| Tertiary                                 | cornerRadius   | 4         | radius.element-sm                      |
| Tertiary                                 | strokeWeight   | 0         | stroke.base                            |
| Tertiary                                 | padding.left   | 12        | space.md                               |
| Tertiary                                 | padding.right  | 12        | space.md                               |
| Tertiary                                 | padding.top    | 4         | space.2xs                              |
| Tertiary                                 | padding.bottom | 4         | space.2xs                              |
| Tertiary/Label                           | padding.left   | 8         | space.sm                               |
| Tertiary/Label                           | padding.right  | 8         | space.sm                               |
| Tertiary/Label/Label                     | fill[0]        | #0e53e5   | interactive.ghost.foreground.default   |
| Tertiary/Label/Label                     | fontSize       | 16        | label.large.font size                  |
| Tertiary/Label/Label                     | lineHeight     | 24        | label.large.line height                |
| Tertiary/Label/Label                     | letterSpacing  | 0         | label.large.letter spacing             |
| Right Button Group                       | itemSpacing    | 8         | space.sm                               |
| Right Button Group/Secondary             | height         | 40        | control.md                             |
| Right Button Group/Secondary             | fill[0]        | #0c0d0e00 | interactive.ghost.background.default   |
| Right Button Group/Secondary             | stroke[0]      | #ced2db   | interactive.neutral.border.default     |
| Right Button Group/Secondary             | cornerRadius   | 4         | radius.element-sm                      |
| Right Button Group/Secondary             | strokeWeight   | 1         | stroke.thin                            |
| Right Button Group/Secondary             | padding.left   | 12        | space.md                               |
| Right Button Group/Secondary             | padding.right  | 12        | space.md                               |
| Right Button Group/Secondary             | padding.top    | 4         | space.2xs                              |
| Right Button Group/Secondary             | padding.bottom | 4         | space.2xs                              |
| Right Button Group/Secondary/Label       | padding.left   | 8         | space.sm                               |
| Right Button Group/Secondary/Label       | padding.right  | 8         | space.sm                               |
| Right Button Group/Secondary/Label/Label | fill[0]        | #0c0d0e   | interactive.neutral.foreground.default |
| Right Button Group/Secondary/Label/Label | fontSize       | 16        | label.large.font size                  |
| Right Button Group/Secondary/Label/Label | lineHeight     | 24        | label.large.line height                |
| Right Button Group/Secondary/Label/Label | letterSpacing  | 0         | label.large.letter spacing             |
| Right Button Group/Primary               | height         | 40        | control.md                             |
| Right Button Group/Primary               | fill[0]        | #1f69ff   | interactive.primary.background.default |
| Right Button Group/Primary               | stroke[0]      | #1f69ff   | interactive.primary.border.default     |
| Right Button Group/Primary               | cornerRadius   | 4         | radius.element-sm                      |
| Right Button Group/Primary               | strokeWeight   | 0         | stroke.base                            |
| Right Button Group/Primary               | padding.left   | 12        | space.md                               |
| Right Button Group/Primary               | padding.right  | 12        | space.md                               |
| Right Button Group/Primary               | padding.top    | 4         | space.2xs                              |
| Right Button Group/Primary               | padding.bottom | 4         | space.2xs                              |
| Right Button Group/Primary/Label         | padding.left   | 8         | space.sm                               |
| Right Button Group/Primary/Label         | padding.right  | 8         | space.sm                               |
| Right Button Group/Primary/Label/Label   | fill[0]        | #ffffff   | interactive.primary.foreground.default |
| Right Button Group/Primary/Label/Label   | fontSize       | 16        | label.large.font size                  |
| Right Button Group/Primary/Label/Label   | lineHeight     | 24        | label.large.line height                |
| Right Button Group/Primary/Label/Label   | letterSpacing  | 0         | label.large.letter spacing             |

### Token changes by property

| Property | Value  | Layer                                                   | Field          | Token                                  |
| -------- | ------ | ------------------------------------------------------- | -------------- | -------------------------------------- |
| Actions  | 2      | _Dialog Footer                                          | cornerRadius   | radius.none                            |
| Actions  | 2      | _Dialog Footer                                          | itemSpacing    | space.sm                               |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | height         | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | fill[0]        | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | stroke[0]      | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | cornerRadius   | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | strokeWeight   | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | padding.left   | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | padding.right  | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | padding.top    | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary                                 | padding.bottom | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary/Label                           | padding.left   | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary/Label                           | padding.right  | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary/Label/Label                     | fill[0]        | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary/Label/Label                     | fontSize       | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary/Label/Label                     | lineHeight     | —                                      |
| Actions  | 2      | _Dialog Footer/Tertiary/Label/Label                     | letterSpacing  | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group                       | itemSpacing    | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | height         | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | fill[0]        | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | stroke[0]      | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | cornerRadius   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | strokeWeight   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | padding.left   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | padding.right  | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | padding.top    | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary             | padding.bottom | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary/Label       | padding.left   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary/Label       | padding.right  | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary/Label/Label | fill[0]        | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary/Label/Label | fontSize       | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary/Label/Label | lineHeight     | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Secondary/Label/Label | letterSpacing  | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | height         | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | fill[0]        | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | stroke[0]      | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | cornerRadius   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | strokeWeight   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | padding.left   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | padding.right  | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | padding.top    | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary               | padding.bottom | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary/Label         | padding.left   | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary/Label         | padding.right  | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary/Label/Label   | fill[0]        | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary/Label/Label   | fontSize       | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary/Label/Label   | lineHeight     | —                                      |
| Actions  | 2      | _Dialog Footer/Right Button Group/Primary/Label/Label   | letterSpacing  | —                                      |
| Actions  | 2      | _Dialog Footer/Secondary                                | height         | control.md                             |
| Actions  | 2      | _Dialog Footer/Secondary                                | fill[0]        | interactive.ghost.background.default   |
| Actions  | 2      | _Dialog Footer/Secondary                                | stroke[0]      | interactive.neutral.border.default     |
| Actions  | 2      | _Dialog Footer/Secondary                                | cornerRadius   | radius.element-sm                      |
| Actions  | 2      | _Dialog Footer/Secondary                                | strokeWeight   | stroke.thin                            |
| Actions  | 2      | _Dialog Footer/Secondary                                | padding.left   | space.md                               |
| Actions  | 2      | _Dialog Footer/Secondary                                | padding.right  | space.md                               |
| Actions  | 2      | _Dialog Footer/Secondary                                | padding.top    | space.2xs                              |
| Actions  | 2      | _Dialog Footer/Secondary                                | padding.bottom | space.2xs                              |
| Actions  | 2      | _Dialog Footer/Secondary/Label                          | padding.left   | space.sm                               |
| Actions  | 2      | _Dialog Footer/Secondary/Label                          | padding.right  | space.sm                               |
| Actions  | 2      | _Dialog Footer/Secondary/Label/Label                    | fill[0]        | interactive.neutral.foreground.default |
| Actions  | 2      | _Dialog Footer/Secondary/Label/Label                    | fontSize       | label.large.font size                  |
| Actions  | 2      | _Dialog Footer/Secondary/Label/Label                    | lineHeight     | label.large.line height                |
| Actions  | 2      | _Dialog Footer/Secondary/Label/Label                    | letterSpacing  | label.large.letter spacing             |
| Actions  | 2      | _Dialog Footer/Primary                                  | height         | control.md                             |
| Actions  | 2      | _Dialog Footer/Primary                                  | fill[0]        | interactive.primary.background.default |
| Actions  | 2      | _Dialog Footer/Primary                                  | stroke[0]      | interactive.primary.border.default     |
| Actions  | 2      | _Dialog Footer/Primary                                  | cornerRadius   | radius.element-sm                      |
| Actions  | 2      | _Dialog Footer/Primary                                  | strokeWeight   | stroke.base                            |
| Actions  | 2      | _Dialog Footer/Primary                                  | padding.left   | space.md                               |
| Actions  | 2      | _Dialog Footer/Primary                                  | padding.right  | space.md                               |
| Actions  | 2      | _Dialog Footer/Primary                                  | padding.top    | space.2xs                              |
| Actions  | 2      | _Dialog Footer/Primary                                  | padding.bottom | space.2xs                              |
| Actions  | 2      | _Dialog Footer/Primary/Label                            | padding.left   | space.sm                               |
| Actions  | 2      | _Dialog Footer/Primary/Label                            | padding.right  | space.sm                               |
| Actions  | 2      | _Dialog Footer/Primary/Label/Label                      | fill[0]        | interactive.primary.foreground.default |
| Actions  | 2      | _Dialog Footer/Primary/Label/Label                      | fontSize       | label.large.font size                  |
| Actions  | 2      | _Dialog Footer/Primary/Label/Label                      | lineHeight     | label.large.line height                |
| Actions  | 2      | _Dialog Footer/Primary/Label/Label                      | letterSpacing  | label.large.letter spacing             |
| Actions  | 1      | _Dialog Footer                                          | cornerRadius   | radius.none                            |
| Actions  | 1      | _Dialog Footer                                          | itemSpacing    | space.sm                               |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | height         | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | fill[0]        | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | stroke[0]      | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | cornerRadius   | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | strokeWeight   | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | padding.left   | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | padding.right  | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | padding.top    | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary                                 | padding.bottom | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary/Label                           | padding.left   | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary/Label                           | padding.right  | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary/Label/Label                     | fill[0]        | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary/Label/Label                     | fontSize       | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary/Label/Label                     | lineHeight     | —                                      |
| Actions  | 1      | _Dialog Footer/Tertiary/Label/Label                     | letterSpacing  | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group                       | itemSpacing    | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | height         | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | fill[0]        | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | stroke[0]      | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | cornerRadius   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | strokeWeight   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | padding.left   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | padding.right  | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | padding.top    | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary             | padding.bottom | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary/Label       | padding.left   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary/Label       | padding.right  | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary/Label/Label | fill[0]        | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary/Label/Label | fontSize       | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary/Label/Label | lineHeight     | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Secondary/Label/Label | letterSpacing  | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | height         | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | fill[0]        | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | stroke[0]      | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | cornerRadius   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | strokeWeight   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | padding.left   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | padding.right  | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | padding.top    | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary               | padding.bottom | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary/Label         | padding.left   | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary/Label         | padding.right  | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary/Label/Label   | fill[0]        | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary/Label/Label   | fontSize       | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary/Label/Label   | lineHeight     | —                                      |
| Actions  | 1      | _Dialog Footer/Right Button Group/Primary/Label/Label   | letterSpacing  | —                                      |
| Actions  | 1      | _Dialog Footer/Primary                                  | height         | control.md                             |
| Actions  | 1      | _Dialog Footer/Primary                                  | fill[0]        | interactive.primary.background.default |
| Actions  | 1      | _Dialog Footer/Primary                                  | stroke[0]      | interactive.primary.border.default     |
| Actions  | 1      | _Dialog Footer/Primary                                  | cornerRadius   | radius.element-sm                      |
| Actions  | 1      | _Dialog Footer/Primary                                  | strokeWeight   | stroke.base                            |
| Actions  | 1      | _Dialog Footer/Primary                                  | padding.left   | space.md                               |
| Actions  | 1      | _Dialog Footer/Primary                                  | padding.right  | space.md                               |
| Actions  | 1      | _Dialog Footer/Primary                                  | padding.top    | space.2xs                              |
| Actions  | 1      | _Dialog Footer/Primary                                  | padding.bottom | space.2xs                              |
| Actions  | 1      | _Dialog Footer/Primary/Label                            | padding.left   | space.sm                               |
| Actions  | 1      | _Dialog Footer/Primary/Label                            | padding.right  | space.sm                               |
| Actions  | 1      | _Dialog Footer/Primary/Label/Label                      | fill[0]        | interactive.primary.foreground.default |
| Actions  | 1      | _Dialog Footer/Primary/Label/Label                      | fontSize       | label.large.font size                  |
| Actions  | 1      | _Dialog Footer/Primary/Label/Label                      | lineHeight     | label.large.line height                |
| Actions  | 1      | _Dialog Footer/Primary/Label/Label                      | letterSpacing  | label.large.letter spacing             |
| Actions  | custom | _Dialog Footer                                          | cornerRadius   | radius.none                            |
| Actions  | custom | _Dialog Footer/Tertiary                                 | height         | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | fill[0]        | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | stroke[0]      | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | cornerRadius   | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | strokeWeight   | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | padding.left   | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | padding.right  | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | padding.top    | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary                                 | padding.bottom | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary/Label                           | padding.left   | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary/Label                           | padding.right  | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary/Label/Label                     | fill[0]        | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary/Label/Label                     | fontSize       | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary/Label/Label                     | lineHeight     | —                                      |
| Actions  | custom | _Dialog Footer/Tertiary/Label/Label                     | letterSpacing  | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group                       | itemSpacing    | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | height         | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | fill[0]        | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | stroke[0]      | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | cornerRadius   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | strokeWeight   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | padding.left   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | padding.right  | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | padding.top    | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary             | padding.bottom | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary/Label       | padding.left   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary/Label       | padding.right  | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary/Label/Label | fill[0]        | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary/Label/Label | fontSize       | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary/Label/Label | lineHeight     | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Secondary/Label/Label | letterSpacing  | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | height         | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | fill[0]        | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | stroke[0]      | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | cornerRadius   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | strokeWeight   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | padding.left   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | padding.right  | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | padding.top    | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary               | padding.bottom | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary/Label         | padding.left   | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary/Label         | padding.right  | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary/Label/Label   | fill[0]        | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary/Label/Label   | fontSize       | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary/Label/Label   | lineHeight     | —                                      |
| Actions  | custom | _Dialog Footer/Right Button Group/Primary/Label/Label   | letterSpacing  | —                                      |
| Actions  | custom | _Dialog Footer/Left Action                              | itemSpacing    | space.sm                               |
| Actions  | custom | _Dialog Footer/Right Action                             | itemSpacing    | space.sm                               |
