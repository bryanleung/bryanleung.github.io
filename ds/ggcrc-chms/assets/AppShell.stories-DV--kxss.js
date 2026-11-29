import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,d as n,h as r,l as i,n as a,p as o,r as s,u as c,y as l}from"./iframe-BlLs_pRU.js";import{Ot as u,qt as d}from"./useFormField-CJzVlh8D.js";import{n as f,t as p}from"./Button-CZ1c0Biu.js";import{n as m,t as h}from"./FormField-nv1pfBoL.js";import{n as g,r as _,t as v}from"./data-CSMhJn1y.js";var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{u(),f(),a(),m(),c(),g(),y=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),b=[{accessorKey:`name`,header:`Batch`,cell:({row:e})=>d(`span`,{class:`font-medium text-dk-text-strong`},e.original.name)},{accessorKey:`service`,header:`Service`},{accessorKey:`date`,header:`Date`,cell:({row:e})=>d(`span`,{class:`dk-num text-sm text-dk-text-2`},e.original.date)},{accessorKey:`status`,header:`Status`,cell:({row:e})=>d(n,{status:e.original.status})},{accessorKey:`total`,header:`Total`,cell:({row:e})=>y(e.original.total)}],x={title:`Components/AppShell`,component:l,args:{items:_,churchName:`GGCRC`},parameters:{dusk:{fullscreen:!0},docs:{description:{component:`An Admin page: the Night sidebar, plus a main area that scrolls on its own
under a sticky page header. It's also the \`app\` container the other
components read for their tablet and phone rules. Try all three viewports
in both themes.`}}},render:e=>({components:{DkAppShell:l,DkPageHeader:t,DkDataTable:o,UButton:p},setup:()=>({args:e,batches:v,columns:b}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Offering batches" description="Each batch is one count of one service.">
          <template #actions><UButton label="New batch" icon="i-lucide-plus" /></template>
        </DkPageHeader>
        <DkDataTable :data="batches" :columns="columns" :numeric-columns="['total']" :phone-columns="['name', 'total']" row-key="id" />
      </DkAppShell>`})},S={},C={globals:{viewport:{value:`tablet`,isRotated:!1}}},w={globals:{viewport:{value:`phone`,isRotated:!1}}},T={globals:{theme:`dark`}},E={render:e=>({components:{DkAppShell:l,DkPageHeader:t,DkSettingsSection:s,UFormField:h,UInput:i,UButton:p},setup:()=>({args:{...e,items:_.map(e=>({...e,active:e.label===`Settings`}))}}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <div class="dk-panel divide-y divide-dk-line">
          <DkSettingsSection title="Church details" description="Shown on giving statements and the sign-in screen.">
            <UFormField label="Church name"><UInput model-value="Golden Gate Chinese Reformed Church" class="w-full" /></UFormField>
            <UFormField label="Chinese name"><UInput model-value="金門華人改革宗教會" class="w-full" /></UFormField>
            <template #footer><UButton label="Save changes" /></template>
          </DkSettingsSection>
        </div>
      </DkAppShell>`})},D={render:e=>({components:{DkAppShell:l,DkPageHeader:t,DkEmptyState:r,UButton:p},setup:()=>({args:e}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Offering batches" />
        <div class="dk-panel">
          <DkEmptyState title="No batches yet" description="Each batch is one count of one service. Start one after the offering is collected." icon="i-lucide-hand-coins">
            <template #actions><UButton label="New batch" icon="i-lucide-plus" /></template>
          </DkEmptyState>
        </div>
      </DkAppShell>`})},O=[`Desktop`,`Tablet`,`Phone`,`Dark`,`SettingsPage`,`EmptyPage`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'tablet',
      isRotated: false
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkAppShell,
      DkPageHeader,
      DkSettingsSection,
      UFormField,
      UInput,
      UButton
    },
    setup: () => ({
      args: {
        ...args,
        items: navItems.map(i => ({
          ...i,
          active: i.label === 'Settings'
        }))
      }
    }),
    template: \`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <div class="dk-panel divide-y divide-dk-line">
          <DkSettingsSection title="Church details" description="Shown on giving statements and the sign-in screen.">
            <UFormField label="Church name"><UInput model-value="Golden Gate Chinese Reformed Church" class="w-full" /></UFormField>
            <UFormField label="Chinese name"><UInput model-value="金門華人改革宗教會" class="w-full" /></UFormField>
            <template #footer><UButton label="Save changes" /></template>
          </DkSettingsSection>
        </div>
      </DkAppShell>\`
  })
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkAppShell,
      DkPageHeader,
      DkEmptyState,
      UButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Offering batches" />
        <div class="dk-panel">
          <DkEmptyState title="No batches yet" description="Each batch is one count of one service. Start one after the offering is collected." icon="i-lucide-hand-coins">
            <template #actions><UButton label="New batch" icon="i-lucide-plus" /></template>
          </DkEmptyState>
        </div>
      </DkAppShell>\`
  })
}`,...D.parameters?.docs?.source}}}})))()}k();export{T as Dark,S as Desktop,D as EmptyPage,w as Phone,E as SettingsPage,C as Tablet,O as __namedExportsOrder,x as default};