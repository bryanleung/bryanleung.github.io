import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{j as t,l as n,n as r}from"./iframe-BezQ5bDq.js";import{Bn as i,Pt as a,Ut as o}from"./Icon-ChcXxaG1.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),r(),s={title:`Components/CheckRow`,component:n,args:{label:`Giving records`,labelZh:`奉獻紀錄`,count:`1,892`,file:`giving.csv`,detail:`every gift since Jan 2021`,checked:!0,locked:!1,disabled:!1,compact:!1,includePrefix:!0},render:e=>({components:{DkCheckRow:n},setup:()=>({args:e}),template:`<div class="dk-summary max-w-2xl"><DkCheckRow v-bind="args" v-model:checked="args.checked" /></div>`}),parameters:{docs:{description:{component:`A row that toggles as a whole, the artifact's dk-check-row. The whole row
is the target, at least 64px tall. Checked is Night. A locked row is on but
can't be turned off, and says why. Put rows in a dk-summary list with
role="group" and a label.`}}}},c={},l={args:{checked:!1}},u={args:{label:`Offering batches`,labelZh:`奉獻批次`,count:`104`,file:`offering-batches.csv`,detail:`counted and posted, with totals`,locked:!0,note:`Needed by giving records`}},d={args:{disabled:!0,checked:!1}},f={args:{label:`Make Chinese names open correctly in Excel`,labelZh:void 0,count:void 0,file:void 0,detail:void 0,compact:!0,includePrefix:!1},render:e=>({components:{DkCheckRow:n},setup:()=>({args:e}),template:`<div class="max-w-md"><DkCheckRow v-bind="args" v-model:checked="args.checked" /></div>`})},p=[{id:`members`,label:`Members`,zh:`會友`,count:`248`,file:`members.csv`,detail:`names, contacts, custom fields`},{id:`households`,label:`Households`,zh:`家庭`,count:`96`,file:`households.csv`,detail:`who lives together, addresses`},{id:`giving`,label:`Giving records`,zh:`奉獻紀錄`,count:`1,892`,file:`giving.csv`,detail:`every gift since Jan 2021`},{id:`batches`,label:`Offering batches`,zh:`奉獻批次`,count:`104`,file:`offering-batches.csv`,detail:`counted and posted, with totals`},{id:`attendance`,label:`Attendance`,zh:`出席紀錄`,count:`3,410`,file:`attendance.csv`,detail:`check-ins by service`}],m={parameters:{docs:{description:{story:`Offering batches stay in while giving records are in. Pressing the locked row announces why.`}}},render:()=>({components:{DkCheckRow:n,DkStatusBadge:t},setup(){let e=i(Object.fromEntries(p.map(e=>[e.id,!0]))),t=i(``),n=o(()=>p.filter(t=>e.value[t.id]).length),r=o(()=>n.value===p.length||n.value!==0&&`mixed`);return{TYPES:p,on:e,all:r,setAll:n=>{let r=n===!0;p.forEach(t=>e.value[t.id]=r),t.value=r?`All data included.`:`Everything left out.`},set:(n,r)=>{e.value[n]=r===!0,n===`giving`&&r===!0&&(e.value.batches=!0),t.value=`${p.find(e=>e.id===n)?.label} ${r===!0?`included`:`left out`}.`},announce:t}},template:`
      <div class="max-w-2xl">
        <div class="dk-summary" role="group" aria-label="Data types in the export">
          <DkCheckRow label="All data" label-zh="全部資料" :checked="all" class="bg-dk-panel-2" @update:checked="setAll" />
          <DkCheckRow
            v-for="t in TYPES" :key="t.id"
            :label="t.label" :label-zh="t.zh" :count="t.count" :file="t.file" :detail="t.detail" include-prefix
            :checked="on[t.id]"
            :locked="t.id === 'batches' && on.giving"
            :note="t.id === 'batches' && on.giving ? 'Needed by giving records' : undefined"
            @update:checked="(v) => set(t.id, v)"
            @locked="announce = 'Offering batches stay in while giving records are in.'"
          >
            <template #trailing><DkStatusBadge v-if="!on[t.id]" status="notIncluded" plain /></template>
          </DkCheckRow>
        </div>
        <div class="sr-only" role="status" aria-live="polite">{{ announce }}</div>
      </div>`})},h={args:{label:`Congregations`,labelZh:`堂會（英語、粵語、國語、青少年）`,count:`284,117`,detail:`English, 粵語堂, 國語堂, 青少年團契, with service times and the people who lead each one`},render:e=>({components:{DkCheckRow:n},setup:()=>({args:e}),template:`<div class="dk-summary max-w-sm" style="--dk-count-w: 84px"><DkCheckRow v-bind="args" v-model:checked="args.checked" /></div>`})},g={globals:{viewport:{value:`phone`,isRotated:!1}}},_={globals:{theme:`dark`}},v=[`Default`,`Off`,`Locked`,`Disabled`,`Compact`,`GroupWithSelectAll`,`LongText`,`Phone`,`Dark`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    checked: false
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Offering batches',
    labelZh: '奉獻批次',
    count: '104',
    file: 'offering-batches.csv',
    detail: 'counted and posted, with totals',
    locked: true,
    note: 'Needed by giving records'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    checked: false
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Make Chinese names open correctly in Excel',
    labelZh: undefined,
    count: undefined,
    file: undefined,
    detail: undefined,
    compact: true,
    includePrefix: false
  },
  render: args => ({
    components: {
      DkCheckRow
    },
    setup: () => ({
      args
    }),
    template: \`<div class="max-w-md"><DkCheckRow v-bind="args" v-model:checked="args.checked" /></div>\`
  })
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Offering batches stay in while giving records are in. Pressing the locked row announces why.'
      }
    }
  },
  render: () => ({
    components: {
      DkCheckRow,
      DkStatusBadge
    },
    setup() {
      const on = ref<Record<string, boolean>>(Object.fromEntries(TYPES.map(t => [t.id, true])));
      const announce = ref('');
      const count = computed(() => TYPES.filter(t => on.value[t.id]).length);
      const all = computed<boolean | 'mixed'>(() => count.value === TYPES.length ? true : count.value === 0 ? false : 'mixed');
      const setAll = (v: boolean | 'mixed') => {
        const next = v === true;
        TYPES.forEach(t => on.value[t.id] = next);
        announce.value = next ? 'All data included.' : 'Everything left out.';
      };
      const set = (id: string, v: boolean | 'mixed') => {
        on.value[id] = v === true;
        if (id === 'giving' && v === true) on.value.batches = true;
        announce.value = \`\${TYPES.find(t => t.id === id)?.label} \${v === true ? 'included' : 'left out'}.\`;
      };
      return {
        TYPES,
        on,
        all,
        setAll,
        set,
        announce
      };
    },
    template: \`
      <div class="max-w-2xl">
        <div class="dk-summary" role="group" aria-label="Data types in the export">
          <DkCheckRow label="All data" label-zh="全部資料" :checked="all" class="bg-dk-panel-2" @update:checked="setAll" />
          <DkCheckRow
            v-for="t in TYPES" :key="t.id"
            :label="t.label" :label-zh="t.zh" :count="t.count" :file="t.file" :detail="t.detail" include-prefix
            :checked="on[t.id]"
            :locked="t.id === 'batches' && on.giving"
            :note="t.id === 'batches' && on.giving ? 'Needed by giving records' : undefined"
            @update:checked="(v) => set(t.id, v)"
            @locked="announce = 'Offering batches stay in while giving records are in.'"
          >
            <template #trailing><DkStatusBadge v-if="!on[t.id]" status="notIncluded" plain /></template>
          </DkCheckRow>
        </div>
        <div class="sr-only" role="status" aria-live="polite">{{ announce }}</div>
      </div>\`
  })
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Congregations',
    labelZh: '堂會（英語、粵語、國語、青少年）',
    count: '284,117',
    detail: 'English, 粵語堂, 國語堂, 青少年團契, with service times and the people who lead each one'
  },
  render: args => ({
    components: {
      DkCheckRow
    },
    setup: () => ({
      args
    }),
    template: \`<div class="dk-summary max-w-sm" style="--dk-count-w: 84px"><DkCheckRow v-bind="args" v-model:checked="args.checked" /></div>\`
  })
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{f as Compact,_ as Dark,c as Default,d as Disabled,m as GroupWithSelectAll,u as Locked,h as LongText,l as Off,g as Phone,v as __namedExportsOrder,s as default};