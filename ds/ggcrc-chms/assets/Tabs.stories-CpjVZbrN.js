import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-C4T3YJSt.js";import{$t as r,An as i,Bn as a,Bt as o,En as s,Gt as c,H as l,K as u,Kn as d,Kt as f,On as p,Pt as m,Qn as h,Rt as g,Un as _,Ut as v,X as y,Xt as ee,Y as te,Yn as b,Zt as x,_n as ne,a as re,c as S,cn as C,dn as ie,er as ae,fn as oe,h as se,hn as w,i as ce,m as le,n as ue,o as de,p as fe,qt as T,r as pe,s as E,t as me,tr as D,vn as O,w as he,wn as ge,x as k,z as _e,zt as ve}from"./Icon-ChcXxaG1.js";import{i as ye,r as be}from"./usePrimitiveElement-roGn7UWD.js";import{i as xe,n as Se,r as Ce,t as we}from"./useId-l5B7D_um.js";import{n as Te,t as Ee}from"./useForwardProps-BRlWuQkp.js";import{n as A,t as j}from"./useForwardExpose-CgiBFrZj.js";import{n as De,t as Oe}from"./RovingFocusGroup-BpcbEaZG.js";import{n as ke,t as Ae}from"./RovingFocusItem-CvMroYhF.js";import{n as je,t as Me}from"./Avatar-CKtDoqwN.js";var M,N,P;function F(){return(F=e((()=>{le(),Ce(),j(),we(),S(),m(),l(),[M,N]=fe(`TabsRoot`),P=r({__name:`TabsRoot`,props:{defaultValue:{type:null,required:!1},orientation:{type:String,required:!1,default:`horizontal`},dir:{type:String,required:!1},activationMode:{type:String,required:!1,default:`automatic`},modelValue:{type:null,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,{orientation:o,unmountOnHide:s,dir:l}=d(n),u=xe(l);A();let f=y(n,`modelValue`,r,{defaultValue:n.defaultValue,passive:n.modelValue===void 0}),p=a(),m=_(new Set);return N({modelValue:f,changeModelValue:e=>{f.value=e},orientation:o,dir:u,unmountOnHide:s,activationMode:n.activationMode,baseId:Se(void 0,`reka-tabs`),tabsList:p,contentIds:m,registerContent:e=>{m.value=new Set([...m.value,e])},unregisterContent:e=>{let t=new Set(m.value);t.delete(e),m.value=t}}),(t,n)=>(w(),c(b(E),{dir:b(u),"data-orientation":b(o),"as-child":e.asChild,as:e.as},{default:i(()=>[O(t.$slots,`default`,{modelValue:b(f)})]),_:3},8,[`dir`,`data-orientation`,`as-child`,`as`]))}})})))()}function I(e,t){return`${e}-trigger-${t}`}function L(e,t){return`${e}-content-${t}`}var R;function z(){return(z=e((()=>{j(),ye(),S(),F(),m(),R=r({__name:`TabsContent`,props:{value:{type:[String,Number],required:!0},forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let t=e,{forwardRef:n}=A(),r=M(),o=v(()=>I(r.baseId,t.value)),s=v(()=>L(r.baseId,t.value)),l=v(()=>t.value===r.modelValue.value),u=a(l.value);return oe(()=>{r.registerContent(t.value),requestAnimationFrame(()=>{u.value=!1})}),ie(()=>{r.unregisterContent(t.value)}),(t,a)=>(w(),c(b(be),{present:e.forceMount||l.value,"force-mount":``},{default:i(({present:a})=>[x(b(E),{id:s.value,ref:b(n),"as-child":e.asChild,as:e.as,role:`tabpanel`,"data-state":l.value?`active`:`inactive`,"data-orientation":b(r).orientation.value,"aria-labelledby":o.value,hidden:!a,tabindex:`0`,style:ae({animationDuration:u.value?`0s`:void 0})},{default:i(()=>[!b(r).unmountOnHide.value||a?O(t.$slots,`default`,{},void 0,void 0,0):f(`v-if`,!0)]),_:2},1032,[`id`,`as-child`,`as`,`data-state`,`data-orientation`,`aria-labelledby`,`hidden`,`style`])]),_:3},8,[`present`]))}})})))()}var B;function V(){return(V=e((()=>{j(),S(),F(),m(),l(),B=r({__name:`TabsIndicator`,props:{asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e,{expose:t}){let n=e,r=M();t({updateIndicatorStyle:m}),A();let o=u(),l=a({size:null,thickness:null,position:null}),d=a([]);s(()=>[r.modelValue.value,r?.dir.value],()=>{m()},{immediate:!0,flush:`post`}),p(()=>{d.value=Array.from(r.tabsList.value?.querySelectorAll(`[role="tab"]`)||[])}),te(v(()=>[r.tabsList.value,...d.value]),m);function m(){let e=r.tabsList.value?.querySelector(`[role="tab"][data-state="active"]`);e&&(r.orientation.value===`horizontal`?l.value={size:e.offsetWidth,thickness:e.offsetHeight,position:e.offsetLeft}:l.value={size:e.offsetHeight,thickness:e.offsetWidth,position:e.offsetTop})}return(e,t)=>b(o)&&typeof l.value.size==`number`?(w(),c(b(E),C({key:0},n,{style:{"--reka-tabs-indicator-size":`${l.value.size}px`,"--reka-tabs-indicator-thickness":`${l.value.thickness}px`,"--reka-tabs-indicator-position":`${l.value.position}px`}}),{default:i(()=>[O(e.$slots,`default`)]),_:3},16,[`style`])):f(`v-if`,!0)}})})))()}var H;function U(){return(U=e((()=>{j(),S(),De(),F(),m(),H=r({__name:`TabsList`,props:{loop:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let{loop:t}=d(e),{forwardRef:n,currentElement:r}=A(),a=M();return a.tabsList=r,(r,o)=>(w(),c(b(Oe),{"as-child":``,orientation:b(a).orientation.value,dir:b(a).dir.value,loop:b(t)},{default:i(()=>[x(b(E),{ref:b(n),role:`tablist`,"as-child":e.asChild,as:e.as,"aria-orientation":b(a).orientation.value},{default:i(()=>[O(r.$slots,`default`)]),_:3},8,[`as-child`,`as`,`aria-orientation`])]),_:3},8,[`orientation`,`dir`,`loop`]))}})})))()}var W;function Ne(){return(Ne=e((()=>{j(),S(),ke(),F(),m(),W=r({__name:`TabsTrigger`,props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`}},setup(e){let t=e,{forwardRef:n}=A(),r=M(),a=v(()=>I(r.baseId,t.value)),o=v(()=>r.contentIds.value.has(t.value)?L(r.baseId,t.value):void 0),s=v(()=>t.value===r.modelValue.value);return(t,l)=>(w(),c(b(Ae),{"as-child":``,focusable:!e.disabled,active:s.value},{default:i(()=>[x(b(E),{id:a.value,ref:b(n),role:`tab`,type:e.as===`button`?`button`:void 0,as:e.as,"as-child":e.asChild,"aria-selected":s.value?`true`:`false`,"aria-controls":o.value,"data-state":s.value?`active`:`inactive`,disabled:e.disabled,"data-disabled":e.disabled?``:void 0,"data-orientation":b(r).orientation.value,onMousedown:l[0]||=ve(t=>{t.defaultPrevented||(!e.disabled&&t.ctrlKey===!1?b(r).changeModelValue(e.value):t.preventDefault())},[`left`]),onKeydown:l[1]||=g(t=>{t.defaultPrevented||b(r).changeModelValue(e.value)},[`enter`,`space`]),onFocus:l[2]||=()=>{let t=b(r).activationMode!==`manual`;!s.value&&!e.disabled&&t&&b(r).changeModelValue(e.value)}},{default:i(()=>[O(t.$slots,`default`)]),_:3},8,[`id`,`type`,`as`,`as-child`,`aria-selected`,`aria-controls`,`data-state`,`disabled`,`data-disabled`,`data-orientation`])]),_:3},8,[`focusable`,`active`]))}})})))()}var Pe;function Fe(){return(Fe=e((()=>{Pe={slots:{root:`flex items-center gap-2`,list:`relative flex p-1 group`,indicator:`absolute transition-[translate,width] duration-200 ease-out motion-reduce:transition-none`,trigger:[`group relative inline-flex items-center min-w-0 data-[state=inactive]:text-muted hover:data-[state=inactive]:not-disabled:text-default font-medium rounded-md disabled:cursor-not-allowed disabled:opacity-75`,`transition-colors`],leadingIcon:`shrink-0`,leadingAvatar:`shrink-0`,leadingAvatarSize:``,label:`truncate`,trailingBadge:`shrink-0`,trailingBadgeSize:`sm`,content:`w-full rounded-md focus-visible:outline-3`},variants:{color:{primary:{content:`outline-primary/25`},secondary:{content:`outline-secondary/25`},success:{content:`outline-success/25`},info:{content:`outline-info/25`},warning:{content:`outline-warning/25`},error:{content:`outline-error/25`},neutral:{content:`outline-inverted/25`}},variant:{pill:{list:`bg-elevated rounded-lg`,trigger:[`grow`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:inset-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:rounded-md in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:shadow-xs in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:-z-10 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:isolate`],indicator:`rounded-md shadow-xs`},link:{list:`border-default`,indicator:`rounded-full`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:rounded-full`}},orientation:{horizontal:{root:`flex-col`,list:`w-full`,indicator:`left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position)`,trigger:`justify-center`},vertical:{list:`flex-col`,indicator:`top-0 h-(--reka-tabs-indicator-size) translate-y-(--reka-tabs-indicator-position)`}},size:{xs:{trigger:`px-2 py-1 text-xs gap-1`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},sm:{trigger:`px-2.5 py-1.5 text-xs gap-1.5`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},md:{trigger:`px-3 py-1.5 text-sm gap-1.5`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},lg:{trigger:`px-3 py-2 text-sm gap-2`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},xl:{trigger:`px-3 py-2 text-base gap-2`,leadingIcon:`size-6`,leadingAvatarSize:`xs`}}},compoundVariants:[{orientation:`horizontal`,variant:`pill`,class:{indicator:`inset-y-1`}},{orientation:`horizontal`,variant:`link`,class:{list:`border-b -mb-px`,indicator:`-bottom-px h-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-x-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-bottom-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:h-px`}},{orientation:`vertical`,variant:`pill`,class:{indicator:`inset-x-1`,list:`items-center`,trigger:`w-full justify-center`}},{orientation:`vertical`,variant:`link`,class:{list:`border-s -ms-px`,indicator:`-start-px w-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-y-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-start-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:w-px`}},{color:`primary`,variant:`pill`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-inverted outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-primary`]}},{color:`secondary`,variant:`pill`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-inverted outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-secondary`]}},{color:`success`,variant:`pill`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-inverted outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-success`]}},{color:`info`,variant:`pill`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-inverted outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-info`]}},{color:`warning`,variant:`pill`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-inverted outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-warning`]}},{color:`error`,variant:`pill`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-inverted outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-error`]}},{color:`neutral`,variant:`pill`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-inverted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-inverted`]}},{color:`primary`,variant:`link`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-primary outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-primary`]}},{color:`secondary`,variant:`link`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-secondary outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-secondary`]}},{color:`success`,variant:`link`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-success outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-success`]}},{color:`info`,variant:`link`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-info outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-info`]}},{color:`warning`,variant:`link`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-warning outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-warning`]}},{color:`error`,variant:`link`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-error outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-error`]}},{color:`neutral`,variant:`link`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-inverted`]}}],defaultVariants:{color:`primary`,variant:`pill`,size:`md`}}})))()}var G;function Ie(){return(Ie=e((()=>{m(),F(),U(),V(),Ne(),z(),Ee(),se(),re(),he(),pe(),ue(),je(),n(),Fe(),G={__name:`Tabs`,props:{as:{type:null,required:!1},items:{type:Array,required:!1},color:{type:null,required:!1},variant:{type:null,required:!1},size:{type:null,required:!1},orientation:{type:null,required:!1,default:`horizontal`},content:{type:Boolean,required:!1,default:!0},valueKey:{type:null,required:!1,default:`value`},labelKey:{type:null,required:!1,default:`label`},class:{type:null,required:!1},ui:{type:Object,required:!1},defaultValue:{type:[String,Number],required:!1,default:`0`},modelValue:{type:[String,Number],required:!1},activationMode:{type:String,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0}},emits:[`update:modelValue`],setup(e,{expose:n,emit:r}){let s=e,l=r,u=ge(),d=de(`tabs`,s),p=_e(),m=Te(d,[`as`,`unmountOnHide`],l),g=v(()=>ce({extend:Pe,...p.ui?.tabs||{}})({color:d.color,variant:d.variant,size:d.size,orientation:d.orientation})),_=a([]);function y(e,t){_.value[e]=t}return n({triggersRef:_}),(e,n)=>(w(),c(b(P),C(b(m),{"model-value":b(d).modelValue,"default-value":b(d).defaultValue,orientation:b(d).orientation,"activation-mode":b(d).activationMode,"data-slot":`root`,class:g.value.root({class:[b(d).ui?.root,b(d).class]})}),{default:i(()=>[x(b(H),{"data-slot":`list`,class:h(g.value.list({class:b(d).ui?.list}))},{default:i(()=>[x(b(B),{"data-slot":`indicator`,class:h(g.value.indicator({class:b(d).ui?.indicator}))},null,8,[`class`]),O(e.$slots,`list-leading`),(w(!0),T(o,null,ne(b(d).items,(n,r)=>(w(),c(b(W),{key:b(k)(n,b(d).valueKey)??r,ref_for:!0,ref:e=>y(r,e),value:b(k)(n,b(d).valueKey)??String(r),disabled:n.disabled,"data-slot":`trigger`,class:h(g.value.trigger({class:[b(d).ui?.trigger,n.ui?.trigger]}))},{default:i(()=>[O(e.$slots,`leading`,{item:n,index:r,ui:g.value},()=>[n.icon?(w(),c(me,{key:0,name:n.icon,"data-slot":`leadingIcon`,class:h(g.value.leadingIcon({class:[b(d).ui?.leadingIcon,n.ui?.leadingIcon]}))},null,8,[`name`,`class`])):n.avatar?(w(),c(Me,C({key:1,size:n.ui?.leadingAvatarSize||b(d).ui?.leadingAvatarSize||g.value.leadingAvatarSize()},{ref_for:!0},n.avatar,{"data-slot":`leadingAvatar`,class:g.value.leadingAvatar({class:[b(d).ui?.leadingAvatar,n.ui?.leadingAvatar]})}),null,16,[`size`,`class`])):f(``,!0)]),b(k)(n,b(d).labelKey)||u.default?(w(),T(`span`,{key:0,"data-slot":`label`,class:h(g.value.label({class:[b(d).ui?.label,n.ui?.label]}))},[O(e.$slots,`default`,{item:n,index:r},()=>[ee(D(b(k)(n,b(d).labelKey)),1)])],2)):f(``,!0),O(e.$slots,`trailing`,{item:n,index:r,ui:g.value},()=>[n.badge||n.badge===0?(w(),c(t,C({key:0,color:`neutral`,variant:`outline`,size:n.ui?.trailingBadgeSize||b(d).ui?.trailingBadgeSize||g.value.trailingBadgeSize()},{ref_for:!0},typeof n.badge==`string`||typeof n.badge==`number`?{label:n.badge}:n.badge,{"data-slot":`trailingBadge`,class:g.value.trailingBadge({class:[b(d).ui?.trailingBadge,n.ui?.trailingBadge]})}),null,16,[`size`,`class`])):f(``,!0)])]),_:2},1032,[`value`,`disabled`,`class`]))),128)),O(e.$slots,`list-trailing`)]),_:3},8,[`class`]),b(d).content?(w(!0),T(o,{key:0},ne(b(d).items,(t,n)=>(w(),c(b(R),{key:b(k)(t,b(d).valueKey)??n,value:b(k)(t,b(d).valueKey)??String(n),"data-slot":`content`,class:h(g.value.content({class:[b(d).ui?.content,t.ui?.content,t.class]}))},{default:i(()=>[O(e.$slots,t.slot||`content`,{item:t,index:n,ui:g.value},()=>[ee(D(t.content),1)])]),_:2},1032,[`value`,`class`]))),128)):f(``,!0)]),_:3},16,[`model-value`,`default-value`,`orientation`,`activation-mode`,`class`]))}}})))()}var K,q,J,Y,X,Z,Q,$,Le;function Re(){return(Re=e((()=>{m(),Ie(),K=[{label:`Profile`,value:`profile`,slot:`profile`},{label:`Giving records`,value:`giving`,slot:`giving`},{label:`Household`,value:`household`,slot:`household`},{label:`Account`,value:`account`,slot:`account`}],q={title:`Nuxt UI/Tabs`,component:G,args:{items:K,variant:`link`,content:!1},argTypes:{variant:{control:`inline-radio`,options:[`link`,`pill`]}},parameters:{docs:{description:{component:`Underline tabs switch between sections of one page. That's UTabs with its
default variant ("link"): 44px tabs, 20px apart, a 2px accent bar under the
active one.

The segmented control switches between 2 to 4 views of the same list, like
one-time vs. weekly. That's variant="pill". The pressed option sits on panel
with shadow-xs, Night text, never a blue fill.`}}}},J={render:()=>({components:{UTabs:G},setup:()=>({items:K,active:a(`giving`)}),template:`
      <div class="max-w-2xl">
        <UTabs v-model="active" :items="items">
          <template #profile><p class="type-body pt-5 text-dk-text-2">Name, phone, address and preferred language.</p></template>
          <template #giving><p class="type-body pt-5 text-dk-text-2">Every gift this member gave, by fund and year.</p></template>
          <template #household><p class="type-body pt-5 text-dk-text-2">Who shares an envelope number with this member.</p></template>
          <template #account><p class="type-body pt-5 text-dk-text-2">Their giving-app login and saved payment methods.</p></template>
        </UTabs>
      </div>`})},Y={render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`All`,value:`all`,badge:5},{label:`Counting`,value:`counting`,badge:1},{label:`Posted`,value:`posted`,badge:3},{label:`Needs attention`,value:`failed`,badge:1}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="all" :ui="{ trailingBadge: 'ms-1.5' }" /></div>`})},X={render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`Profile`,value:`profile`},{label:`Giving records`,value:`giving`},{label:`Account`,value:`account`,disabled:!0}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="profile" /></div>`})},Z={render:()=>({components:{UTabs:G},setup:()=>({frequency:a(`weekly`),items:[{label:`One time`,value:`once`},{label:`Weekly`,value:`weekly`}]}),template:`
      <div class="flex flex-col gap-3">
        <UTabs v-model="frequency" :items="items" variant="pill" :content="false" class="w-[280px]" :ui="{ list: 'w-full' }" />
        <p class="type-caption text-dk-muted">Selected: {{ frequency }}</p>
      </div>`})},Q={parameters:{docs:{description:{story:`Three or four views of the same list, in a toolbar.`}}},render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`},{label:`Year`,value:`year`}]}),template:`<UTabs :items="items" variant="pill" :content="false" default-value="week" />`})},$={parameters:{docs:{description:{story:`Size tabs for the Chinese labels. Switch Locale to 中文 for the rest of the UI.`}}},render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`個人資料`,value:`profile`},{label:`奉獻紀錄`,value:`giving`},{label:`家庭成員`,value:`household`}]}),template:`<div class="max-w-2xl" lang="zh-Hant"><UTabs :items="items" :content="false" default-value="giving" /></div>`})},Le=[`Underline`,`UnderlineWithCounts`,`UnderlineDisabled`,`Segmented`,`SegmentedViews`,`Bilingual`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      items: sections,
      active: ref('giving')
    }),
    template: \`
      <div class="max-w-2xl">
        <UTabs v-model="active" :items="items">
          <template #profile><p class="type-body pt-5 text-dk-text-2">Name, phone, address and preferred language.</p></template>
          <template #giving><p class="type-body pt-5 text-dk-text-2">Every gift this member gave, by fund and year.</p></template>
          <template #household><p class="type-body pt-5 text-dk-text-2">Who shares an envelope number with this member.</p></template>
          <template #account><p class="type-body pt-5 text-dk-text-2">Their giving-app login and saved payment methods.</p></template>
        </UTabs>
      </div>\`
  })
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      items: [{
        label: 'All',
        value: 'all',
        badge: 5
      }, {
        label: 'Counting',
        value: 'counting',
        badge: 1
      }, {
        label: 'Posted',
        value: 'posted',
        badge: 3
      }, {
        label: 'Needs attention',
        value: 'failed',
        badge: 1
      }]
    }),
    template: \`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="all" :ui="{ trailingBadge: 'ms-1.5' }" /></div>\`
  })
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      items: [{
        label: 'Profile',
        value: 'profile'
      }, {
        label: 'Giving records',
        value: 'giving'
      }, {
        label: 'Account',
        value: 'account',
        disabled: true
      }]
    }),
    template: \`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="profile" /></div>\`
  })
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      frequency: ref('weekly'),
      items: [{
        label: 'One time',
        value: 'once'
      }, {
        label: 'Weekly',
        value: 'weekly'
      }]
    }),
    template: \`
      <div class="flex flex-col gap-3">
        <UTabs v-model="frequency" :items="items" variant="pill" :content="false" class="w-[280px]" :ui="{ list: 'w-full' }" />
        <p class="type-caption text-dk-muted">Selected: {{ frequency }}</p>
      </div>\`
  })
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Three or four views of the same list, in a toolbar.'
      }
    }
  },
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      items: [{
        label: 'Day',
        value: 'day'
      }, {
        label: 'Week',
        value: 'week'
      }, {
        label: 'Month',
        value: 'month'
      }, {
        label: 'Year',
        value: 'year'
      }]
    }),
    template: \`<UTabs :items="items" variant="pill" :content="false" default-value="week" />\`
  })
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Size tabs for the Chinese labels. Switch Locale to 中文 for the rest of the UI.'
      }
    }
  },
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      items: [{
        label: '個人資料',
        value: 'profile'
      }, {
        label: '奉獻紀錄',
        value: 'giving'
      }, {
        label: '家庭成員',
        value: 'household'
      }]
    }),
    template: \`<div class="max-w-2xl" lang="zh-Hant"><UTabs :items="items" :content="false" default-value="giving" /></div>\`
  })
}`,...$.parameters?.docs?.source}}}})))()}Re();export{$ as Bilingual,Z as Segmented,Q as SegmentedViews,J as Underline,X as UnderlineDisabled,Y as UnderlineWithCounts,Le as __namedExportsOrder,q as default};