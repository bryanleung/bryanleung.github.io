import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,q as n}from"./iframe-BRODtIj7.js";import{n as r,t as i}from"./Button-CeW164Gk.js";var a,o,s,c,l;function u(){return(u=e((()=>{r(),t(),a={title:`Components/EmptyState`,component:n,args:{title:`No batches yet`,description:`Each batch is one count of one service. Start one after the offering is collected.`,icon:`i-lucide-hand-coins`,compact:!1},parameters:{docs:{description:{component:`What a list shows before anything is in it. Say what will show up here, and
offer the one action that fills it.`}}}},o={},s={render:e=>({components:{DkEmptyState:n,UButton:i},setup:()=>({args:e}),template:`
      <div class="dk-panel">
        <DkEmptyState v-bind="args">
          <template #actions><UButton label="New batch" icon="i-lucide-plus" /></template>
        </DkEmptyState>
      </div>`})},c={args:{compact:!0,title:`No matches`,description:`Try a different name or envelope number.`,icon:`i-lucide-search`},render:e=>({components:{DkEmptyState:n},setup:()=>({args:e}),template:`<div class="dk-panel max-w-md"><DkEmptyState v-bind="args" /></div>`})},l=[`Default`,`WithAction`,`Compact`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkEmptyState,
      UButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div class="dk-panel">
        <DkEmptyState v-bind="args">
          <template #actions><UButton label="New batch" icon="i-lucide-plus" /></template>
        </DkEmptyState>
      </div>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    compact: true,
    title: 'No matches',
    description: 'Try a different name or envelope number.',
    icon: 'i-lucide-search'
  },
  render: args => ({
    components: {
      DkEmptyState
    },
    setup: () => ({
      args
    }),
    template: \`<div class="dk-panel max-w-md"><DkEmptyState v-bind="args" /></div>\`
  })
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Compact,o as Default,s as WithAction,l as __namedExportsOrder,a as default};