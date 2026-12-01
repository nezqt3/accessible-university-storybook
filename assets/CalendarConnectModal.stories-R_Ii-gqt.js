import"./useTranslation-CNMXC5h_.js";import{A as e,t}from"./iframe-eadkl7AS.js";import"./react-dom-CRav_-zZ.js";import{a as n,l as r}from"./baseApi-BPZvzhyQ.js";import"./errors-BAAp3gn3.js";import"./client-Bri3cQke.js";import{c as i}from"./schedule-bbOEqZqd.js";import"./api-B8B02MxG.js";import"./scheduleSubscriptions-B0hrf76U.js";import"./scheduleStorage-wa0swyKm.js";import"./Schedule-DWc8A68-.js";import"./cache-BCTwYSDP.js";import"./format-etgo-tzO.js";import"./studyPlaces-BICc5N5Z.js";import"./createLucideIcon-C1gk6-9G.js";import"./calendar-plus-BNzH6hIN.js";import"./check-CzOXdTgq.js";import"./circle-alert-DuOetjZ-.js";import"./circle-check-CA61pJXo.js";import"./copy-DhKCojvk.js";import"./external-link-Crzm6oDc.js";import"./info-lcFfoDBw.js";import{t as a}from"./CalendarConnectModal-CuqgdhYW.js";import"./Alert-CekhpPI4.js";import"./x-CFnRVEe2.js";import"./motion-CUAkxiV4.js";import"./InlineSpinner-ChJfBOt0.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as o}from"./Button-CTm2fkIv.js";import"./Button-DL0GObac.js";import"./IconButton-ByphKmsc.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-rJsg05Ii.js";import"./CloseButton-BKRT3gfU.js";import"./CloseButton-CgBuquwl.js";import"./use-reduced-motion-BKsSq6mL.js";import"./ModalOverlay-B9qhsB2f.js";import"./AnimatePresence-C9sMrRNj.js";import"./LoaderTransitionContext-DPOcY9bO.js";import"./BlurTransition-g1aNYRSl.js";import"./BlurTransition-5MmkRgQ5.js";import"./Card-BHp2zLIS.js";import"./Card-CadSGmHO.js";import"./Typography-DA7JywAd.js";import"./Typography-C0F16iO1.js";import"./Alert-0lvPoI3h.js";import"./AsyncContentTransition-CQm1sQ5Z.js";import"./AsyncContentTransition-VtluhHyF.js";import"./Skeleton-m0i7clkt.js";import"./Skeleton-D_jngbf4.js";import"./FormField-CJQSs5Eu.js";import"./FormField-BCkH9HBE.js";import"./Input-C6WqRxs8.js";import"./Input-Bp2H4X9I.js";import"./Modal-DvIKePVY.js";import"./ModalHeader-DeN_9_J-.js";import"./ModalHeader-DQ_FlQd8.js";import"./Stack-Cv9Vxg5l.js";import"./Stack-BGwrs04E.js";import"./Tabs-f7sNw8kD.js";import"./Tabs-Dz-h4ZAJ.js";import"./schedule-jShR7Bjx.js";import{n as s}from"./scheduleDesign.fixtures-DuFhY1l8.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    schedule: {
      ...previewGroup,
      name: "Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки"
    }
  },
  globals: {
    textScale: "large"
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...LongSchedule,
  globals: {
    theme: "dark",
    textScale: "large"
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole("tab", {
      name: "Outlook"
    }));
    await userEvent.click(canvas.getByRole("tab", {
      name: "Яндекс"
    }));
    await userEvent.click(canvas.getByRole("tab", {
      name: "Apple"
    }));
  }
}`,...g.parameters?.docs?.source}}};const _=[`Default`,`LongSchedule`,`Dark`,`RapidProviderSwitching`];export{h as Dark,p as Default,m as LongSchedule,g as RapidProviderSwitching,_ as __namedExportsOrder,f as default};