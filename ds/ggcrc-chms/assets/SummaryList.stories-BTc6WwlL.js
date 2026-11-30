import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,j as n,l as r,n as i,s as a}from"./iframe-BezQ5bDq.js";import{Bn as o,Pt as s}from"./Icon-ChcXxaG1.js";import{n as c,t as l}from"./Button-CTcraOXg.js";import{n as u,t as d}from"./Progress-ChVxQEp9.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{s(),u(),c(),i(),f={title:`Components/SummaryList`,component:a,args:{label:`What the ZIP will have`,variant:`view`},parameters:{docs:{description:{component:`A bordered list of count rows that says exactly what's in something. Lead
with the number. Rows can be plain (view), DkCheckRow (select), file rows
with a status badge, or one standalone status row for a job that outlives
the page. Stack the English and Chinese labels, never one line.`}}}},p=[{id:`members`,label:`Members`,zh:`會友`,count:`248`,file:`members.csv`,detail:`names, contacts, custom fields`},{id:`households`,label:`Households`,zh:`家庭`,count:`96`,file:`households.csv`,detail:`who lives together, addresses`},{id:`giving`,label:`Giving records`,zh:`奉獻紀錄`,count:`1,892`,file:`giving.csv`,detail:`every gift since Jan 2021`},{id:`batches`,label:`Offering batches`,zh:`奉獻批次`,count:`104`,file:`offering-batches.csv`,detail:`counted and posted, with totals`},{id:`attendance`,label:`Attendance`,zh:`出席紀錄`,count:`3,410`,file:`attendance.csv`,detail:`check-ins by service`}],m={render:e=>({components:{DkSummaryList:a,DkSummaryRow:t,DkStatusBadge:n},setup:()=>({args:e,TYPES:p}),template:`
      <div class="max-w-2xl">
        <DkSummaryList v-bind="args">
          <DkSummaryRow v-for="t in TYPES" :key="t.id" dot :off="t.id === 'attendance'" :label="t.label" :label-zh="t.zh" :count="t.count" :file="t.file" :detail="t.detail">
            <template #trailing><DkStatusBadge v-if="t.id === 'attendance'" status="notIncluded" plain /></template>
          </DkSummaryRow>
          <template #footer>Plus <span class="dk-num">README.txt</span> with every file and count. Never included: passwords or saved cards.</template>
        </DkSummaryList>
      </div>`})},h={args:{label:`What this import will do`},render:e=>({components:{DkSummaryList:a,DkSummaryRow:t},setup:()=>({args:e}),template:`
      <div class="max-w-2xl">
        <DkSummaryList v-bind="args">
          <DkSummaryRow dot count="231" label="new members will be added" detail="They don't match anyone already in the directory." />
          <DkSummaryRow dot count="9" off label="are exact duplicates and will be skipped" detail="Same name, birth date and contact details as an existing member." />
          <DkSummaryRow dot count="3" label="have problems and can't be imported" note="Fix them in the spreadsheet and import those rows again." />
        </DkSummaryList>
      </div>`})},g={args:{label:`Data types in the export`,variant:`select`},render:e=>({components:{DkSummaryList:a,DkCheckRow:r,DkStatusBadge:n},setup:()=>({args:e,TYPES:p,on:o({members:!0,households:!0,giving:!0,batches:!0,attendance:!1})}),template:`
      <div class="max-w-2xl">
        <DkSummaryList v-bind="args">
          <DkCheckRow
            v-for="t in TYPES" :key="t.id" include-prefix
            :label="t.label" :label-zh="t.zh" :count="t.count" :file="t.file" :detail="t.detail"
            :checked="on[t.id]" @update:checked="(v) => (on[t.id] = v === true)"
            :locked="t.id === 'batches' && on.giving" :note="t.id === 'batches' && on.giving ? 'Needed by giving records' : undefined"
          >
            <template #trailing><DkStatusBadge v-if="!on[t.id]" status="notIncluded" plain /></template>
          </DkCheckRow>
        </DkSummaryList>
      </div>`})},_={args:{label:`Files`},render:e=>({components:{DkSummaryList:a,DkSummaryRow:t,DkStatusBadge:n},setup:()=>({args:e}),template:`
      <div class="max-w-sm">
        <DkSummaryList v-bind="args">
          <DkSummaryRow variant="file" label="members.csv" count="248"><template #trailing><DkStatusBadge status="done" /></template></DkSummaryRow>
          <DkSummaryRow variant="file" label="giving.csv" count="1,892"><template #trailing><DkStatusBadge status="writing" /></template></DkSummaryRow>
          <DkSummaryRow variant="file" label="attendance.csv" count="3,410"><template #trailing><DkStatusBadge status="fileFailed" /></template></DkSummaryRow>
          <DkSummaryRow variant="file" label="README.txt" count="8 files"><template #trailing><DkStatusBadge status="waiting" /></template></DkSummaryRow>
        </DkSummaryList>
      </div>`})},v={parameters:{docs:{description:{story:`A job that outlives the page. One small action at most. Download is primary only when the page's own start button has stepped down to secondary. No role="status" on the row.`}}},render:()=>({components:{DkSummaryRow:t,DkStatusBadge:n,UButton:l},template:`
      <div class="flex max-w-2xl flex-col gap-3">
        <DkSummaryRow variant="status" label="Full export" detail="Started today at 2:14 PM · we'll email you when it's ready">
          <template #badge><DkStatusBadge status="preparing" /></template>
          <template #trailing><UButton size="sm" color="neutral" variant="outline" label="Stop" /></template>
        </DkSummaryRow>
        <DkSummaryRow variant="status" label="Full export" detail="1.4 MB · expires Sun, Dec 6 · logged: Grace Chen, Nov 29, 2:14 PM">
          <template #badge><DkStatusBadge status="ready" /></template>
          <template #trailing><UButton size="sm" label="Download ZIP" to="#" download="sample-community-church-full-export-2026-11-29.zip" /></template>
        </DkSummaryRow>
        <DkSummaryRow variant="status" label="Full export" detail="This export expired on Dec 6. Start a new one below.">
          <template #badge><DkStatusBadge status="expired" /></template>
        </DkSummaryRow>
      </div>`})},y={parameters:{docs:{description:{story:`A Preparing export with its progress under the main line (dk-summary-row--stack). Press Stop for the inline confirm; its two buttons belong to the confirm and go away with it. On a phone every button in the row is 44px.`}}},render:()=>({components:{DkSummaryRow:t,DkStatusBadge:n,UButton:l,UProgress:d},setup:()=>({asking:o(!1),announce:o(``)}),template:`
      <div class="max-w-2xl">
        <DkSummaryRow variant="status" label="Full export" detail="Started today at 2:14 PM">
          <template #badge><DkStatusBadge status="preparing" /></template>
          <template #trailing><UButton v-if="!asking" size="sm" color="neutral" variant="outline" label="Stop" @click="asking = true" /></template>
          <UProgress :model-value="31" aria-label="Export progress" aria-valuetext="1 of 8 files, about 4 minutes left" />
          <span class="type-caption tabular-nums text-dk-muted">1 of 8 files · about 4 min left · we'll email you</span>
          <div v-if="asking" class="dk-banner dk-banner--warn flex-col">
            <span class="font-semibold">Stop this export? 3 minutes of work will be lost.</span>
            <div class="flex flex-wrap justify-end gap-2 self-stretch">
              <UButton size="sm" color="neutral" variant="outline" label="Keep going" @click="asking = false" />
              <UButton size="sm" color="error" variant="outline" label="Stop export" @click="asking = false; announce = 'Export stopped. Nothing was exported.'" />
            </div>
          </div>
        </DkSummaryRow>
        <div class="sr-only" role="status" aria-live="polite">{{ announce }}</div>
      </div>`})},b={...y,globals:{viewport:{value:`phone`,isRotated:!1}}},x={...m,globals:{viewport:{value:`phone`,isRotated:!1}}},S={...m,globals:{theme:`dark`}},C=[`ExportContents`,`ImportReview`,`Select`,`Files`,`StatusRow`,`StackedStatusRow`,`StackedStatusRowPhone`,`Phone`,`Dark`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      DkSummaryList,
      DkSummaryRow,
      DkStatusBadge
    },
    setup: () => ({
      args,
      TYPES
    }),
    template: \`
      <div class="max-w-2xl">
        <DkSummaryList v-bind="args">
          <DkSummaryRow v-for="t in TYPES" :key="t.id" dot :off="t.id === 'attendance'" :label="t.label" :label-zh="t.zh" :count="t.count" :file="t.file" :detail="t.detail">
            <template #trailing><DkStatusBadge v-if="t.id === 'attendance'" status="notIncluded" plain /></template>
          </DkSummaryRow>
          <template #footer>Plus <span class="dk-num">README.txt</span> with every file and count. Never included: passwords or saved cards.</template>
        </DkSummaryList>
      </div>\`
  })
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'What this import will do'
  },
  render: args => ({
    components: {
      DkSummaryList,
      DkSummaryRow
    },
    setup: () => ({
      args
    }),
    template: \`
      <div class="max-w-2xl">
        <DkSummaryList v-bind="args">
          <DkSummaryRow dot count="231" label="new members will be added" detail="They don't match anyone already in the directory." />
          <DkSummaryRow dot count="9" off label="are exact duplicates and will be skipped" detail="Same name, birth date and contact details as an existing member." />
          <DkSummaryRow dot count="3" label="have problems and can't be imported" note="Fix them in the spreadsheet and import those rows again." />
        </DkSummaryList>
      </div>\`
  })
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Data types in the export',
    variant: 'select'
  },
  render: args => ({
    components: {
      DkSummaryList,
      DkCheckRow,
      DkStatusBadge
    },
    setup: () => ({
      args,
      TYPES,
      on: ref<Record<string, boolean>>({
        members: true,
        households: true,
        giving: true,
        batches: true,
        attendance: false
      })
    }),
    template: \`
      <div class="max-w-2xl">
        <DkSummaryList v-bind="args">
          <DkCheckRow
            v-for="t in TYPES" :key="t.id" include-prefix
            :label="t.label" :label-zh="t.zh" :count="t.count" :file="t.file" :detail="t.detail"
            :checked="on[t.id]" @update:checked="(v) => (on[t.id] = v === true)"
            :locked="t.id === 'batches' && on.giving" :note="t.id === 'batches' && on.giving ? 'Needed by giving records' : undefined"
          >
            <template #trailing><DkStatusBadge v-if="!on[t.id]" status="notIncluded" plain /></template>
          </DkCheckRow>
        </DkSummaryList>
      </div>\`
  })
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Files'
  },
  render: args => ({
    components: {
      DkSummaryList,
      DkSummaryRow,
      DkStatusBadge
    },
    setup: () => ({
      args
    }),
    template: \`
      <div class="max-w-sm">
        <DkSummaryList v-bind="args">
          <DkSummaryRow variant="file" label="members.csv" count="248"><template #trailing><DkStatusBadge status="done" /></template></DkSummaryRow>
          <DkSummaryRow variant="file" label="giving.csv" count="1,892"><template #trailing><DkStatusBadge status="writing" /></template></DkSummaryRow>
          <DkSummaryRow variant="file" label="attendance.csv" count="3,410"><template #trailing><DkStatusBadge status="fileFailed" /></template></DkSummaryRow>
          <DkSummaryRow variant="file" label="README.txt" count="8 files"><template #trailing><DkStatusBadge status="waiting" /></template></DkSummaryRow>
        </DkSummaryList>
      </div>\`
  })
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'A job that outlives the page. One small action at most. Download is primary only when the page\\'s own start button has stepped down to secondary. No role="status" on the row.'
      }
    }
  },
  render: () => ({
    components: {
      DkSummaryRow,
      DkStatusBadge,
      UButton
    },
    template: \`
      <div class="flex max-w-2xl flex-col gap-3">
        <DkSummaryRow variant="status" label="Full export" detail="Started today at 2:14 PM · we'll email you when it's ready">
          <template #badge><DkStatusBadge status="preparing" /></template>
          <template #trailing><UButton size="sm" color="neutral" variant="outline" label="Stop" /></template>
        </DkSummaryRow>
        <DkSummaryRow variant="status" label="Full export" detail="1.4 MB · expires Sun, Dec 6 · logged: Grace Chen, Nov 29, 2:14 PM">
          <template #badge><DkStatusBadge status="ready" /></template>
          <template #trailing><UButton size="sm" label="Download ZIP" to="#" download="sample-community-church-full-export-2026-11-29.zip" /></template>
        </DkSummaryRow>
        <DkSummaryRow variant="status" label="Full export" detail="This export expired on Dec 6. Start a new one below.">
          <template #badge><DkStatusBadge status="expired" /></template>
        </DkSummaryRow>
      </div>\`
  })
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'A Preparing export with its progress under the main line (dk-summary-row--stack). Press Stop for the inline confirm; its two buttons belong to the confirm and go away with it. On a phone every button in the row is 44px.'
      }
    }
  },
  render: () => ({
    components: {
      DkSummaryRow,
      DkStatusBadge,
      UButton,
      UProgress
    },
    setup: () => ({
      asking: ref(false),
      announce: ref('')
    }),
    template: \`
      <div class="max-w-2xl">
        <DkSummaryRow variant="status" label="Full export" detail="Started today at 2:14 PM">
          <template #badge><DkStatusBadge status="preparing" /></template>
          <template #trailing><UButton v-if="!asking" size="sm" color="neutral" variant="outline" label="Stop" @click="asking = true" /></template>
          <UProgress :model-value="31" aria-label="Export progress" aria-valuetext="1 of 8 files, about 4 minutes left" />
          <span class="type-caption tabular-nums text-dk-muted">1 of 8 files · about 4 min left · we'll email you</span>
          <div v-if="asking" class="dk-banner dk-banner--warn flex-col">
            <span class="font-semibold">Stop this export? 3 minutes of work will be lost.</span>
            <div class="flex flex-wrap justify-end gap-2 self-stretch">
              <UButton size="sm" color="neutral" variant="outline" label="Keep going" @click="asking = false" />
              <UButton size="sm" color="error" variant="outline" label="Stop export" @click="asking = false; announce = 'Export stopped. Nothing was exported.'" />
            </div>
          </div>
        </DkSummaryRow>
        <div class="sr-only" role="status" aria-live="polite">{{ announce }}</div>
      </div>\`
  })
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...StackedStatusRow,
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...ExportContents,
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...ExportContents,
  globals: {
    theme: 'dark'
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Dark,m as ExportContents,_ as Files,h as ImportReview,x as Phone,g as Select,y as StackedStatusRow,b as StackedStatusRowPhone,v as StatusRow,C as __namedExportsOrder,f as default};