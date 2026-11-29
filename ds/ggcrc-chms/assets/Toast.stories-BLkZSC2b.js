import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-C8oCsHIm.js";import{Ht as r,yn as i}from"./Avatar-DTDgg8bn.js";import{n as a,t as o}from"./Button-BZxq29u1.js";import{n as s,r as c}from"./Toast-fot0pk2u.js";var l,u,d,f;function p(){return(p=e((()=>{r(),a(),c(),n(),l={title:`Nuxt UI/Toast`,component:s,parameters:{docs:{story:{inline:!1,iframeHeight:260},description:{component:`A toast confirms something that just happened, in one line, bottom center,
on the Night surface. Success is quiet and specific: "Batch posted.
$4,210.00 to 3 funds." Errors don't go in toasts; use a banner next to the
thing that failed.

Call useToast().add({ title }) anywhere. With an action ("Undo"), pass
orientation: 'horizontal' so it stays on one line. The app root needs
<UApp :toaster="{ position: 'bottom-center' }">.`}}}},u={render:()=>({components:{UButton:o},setup(){let e=t(),n=()=>e.add({title:`Batch posted. $4,210.00 to 3 funds.`,icon:`i-lucide-circle-check`});return i(n),{post:n,remove:()=>e.add({title:`Envelope 0412 removed from the batch.`,orientation:`horizontal`,actions:[{label:`Undo`,color:`primary`,variant:`link`}]})}},template:`
      <div class="flex flex-wrap gap-3">
        <UButton label="Post batch" @click="post" />
        <UButton label="Remove envelope" color="neutral" variant="outline" @click="remove" />
      </div>`})},d={render:()=>({components:{UButton:o},setup(){let e=t();return i(()=>e.add({title:`Envelope 0412 removed from the batch.`,orientation:`horizontal`,actions:[{label:`Undo`,color:`primary`,variant:`link`}]})),{}},template:`<p class="type-body-sm text-dk-muted">A toast with one action. The Undo link uses the inverse text color on its own.</p>`})},f=[`Live`,`WithUndo`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UButton
    },
    setup() {
      const toast = useToast();
      const post = () => toast.add({
        title: 'Batch posted. $4,210.00 to 3 funds.',
        icon: 'i-lucide-circle-check'
      });
      const remove = () => toast.add({
        title: 'Envelope 0412 removed from the batch.',
        orientation: 'horizontal',
        actions: [{
          label: 'Undo',
          color: 'primary',
          variant: 'link'
        }]
      });
      onMounted(post);
      return {
        post,
        remove
      };
    },
    template: \`
      <div class="flex flex-wrap gap-3">
        <UButton label="Post batch" @click="post" />
        <UButton label="Remove envelope" color="neutral" variant="outline" @click="remove" />
      </div>\`
  })
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UButton
    },
    setup() {
      const toast = useToast();
      onMounted(() => toast.add({
        title: 'Envelope 0412 removed from the batch.',
        orientation: 'horizontal',
        actions: [{
          label: 'Undo',
          color: 'primary',
          variant: 'link'
        }]
      }));
      return {};
    },
    template: \`<p class="type-body-sm text-dk-muted">A toast with one action. The Undo link uses the inverse text color on its own.</p>\`
  })
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Live,d as WithUndo,f as __namedExportsOrder,l as default};