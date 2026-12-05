import"./preload-helper-DGWYlufl.js";import"./useTranslation-DTjveCaD.js";import{A as e,t}from"./iframe-UmJssgno.js";import"./request-Dj9fUDYw.js";import{M as n,k as r}from"./scheduleStorage-0VR2VRTY.js";import"./Schedule-ZdJy3SJg.js";import"./cache-CnPM5cPY.js";import"./format-BmZu5Jiv.js";import{i}from"./chunk-OE4NN4TA-hqcglnCE.js";import"./createLucideIcon-BJ3zKE3w.js";import"./check-B2d7FfOD.js";import"./chevron-down-CZkdpQa2.js";import"./chevron-left-FZGKslqn.js";import"./chevron-right-cUOgkBj7.js";import"./external-link-ofr6rMnN.js";import"./mail-bKk2mOA3.js";import"./map-pin-zpXLeU1S.js";import"./user-BgBogdAu.js";import"./users-BQkcVC2t.js";import"./lessonWebinarLinks-el7C-mOA.js";import{i as a}from"./motion-CRZH9WoR.js";import"./InlineSpinner-DwRk7mYx.js";import"./InlineSpinner-DNzDDKiE.js";import{t as o}from"./Button-Bj7M9ACY.js";import"./Button-BZuW4Qra.js";import"./IconButton-C-BBCxXo.js";import"./IconButton-Y0aEXR-A.js";import"./Pressable-DDBrNO-L.js";import"./Pressable-BIvilC0h.js";import"./use-reduced-motion-FUhoBjip.js";import"./AnimatePresence-C2ADKgUm.js";import"./LoaderTransitionContext-DMrcIXXt.js";import"./BlurTransition-pPwldNf6.js";import"./BlurTransition-DqTAlQFr.js";import"./Typography-CsIjcA6y.js";import"./Typography-C8qSOXNy.js";import"./AsyncContentTransition-BcW212hR.js";import"./AsyncContentTransition-DOMO8pY7.js";import"./Skeleton--QNjBLlO.js";import"./Skeleton-DUnX2gG4.js";import"./Inline-Cht6Ht4D.js";import"./Inline-7kUgBZ42.js";import"./apiTextTranslations-BN4ZhjDr.js";import"./useApiText-BAeQSkjX.js";import"./lessonTime-BCdjbhVE.js";import"./lessonLecturers-CQd9MB92.js";import"./schedule-DS04mYXU.js";import"./normalize-Ciq-7kTl.js";import{r as s,t as c}from"./ScheduleWeekSwitcher-WDROoghA.js";import"./AuditoriumMapLink-DJsXOgsa.js";import"./LessonCard-CoDkW2pB.js";import"./TeacherContact-BwhHtWCg.js";import{t as l}from"./SchedulePage-PlqAnf0p.js";import{n as u,r as d,t as f}from"./scheduleDesign.fixtures-DGpG6eSO.js";import{n as p,t as m}from"./ScheduleDayTransition.stories-Db_pdijb.js";var h=e(),g=t(),{expect:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b=2,x=[`Системы управления базами данных`,`Информационная безопасность`,`Сетевые технологии`,`Проектирование интерфейсов`,`Архитектура программных систем`,`Анализ данных`],S=()=>{};function C(e,t){return new Date(e.getFullYear(),e.getMonth(),e.getDate()+t)}function w(e){return C(f,(e-b)*7)}function T(e,t,i){let a=n(t).find(e=>e.date.toDateString()===t.toDateString());return Array.from({length:e},(e,n)=>({...d,date:r(t),day_of_week:a?.dayOfWeek??d.day_of_week,discipline:x[n%x.length],lesson_num:String(n+1),start_time:`${String(8+n*2).padStart(2,`0`)}:30`,end_time:`${String(10+n*2).padStart(2,`0`)}:00`,lesson_ids:[`week-${i}-${n}`],variants:[{...d.variants[0],date:r(t),lesson_id:`week-${i}-${n}`}]}))}function E({initialWeekIndex:e,lessonCounts:t,loadingOnSwitch:r=!1,reducedMotion:a=!1,debugControls:d=!1,slowMotion:_=!1,teacherExitDemo:v=!1}){let[y,x]=(0,h.useState)(e),[E,D]=(0,h.useState)(()=>w(e)),[O,k]=(0,h.useState)(0),[A,j]=(0,h.useState)(!1),[M,N]=(0,h.useState)(_),P=(0,h.useRef)(null),F=(0,h.useMemo)(()=>n(E),[E]),I=(0,h.useMemo)(()=>{let n=T(t[y]??0,E,y);return v&&y===e?p([n])[0]:n},[e,t,E,v,y]);m(M),(0,h.useEffect)(()=>()=>{P.current&&window.clearTimeout(P.current)},[]);let L=(0,h.useCallback)(()=>{r&&(P.current&&window.clearTimeout(P.current),j(!0),P.current=window.setTimeout(()=>{j(!1),P.current=null},520))},[r]),R=(0,h.useCallback)(e=>{let n=Math.max(0,Math.min(t.length-1,y+e));n!==y&&(k(Math.sign(n-y)),x(n),D(e=>C(e,(n-y)*7)),L())},[t.length,L,y]),z=(0,h.useCallback)(e=>{k(Math.sign(e.getTime()-E.getTime())),D(e)},[E]),B=(0,h.useCallback)(()=>{k(Math.sign(b-y)),x(b),D(f),L()},[L,y]);return(0,g.jsx)(i,{initialEntries:[`/main/schedule`],children:(0,g.jsxs)(`main`,{className:`schedule-page schedule-day-transition-story`,children:[(0,g.jsx)(c,{days:F,direction:O,selectedDate:E,currentTime:f,weekKey:F[0].date.getTime(),weekVariants:s,onChangeWeek:R,onOpenDatePicker:S,onSelectDate:z,onToday:B}),d?(0,g.jsxs)(`div`,{className:`schedule-day-transition-story__controls`,children:[(0,g.jsx)(o,{size:`sm`,variant:`secondary`,onClick:()=>R(y<t.length-1?1:-1),children:`Replay`}),(0,g.jsxs)(o,{size:`sm`,variant:`ghost`,onClick:()=>N(e=>!e),children:[`Slow motion: `,M?`on`:`off`]})]}):null,(0,g.jsx)(l,{selectedDate:E,todaysLessons:I,isLessonsLoading:A,scheduleChoose:u,studyPlace:`fin`,onChooseLesson:S,onOpenLessonInformation:S,reducedMotion:a})]})})}var D=e=>new Promise(t=>window.setTimeout(t,e));async function O(e,t,n=180){await D(n),await v.click(y(e).getByRole(`button`,{name:t}))}var k={title:`Schedule/Week Switch Motion`,component:E,parameters:{layout:`fullscreen`,viewport:{defaultViewport:`mobile`},docs:{description:{component:`Интерактивная timeline переключения недели: один shared selected indicator, разнесённые opacity-кривые без читаемого double exposure и карточный reveal после 160ms. Visual Debug добавляет Replay и Storybook-only slow motion.`}}},args:{initialWeekIndex:b,lessonCounts:[4,3,3,4,2,6],loadingOnSwitch:!1,reducedMotion:!1,debugControls:!1,slowMotion:!1,teacherExitDemo:!1}};const A={args:{lessonCounts:[3,3,3,3,3]},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},j={play:async({canvasElement:e})=>O(e,`Предыдущая неделя`)},M={play:async({canvasElement:e})=>{await O(e,`Следующая неделя`);let t=n(C(f,7))[4],r=await y(e).findByRole(`button`,{name:RegExp(`пт\\s*${t.date.getDate()}$`,`i`)});await v.click(r),await _(r).toHaveAttribute(`aria-pressed`,`true`)}},N={args:{debugControls:!0,slowMotion:!0}},P={args:{teacherExitDemo:!0,slowMotion:!0},play:async({canvasElement:e})=>{await v.click(y(e).getByRole(`button`,{name:`Показать и скопировать email преподавателя`})),await D(a.Feedback+60),await O(e,`Следующая неделя`,20)}},F={args:{lessonCounts:[3,2,6,3,3],initialWeekIndex:1},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},I={args:{lessonCounts:[3,6,1,3,3],initialWeekIndex:1},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},L={args:{lessonCounts:[3,4,3,0,2]},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},R={args:{lessonCounts:[3,3,0,4,2]},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},z={play:async({canvasElement:e})=>O(e,`Следующая неделя`,60)},B={args:{loadingOnSwitch:!0},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},V={args:{initialWeekIndex:0,lessonCounts:[2,3,4,5,6]},play:async({canvasElement:e})=>{for(let t=0;t<3;t+=1)await O(e,`Следующая неделя`,35)}},H={play:async({canvasElement:e})=>{await O(e,`Следующая неделя`,35),await O(e,`Предыдущая неделя`,35)}},U={args:{reducedMotion:!0},play:async({canvasElement:e})=>O(e,`Следующая неделя`)},W={parameters:{viewport:{defaultViewport:`smallMobile`}}},G={parameters:{viewport:{defaultViewport:`mobile`}}},K={globals:{theme:`dark`}},q={globals:{theme:`light`}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    lessonCounts: [3, 3, 3, 3, 3]
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Предыдущая неделя")
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await clickWeek(canvasElement, "Следующая неделя");
    const friday = buildWeek(shiftDate(date, 7))[4];
    const day = await within(canvasElement).findByRole("button", {
      name: new RegExp(\`пт\\\\s*\${friday.date.getDate()}$\`, "i")
    });
    await userEvent.click(day);
    await expect(day).toHaveAttribute("aria-pressed", "true");
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    debugControls: true,
    slowMotion: true
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    teacherExitDemo: true,
    slowMotion: true
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Показать и скопировать email преподавателя"
    }));
    await pause(MotionDuration.Feedback + 60);
    await clickWeek(canvasElement, "Следующая неделя", 20);
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    lessonCounts: [3, 2, 6, 3, 3],
    initialWeekIndex: 1
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    lessonCounts: [3, 6, 1, 3, 3],
    initialWeekIndex: 1
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    lessonCounts: [3, 4, 3, 0, 2]
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    lessonCounts: [3, 3, 0, 4, 2]
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя", 60)
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    loadingOnSwitch: true
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    initialWeekIndex: 0,
    lessonCounts: [2, 3, 4, 5, 6]
  },
  play: async ({
    canvasElement
  }) => {
    for (let index = 0; index < 3; index += 1) {
      await clickWeek(canvasElement, "Следующая неделя", 35);
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await clickWeek(canvasElement, "Следующая неделя", 35);
    await clickWeek(canvasElement, "Предыдущая неделя", 35);
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    reducedMotion: true
  },
  play: async ({
    canvasElement
  }) => clickWeek(canvasElement, "Следующая неделя")
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "smallMobile"
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "mobile"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: "dark"
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: "light"
  }
}`,...q.parameters?.docs?.source}}};const J=[`SameLessonCount`,`PreviousWeek`,`DifferentSelectedWeekday`,`VisualDebug`,`TeacherEmailFrozenOnWeekExit`,`TwoToSix`,`SixToOne`,`WeekToEmpty`,`EmptyToPopulated`,`CachedWeek`,`LoadingWeek`,`RapidNextNextNext`,`RapidNextPrevious`,`ReducedMotion`,`Mobile320`,`Mobile390`,`Dark`,`Light`];export{z as CachedWeek,K as Dark,M as DifferentSelectedWeekday,R as EmptyToPopulated,q as Light,B as LoadingWeek,W as Mobile320,G as Mobile390,j as PreviousWeek,V as RapidNextNextNext,H as RapidNextPrevious,U as ReducedMotion,A as SameLessonCount,I as SixToOne,P as TeacherEmailFrozenOnWeekExit,F as TwoToSix,N as VisualDebug,L as WeekToEmpty,J as __namedExportsOrder,k as default};