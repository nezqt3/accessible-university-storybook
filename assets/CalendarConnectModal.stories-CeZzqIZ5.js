import"./useTranslation-C9up1zDs.js";import{A as e,t}from"./iframe-CMIprUz_.js";import"./react-dom-Du_Y7Nc8.js";import{a as n,l as r}from"./baseApi-ICsouhUu.js";import"./errors-Bg69digX.js";import"./client-CV2uJyWq.js";import"./request-Dj9fUDYw.js";import{c as i}from"./schedule-CTeW1JuU.js";import"./api-BwoQNXdc.js";import"./scheduleSubscriptions-DVF1Ngb4.js";import"./scheduleStorage-DREWLO1A.js";import"./Schedule-ZdJy3SJg.js";import"./cache-Dg8V1jk9.js";import"./format-lSVZNzfo.js";import"./studyPlaces-CKF71Xk_.js";import"./createLucideIcon-u48CHJeC.js";import"./calendar-plus-CAtBgq3T.js";import"./check-DFLynUYh.js";import"./circle-alert-DGOPT-eI.js";import"./circle-check-DSbTatMp.js";import"./copy-1Ypi30sJ.js";import"./external-link-CwhPa2HX.js";import"./info-BH69Nm_G.js";import{t as a}from"./CalendarConnectModal-DWgGw8va.js";import"./Alert-BLlybkdV.js";import"./x-D8yApxaC.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-DOKQujRx.js";import"./InlineSpinner-DNzDDKiE.js";import{t as o}from"./Button-HWq9cur0.js";import"./Button-BZuW4Qra.js";import"./IconButton-dZMErbKm.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-8Uwb3e49.js";import"./CloseButton-E-TabNod.js";import"./CloseButton-CtKIHW8C.js";import"./use-reduced-motion-DMgliaU1.js";import"./ModalOverlay-CenlzBR2.js";import"./AnimatePresence-BHjgHmAe.js";import"./LoaderTransitionContext-0lbrvIsN.js";import"./BlurTransition-CA2yOP2S.js";import"./BlurTransition-DqTAlQFr.js";import"./Card-4cCMCygJ.js";import"./Card-DL18jfIZ.js";import"./Typography-BxhUSErQ.js";import"./Typography-C8qSOXNy.js";import"./Alert-Dud1_Fzi.js";import"./AsyncContentTransition-o4542bKV.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./Skeleton-BJsEB9g9.js";import"./Skeleton-DUnX2gG4.js";import"./FormField-ipNtd8L8.js";import"./FormField-BG-Z7xcq.js";import"./Input-B_fQkIWO.js";import"./Input-DU_Erg2N.js";import"./Modal-DH0robKA.js";import"./ModalHeader-DcWRILJb.js";import"./ModalHeader-cNA9CKDF.js";import"./Stack-C2UDjd5s.js";import"./Stack-DCK1uUDO.js";import"./Tabs-DZ4M8hoc.js";import"./Tabs-C0dcJ1GW.js";import"./schedule-DS04mYXU.js";import{n as s}from"./scheduleDesign.fixtures-DGpG6eSO.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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