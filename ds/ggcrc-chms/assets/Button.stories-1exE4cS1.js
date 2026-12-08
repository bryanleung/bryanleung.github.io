import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./Button-XrbeBuk9.js";var r,i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),r={title:`Nuxt UI/Button`,component:n,args:{label:`Post batch`,color:`primary`,variant:`solid`,size:`md`},argTypes:{color:{control:`select`,options:[`primary`,`neutral`,`error`]},variant:{control:`select`,options:[`solid`,`outline`,`subtle`,`soft`,`ghost`,`link`]},size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`]}},parameters:{docs:{description:{component:`Nuxt UI's UButton with Dusk's slot overrides. Map the dk-btn modifiers to
props like this: primary is solid, secondary is neutral outline, soft is
subtle, ghost is ghost, danger is error outline, danger-solid is error solid.
Only one primary per view.`}}}},i={},a={render:()=>({components:{UButton:n},template:`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="Post batch" />
        <UButton label="Export" color="neutral" variant="outline" />
        <UButton label="Add envelope" variant="subtle" />
        <UButton label="View history" variant="ghost" />
        <UButton label="Delete batch" color="error" variant="outline" />
        <UButton label="Yes, delete" color="error" variant="solid" />
        <UButton label="Learn more" variant="link" />
      </div>`})},o={render:()=>({components:{UButton:n},template:`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="Extra small 32" size="xs" color="neutral" variant="outline" />
        <UButton label="Small 36" size="sm" color="neutral" variant="outline" />
        <UButton label="Default 44" color="neutral" variant="outline" />
        <UButton label="Large 48" size="lg" />
      </div>`})},s={render:()=>({components:{UButton:n},template:`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="New batch" icon="i-lucide-plus" />
        <UButton label="Sync to QuickBooks" icon="i-lucide-refresh-cw" color="neutral" variant="outline" size="sm" />
        <UButton icon="i-lucide-ellipsis" square color="neutral" variant="ghost" aria-label="More actions" />
        <UButton icon="i-lucide-trash-2" square color="error" variant="outline" size="sm" aria-label="Delete envelope" />
        <UButton label="Syncing" loading color="neutral" variant="outline" size="sm" />
      </div>`})},c={render:()=>({components:{UButton:n},template:`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="Post batch" disabled />
        <UButton label="Export" color="neutral" variant="outline" disabled />
        <UButton label="Add envelope" variant="subtle" disabled />
        <UButton label="Delete batch" color="error" variant="outline" disabled />
      </div>`})},l={parameters:{docs:{description:{story:`Full width, for the giving app and sign-in forms. Switch Product to Giving to see the 14px corners.`}}},render:()=>({components:{UButton:n},template:`<div class="max-w-sm"><UButton label="Give $50" size="lg" block /></div>`})},u={parameters:{docs:{description:{story:"A download is a link, not a button: pass `to` and `download`. Browsers and screen readers then treat it as a file, and people can save it where they like."}}},render:()=>({components:{UButton:n},template:`<UButton label="Download ZIP" icon="i-lucide-download" to="#" download="ggcrc-export.zip" />`})},d={parameters:{docs:{description:{story:`A disabled button keeps its normal label. The reason goes in a caption under it, because the disabled color is under 4.5:1 on purpose.`}}},render:()=>({components:{UButton:n},template:`
      <div class="flex flex-col items-start gap-1.5">
        <UButton label="Export all data" disabled aria-describedby="export-reason" />
        <p id="export-reason" class="type-caption text-dk-muted">Tick at least one row.</p>
      </div>`})},f=[`Primary`,`Variants`,`Sizes`,`WithIcons`,`Disabled`,`Block`,`DownloadLink`,`DisabledWithReason`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UButton
    },
    template: \`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="Post batch" />
        <UButton label="Export" color="neutral" variant="outline" />
        <UButton label="Add envelope" variant="subtle" />
        <UButton label="View history" variant="ghost" />
        <UButton label="Delete batch" color="error" variant="outline" />
        <UButton label="Yes, delete" color="error" variant="solid" />
        <UButton label="Learn more" variant="link" />
      </div>\`
  })
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UButton
    },
    template: \`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="Extra small 32" size="xs" color="neutral" variant="outline" />
        <UButton label="Small 36" size="sm" color="neutral" variant="outline" />
        <UButton label="Default 44" color="neutral" variant="outline" />
        <UButton label="Large 48" size="lg" />
      </div>\`
  })
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UButton
    },
    template: \`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="New batch" icon="i-lucide-plus" />
        <UButton label="Sync to QuickBooks" icon="i-lucide-refresh-cw" color="neutral" variant="outline" size="sm" />
        <UButton icon="i-lucide-ellipsis" square color="neutral" variant="ghost" aria-label="More actions" />
        <UButton icon="i-lucide-trash-2" square color="error" variant="outline" size="sm" aria-label="Delete envelope" />
        <UButton label="Syncing" loading color="neutral" variant="outline" size="sm" />
      </div>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UButton
    },
    template: \`
      <div class="flex flex-wrap items-center gap-3">
        <UButton label="Post batch" disabled />
        <UButton label="Export" color="neutral" variant="outline" disabled />
        <UButton label="Add envelope" variant="subtle" disabled />
        <UButton label="Delete batch" color="error" variant="outline" disabled />
      </div>\`
  })
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Full width, for the giving app and sign-in forms. Switch Product to Giving to see the 14px corners.'
      }
    }
  },
  render: () => ({
    components: {
      UButton
    },
    template: \`<div class="max-w-sm"><UButton label="Give $50" size="lg" block /></div>\`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'A download is a link, not a button: pass \`to\` and \`download\`. Browsers and screen readers then treat it as a file, and people can save it where they like.'
      }
    }
  },
  render: () => ({
    components: {
      UButton
    },
    template: \`<UButton label="Download ZIP" icon="i-lucide-download" to="#" download="ggcrc-export.zip" />\`
  })
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "A disabled button keeps its normal label. The reason goes in a caption under it, because the disabled color is under 4.5:1 on purpose."
      }
    }
  },
  render: () => ({
    components: {
      UButton
    },
    template: \`
      <div class="flex flex-col items-start gap-1.5">
        <UButton label="Export all data" disabled aria-describedby="export-reason" />
        <p id="export-reason" class="type-caption text-dk-muted">Tick at least one row.</p>
      </div>\`
  })
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Block,c as Disabled,d as DisabledWithReason,u as DownloadLink,i as Primary,o as Sizes,a as Variants,s as WithIcons,f as __namedExportsOrder,r as default};