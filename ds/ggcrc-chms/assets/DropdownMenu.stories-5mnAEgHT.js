import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./DropdownMenu-ikIilYiR.js";import{n as r,t as i}from"./Button-tt3G0r-i.js";var a,o,s,c,l;function u(){return(u=e((()=>{t(),r(),a=[[{label:`Open batch`,icon:`i-lucide-folder-open`},{label:`Export to CSV`,icon:`i-lucide-download`},{label:`Print slip`,icon:`i-lucide-printer`,kbds:[`meta`,`p`]}],[{label:`Reopen for counting`,icon:`i-lucide-rotate-ccw`,disabled:!0}],[{label:`Delete batch`,icon:`i-lucide-trash-2`,color:`error`}]],o={title:`Nuxt UI/DropdownMenu`,component:n,parameters:{docs:{story:{inline:!1,iframeHeight:320},description:{component:'A menu of actions behind a button, usually the "more" button on a table row\nor page header. It uses the same panel as the select menu: shadow-pop,\n36px rows, highlighted on `raise`. Destructive items sit last in their own\ngroup, in `err`, and still open a confirm dialog.'}},a11y:{config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}}}},s={render:()=>({components:{UDropdownMenu:n,UButton:i},setup:()=>({items:a}),template:`
      <UDropdownMenu :items="items" default-open :content="{ align: 'start' }">
        <UButton icon="i-lucide-ellipsis" square color="neutral" variant="ghost" aria-label="Batch actions" />
      </UDropdownMenu>`})},c={render:()=>({components:{UDropdownMenu:n,UButton:i},setup:()=>({items:[[{type:`label`,label:`Signed in as Grace Chan`}],[{label:`Profile`,icon:`i-lucide-user`},{label:`Language: 中文`,icon:`i-lucide-languages`}],[{label:`Sign out`,icon:`i-lucide-log-out`}]]}),template:`
      <UDropdownMenu :items="items" default-open :content="{ align: 'start' }">
        <UButton label="Grace Chan" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" />
      </UDropdownMenu>`})},l=[`RowActions`,`WithLabel`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UDropdownMenu,
      UButton
    },
    setup: () => ({
      items: rowActions
    }),
    template: \`
      <UDropdownMenu :items="items" default-open :content="{ align: 'start' }">
        <UButton icon="i-lucide-ellipsis" square color="neutral" variant="ghost" aria-label="Batch actions" />
      </UDropdownMenu>\`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UDropdownMenu,
      UButton
    },
    setup: () => ({
      items: [[{
        type: 'label',
        label: 'Signed in as Grace Chan'
      }], [{
        label: 'Profile',
        icon: 'i-lucide-user'
      }, {
        label: 'Language: 中文',
        icon: 'i-lucide-languages'
      }], [{
        label: 'Sign out',
        icon: 'i-lucide-log-out'
      }]]
    }),
    template: \`
      <UDropdownMenu :items="items" default-open :content="{ align: 'start' }">
        <UButton label="Grace Chan" trailing-icon="i-lucide-chevron-down" color="neutral" variant="outline" />
      </UDropdownMenu>\`
  })
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as RowActions,c as WithLabel,l as __namedExportsOrder,o as default};