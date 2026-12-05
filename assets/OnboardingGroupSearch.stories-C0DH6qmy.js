import"./useTranslation-DTjveCaD.js";import{A as e,t}from"./iframe-UmJssgno.js";import{r as n}from"./Schedule-ZdJy3SJg.js";import"./createLucideIcon-BJ3zKE3w.js";import{t as r}from"./chevron-right-cUOgkBj7.js";import{t as i}from"./graduation-cap-FcwHF0mi.js";import"./search-CUGHh8N3.js";import"./x-kOAdbn7Q.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-DwRk7mYx.js";import"./InlineSpinner-DNzDDKiE.js";import{t as a}from"./Button-Bj7M9ACY.js";import"./Button-BZuW4Qra.js";import"./IconButton-C-BBCxXo.js";import"./IconButton-Y0aEXR-A.js";import"./Pressable-DDBrNO-L.js";import"./Pressable-BIvilC0h.js";import"./use-reduced-motion-FUhoBjip.js";import"./AnimatePresence-C2ADKgUm.js";import"./LoaderTransitionContext-DMrcIXXt.js";import"./BlurTransition-pPwldNf6.js";import"./BlurTransition-DqTAlQFr.js";import"./Typography-CsIjcA6y.js";import"./Typography-C8qSOXNy.js";import"./AsyncContentTransition-BcW212hR.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./Skeleton--QNjBLlO.js";import"./Skeleton-DUnX2gG4.js";import"./FormField-jppG1Kod.js";import"./FormField-BG-Z7xcq.js";import"./Input-HghgA90B.js";import"./Input-DU_Erg2N.js";import{t as o}from"./ListRow-CjQOAB5S.js";import"./ListRow-BJwlN9nY.js";import{n as s,t as c}from"./GroupSearchResultsRegion-C6uXP6Xw.js";var l=e(),u=t(),d=[{id:`164567`,name:`ТРПО25-2`,description:`Факультет информационных технологий и анализа больших данных`,type:n.GROUP,guid:``,source:`storybook`},{id:`164568`,name:`Очень длинное название учебной группы финансового колледжа`,description:`Центр инновационных образовательных и языковых стратегий`,type:n.GROUP,guid:``,source:`storybook`}];function f({state:e,count:t=2,reducedMotion:n=!1,initiallySelected:f=!1}){let[p,m]=(0,l.useState)(e===`idle`?``:`ТРПО`),[h,g]=(0,l.useState)(`idle`),[_,v]=(0,l.useState)(f?d[0].name:``),[y,b]=(0,l.useState)(t),x=(0,l.useRef)(null),S=e===`cycle`?h:e;return(0,l.useEffect)(()=>{if(e!==`cycle`||!p)return;g(`typing`);let t=window.setTimeout(()=>g(`searching`),300),n=window.setTimeout(()=>g(`results`),800);return()=>{window.clearTimeout(t),window.clearTimeout(n)}},[p,e]),(0,u.jsx)(`div`,{style:{width:`min(100%, 390px)`,marginInline:`auto`},children:(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--ui-space-3)`},children:[(0,u.jsx)(s,{example:`ТРПО25-2`,inputRef:x,searchQuery:p,setSearchQuery:m,ariaLabel:`Поиск группы`}),(0,u.jsx)(c,{status:S,query:p,results:S===`results`?d.slice(0,y):[],hint:S===`idle`&&p?`Введите минимум 2 символа.`:null,emptyMessage:`Группа не найдена`,reducedMotion:n,renderResult:e=>(0,u.jsx)(o,{title:e.name,description:e.description,leading:(0,u.jsx)(i,{size:18}),trailing:(0,u.jsx)(r,{size:16}),trailingInside:!0,onClick:()=>v(e.name)})}),_?(0,u.jsxs)(`span`,{role:`status`,children:[`Выбрано: `,_]}):null,e===`cycle`?(0,u.jsxs)(`div`,{style:{display:`flex`,gap:`var(--ui-space-2)`,flexWrap:`wrap`},children:[(0,u.jsx)(a,{variant:`ghost`,size:`sm`,onClick:()=>m(e=>`${e}А`),children:`Новый запрос`}),(0,u.jsx)(a,{variant:`ghost`,size:`sm`,onClick:()=>b(y===1?2:1),children:y===1?`Два результата`:`Один результат`})]}):null]})})}var p={title:`Screens/Onboarding/Group search`,component:f,parameters:{layout:`padded`},args:{state:`idle`}};const m={},h={args:{state:`typing`}},g={args:{state:`searching`}},_={args:{state:`results`,count:1}},v={args:{state:`results`,count:2}},y={args:{state:`empty`}},b={args:{state:`error`}},x={args:{state:`results`,count:1,initiallySelected:!0}},S={args:{state:`cycle`}},C={args:{state:`cycle`,reducedMotion:!0}},w={args:{state:`results`,count:2},parameters:{viewport:{defaultViewport:`smallMobile`}}},T={args:{state:`results`,count:2},globals:{theme:`dark`}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    state: "typing"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    state: "searching"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    state: "results",
    count: 1
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    state: "results",
    count: 2
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    state: "empty"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    state: "error"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    state: "results",
    count: 1,
    initiallySelected: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    state: "cycle"
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    state: "cycle",
    reducedMotion: true
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    state: "results",
    count: 2
  },
  parameters: {
    viewport: {
      defaultViewport: "smallMobile"
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    state: "results",
    count: 2
  },
  globals: {
    theme: "dark"
  }
}`,...T.parameters?.docs?.source}}};const E=[`Idle`,`Typing`,`SearchingSkeleton`,`OneResult`,`MultipleResults`,`Empty`,`Error`,`SelectedResult`,`RapidQueryChanges`,`ReducedMotion`,`LongNamesSmallMobile`,`Dark`];export{T as Dark,y as Empty,b as Error,m as Idle,w as LongNamesSmallMobile,v as MultipleResults,_ as OneResult,S as RapidQueryChanges,C as ReducedMotion,g as SearchingSkeleton,x as SelectedResult,h as Typing,E as __namedExportsOrder,p as default};