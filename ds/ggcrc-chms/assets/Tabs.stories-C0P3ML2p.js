import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,K as n}from"./iframe-B_QsSh5K.js";import{$t as r,An as i,Bt as a,En as o,Ft as s,Gn as c,Gt as l,H as u,Hn as d,Ht as f,Jn as p,Jt as m,Mn as h,On as ee,Qt as te,Vt as g,X as _,Yt as v,Z as ne,Zn as y,_n as b,a as re,bn as x,c as S,er as C,h as ie,i as ae,m as oe,mn as se,n as ce,nr as le,o as ue,p as de,pn as fe,q as pe,qt as w,r as me,rr as he,s as T,t as ge,tn as E,un as D,w as _e,x as O,yn as k,z as ve}from"./Icon-McKZ7wQ-.js";import{a as ye,o as be}from"./Collection-B5rp2sf_.js";import{c as xe,d as Se,l as Ce,u as we}from"./utils-BJjD_WfK.js";import{n as Te,t as Ee}from"./useForwardProps-BS581iZ_.js";import{n as A,t as j}from"./useForwardExpose-CE6VftMC.js";import{n as De,t as Oe}from"./RovingFocusGroup-CkukHRPB.js";import{n as ke,t as Ae}from"./RovingFocusItem-CXI47IpU.js";import{i as je,r as Me}from"./useComponentIcons-DXyp9dC1.js";var M,N,P;function F(){return(F=e((()=>{oe(),we(),j(),xe(),S(),s(),u(),[M,N]=de(`TabsRoot`),P=E({__name:`TabsRoot`,props:{defaultValue:{type:null,required:!1},orientation:{type:String,required:!1,default:`horizontal`},dir:{type:String,required:!1},activationMode:{type:String,required:!1,default:`automatic`},modelValue:{type:null,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,{orientation:i,unmountOnHide:a,dir:o}=p(n),s=Se(o);A();let l=ne(n,`modelValue`,r,{defaultValue:n.defaultValue,passive:n.modelValue===void 0}),u=d(),f=c(new Set);return N({modelValue:l,changeModelValue:e=>{l.value=e},orientation:i,dir:s,unmountOnHide:a,activationMode:n.activationMode,baseId:Ce(void 0,`reka-tabs`),tabsList:u,contentIds:f,registerContent:e=>{f.value=new Set([...f.value,e])},unregisterContent:e=>{let t=new Set(f.value);t.delete(e),f.value=t}}),(t,n)=>(b(),w(y(T),{dir:y(s),"data-orientation":y(i),"as-child":e.asChild,as:e.as},{default:h(()=>[x(t.$slots,`default`,{modelValue:y(l)})]),_:3},8,[`dir`,`data-orientation`,`as-child`,`as`]))}})})))()}function I(e,t){return`${e}-trigger-${t}`}function L(e,t){return`${e}-content-${t}`}var R;function z(){return(z=e((()=>{j(),be(),S(),F(),s(),R=E({__name:`TabsContent`,props:{value:{type:[String,Number],required:!0},forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let t=e,{forwardRef:n}=A(),i=M(),a=l(()=>I(i.baseId,t.value)),o=l(()=>L(i.baseId,t.value)),s=l(()=>t.value===i.modelValue.value),c=d(s.value);return se(()=>{i.registerContent(t.value),requestAnimationFrame(()=>{c.value=!1})}),fe(()=>{i.unregisterContent(t.value)}),(t,l)=>(b(),w(y(ye),{present:e.forceMount||s.value,"force-mount":``},{default:h(({present:l})=>[r(y(T),{id:o.value,ref:y(n),"as-child":e.asChild,as:e.as,role:`tabpanel`,"data-state":s.value?`active`:`inactive`,"data-orientation":y(i).orientation.value,"aria-labelledby":a.value,hidden:!l,tabindex:`0`,style:le({animationDuration:c.value?`0s`:void 0})},{default:h(()=>[!y(i).unmountOnHide.value||l?x(t.$slots,`default`,{},void 0,void 0,0):m(`v-if`,!0)]),_:2},1032,[`id`,`as-child`,`as`,`data-state`,`data-orientation`,`aria-labelledby`,`hidden`,`style`])]),_:3},8,[`present`]))}})})))()}var B;function V(){return(V=e((()=>{j(),S(),F(),s(),u(),B=E({__name:`TabsIndicator`,props:{asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e,{expose:t}){let n=e,r=M();t({updateIndicatorStyle:c}),A();let a=pe(),o=d({size:null,thickness:null,position:null}),s=d([]);ee(()=>[r.modelValue.value,r?.dir.value],()=>{c()},{immediate:!0,flush:`post`}),i(()=>{s.value=Array.from(r.tabsList.value?.querySelectorAll(`[role="tab"]`)||[])}),_(l(()=>[r.tabsList.value,...s.value]),c);function c(){let e=r.tabsList.value?.querySelector(`[role="tab"][data-state="active"]`);e&&(r.orientation.value===`horizontal`?o.value={size:e.offsetWidth,thickness:e.offsetHeight,position:e.offsetLeft}:o.value={size:e.offsetHeight,thickness:e.offsetWidth,position:e.offsetTop})}return(e,t)=>y(a)&&typeof o.value.size==`number`?(b(),w(y(T),D({key:0},n,{style:{"--reka-tabs-indicator-size":`${o.value.size}px`,"--reka-tabs-indicator-thickness":`${o.value.thickness}px`,"--reka-tabs-indicator-position":`${o.value.position}px`}}),{default:h(()=>[x(e.$slots,`default`)]),_:3},16,[`style`])):m(`v-if`,!0)}})})))()}var Ne;function Pe(){return(Pe=e((()=>{j(),S(),De(),F(),s(),Ne=E({__name:`TabsList`,props:{loop:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let{loop:t}=p(e),{forwardRef:n,currentElement:i}=A(),a=M();return a.tabsList=i,(i,o)=>(b(),w(y(Oe),{"as-child":``,orientation:y(a).orientation.value,dir:y(a).dir.value,loop:y(t)},{default:h(()=>[r(y(T),{ref:y(n),role:`tablist`,"as-child":e.asChild,as:e.as,"aria-orientation":y(a).orientation.value},{default:h(()=>[x(i.$slots,`default`)]),_:3},8,[`as-child`,`as`,`aria-orientation`])]),_:3},8,[`orientation`,`dir`,`loop`]))}})})))()}var Fe;function Ie(){return(Ie=e((()=>{j(),S(),ke(),F(),s(),Fe=E({__name:`TabsTrigger`,props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`}},setup(e){let t=e,{forwardRef:n}=A(),i=M(),o=l(()=>I(i.baseId,t.value)),s=l(()=>i.contentIds.value.has(t.value)?L(i.baseId,t.value):void 0),c=l(()=>t.value===i.modelValue.value);return(t,l)=>(b(),w(y(Ae),{"as-child":``,focusable:!e.disabled,active:c.value},{default:h(()=>[r(y(T),{id:o.value,ref:y(n),role:`tab`,type:e.as===`button`?`button`:void 0,as:e.as,"as-child":e.asChild,"aria-selected":c.value?`true`:`false`,"aria-controls":s.value,"data-state":c.value?`active`:`inactive`,disabled:e.disabled,"data-disabled":e.disabled?``:void 0,"data-orientation":y(i).orientation.value,onMousedown:l[0]||=g(t=>{t.defaultPrevented||(!e.disabled&&t.ctrlKey===!1?y(i).changeModelValue(e.value):t.preventDefault())},[`left`]),onKeydown:l[1]||=a(t=>{t.defaultPrevented||y(i).changeModelValue(e.value)},[`enter`,`space`]),onFocus:l[2]||=()=>{let t=y(i).activationMode!==`manual`;!c.value&&!e.disabled&&t&&y(i).changeModelValue(e.value)}},{default:h(()=>[x(t.$slots,`default`)]),_:3},8,[`id`,`type`,`as`,`as-child`,`aria-selected`,`aria-controls`,`data-state`,`disabled`,`data-disabled`,`data-orientation`])]),_:3},8,[`focusable`,`active`]))}})})))()}var Le;function Re(){return(Re=e((()=>{Le={slots:{root:`flex items-center gap-2`,list:`relative flex p-1 group`,indicator:`absolute transition-[translate,width] duration-200 ease-out motion-reduce:transition-none`,trigger:[`group relative inline-flex items-center min-w-0 data-[state=inactive]:text-muted hover:data-[state=inactive]:not-disabled:text-default font-medium rounded-md disabled:cursor-not-allowed disabled:opacity-75`,`transition-colors`],leadingIcon:`shrink-0`,leadingAvatar:`shrink-0`,leadingAvatarSize:``,label:`truncate`,trailingBadge:`shrink-0`,trailingBadgeSize:`sm`,content:`w-full rounded-md focus-visible:outline-3`},variants:{color:{primary:{content:`outline-primary/25`},secondary:{content:`outline-secondary/25`},success:{content:`outline-success/25`},info:{content:`outline-info/25`},warning:{content:`outline-warning/25`},error:{content:`outline-error/25`},neutral:{content:`outline-inverted/25`}},variant:{pill:{list:`bg-elevated rounded-lg`,trigger:[`grow`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:inset-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:rounded-md in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:shadow-xs in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:-z-10 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:isolate`],indicator:`rounded-md shadow-xs`},link:{list:`border-default`,indicator:`rounded-full`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:rounded-full`}},orientation:{horizontal:{root:`flex-col`,list:`w-full`,indicator:`left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position)`,trigger:`justify-center`},vertical:{list:`flex-col`,indicator:`top-0 h-(--reka-tabs-indicator-size) translate-y-(--reka-tabs-indicator-position)`}},size:{xs:{trigger:`px-2 py-1 text-xs gap-1`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},sm:{trigger:`px-2.5 py-1.5 text-xs gap-1.5`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},md:{trigger:`px-3 py-1.5 text-sm gap-1.5`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},lg:{trigger:`px-3 py-2 text-sm gap-2`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},xl:{trigger:`px-3 py-2 text-base gap-2`,leadingIcon:`size-6`,leadingAvatarSize:`xs`}}},compoundVariants:[{orientation:`horizontal`,variant:`pill`,class:{indicator:`inset-y-1`}},{orientation:`horizontal`,variant:`link`,class:{list:`border-b -mb-px`,indicator:`-bottom-px h-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-x-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-bottom-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:h-px`}},{orientation:`vertical`,variant:`pill`,class:{indicator:`inset-x-1`,list:`items-center`,trigger:`w-full justify-center`}},{orientation:`vertical`,variant:`link`,class:{list:`border-s -ms-px`,indicator:`-start-px w-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-y-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-start-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:w-px`}},{color:`primary`,variant:`pill`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-inverted outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-primary`]}},{color:`secondary`,variant:`pill`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-inverted outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-secondary`]}},{color:`success`,variant:`pill`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-inverted outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-success`]}},{color:`info`,variant:`pill`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-inverted outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-info`]}},{color:`warning`,variant:`pill`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-inverted outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-warning`]}},{color:`error`,variant:`pill`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-inverted outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-error`]}},{color:`neutral`,variant:`pill`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-inverted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-inverted`]}},{color:`primary`,variant:`link`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-primary outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-primary`]}},{color:`secondary`,variant:`link`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-secondary outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-secondary`]}},{color:`success`,variant:`link`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-success outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-success`]}},{color:`info`,variant:`link`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-info outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-info`]}},{color:`warning`,variant:`link`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-warning outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-warning`]}},{color:`error`,variant:`link`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-error outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-error`]}},{color:`neutral`,variant:`link`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-inverted`]}}],defaultVariants:{color:`primary`,variant:`pill`,size:`md`}}})))()}var H;function ze(){return(ze=e((()=>{s(),F(),Pe(),V(),Ie(),z(),Ee(),ie(),re(),_e(),me(),ce(),je(),n(),Re(),H={__name:`Tabs`,props:{as:{type:null,required:!1},items:{type:Array,required:!1},color:{type:null,required:!1},variant:{type:null,required:!1},size:{type:null,required:!1},orientation:{type:null,required:!1,default:`horizontal`},content:{type:Boolean,required:!1,default:!0},valueKey:{type:null,required:!1,default:`value`},labelKey:{type:null,required:!1,default:`label`},class:{type:null,required:!1},ui:{type:Object,required:!1},defaultValue:{type:[String,Number],required:!1,default:`0`},modelValue:{type:[String,Number],required:!1},activationMode:{type:String,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0}},emits:[`update:modelValue`],setup(e,{expose:n,emit:i}){let a=e,s=i,c=o(),u=ue(`tabs`,a),p=ve(),ee=Te(u,[`as`,`unmountOnHide`],s),g=l(()=>ae({extend:Le,...p.ui?.tabs||{}})({color:u.color,variant:u.variant,size:u.size,orientation:u.orientation})),_=d([]);function ne(e,t){_.value[e]=t}return n({triggersRef:_}),(e,n)=>(b(),w(y(P),D(y(ee),{"model-value":y(u).modelValue,"default-value":y(u).defaultValue,orientation:y(u).orientation,"activation-mode":y(u).activationMode,"data-slot":`root`,class:g.value.root({class:[y(u).ui?.root,y(u).class]})}),{default:h(()=>[r(y(Ne),{"data-slot":`list`,class:C(g.value.list({class:y(u).ui?.list}))},{default:h(()=>[r(y(B),{"data-slot":`indicator`,class:C(g.value.indicator({class:y(u).ui?.indicator}))},null,8,[`class`]),x(e.$slots,`list-leading`),(b(!0),v(f,null,k(y(u).items,(n,r)=>(b(),w(y(Fe),{key:y(O)(n,y(u).valueKey)??r,ref_for:!0,ref:e=>ne(r,e),value:y(O)(n,y(u).valueKey)??String(r),disabled:n.disabled,"data-slot":`trigger`,class:C(g.value.trigger({class:[y(u).ui?.trigger,n.ui?.trigger]}))},{default:h(()=>[x(e.$slots,`leading`,{item:n,index:r,ui:g.value},()=>[n.icon?(b(),w(ge,{key:0,name:n.icon,"data-slot":`leadingIcon`,class:C(g.value.leadingIcon({class:[y(u).ui?.leadingIcon,n.ui?.leadingIcon]}))},null,8,[`name`,`class`])):n.avatar?(b(),w(Me,D({key:1,size:n.ui?.leadingAvatarSize||y(u).ui?.leadingAvatarSize||g.value.leadingAvatarSize()},{ref_for:!0},n.avatar,{"data-slot":`leadingAvatar`,class:g.value.leadingAvatar({class:[y(u).ui?.leadingAvatar,n.ui?.leadingAvatar]})}),null,16,[`size`,`class`])):m(``,!0)]),y(O)(n,y(u).labelKey)||c.default?(b(),v(`span`,{key:0,"data-slot":`label`,class:C(g.value.label({class:[y(u).ui?.label,n.ui?.label]}))},[x(e.$slots,`default`,{item:n,index:r},()=>[te(he(y(O)(n,y(u).labelKey)),1)])],2)):m(``,!0),x(e.$slots,`trailing`,{item:n,index:r,ui:g.value},()=>[n.badge||n.badge===0?(b(),w(t,D({key:0,color:`neutral`,variant:`outline`,size:n.ui?.trailingBadgeSize||y(u).ui?.trailingBadgeSize||g.value.trailingBadgeSize()},{ref_for:!0},typeof n.badge==`string`||typeof n.badge==`number`?{label:n.badge}:n.badge,{"data-slot":`trailingBadge`,class:g.value.trailingBadge({class:[y(u).ui?.trailingBadge,n.ui?.trailingBadge]})}),null,16,[`size`,`class`])):m(``,!0)])]),_:2},1032,[`value`,`disabled`,`class`]))),128)),x(e.$slots,`list-trailing`)]),_:3},8,[`class`]),y(u).content?(b(!0),v(f,{key:0},k(y(u).items,(t,n)=>(b(),w(y(R),{key:y(O)(t,y(u).valueKey)??n,value:y(O)(t,y(u).valueKey)??String(n),"data-slot":`content`,class:C(g.value.content({class:[y(u).ui?.content,t.ui?.content,t.class]}))},{default:h(()=>[x(e.$slots,t.slot||`content`,{item:t,index:n,ui:g.value},()=>[te(he(t.content),1)])]),_:2},1032,[`value`,`class`]))),128)):m(``,!0)]),_:3},16,[`model-value`,`default-value`,`orientation`,`activation-mode`,`class`]))}}})))()}var U,W,G,K,q,J,Y,X,Z,Q,Be;function $(){return($=e((()=>{s(),ze(),U=[{label:`Profile`,value:`profile`,slot:`profile`},{label:`Giving records`,value:`giving`,slot:`giving`},{label:`Household`,value:`household`,slot:`household`},{label:`Account`,value:`account`,slot:`account`}],W={title:`Nuxt UI/Tabs`,component:H,args:{items:U,variant:`link`,content:!1},argTypes:{variant:{control:`inline-radio`,options:[`link`,`pill`]}},parameters:{docs:{description:{component:`Underline tabs switch between sections of one page. That's UTabs with its
default variant ("link"): 44px tabs, 20px apart, a 2px accent bar under the
active one.

The segmented control switches between 2 to 4 views or filters of the same
list, like "Last 4 weeks / Last 8 weeks / All time". That's variant="pill":
a panel track with a line border, and the pressed option filled with line,
Night text, never a blue fill (v1.6). On a phone it fills its row with
equal options.`}}}},G={render:()=>({components:{UTabs:H},setup:()=>({items:U,active:d(`giving`)}),template:`
      <div class="max-w-2xl">
        <UTabs v-model="active" :items="items">
          <template #profile><p class="type-body pt-5 text-dk-text-2">Name, phone, address and preferred language.</p></template>
          <template #giving><p class="type-body pt-5 text-dk-text-2">Every gift this member gave, by fund and year.</p></template>
          <template #household><p class="type-body pt-5 text-dk-text-2">Who shares an envelope number with this member.</p></template>
          <template #account><p class="type-body pt-5 text-dk-text-2">Their giving-app login and saved payment methods.</p></template>
        </UTabs>
      </div>`})},K={render:()=>({components:{UTabs:H},setup:()=>({items:[{label:`All`,value:`all`,badge:5},{label:`Counting`,value:`counting`,badge:1},{label:`Posted`,value:`posted`,badge:3},{label:`Needs attention`,value:`failed`,badge:1}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="all" :ui="{ trailingBadge: 'ms-1.5' }" /></div>`})},q={render:()=>({components:{UTabs:H},setup:()=>({items:[{label:`Profile`,value:`profile`},{label:`Giving records`,value:`giving`},{label:`Account`,value:`account`,disabled:!0}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="profile" /></div>`})},J={render:()=>({components:{UTabs:H},setup:()=>({frequency:d(`weekly`),items:[{label:`One time`,value:`once`},{label:`Weekly`,value:`weekly`}]}),template:`
      <div class="flex flex-col gap-3">
        <UTabs v-model="frequency" :items="items" variant="pill" :content="false" class="w-[280px]" :ui="{ list: 'w-full' }" />
        <p class="type-caption text-dk-muted">Selected: {{ frequency }}</p>
      </div>`})},Y={parameters:{docs:{description:{story:`Three or four views of the same list, in a toolbar.`}}},render:()=>({components:{UTabs:H},setup:()=>({items:[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`},{label:`Year`,value:`year`}]}),template:`<UTabs :items="items" variant="pill" :content="false" default-value="week" />`})},X={parameters:{docs:{description:{story:`Two filter rows from Attendance reports. On a phone both fill the width; switch the viewport to see it.`}}},render:()=>({components:{UTabs:H},setup:()=>({ranges:[{label:`Last 4 weeks`,value:`w4`},{label:`Last 8 weeks`,value:`w8`},{label:`All time`,value:`all`}],groups:[{label:`Everyone`,value:`everyone`},{label:`Roster`,value:`roster`},{label:`Walk-ins`,value:`walkins`}]}),template:`
      <div class="@container/app flex flex-wrap gap-3">
        <UTabs :items="ranges" variant="pill" :content="false" default-value="all" aria-label="Date range" />
        <UTabs :items="groups" variant="pill" :content="false" default-value="everyone" aria-label="Children to include" />
      </div>`})},Z={...X,globals:{viewport:{value:`phone`,isRotated:!1}}},Q={parameters:{docs:{description:{story:`Size tabs for the Chinese labels. Switch Locale to 中文 for the rest of the UI.`}}},render:()=>({components:{UTabs:H},setup:()=>({items:[{label:`個人資料`,value:`profile`},{label:`奉獻紀錄`,value:`giving`},{label:`家庭成員`,value:`household`}]}),template:`<div class="max-w-2xl" lang="zh-Hant"><UTabs :items="items" :content="false" default-value="giving" /></div>`})},Be=[`Underline`,`UnderlineWithCounts`,`UnderlineDisabled`,`Segmented`,`SegmentedViews`,`Filters`,`FiltersPhone`,`Bilingual`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Two filter rows from Attendance reports. On a phone both fill the width; switch the viewport to see it.'
      }
    }
  },
  render: () => ({
    components: {
      UTabs
    },
    setup: () => ({
      ranges: [{
        label: 'Last 4 weeks',
        value: 'w4'
      }, {
        label: 'Last 8 weeks',
        value: 'w8'
      }, {
        label: 'All time',
        value: 'all'
      }],
      groups: [{
        label: 'Everyone',
        value: 'everyone'
      }, {
        label: 'Roster',
        value: 'roster'
      }, {
        label: 'Walk-ins',
        value: 'walkins'
      }]
    }),
    template: \`
      <div class="@container/app flex flex-wrap gap-3">
        <UTabs :items="ranges" variant="pill" :content="false" default-value="all" aria-label="Date range" />
        <UTabs :items="groups" variant="pill" :content="false" default-value="everyone" aria-label="Children to include" />
      </div>\`
  })
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...Filters,
  globals: {
    viewport: {
      value: 'phone',
      isRotated: false
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{Q as Bilingual,X as Filters,Z as FiltersPhone,J as Segmented,Y as SegmentedViews,G as Underline,q as UnderlineDisabled,K as UnderlineWithCounts,Be as __namedExportsOrder,W as default};