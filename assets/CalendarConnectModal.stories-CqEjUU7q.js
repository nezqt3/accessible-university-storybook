import"./useTranslation-BdbtYATB.js";import{A as e,t}from"./iframe-DGXSTw3c.js";import"./react-dom-DPsny5em.js";import{a as n,l as r}from"./baseApi-DnbWPVmS.js";import"./errors-B5DisSag.js";import"./client-CQCGSNpG.js";import{c as i}from"./schedule-pEcgbZja.js";import"./api-B8B02MxG.js";import"./scheduleSubscriptions-BdhP2DIC.js";import"./scheduleStorage--O066ijX.js";import"./Schedule-DWc8A68-.js";import"./cache-DQJ8fDMw.js";import"./format-etgo-tzO.js";import"./studyPlaces-BICc5N5Z.js";import"./createLucideIcon-DUfG5q6j.js";import"./calendar-plus-wGeYxWxO.js";import"./check-BbJZ1hIF.js";import"./circle-alert-DyFIYXnC.js";import"./circle-check-Am1Z6FMa.js";import"./copy-BegT20C9.js";import"./external-link-BdsbSRwD.js";import"./info-Cl4QjPyD.js";import{t as a}from"./CalendarConnectModal-DZgRzbg3.js";import"./Alert-CuxkqtCn.js";import"./x-Y1E7chts.js";import"./motion-CUAkxiV4.js";import"./InlineSpinner-CynVedIH.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as o}from"./Button-K6cZ6CR4.js";import"./Button-DL0GObac.js";import"./IconButton-Bn2fiWXP.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-C4ThhPFa.js";import"./CloseButton-dLVpGhfY.js";import"./CloseButton-CgBuquwl.js";import"./use-reduced-motion-BBG1cr80.js";import"./ModalOverlay-9-3JlopZ.js";import"./AnimatePresence-BrjLoIX5.js";import"./LoaderTransitionContext-CJrBJRm_.js";import"./BlurTransition-Cmn-b6iG.js";import"./BlurTransition-5MmkRgQ5.js";import"./Card-FDMITqtS.js";import"./Card-CadSGmHO.js";import"./Typography-BdWaJd9-.js";import"./Typography-C0F16iO1.js";import"./Alert-0lvPoI3h.js";import"./AsyncContentTransition-UoaOE2F_.js";import"./AsyncContentTransition-VtluhHyF.js";import"./Skeleton-B75oepc9.js";import"./Skeleton-D_jngbf4.js";import"./FormField-DWeVFT9Q.js";import"./FormField-BCkH9HBE.js";import"./Input-B3ISHMBC.js";import"./Input-Bp2H4X9I.js";import"./Modal-DXECt6Db.js";import"./ModalHeader-Dnmd3OkU.js";import"./ModalHeader-DQ_FlQd8.js";import"./Stack-B60dMzby.js";import"./Stack-BGwrs04E.js";import"./Tabs-_aJ7g6QQ.js";import"./Tabs-Dz-h4ZAJ.js";import"./schedule-DCnoztFK.js";import{n as s}from"./scheduleDesign.fixtures-B511UnHK.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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