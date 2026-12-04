import"./preload-helper-DGWYlufl.js";import"./useTranslation-CUDOm5rb.js";import{t as e}from"./iframe-D7yNJNn8.js";import"./react-dom-B1n0_9s6.js";import"./errors-C_dp5reG.js";import"./client-C74fbdwW.js";import"./request-Dj9fUDYw.js";import"./api-BwoQNXdc.js";import"./cache-Bf33HwTQ.js";import{i as t}from"./chunk-OE4NN4TA-CPXLs42F.js";import"./createLucideIcon-DwKZKaN2.js";import"./chevron-right-Dxbks0L0.js";import{t as n}from"./ExperimentalFeaturesSheet-N2fYulyY.js";import"./x-BOxFGrsK.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-CtJGGNua.js";import"./InlineSpinner-DNzDDKiE.js";import"./Button-B61L4G9Z.js";import"./Button-BZuW4Qra.js";import"./IconButton-C4WWVdSm.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-BaxwKppZ.js";import"./CloseButton-3dgHubEl.js";import"./CloseButton-CtKIHW8C.js";import"./Pressable-TUOvwT69.js";import"./Pressable-BIvilC0h.js";import"./use-reduced-motion-D7MIZas6.js";import"./ModalOverlay-BVRXUgQP.js";import"./LoaderTransitionContext-DB6gBEDR.js";import"./Typography-BcNvPU-W.js";import"./Typography-C8qSOXNy.js";import"./Modal-BHH9rb9L.js";import"./ModalHeader-5BY-QnXH.js";import"./ModalHeader-cNA9CKDF.js";import"./Switch-BO0S4JfN.js";import"./Switch-DrH4QoKg.js";import"./ListRow-pbrkHuFW.js";import"./ListRow-BJwlN9nY.js";import"./authStorage-COvcqaSL.js";import"./SettingsComponent-BpXtPIP0.js";import"./useSettingsSheetFocus-D0o3KKcn.js";var r=e(),i={enabled:!0,worker_enabled:!0,state:`running`,interval_seconds:300,started_at:`2026-10-03T09:00:00Z`,last_attempt_at:`2026-10-03T15:00:00Z`,last_success_at:`2026-10-03T15:00:00Z`,next_refresh_at:`2026-10-03T15:05:00Z`,attempts:72,successes:71,failures:1,last_duration_ms:187,total_duration_ms:13464,access_expires_at:`2026-10-03T18:00:00Z`,refresh_expires_at:`2026-10-03T18:00:00Z`,baseline_access_expires_at:`2026-10-03T12:00:00Z`,baseline_refresh_expires_at:`2026-10-03T12:00:00Z`,last_error_code:null},a={title:`Screens/Settings/Experiments`,component:n,parameters:{layout:`fullscreen`,experimentStatus:i},args:{isAuthenticated:!0,onClose:()=>{}},decorators:[e=>(0,r.jsx)(t,{children:(0,r.jsx)(e,{})})],beforeEach:e=>{let t=window.fetch,n=e.parameters.experimentStatus;return window.fetch=async(r,i)=>{if(!new URL(typeof r==`string`?r:r instanceof URL?r.href:r.url,location.origin).pathname.endsWith(`/auth/experiments/session-lifetime`))return t(r,i);if(e.parameters.experimentLoading)return new Promise(()=>{});if(e.parameters.experimentError)return new Response(JSON.stringify({success:!1,error:`Service unavailable`}),{status:503,headers:{"Content-Type":`application/json`}});if(i?.method===`PUT`&&typeof i.body==`string`){let{enabled:e}=JSON.parse(i.body);n={...n,enabled:e,state:e?`pending`:`off`}}return new Response(JSON.stringify({success:!0,data:n}),{status:200,headers:{"Content-Type":`application/json`}})},()=>{window.fetch=t}}};const o={},s={parameters:{viewport:{defaultViewport:`smallMobile`}}},c={args:{isAuthenticated:!1}},l={parameters:{experimentStatus:{...i,enabled:!1,state:`off`}}},u={parameters:{experimentStatus:{...i,enabled:!1,state:`expired`,next_refresh_at:null,last_error_code:`oidc_refresh_expired`}}},d={parameters:{experimentError:!0}},f={parameters:{experimentLoading:!0}},p={globals:{language:`en`}},m={globals:{textScale:`large`}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "smallMobile"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    isAuthenticated: false
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    experimentStatus: {
      ...runningStatus,
      enabled: false,
      state: "off"
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    experimentStatus: {
      ...runningStatus,
      enabled: false,
      state: "expired",
      next_refresh_at: null,
      last_error_code: "oidc_refresh_expired"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    experimentError: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    experimentLoading: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  globals: {
    language: "en"
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: {
    textScale: "large"
  }
}`,...m.parameters?.docs?.source}}};const h=[`Running`,`SmallMobile320`,`Guest`,`Disabled`,`Expired`,`ServerUnavailable`,`Loading`,`English`,`LargeText`];export{l as Disabled,p as English,u as Expired,c as Guest,m as LargeText,f as Loading,o as Running,d as ServerUnavailable,s as SmallMobile320,h as __namedExportsOrder,a as default};