import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,p as n}from"./iframe-Uh1DwUJF.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r={title:`Components/Banner`,component:n,args:{tone:`info`,description:`Batches post to QuickBooks every night at 11 PM. You can also sync one now.`,dismissible:!1},argTypes:{tone:{control:`inline-radio`,options:[`info`,`warn`,`err`,`ok`]}},render:e=>({components:{DkBanner:n},setup:()=>({args:e}),template:`<div class="max-w-2xl"><DkBanner v-bind="args" /></div>`}),parameters:{docs:{description:{component:`One banner per section, right above whatever it's about. Info is the
default. Warning, error and success use the matching status set, and each
tone brings its own icon, because color alone isn't enough.

An error says what happened and what to do next. No "Oops!".`}}}},i={},a={render:()=>({components:{DkBanner:n},template:`
      <div class="grid max-w-2xl gap-3">
        <DkBanner tone="info" description="Batches post to QuickBooks every night at 11 PM. You can also sync one now." />
        <DkBanner tone="warn" description="This batch has 3 envelopes without a member. They'll be recorded as anonymous gifts." />
        <DkBanner tone="err" description="QuickBooks didn't accept this batch. Check the fund mapping in Settings, then sync again." />
        <DkBanner tone="ok" description="Batch posted. $4,210.00 to 3 funds." />
      </div>`})},o={args:{tone:`err`,title:`This batch didn't sync`,description:`QuickBooks didn't accept the Missions fund. Map it to an account in Settings, then sync again.`,actions:[{label:`Open settings`},{label:`Sync again`,color:`error`,variant:`outline`}]}},s={args:{tone:`ok`,description:`Year-end statements were emailed to 214 households.`,dismissible:!0}},c={parameters:{docs:{description:{story:`Put the banner right above the thing it describes, inside the same panel or section.`}}},render:()=>({components:{DkBanner:n},template:`
      <section class="dk-panel flex max-w-2xl flex-col gap-4 p-6">
        <h2 class="type-section-title text-dk-text-strong">Envelopes</h2>
        <DkBanner tone="warn" description="3 envelopes don't match a member. They'll be recorded as anonymous gifts unless you assign them." />
        <div class="type-body-sm text-dk-muted">Envelope table goes here.</div>
      </section>`})},l=[`Info`,`AllTones`,`WithTitleAndActions`,`Dismissible`,`AboveItsSection`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkBanner
    },
    template: \`
      <div class="grid max-w-2xl gap-3">
        <DkBanner tone="info" description="Batches post to QuickBooks every night at 11 PM. You can also sync one now." />
        <DkBanner tone="warn" description="This batch has 3 envelopes without a member. They'll be recorded as anonymous gifts." />
        <DkBanner tone="err" description="QuickBooks didn't accept this batch. Check the fund mapping in Settings, then sync again." />
        <DkBanner tone="ok" description="Batch posted. $4,210.00 to 3 funds." />
      </div>\`
  })
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'err',
    title: "This batch didn't sync",
    description: "QuickBooks didn't accept the Missions fund. Map it to an account in Settings, then sync again.",
    actions: [{
      label: 'Open settings'
    }, {
      label: 'Sync again',
      color: 'error',
      variant: 'outline'
    }]
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    tone: 'ok',
    description: 'Year-end statements were emailed to 214 households.',
    dismissible: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Put the banner right above the thing it describes, inside the same panel or section.'
      }
    }
  },
  render: () => ({
    components: {
      DkBanner
    },
    template: \`
      <section class="dk-panel flex max-w-2xl flex-col gap-4 p-6">
        <h2 class="type-section-title text-dk-text-strong">Envelopes</h2>
        <DkBanner tone="warn" description="3 envelopes don't match a member. They'll be recorded as anonymous gifts unless you assign them." />
        <div class="type-body-sm text-dk-muted">Envelope table goes here.</div>
      </section>\`
  })
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as AboveItsSection,a as AllTones,s as Dismissible,i as Info,o as WithTitleAndActions,l as __namedExportsOrder,r as default};