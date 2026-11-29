import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,n}from"./iframe-BlLs_pRU.js";import{n as r,t as i}from"./Button-CZ1c0Biu.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{r(),n(),a={title:`Components/PageHeader`,component:t,args:{title:`Offering batches`,description:`Each batch is one count of one service.`,sticky:!1},render:e=>({components:{DkPageHeader:t,UButton:i},setup:()=>({args:e}),template:`
      <DkPageHeader v-bind="args">
        <template #actions>
          <UButton label="Export" icon="i-lucide-download" color="neutral" variant="outline" />
          <UButton label="New batch" icon="i-lucide-plus" />
        </template>
      </DkPageHeader>`}),parameters:{docs:{description:{component:`The sticky top of an Admin page. The title sits on the left and the page's
one primary action on the right. The title drops from 28 to 22 on phones.`}}}},o={},s={args:{titleZh:`奉獻批次`}},c={args:{title:`Settings`,description:void 0},render:e=>({components:{DkPageHeader:t},setup:()=>({args:e}),template:`<DkPageHeader v-bind="args" />`})},l={globals:{viewport:{value:`phone`,isRotated:!1}}},u=[`Default`,`Bilingual`,`TitleOnly`,`Phone`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    titleZh: '奉獻批次'
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Settings',
    description: undefined
  },
  render: args => ({
    components: {
      DkPageHeader
    },
    setup: () => ({
      args
    }),
    template: \`<DkPageHeader v-bind="args" />\`
  })
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Bilingual,o as Default,l as Phone,c as TitleOnly,u as __namedExportsOrder,a as default};