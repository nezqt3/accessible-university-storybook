import"./useTranslation-BdbtYATB.js";import{A as e,t}from"./iframe-DGXSTw3c.js";import"./react-dom-DPsny5em.js";import"./motion-CUAkxiV4.js";import"./NavigationTransitionContext-D4DwRqOd.js";import"./InlineSpinner-CynVedIH.js";import"./InlineSpinner-DZ2BVKhf.js";import{t as n}from"./Button-K6cZ6CR4.js";import"./Button-DL0GObac.js";import"./ModalCloseContext-C4ThhPFa.js";import"./use-reduced-motion-BBG1cr80.js";import{t as r}from"./ModalOverlay-9-3JlopZ.js";import"./AnimatePresence-BrjLoIX5.js";import"./LoaderTransitionContext-CJrBJRm_.js";import"./BlurTransition-Cmn-b6iG.js";import"./BlurTransition-5MmkRgQ5.js";import{t as i}from"./Card-FDMITqtS.js";import"./Card-CadSGmHO.js";import{n as a,t as o}from"./Typography-BdWaJd9-.js";import"./Typography-C0F16iO1.js";import"./Spinner-CznG4r_b.js";import{t as s}from"./Loader-BDX96Mxu.js";import"./Loader-ooA3kE0-.js";import{t as c}from"./LoaderTransition-CYlZDvkM.js";import"./FormField-DWeVFT9Q.js";import"./FormField-BCkH9HBE.js";import{t as l}from"./Input-B3ISHMBC.js";import"./Input-Bp2H4X9I.js";import"./Modal-DXECt6Db.js";var u=e(),d=t();function f({delay:e=900,reducedMotion:t,withDialog:f=!1}){let[p,m]=(0,u.useState)(!0),[h,g]=(0,u.useState)(f);return(0,u.useEffect)(()=>{if(!p)return;let t=setTimeout(()=>m(!1),e);return()=>clearTimeout(t)},[e,p]),(0,d.jsxs)(c,{reducedMotion:t,children:[p?(0,d.jsx)(s,{}):null,(0,d.jsxs)(`div`,{style:{padding:`var(--ui-space-5)`,display:`grid`,gap:`var(--ui-space-4)`},children:[(0,d.jsx)(o,{level:1,children:`Расписание`}),(0,d.jsx)(a,{tone:`accent`,children:`ТРПО25-2`}),(0,d.jsxs)(i,{children:[(0,d.jsx)(a,{tone:`muted`,children:`08:30 – 10:00`}),(0,d.jsx)(o,{level:2,children:`Системы управления базами данных`}),(0,d.jsx)(a,{tone:`accent`,children:`В4/3305`})]}),(0,d.jsx)(n,{variant:`secondary`,onClick:()=>m(!0),children:`Повторить загрузку`})]}),h?(0,d.jsxs)(r,{onClose:()=>g(!1),ariaLabel:`Окно экрана`,children:[(0,d.jsx)(o,{level:2,children:`Окно экрана`}),(0,d.jsx)(l,{"aria-label":`Черновик`,placeholder:`Текст сохраняется при загрузке`}),(0,d.jsx)(n,{onClick:()=>m(!0),children:`Повторить загрузку в диалоге`})]}):null]})}var p={title:`States/LoaderTransition`,component:f,parameters:{layout:`fullscreen`}};const m={},h={args:{delay:80}},g={args:{delay:2400}},_={globals:{theme:`dark`}},v={args:{reducedMotion:!0}},y={args:{withDialog:!0}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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