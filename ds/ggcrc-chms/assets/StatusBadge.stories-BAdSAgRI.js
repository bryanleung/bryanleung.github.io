import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,n}from"./iframe-DK9xGEPQ.js";var r,i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),r=[`draft`,`counting`,`posted`,`synced`,`syncing`,`failed`,`pending`,`paused`,`active`,`inactive`,`thanked`,`preparing`,`exporting`,`ready`,`expired`,`exportFailed`,`waiting`,`writing`,`done`,`fileFailed`,`notIncluded`],i={title:`Components/StatusBadge`,component:t,args:{status:`posted`,plain:!1,size:`md`},argTypes:{status:{control:`select`,options:r},tone:{control:`select`,options:[void 0,`neutral`,`info`,`ok`,`warn`,`err`,`gratitude`]},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`Batch and record status. It's always a word plus a dot, because color alone
isn't enough. Known statuses pick their own tone and translate with the
Locale toolbar, one language at a time (never "Not included · 不包括").
Gratitude is for the giving app only.`}}}},a={},o={render:()=>({components:{DkStatusBadge:t},setup:()=>({statuses:r}),template:`<div class="flex flex-wrap gap-2"><DkStatusBadge v-for="s in statuses" :key="s" :status="s" /></div>`})},s={render:()=>({components:{DkStatusBadge:t},template:`
      <div class="flex flex-wrap gap-2">
        <DkStatusBadge tone="neutral" label="Neutral" />
        <DkStatusBadge tone="info" label="Info" />
        <DkStatusBadge tone="ok" label="Ok" />
        <DkStatusBadge tone="warn" label="Warning" />
        <DkStatusBadge tone="err" label="Error" />
        <DkStatusBadge tone="gratitude" label="Milestone reached" />
      </div>`})},c={args:{status:`draft`,plain:!0}},l={render:()=>({components:{DkStatusBadge:t},template:`<div class="flex items-center gap-2"><DkStatusBadge status="counting" size="sm" /><DkStatusBadge status="counting" /><DkStatusBadge status="counting" size="lg" /></div>`})},u={parameters:{docs:{description:{story:`Export jobs (Preparing, Exporting, Ready, Expired, Export failed), files inside a job (Waiting, Writing, Done, Failed) and rows left out (Not included, plain).`}}},render:()=>({components:{DkStatusBadge:t},template:`
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap gap-2">
          <DkStatusBadge status="preparing" /><DkStatusBadge status="exporting" /><DkStatusBadge status="ready" /><DkStatusBadge status="expired" /><DkStatusBadge status="exportFailed" />
        </div>
        <div class="flex flex-wrap gap-2">
          <DkStatusBadge status="waiting" /><DkStatusBadge status="writing" /><DkStatusBadge status="done" /><DkStatusBadge status="fileFailed" /><DkStatusBadge status="notIncluded" plain />
        </div>
      </div>`})},d=[`Default`,`AllStatuses`,`Tones`,`Plain`,`Sizes`,`ExportStatuses`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkStatusBadge
    },
    setup: () => ({
      statuses: STATUSES
    }),
    template: \`<div class="flex flex-wrap gap-2"><DkStatusBadge v-for="s in statuses" :key="s" :status="s" /></div>\`
  })
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkStatusBadge
    },
    template: \`
      <div class="flex flex-wrap gap-2">
        <DkStatusBadge tone="neutral" label="Neutral" />
        <DkStatusBadge tone="info" label="Info" />
        <DkStatusBadge tone="ok" label="Ok" />
        <DkStatusBadge tone="warn" label="Warning" />
        <DkStatusBadge tone="err" label="Error" />
        <DkStatusBadge tone="gratitude" label="Milestone reached" />
      </div>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'draft',
    plain: true
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DkStatusBadge
    },
    template: \`<div class="flex items-center gap-2"><DkStatusBadge status="counting" size="sm" /><DkStatusBadge status="counting" /><DkStatusBadge status="counting" size="lg" /></div>\`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Export jobs (Preparing, Exporting, Ready, Expired, Export failed), files inside a job (Waiting, Writing, Done, Failed) and rows left out (Not included, plain).'
      }
    }
  },
  render: () => ({
    components: {
      DkStatusBadge
    },
    template: \`
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap gap-2">
          <DkStatusBadge status="preparing" /><DkStatusBadge status="exporting" /><DkStatusBadge status="ready" /><DkStatusBadge status="expired" /><DkStatusBadge status="exportFailed" />
        </div>
        <div class="flex flex-wrap gap-2">
          <DkStatusBadge status="waiting" /><DkStatusBadge status="writing" /><DkStatusBadge status="done" /><DkStatusBadge status="fileFailed" /><DkStatusBadge status="notIncluded" plain />
        </div>
      </div>\`
  })
}`,...u.parameters?.docs?.source}}}})))()}f();export{o as AllStatuses,a as Default,u as ExportStatuses,c as Plain,l as Sizes,s as Tones,d as __namedExportsOrder,i as default};