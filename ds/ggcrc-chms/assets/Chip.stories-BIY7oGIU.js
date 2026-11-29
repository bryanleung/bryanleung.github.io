import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,n}from"./iframe-C8oCsHIm.js";import{Ht as r,qn as i}from"./Avatar-DTDgg8bn.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),n(),a={title:`Components/Chip`,component:t,args:{label:`Posted`,pressed:!1,disabled:!1},parameters:{docs:{description:{component:`Chips filter a list or pick a preset amount. A pressed chip fills with
Night, not Dusk blue, so blue stays for actions. 32px tall, pill-shaped,
a real button with aria-pressed.`}}}},o={},s={args:{pressed:!0}},c={args:{label:`Needs attention`,icon:`i-lucide-triangle-alert`,count:2}},l={args:{disabled:!0}},u={parameters:{docs:{description:{story:`Several can be on at once. The count shows how many rows each would keep.`}}},render:()=>({components:{DkChip:t},setup:()=>({filters:i([{label:`Draft`,count:1,on:!1},{label:`Counting`,count:1,on:!0},{label:`Posted`,count:3,on:!0},{label:`Sync failed`,count:1,on:!1}])}),template:`
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filter batches by status">
        <DkChip v-for="f in filters" :key="f.label" v-model:pressed="f.on" :label="f.label" :count="f.count" />
      </div>`})},d={parameters:{docs:{description:{story:`Pick one preset amount, or type your own. Switch Product to Giving for the member app.`}}},render:()=>({components:{DkChip:t},setup:()=>({amounts:[25,50,100,250],picked:i(50)}),template:`
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Gift amount">
          <DkChip
            v-for="a in amounts"
            :key="a"
            :pressed="picked === a"
            class="dk-num"
            @update:pressed="(on) => (picked = on ? a : null)"
          >\${{ a }}</DkChip>
        </div>
        <p class="type-caption text-dk-muted">Picked: <span class="dk-num">{{ picked === null ? 'none' : '$' + picked }}</span></p>
      </div>`})},f=[`Default`,`Pressed`,`WithIconAndCount`,`Disabled`,`Filters`,`PresetAmounts`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Needs attention',
    icon: 'i-lucide-triangle-alert',
    count: 2
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Several can be on at once. The count shows how many rows each would keep.'
      }
    }
  },
  render: () => ({
    components: {
      DkChip
    },
    setup: () => ({
      filters: ref([{
        label: 'Draft',
        count: 1,
        on: false
      }, {
        label: 'Counting',
        count: 1,
        on: true
      }, {
        label: 'Posted',
        count: 3,
        on: true
      }, {
        label: 'Sync failed',
        count: 1,
        on: false
      }])
    }),
    template: \`
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filter batches by status">
        <DkChip v-for="f in filters" :key="f.label" v-model:pressed="f.on" :label="f.label" :count="f.count" />
      </div>\`
  })
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Pick one preset amount, or type your own. Switch Product to Giving for the member app.'
      }
    }
  },
  render: () => ({
    components: {
      DkChip
    },
    setup: () => {
      const amounts = [25, 50, 100, 250];
      const picked = ref<number | null>(50);
      return {
        amounts,
        picked
      };
    },
    template: \`
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Gift amount">
          <DkChip
            v-for="a in amounts"
            :key="a"
            :pressed="picked === a"
            class="dk-num"
            @update:pressed="(on) => (picked = on ? a : null)"
          >\\\${{ a }}</DkChip>
        </div>
        <p class="type-caption text-dk-muted">Picked: <span class="dk-num">{{ picked === null ? 'none' : '$' + picked }}</span></p>
      </div>\`
  })
}`,...d.parameters?.docs?.source}}}})))()}p();export{o as Default,l as Disabled,u as Filters,d as PresetAmounts,s as Pressed,c as WithIconAndCount,f as __namedExportsOrder,a as default};