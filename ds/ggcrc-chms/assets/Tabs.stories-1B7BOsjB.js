import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as t,E as n,T as r,et as i}from"./iframe-C8oCsHIm.js";import{$ as a,$n as o,$t as s,A as c,C as l,Fn as u,Ht as d,Jt as f,Kt as p,Ln as m,N as h,Nn as g,S as _,Sn as v,Tn as y,X as b,Xn as ee,Zt as x,_ as S,ar as C,bn as te,cr as ne,d as re,en as w,et as ie,f as ae,g as T,gn as oe,h as se,hn as E,in as D,it as ce,jn as le,m as ue,n as de,nr as O,on as k,p as fe,q as pe,qn as A,qt as me,rn as j,rt as he,sr as ge,t as _e,tn as M,u as ve,vn as ye,w as be,wn as N,yn as P}from"./Avatar-DTDgg8bn.js";import{a as xe,n as Se,o as Ce,t as we}from"./useForwardProps-CCdHVXxM.js";import{i as Te,n as F,r as Ee,t as I}from"./useId-D1F7mZod.js";import{n as L,t as R}from"./useForwardExpose-DELFldQ3.js";import{a as De,i as Oe,o as ke,s as Ae}from"./utils-DR-SAOUl.js";import{n as z,r as je,t as Me}from"./RovingFocusGroup-DwwYvaeJ.js";var B;function V(){return(V=e((()=>{R(),I(),S(),t(),ke(),z(),d(),b(),B=k({__name:`RovingFocusItem`,props:{tabStopId:{type:String,required:!1},focusable:{type:Boolean,required:!1,default:!0},active:{type:Boolean,required:!1},allowShiftKey:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`span`}},setup(e){let t=e,n=je(),r=F(),o=x(()=>t.tabStopId||r),c=x(()=>n.currentTabStopId.value===o.value),{getItems:l,CollectionItem:u}=i();P(()=>{t.focusable&&n.onFocusableItemAdd()}),te(()=>{t.focusable&&n.onFocusableItemRemove()}),g(()=>t.focusable,(e,t)=>{e!==t&&(e?n.onFocusableItemAdd():n.onFocusableItemRemove())});function d(e){if(e.defaultPrevented)return;if(e.key===`Tab`&&e.shiftKey){n.onItemShiftTab();return}if(e.target!==e.currentTarget)return;let r=De(e,n.orientation.value,n.dir.value);if(r!==void 0){if(e.metaKey||e.ctrlKey||e.altKey||!t.allowShiftKey&&e.shiftKey)return;e.preventDefault();let i=[...l().map(e=>e.ref).filter(e=>e.dataset.disabled!==``)];if(r===`last`)i.reverse();else if(r===`prev`||r===`next`){r===`prev`&&i.reverse();let t=i.indexOf(e.currentTarget);i=n.loop.value?Ae(i,t+1):i.slice(t+1)}oe(()=>Oe(i))}}let{forwardRef:f,currentElement:p}=L(),h=ee();g(p,e=>{h.value=e},{immediate:!0,flush:`post`}),a(h,`keydown`,d);function _(e){h.value=e.currentTarget}return(t,r)=>(v(),s(O(u),null,{default:m(()=>[D(O(T),{ref:O(f),tabindex:c.value?0:-1,"data-orientation":O(n).orientation.value,"data-active":e.active?``:void 0,"data-disabled":e.focusable?void 0:``,as:e.as,"as-child":e.asChild,onMousedown:r[0]||=t=>{e.focusable?O(n).onItemFocus(o.value):t.preventDefault()},onFocus:r[1]||=e=>O(n).onItemFocus(o.value),onFocusin:_},{default:m(()=>[y(t.$slots,`default`)]),_:3},8,[`tabindex`,`data-orientation`,`data-active`,`data-disabled`,`as`,`as-child`])]),_:3}))}})})))()}var H,Ne,Pe;function U(){return(U=e((()=>{l(),Ee(),R(),I(),S(),d(),b(),[H,Ne]=_(`TabsRoot`),Pe=k({__name:`TabsRoot`,props:{defaultValue:{type:null,required:!1},orientation:{type:String,required:!1,default:`horizontal`},dir:{type:String,required:!1},activationMode:{type:String,required:!1,default:`automatic`},modelValue:{type:null,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,{orientation:i,unmountOnHide:a,dir:c}=o(n),l=Te(c);L();let u=ce(n,`modelValue`,r,{defaultValue:n.defaultValue,passive:n.modelValue===void 0}),d=A(),f=ee(new Set);return Ne({modelValue:u,changeModelValue:e=>{u.value=e},orientation:i,dir:l,unmountOnHide:a,activationMode:n.activationMode,baseId:F(void 0,`reka-tabs`),tabsList:d,contentIds:f,registerContent:e=>{f.value=new Set([...f.value,e])},unregisterContent:e=>{let t=new Set(f.value);t.delete(e),f.value=t}}),(t,n)=>(v(),s(O(T),{dir:O(l),"data-orientation":O(i),"as-child":e.asChild,as:e.as},{default:m(()=>[y(t.$slots,`default`,{modelValue:O(u)})]),_:3},8,[`dir`,`data-orientation`,`as-child`,`as`]))}})})))()}function Fe(e,t){return`${e}-trigger-${t}`}function Ie(e,t){return`${e}-content-${t}`}var Le;function Re(){return(Re=e((()=>{R(),Ce(),S(),U(),d(),Le=k({__name:`TabsContent`,props:{value:{type:[String,Number],required:!0},forceMount:{type:Boolean,required:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let t=e,{forwardRef:n}=L(),r=H(),i=x(()=>Fe(r.baseId,t.value)),a=x(()=>Ie(r.baseId,t.value)),o=x(()=>t.value===r.modelValue.value),c=A(o.value);return P(()=>{r.registerContent(t.value),requestAnimationFrame(()=>{c.value=!1})}),ye(()=>{r.unregisterContent(t.value)}),(t,l)=>(v(),s(O(xe),{present:e.forceMount||o.value,"force-mount":``},{default:m(({present:s})=>[D(O(T),{id:a.value,ref:O(n),"as-child":e.asChild,as:e.as,role:`tabpanel`,"data-state":o.value?`active`:`inactive`,"data-orientation":O(r).orientation.value,"aria-labelledby":i.value,hidden:!s,tabindex:`0`,style:ge({animationDuration:c.value?`0s`:void 0})},{default:m(()=>[!O(r).unmountOnHide.value||s?y(t.$slots,`default`,{},void 0,void 0,0):w(`v-if`,!0)]),_:2},1032,[`id`,`as-child`,`as`,`data-state`,`data-orientation`,`aria-labelledby`,`hidden`,`style`])]),_:3},8,[`present`]))}})})))()}var ze;function Be(){return(Be=e((()=>{R(),S(),U(),d(),b(),ze=k({__name:`TabsIndicator`,props:{asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e,{expose:t}){let n=e,r=H();t({updateIndicatorStyle:c}),L();let i=ie(),a=A({size:null,thickness:null,position:null}),o=A([]);g(()=>[r.modelValue.value,r?.dir.value],()=>{c()},{immediate:!0,flush:`post`}),u(()=>{o.value=Array.from(r.tabsList.value?.querySelectorAll(`[role="tab"]`)||[])}),he(x(()=>[r.tabsList.value,...o.value]),c);function c(){let e=r.tabsList.value?.querySelector(`[role="tab"][data-state="active"]`);e&&(r.orientation.value===`horizontal`?a.value={size:e.offsetWidth,thickness:e.offsetHeight,position:e.offsetLeft}:a.value={size:e.offsetHeight,thickness:e.offsetWidth,position:e.offsetTop})}return(e,t)=>O(i)&&typeof a.value.size==`number`?(v(),s(O(T),E({key:0},n,{style:{"--reka-tabs-indicator-size":`${a.value.size}px`,"--reka-tabs-indicator-thickness":`${a.value.thickness}px`,"--reka-tabs-indicator-position":`${a.value.position}px`}}),{default:m(()=>[y(e.$slots,`default`)]),_:3},16,[`style`])):w(`v-if`,!0)}})})))()}var Ve;function He(){return(He=e((()=>{R(),S(),z(),U(),d(),Ve=k({__name:`TabsList`,props:{loop:{type:Boolean,required:!1,default:!0},asChild:{type:Boolean,required:!1},as:{type:null,required:!1}},setup(e){let{loop:t}=o(e),{forwardRef:n,currentElement:r}=L(),i=H();return i.tabsList=r,(r,a)=>(v(),s(O(Me),{"as-child":``,orientation:O(i).orientation.value,dir:O(i).dir.value,loop:O(t)},{default:m(()=>[D(O(T),{ref:O(n),role:`tablist`,"as-child":e.asChild,as:e.as,"aria-orientation":O(i).orientation.value},{default:m(()=>[y(r.$slots,`default`)]),_:3},8,[`as-child`,`as`,`aria-orientation`])]),_:3},8,[`orientation`,`dir`,`loop`]))}})})))()}var Ue;function W(){return(W=e((()=>{R(),S(),V(),U(),d(),Ue=k({__name:`TabsTrigger`,props:{value:{type:[String,Number],required:!0},disabled:{type:Boolean,required:!1,default:!1},asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`}},setup(e){let t=e,{forwardRef:n}=L(),r=H(),i=x(()=>Fe(r.baseId,t.value)),a=x(()=>r.contentIds.value.has(t.value)?Ie(r.baseId,t.value):void 0),o=x(()=>t.value===r.modelValue.value);return(t,c)=>(v(),s(O(B),{"as-child":``,focusable:!e.disabled,active:o.value},{default:m(()=>[D(O(T),{id:i.value,ref:O(n),role:`tab`,type:e.as===`button`?`button`:void 0,as:e.as,"as-child":e.asChild,"aria-selected":o.value?`true`:`false`,"aria-controls":a.value,"data-state":o.value?`active`:`inactive`,disabled:e.disabled,"data-disabled":e.disabled?``:void 0,"data-orientation":O(r).orientation.value,onMousedown:c[0]||=me(t=>{t.defaultPrevented||(!e.disabled&&t.ctrlKey===!1?O(r).changeModelValue(e.value):t.preventDefault())},[`left`]),onKeydown:c[1]||=p(t=>{t.defaultPrevented||O(r).changeModelValue(e.value)},[`enter`,`space`]),onFocus:c[2]||=()=>{let t=O(r).activationMode!==`manual`;!o.value&&!e.disabled&&t&&O(r).changeModelValue(e.value)}},{default:m(()=>[y(t.$slots,`default`)]),_:3},8,[`id`,`type`,`as`,`as-child`,`aria-selected`,`aria-controls`,`data-state`,`disabled`,`data-disabled`,`data-orientation`])]),_:3},8,[`focusable`,`active`]))}})})))()}var We;function Ge(){return(Ge=e((()=>{We={slots:{root:`flex items-center gap-2`,list:`relative flex p-1 group`,indicator:`absolute transition-[translate,width] duration-200 ease-out motion-reduce:transition-none`,trigger:[`group relative inline-flex items-center min-w-0 data-[state=inactive]:text-muted hover:data-[state=inactive]:not-disabled:text-default font-medium rounded-md disabled:cursor-not-allowed disabled:opacity-75`,`transition-colors`],leadingIcon:`shrink-0`,leadingAvatar:`shrink-0`,leadingAvatarSize:``,label:`truncate`,trailingBadge:`shrink-0`,trailingBadgeSize:`sm`,content:`w-full rounded-md focus-visible:outline-3`},variants:{color:{primary:{content:`outline-primary/25`},secondary:{content:`outline-secondary/25`},success:{content:`outline-success/25`},info:{content:`outline-info/25`},warning:{content:`outline-warning/25`},error:{content:`outline-error/25`},neutral:{content:`outline-inverted/25`}},variant:{pill:{list:`bg-elevated rounded-lg`,trigger:[`grow`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:inset-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:rounded-md in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:shadow-xs in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:-z-10 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:isolate`],indicator:`rounded-md shadow-xs`},link:{list:`border-default`,indicator:`rounded-full`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:content-[''] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:absolute in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:rounded-full`}},orientation:{horizontal:{root:`flex-col`,list:`w-full`,indicator:`left-0 w-(--reka-tabs-indicator-size) translate-x-(--reka-tabs-indicator-position)`,trigger:`justify-center`},vertical:{list:`flex-col`,indicator:`top-0 h-(--reka-tabs-indicator-size) translate-y-(--reka-tabs-indicator-position)`}},size:{xs:{trigger:`px-2 py-1 text-xs gap-1`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},sm:{trigger:`px-2.5 py-1.5 text-xs gap-1.5`,leadingIcon:`size-4`,leadingAvatarSize:`3xs`},md:{trigger:`px-3 py-1.5 text-sm gap-1.5`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},lg:{trigger:`px-3 py-2 text-sm gap-2`,leadingIcon:`size-5`,leadingAvatarSize:`2xs`},xl:{trigger:`px-3 py-2 text-base gap-2`,leadingIcon:`size-6`,leadingAvatarSize:`xs`}}},compoundVariants:[{orientation:`horizontal`,variant:`pill`,class:{indicator:`inset-y-1`}},{orientation:`horizontal`,variant:`link`,class:{list:`border-b -mb-px`,indicator:`-bottom-px h-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-x-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-bottom-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:h-px`}},{orientation:`vertical`,variant:`pill`,class:{indicator:`inset-x-1`,list:`items-center`,trigger:`w-full justify-center`}},{orientation:`vertical`,variant:`link`,class:{list:`border-s -ms-px`,indicator:`-start-px w-px`,trigger:`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:inset-y-0 in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:-start-[calc(var(--spacing)+1px)] in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:w-px`}},{color:`primary`,variant:`pill`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-inverted outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-primary`]}},{color:`secondary`,variant:`pill`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-inverted outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-secondary`]}},{color:`success`,variant:`pill`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-inverted outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-success`]}},{color:`info`,variant:`pill`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-inverted outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-info`]}},{color:`warning`,variant:`pill`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-inverted outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-warning`]}},{color:`error`,variant:`pill`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-inverted outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-error`]}},{color:`neutral`,variant:`pill`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-inverted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-inverted`]}},{color:`primary`,variant:`link`,class:{indicator:`bg-primary`,trigger:[`data-[state=active]:text-primary outline-primary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-primary`]}},{color:`secondary`,variant:`link`,class:{indicator:`bg-secondary`,trigger:[`data-[state=active]:text-secondary outline-secondary/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-secondary`]}},{color:`success`,variant:`link`,class:{indicator:`bg-success`,trigger:[`data-[state=active]:text-success outline-success/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-success`]}},{color:`info`,variant:`link`,class:{indicator:`bg-info`,trigger:[`data-[state=active]:text-info outline-info/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-info`]}},{color:`warning`,variant:`link`,class:{indicator:`bg-warning`,trigger:[`data-[state=active]:text-warning outline-warning/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-warning`]}},{color:`error`,variant:`link`,class:{indicator:`bg-error`,trigger:[`data-[state=active]:text-error outline-error/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-error`]}},{color:`neutral`,variant:`link`,class:{indicator:`bg-inverted`,trigger:[`data-[state=active]:text-highlighted outline-inverted/25 focus-visible:outline-3`,`in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:after:bg-inverted`]}}],defaultVariants:{color:`primary`,variant:`pill`,size:`md`}}})))()}var G;function Ke(){return(Ke=e((()=>{d(),U(),He(),Be(),W(),Re(),we(),be(),ue(),h(),ae(),re(),de(),n(),Ge(),G={__name:`Tabs`,props:{as:{type:null,required:!1},items:{type:Array,required:!1},color:{type:null,required:!1},variant:{type:null,required:!1},size:{type:null,required:!1},orientation:{type:null,required:!1,default:`horizontal`},content:{type:Boolean,required:!1,default:!0},valueKey:{type:null,required:!1,default:`value`},labelKey:{type:null,required:!1,default:`label`},class:{type:null,required:!1},ui:{type:Object,required:!1},defaultValue:{type:[String,Number],required:!1,default:`0`},modelValue:{type:[String,Number],required:!1},activationMode:{type:String,required:!1},unmountOnHide:{type:Boolean,required:!1,default:!0}},emits:[`update:modelValue`],setup(e,{expose:t,emit:n}){let i=e,a=n,o=le(),l=se(`tabs`,i),u=pe(),d=Se(l,[`as`,`unmountOnHide`],a),p=x(()=>fe({extend:We,...u.ui?.tabs||{}})({color:l.color,variant:l.variant,size:l.size,orientation:l.orientation})),h=A([]);function g(e,t){h.value[e]=t}return t({triggersRef:h}),(e,t)=>(v(),s(O(Pe),E(O(d),{"model-value":O(l).modelValue,"default-value":O(l).defaultValue,orientation:O(l).orientation,"activation-mode":O(l).activationMode,"data-slot":`root`,class:p.value.root({class:[O(l).ui?.root,O(l).class]})}),{default:m(()=>[D(O(Ve),{"data-slot":`list`,class:C(p.value.list({class:O(l).ui?.list}))},{default:m(()=>[D(O(ze),{"data-slot":`indicator`,class:C(p.value.indicator({class:O(l).ui?.indicator}))},null,8,[`class`]),y(e.$slots,`list-leading`),(v(!0),M(f,null,N(O(l).items,(t,n)=>(v(),s(O(Ue),{key:O(c)(t,O(l).valueKey)??n,ref_for:!0,ref:e=>g(n,e),value:O(c)(t,O(l).valueKey)??String(n),disabled:t.disabled,"data-slot":`trigger`,class:C(p.value.trigger({class:[O(l).ui?.trigger,t.ui?.trigger]}))},{default:m(()=>[y(e.$slots,`leading`,{item:t,index:n,ui:p.value},()=>[t.icon?(v(),s(ve,{key:0,name:t.icon,"data-slot":`leadingIcon`,class:C(p.value.leadingIcon({class:[O(l).ui?.leadingIcon,t.ui?.leadingIcon]}))},null,8,[`name`,`class`])):t.avatar?(v(),s(_e,E({key:1,size:t.ui?.leadingAvatarSize||O(l).ui?.leadingAvatarSize||p.value.leadingAvatarSize()},{ref_for:!0},t.avatar,{"data-slot":`leadingAvatar`,class:p.value.leadingAvatar({class:[O(l).ui?.leadingAvatar,t.ui?.leadingAvatar]})}),null,16,[`size`,`class`])):w(``,!0)]),O(c)(t,O(l).labelKey)||o.default?(v(),M(`span`,{key:0,"data-slot":`label`,class:C(p.value.label({class:[O(l).ui?.label,t.ui?.label]}))},[y(e.$slots,`default`,{item:t,index:n},()=>[j(ne(O(c)(t,O(l).labelKey)),1)])],2)):w(``,!0),y(e.$slots,`trailing`,{item:t,index:n,ui:p.value},()=>[t.badge||t.badge===0?(v(),s(r,E({key:0,color:`neutral`,variant:`outline`,size:t.ui?.trailingBadgeSize||O(l).ui?.trailingBadgeSize||p.value.trailingBadgeSize()},{ref_for:!0},typeof t.badge==`string`||typeof t.badge==`number`?{label:t.badge}:t.badge,{"data-slot":`trailingBadge`,class:p.value.trailingBadge({class:[O(l).ui?.trailingBadge,t.ui?.trailingBadge]})}),null,16,[`size`,`class`])):w(``,!0)])]),_:2},1032,[`value`,`disabled`,`class`]))),128)),y(e.$slots,`list-trailing`)]),_:3},8,[`class`]),O(l).content?(v(!0),M(f,{key:0},N(O(l).items,(t,n)=>(v(),s(O(Le),{key:O(c)(t,O(l).valueKey)??n,value:O(c)(t,O(l).valueKey)??String(n),"data-slot":`content`,class:C(p.value.content({class:[O(l).ui?.content,t.ui?.content,t.class]}))},{default:m(()=>[y(e.$slots,t.slot||`content`,{item:t,index:n,ui:p.value},()=>[j(ne(t.content),1)])]),_:2},1032,[`value`,`class`]))),128)):w(``,!0)]),_:3},16,[`model-value`,`default-value`,`orientation`,`activation-mode`,`class`]))}}})))()}var K,qe,q,J,Y,X,Z,Q,Je;function $(){return($=e((()=>{d(),Ke(),K=[{label:`Profile`,value:`profile`,slot:`profile`},{label:`Giving records`,value:`giving`,slot:`giving`},{label:`Household`,value:`household`,slot:`household`},{label:`Account`,value:`account`,slot:`account`}],qe={title:`Nuxt UI/Tabs`,component:G,args:{items:K,variant:`link`,content:!1},argTypes:{variant:{control:`inline-radio`,options:[`link`,`pill`]}},parameters:{docs:{description:{component:`Underline tabs switch between sections of one page. That's UTabs with its
default variant ("link"): 40px tabs, 20px apart, a 2px accent bar under the
active one.

The segmented control switches between 2 to 4 views of the same list, like
one-time vs. weekly. That's variant="pill". The pressed option sits on panel
with shadow-xs, Night text, never a blue fill.`}}}},q={render:()=>({components:{UTabs:G},setup:()=>({items:K,active:A(`giving`)}),template:`
      <div class="max-w-2xl">
        <UTabs v-model="active" :items="items">
          <template #profile><p class="type-body pt-5 text-dk-text-2">Name, phone, address and preferred language.</p></template>
          <template #giving><p class="type-body pt-5 text-dk-text-2">Every gift this member gave, by fund and year.</p></template>
          <template #household><p class="type-body pt-5 text-dk-text-2">Who shares an envelope number with this member.</p></template>
          <template #account><p class="type-body pt-5 text-dk-text-2">Their giving-app login and saved payment methods.</p></template>
        </UTabs>
      </div>`})},J={render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`All`,value:`all`,badge:5},{label:`Counting`,value:`counting`,badge:1},{label:`Posted`,value:`posted`,badge:3},{label:`Needs attention`,value:`failed`,badge:1}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="all" :ui="{ trailingBadge: 'ms-1.5' }" /></div>`})},Y={render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`Profile`,value:`profile`},{label:`Giving records`,value:`giving`},{label:`Account`,value:`account`,disabled:!0}]}),template:`<div class="max-w-2xl"><UTabs :items="items" :content="false" default-value="profile" /></div>`})},X={render:()=>({components:{UTabs:G},setup:()=>({frequency:A(`weekly`),items:[{label:`One time`,value:`once`},{label:`Weekly`,value:`weekly`}]}),template:`
      <div class="flex flex-col gap-3">
        <UTabs v-model="frequency" :items="items" variant="pill" :content="false" class="w-[280px]" :ui="{ list: 'w-full' }" />
        <p class="type-caption text-dk-muted">Selected: {{ frequency }}</p>
      </div>`})},Z={parameters:{docs:{description:{story:`Three or four views of the same list, in a toolbar.`}}},render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`},{label:`Year`,value:`year`}]}),template:`<UTabs :items="items" variant="pill" :content="false" default-value="week" />`})},Q={parameters:{docs:{description:{story:`Size tabs for the Chinese labels. Switch Locale to 中文 for the rest of the UI.`}}},render:()=>({components:{UTabs:G},setup:()=>({items:[{label:`個人資料`,value:`profile`},{label:`奉獻紀錄`,value:`giving`},{label:`家庭成員`,value:`household`}]}),template:`<div class="max-w-2xl" lang="zh-Hant"><UTabs :items="items" :content="false" default-value="giving" /></div>`})},Je=[`Underline`,`UnderlineWithCounts`,`UnderlineDisabled`,`Segmented`,`SegmentedViews`,`Bilingual`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}$();export{Q as Bilingual,X as Segmented,Z as SegmentedViews,q as Underline,Y as UnderlineDisabled,J as UnderlineWithCounts,Je as __namedExportsOrder,qe as default};