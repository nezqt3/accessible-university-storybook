import"./preload-helper-DGWYlufl.js";import"./useTranslation-C9up1zDs.js";import{A as e,t}from"./iframe-CMIprUz_.js";import"./request-Dj9fUDYw.js";import{i as n}from"./chunk-OE4NN4TA-nE_XAf7G.js";import"./createLucideIcon-u48CHJeC.js";import"./chevron-left-C5rEEKJA.js";import"./chevron-right-DY8tqBpK.js";import"./motion-CRZH9WoR.js";import"./NavigationTransitionContext-B0tvh616.js";import"./BackButton-BmzmL23s.js";import"./BackButton-CfAOlUE6.js";import"./InlineSpinner-DOKQujRx.js";import"./InlineSpinner-DNzDDKiE.js";import"./Button-HWq9cur0.js";import"./Button-BZuW4Qra.js";import{t as r}from"./Badge-CGWjiZhq.js";import"./Badge-DYoVjKRh.js";import"./use-reduced-motion-DMgliaU1.js";import"./AnimatePresence-BHjgHmAe.js";import"./LoaderTransitionContext-0lbrvIsN.js";import"./BlurTransition-CA2yOP2S.js";import"./BlurTransition-DqTAlQFr.js";import"./Card-4cCMCygJ.js";import"./Card-DL18jfIZ.js";import"./Typography-BxhUSErQ.js";import"./Typography-C8qSOXNy.js";import"./AsyncContentTransition-o4542bKV.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./EmptyState-elvGX4aU.js";import"./EmptyState-Cbkh9yGG.js";import"./Skeleton-BJsEB9g9.js";import"./Skeleton-DUnX2gG4.js";import"./Grid-CXkaTvLf.js";import"./Grid-DdLCNb4N.js";import"./Inline-BmaQ1lKR.js";import"./Inline-7kUgBZ42.js";import"./Stack-C2UDjd5s.js";import"./Stack-DCK1uUDO.js";import"./Pagination-DuM4AD-K.js";import"./Pagination-BYe6TPdR.js";import"./AppHeader-CDF5Gh2e.js";import"./AppHeader-oiZVVt8-.js";import"./apiTextTranslations-BN4ZhjDr.js";import"./useApiText-uAOobZZR.js";import"./ApiText-BBwoTHCC.js";import{t as i}from"./DetailList-BsFZI6Q4.js";import"./DetailList-s4yyHdKo.js";import{a,n as o,o as s,r as c,t as l}from"./ProfileRequestsPage-DICfF-IP.js";import{a as u,c as d,d as f,i as p,l as m,n as h,r as g,s as _}from"./ProfileRequestCard-Dl8-LeeC.js";var v=e(),y=t(),b={id:2142,title:`Справка о периоде обучения для Александры Константиновны Степановой-Воскресенской`,createdAt:Date.parse(`2026-09-10T13:25:00+03:00`),status:`processing`,service:{name:`Заказ справок и документов для предоставления по месту требования`,description:`Готовую справку можно получить в учебном подразделении после уведомления о готовности.`},ticket:{number:`УЧЕБНЫЙ-ОТДЕЛ-2026-000000000000002142`},comment:`Просьба оформить справку для предоставления в образовательную организацию по месту требования. Контактное лицо: Александра Константиновна Степанова-Воскресенская.`,dynamicFields:[{name:`ФИО`,value:`Степанова-Воскресенская Александра Константиновна`},{name:`Адрес`,value:`Москва, улица Международного образовательного сотрудничества, дом 142, корпус 2`}],paymentRequired:!0,totalPrice:1250,remainingToPay:1250,paymentStatus:`pending`,paymentType:`Банковская карта`,payer:`Степанова-Воскресенская Александра Константиновна`};function x({state:e=`list`}){let[t,n]=(0,v.useState)(1);return e===`detailLoading`?(0,y.jsx)(a,{}):(0,y.jsxs)(`div`,{className:`profile-requests-page`,children:[(0,y.jsx)(s,{eyebrow:e===`detail`?`Заявка #${_(b)}`:`Личный кабинет`,title:e===`detail`?f(b):`Мои заявки`,subtitle:e===`detail`?d(b):void 0,fallbackPath:`/main/profile`}),e===`detail`?(0,y.jsxs)(`section`,{className:`profile-requests-detail`,children:[(0,y.jsx)(`div`,{children:(0,y.jsx)(r,{tone:`warning`,children:m(b)})}),(0,y.jsx)(i,{items:g(b),columns:2}),(0,y.jsx)(c,{title:`Комментарий`,text:b.comment??``}),(0,y.jsx)(c,{title:`Данные заявки`,rows:h(b)}),(0,y.jsx)(c,{title:`Оплата`,rows:p(b)}),(0,y.jsx)(c,{title:`Описание услуги`,text:u(b)??``})]}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(o,{tickets:e===`empty`?[]:[b,{...b,id:2143,status:`ready`}],isLoading:e===`loading`}),(0,y.jsx)(l,{page:t,pageLabel:`Страница ${t} из 3`,canGoNext:t<3,canGoPrev:t>1,onPageChange:n})]})]})}var S={title:`Screens/Requests`,component:x,decorators:[e=>(0,y.jsx)(n,{children:(0,y.jsx)(e,{})})],parameters:{docs:{description:{component:`Реальные компоненты и mapper заявок с искусственными данными. Маршрутизация ошибок покрыта существующей страницей ServerError; API не вызывается.`}}}};const C={},w={args:{state:`loading`}},T={...w,globals:{theme:`dark`}},E={args:{state:`empty`}},D={args:{state:`detail`}},O={args:{state:`detailLoading`}},k={...O,globals:{theme:`dark`}},A={...D,globals:{theme:`dark`}},j={...D,globals:{textScale:`large`}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    state: "loading"
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...Loading,
  globals: {
    theme: "dark"
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    state: "empty"
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    state: "detail"
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    state: "detailLoading"
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...DetailLoading,
  globals: {
    theme: "dark"
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...Detail,
  globals: {
    theme: "dark"
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Detail,
  globals: {
    textScale: "large"
  }
}`,...j.parameters?.docs?.source}}};const M=[`List`,`Loading`,`LoadingDark`,`Empty`,`Detail`,`DetailLoading`,`DetailLoadingDark`,`Dark`,`LargeText`];export{A as Dark,D as Detail,O as DetailLoading,k as DetailLoadingDark,E as Empty,j as LargeText,C as List,w as Loading,T as LoadingDark,M as __namedExportsOrder,S as default};