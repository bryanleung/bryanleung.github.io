import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_ as t,h as n,l as r,n as i,v as a}from"./iframe-D5g5fViK.js";import{Ht as o,qn as s}from"./Avatar-CZW0DzOr.js";import{n as c,t as l}from"./Button-C8qoaXXq.js";import{n as u,t as d}from"./FormField-CTfE3E5O.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{o(),c(),u(),a(),i(),f={title:`Components/ConfirmDialog`,component:r,args:{open:!0,title:`Delete 24 gifts from this batch?`,description:`24 gifts totaling $1,860.00 will be removed. Posted batches can't be deleted.`,confirmLabel:`Delete 24 gifts`,cancelLabel:`Keep batch`,danger:!0,loading:!1,width:440},argTypes:{width:{control:`inline-radio`,options:[440,520,640]}},parameters:{docs:{story:{inline:!1,iframeHeight:380},description:{component:`Confirmations and short forms over a 40% Night scrim. It's UModal with
Dusk's overrides: 440px wide (up to 640 for a form), radius-xl,
shadow-dialog, a dialog title, a sentence or two, then the way out and the
action on the right.

When it's destructive, name exactly what's going away: "Delete 24 gifts
from this batch?" The solid red button only lives inside this dialog.`}}},render:e=>({components:{DkConfirmDialog:r,UButton:l},setup:()=>({args:e,open:s(e.open)}),template:`
      <div>
        <UButton :label="args.danger ? 'Delete batch' : 'Post batch'" :color="args.danger ? 'error' : 'primary'" :variant="args.danger ? 'outline' : 'solid'" @click="open = true" />
        <DkConfirmDialog v-bind="args" v-model:open="open" @confirm="open = false" />
      </div>`})},p={},m={args:{title:`Post this batch?`,description:`$4,210.00 goes to 3 funds and syncs to QuickBooks. You can still reopen it until Sunday night.`,confirmLabel:`Post batch`,cancelLabel:`Not yet`,danger:!1}},h={args:{title:`Post this batch?`,description:`Posting $4,210.00 to 3 funds.`,confirmLabel:`Post batch`,cancelLabel:`Not yet`,danger:!1,loading:!0}},g={args:{title:`Add a gift`,description:void 0,confirmLabel:`Add gift`,cancelLabel:`Cancel`,danger:!1,width:520},parameters:{docs:{story:{inline:!1,iframeHeight:460}}},render:e=>({components:{DkConfirmDialog:r,UFormField:d,UInput:t,DkCurrencyInput:n},setup:()=>({args:e,open:s(!0),amount:s(50)}),template:`
      <DkConfirmDialog v-bind="args" v-model:open="open">
        <div class="grid gap-4">
          <UFormField label="Envelope number"><UInput model-value="0412" class="w-full" /></UFormField>
          <UFormField label="Amount"><DkCurrencyInput v-model="amount" /></UFormField>
        </div>
      </DkConfirmDialog>`})},_={globals:{viewport:{value:`phone`,isRotated:!1}}},v=[`Destructive`,`Confirm`,`Working`,`ShortForm`,`Phone`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Post this batch?',
    description: '$4,210.00 goes to 3 funds and syncs to QuickBooks. You can still reopen it until Sunday night.',
    confirmLabel: 'Post batch',
    cancelLabel: 'Not yet',
    danger: false
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Post this batch?',
    description: 'Posting $4,210.00 to 3 funds.',
    confirmLabel: 'Post batch',
    cancelLabel: 'Not yet',
    danger: false,
    loading: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Add a gift',
    description: undefined,
    confirmLabel: 'Add gift',
    cancelLabel: 'Cancel',
    danger: false,
    width: 520
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: 460
      }
    }
  },
  render: args => ({
    components: {
      DkConfirmDialog,
      UFormField,
      UInput,
      DkCurrencyInput
    },
    setup: () => ({
      args,
      open: ref(true),
      amount: ref<number | null>(50)
    }),
    template: \`
      <DkConfirmDialog v-bind="args" v-model:open="open">
        <div class="grid gap-4">
          <UFormField label="Envelope number"><UInput model-value="0412" class="w-full" /></UFormField>
          <UFormField label="Amount"><DkCurrencyInput v-model="amount" /></UFormField>
        </div>
      </DkConfirmDialog>\`
  })
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Confirm,p as Destructive,_ as Phone,g as ShortForm,h as Working,v as __namedExportsOrder,f as default};