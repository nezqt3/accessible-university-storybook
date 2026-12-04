import"./preload-helper-DGWYlufl.js";import"./useTranslation-CUDOm5rb.js";import{A as e,t}from"./iframe-D7yNJNn8.js";import"./react-dom-B1n0_9s6.js";import"./request-Dj9fUDYw.js";import"./Schedule-ZdJy3SJg.js";import{i as n}from"./chunk-OE4NN4TA-CPXLs42F.js";import"./createLucideIcon-DwKZKaN2.js";import"./check-Br33tvP3.js";import"./chevron-down-DKI7g1jD.js";import"./chevron-right-Dxbks0L0.js";import"./map-pin-BGjDjncm.js";import"./search-CIcDTRGe.js";import"./x-BOxFGrsK.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-CtJGGNua.js";import"./InlineSpinner-DNzDDKiE.js";import"./IconButton-C4WWVdSm.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-BaxwKppZ.js";import"./CloseButton-3dgHubEl.js";import"./CloseButton-CtKIHW8C.js";import"./Pressable-TUOvwT69.js";import"./Pressable-BIvilC0h.js";import"./use-reduced-motion-D7MIZas6.js";import"./ModalOverlay-BVRXUgQP.js";import"./LoaderTransitionContext-DB6gBEDR.js";import"./Card-CD88lchh.js";import"./Card-DL18jfIZ.js";import"./Typography-BcNvPU-W.js";import"./Typography-C8qSOXNy.js";import{t as r}from"./EmptyState-CXMosyOE.js";import"./EmptyState-Cbkh9yGG.js";import"./Skeleton-pJc_6XOp.js";import"./Skeleton-DUnX2gG4.js";import"./FormField-guHyk7JR.js";import"./FormField-BG-Z7xcq.js";import"./Input-ZjGKrinb.js";import"./Input-DU_Erg2N.js";import"./Select-Bk2z5MNJ.js";import"./Modal-BHH9rb9L.js";import"./ModalHeader-5BY-QnXH.js";import"./ModalHeader-cNA9CKDF.js";import"./Select-XjaTjXVk.js";import"./Tabs-DFOg-gIC.js";import"./Tabs-C0dcJ1GW.js";import"./ListRow-pbrkHuFW.js";import"./ListRow-BJwlN9nY.js";import"./useApiText-BtoVoMvL.js";import"./ApiText-CJXQcSmq.js";import"./lessonTime-Dw1tfxp8.js";import"./AuditoriumMapLink-DDyddTAo.js";import{n as i,r as a,s as o,t as s}from"./GroupSearchModal-B-PZm1TY.js";import{t as c}from"./scheduleSearch.fixtures-C2NEyi9Z.js";var l=e(),u=t();function d({state:e=`default`}){let[t,n]=(0,l.useState)(``),[d,f]=(0,l.useState)(e===`custom`?`custom`:`today`),[p,m]=(0,l.useState)(e===`selected-building`?`storybook-building`:`__all-buildings__`),[h,g]=(0,l.useState)(new Set([`storybook-building`])),_=[...c,{...c[0],id:`storybook-building-2`,abbr:`ЛП49/2`,name:`Ленинградский проспект, 49/2`,address:`Москва, Ленинградский проспект, 49/2`,auditoriums:c[0].auditoriums.map(e=>({...e,id:`${e.id}-second-building`}))}],v=[{value:`__all-buildings__`,label:`Все корпуса`},..._.map((e,t)=>({value:o(e,t),label:e.abbr&&e.name?`${e.abbr} · ${e.name}`:e.name||`Корпус`}))],y=p===`__all-buildings__`?_:_.filter((e,t)=>o(e,t)===p);return(0,u.jsxs)(`section`,{className:`free-auditoriums`,children:[(0,u.jsx)(i,{auditorium:t,onAuditoriumChange:n,datePreset:d,customDateLabel:`11 сент.`,onDatePresetChange:f,building:p,buildingOptions:v,onBuildingChange:e=>{m(e),g(e===`__all-buildings__`?new Set:new Set([e]))}}),e===`loading`?(0,u.jsx)(s,{}):e===`empty`?(0,u.jsx)(r,{size:`sm`,title:`Аудитории не найдены`,description:`Измените номер аудитории или выберите другой день.`}):e===`error`?(0,u.jsx)(r,{size:`sm`,title:`Не удалось выполнить поиск`,description:`Не удалось найти свободные аудитории.`}):(0,u.jsx)(a,{buildings:y,selectedDate:`2026-09-11`,expandedBuildings:h,onSelect:()=>{},onToggle:e=>g(t=>t.has(e)?new Set:new Set([e])),displayMode:p===`__all-buildings__`?`grouped`:`rooms`})]})}var f={title:`Schedule/FreeAuditoriums`,component:d,parameters:{layout:`padded`},decorators:[e=>(0,u.jsx)(n,{children:(0,u.jsx)(`div`,{style:{width:`min(100%, 320px)`,minWidth:0},children:(0,u.jsx)(e,{})})})]};const p={},m={args:{state:`selected-building`}},h={args:{state:`custom`}},g={args:{state:`loading`}},_={args:{state:`empty`}},v={args:{state:`error`}},y={parameters:{viewport:{defaultViewport:`smallMobile`}}},b={...h,globals:{theme:`dark`,textScale:`large`}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    state: "selected-building"
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    state: "custom"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    state: "loading"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    state: "empty"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    state: "error"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "smallMobile"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...CustomDate,
  globals: {
    theme: "dark",
    textScale: "large"
  }
}`,...b.parameters?.docs?.source}}};const x=[`FullDayAndIntervals`,`SelectedBuildingRoomsOnly`,`CustomDate`,`Loading`,`Empty`,`Error`,`CompactMobile`,`DarkLargeText`];export{y as CompactMobile,h as CustomDate,b as DarkLargeText,_ as Empty,v as Error,p as FullDayAndIntervals,g as Loading,m as SelectedBuildingRoomsOnly,x as __namedExportsOrder,f as default};