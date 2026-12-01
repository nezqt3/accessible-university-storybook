import"./preload-helper-DGWYlufl.js";import"./useTranslation-BdbtYATB.js";import{A as e,t}from"./iframe-DGXSTw3c.js";import"./react-dom-DPsny5em.js";import{i as n}from"./chunk-OE4NN4TA-B59Kbe1g.js";import"./createLucideIcon-DUfG5q6j.js";import"./check-BbJZ1hIF.js";import"./chevron-down-CRRJHTjG.js";import"./chevron-left-0Gt-V6bW.js";import"./circle-alert-DyFIYXnC.js";import"./circle-check-Am1Z6FMa.js";import"./info-Cl4QjPyD.js";import"./map-pin-DB4Bb0nK.js";import"./message-circle-DowXGULN.js";import{t as r}from"./plus-D5cUh5Re.js";import{t as i}from"./refresh-ccw-C2F8qOge.js";import"./search-C6_W5ElV.js";import"./send-Dg3g_eId.js";import{t as a}from"./Alert-CuxkqtCn.js";import"./x-Y1E7chts.js";import"./motion-CUAkxiV4.js";import"./NavigationTransitionContext-D4DwRqOd.js";import{t as o}from"./BackButton-BXDzflbt.js";import"./BackButton-BfIbrLHt.js";import"./InlineSpinner-CynVedIH.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as s}from"./Button-K6cZ6CR4.js";import"./Button-DL0GObac.js";import{t as c}from"./IconButton-Bn2fiWXP.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-C4ThhPFa.js";import"./CloseButton-dLVpGhfY.js";import"./CloseButton-CgBuquwl.js";import"./Badge-CNF_0JVC.js";import"./Badge-CHxUw3LW.js";import"./use-reduced-motion-BBG1cr80.js";import{t as l}from"./ModalOverlay-9-3JlopZ.js";import"./LoaderTransitionContext-CJrBJRm_.js";import"./Card-FDMITqtS.js";import"./Card-CadSGmHO.js";import{n as u,t as d}from"./Typography-BdWaJd9-.js";import"./Typography-C0F16iO1.js";import"./Alert-0lvPoI3h.js";import{t as f}from"./EmptyState-7HF-7_aU.js";import"./EmptyState-JZQ3mjP1.js";import"./Skeleton-B75oepc9.js";import"./Skeleton-D_jngbf4.js";import"./Checkbox-By8Ch4VP.js";import"./Checkbox-kmzjmOoE.js";import"./FormField-DWeVFT9Q.js";import"./FormField-BCkH9HBE.js";import"./Input-B3ISHMBC.js";import"./Input-Bp2H4X9I.js";import"./Select-BtFXBHZ8.js";import"./Modal-DXECt6Db.js";import{t as p}from"./ModalHeader-Dnmd3OkU.js";import"./ModalHeader-DQ_FlQd8.js";import"./Select-BdP-n4VK.js";import"./Textarea-Cnb-cx4F.js";import"./Textarea-ilnwR_2z.js";import{t as m}from"./Stack-B60dMzby.js";import"./Stack-BGwrs04E.js";import{t as h}from"./Tabs-_aJ7g6QQ.js";import"./Tabs-Dz-h4ZAJ.js";import{t as g}from"./AppHeader-CHqMRJxb.js";import"./AppHeader-CjWa1egQ.js";import{i as _,n as v,r as y,t as b}from"./PoteryashkiPage-YusVZw1z.js";var x=e(),S=t(),C={id:101,building_key:`corpus1`,post_type:`lost`,description:`Потеряна папка с материалами международной научно-практической конференции. Оставлена в аудитории после занятия. Просьба связаться с владельцем по указанному контакту.`,contact:`Степанова-Воскресенская Александра Константиновна, alexandrastepanovavoskresenskaya@university.example, +79991234567`,dangerous_flag:!1,created_at:`2026-09-10T13:25:00+03:00`,published_at:null,media_id:null,media_type:null};function w({pending:e=!1}){let[t,n]=(0,x.useState)(!0),[r,i]=(0,x.useState)(!1);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(s,{onClick:()=>n(!0),children:`Создать объявление`}),t?(0,S.jsxs)(l,{onClose:()=>n(!1),className:`poteryashki-create-modal`,children:[(0,S.jsx)(p,{title:`Новое объявление`,onClose:()=>n(!1)}),(0,S.jsx)(y,{contactFromProfile:C.contact,isCreating:e,onSubmit:async()=>(i(!0),!0)}),(0,S.jsx)(u,{role:`status`,children:r?`Объявление отправлено в примере`:`Запись в API отключена в примере`})]}):null]})}function T({state:e=`list`}){let[t,n]=(0,x.useState)(`all`);return(0,S.jsxs)(`div`,{className:`poteryashki-page`,children:[(0,S.jsxs)(m,{gap:`4`,children:[(0,S.jsx)(g,{actionsPlacement:`overlay`,eyebrow:`Проект ИТС`,title:`Потеряшки`,actions:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(o,{fallbackPath:`/main/home/itc`}),(0,S.jsx)(c,{variant:`ghost`,ariaLabel:`Обновить объявления`,spinning:e===`loading`,disabled:e===`loading`,children:(0,S.jsx)(i,{size:18})})]})}),(0,S.jsx)(`div`,{children:(0,S.jsx)(s,{iconLeft:(0,S.jsx)(r,{size:18}),children:`Создать объявление`})})]}),(0,S.jsxs)(`section`,{className:`poteryashki-board`,children:[(0,S.jsx)(`div`,{className:`poteryashki-board__header`,children:(0,S.jsxs)(`div`,{children:[(0,S.jsx)(u,{size:`caption`,tone:`muted`,children:`Объявления`}),(0,S.jsx)(d,{level:2,children:`Вещи по корпусам`})]})}),(0,S.jsx)(h,{items:_.map(e=>({value:e.key,label:e.shortLabel})),value:t,onChange:n,size:`sm`,scrollable:!0,ariaLabel:`Фильтр по корпусам`}),e===`error`?(0,S.jsx)(a,{tone:`error`,children:`Что-то пошло не так. Попробуйте обновить страницу или повторить действие позже.`}):null,e===`loading`?(0,S.jsx)(b,{}):e===`empty`||t===`corpus8`?(0,S.jsx)(f,{title:`В этом корпусе пока нет объявлений`}):(0,S.jsxs)(`div`,{className:`poteryashki-posts`,children:[(0,S.jsx)(v,{post:C}),(0,S.jsx)(v,{post:{...C,id:102,post_type:`found`,dangerous_flag:!0}})]})]})]})}var E={title:`Screens/LostAndFound`,component:T,decorators:[e=>(0,S.jsx)(n,{children:(0,S.jsx)(e,{})})],parameters:{docs:{description:{component:`Компоненты доски и реальная форма с локальным callback. Публикация и загрузка объявлений не вызывают API.`}}}};const D={},O={args:{state:`loading`}},k={...O,globals:{theme:`dark`}},A={args:{state:`empty`}},j={args:{state:`error`}},M={render:()=>(0,S.jsx)(v,{post:C})},N={render:()=>(0,S.jsx)(v,{post:{...C,dangerous_flag:!0}})},P={render:()=>(0,S.jsx)(w,{})},F={render:()=>(0,S.jsx)(w,{pending:!0})},I={...P,globals:{theme:`dark`}},L={...P,globals:{textScale:`large`}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    state: "loading"
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...Loading,
  globals: {
    theme: "dark"
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    state: "empty"
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    state: "error"
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <PoteryashkiPostCard post={post} />
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <PoteryashkiPostCard post={{
    ...post,
    dangerous_flag: true
  }} />
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <FormFixture />
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <FormFixture pending />
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...Create,
  globals: {
    theme: "dark"
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Create,
  globals: {
    textScale: "large"
  }
}`,...L.parameters?.docs?.source}}};const R=[`Board`,`Loading`,`LoadingDark`,`Empty`,`Error`,`Post`,`Caution`,`Create`,`Creating`,`Dark`,`LargeText`];export{D as Board,N as Caution,P as Create,F as Creating,I as Dark,A as Empty,j as Error,L as LargeText,O as Loading,k as LoadingDark,M as Post,R as __namedExportsOrder,E as default};