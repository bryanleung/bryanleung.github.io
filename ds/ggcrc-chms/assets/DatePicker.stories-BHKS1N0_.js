import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,C as n,kt as r,n as i,w as a,x as o}from"./iframe-BspO4pH3.js";import{Ft as s,Gn as c}from"./Icon-McKZ7wQ-.js";import{n as l,t as u}from"./FormField-CSmEESVB.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{s(),t(),l(),a(),i(),d={title:`Components/DatePicker`,component:o,args:{size:`md`,disabled:!1,invalid:!1,ariaLabel:`Service date`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]}},render:e=>({components:{DkDatePicker:o,UFormField:u},setup:()=>({args:e,date:c(new r(2026,11,23))}),template:`
      <div class="max-w-xs">
        <UFormField label="Service date"><DkDatePicker v-bind="args" v-model="date" /></UFormField>
        <p class="type-caption mt-2 text-dk-muted">v-model: <span class="dk-num">{{ date ? date.toString() : 'null' }}</span></p>
      </div>`}),parameters:{docs:{description:{component:`Type a date in month / day / year segments, or open the calendar. The
field matches dk-input. In the grid, today is in accent-text, the picked
day fills with Night, and every day is a 44px target.

The calendar follows the Locale toolbar, with Latin numbers either way.
The artifact doesn't spec a date picker, so this is built from its tokens.`}}}},f={},p={render:e=>({components:{DkDatePicker:o,UFormField:u},setup:()=>({args:e,date:c(null)}),template:`<div class="max-w-xs"><UFormField label="Gift date" help="Leave empty to use today."><DkDatePicker v-bind="args" v-model="date" /></UFormField></div>`})},m={render:e=>({components:{DkDatePicker:o,UFormField:u},setup:()=>({args:e,date:c(new r(2027,1,4))}),template:`<div class="max-w-xs"><UFormField label="Service date" error="That's after today. Pick the Sunday the offering was collected."><DkDatePicker v-bind="args" v-model="date" invalid /></UFormField></div>`})},h={args:{disabled:!0}},g={parameters:{docs:{description:{story:`The grid on its own, for a page that needs a calendar always visible.`}}},render:()=>({components:{UCalendar:n},setup:()=>({date:c(new r(2026,11,23))}),template:`<div class="dk-panel inline-block p-3"><UCalendar v-model="date" /></div>`})},_=[`Default`,`Empty`,`Invalid`,`Disabled`,`Calendar`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkDatePicker,
      UFormField
    },
    setup: () => ({
      args,
      date: shallowRef(null)
    }),
    template: \`<div class="max-w-xs"><UFormField label="Gift date" help="Leave empty to use today."><DkDatePicker v-bind="args" v-model="date" /></UFormField></div>\`
  })
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkDatePicker,
      UFormField
    },
    setup: () => ({
      args,
      date: shallowRef(new CalendarDate(2027, 1, 4))
    }),
    template: \`<div class="max-w-xs"><UFormField label="Service date" error="That's after today. Pick the Sunday the offering was collected."><DkDatePicker v-bind="args" v-model="date" invalid /></UFormField></div>\`
  })
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'The grid on its own, for a page that needs a calendar always visible.'
      }
    }
  },
  render: () => ({
    components: {
      UCalendar
    },
    setup: () => ({
      date: shallowRef(new CalendarDate(2026, 11, 23))
    }),
    template: \`<div class="dk-panel inline-block p-3"><UCalendar v-model="date" /></div>\`
  })
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Calendar,f as Default,h as Disabled,p as Empty,m as Invalid,_ as __namedExportsOrder,d as default};