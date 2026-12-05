import"./preload-helper-DGWYlufl.js";import"./useTranslation-DTjveCaD.js";import{t as e}from"./iframe-UmJssgno.js";import"./react-dom-TmX_X3sJ.js";import"./errors-BMWpqwHg.js";import"./client-0EP89oK8.js";import"./request-Dj9fUDYw.js";import"./api-BwoQNXdc.js";import"./cache-CnPM5cPY.js";import{i as t}from"./chunk-OE4NN4TA-hqcglnCE.js";import"./createLucideIcon-BJ3zKE3w.js";import"./chevron-right-cUOgkBj7.js";import{t as n}from"./ExperimentalFeaturesSheet-CHTdScNc.js";import"./x-kOAdbn7Q.js";import"./motion-CRZH9WoR.js";import"./InlineSpinner-DwRk7mYx.js";import"./InlineSpinner-DNzDDKiE.js";import"./Button-Bj7M9ACY.js";import"./Button-BZuW4Qra.js";import"./IconButton-C-BBCxXo.js";import"./IconButton-Y0aEXR-A.js";import"./ModalCloseContext-yABk7ZOs.js";import"./CloseButton-Qhje4DPz.js";import"./CloseButton-CtKIHW8C.js";import"./Pressable-DDBrNO-L.js";import"./Pressable-BIvilC0h.js";import"./use-reduced-motion-FUhoBjip.js";import"./ModalOverlay-CeBXVJc_.js";import"./LoaderTransitionContext-DMrcIXXt.js";import"./Typography-CsIjcA6y.js";import"./Typography-C8qSOXNy.js";import"./Modal-B7zfZeSA.js";import"./ModalHeader-Cx-SfPD2.js";import"./ModalHeader-cNA9CKDF.js";import"./Switch-Dne2z2mX.js";import"./Switch-DrH4QoKg.js";import"./ListRow-CjQOAB5S.js";import"./ListRow-BJwlN9nY.js";import"./authStorage-C5r2C8Wj.js";import"./SettingsComponent-Dd9oFIBD.js";import"./useSettingsSheetFocus-DpWHVB9j.js";var r=e(),i={enabled:!0,worker_enabled:!0,state:`running`,interval_seconds:300,started_at:`2026-10-03T09:00:00Z`,last_attempt_at:`2026-10-03T15:00:00Z`,last_success_at:`2026-10-03T15:00:00Z`,next_refresh_at:`2026-10-03T15:05:00Z`,attempts:72,successes:71,failures:1,last_duration_ms:187,total_duration_ms:13464,access_expires_at:`2026-10-03T18:00:00Z`,refresh_expires_at:`2026-10-03T18:00:00Z`,baseline_access_expires_at:`2026-10-03T12:00:00Z`,baseline_refresh_expires_at:`2026-10-03T12:00:00Z`,last_error_code:null},a={title:`Screens/Settings/Experiments`,component:n,parameters:{layout:`fullscreen`,experimentStatus:i},args:{isAuthenticated:!0,onClose:()=>{}},decorators:[e=>(0,r.jsx)(t,{children:(0,r.jsx)(e,{})})],beforeEach:e=>{let t=window.fetch,n=e.parameters.experimentStatus;return window.fetch=async(r,i)=>{if(!new URL(typeof r==`string`?r:r instanceof URL?r.href:r.url,location.origin).pathname.endsWith(`/auth/experiments/session-lifetime`))return t(r,i);if(e.parameters.experimentLoading)return new Promise(()=>{});if(e.parameters.experimentError)return new Response(JSON.stringify({success:!1,error:`Service unavailable`}),{status:503,headers:{"Content-Type":`application/json`}});if(i?.method===`PUT`&&typeof i.body==`string`){let{enabled:e}=JSON.parse(i.body);n={...n,enabled:e,state:e?`pending`:`off`}}return new Response(JSON.stringify({success:!0,data:n}),{status:200,headers:{"Content-Type":`application/json`}})},()=>{window.fetch=t}}};const o={},s={parameters:{viewport:{defaultViewport:`smallMobile`}}},c={args:{isAuthenticated:!1}},l={parameters:{experimentStatus:{...i,enabled:!1,state:`off`}}},u={parameters:{experimentStatus:{...i,enabled:!1,state:`expired`,next_refresh_at:null,last_error_code:`oidc_refresh_expired`}}},d={parameters:{experimentError:!0}},f={parameters:{experimentLoading:!0}},p={globals:{language:`en`}},m={globals:{textScale:`large`}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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