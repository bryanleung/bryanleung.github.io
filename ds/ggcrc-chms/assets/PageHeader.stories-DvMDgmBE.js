import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,z as n}from"./iframe-YlG2qReX.js";import{n as r,t as i}from"./Button-CTcraOXg.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),a={title:`Components/PageHeader`,component:n,args:{title:`Offering batches`,description:`Each batch is one count of one service.`,sticky:!1},render:e=>({components:{DkPageHeader:n,UButton:i},setup:()=>({args:e}),template:`
      <DkPageHeader v-bind="args">
        <template #actions>
          <UButton label="Export" icon="i-lucide-download" color="neutral" variant="outline" />
          <UButton label="New batch" icon="i-lucide-plus" />
        </template>
      </DkPageHeader>`}),parameters:{docs:{description:{component:`The sticky top of an Admin page. The title sits on the left and the page's
one primary action on the right. The title drops from 28 to 22 on phones.`}}}},o={},s={args:{title:`奉獻批次`,description:`每一批次是一場聚會的一次點算。`}},c={args:{title:`Settings`,description:void 0},render:e=>({components:{DkPageHeader:n},setup:()=>({args:e}),template:`<DkPageHeader v-bind="args" />`})},l={globals:{viewport:{value:`phone`,isRotated:!1}}},u=[`Default`,`Chinese`,`TitleOnly`,`Phone`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: '奉獻批次',
    description: '每一批次是一場聚會的一次點算。'
  }
}`,...s.parameters?.docs?.source},description:{story:`The UI is in one language at a time, so the Chinese UI passes the Chinese title.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}}})))()}d();export{s as Chinese,o as Default,l as Phone,c as TitleOnly,u as __namedExportsOrder,a as default};