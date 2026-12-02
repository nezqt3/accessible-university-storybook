import"./useTranslation-DpKVfala.js";import{A as e,t}from"./iframe-Dya7HyQm.js";import"./react-dom-C2EQl8Oh.js";import"./motion-CUAkxiV4.js";import"./NavigationTransitionContext-CUZYvJfN.js";import"./InlineSpinner-5o6Q_acb.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as n}from"./Button-BUUlVDBL.js";import"./Button-DL0GObac.js";import"./ModalCloseContext-CR9JsT7F.js";import"./use-reduced-motion-CklbZSpI.js";import{t as r}from"./ModalOverlay-8H3zf1QO.js";import"./AnimatePresence-Ci3T3TJQ.js";import"./LoaderTransitionContext-DoFtMm63.js";import"./BlurTransition-fhKKAJsd.js";import"./BlurTransition-5MmkRgQ5.js";import{t as i}from"./Card-DLqKEjBy.js";import"./Card-CadSGmHO.js";import{n as a,t as o}from"./Typography-DvZJVP1Y.js";import"./Typography-C0F16iO1.js";import"./Spinner-C3RGCEoV.js";import{t as s}from"./Loader-BO0Q9n-g.js";import"./Loader-BIuSGHH0.js";import{t as c}from"./LoaderTransition-PW03Qv9k.js";import"./FormField-TaZ3iw5E.js";import"./FormField-BULAIodA.js";import{t as l}from"./Input-B4OwCFJJ.js";import"./Input-C8t57xNM.js";import"./Modal-CNd71PSU.js";var u=e(),d=t();function f({delay:e=900,reducedMotion:t,withDialog:f=!1}){let[p,m]=(0,u.useState)(!0),[h,g]=(0,u.useState)(f);return(0,u.useEffect)(()=>{if(!p)return;let t=setTimeout(()=>m(!1),e);return()=>clearTimeout(t)},[e,p]),(0,d.jsxs)(c,{reducedMotion:t,children:[p?(0,d.jsx)(s,{}):null,(0,d.jsxs)(`div`,{style:{padding:`var(--ui-space-5)`,display:`grid`,gap:`var(--ui-space-4)`},children:[(0,d.jsx)(o,{level:1,children:`Расписание`}),(0,d.jsx)(a,{tone:`accent`,children:`ТРПО25-2`}),(0,d.jsxs)(i,{children:[(0,d.jsx)(a,{tone:`muted`,children:`08:30 – 10:00`}),(0,d.jsx)(o,{level:2,children:`Системы управления базами данных`}),(0,d.jsx)(a,{tone:`accent`,children:`В4/3305`})]}),(0,d.jsx)(n,{variant:`secondary`,onClick:()=>m(!0),children:`Повторить загрузку`})]}),h?(0,d.jsxs)(r,{onClose:()=>g(!1),ariaLabel:`Окно экрана`,children:[(0,d.jsx)(o,{level:2,children:`Окно экрана`}),(0,d.jsx)(l,{"aria-label":`Черновик`,placeholder:`Текст сохраняется при загрузке`}),(0,d.jsx)(n,{onClick:()=>m(!0),children:`Повторить загрузку в диалоге`})]}):null]})}var p={title:`States/LoaderTransition`,component:f,parameters:{layout:`fullscreen`}};const m={},h={args:{delay:80}},g={args:{delay:2400}},_={globals:{theme:`dark`}},v={args:{reducedMotion:!0}},y={args:{withDialog:!0}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    delay: 80
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    delay: 2400
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: "dark"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    reducedMotion: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    withDialog: true
  }
}`,...y.parameters?.docs?.source}}};const b=[`Default`,`Fast`,`Slow`,`Dark`,`ReducedMotion`,`WithDialog`];export{_ as Dark,m as Default,h as Fast,v as ReducedMotion,g as Slow,y as WithDialog,b as __namedExportsOrder,p as default};