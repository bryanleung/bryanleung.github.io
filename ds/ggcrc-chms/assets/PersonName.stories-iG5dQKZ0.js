import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,N as n,n as r}from"./iframe-B5gogAQU.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{r(),i={title:`Components/PersonName`,component:n,args:{name:`Grace Chen`,nameZh:`陳恩典`},render:e=>({components:{DkPersonName:n},setup:()=>({args:e}),template:`<DkPersonName v-bind="args" class="font-semibold text-dk-text-strong" />`}),parameters:{docs:{description:{component:`A member's name, with their Chinese name under the English one when we
have both. It's the only place Dusk shows two languages together, and it
looks the same whatever the Locale toolbar says. A member with one name
shows just that one.`}}}},a={},o={args:{name:`David Wong`,nameZh:void 0}},s={args:{name:void 0,nameZh:`李美華`}},c=[{name:`Grace Chen`,nameZh:`陳恩典`,envelope:`0412`,status:`active`},{name:`David Wong`,nameZh:void 0,envelope:`0387`,status:`active`},{name:void 0,nameZh:`李美華`,envelope:`0519`,status:`inactive`}],l={parameters:{docs:{description:{story:`Both lines fit in a 56px row. The badge follows the locale, and the names don't.`}}},render:()=>({components:{DkPersonName:n,DkStatusBadge:t},setup:()=>({MEMBERS:c}),template:`
      <div class="dk-panel max-w-xl overflow-clip" role="table" aria-label="Members">
        <div class="grid grid-cols-[minmax(0,1fr)_120px_110px] gap-4 bg-dk-panel-2 px-5 py-2.5" role="row">
          <span class="dk-th" role="columnheader">Name</span>
          <span class="dk-th" role="columnheader">Envelope</span>
          <span class="dk-th" role="columnheader">Status</span>
        </div>
        <div v-for="m in MEMBERS" :key="m.envelope" class="grid min-h-14 grid-cols-[minmax(0,1fr)_120px_110px] items-center gap-4 border-t border-dk-divider px-5" role="row">
          <DkPersonName role="cell" :name="m.name" :name-zh="m.nameZh" class="font-semibold text-dk-text-strong" />
          <span role="cell" class="dk-num">{{ m.envelope }}</span>
          <span role="cell"><DkStatusBadge :status="m.status" /></span>
        </div>
      </div>`})},u=[`BothNames`,`EnglishOnly`,`ChineseOnly`,`InATable`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'David Wong',
    nameZh: undefined
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: undefined,
    nameZh: '李美華'
  }
}`,...s.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Both lines fit in a 56px row. The badge follows the locale, and the names don\\'t.'
      }
    }
  },
  render: () => ({
    components: {
      DkPersonName,
      DkStatusBadge
    },
    setup: () => ({
      MEMBERS
    }),
    template: \`
      <div class="dk-panel max-w-xl overflow-clip" role="table" aria-label="Members">
        <div class="grid grid-cols-[minmax(0,1fr)_120px_110px] gap-4 bg-dk-panel-2 px-5 py-2.5" role="row">
          <span class="dk-th" role="columnheader">Name</span>
          <span class="dk-th" role="columnheader">Envelope</span>
          <span class="dk-th" role="columnheader">Status</span>
        </div>
        <div v-for="m in MEMBERS" :key="m.envelope" class="grid min-h-14 grid-cols-[minmax(0,1fr)_120px_110px] items-center gap-4 border-t border-dk-divider px-5" role="row">
          <DkPersonName role="cell" :name="m.name" :name-zh="m.nameZh" class="font-semibold text-dk-text-strong" />
          <span role="cell" class="dk-num">{{ m.envelope }}</span>
          <span role="cell"><DkStatusBadge :status="m.status" /></span>
        </div>
      </div>\`
  })
}`,...l.parameters?.docs?.source}}}})))()}d();export{a as BothNames,s as ChineseOnly,o as EnglishOnly,l as InATable,u as __namedExportsOrder,i as default};