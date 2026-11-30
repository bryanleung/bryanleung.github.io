import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,T as n,n as r}from"./iframe-C4T3YJSt.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{r(),i={title:`Components/BilingualLabel`,component:n,args:{en:`Sunday offering`,zh:`主日奉獻`,tone:`default`},argTypes:{tone:{control:`inline-radio`,options:[`strong`,`default`,`label`]}},parameters:{docs:{description:{component:`English on top, Traditional Chinese underneath at about 86% size in muted.
Never put "Offering / 奉獻" on one line, and size the space for the Chinese.`}}}},a={},o={args:{tone:`strong`,en:`General fund`,zh:`常費`}},s={render:()=>({components:{DkBilingualLabel:n,DkCurrencyInput:t},template:`
      <div class="flex max-w-xs flex-col gap-1.5">
        <DkBilingualLabel as="label" for="amt" tone="label" en="Offering amount" zh="奉獻金額" />
        <DkCurrencyInput id="amt" />
      </div>`})},c={parameters:{docs:{description:{story:`Chinese is often the longer line once it wraps. Give the column room for it.`}}},render:()=>({components:{DkBilingualLabel:n},template:`
      <div class="grid max-w-[220px] gap-4">
        <DkBilingualLabel tone="strong" en="Building fund" zh="建堂基金" />
        <DkBilingualLabel tone="strong" en="Benevolence" zh="愛心關懷基金（急難救助）" />
        <DkBilingualLabel tone="strong" en="Missions" zh="宣教" />
      </div>`})},l=[`Default`,`Strong`,`AsFieldLabel`,`LongStrings`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'strong',
    en: 'General fund',
    zh: '常費'
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkBilingualLabel,
      DkCurrencyInput
    },
    template: \`
      <div class="flex max-w-xs flex-col gap-1.5">
        <DkBilingualLabel as="label" for="amt" tone="label" en="Offering amount" zh="奉獻金額" />
        <DkCurrencyInput id="amt" />
      </div>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Chinese is often the longer line once it wraps. Give the column room for it.'
      }
    }
  },
  render: () => ({
    components: {
      DkBilingualLabel
    },
    template: \`
      <div class="grid max-w-[220px] gap-4">
        <DkBilingualLabel tone="strong" en="Building fund" zh="建堂基金" />
        <DkBilingualLabel tone="strong" en="Benevolence" zh="愛心關懷基金（急難救助）" />
        <DkBilingualLabel tone="strong" en="Missions" zh="宣教" />
      </div>\`
  })
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as AsFieldLabel,a as Default,c as LongStrings,o as Strong,l as __namedExportsOrder,i as default};