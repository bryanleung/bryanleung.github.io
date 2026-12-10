import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{F as t,U as n,Y as r,Z as i,_ as a,d as o,l as s,n as c,q as l,tt as u}from"./iframe-CxDRSa0Y.js";import{Ft as d,in as f}from"./Icon-McKZ7wQ-.js";import{n as p,t as m}from"./Button-tt3G0r-i.js";import{n as h,t as g}from"./Input-B0d9jexJ.js";import{n as _,t as v}from"./FormField-CSmEESVB.js";import{n as y,r as b,t as x}from"./data-FXy99k09.js";var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{d(),p(),c(),_(),h(),y(),S=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),C=[{accessorKey:`name`,header:`Batch`,cell:({row:e})=>f(`span`,{class:`font-medium text-dk-text-strong`},e.original.name)},{accessorKey:`service`,header:`Service`},{accessorKey:`date`,header:`Date`,cell:({row:e})=>f(`span`,{class:`dk-num text-sm text-dk-text-2`},e.original.date)},{accessorKey:`status`,header:`Status`,cell:({row:e})=>f(n,{status:e.original.status})},{accessorKey:`total`,header:`Total`,cell:({row:e})=>S(e.original.total)}],w={title:`Components/AppShell`,component:u,args:{items:b,churchName:`GGCRC`},parameters:{dusk:{fullscreen:!0},docs:{description:{component:`An Admin page: the Night sidebar, plus a main area that scrolls on its own
under a sticky page header. Below bp-phone the sidebar goes away (there's
no tab bar since v1.6) and the page title opens the main nav instead. It's also the \`app\` container the other
components read for their tablet and phone rules. Try all three viewports
in both themes.`}}},render:e=>({components:{DkAppShell:u,DkPageHeader:i,DkDataTable:l,UButton:m},setup:()=>({args:e,batches:x,columns:C}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Offering batches" description="Each batch is one count of one service.">
          <template #actions>
            <UButton icon="i-lucide-plus" class="justify-center @max-phone/app:size-control-md @max-phone/app:p-0"><span class="@max-phone/app:sr-only">New batch</span></UButton>
          </template>
        </DkPageHeader>
        <DkDataTable :data="batches" :columns="columns" :numeric-columns="['total']" :phone-columns="['name', 'total']" row-key="id" />
      </DkAppShell>`})},T={},E={globals:{viewport:{value:`tablet`,isRotated:!1}}},D={globals:{viewport:{value:`phone`,isRotated:!1}}},O={globals:{theme:`dark`}},k={render:e=>({components:{DkAppShell:u,DkPageHeader:i,DkSettingsSection:t,UFormField:v,UInput:g,UButton:m},setup:()=>({args:{...e,items:b.map(e=>({...e,active:e.label===`Settings`}))}}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <div class="dk-panel divide-y divide-dk-line">
          <DkSettingsSection title="Church details" description="Shown on giving statements and the sign-in screen.">
            <UFormField label="Church name"><UInput model-value="Golden Gate Chinese Reformed Church" class="w-full" /></UFormField>
            <UFormField label="Chinese name"><UInput model-value="金門華人改革宗教會" class="w-full" /></UFormField>
            <template #footer><UButton label="Save changes" /></template>
          </DkSettingsSection>
        </div>
      </DkAppShell>`})},A={render:e=>({components:{DkAppShell:u,DkPageHeader:i,DkEmptyState:r,UButton:m},setup:()=>({args:e}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Offering batches" />
        <div class="dk-panel">
          <DkEmptyState title="No batches yet" description="Each batch is one count of one service. Start one after the offering is collected." icon="i-lucide-hand-coins">
            <template #actions><UButton label="New batch" icon="i-lucide-plus" /></template>
          </DkEmptyState>
        </div>
      </DkAppShell>`})},j=[{id:`members`,label:`Members`,count:`248`,file:`members.csv`,detail:`names, contacts, custom fields`},{id:`households`,label:`Households`,count:`96`,file:`households.csv`,detail:`who lives together, addresses`},{id:`giving`,label:`Giving records`,count:`1,892`,file:`giving.csv`,detail:`every gift since Jan 2021`},{id:`batches`,label:`Offering batches`,count:`104`,file:`offering-batches.csv`,detail:`counted and posted, with totals`},{id:`attendance`,label:`Attendance`,count:`3,410`,file:`attendance.csv`,detail:`check-ins by service`},{id:`congregations`,label:`Congregations`,count:`2`,file:`congregations.csv`,detail:`English and Cantonese`},{id:`settings`,label:`Church settings`,count:`18`,file:`settings.csv`,detail:`4 funds, 12 custom fields`}],M={render:e=>({components:{DkAppShell:u,DkPageHeader:i,DkBanner:a,DkSummaryList:o,DkSummaryRow:s,UButton:m},setup:()=>({args:{...e,items:b.map(e=>({...e,active:e.label===`Settings`}))},exportTypes:j}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <nav class="dk-tabs dk-tabs--scroll mb-5" aria-label="Settings pages">
          <a class="dk-tab" href="#">General</a>
          <a class="dk-tab" href="#">Import data</a>
          <a class="dk-tab" href="#" aria-current="page">Export data</a>
          <a class="dk-tab" href="#">Integrations</a>
        </nav>
        <section class="dk-panel overflow-clip">
          <div class="flex flex-col gap-5 px-6 pt-6 @max-phone/app:px-4" style="--dk-gutter: var(--space-6)">
            <h2 class="type-section-title m-0 text-dk-text-strong">Export all church data</h2>
            <div class="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-8 pb-6 @max-tablet/app:grid-cols-1 @max-tablet/app:gap-5 @max-tablet/app:pb-0">
              <DkSummaryList label="What the ZIP will have">
                <DkSummaryRow v-for="t in exportTypes" :key="t.id" dot :label="t.label" :count="t.count" :file="t.file" :detail="t.detail" />
                <template #footer>Plus <span class="dk-num">README.txt</span> with every file and count. Never included: passwords or saved cards.</template>
              </DkSummaryList>
              <div class="dk-actionbar">
                <DkBanner tone="warn" description="Includes giving for 212 givers. Keep it as safe as the offering box." />
                <UButton label="Export all data" icon="i-lucide-download" size="lg" block />
                <span class="type-caption tabular-nums text-center text-dk-muted">Next: confirm your password. The link lasts 7 days.</span>
              </div>
            </div>
          </div>
        </section>
      </DkAppShell>`})},N={...M,globals:{viewport:{value:`tablet`,isRotated:!1}}},P={...M,globals:{viewport:{value:`phone`,isRotated:!1}}},F={render:e=>({components:{DkAppShell:u,DkPageHeader:i,DkSummaryList:o,DkSummaryRow:s,UButton:m},setup:()=>({args:{...e,items:b.map(e=>({...e,active:e.label===`Settings`}))},exportTypes:j}),template:`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <nav class="dk-tabs dk-tabs--scroll mb-5" aria-label="Settings pages">
          <a class="dk-tab" href="#">General</a>
          <a class="dk-tab" href="#">Import data</a>
          <a class="dk-tab" href="#" aria-current="page">Export data</a>
          <a class="dk-tab" href="#">Integrations</a>
        </nav>
        <section class="dk-panel overflow-clip">
          <div class="flex flex-col gap-5 px-6 pt-6 @max-phone/app:px-4" style="--dk-gutter: var(--space-6)">
            <div class="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-8 pb-6 @max-tablet/app:grid-cols-1 @max-tablet/app:gap-5 @max-tablet/app:pb-0">
              <DkSummaryList label="What the ZIP will have">
                <DkSummaryRow v-for="t in exportTypes" :key="t.id" dot :label="t.label" :count="t.count" :file="t.file" :detail="t.detail" />
              </DkSummaryList>
              <div class="flex flex-col gap-3 @max-tablet/app:hidden">
                <UButton label="Export all data" icon="i-lucide-download" size="lg" block />
                <span class="type-caption text-center text-dk-muted">Next: confirm your password. The link lasts 7 days.</span>
              </div>
            </div>
            <div class="dk-actionbar dk-actionbar--dock">
              <UButton label="Export all data" icon="i-lucide-download" size="lg" block />
              <span class="type-caption text-center text-dk-muted">Next: confirm your password. The link lasts 7 days.</span>
            </div>
          </div>
        </section>
      </DkAppShell>`})},I={...F,globals:{viewport:{value:`tablet`,isRotated:!1}}},L={...F,globals:{viewport:{value:`phone`,isRotated:!1}}},R=[`Desktop`,`Tablet`,`Phone`,`Dark`,`SettingsPage`,`EmptyPage`,`ActionBar`,`ActionBarTablet`,`ActionBarPhone`,`ActionBarDock`,`ActionBarDockTablet`,`ActionBarDockPhone`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'tablet',
      isRotated: false
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkAppShell,
      DkPageHeader,
      DkBanner,
      DkSummaryList,
      DkSummaryRow,
      UButton
    },
    setup: () => ({
      args: {
        ...args,
        items: navItems.map(i => ({
          ...i,
          active: i.label === 'Settings'
        }))
      },
      exportTypes
    }),
    template: \`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <nav class="dk-tabs dk-tabs--scroll mb-5" aria-label="Settings pages">
          <a class="dk-tab" href="#">General</a>
          <a class="dk-tab" href="#">Import data</a>
          <a class="dk-tab" href="#" aria-current="page">Export data</a>
          <a class="dk-tab" href="#">Integrations</a>
        </nav>
        <section class="dk-panel overflow-clip">
          <div class="flex flex-col gap-5 px-6 pt-6 @max-phone/app:px-4" style="--dk-gutter: var(--space-6)">
            <h2 class="type-section-title m-0 text-dk-text-strong">Export all church data</h2>
            <div class="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-8 pb-6 @max-tablet/app:grid-cols-1 @max-tablet/app:gap-5 @max-tablet/app:pb-0">
              <DkSummaryList label="What the ZIP will have">
                <DkSummaryRow v-for="t in exportTypes" :key="t.id" dot :label="t.label" :count="t.count" :file="t.file" :detail="t.detail" />
                <template #footer>Plus <span class="dk-num">README.txt</span> with every file and count. Never included: passwords or saved cards.</template>
              </DkSummaryList>
              <div class="dk-actionbar">
                <DkBanner tone="warn" description="Includes giving for 212 givers. Keep it as safe as the offering box." />
                <UButton label="Export all data" icon="i-lucide-download" size="lg" block />
                <span class="type-caption tabular-nums text-center text-dk-muted">Next: confirm your password. The link lasts 7 days.</span>
              </div>
            </div>
          </div>
        </section>
      </DkAppShell>\`
  })
}`,...M.parameters?.docs?.source},description:{story:`The action bar (dk-actionbar) and tabs that scroll (dk-tabs--scroll).
Below bp-tablet the page's one primary action docks to the bottom of main
on panel with a line border and no shadow. --dk-gutter matches the panel's
padding so the bar runs edge to edge. On a phone, four Settings tabs
scroll with a fade on the right edge.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...ActionBar,
  globals: {
    viewport: {
      value: 'tablet',
      isRotated: false
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...ActionBar,
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkAppShell,
      DkPageHeader,
      DkSummaryList,
      DkSummaryRow,
      UButton
    },
    setup: () => ({
      args: {
        ...args,
        items: navItems.map(i => ({
          ...i,
          active: i.label === 'Settings'
        }))
      },
      exportTypes
    }),
    template: \`
      <DkAppShell v-bind="args">
        <DkPageHeader title="Settings" />
        <nav class="dk-tabs dk-tabs--scroll mb-5" aria-label="Settings pages">
          <a class="dk-tab" href="#">General</a>
          <a class="dk-tab" href="#">Import data</a>
          <a class="dk-tab" href="#" aria-current="page">Export data</a>
          <a class="dk-tab" href="#">Integrations</a>
        </nav>
        <section class="dk-panel overflow-clip">
          <div class="flex flex-col gap-5 px-6 pt-6 @max-phone/app:px-4" style="--dk-gutter: var(--space-6)">
            <div class="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-8 pb-6 @max-tablet/app:grid-cols-1 @max-tablet/app:gap-5 @max-tablet/app:pb-0">
              <DkSummaryList label="What the ZIP will have">
                <DkSummaryRow v-for="t in exportTypes" :key="t.id" dot :label="t.label" :count="t.count" :file="t.file" :detail="t.detail" />
              </DkSummaryList>
              <div class="flex flex-col gap-3 @max-tablet/app:hidden">
                <UButton label="Export all data" icon="i-lucide-download" size="lg" block />
                <span class="type-caption text-center text-dk-muted">Next: confirm your password. The link lasts 7 days.</span>
              </div>
            </div>
            <div class="dk-actionbar dk-actionbar--dock">
              <UButton label="Export all data" icon="i-lucide-download" size="lg" block />
              <span class="type-caption text-center text-dk-muted">Next: confirm your password. The link lasts 7 days.</span>
            </div>
          </div>
        </section>
      </DkAppShell>\`
  })
}`,...F.parameters?.docs?.source},description:{story:`dk-actionbar--dock: on desktop the actions live in the side column; below
bp-tablet the side column's button hides and the docked bar takes over, so
the same buttons never show twice.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...ActionBarDock,
  globals: {
    viewport: {
      value: 'tablet',
      isRotated: false
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...ActionBarDock,
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...L.parameters?.docs?.source}}}})))()}z();export{M as ActionBar,F as ActionBarDock,L as ActionBarDockPhone,I as ActionBarDockTablet,P as ActionBarPhone,N as ActionBarTablet,O as Dark,T as Desktop,A as EmptyPage,D as Phone,k as SettingsPage,E as Tablet,R as __namedExportsOrder,w as default};