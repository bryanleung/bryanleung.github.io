import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,z as n}from"./iframe-DjIwxEIE.js";import{$n as r,Bt as i,Dn as a,Ft as o,H as s,Jt as c,Kt as l,Qt as u,Tn as d,Vn as f,Vt as p,Wn as m,Wt as h,X as g,Xn as _,Z as ee,Zt as v,a as y,c as b,en as x,fn as te,gn as S,h as ne,i as re,jn as C,kn as ie,ln as w,m as ae,n as oe,nr as se,o as ce,p as le,pn as ue,q as de,qn as fe,qt as T,r as pe,s as E,t as me,tr as he,vn as D,w as ge,x as O,yn as k,z as _e,zt as ve}from"./Icon-d1EWM7a5.js";import{a as ye,o as be}from"./Collection-KS3x3qXk.js";import{c as xe,d as Se,l as Ce,u as we}from"./utils-9yMsZDAm.js";import{n as Te,t as Ee}from"./useForwardProps-NzDqL5Vh.js";import{n as A,t as j}from"./useForwardExpose-CpMtRBej.js";import{n as De,t as Oe}from"./RovingFocusGroup-Sn4eNWZS.js";import{n as ke,t as Ae}from"./RovingFocusItem-Ay4g47SI.js";import{i as je,r as Me}from"./useComponentIcons-DQ8vP344.js";var M,N,P;function F(){return(F=e((()=>{ae(),we(),j(),xe(),b(),o(),s(),[M,N]=le(`TabsRoot`),P=x({__name:`TabsRoot`,props:{defaultValue:{type:null,required:!1},orientation:{type:String,required:!1,default:`horizontal`},dir:{type:String,required:!1},activationMode:{type:String,required:!1,default:`automatic`},modelValue:{type:null,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,{orientation:i,unmountOnHide:a,dir:o}=fe(n),s=Se(o);A();let c=ee(n,`modelValue`,r,{defaultValue:n.defaultValue,passive:n.modelValue===void 0}),u=f(),d=m(new Set);return N({modelValue:c,changeModelValue:e=>{c.value=e},orientation:i,dir:s,unmountOnHide:a,activationMode:n.activationMode,baseId:Ce(void 0,`reka-tabs`),tabsList:u,contentIds:d,registerContent:e=>{d.value=new Set([...d.value,e])},unregisterContent:e=>{let t=new Set(d.value);t.delete(e),d.value=t}}),(t,n)=>(S(),l(_(E),{dir:_(s),"data-orientation":_(i),"as-child":e.asChild,as:e.as},{default:C(()=>[k(t.$slots,`default`,{modelValue:_(c)})]),_:3},8,[`dir`,`data-orientation`,`as-child`,`as`]))}})})))()}function I(e,t){return`${e}-trigger-${t}`}function L(e,t){return`${e}-content-${t}`}var R;function z(){return(z=e((()=>{j(),be(),b(),F(),o(),R=x({__name:`TabsContent`,props:{value:{type:[String,Number],required:!0},forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let t=e,{forwardRef:n}=A(),r=M(),i=h(()=>I(r.baseId,t.value)),a=h(()=>L(r.baseId,t.value)),o=h(()=>t.value===r.modelValue.value),s=f(o.value);return ue(()=>{r.registerContent(t.value),requestAnimationFrame(()=>{s.value=!1})}),te(()=>{r.unregisterContent(t.value)}),(t,c)=>(S(),l(_(ye),{present:e.forceMount||o.value,"force-mount":``},{default:C(({present:c})=>[u(_(E),{id:a.value,ref:_(n),"as-child":e.asChild,as:e.as,role:`tabpanel`,"data-state":o.value?`active`:`inactive`,"data-orientation":_(r).orientation.value,"aria-labelledby":i.value,hidden:!c,tabindex:`0`,style:he({animationDuration:s.value?`0s`:void 0})},{default:C(()=>[!_(r).unmountOnHide.value||c?k(t.$slots,`default`,{},void 0,void 0,0):T(`v-if`,!0)]),_:2},1032,[`id`,`as-child`,`as`,`data-state`,`data-orientation`,`aria-labelledby`,`hidden`,`style`])]),_:3},8,[`present`]))}})})))()}var B;function V(){return(V=e((()=>{j(),b(),F(),o(),s(),B=x({__name:`TabsIndicator`,props:{asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e,{expose:t}){let n=e,r=M();t({updateIndicatorStyle:c}),A();let i=de(),o=f({size:null,thickness:null,position:null}),s=f([]);a(()=>[r.modelValue.value,r?.dir.value],()=>{c()},{immediate:!0,flush:`post`}),ie(()=>{s.value=Array.from(r.tabsList.value?.querySelectorAll(`[role="tab"]`)||[])}),g(h(()=>[r.tabsList.value,...s.value]),c);function c(){let e=r.tabsList.value?.querySelector(`[role="tab"][data-state="active"]`);e&&(r.orientation.value===`horizontal`?o.value={size:e.offsetWidth,thickness:e.offsetHeight,position:e.offsetLeft}:o.value={size:e.offsetHeight,thickness:e.offsetWidth,position:e.offsetTop})}return(e,t)=>_(i)&&typeof o.value.size==`number`?(S(),l(_(E),w({key:0},n,{style:{"--reka-tabs-indicator-size":`${o.value.size}px`,"--reka-tabs-indicator-thickness":`${o.value.thickness}px`,"--reka-tabs-indicator-position":`${o.value.position}px`}}),{default:C(()=>[k(e.$slots,`default`)]),_:3},16,[`style`])):T(`v-if`,!0)}})})))()}var Ne;function Pe(){return(Pe=e((()=>{j(),b(),De(),F(),o(),Ne=x({__name:`TabsList`,props:{loop:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let{loop:t}=fe(e),{forwardRef:n,currentElement:r}=A(),i=M();return i.tabsList=r,(r,a)=>(S(),l(_(Oe),{"as-child":``,orientation:_(i).orientation.value,dir:_(i).dir.value,loop:_(t)},{default:C(()=>[u(_(E),{ref:_(n),role:`tablist`,"as-child":e.asChild,as:e.as,"aria-orientation":_(i).orientation.value},{default:C(()=>[k(r.$slots,`default`)]),_:3},8,[`as-child`,`as`,`aria-orientation`])]),_:3},8,[`orientation`,`dir`,`loop`]))}})})))()}var Fe;function Ie(){return(Ie=e((()=>{j(),b(),ke(),F(),o(),Fe=x({__name:`TabsTrigger`,props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`}},setup(e){let t=e,{forwardRef:n}=A(),r=M(),a=h(()=>I(r.baseId,t.value)),o=h(()=>r.contentIds.value.has(t.value)?L(r.baseId,t.value):void 0),s=h(()=>t.value===r.modelValue.value);return(t,c)=>(S(),l(_(Ae),{"as-child":``,focusable:!e.disabled,active:s.value},{default:C(()=>[u(_(E),{id:a.value,ref:_(n),role:`tab`,type:e.as===`button`?`button`:void 0,as:e.as,"as-child":e.asChild,"aria-selected":s.value?`true`:`false`,"aria-controls":o.value,"data-state":s.value?`active`:`inactive`,disabled:e.disabled,"data-disabled":e.disabled?``:void 0,"data-orientation":_(r).orientation.value,onMousedown:c[0]||=i(t=>{t.defaultPrevented||(!e.disabled&&t.ctrlKey===!1?_(r).changeModelValue(e.value):t.preventDefault())},[`left`]),onKeydown:c[1]||=ve(t=>{t.defaultPrevented||_(r).changeModelValue(e.value)},[`enter`,`space`]),onFocus:c[2]||=()=>{let t=_(r).activationMode!==`manual`;!s.value&&!e.disabled&&t&&_(r).changeModelValue(e.value)}},{default:C(()=>[k(t.$slots,`default`)]),_:3},8,[`id`,`type`,`as`,`as-child`,`aria-selected`,`aria-controls`,`data-state`,`disabled`,`data-disabled`,`data-orientation`])]),_:3},8,[`focusable`,`active`]))}})})))()}var Le;function Re(){return(Re=e((()=>{Le={slots:{root:`flex items-center gap-2`,list:`relative flex p-1 group`,indicator:`absolute transition-[translate,width] duration-200 ease-out motion-reduce:transition-none`,trigger:[`group relative inline-flex items-center min-w-0 data-[state=inactive]:text-muted hover:data-[state=inactive]:not-disabled:text-default font-medium rounded-md disabled:cursor-not-allowed disabled:opacity-75`,`transition-colors`],leadingIcon:`shrink-0`,leadingAvatar:`shrink-0`,leadingAvatarSize:``,label:`truncate`,trailingBadge:`shrink-0`,trailingBadgeSize:`sm`,content:`w-full rounded-md focus-visible:outline-3`},variants:{color:{primary:{content:`outline-primary/25`},secondary:{content:`outline-secondary/25`},success:{content:`outline-success/25`},info:{content:`outline-info/25`},warning:{content:`outline-warning/25`},error:{content:`outline-error/25`},neutral:{content:`outline-inverted/25`}},variant:{pill:{list:`bg-elevated rounded-lg`,trigger:[`grow`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:inset-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:rounded-md in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:shadow-xs in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:-z-10 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:isolate`],indicator:`rounded-md shadow-xs`},link:{list:`border-default`,indicator:`rounded-full`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:rounded-full`}},orientation:{horizontal:{root:`flex-col`,list:`w-full`,indicator:`left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position)`,trigger:`justify-center`},vertical:{list:`flex-col`,indicator:`top-0 h-(--reka-tabs-indicator-size) translate-y-(--reka-tabs-indicator-position)`}},size:{xs:{trigger:`px-2 py-1 text-xs gap-1`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},sm:{trigger:`px-2.5 py-1.5 text-xs gap-1.5`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},md:{trigger:`px-3 py-1.5 text-sm gap-1.5`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},lg:{trigger:`px-3 py-2 text-sm gap-2`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},xl:{trigger:`px-3 py-2 text-base gap-2`,leadingIcon:`size-6`,leadingAvatarSize:`xs`}}},compoundVariants:[{orientation:`horizontal`,variant:`pill`,class:{indicator:`inset-y-1`}},{orientation:`horizontal`,variant:`link`,class:{list:`border-b -mb-px`,indicator:`-bottom-px h-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-x-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-bottom-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:h-px`}},{orientation:`vertical`,variant:`pill`,class:{indicator:`inset-x-1`,list:`items-center`,trigger:`w-full justify-center`}},{orientation:`vertical`,variant:`link`,class:{list:`border-s -ms-px`,indicator:`-start-px w-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-y-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-start-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:w-px`}},{color:`primary`,variant:`pill`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-inverted outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-primary`]}},{color:`secondary`,variant:`pill`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-inverted outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-secondary`]}},{color:`success`,variant:`pill`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-inverted outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-success`]}},{color:`info`,variant:`pill`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-inverted outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-info`]}},{color:`warning`,variant:`pill`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-inverted outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-warning`]}},{color:`error`,variant:`pill`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-inverted outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-error`]}},{color:`neutral`,variant:`pill`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-inverted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-inverted`]}},{color:`primary`,variant:`link`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-primary outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-primary`]}},{color:`secondary`,variant:`link`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-secondary outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-secondary`]}},{color:`success`,variant:`link`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-success outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-success`]}},{color:`info`,variant:`link`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-info outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-info`]}},{color:`warning`,variant:`link`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-warning outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-warning`]}},{color:`error`,variant:`link`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-error outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-error`]}},{color:`neutral`,variant:`link`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-inverted`]}}],defaultVariants:{color:`primary`,variant:`pill`,size:`md`}}})))()}var H;function ze(){return(ze=e((()=>{o(),F(),Pe(),V(),Ie(),z(),Ee(),ne(),y(),ge(),pe(),oe(),je(),t(),Re(),H={__name:`Tabs`,props:{as:{type:null,required:!1},items:{type:Array,required:!1},color:{type:null,required:!1},variant:{type:null,required:!1},size:{type:null,required:!1},orientation:{type:null,required:!1,default:`horizontal`},content:{type:Boolean,required:!1,default:!0},valueKey:{type:null,required:!1,default:`value`},labelKey:{type:null,required:!1,default:`label`},class:{type:null,required:!1},ui:{type:Object,required:!1},defaultValue:{type:[String,Number],required:!1,default:`0`},modelValue:{type:[String,Number],required:!1},activationMode:{type:String,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0}},emits:[`update:modelValue`],setup(e,{expose:t,emit:i}){let a=e,o=i,s=d(),m=ce(`tabs`,a),g=_e(),ee=Te(m,[`as`,`unmountOnHide`],o),y=h(()=>re({extend:Le,...g.ui?.tabs||{}})({color:m.color,variant:m.variant,size:m.size,orientation:m.orientation})),b=f([]);function x(e,t){b.value[e]=t}return t({triggersRef:b}),(e,t)=>(S(),l(_(P),w(_(ee),{"model-value":_(m).modelValue,"default-value":_(m).defaultValue,orientation:_(m).orientation,"activation-mode":_(m).activationMode,"data-slot":`root`,class:y.value.root({class:[_(m).ui?.root,_(m).class]})}),{default:C(()=>[u(_(Ne),{"data-slot":`list`,class:r(y.value.list({class:_(m).ui?.list}))},{default:C(()=>[u(_(B),{"data-slot":`indicator`,class:r(y.value.indicator({class:_(m).ui?.indicator}))},null,8,[`class`]),k(e.$slots,`list-leading`),(S(!0),c(p,null,D(_(m).items,(t,i)=>(S(),l(_(Fe),{key:_(O)(t,_(m).valueKey)??i,ref_for:!0,ref:e=>x(i,e),value:_(O)(t,_(m).valueKey)??String(i),disabled:t.disabled,"data-slot":`trigger`,class:r(y.value.trigger({class:[_(m).ui?.trigger,t.ui?.trigger]}))},{default:C(()=>[k(e.$slots,`leading`,{item:t,index:i,ui:y.value},()=>[t.icon?(S(),l(me,{key:0,name:t.icon,"data-slot":`leadingIcon`,class:r(y.value.leadingIcon({class:[_(m).ui?.leadingIcon,t.ui?.leadingIcon]}))},null,8,[`name`,`class`])):t.avatar?(S(),l(Me,w({key:1,size:t.ui?.leadingAvatarSize||_(m).ui?.leadingAvatarSize||y.value.leadingAvatarSize()},{ref_for:!0},t.avatar,{"data-slot":`leadingAvatar`,class:y.value.leadingAvatar({class:[_(m).ui?.leadingAvatar,t.ui?.leadingAvatar]})}),null,16,[`size`,`class`])):T(``,!0)]),_(O)(t,_(m).labelKey)||s.default?(S(),c(`span`,{key:0,"data-slot":`label`,class:r(y.value.label({class:[_(m).ui?.label,t.ui?.label]}))},[k(e.$slots,`default`,{item:t,index:i},()=>[v(se(_(O)(t,_(m).labelKey)),1)])],2)):T(``,!0),k(e.$slots,`trailing`,{item:t,index:i,ui:y.value},()=>[t.badge||t.badge===0?(S(),l(n,w({key:0,color:`neutral`,variant:`outline`,size:t.ui?.trailingBadgeSize||_(m).ui?.trailingBadgeSize||y.value.trailingBadgeSize()},{ref_for:!0},typeof t.badge==`string`||typeof t.badge==`number`?{label:t.badge}:t.badge,{"data-slot":`trailingBadge`,class:y.value.trailingBadge({class:[_(m).ui?.trailingBadge,t.ui?.trailingBadge]})}),null,16,[`size`,`class`])):T(``,!0)])]),_:2},1032,[`value`,`disabled`,`class`]))),128)),k(e.$slots,`list-trailing`)]),_:3},8,[`class`]),_(m).content?(S(!0),c(p,{key:0},D(_(m).items,(t,n)=>(S(),l(_(R),{key:_(O)(t,_(m).valueKey)??n,value:_(O)(t,_(m).valueKey)??String(n),"data-slot":`content`,class:r(y.value.content({class:[_(m).ui?.content,t.ui?.content,t.class]}))},{default:C(()=>[k(e.$slots,t.slot||`content`,{item:t,index:n,ui:y.value},()=>[v(se(t.content),1)])]),_:2},1032,[`value`,`class`]))),128)):T(``,!0)]),_:3},16,[`model-value`,`default-value`,`orientation`,`activation-mode`,`class`]))}}})))()}var U,W,G,K,q,J,Y,X,Z,Q,Be;function $(){return($=e((()=>{o(),ze(),U=[{label:`Profile`,value:`profile`,slot:`profile`},{label:`Giving records`,value:`giving`,slot:`giving`},{label:`Household`,value:`household`,slot:`household`},{label:`Account`,value:`account`,slot:`account`}],W={title:`Nuxt UI/Tabs`,component:H,args:{items:U,variant:`link`,content:!1},argTypes:{variant:{control:`inline-radio`,options:[`link`,`pill`]}},parameters:{docs:{description:{component:`Underline tabs switch between sections of one page. That's UTabs with its
default variant ("link"): 44px tabs, 20px apart, a 2px accent bar under the
active one.

The segmented control switches between 2 to 4 views or filters of the same
list, like "Last 4 weeks / Last 8 weeks / All time". That's variant="pill":
a panel track with a line border, and the pressed option filled with line,
Night text, never a blue fill (v1.6). On a phone it fills its row with
equal options.`}}}},G={render:()=>({components:{UTabs:H},setup:()=>({items:U,active:f(`giving`)}),template:`
      <div class="max-w-2xl">
        <UTabs v-model="active" :items="items">
          <template #profile><p class="type-body pt-5 text-dk-text-2">Name, phone, address and preferred language.</p></template>
          <template #giving><p class="type-body pt-5 text-dk-text-2">Every gift this member gave, by fund and year.</p></template>
          <template #household><p class="type-body pt-5 text-dk-text-2">Who shares an envelope number with this member.</p></template>
          <template #account><p class="type-body pt-5 text-dk-text-2">Their giving-app login and saved payment methods.</p></template>
        </UTabs>
      </div>`})},K={render:()=>({components:{UTabs:H},setup:()=>({items:[{label:`All`,value:`all`,badge:5},{label:`Counting`,value:`counting`,badge:1},{label:`Posted`,value:`posted`,badge:3},{label:`Needs attention`,value:`failed`,badge:1}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="all" :ui="{ trailingBadge: 'ms-1.5' }" /></div>`})},q={render:()=>({components:{UTabs:H},setup:()=>({items:[{label:`Profile`,value:`profile`},{label:`Giving records`,value:`giving`},{label:`Account`,value:`account`,disabled:!0}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="profile" /></div>`})},J={render:()=>({components:{UTabs:H},setup:()=>({frequency:f(`weekly`),items:[{label:`One time`,value:`once`},{label:`Weekly`,value:`weekly`}]}),template:`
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