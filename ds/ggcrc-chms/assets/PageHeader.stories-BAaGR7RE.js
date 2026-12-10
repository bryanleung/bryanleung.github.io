import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Z as t,n}from"./iframe-CjoPNzZf.js";import{n as r,t as i}from"./Button-tt3G0r-i.js";import{i as a,n as o}from"./data-FXy99k09.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),n(),o(),s={config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}},c={title:`Components/PageHeader`,component:t,args:{title:`Offering batches`,description:`Each batch is one count of one service.`,sticky:!1},render:e=>({components:{DkPageHeader:t,UButton:i},setup:()=>({args:e}),template:`
      <DkPageHeader v-bind="args">
        <template #actions>
          <UButton label="Export" icon="i-lucide-download" color="neutral" variant="outline" />
          <UButton label="New batch" icon="i-lucide-plus" />
        </template>
      </DkPageHeader>`}),parameters:{docs:{description:{component:`The sticky top of an Admin page. The title sits on the left and the page's
actions on the right.

On a phone the title becomes a button that opens the main nav (the title
menu), using \`nav\` or the items DkAppShell shares. The description goes on
its own line, the actions stay at the top right, and a create action goes
icon-only. Detail pages turn the title menu off and keep their back link.`}}}},l={},u={args:{title:`奉獻批次`,description:`每一批次是一場聚會的一次點算。`}},d={args:{title:`Settings`,description:void 0},render:e=>({components:{DkPageHeader:t},setup:()=>({args:e}),template:`<DkPageHeader v-bind="args" />`})},f={globals:{viewport:{value:`phone`,isRotated:!1}}},p={args:{title:`Offerings`,description:`9 batches · 2 not in QuickBooks`,nav:a},globals:{viewport:{value:`phone`,isRotated:!1}},render:e=>({components:{DkPageHeader:t,UButton:i},setup:()=>({args:e}),template:`
      <div class="@container/app">
        <DkPageHeader v-bind="args">
          <template #actions>
            <UButton icon="i-lucide-plus" size="lg" class="justify-center @max-phone/app:size-control-md @max-phone/app:p-0">
              <span class="@max-phone/app:sr-only">New batch</span>
            </UButton>
          </template>
        </DkPageHeader>
      </div>`})},m={...p,parameters:{a11y:s,docs:{story:{inline:!1,iframeHeight:420}}},play:async({canvasElement:e})=>{e.querySelector(`.dk-titlemenu__btn`)?.click()}},h={args:{title:`Settings`,description:void 0,nav:a.map(e=>({...e,active:e.label===`Settings`}))},globals:{viewport:{value:`phone`,isRotated:!1}},render:e=>({components:{DkPageHeader:t,UButton:i},setup:()=>({args:e}),template:`
      <div class="@container/app">
        <DkPageHeader v-bind="args">
          <template #actions>
            <UButton label="Discard" color="neutral" variant="outline" />
            <UButton><span>Save<span class="@max-phone/app:hidden"> changes</span></span></UButton>
          </template>
        </DkPageHeader>
      </div>`})},g={args:{title:`Grace Chen`,description:void 0,nav:a,titleMenu:!1},globals:{viewport:{value:`phone`,isRotated:!1}},render:e=>({components:{DkPageHeader:t},setup:()=>({args:e}),template:`<div class="@container/app"><DkPageHeader v-bind="args"><template #breadcrumb><a href="#" class="dk-link">Members</a></template></DkPageHeader></div>`})},_=[`Default`,`Chinese`,`TitleOnly`,`Phone`,`PhoneTitleMenu`,`PhoneTitleMenuOpen`,`PhoneEditing`,`DetailPage`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: '奉獻批次',
    description: '每一批次是一場聚會的一次點算。'
  }
}`,...u.parameters?.docs?.source},description:{story:`The UI is in one language at a time, so the Chinese UI passes the Chinese title.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...f.parameters?.docs?.source},description:{story:`Without nav items, a phone just gets the smaller title.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Offerings',
    description: '9 batches · 2 not in QuickBooks',
    nav: titleMenuItems
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  render: args => ({
    components: {
      DkPageHeader,
      UButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div class="@container/app">
        <DkPageHeader v-bind="args">
          <template #actions>
            <UButton icon="i-lucide-plus" size="lg" class="justify-center @max-phone/app:size-control-md @max-phone/app:p-0">
              <span class="@max-phone/app:sr-only">New batch</span>
            </UButton>
          </template>
        </DkPageHeader>
      </div>\`
  })
}`,...p.parameters?.docs?.source},description:{story:`A top-level page on a phone: the title opens the main nav, and New batch goes icon-only at the top right.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...PhoneTitleMenu,
  parameters: {
    a11y: openMenuA11y,
    docs: {
      story: {
        inline: false,
        iframeHeight: 420
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLButtonElement>('.dk-titlemenu__btn')?.click();
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Settings',
    description: undefined,
    nav: titleMenuItems.map(i => ({
      ...i,
      active: i.label === 'Settings'
    }))
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  render: args => ({
    components: {
      DkPageHeader,
      UButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div class="@container/app">
        <DkPageHeader v-bind="args">
          <template #actions>
            <UButton label="Discard" color="neutral" variant="outline" />
            <UButton><span>Save<span class="@max-phone/app:hidden"> changes</span></span></UButton>
          </template>
        </DkPageHeader>
      </div>\`
  })
}`,...h.parameters?.docs?.source},description:{story:`Editing on a phone: Cancel and Save at the top right, with Save shortened to fit.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Grace Chen',
    description: undefined,
    nav: titleMenuItems,
    titleMenu: false
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  render: args => ({
    components: {
      DkPageHeader
    },
    setup: () => ({
      args
    }),
    template: \`<div class="@container/app"><DkPageHeader v-bind="args"><template #breadcrumb><a href="#" class="dk-link">Members</a></template></DkPageHeader></div>\`
  })
}`,...g.parameters?.docs?.source},description:{story:`A detail page keeps its back link and the plain title, on every screen.`,...g.parameters?.docs?.description}}}})))()}v();export{u as Chinese,l as Default,g as DetailPage,f as Phone,h as PhoneEditing,p as PhoneTitleMenu,m as PhoneTitleMenuOpen,d as TitleOnly,_ as __namedExportsOrder,c as default};