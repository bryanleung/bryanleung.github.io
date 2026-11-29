import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,o as n}from"./blocks-Bb2X-itJ.js";import{s as r}from"./chunk-W22LQPXL-Dvhj1T79.js";import{i,r as a}from"./react-8OPoRgPO.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t,{title:`Foundations/Icons and motion`}),`
`,(0,c.jsx)(n.h1,{id:`icons`,children:`Icons`}),`
`,(0,c.jsxs)(n.p,{children:[`We use Lucide line icons, 16 or 20px on a 24 grid, with a 1.4 to 1.75 stroke, round caps and joins, and `,(0,c.jsx)(n.code,{children:`currentColor`}),`. Admin draws them in `,(0,c.jsx)(n.code,{children:`muted`}),` or `,(0,c.jsx)(n.code,{children:`text-2`}),`. The giving app draws them in `,(0,c.jsx)(n.code,{children:`text-strong`}),`.`]}),`
`,(0,c.jsxs)(n.p,{children:[`In code they go through Nuxt UI: `,(0,c.jsx)(n.code,{children:`<UIcon name="i-lucide-hand-coins" />`}),`, or the `,(0,c.jsx)(n.code,{children:`icon`}),` prop on UButton and UInput. The `,(0,c.jsx)(n.code,{children:`@iconify-json/lucide`}),` package is installed so icons bundle at build time.`]}),`
`,(0,c.jsxs)(n.p,{children:[`Icons go next to labels, not instead of them. An icon-only button needs an `,(0,c.jsx)(n.code,{children:`aria-label`}),`.`]}),`
`,(0,c.jsxs)(n.p,{children:[`The arch (a rounded top with `,(0,c.jsx)(n.code,{children:`radius-lg`}),` bottom corners) is the only shape motif, and it belongs to the giving app: fund icons, campaign photos and the thank-you halo. Skip the crosses, doves and stained-glass clip art. Those belong in each church's own logo.`]}),`
`,(0,c.jsx)(n.p,{children:`There's no custom icon set or church logo yet. The sidebar's logo slot is still a dashed placeholder.`}),`
`,(0,c.jsx)(n.h1,{id:`motion`,children:`Motion`}),`
`,(0,c.jsx)(n.p,{children:`Keep it small and quick:`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Chips and toggles: 120ms, ease-out.`}),`
`,(0,c.jsx)(n.li,{children:`Bottom sheet: 260ms in, 200ms out, on cubic-bezier(.2,.8,.2,1).`}),`
`,(0,c.jsx)(n.li,{children:`Amount digits: 160ms with a 4px rise when the number changes.`}),`
`,(0,c.jsx)(n.li,{children:`Thank-you halo: a 600ms fade with an 8px rise, once.`}),`
`,(0,c.jsx)(n.li,{children:`Progress fill: 800ms, ease-in-out.`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[`The Nuxt UI overrides use `,(0,c.jsx)(n.code,{children:`duration-120 ease-out`}),` for buttons, inputs and table rows. Only show the spinner (`,(0,c.jsx)(n.code,{children:`.dk-spin`}),`, or a button's `,(0,c.jsx)(n.code,{children:`loading`}),` prop) while something is actually syncing. No bounce, spring or confetti. When someone has reduced motion turned on, everything changes instantly. The dk-* classes already turn off their own transitions and the spinner in that case.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),n()})))()}l();export{s as default};