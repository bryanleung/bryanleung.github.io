import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-D5g5fViK.js";import{d as r,u as i}from"./Avatar-CZW0DzOr.js";var a,o,s,c;function l(){return(l=e((()=>{r(),t(),a=n,o={title:`Foundations/Icon set`,tags:[`!autodocs`]},s={render:()=>({components:{UIcon:i},setup:()=>({groups:a}),template:`
      <div class="flex max-w-4xl flex-col gap-8">
        <section v-for="(icons, group) in groups" :key="group" class="flex flex-col gap-3">
          <h2 class="type-overline uppercase text-dk-muted">{{ group }}</h2>
          <div class="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-2">
            <div v-for="name in icons" :key="name" class="dk-panel flex flex-col items-center gap-2 px-2 py-4 text-dk-text-2">
              <UIcon :name="'i-lucide-' + name" class="size-5" />
              <code class="text-[11px] text-dk-muted">{{ name }}</code>
            </div>
          </div>
        </section>
        <section class="flex flex-col gap-3">
          <h2 class="type-overline uppercase text-dk-muted">Sizes and color</h2>
          <div class="flex items-end gap-6">
            <span class="flex flex-col items-center gap-1 text-dk-muted"><UIcon name="i-lucide-hand-coins" class="size-4" /><code class="text-[11px]">16 muted</code></span>
            <span class="flex flex-col items-center gap-1 text-dk-text-2"><UIcon name="i-lucide-hand-coins" class="size-5" /><code class="text-[11px]">20 text-2</code></span>
            <span class="flex flex-col items-center gap-1 text-dk-text-strong"><UIcon name="i-lucide-hand-coins" class="size-5" /><code class="text-[11px]">20 text-strong (giving)</code></span>
          </div>
        </section>
      </div>`})},c=[`Lucide`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UIcon
    },
    setup: () => ({
      groups
    }),
    template: \`
      <div class="flex max-w-4xl flex-col gap-8">
        <section v-for="(icons, group) in groups" :key="group" class="flex flex-col gap-3">
          <h2 class="type-overline uppercase text-dk-muted">{{ group }}</h2>
          <div class="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-2">
            <div v-for="name in icons" :key="name" class="dk-panel flex flex-col items-center gap-2 px-2 py-4 text-dk-text-2">
              <UIcon :name="'i-lucide-' + name" class="size-5" />
              <code class="text-[11px] text-dk-muted">{{ name }}</code>
            </div>
          </div>
        </section>
        <section class="flex flex-col gap-3">
          <h2 class="type-overline uppercase text-dk-muted">Sizes and color</h2>
          <div class="flex items-end gap-6">
            <span class="flex flex-col items-center gap-1 text-dk-muted"><UIcon name="i-lucide-hand-coins" class="size-4" /><code class="text-[11px]">16 muted</code></span>
            <span class="flex flex-col items-center gap-1 text-dk-text-2"><UIcon name="i-lucide-hand-coins" class="size-5" /><code class="text-[11px]">20 text-2</code></span>
            <span class="flex flex-col items-center gap-1 text-dk-text-strong"><UIcon name="i-lucide-hand-coins" class="size-5" /><code class="text-[11px]">20 text-strong (giving)</code></span>
          </div>
        </section>
      </div>\`
  })
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Lucide,c as __namedExportsOrder,o as default};