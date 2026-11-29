import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,o as n}from"./blocks-Bb2X-itJ.js";import{s as r}from"./chunk-W22LQPXL-Dvhj1T79.js";import{i,r as a}from"./react-8OPoRgPO.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t,{title:`Foundations/Introduction`}),`
`,(0,c.jsx)(n.h1,{id:`dusk`,children:`Dusk`}),`
`,(0,c.jsx)(n.p,{children:`Dusk is the design system for GGCRC's church software. Two products sit on one set of tokens:`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Admin is the ChMs back office, where staff and volunteers count offering batches, look up members, take attendance and change settings. It's dense, desktop-first and built for people who use it every Sunday.`}),`
`,(0,c.jsx)(n.li,{children:`Giving is the app members use to give. It's calm and phone-first. It uses the same colors as Admin, but with softer corners, Peach, the Newsreader serif and the arch shape.`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[`Admin is the default. For a giving-app screen, add `,(0,c.jsx)(n.code,{children:`data-product="giving"`}),` to its root, or flip the Product switch in the toolbar.`]}),`
`,(0,c.jsxs)(n.p,{children:[`This Storybook is the code version of the Dusk v1.3 design system artifact. Tokens come from one file, `,(0,c.jsx)(n.code,{children:`packages/tokens/src/dusk.tokens.json`}),`, and the components run on Vue 3 and Nuxt UI v4.`]}),`
`,(0,c.jsx)(n.h2,{id:`using-the-toolbar`,children:`Using the toolbar`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Theme switches light and dark for every story. The token pages always show both themes side by side.`}),`
`,(0,c.jsx)(n.li,{children:`Locale switches between EN and 中文. Status words, nav labels and table chrome translate. Bilingual labels always show both.`}),`
`,(0,c.jsx)(n.li,{children:`Product switches between Admin and Giving corners.`}),`
`,(0,c.jsx)(n.li,{children:`Viewport has three sizes: Phone 390, Tablet 834 and Desktop 1440. The app shell and table change shape at bp-tablet (1100) and bp-phone (640).`}),`
`,(0,c.jsx)(n.li,{children:`The Accessibility panel runs axe on whatever story is open.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`principles`,children:`Principles`}),`
`,(0,c.jsx)(n.p,{children:`When nothing else covers your case, go through these in order:`}),`
`,(0,c.jsxs)(n.ol,{children:[`
`,(0,c.jsx)(n.li,{children:`Steady. People are handling money here. Every screen should say what's about to happen, for how much, and how to undo it.`}),`
`,(0,c.jsx)(n.li,{children:`Reverent. Giving is worship, not a checkout. No countdowns, confetti or sales talk, in either product.`}),`
`,(0,c.jsx)(n.li,{children:`Clear. One decision per screen, and only one filled primary button per view.`}),`
`,(0,c.jsx)(n.li,{children:`Bilingual. English and Traditional Chinese get equal weight. Size every label for its longest Chinese string, not the English one.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`voice`,children:`Voice`}),`
`,(0,c.jsx)(n.p,{children:`This is about the words inside the product: buttons, errors, banners.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Write from the person's side. "Give $50", "Post batch", "Create a login". Never "Submit", "Donate!" or "Transaction".`}),`
`,(0,c.jsx)(n.li,{children:`Our words are gift, give, offering, fund, batch, member and household. Stay away from donation, purchase, customer and subscription. They make a church feel like a store.`}),`
`,(0,c.jsx)(n.li,{children:`An error says what happened and what to do next: "Your bank declined this card. Try another card or contact your bank." No "Oops!".`}),`
`,(0,c.jsx)(n.li,{children:`Success is quiet and specific: "Batch posted. $4,210.00 to 3 funds."`}),`
`,(0,c.jsx)(n.li,{children:`Sentence case everywhere, buttons and headings included. No emoji.`}),`
`,(0,c.jsx)(n.li,{children:`A recurring gift gets paused, not cancelled, unless the person actually asks to stop it.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`using-dusk-in-an-app`,children:`Using Dusk in an app`}),`
`,(0,c.jsxs)(n.p,{children:[`The repo is a pnpm monorepo. `,(0,c.jsx)(n.code,{children:`@dusk/tokens`}),` builds the CSS and TS from the DTCG file, and `,(0,c.jsx)(n.code,{children:`@dusk/ui`}),` holds the Nuxt UI config, the styles and the components Nuxt UI doesn't have.`]}),`
`,(0,c.jsxs)(n.ol,{children:[`
`,(0,c.jsxs)(n.li,{children:[`Add `,(0,c.jsx)(n.code,{children:`@dusk/ui`}),`, `,(0,c.jsx)(n.code,{children:`@nuxt/ui`}),`, `,(0,c.jsx)(n.code,{children:`tailwindcss`}),` and `,(0,c.jsx)(n.code,{children:`vue`}),` to the app.`]}),`
`,(0,c.jsxs)(n.li,{children:[`In `,(0,c.jsx)(n.code,{children:`vite.config.ts`}),`, use `,(0,c.jsx)(n.code,{children:`ui(duskNuxtUi)`}),` from `,(0,c.jsx)(n.code,{children:`@nuxt/ui/vite`}),` and `,(0,c.jsx)(n.code,{children:`@dusk/ui/nuxt-ui`}),`. That sets primary to dusk, secondary to peach and neutral to stone, loads the slot overrides for button, input, form field, select, date input, calendar, dropdown menu, popover, tabs, modal, toast, alert, badge, table, checkbox, checkbox group and progress, and bundles the icon set.`]}),`
`,(0,c.jsxs)(n.li,{children:[`In the app's main CSS, `,(0,c.jsx)(n.code,{children:`@import "@dusk/ui/style.css";`}),`. Wrap the app in `,(0,c.jsx)(n.code,{children:`<UApp :toaster="{ position: 'bottom-center' }">`}),` so toasts land where Dusk puts them.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Put `,(0,c.jsx)(n.code,{children:`data-theme="light"`}),` or `,(0,c.jsx)(n.code,{children:`data-theme="dark"`}),` on the root, plus the `,(0,c.jsx)(n.code,{children:`dark`}),` class for dark, since Nuxt UI's `,(0,c.jsx)(n.code,{children:`dark:`}),` variant reads it.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Style with Nuxt UI components, the `,(0,c.jsx)(n.code,{children:`Dk*`}),` components, `,(0,c.jsx)(n.code,{children:`dk-*`}),` role utilities like `,(0,c.jsx)(n.code,{children:`bg-dk-panel`}),` or `,(0,c.jsx)(n.code,{children:`text-dk-muted`}),`, and `,(0,c.jsx)(n.code,{children:`var(--role-token)`}),`. Stylelint blocks raw hex values outside the tokens package.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Text that's only for screen readers uses `,(0,c.jsx)(n.code,{children:`dk-vh`}),` in plain markup and canvas artboards, or Tailwind's `,(0,c.jsx)(n.code,{children:`sr-only`}),` in Vue. They do the same thing. DkSidebar's tablet labels and DkCheckRow's hidden "Include" already use `,(0,c.jsx)(n.code,{children:`sr-only`}),`. Never hide that text with `,(0,c.jsx)(n.code,{children:`display: none`}),` or `,(0,c.jsx)(n.code,{children:`hidden`}),`, which hides it from screen readers too.`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[`Changing a token means editing `,(0,c.jsx)(n.code,{children:`dusk.tokens.json`}),` and running `,(0,c.jsx)(n.code,{children:`pnpm tokens`}),`. `,(0,c.jsx)(n.code,{children:`pnpm tokens:test`}),` checks the built `,(0,c.jsx)(n.code,{children:`tokens.css`}),` against the artifact's copy line by line.`]}),`
`,(0,c.jsx)(n.h2,{id:`known-gaps`,children:`Known gaps`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.code,{children:`field-line`}),` is only 1.6:1 against `,(0,c.jsx)(n.code,{children:`panel`}),` and `,(0,c.jsx)(n.code,{children:`field`}),`, well under the 3:1 WCAG target for control borders. It's kept because that's what the shipped screens use. Focus is still easy to see, but borders at rest are faint, and it's worth fixing.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.code,{children:`disabled`}),` text is under 4.5:1 on purpose, so never use it for anything someone needs to read.`]}),`
`,(0,c.jsxs)(n.li,{children:[`No icon set or church logo has been uploaded yet. Icons here are Lucide through Nuxt UI's `,(0,c.jsx)(n.code,{children:`UIcon`}),`, and the logo slot is a dashed placeholder.`]}),`
`,(0,c.jsx)(n.li,{children:`The phone tab bar shows the first five nav items. There's no "More" menu yet.`}),`
`,(0,c.jsx)(n.li,{children:`There are no Dk components for the giving app's own screens yet (amount picker, thank-you halo, arch fund icons). The tokens and the Giving corners are ready for them.`}),`
`,(0,c.jsxs)(n.li,{children:[`Checkbox borders use `,(0,c.jsx)(n.code,{children:`muted`}),`, not `,(0,c.jsx)(n.code,{children:`field-line`}),`, because of the gap above. Don't switch them back.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.code,{children:`shadow-pop`}),` and `,(0,c.jsx)(n.code,{children:`shadow-dialog`}),` have no dark values, so they barely show on the dark background. Nothing relies on them for meaning, and the action bar has no shadow at all.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Select, dropdown menu, popover and the date picker aren't in the artifact. Their styles here are built from its tokens: fields copy `,(0,c.jsx)(n.code,{children:`dk-input`}),`, menus use `,(0,c.jsx)(n.code,{children:`shadow-pop`}),` and `,(0,c.jsx)(n.code,{children:`raise`}),`, and selection is Night, never blue. Worth a design pass and a page in the artifact.`]}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`changelog`,children:`Changelog`}),`
`,(0,c.jsxs)(n.p,{children:[`v1.3.1 in code, Nov 2026. Synced to Dusk v1.3.1. Underline tabs are 44px (UTabs `,(0,c.jsx)(n.code,{children:`h-control-md`}),`) and `,(0,c.jsx)(n.code,{children:`dk-tab`}),` no longer underlines on hover. Added `,(0,c.jsx)(n.code,{children:`dk-vh`}),`, the stacked status row (`,(0,c.jsx)(n.code,{children:`dk-summary-row--stack`}),`, used by `,(0,c.jsx)(n.code,{children:`DkSummaryRow`}),` when its default slot has content) and `,(0,c.jsx)(n.code,{children:`dk-actionbar--dock`}),`.`]}),`
`,(0,c.jsxs)(n.p,{children:[`v1.3 in code, Nov 2026. Synced to the Dusk v1.3 artifact for the Export data screen. Added checkbox (UCheckbox and UCheckboxGroup themed to `,(0,c.jsx)(n.code,{children:`dk-check`}),`, plus `,(0,c.jsx)(n.code,{children:`DkCheckRow`}),` for rows that toggle as a whole, with a locked state), progress (UProgress themed to `,(0,c.jsx)(n.code,{children:`dk-progress`}),`), and the summary list (`,(0,c.jsx)(n.code,{children:`DkSummaryList`}),` and `,(0,c.jsx)(n.code,{children:`DkSummaryRow`}),`, with view, select, file and status variants). `,(0,c.jsx)(n.code,{children:`DkStatusBadge`}),` gained export job, file and not-included statuses in both languages. Added the `,(0,c.jsx)(n.code,{children:`dk-actionbar`}),` and `,(0,c.jsx)(n.code,{children:`dk-tabs--scroll`}),` helpers and the file icons.`]}),`
`,(0,c.jsxs)(n.p,{children:[`v1.2.1 in code, Nov 2026. Added dialog (UModal plus `,(0,c.jsx)(n.code,{children:`DkConfirmDialog`}),`), underline tabs and the segmented control (UTabs), select and searchable select, dropdown menu, popover, and a date picker (`,(0,c.jsx)(n.code,{children:`DkDatePicker`}),` on UInputDate and UCalendar). Added the icon set page, with its list in `,(0,c.jsx)(n.code,{children:`packages/ui/src/icons.ts`}),` and bundled at build time. Added toast (UToast on the inverse surface), banner (`,(0,c.jsx)(n.code,{children:`DkBanner`}),` on UAlert, with an icon per tone) and chip (`,(0,c.jsx)(n.code,{children:`DkChip`}),`). Every component class in the artifact's `,(0,c.jsx)(n.code,{children:`bundle.css`}),` now has a Vue counterpart.`]}),`
`,(0,c.jsxs)(n.p,{children:[`v1.2 in code, Nov 2026. First code release. Tokens moved to DTCG and build with Style Dictionary. Nuxt UI v4 themed to match the artifact's `,(0,c.jsx)(n.code,{children:`bundle.css`}),`, plus nine Vue components: AppShell, Sidebar, PageHeader, DataTable, StatusBadge, CurrencyInput, BilingualLabel, SettingsSection and EmptyState.`]}),`
`,(0,c.jsxs)(n.p,{children:[`v1.2, Nov 2026. Dusk went from a theme to a design system, with the Admin layer pulled out of the ChMs screens. `,(0,c.jsx)(n.code,{children:`err`}),` became #B3432B and `,(0,c.jsx)(n.code,{children:`ok`}),` became #2E7D57 to match what shipped, mono became JetBrains Mono, and the Admin control radius became 10.`]}),`
`,(0,c.jsx)(n.p,{children:`v1.1, Sep 2026. The Dusk palette (muted indigo and peach on warm stone) replaced Nave.`})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),n()})))()}l();export{s as default};