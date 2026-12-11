import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,U as n,n as r,z as i}from"./iframe-BJZrEmSh.js";import{Ft as a,Hn as o}from"./Icon-McKZ7wQ-.js";var s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{a(),r(),s=[{id:`daniel`,name:`Daniel Chen`,nameZh:`陳大衛`,role:`Head of household`,age:42},{id:`grace`,name:`Grace Chen`,nameZh:`陳恩慈`,role:`Spouse`,age:40},{id:`lydia`,name:`Lydia Chen`,nameZh:`陳以琳`,role:`Daughter`,age:12},{id:`caleb`,name:`Caleb Chen`,role:`Son`,age:9}],c={config:{rules:[{id:`aria-hidden-focus`,enabled:!1}]}},l={title:`Components/PersonSwitcher`,component:t,args:{people:s,modelValue:`grace`,locked:!1,canAdd:!0},parameters:{docs:{story:{inline:!1,iframeHeight:460},description:{component:`Switches which household member a profile shows, on phone and tablet. It's
one row at the foot of the profile card: the household's avatars, the
current person's role, and "Switch". Desktop keeps the full household list
in the side column. While the profile is being edited, the row is locked
and says why.`}}},render:e=>({components:{DkPersonSwitcher:t,DkPersonName:i,DkStatusBadge:n},setup:()=>{let t=o(e.modelValue);return{args:e,who:t,person:()=>s.find(e=>e.id===t.value)}},template:`
      <div class="dk-panel max-w-sm">
        <div class="flex items-center gap-3 px-3.5 py-3">
          <span class="dk-avatar dk-avatar--md" aria-hidden="true">{{ person().name.split(' ').map((w) => w[0]).join('') }}</span>
          <DkPersonName as="h1" :name="person().name" :name-zh="person().nameZh" class="min-w-0 grow text-lg font-semibold text-dk-text-strong" />
          <DkStatusBadge status="active" />
        </div>
        <DkPersonSwitcher v-bind="args" v-model="who" />
      </div>`})},u={},d={args:{locked:!0},parameters:{docs:{description:{story:`While the profile has unsaved edits. Switching would throw them away, so the row is disabled and says why.`}}}},f={args:{label:`Chen household`}},p={parameters:{a11y:c},play:async({canvasElement:e})=>{e.querySelector(`.dk-switcher`)?.click()}},m=[`Default`,`Locked`,`WithHeading`,`Open`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    locked: true
  },
  parameters: {
    docs: {
      description: {
        story: 'While the profile has unsaved edits. Switching would throw them away, so the row is disabled and says why.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Chen household'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    a11y: openMenuA11y
  },
  play: async ({
    canvasElement
  }) => {
    canvasElement.querySelector<HTMLButtonElement>('.dk-switcher')?.click();
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{u as Default,d as Locked,p as Open,f as WithHeading,m as __namedExportsOrder,l as default};