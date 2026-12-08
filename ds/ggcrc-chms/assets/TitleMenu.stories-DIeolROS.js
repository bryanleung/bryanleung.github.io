import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,q as n}from"./iframe-DK9xGEPQ.js";import{i as r,n as i}from"./data-FXy99k09.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{t(),i(),a={config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}},o={title:`Components/TitleMenu`,component:n,args:{title:`Offerings`,items:r},parameters:{docs:{story:{inline:!1,iframeHeight:380},description:{component:`The page title on a phone, as a button that opens the main nav. Below
bp-phone there's no sidebar and no tab bar, so this is how people get from
Offerings to Members or Attendance. The main pages come first, then My
account and Settings after a separator. The page you're on is marked.

You rarely use it directly: DkPageHeader renders it below bp-phone with
DkAppShell's nav items. Only top-level pages get it. Detail pages keep
their back link.`}}},render:e=>({components:{DkTitleMenu:n},setup:()=>({args:e}),template:`<div class="@container/app"><h1 class="m-0"><DkTitleMenu v-bind="args" /></h1></div>`})},s={},c={parameters:{a11y:a},play:async({canvasElement:e})=>{e.querySelector(`.dk-titlemenu__btn`)?.click()}},l={args:{title:`出席`,items:r.map(e=>({...e,active:e.label===`Attendance`}))},globals:{locale:`zh-Hant`},parameters:{a11y:a},play:async({canvasElement:e})=>{e.querySelector(`.dk-titlemenu__btn`)?.click()}},u=[`Closed`,`Open`,`Chinese`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: openMenuA11y
  },
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLButtonElement>('.dk-titlemenu__btn')?.click();
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: '出席',
    items: titleMenuItems.map(i => ({
      ...i,
      active: i.label === 'Attendance'
    }))
  },
  globals: {
    locale: 'zh-Hant'
  },
  parameters: {
    a11y: openMenuA11y
  },
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLButtonElement>('.dk-titlemenu__btn')?.click();
  }
}`,...l.parameters?.docs?.source},description:{story:`The UI is in one language at a time. The Chinese UI passes the Chinese title, and items swap in labelZh.`,...l.parameters?.docs?.description}}}})))()}d();export{l as Chinese,s as Closed,c as Open,u as __namedExportsOrder,o as default};