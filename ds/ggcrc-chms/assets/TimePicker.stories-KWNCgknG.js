import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,y as n}from"./iframe-BQau_e4s.js";import{Ft as r,Gn as i}from"./Icon-McKZ7wQ-.js";import{n as a,t as o}from"./FormField-CSmEESVB.js";var s,c,l,u,d,f,p;function m(){return(m=e((()=>{r(),a(),t(),s={title:`Components/TimePicker`,component:n,args:{size:`md`,align:`start`,disabled:!1,invalid:!1,ariaLabel:`Check-in time`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},align:{control:`inline-radio`,options:[`start`,`end`]}},render:e=>({components:{DkTimePicker:n,UFormField:o},setup:()=>({args:e,time:i(`09:41`)}),template:`
      <div class="max-w-[200px]">
        <UFormField label="Check-in"><DkTimePicker v-bind="args" v-model="time" /></UFormField>
        <p class="type-caption mt-2 text-dk-muted">v-model: <span class="dk-num">{{ time ?? 'null' }}</span></p>
      </div>`}),parameters:{docs:{description:{component:`Type a time in hour / minute / AM-PM segments, or open the clock to pick
from three columns. The picked option fills with Night, like the picked
day in the date picker. Now, Clear and Done sit along the bottom.

Use it in place of input[type="time"]. The browser draws that popup itself
and Dusk can't style it. v-model is 24-hour "HH:MM", or null.`}}}},c={},l={render:e=>({components:{DkTimePicker:n,UFormField:o},setup:()=>({args:e,time:i(null)}),template:`<div class="max-w-[200px]"><UFormField label="Check-out" help="Leave empty if they're still here."><DkTimePicker v-bind="args" v-model="time" aria-label="Check-out time" /></UFormField></div>`})},u={render:e=>({components:{DkTimePicker:n,UFormField:o},setup:()=>({args:e,time:i(`09:15`)}),template:`<div class="max-w-[200px]"><UFormField label="Check-out" error="Check-out is before check-in"><DkTimePicker v-bind="args" v-model="time" aria-label="Check-out time" invalid /></UFormField></div>`})},d={args:{disabled:!0}},f={name:`Attendance row`,parameters:{docs:{description:{story:'Check-in and check-out side by side, the way an Attendance row uses them. Check-out opens from the right edge with `align="end"`.'}}},render:()=>({components:{DkTimePicker:n,UFormField:o},setup:()=>({tin:i(`09:41`),tout:i(`12:05`)}),template:`
      <div class="grid max-w-md grid-cols-2 gap-3">
        <UFormField label="Check-in"><DkTimePicker v-model="tin" aria-label="Check-in time for Chloe Wong" /></UFormField>
        <UFormField label="Check-out"><DkTimePicker v-model="tout" align="end" aria-label="Check-out time for Chloe Wong" /></UFormField>
      </div>`})},p=[`Default`,`Empty`,`Invalid`,`Disabled`,`AttendanceRow`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkTimePicker,
      UFormField
    },
    setup: () => ({
      args,
      time: shallowRef<string | null>(null)
    }),
    template: \`<div class="max-w-[200px]"><UFormField label="Check-out" help="Leave empty if they're still here."><DkTimePicker v-bind="args" v-model="time" aria-label="Check-out time" /></UFormField></div>\`
  })
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkTimePicker,
      UFormField
    },
    setup: () => ({
      args,
      time: shallowRef<string | null>('09:15')
    }),
    template: \`<div class="max-w-[200px]"><UFormField label="Check-out" error="Check-out is before check-in"><DkTimePicker v-bind="args" v-model="time" aria-label="Check-out time" invalid /></UFormField></div>\`
  })
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Attendance row',
  parameters: {
    docs: {
      description: {
        story: 'Check-in and check-out side by side, the way an Attendance row uses them. Check-out opens from the right edge with \`align="end"\`.'
      }
    }
  },
  render: () => ({
    components: {
      DkTimePicker,
      UFormField
    },
    setup: () => ({
      tin: shallowRef<string | null>('09:41'),
      tout: shallowRef<string | null>('12:05')
    }),
    template: \`
      <div class="grid max-w-md grid-cols-2 gap-3">
        <UFormField label="Check-in"><DkTimePicker v-model="tin" aria-label="Check-in time for Chloe Wong" /></UFormField>
        <UFormField label="Check-out"><DkTimePicker v-model="tout" align="end" aria-label="Check-out time for Chloe Wong" /></UFormField>
      </div>\`
  })
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as AttendanceRow,c as Default,d as Disabled,l as Empty,u as Invalid,p as __namedExportsOrder,s as default};