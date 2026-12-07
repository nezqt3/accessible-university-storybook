import"./useTranslation-BTiw689G.js";import{A as e,t}from"./iframe-BxSU484y.js";import"./react-dom-CH9Al73m.js";import{a as n,l as r}from"./baseApi-lW1bVv7J.js";import"./errors-DSkW6x9p.js";import"./client-M8HIoRhx.js";import"./request-Dj9fUDYw.js";import{c as i}from"./schedule-Cbxo4m2o.js";import"./api-BwoQNXdc.js";import"./scheduleSubscriptions-Cq0B-I4z.js";import"./scheduleStorage-S5lnmPeV.js";import"./Schedule-ZdJy3SJg.js";import"./cache-JPWGC8Fb.js";import"./format-tVWTuvEy.js";import"./studyPlaces-CKF71Xk_.js";import"./createLucideIcon-D2L9Tm1k.js";import"./calendar-plus-lm52zjmo.js";import"./check-9qqmsx0J.js";import"./circle-alert-BD-XAYAa.js";import"./circle-check-DafbS8cJ.js";import"./copy-BfGkdrbj.js";import"./external-link-CklMx8Bv.js";import"./info-BVucah8c.js";import{t as a}from"./CalendarConnectModal-B1qSO9xv.js";import"./Alert-Dt9_O2OV.js";import"./x-C22ads9e.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-dEkKxlh4.js";import"./InlineSpinner-DNzDDKiE.js";import{t as o}from"./Button-BxTPuYwE.js";import"./Button-BZuW4Qra.js";import"./IconButton-BvfMQIYS.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-36fxoCRF.js";import"./CloseButton-e3ZmgNwZ.js";import"./CloseButton-CtKIHW8C.js";import"./use-reduced-motion-tcG2nsSf.js";import"./ModalOverlay-DoS1BRkM.js";import"./AnimatePresence-C2my5YzU.js";import"./LoaderTransitionContext-D9rnqdU2.js";import"./BlurTransition-CdTvLWV0.js";import"./BlurTransition-DqTAlQFr.js";import"./Card-DiZsspxd.js";import"./Card-DL18jfIZ.js";import"./Typography-DqxFua_6.js";import"./Typography-C8qSOXNy.js";import"./Alert-Dud1_Fzi.js";import"./AsyncContentTransition-DMnuFFOf.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./Skeleton-D9MG9u-H.js";import"./Skeleton-DUnX2gG4.js";import"./FormField-CzH5TYNI.js";import"./FormField-BG-Z7xcq.js";import"./Input-D__yKtRd.js";import"./Input-DU_Erg2N.js";import"./Modal-DZtzJOeZ.js";import"./ModalHeader-Dnjz6SBc.js";import"./ModalHeader-cNA9CKDF.js";import"./Stack-C8p9UzZ7.js";import"./Stack-DCK1uUDO.js";import"./Tabs-CWgzRqN-.js";import"./Tabs-C0dcJ1GW.js";import"./schedule-DS04mYXU.js";import{n as s}from"./scheduleDesign.fixtures-DGpG6eSO.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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