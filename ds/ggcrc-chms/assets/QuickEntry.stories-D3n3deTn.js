import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{T as t,n}from"./iframe-DKGUVrA1.js";import{Ft as r,Hn as i}from"./Icon-McKZ7wQ-.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),n(),a={title:`Components/QuickEntry`,component:t,args:{label:`Next offering`,placeholder:`e.g. grace chen 100 general 75 missions 25`,canRecord:!0},render:e=>({components:{DkQuickEntry:t},setup:()=>({args:e,text:i(`grace chen 100 chk 1047 missions`)}),template:`<div class="max-w-3xl"><DkQuickEntry v-bind="args" v-model="text">
      <template #giver><span class="text-[20px] font-semibold text-dk-text-strong">Grace Chen <span class="font-mono text-xs font-normal text-dk-muted">#0412</span></span></template>
      <template #amount><span class="font-mono text-[20px] font-medium text-dk-text-strong">$100.00</span><span class="text-[13px] text-dk-muted">Check 1047</span></template>
      <template #funds><span class="text-[20px] font-medium text-dk-text-strong">Missions</span></template>
    </DkQuickEntry></div>`}),parameters:{docs:{description:{component:`One line of typing that becomes a record, from batch entry (SplitInline on
the ChMs canvas). The page reads the line and fills the three cells. Pass
choices when a name could be several people, or nobody.`}}}},o={},s={args:{canRecord:!1,choices:[{label:`Grace Chen · 0412`},{label:`Grace Liu · 0356`}]},render:e=>({components:{DkQuickEntry:t},setup:()=>({args:e,text:i(`grace 50`),picked:i(0)}),template:`<div class="max-w-3xl"><DkQuickEntry v-bind="args" v-model="text" v-model:picked="picked">
      <template #giver><span class="text-[20px] font-semibold text-dk-err">2 members match "grace"</span></template>
      <template #amount><span class="font-mono text-[20px] font-medium text-dk-text-strong">$50.00</span><span class="text-[13px] text-dk-muted">Cash</span></template>
      <template #funds><span class="text-[20px] text-dk-muted">General Fund</span></template>
    </DkQuickEntry></div>`})},c={args:{canRecord:!1},render:e=>({components:{DkQuickEntry:t},setup:()=>({args:e,text:i(``)}),template:`<div class="max-w-3xl"><DkQuickEntry v-bind="args" v-model="text">
      <template #giver><span class="text-[20px] text-dk-muted">Type a name or member ID</span></template>
      <template #amount><span class="font-mono text-[20px] font-medium text-dk-muted">$0.00</span><span class="text-[13px] text-dk-muted">Cash</span></template>
      <template #funds><span class="text-[20px] text-dk-muted">General Fund</span></template>
    </DkQuickEntry></div>`})},l=[`Ready`,`SeveralMatches`,`Empty`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    canRecord: false,
    choices: [{
      label: 'Grace Chen · 0412'
    }, {
      label: 'Grace Liu · 0356'
    }]
  },
  render: args => ({
    components: {
      DkQuickEntry
    },
    setup: () => ({
      args,
      text: ref('grace 50'),
      picked: ref(0)
    }),
    template: \`<div class="max-w-3xl"><DkQuickEntry v-bind="args" v-model="text" v-model:picked="picked">
      <template #giver><span class="text-[20px] font-semibold text-dk-err">2 members match "grace"</span></template>
      <template #amount><span class="font-mono text-[20px] font-medium text-dk-text-strong">$50.00</span><span class="text-[13px] text-dk-muted">Cash</span></template>
      <template #funds><span class="text-[20px] text-dk-muted">General Fund</span></template>
    </DkQuickEntry></div>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    canRecord: false
  },
  render: args => ({
    components: {
      DkQuickEntry
    },
    setup: () => ({
      args,
      text: ref('')
    }),
    template: \`<div class="max-w-3xl"><DkQuickEntry v-bind="args" v-model="text">
      <template #giver><span class="text-[20px] text-dk-muted">Type a name or member ID</span></template>
      <template #amount><span class="font-mono text-[20px] font-medium text-dk-muted">$0.00</span><span class="text-[13px] text-dk-muted">Cash</span></template>
      <template #funds><span class="text-[20px] text-dk-muted">General Fund</span></template>
    </DkQuickEntry></div>\`
  })
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Empty,o as Ready,s as SeveralMatches,l as __namedExportsOrder,a as default};