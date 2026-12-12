import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,k as n,n as r}from"./iframe-BQau_e4s.js";import{Ft as i,Hn as a}from"./Icon-McKZ7wQ-.js";import{n as o,t as s}from"./Button-tt3G0r-i.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{i(),o(),r(),c=[`Esther Fong`,`Aaron Lau`,`Isaac Kwok`,`Joshua Tsai`,`Mia Tan`,`Ruth Yeung`,`Ethan Chen`,`Noah Huang`,`Olivia Chan`,`Chloe Wong`,`Daniel Cho`,`Lydia Chen`,`Caleb Chen`,`Hannah Lee`,`Samuel Ng`,`Grace Ho`],l={title:`Components/DetailDialog`,component:n,args:{open:!0,title:`Sun, Oct 18`,subtitle:`Sunday School · 10:30 service`,width:440},argTypes:{width:{control:`inline-radio`,options:[440,520]}},parameters:{docs:{story:{inline:!1,iframeHeight:520},description:{component:`What's behind a stat, a row or a chart bar, on a phone. A title, a
one-line subtitle and a close button, then a body that scrolls on its own,
so there's never scrolling inside scrolling. Centered, with space-4 at the
sides, and never taller than the screen.

Show the same information the desktop screen does, folded so a thumb can
reach it. If it leads somewhere, the \`action\` slot puts a full-width button
at the end. We tried a bottom sheet for this first and went with a dialog.`}}},render:e=>({components:{DkDetailDialog:n,DkStat:t,UButton:s},setup:()=>({args:e,open:a(e.open)}),template:`
      <div>
        <UButton label="Open session" color="neutral" variant="outline" @click="open = true" />
        <DkDetailDialog v-bind="args" v-model:open="open">
          <div class="grid grid-cols-2 gap-2">
            <DkStat size="sm" label="Attended" value="13" />
            <DkStat size="sm" label="Checked out" value="13" />
            <DkStat size="sm" label="Absent" value="3" />
            <DkStat size="sm" label="Walk-ins" value="1" />
          </div>
          <p class="type-body-sm text-dk-text-2">Submitted 12:20 by Grace Chen</p>
          <template #action><UButton label="Edit attendance" color="neutral" variant="outline" block /></template>
        </DkDetailDialog>
      </div>`})},u={},d={globals:{viewport:{value:`phone`,isRotated:!1}}},f={args:{title:`Attendance by child`,subtitle:`Sessions attended out of 7 · tap a child for details`},globals:{viewport:{value:`phone`,isRotated:!1}},render:e=>({components:{DkDetailDialog:n},setup:()=>({args:e,open:a(!0),children:c}),template:`
      <DkDetailDialog v-bind="args" v-model:open="open">
        <ul class="m-0 list-none p-0">
          <li v-for="(name, i) in children" :key="name" class="flex min-h-12 items-center justify-between border-b border-dk-divider text-[15px]">
            <span class="text-dk-text-strong">{{ name }}</span><span class="dk-num text-dk-muted">{{ Math.max(1, 7 - Math.floor(i / 3)) }}/7</span>
          </li>
        </ul>
      </DkDetailDialog>`})},p=[`Session`,`Phone`,`LongList`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Attendance by child',
    subtitle: 'Sessions attended out of 7 · tap a child for details'
  },
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  },
  render: args => ({
    components: {
      DkDetailDialog
    },
    setup: () => ({
      args,
      open: ref(true),
      children
    }),
    template: \`
      <DkDetailDialog v-bind="args" v-model:open="open">
        <ul class="m-0 list-none p-0">
          <li v-for="(name, i) in children" :key="name" class="flex min-h-12 items-center justify-between border-b border-dk-divider text-[15px]">
            <span class="text-dk-text-strong">{{ name }}</span><span class="dk-num text-dk-muted">{{ Math.max(1, 7 - Math.floor(i / 3)) }}/7</span>
          </li>
        </ul>
      </DkDetailDialog>\`
  })
}`,...f.parameters?.docs?.source},description:{story:`A long list scrolls inside the dialog. The page behind it stays put.`,...f.parameters?.docs?.description}}}})))()}m();export{f as LongList,d as Phone,u as Session,p as __namedExportsOrder,l as default};