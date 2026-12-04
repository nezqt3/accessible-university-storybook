import"./useTranslation-CUDOm5rb.js";import{A as e,t}from"./iframe-D7yNJNn8.js";import"./react-dom-B1n0_9s6.js";import{a as n,l as r}from"./baseApi-DIjkZemC.js";import"./errors-C_dp5reG.js";import"./client-C74fbdwW.js";import"./request-Dj9fUDYw.js";import{c as i}from"./schedule-B2irOMHx.js";import"./api-BwoQNXdc.js";import"./scheduleSubscriptions-MMdIHjrx.js";import"./scheduleStorage-CI6XyBPq.js";import"./Schedule-ZdJy3SJg.js";import"./cache-Bf33HwTQ.js";import"./format-CBN54B8P.js";import"./studyPlaces-CKF71Xk_.js";import"./createLucideIcon-DwKZKaN2.js";import"./calendar-plus-r95t4hrE.js";import"./check-Br33tvP3.js";import"./circle-alert-k3SBQDro.js";import"./circle-check-BWmO8BsD.js";import"./copy-COvt7qd4.js";import"./external-link-DURBySsE.js";import"./info-BiiuPyHM.js";import{t as a}from"./CalendarConnectModal-CFlaWatQ.js";import"./Alert-D9DT_2PU.js";import"./x-BOxFGrsK.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-CtJGGNua.js";import"./InlineSpinner-DNzDDKiE.js";import{t as o}from"./Button-B61L4G9Z.js";import"./Button-BZuW4Qra.js";import"./IconButton-C4WWVdSm.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-BaxwKppZ.js";import"./CloseButton-3dgHubEl.js";import"./CloseButton-CtKIHW8C.js";import"./use-reduced-motion-D7MIZas6.js";import"./ModalOverlay-BVRXUgQP.js";import"./AnimatePresence-WMED9V5-.js";import"./LoaderTransitionContext-DB6gBEDR.js";import"./BlurTransition-BacZMEHR.js";import"./BlurTransition-DqTAlQFr.js";import"./Card-CD88lchh.js";import"./Card-DL18jfIZ.js";import"./Typography-BcNvPU-W.js";import"./Typography-C8qSOXNy.js";import"./Alert-Dud1_Fzi.js";import"./AsyncContentTransition-Dpaq7euY.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./Skeleton-pJc_6XOp.js";import"./Skeleton-DUnX2gG4.js";import"./FormField-guHyk7JR.js";import"./FormField-BG-Z7xcq.js";import"./Input-ZjGKrinb.js";import"./Input-DU_Erg2N.js";import"./Modal-BHH9rb9L.js";import"./ModalHeader-5BY-QnXH.js";import"./ModalHeader-cNA9CKDF.js";import"./Stack-BcRTFwqF.js";import"./Stack-DCK1uUDO.js";import"./Tabs-DFOg-gIC.js";import"./Tabs-C0dcJ1GW.js";import"./schedule-G1qCqbKm.js";import{n as s}from"./scheduleDesign.fixtures-nYskd8uJ.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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