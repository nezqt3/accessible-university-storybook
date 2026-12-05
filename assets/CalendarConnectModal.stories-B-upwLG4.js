import"./useTranslation-DTjveCaD.js";import{A as e,t}from"./iframe-UmJssgno.js";import"./react-dom-TmX_X3sJ.js";import{a as n,l as r}from"./baseApi-CmIcqRJw.js";import"./errors-BMWpqwHg.js";import"./client-0EP89oK8.js";import"./request-Dj9fUDYw.js";import{c as i}from"./schedule-BHgGB8NT.js";import"./api-BwoQNXdc.js";import"./scheduleSubscriptions-BthTsQo8.js";import"./scheduleStorage-0VR2VRTY.js";import"./Schedule-ZdJy3SJg.js";import"./cache-CnPM5cPY.js";import"./format-BmZu5Jiv.js";import"./studyPlaces-CKF71Xk_.js";import"./createLucideIcon-BJ3zKE3w.js";import"./calendar-plus-05owsfip.js";import"./check-B2d7FfOD.js";import"./circle-alert-Dk-uZ19N.js";import"./circle-check-D8CIq8-Q.js";import"./copy-DyyZ3s_l.js";import"./external-link-ofr6rMnN.js";import"./info-Cz_bPT-a.js";import{t as a}from"./CalendarConnectModal-BCgQ7b_N.js";import"./Alert-DoEBP9So.js";import"./x-kOAdbn7Q.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-DwRk7mYx.js";import"./InlineSpinner-DNzDDKiE.js";import{t as o}from"./Button-Bj7M9ACY.js";import"./Button-BZuW4Qra.js";import"./IconButton-C-BBCxXo.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-yABk7ZOs.js";import"./CloseButton-Qhje4DPz.js";import"./CloseButton-CtKIHW8C.js";import"./use-reduced-motion-FUhoBjip.js";import"./ModalOverlay-CeBXVJc_.js";import"./AnimatePresence-C2ADKgUm.js";import"./LoaderTransitionContext-DMrcIXXt.js";import"./BlurTransition-pPwldNf6.js";import"./BlurTransition-DqTAlQFr.js";import"./Card-CvwbNc3M.js";import"./Card-DL18jfIZ.js";import"./Typography-CsIjcA6y.js";import"./Typography-C8qSOXNy.js";import"./Alert-Dud1_Fzi.js";import"./AsyncContentTransition-BcW212hR.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./Skeleton--QNjBLlO.js";import"./Skeleton-DUnX2gG4.js";import"./FormField-jppG1Kod.js";import"./FormField-BG-Z7xcq.js";import"./Input-HghgA90B.js";import"./Input-DU_Erg2N.js";import"./Modal-B7zfZeSA.js";import"./ModalHeader-Cx-SfPD2.js";import"./ModalHeader-cNA9CKDF.js";import"./Stack-Q9FUKjtY.js";import"./Stack-DCK1uUDO.js";import"./Tabs-3d9wyeU4.js";import"./Tabs-C0dcJ1GW.js";import"./schedule-DS04mYXU.js";import{n as s}from"./scheduleDesign.fixtures-DGpG6eSO.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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