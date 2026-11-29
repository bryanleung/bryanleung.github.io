import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,s as n}from"./iframe-BlLs_pRU.js";import{Ot as r,Sn as i}from"./useFormField-CJzVlh8D.js";import{n as a,t as o}from"./FormField-nv1pfBoL.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{r(),a(),t(),s={title:`Components/CurrencyInput`,component:n,args:{size:`md`,disabled:!1,invalid:!1,ariaLabel:`Amount`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}},render:e=>({components:{DkCurrencyInput:n},setup:()=>({args:e,value:i(null)}),template:`
      <div class="flex max-w-xs flex-col gap-2">
        <DkCurrencyInput v-bind="args" v-model="value" />
        <p class="type-caption text-dk-muted">v-model: <span class="dk-num">{{ value === null ? 'null' : value }}</span></p>
      </div>`}),parameters:{docs:{description:{component:`Money in JetBrains Mono tabular figures with a "$" in front. It opens the
decimal keypad on phones and formats to "1,250.00" when you leave the
field. v-model is a number in dollars, or null when empty.`}}}},c={},l={render:e=>({components:{DkCurrencyInput:n},setup:()=>({args:e,value:i(1250)}),template:`<div class="max-w-xs"><DkCurrencyInput v-bind="args" v-model="value" /></div>`})},u={render:()=>({components:{DkCurrencyInput:n,UFormField:o},setup:()=>({value:i(4210)}),template:`
      <div class="max-w-xs">
        <UFormField label="Counted total" help="What the counters wrote on the batch slip.">
          <DkCurrencyInput v-model="value" />
        </UFormField>
      </div>`})},d={render:()=>({components:{DkCurrencyInput:n,UFormField:o},setup:()=>({value:i(25e3)}),template:`
      <div class="max-w-xs">
        <UFormField label="Gift amount" error="Gifts over $10,000.00 need a second counter. Ask a deacon to approve it.">
          <DkCurrencyInput v-model="value" :max="10000" />
        </UFormField>
      </div>`})},f={args:{disabled:!0}},p={args:{size:`lg`}},m=[`Empty`,`Filled`,`InAField`,`OverLimit`,`Disabled`,`Large`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkCurrencyInput
    },
    setup: () => ({
      args,
      value: ref<number | null>(1250)
    }),
    template: \`<div class="max-w-xs"><DkCurrencyInput v-bind="args" v-model="value" /></div>\`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkCurrencyInput,
      UFormField
    },
    setup: () => ({
      value: ref<number | null>(4210)
    }),
    template: \`
      <div class="max-w-xs">
        <UFormField label="Counted total" help="What the counters wrote on the batch slip.">
          <DkCurrencyInput v-model="value" />
        </UFormField>
      </div>\`
  })
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkCurrencyInput,
      UFormField
    },
    setup: () => ({
      value: ref<number | null>(25000)
    }),
    template: \`
      <div class="max-w-xs">
        <UFormField label="Gift amount" error="Gifts over $10,000.00 need a second counter. Ask a deacon to approve it.">
          <DkCurrencyInput v-model="value" :max="10000" />
        </UFormField>
      </div>\`
  })
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Disabled,c as Empty,l as Filled,u as InAField,p as Large,d as OverLimit,m as __namedExportsOrder,s as default};