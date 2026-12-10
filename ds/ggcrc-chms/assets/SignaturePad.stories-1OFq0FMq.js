import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,n as r}from"./iframe-B_QsSh5K.js";import{Ft as i,Gt as a,Hn as o}from"./Icon-McKZ7wQ-.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{i(),r(),s={title:`Components/SignaturePad`,component:t,args:{label:`Signature`,disabled:!1,invalid:!1},render:e=>({components:{DkSignaturePad:t},setup(){let t=o(null);return{args:e,sig:t,svg:a(()=>t.value?n(t.value):``)}},template:`<div class="flex flex-col gap-6 max-w-xl">
      <DkSignaturePad v-bind="args" v-model="sig" />
      <div class="text-sm text-dk-muted">Prints as:</div>
      <div class="h-10 w-36 rounded border border-dk-line bg-white" v-html="svg" />
    </div>`}),parameters:{docs:{description:{component:`A signature, drawn or typed, the artifact's dk-sig. Draw on the pad with a
mouse, pen or finger, or switch to Type for a name in a script face. Type
is the keyboard path. The story shows the SVG that would print.`}}}},c={},l={render:e=>({components:{DkSignaturePad:t},setup:()=>({args:e,sig:o({kind:`typed`,name:`Grace Chen`})}),template:`<DkSignaturePad v-bind="args" v-model="sig" />`})},u={args:{disabled:!0}},d={args:{invalid:!0,hint:`Sign before you save.`}},f=[`Empty`,`Typed`,`Disabled`,`Invalid`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkSignaturePad
    },
    setup: () => ({
      args,
      sig: ref<DkSignature | null>({
        kind: 'typed',
        name: 'Grace Chen'
      })
    }),
    template: \`<DkSignaturePad v-bind="args" v-model="sig" />\`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    hint: 'Sign before you save.'
  }
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Disabled,c as Empty,d as Invalid,l as Typed,f as __namedExportsOrder,s as default};