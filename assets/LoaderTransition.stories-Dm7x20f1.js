import"./useTranslation-BI1JmxCG.js";import{A as e,t}from"./iframe-BhcHssTf.js";import"./react-dom-CBx-0hA3.js";import"./motion-CRZH9WoR.js";import"./NavigationTransitionContext-DOZHQ9hr.js";import"./InlineSpinner-D65ykABH.js";import"./InlineSpinner-DNzDDKiE.js";import{t as n}from"./Button-Ckz_L74y.js";import"./Button-BZuW4Qra.js";import"./ModalCloseContext-CyYanbHR.js";import"./use-reduced-motion-BJStesAx.js";import{t as r}from"./ModalOverlay-BPyAtBLc.js";import"./AnimatePresence-BPNu9kto.js";import"./LoaderTransitionContext-BH-u5WrC.js";import"./BlurTransition-QMBlLim-.js";import"./BlurTransition-DqTAlQFr.js";import{t as i}from"./Card-BrY0V4Lk.js";import"./Card-DL18jfIZ.js";import{n as a,t as o}from"./Typography-CzvQNkHM.js";import"./Typography-C8qSOXNy.js";import"./Spinner--pf5QcQi.js";import{t as s}from"./Loader-BSvQ7dCm.js";import"./Loader-BAYnvDwX.js";import{t as c}from"./LoaderTransition-D5JWfonw.js";import"./FormField-dCOjZaq7.js";import"./FormField-BG-Z7xcq.js";import{t as l}from"./Input-E-nsYUac.js";import"./Input-DU_Erg2N.js";import"./Modal-CA7_-NI0.js";var u=e(),d=t();function f({delay:e=900,reducedMotion:t,withDialog:f=!1}){let[p,m]=(0,u.useState)(!0),[h,g]=(0,u.useState)(f);return(0,u.useEffect)(()=>{if(!p)return;let t=setTimeout(()=>m(!1),e);return()=>clearTimeout(t)},[e,p]),(0,d.jsxs)(c,{reducedMotion:t,children:[p?(0,d.jsx)(s,{}):null,(0,d.jsxs)(`div`,{style:{padding:`var(--ui-space-5)`,display:`grid`,gap:`var(--ui-space-4)`},children:[(0,d.jsx)(o,{level:1,children:`Расписание`}),(0,d.jsx)(a,{tone:`accent`,children:`ТРПО25-2`}),(0,d.jsxs)(i,{children:[(0,d.jsx)(a,{tone:`muted`,children:`08:30 – 10:00`}),(0,d.jsx)(o,{level:2,children:`Системы управления базами данных`}),(0,d.jsx)(a,{tone:`accent`,children:`В4/3305`})]}),(0,d.jsx)(n,{variant:`secondary`,onClick:()=>m(!0),children:`Повторить загрузку`})]}),h?(0,d.jsxs)(r,{onClose:()=>g(!1),ariaLabel:`Окно экрана`,children:[(0,d.jsx)(o,{level:2,children:`Окно экрана`}),(0,d.jsx)(l,{"aria-label":`Черновик`,placeholder:`Текст сохраняется при загрузке`}),(0,d.jsx)(n,{onClick:()=>m(!0),children:`Повторить загрузку в диалоге`})]}):null]})}var p={title:`States/LoaderTransition`,component:f,parameters:{layout:`fullscreen`}};const m={},h={args:{delay:80}},g={args:{delay:2400}},_={globals:{theme:`dark`}},v={args:{reducedMotion:!0}},y={args:{withDialog:!0}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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