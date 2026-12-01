import"./preload-helper-DGWYlufl.js";import"./useTranslation-CNMXC5h_.js";import{A as e,t}from"./iframe-eadkl7AS.js";import"./react-dom-CRav_-zZ.js";import"./Schedule-DWc8A68-.js";import{i as n}from"./chunk-OE4NN4TA-v_7Xb7gi.js";import"./createLucideIcon-C1gk6-9G.js";import"./check-CzOXdTgq.js";import"./chevron-down-D4-K3FJs.js";import"./chevron-right-Brp3V9KV.js";import"./map-pin-CJEZeyvU.js";import"./search-NVHVsbrz.js";import"./x-CFnRVEe2.js";import"./motion-CUAkxiV4.js";import"./InlineSpinner-ChJfBOt0.js";import"./InlineSpinner-DZ2BVKhf.js";import"./IconButton-ByphKmsc.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-rJsg05Ii.js";import"./CloseButton-BKRT3gfU.js";import"./CloseButton-CgBuquwl.js";import"./Pressable-T-CG4Vti.js";import"./Pressable-GJ5pmu3j.js";import"./use-reduced-motion-BKsSq6mL.js";import"./ModalOverlay-B9qhsB2f.js";import"./LoaderTransitionContext-DPOcY9bO.js";import"./Card-BHp2zLIS.js";import"./Card-CadSGmHO.js";import"./Typography-DA7JywAd.js";import"./Typography-C0F16iO1.js";import{t as r}from"./EmptyState-DynwATFQ.js";import"./EmptyState-JZQ3mjP1.js";import"./Skeleton-m0i7clkt.js";import"./Skeleton-D_jngbf4.js";import"./FormField-CJQSs5Eu.js";import"./FormField-BCkH9HBE.js";import"./Input-C6WqRxs8.js";import"./Input-Bp2H4X9I.js";import"./Select-Bdc7h4zW.js";import"./Modal-DvIKePVY.js";import"./ModalHeader-DeN_9_J-.js";import"./ModalHeader-DQ_FlQd8.js";import"./Select-BdP-n4VK.js";import"./Tabs-f7sNw8kD.js";import"./Tabs-Dz-h4ZAJ.js";import"./ListRow-DPk_ZqGF.js";import"./ListRow-CSU0dj2i.js";import"./lessonTime-gucQDqHk.js";import"./AuditoriumMapLink-BMXokk_S.js";import{n as i,r as a,s as o,t as s}from"./GroupSearchModal-B_0ZAXO0.js";import{t as c}from"./scheduleSearch.fixtures-BAjcmCGd.js";var l=e(),u=t();function d({state:e=`default`}){let[t,n]=(0,l.useState)(``),[d,f]=(0,l.useState)(e===`custom`?`custom`:`today`),[p,m]=(0,l.useState)(e===`selected-building`?`storybook-building`:`__all-buildings__`),[h,g]=(0,l.useState)(new Set([`storybook-building`])),_=[...c,{...c[0],id:`storybook-building-2`,abbr:`ЛП49/2`,name:`Ленинградский проспект, 49/2`,address:`Москва, Ленинградский проспект, 49/2`,auditoriums:c[0].auditoriums.map(e=>({...e,id:`${e.id}-second-building`}))}],v=[{value:`__all-buildings__`,label:`Все корпуса`},..._.map((e,t)=>({value:o(e,t),label:e.abbr&&e.name?`${e.abbr} · ${e.name}`:e.name||`Корпус`}))],y=p===`__all-buildings__`?_:_.filter((e,t)=>o(e,t)===p);return(0,u.jsxs)(`section`,{className:`free-auditoriums`,children:[(0,u.jsx)(i,{auditorium:t,onAuditoriumChange:n,datePreset:d,customDateLabel:`11 сент.`,onDatePresetChange:f,building:p,buildingOptions:v,onBuildingChange:e=>{m(e),g(e===`__all-buildings__`?new Set:new Set([e]))}}),e===`loading`?(0,u.jsx)(s,{}):e===`empty`?(0,u.jsx)(r,{size:`sm`,title:`Аудитории не найдены`,description:`Измените номер аудитории или выберите другой день.`}):e===`error`?(0,u.jsx)(r,{size:`sm`,title:`Не удалось выполнить поиск`,description:`Не удалось найти свободные аудитории.`}):(0,u.jsx)(a,{buildings:y,selectedDate:`2026-09-11`,expandedBuildings:h,onSelect:()=>{},onToggle:e=>g(t=>t.has(e)?new Set:new Set([e])),displayMode:p===`__all-buildings__`?`grouped`:`rooms`})]})}var f={title:`Schedule/FreeAuditoriums`,component:d,parameters:{layout:`padded`},decorators:[e=>(0,u.jsx)(n,{children:(0,u.jsx)(`div`,{style:{width:`min(100%, 320px)`,minWidth:0},children:(0,u.jsx)(e,{})})})]};const p={},m={args:{state:`selected-building`}},h={args:{state:`custom`}},g={args:{state:`loading`}},_={args:{state:`empty`}},v={args:{state:`error`}},y={parameters:{viewport:{defaultViewport:`smallMobile`}}},b={...h,globals:{theme:`dark`,textScale:`large`}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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