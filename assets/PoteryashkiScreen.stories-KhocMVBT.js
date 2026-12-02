import"./preload-helper-DGWYlufl.js";import"./useTranslation-DpKVfala.js";import{A as e,t}from"./iframe-Dya7HyQm.js";import"./react-dom-C2EQl8Oh.js";import{i as n}from"./chunk-OE4NN4TA-DvaUSRwz.js";import"./createLucideIcon-D2YA-xmM.js";import"./check-BZk2S5Xg.js";import"./chevron-down-BRNDnn8M.js";import"./chevron-left-DnlAhfus.js";import"./circle-alert-BBblH13v.js";import"./circle-check-BlhFqZVG.js";import"./info-DISlZTv6.js";import"./map-pin-cdgxrdzX.js";import"./message-circle-dNOa3LjN.js";import{t as r}from"./plus-DFM3f4zm.js";import{t as i}from"./refresh-ccw-C91pCKZi.js";import"./search-DcRkZ79-.js";import"./send-BIM-lAQt.js";import{t as a}from"./Alert-UZDqTpJs.js";import"./x-CyY2osyN.js";import"./motion-CUAkxiV4.js";import"./NavigationTransitionContext-CUZYvJfN.js";import{t as o}from"./BackButton-Do2bAZO7.js";import"./BackButton-BfIbrLHt.js";import"./InlineSpinner-5o6Q_acb.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as s}from"./Button-BUUlVDBL.js";import"./Button-DL0GObac.js";import{t as c}from"./IconButton-CzwNx3eS.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-CR9JsT7F.js";import"./CloseButton-estYdX-2.js";import"./CloseButton-CgBuquwl.js";import"./Badge-CIVG0W1o.js";import"./Badge-CHxUw3LW.js";import"./use-reduced-motion-CklbZSpI.js";import{t as l}from"./ModalOverlay-8H3zf1QO.js";import"./LoaderTransitionContext-DoFtMm63.js";import"./Card-DLqKEjBy.js";import"./Card-CadSGmHO.js";import{n as u,t as d}from"./Typography-DvZJVP1Y.js";import"./Typography-C0F16iO1.js";import"./Alert-0lvPoI3h.js";import{t as f}from"./EmptyState-BAzMADEb.js";import"./EmptyState-Czec7vJF.js";import"./Skeleton-yCV581Qa.js";import"./Skeleton-J8R5bqgk.js";import"./Checkbox-Btn0S4Zd.js";import"./Checkbox-VaR46Jbu.js";import"./FormField-TaZ3iw5E.js";import"./FormField-BULAIodA.js";import"./Input-B4OwCFJJ.js";import"./Input-C8t57xNM.js";import"./Select-D6pHsAg2.js";import"./Modal-CNd71PSU.js";import{t as p}from"./ModalHeader--y7r_MAu.js";import"./ModalHeader-CStnEO6p.js";import"./Select-BrGDcENs.js";import"./Textarea-4fsz_Stj.js";import"./Textarea-BoBppkIE.js";import{t as m}from"./Stack-CFQxGb4Q.js";import"./Stack-DKTzn3as.js";import{t as h}from"./Tabs-DET5HrRF.js";import"./Tabs-BT1z1znA.js";import{t as g}from"./AppHeader-BvoZYnOn.js";import"./AppHeader-BMFRFntY.js";import{i as _,n as v,r as y,t as b}from"./PoteryashkiPage-B0HLfnoK.js";var x=e(),S=t(),C={id:101,building_key:`corpus1`,post_type:`lost`,description:`Потеряна папка с материалами международной научно-практической конференции. Оставлена в аудитории после занятия. Просьба связаться с владельцем по указанному контакту.`,contact:`Степанова-Воскресенская Александра Константиновна, alexandrastepanovavoskresenskaya@university.example, +79991234567`,dangerous_flag:!1,created_at:`2026-09-10T13:25:00+03:00`,published_at:null,media_id:null,media_type:null};function w({pending:e=!1}){let[t,n]=(0,x.useState)(!0),[r,i]=(0,x.useState)(!1);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(s,{onClick:()=>n(!0),children:`Создать объявление`}),t?(0,S.jsxs)(l,{onClose:()=>n(!1),className:`poteryashki-create-modal`,children:[(0,S.jsx)(p,{title:`Новое объявление`,onClose:()=>n(!1)}),(0,S.jsx)(y,{contactFromProfile:C.contact,isCreating:e,onSubmit:async()=>(i(!0),!0)}),(0,S.jsx)(u,{role:`status`,children:r?`Объявление отправлено в примере`:`Запись в API отключена в примере`})]}):null]})}function T({state:e=`list`}){let[t,n]=(0,x.useState)(`all`);return(0,S.jsxs)(`div`,{className:`poteryashki-page`,children:[(0,S.jsxs)(m,{gap:`4`,children:[(0,S.jsx)(g,{actionsPlacement:`overlay`,eyebrow:`Проект ИТС`,title:`Потеряшки`,actions:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(o,{fallbackPath:`/main/home/itc`}),(0,S.jsx)(c,{variant:`ghost`,ariaLabel:`Обновить объявления`,spinning:e===`loading`,disabled:e===`loading`,children:(0,S.jsx)(i,{size:18})})]})}),(0,S.jsx)(`div`,{children:(0,S.jsx)(s,{iconLeft:(0,S.jsx)(r,{size:18}),children:`Создать объявление`})})]}),(0,S.jsxs)(`section`,{className:`poteryashki-board`,children:[(0,S.jsx)(`div`,{className:`poteryashki-board__header`,children:(0,S.jsxs)(`div`,{children:[(0,S.jsx)(u,{size:`caption`,tone:`muted`,children:`Объявления`}),(0,S.jsx)(d,{level:2,children:`Вещи по корпусам`})]})}),(0,S.jsx)(h,{items:_.map(e=>({value:e.key,label:e.shortLabel})),value:t,onChange:n,size:`sm`,scrollable:!0,ariaLabel:`Фильтр по корпусам`}),e===`error`?(0,S.jsx)(a,{tone:`error`,children:`Что-то пошло не так. Попробуйте обновить страницу или повторить действие позже.`}):null,e===`loading`?(0,S.jsx)(b,{}):e===`empty`||t===`corpus8`?(0,S.jsx)(f,{title:`В этом корпусе пока нет объявлений`}):(0,S.jsxs)(`div`,{className:`poteryashki-posts`,children:[(0,S.jsx)(v,{post:C}),(0,S.jsx)(v,{post:{...C,id:102,post_type:`found`,dangerous_flag:!0}})]})]})]})}var E={title:`Screens/LostAndFound`,component:T,decorators:[e=>(0,S.jsx)(n,{children:(0,S.jsx)(e,{})})],parameters:{docs:{description:{component:`Компоненты доски и реальная форма с локальным callback. Публикация и загрузка объявлений не вызывают API.`}}}};const D={},O={args:{state:`loading`}},k={...O,globals:{theme:`dark`}},A={args:{state:`empty`}},j={args:{state:`error`}},M={render:()=>(0,S.jsx)(v,{post:C})},N={render:()=>(0,S.jsx)(v,{post:{...C,dangerous_flag:!0}})},P={render:()=>(0,S.jsx)(w,{})},F={render:()=>(0,S.jsx)(w,{pending:!0})},I={...P,globals:{theme:`dark`}},L={...P,globals:{textScale:`large`}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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