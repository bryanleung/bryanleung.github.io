import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{L as t,V as n,et as r,n as i}from"./iframe-DjIwxEIE.js";import{Ft as a,rn as o}from"./Icon-d1EWM7a5.js";import{n as s,t as c}from"./Button-DF2xn1z7.js";import{n as l,t as u}from"./Input-DvuKxFIz.js";import{n as d,t as f}from"./data-FXy99k09.js";var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{a(),s(),l(),i(),d(),p=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e),m={title:`Components/DataTable`,component:n,args:{data:f,columns:[{accessorKey:`name`,header:`Batch`,cell:({row:e})=>o(`span`,{class:`font-medium text-dk-text-strong`},e.original.name)},{accessorKey:`date`,header:`Date`,cell:({row:e})=>o(`span`,{class:`dk-num text-sm text-dk-text-2`},e.original.date)},{accessorKey:`envelopes`,header:`Envelopes`},{accessorKey:`status`,header:`Status`,cell:({row:e})=>o(t,{status:e.original.status})},{accessorKey:`total`,header:`Total`,cell:({row:e})=>p(e.original.total)}],numericColumns:[`envelopes`,`total`],phoneColumns:[`name`,`total`],rowKey:`id`,title:`Offering batches`,loading:!1},render:e=>({components:{DkDataTable:n,UButton:c,UInput:u},setup:()=>{let{t}=r();return{args:e,t}},template:`
      <DkDataTable v-bind="args">
        <template #toolbar>
          <UInput icon="i-lucide-search" placeholder="Find a batch" size="sm" aria-label="Find a batch" />
          <UButton label="Export" icon="i-lucide-download" size="sm" color="neutral" variant="outline" />
        </template>
        <template #footer>
          <span>{{ t.table.rows(args.data.length) }}</span>
          <span class="dk-num text-dk-text-strong">$11,121.75</span>
        </template>
      </DkDataTable>`}),parameters:{docs:{description:{component:`UTable inside a dk-panel: 56px rows, a divider between them, uppercase
column headers on panel-2, and mono tabular figures for amounts. Below
bp-phone only the name and the amount or status stay. Switch the viewport
to Phone to see it.`}}}},h={},g={args:{freshKeys:[`B-1126`]},parameters:{docs:{description:{story:"A row that just changed gets the `fresh` ground."}}}},_={args:{loading:!0}},v={args:{data:[],emptyTitle:`No batches this week`,emptyDescription:`Batches show up here once counting starts.`}},y={args:{title:void 0}},b={globals:{viewport:{value:`phone`,isRotated:!1}}},x=[`Default`,`FreshRow`,`Loading`,`Empty`,`NoHeader`,`Phone`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    freshKeys: ['B-1126']
  },
  parameters: {
    docs: {
      description: {
        story: 'A row that just changed gets the \`fresh\` ground.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    data: [],
    emptyTitle: 'No batches this week',
    emptyDescription: 'Batches show up here once counting starts.'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{h as Default,v as Empty,g as FreshRow,_ as Loading,y as NoHeader,b as Phone,x as __namedExportsOrder,m as default};