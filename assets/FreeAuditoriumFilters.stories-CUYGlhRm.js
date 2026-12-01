import"./preload-helper-DGWYlufl.js";import"./useTranslation-BdbtYATB.js";import{A as e,t}from"./iframe-DGXSTw3c.js";import"./react-dom-DPsny5em.js";import"./Schedule-DWc8A68-.js";import{i as n}from"./chunk-OE4NN4TA-B59Kbe1g.js";import"./createLucideIcon-DUfG5q6j.js";import"./check-BbJZ1hIF.js";import"./chevron-down-CRRJHTjG.js";import"./chevron-right-BkAKfXeY.js";import"./map-pin-DB4Bb0nK.js";import"./search-C6_W5ElV.js";import"./x-Y1E7chts.js";import"./motion-CUAkxiV4.js";import"./InlineSpinner-CynVedIH.js";import"./InlineSpinner-DZ2BVKhf.js";import"./IconButton-Bn2fiWXP.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-C4ThhPFa.js";import"./CloseButton-dLVpGhfY.js";import"./CloseButton-CgBuquwl.js";import"./Pressable-D52igpKG.js";import"./Pressable-GJ5pmu3j.js";import"./use-reduced-motion-BBG1cr80.js";import"./ModalOverlay-9-3JlopZ.js";import"./LoaderTransitionContext-CJrBJRm_.js";import"./Card-FDMITqtS.js";import"./Card-CadSGmHO.js";import"./Typography-BdWaJd9-.js";import"./Typography-C0F16iO1.js";import{t as r}from"./EmptyState-7HF-7_aU.js";import"./EmptyState-JZQ3mjP1.js";import"./Skeleton-B75oepc9.js";import"./Skeleton-D_jngbf4.js";import"./FormField-DWeVFT9Q.js";import"./FormField-BCkH9HBE.js";import"./Input-B3ISHMBC.js";import"./Input-Bp2H4X9I.js";import"./Select-BtFXBHZ8.js";import"./Modal-DXECt6Db.js";import"./ModalHeader-Dnmd3OkU.js";import"./ModalHeader-DQ_FlQd8.js";import"./Select-BdP-n4VK.js";import"./Tabs-_aJ7g6QQ.js";import"./Tabs-Dz-h4ZAJ.js";import"./ListRow-DIB-iuC0.js";import"./ListRow-CSU0dj2i.js";import"./lessonTime-D1H0hmur.js";import"./AuditoriumMapLink-FlhQg-0v.js";import{n as i,r as a,s as o,t as s}from"./GroupSearchModal-BEqZQpia.js";import{t as c}from"./scheduleSearch.fixtures-BK5jWFyt.js";var l=e(),u=t();function d({state:e=`default`}){let[t,n]=(0,l.useState)(``),[d,f]=(0,l.useState)(e===`custom`?`custom`:`today`),[p,m]=(0,l.useState)(e===`selected-building`?`storybook-building`:`__all-buildings__`),[h,g]=(0,l.useState)(new Set([`storybook-building`])),_=[...c,{...c[0],id:`storybook-building-2`,abbr:`ЛП49/2`,name:`Ленинградский проспект, 49/2`,address:`Москва, Ленинградский проспект, 49/2`,auditoriums:c[0].auditoriums.map(e=>({...e,id:`${e.id}-second-building`}))}],v=[{value:`__all-buildings__`,label:`Все корпуса`},..._.map((e,t)=>({value:o(e,t),label:e.abbr&&e.name?`${e.abbr} · ${e.name}`:e.name||`Корпус`}))],y=p===`__all-buildings__`?_:_.filter((e,t)=>o(e,t)===p);return(0,u.jsxs)(`section`,{className:`free-auditoriums`,children:[(0,u.jsx)(i,{auditorium:t,onAuditoriumChange:n,datePreset:d,customDateLabel:`11 сент.`,onDatePresetChange:f,building:p,buildingOptions:v,onBuildingChange:e=>{m(e),g(e===`__all-buildings__`?new Set:new Set([e]))}}),e===`loading`?(0,u.jsx)(s,{}):e===`empty`?(0,u.jsx)(r,{size:`sm`,title:`Аудитории не найдены`,description:`Измените номер аудитории или выберите другой день.`}):e===`error`?(0,u.jsx)(r,{size:`sm`,title:`Не удалось выполнить поиск`,description:`Не удалось найти свободные аудитории.`}):(0,u.jsx)(a,{buildings:y,selectedDate:`2026-09-11`,expandedBuildings:h,onSelect:()=>{},onToggle:e=>g(t=>t.has(e)?new Set:new Set([e])),displayMode:p===`__all-buildings__`?`grouped`:`rooms`})]})}var f={title:`Schedule/FreeAuditoriums`,component:d,parameters:{layout:`padded`},decorators:[e=>(0,u.jsx)(n,{children:(0,u.jsx)(`div`,{style:{width:`min(100%, 320px)`,minWidth:0},children:(0,u.jsx)(e,{})})})]};const p={},m={args:{state:`selected-building`}},h={args:{state:`custom`}},g={args:{state:`loading`}},_={args:{state:`empty`}},v={args:{state:`error`}},y={parameters:{viewport:{defaultViewport:`smallMobile`}}},b={...h,globals:{theme:`dark`,textScale:`large`}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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