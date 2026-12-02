import"./useTranslation-DpKVfala.js";import{A as e,t}from"./iframe-Dya7HyQm.js";import"./react-dom-C2EQl8Oh.js";import{a as n,l as r}from"./baseApi-cACCNt6T.js";import"./errors-CVRishxt.js";import"./client-Dv5SBlov.js";import{c as i}from"./schedule-B4uKi5m5.js";import"./api-B8B02MxG.js";import"./scheduleSubscriptions-DWrPqV38.js";import"./scheduleStorage-DW9Uj6SP.js";import"./Schedule-DWc8A68-.js";import"./cache-C7HOItzA.js";import"./format-etgo-tzO.js";import"./studyPlaces-BICc5N5Z.js";import"./createLucideIcon-D2YA-xmM.js";import"./calendar-plus-BstQfEdu.js";import"./check-BZk2S5Xg.js";import"./circle-alert-BBblH13v.js";import"./circle-check-BlhFqZVG.js";import"./copy-CB6SwvAJ.js";import"./external-link-BZBr20rL.js";import"./info-DISlZTv6.js";import{t as a}from"./CalendarConnectModal-HTFeJaSE.js";import"./Alert-UZDqTpJs.js";import"./x-CyY2osyN.js";import"./motion-CUAkxiV4.js";import"./InlineSpinner-5o6Q_acb.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as o}from"./Button-BUUlVDBL.js";import"./Button-DL0GObac.js";import"./IconButton-CzwNx3eS.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-CR9JsT7F.js";import"./CloseButton-estYdX-2.js";import"./CloseButton-CgBuquwl.js";import"./use-reduced-motion-CklbZSpI.js";import"./ModalOverlay-8H3zf1QO.js";import"./AnimatePresence-Ci3T3TJQ.js";import"./LoaderTransitionContext-DoFtMm63.js";import"./BlurTransition-fhKKAJsd.js";import"./BlurTransition-5MmkRgQ5.js";import"./Card-DLqKEjBy.js";import"./Card-CadSGmHO.js";import"./Typography-DvZJVP1Y.js";import"./Typography-C0F16iO1.js";import"./Alert-0lvPoI3h.js";import"./AsyncContentTransition-UGfR09y4.js";import"./AsyncContentTransition-Dea0Y_WE.js";import"./Skeleton-yCV581Qa.js";import"./Skeleton-J8R5bqgk.js";import"./FormField-TaZ3iw5E.js";import"./FormField-BULAIodA.js";import"./Input-B4OwCFJJ.js";import"./Input-C8t57xNM.js";import"./Modal-CNd71PSU.js";import"./ModalHeader--y7r_MAu.js";import"./ModalHeader-CStnEO6p.js";import"./Stack-CFQxGb4Q.js";import"./Stack-DKTzn3as.js";import"./Tabs-DET5HrRF.js";import"./Tabs-BT1z1znA.js";import"./schedule-fxXTpK6q.js";import{n as s}from"./scheduleDesign.fixtures-BPvdNYjh.js";var c=e(),l=t(),{userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Schedule/CalendarConnection`,component:a,parameters:{layout:`fullscreen`},args:{isOpen:!0,schedule:s,studyPlace:`fin`,onClose:()=>{}},render:function(e){let[t]=(0,c.useState)(()=>n({reducer:{[i.reducerPath]:i.reducer},middleware:e=>e().concat(i.middleware)})),[s,u]=(0,c.useState)(!1),[d,f]=(0,c.useState)(!0);return(0,c.useEffect)(()=>{let n=!0,r=`https://example.com/calendar/very-long-university-department-schedule.ics`;return t.dispatch(i.util.upsertQueryData(`getCalendarLinks`,{entityType:`group`,entityId:e.schedule.id,entityName:e.schedule.name,studyPlace:e.studyPlace},{calendar_name:e.schedule.name,links:{ics:r,webcal:r,google:r,outlook:r,yandex:r,mail:r,apple:r}})).then(()=>{n&&u(!0)}),()=>{n=!1}},[e.schedule,e.studyPlace,t]),s?(0,l.jsxs)(r,{store:t,children:[(0,l.jsx)(o,{onClick:()=>f(!0),children:`Подключить календарь`}),(0,l.jsx)(a,{...e,isOpen:d,onClose:()=>f(!1)})]}):(0,l.jsx)(l.Fragment,{})}};const p={},m={args:{schedule:{...s,name:`Международные информационные системы и технологии — учебная группа дополнительной профессиональной подготовки`}},globals:{textScale:`large`}},h={...m,globals:{theme:`dark`,textScale:`large`}},g={play:async({canvasElement:e})=>{let t=d(e.ownerDocument.body);await u.click(await t.findByRole(`tab`,{name:`Outlook`})),await u.click(t.getByRole(`tab`,{name:`Яндекс`})),await u.click(t.getByRole(`tab`,{name:`Apple`}))}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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