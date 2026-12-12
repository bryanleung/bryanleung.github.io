import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,k as n,n as r}from"./iframe-BQau_e4s.js";import{Ft as i,Hn as a}from"./Icon-McKZ7wQ-.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{i(),r(),o={title:`Components/Stat`,component:t,args:{label:`Average per session`,value:`12.1`,sub:`children · 7 sessions`,size:`md`,as:`div`},argTypes:{size:{control:`inline-radio`,options:[`md`,`sm`]},as:{control:`inline-radio`,options:[`div`,`button`]}},render:e=>({components:{DkStat:t},setup:()=>({args:e}),template:`<div class="max-w-60"><DkStat v-bind="args" /></div>`}),parameters:{docs:{description:{component:`One number and what it means. Use it for a report's KPI tiles and for the
summary strip at the top of a phone screen. The value is mono with tabular
numbers, so a row of tiles lines up.

When there's more behind a number, pass \`as="button"\` and open a
DkDetailDialog with the rest. \`size="sm"\` is for three across on a phone.`}}}},s={},c={render:()=>({components:{DkStat:t},template:`
      <div class="@container/app">
        <div class="grid grid-cols-4 gap-3 @max-phone/app:grid-cols-2 @max-phone/app:gap-2">
          <DkStat label="Average per session" value="12.1" sub="children · 7 sessions" />
          <DkStat label="Roster attendance" value="77%" sub="of 15 children on the roster" />
          <DkStat label="Walk-ins" value="4" sub="visits from children not on the roster" />
          <DkStat label="Average stay" value="2h 28m" sub="check-in to check-out" />
        </div>
      </div>`})},l={globals:{viewport:{value:`phone`,isRotated:!1}},render:()=>({components:{DkStat:t,DkDetailDialog:n},setup:()=>({open:a(!1)}),template:`
      <div class="grid grid-cols-3 gap-2">
        <DkStat as="button" size="sm" value="13" sub="Latest session" aria-label="Latest session: 13" @click="open = true" />
        <DkStat as="button" size="sm" value="12.5" sub="4-session avg" aria-label="4-session average: 12.5" @click="open = true" />
        <DkStat as="button" size="sm" value="1" sub="Walk-ins, quarter" aria-label="Walk-ins this quarter: 1" @click="open = true" />
        <DkDetailDialog v-model:open="open" title="4-session average" subtitle="Children per session">
          <p class="type-body text-dk-text-2">12.5 children came to each of the last 4 sessions on average.</p>
        </DkDetailDialog>
      </div>`})},u={args:{label:`Usual check-in`,value:`—`,sub:`no check-ins in this range`}},d=[`Default`,`KpiRow`,`PhoneStrip`,`NoValue`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkStat
    },
    template: \`
      <div class="@container/app">
        <div class="grid grid-cols-4 gap-3 @max-phone/app:grid-cols-2 @max-phone/app:gap-2">
          <DkStat label="Average per session" value="12.1" sub="children · 7 sessions" />
          <DkStat label="Roster attendance" value="77%" sub="of 15 children on the roster" />
          <DkStat label="Walk-ins" value="4" sub="visits from children not on the roster" />
          <DkStat label="Average stay" value="2h 28m" sub="check-in to check-out" />
        </div>
      </div>\`
  })
}`,...c.parameters?.docs?.source},description:{story:`Attendance reports on desktop: four across. Two across on a phone.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  render: () => ({
    components: {
      DkStat,
      DkDetailDialog
    },
    setup: () => ({
      open: ref(false)
    }),
    template: \`
      <div class="grid grid-cols-3 gap-2">
        <DkStat as="button" size="sm" value="13" sub="Latest session" aria-label="Latest session: 13" @click="open = true" />
        <DkStat as="button" size="sm" value="12.5" sub="4-session avg" aria-label="4-session average: 12.5" @click="open = true" />
        <DkStat as="button" size="sm" value="1" sub="Walk-ins, quarter" aria-label="Walk-ins this quarter: 1" @click="open = true" />
        <DkDetailDialog v-model:open="open" title="4-session average" subtitle="Children per session">
          <p class="type-body text-dk-text-2">12.5 children came to each of the last 4 sessions on average.</p>
        </DkDetailDialog>
      </div>\`
  })
}`,...l.parameters?.docs?.source},description:{story:`The summary strip at the top of Attendance on a phone. Each tile opens the detail behind it.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Usual check-in',
    value: '—',
    sub: 'no check-ins in this range'
  }
}`,...u.parameters?.docs?.source},description:{story:`A number we don't have yet: an em dash in the value, and why in the sub line.`,...u.parameters?.docs?.description}}}})))()}f();export{s as Default,c as KpiRow,u as NoValue,l as PhoneStrip,d as __namedExportsOrder,o as default};