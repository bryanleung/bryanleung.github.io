import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,F as n,O as r,T as i,n as a}from"./iframe-DjIwxEIE.js";import{Ft as o,Vn as s}from"./Icon-d1EWM7a5.js";import{n as c,t as l}from"./Button-DF2xn1z7.js";import{n as u,t as d}from"./Input-DvuKxFIz.js";import{n as f,t as p}from"./FormField-DiLSPQva.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),c(),f(),u(),r(),a(),m={title:`Components/ConfirmDialog`,component:i,args:{open:!0,title:`Delete 24 gifts from this batch?`,description:`24 gifts totaling $1,860.00 will be removed. Posted batches can't be deleted.`,confirmLabel:`Delete 24 gifts`,cancelLabel:`Keep batch`,danger:!0,loading:!1,width:440},argTypes:{width:{control:`inline-radio`,options:[440,520,640]}},parameters:{docs:{story:{inline:!1,iframeHeight:380},description:{component:`Confirmations and short forms over a 40% Night scrim. It's UModal with
Dusk's overrides: 440px wide (up to 640 for a form), radius-xl,
shadow-dialog, a dialog title, a sentence or two, then the way out and the
action on the right.

When it's destructive, name exactly what's going away: "Delete 24 gifts
from this batch?" The solid red button only lives inside this dialog.`}}},render:e=>({components:{DkConfirmDialog:i,UButton:l},setup:()=>({args:e,open:s(e.open)}),template:`
      <div>
        <UButton :label="args.danger ? 'Delete batch' : 'Post batch'" :color="args.danger ? 'error' : 'primary'" :variant="args.danger ? 'outline' : 'solid'" @click="open = true" />
        <DkConfirmDialog v-bind="args" v-model:open="open" @confirm="open = false" />
      </div>`})},h={},g={args:{title:`Post this batch?`,description:`$4,210.00 goes to 3 funds and syncs to QuickBooks. You can still reopen it until Sunday night.`,confirmLabel:`Post batch`,cancelLabel:`Not yet`,danger:!1}},_={args:{title:`Post this batch?`,description:`Posting $4,210.00 to 3 funds.`,confirmLabel:`Post batch`,cancelLabel:`Not yet`,danger:!1,loading:!0}},v={args:{title:`Add a gift`,description:void 0,confirmLabel:`Add gift`,cancelLabel:`Cancel`,danger:!1,width:520},parameters:{docs:{story:{inline:!1,iframeHeight:460}}},render:e=>({components:{DkConfirmDialog:i,UFormField:p,UInput:d,DkCurrencyInput:n},setup:()=>({args:e,open:s(!0),amount:s(50)}),template:`
      <DkConfirmDialog v-bind="args" v-model:open="open">
        <div class="grid gap-4">
          <UFormField label="Envelope number"><UInput model-value="0412" class="w-full" /></UFormField>
          <UFormField label="Amount"><DkCurrencyInput v-model="amount" /></UFormField>
        </div>
      </DkConfirmDialog>`})},y={parameters:{docs:{description:{story:`Below bp-phone the two buttons sit side by side at 50/50, the primary on the right, each at least 44px tall.`}}},globals:{viewport:{value:`phone`,isRotated:!1}}},b={parameters:{docs:{description:{story:`A label too long for half the row wraps onto a second line inside its button. The button stays at half width.`}}},globals:{viewport:{value:`phone`,isRotated:!1}},args:{title:`Generate the 2026 receipts?`,description:`248 members get a receipt for every gift in 2026.`,confirmLabel:`Generate and download`,cancelLabel:`Not yet`,danger:!1}},x={parameters:{docs:{description:{story:`One button runs full width on a phone. It never stays small on the right. This one is UModal with a single button in its footer.`}}},globals:{viewport:{value:`phone`,isRotated:!1}},render:()=>({components:{UModal:t,UButton:l},setup:()=>({open:s(!0)}),template:`
      <div>
        <UButton label="Download receipt" color="neutral" variant="outline" @click="open = true" />
        <UModal v-model:open="open" title="Receipt downloaded" description="The 2026 receipt for Grace Chen is in your downloads." :close="false">
          <template #footer><UButton label="Done" @click="open = false" /></template>
        </UModal>
      </div>`})},S=[`Destructive`,`Confirm`,`Working`,`ShortForm`,`Phone`,`PhoneLongLabels`,`PhoneOneButton`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Post this batch?',
    description: '$4,210.00 goes to 3 funds and syncs to QuickBooks. You can still reopen it until Sunday night.',
    confirmLabel: 'Post batch',
    cancelLabel: 'Not yet',
    danger: false
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Post this batch?',
    description: 'Posting $4,210.00 to 3 funds.',
    confirmLabel: 'Post batch',
    cancelLabel: 'Not yet',
    danger: false,
    loading: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Below bp-phone the two buttons sit side by side at 50/50, the primary on the right, each at least 44px tall.'
      }
    }
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'A label too long for half the row wraps onto a second line inside its button. The button stays at half width.'
      }
    }
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  args: {
    title: 'Generate the 2026 receipts?',
    description: '248 members get a receipt for every gift in 2026.',
    confirmLabel: 'Generate and download',
    cancelLabel: 'Not yet',
    danger: false
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'One button runs full width on a phone. It never stays small on the right. This one is UModal with a single button in its footer.'
      }
    }
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  render: () => ({
    components: {
      UModal,
      UButton
    },
    setup: () => ({
      open: ref(true)
    }),
    template: \`
      <div>
        <UButton label="Download receipt" color="neutral" variant="outline" @click="open = true" />
        <UModal v-model:open="open" title="Receipt downloaded" description="The 2026 receipt for Grace Chen is in your downloads." :close="false">
          <template #footer><UButton label="Done" @click="open = false" /></template>
        </UModal>
      </div>\`
  })
}`,...x.parameters?.docs?.source}}}})))()}C();export{g as Confirm,h as Destructive,y as Phone,b as PhoneLongLabels,x as PhoneOneButton,v as ShortForm,_ as Working,S as __namedExportsOrder,m as default};