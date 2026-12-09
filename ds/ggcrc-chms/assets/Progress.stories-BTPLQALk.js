import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ft as t,Vn as n,Wt as r,fn as i}from"./Icon-BmPvOZFk.js";import{n as a,t as o}from"./Button-CeW164Gk.js";import{n as s,t as c}from"./Progress-xvkQJ2Rt.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{t(),s(),a(),l={title:`Nuxt UI/Progress`,component:c,args:{modelValue:42,color:`primary`},argTypes:{color:{control:`inline-radio`,options:[`primary`,`neutral`,`error`]}},render:e=>({components:{UProgress:c},setup:()=>({args:e}),template:`
      <div class="flex max-w-lg flex-col gap-1.5">
        <div class="flex items-center gap-2.5">
          <UProgress v-bind="args" class="grow" aria-label="Export progress" :aria-valuetext="'3 of 8 files, ' + args.modelValue + '%'" />
          <span class="type-num w-11 text-right text-dk-text-strong">{{ args.modelValue }}%</span>
        </div>
        <span class="type-caption tabular-nums text-dk-muted">3 of 8 files, {{ args.modelValue }}%</span>
      </div>`}),parameters:{docs:{description:{component:`UProgress with Dusk's overrides, matching dk-progress: 10px, radius-xs, an
accent fill on a line track. Only for work you can measure; use the
spinner otherwise. Give it aria-valuetext and a caption in words, and
announce the start and the end (not every tick) in a live region.

color="primary" is running, "neutral" is paused, "error" is failed.`}}}},u={},d={args:{modelValue:64,color:`neutral`}},f={args:{modelValue:71,color:`error`}},p={parameters:{docs:{description:{story:`Runs to 100 and announces the start and the end. With reduced motion on, the fill jumps.`}}},render:()=>({components:{UProgress:c,UButton:o},setup(){let e=n(0),t=n(``),a,o=r(()=>`${Math.floor(e.value/100*8)} of 8 files, ${e.value}%`),s=()=>{a&&clearInterval(a),a=void 0};return i(s),{pct:e,text:o,announce:t,start:()=>{s(),e.value=0,t.value=`Export started.`,a=setInterval(()=>{e.value=Math.min(100,e.value+5),e.value>=100&&(s(),t.value=`Your export is ready to download.`)},300)}}},template:`
      <div class="flex max-w-lg flex-col gap-3">
        <div class="flex items-center gap-2.5">
          <UProgress v-model="pct" class="grow" aria-label="Export progress" :aria-valuetext="text" />
          <span class="type-num w-11 text-right text-dk-text-strong">{{ pct }}%</span>
        </div>
        <span class="type-caption tabular-nums text-dk-muted">{{ text }}</span>
        <div><UButton label="Start export" color="neutral" variant="outline" @click="start" /></div>
        <div class="sr-only" role="status" aria-live="polite">{{ announce }}</div>
      </div>`})},m=[`Running`,`Paused`,`Failed`,`Live`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 64,
    color: 'neutral'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 71,
    color: 'error'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Runs to 100 and announces the start and the end. With reduced motion on, the fill jumps.'
      }
    }
  },
  render: () => ({
    components: {
      UProgress,
      UButton
    },
    setup() {
      const pct = ref(0);
      const announce = ref('');
      let timer: ReturnType<typeof setInterval> | undefined;
      const files = 8;
      const text = computed(() => \`\${Math.floor(pct.value / 100 * files)} of \${files} files, \${pct.value}%\`);
      const stop = () => {
        if (timer) clearInterval(timer);
        timer = undefined;
      };
      const start = () => {
        stop();
        pct.value = 0;
        announce.value = 'Export started.';
        timer = setInterval(() => {
          pct.value = Math.min(100, pct.value + 5);
          if (pct.value >= 100) {
            stop();
            announce.value = 'Your export is ready to download.';
          }
        }, 300);
      };
      onBeforeUnmount(stop);
      return {
        pct,
        text,
        announce,
        start
      };
    },
    template: \`
      <div class="flex max-w-lg flex-col gap-3">
        <div class="flex items-center gap-2.5">
          <UProgress v-model="pct" class="grow" aria-label="Export progress" :aria-valuetext="text" />
          <span class="type-num w-11 text-right text-dk-text-strong">{{ pct }}%</span>
        </div>
        <span class="type-caption tabular-nums text-dk-muted">{{ text }}</span>
        <div><UButton label="Start export" color="neutral" variant="outline" @click="start" /></div>
        <div class="sr-only" role="status" aria-live="polite">{{ announce }}</div>
      </div>\`
  })
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Failed,p as Live,d as Paused,u as Running,m as __namedExportsOrder,l as default};