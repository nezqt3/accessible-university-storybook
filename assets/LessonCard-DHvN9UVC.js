import{t as e}from"./useTranslation-DpKVfala.js";import{A as t,t as n,x as r}from"./iframe-Dya7HyQm.js";import{r as i}from"./Schedule-DWc8A68-.js";import{t as a}from"./map-pin-cdgxrdzX.js";import{t as o}from"./users-SZacEJQ6.js";import{n as s,r as c,t as l}from"./lessonWebinarLinks-DQ2iNdsc.js";import{s as u,t as d}from"./motion-CUAkxiV4.js";import{t as f}from"./Pressable-DQ0WEawD.js";import{n as p,t as m}from"./use-reduced-motion-CklbZSpI.js";import{n as h}from"./Typography-DvZJVP1Y.js";import{n as g}from"./lessonTime-nkJtOu_1.js";import{t as _}from"./lessonLecturers-DD4Qp8Fy.js";import{t as v}from"./normalize-aBtTvA3Y.js";import{n as y,t as b}from"./AuditoriumMapLink-D7KWlyYO.js";import{t as x}from"./TeacherContact-bFCYUrsk.js";var S=t(),C=n();function w({children:e,showSeparator:t}){let n=(0,S.useRef)(null),[r,i]=(0,S.useState)(!1);return(0,S.useLayoutEffect)(()=>{let e=n.current,r=e?.parentElement;if(!e||!r)return;if(!t){i(!1);return}let a=!0,o=()=>{let t=e.dataset.stacked;delete e.dataset.stacked;let n=e.previousElementSibling,r=e.getBoundingClientRect(),a=n?.getBoundingClientRect(),o=!!(a&&Math.abs(r.top+r.height/2-(a.top+a.height/2))>1);t&&(e.dataset.stacked=t),i(e=>e===o?e:o)};o();let s=typeof ResizeObserver>`u`?null:new ResizeObserver(o);return s?.observe(r),s?.observe(e),document.fonts?.ready.then(()=>{a&&o()}),()=>{a=!1,s?.disconnect()}},[t]),(0,C.jsxs)(`div`,{ref:n,className:`schedule-lesson-card__teacher-segment ${t?`schedule-lesson-card__teacher-segment--separated`:``}`,"data-stacked":r?`true`:void 0,children:[t?(0,C.jsx)(`span`,{className:`schedule-lesson-card__teacher-separator`,"aria-hidden":`true`,children:`•`}):null,e]})}w.__docgenInfo={description:``,methods:[],displayName:`LessonCardTeacherSegment`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:``},showSeparator:{required:!0,tsType:{name:`boolean`},description:``}}};function T(e,t){let n=Array.isArray(e)?e:[e];return Array.from(new Set(n.map(e=>v(e,t)).filter(Boolean)))}function E(e,t){let n=(0,S.useMemo)(()=>Array.from(new Set([e.lecturer,...e.variants.map(e=>e.lecturer)].map(t=>_(t,e.source)).filter(Boolean))),[e]),r=(0,S.useMemo)(()=>Array.from(new Set([e.group,...e.variants.map(e=>e.group)].map(e=>e?.trim()).filter(Boolean))),[e]),a=(0,S.useMemo)(()=>Array.from(new Set([e,...e.variants].map(e=>[e.auditorium,e.building].filter(Boolean).join(` • `)).filter(Boolean))),[e]),o=t===i.PERSON,s=t===i.AUDITORIUM,c=s?r:a,l=o?r:n;return{isTeacherSchedule:o,isAuditoriumSchedule:s,primaryValue:c.length===1?c[0]:``,secondaryValue:o?r.join(`, `):l.length===1?l[0]:``}}const D=(0,S.memo)(function({lesson:t,notice:n,scheduleType:i,studyPlace:v,scheduleGroupName:D,setChooseLesson:O,setOpenLessonInformationClose:k}){let{t:A,i18n:j}=e(`schedule`),M=r(j.resolvedLanguage??j.language),N=s({...t,scheduleGroupName:D,studyPlace:v}),P=m(),F=(0,S.useRef)(null),I=(0,S.useRef)(null),L=(0,S.useRef)(!1),R=(0,S.useRef)(null),z=T(t.kind_of_work,M),B=t.variants.length>1,V=(0,S.useMemo)(()=>l(t),[t]),{isTeacherSchedule:H,isAuditoriumSchedule:U,primaryValue:W,secondaryValue:G}=E(t,i);(0,S.useEffect)(()=>()=>window.clearTimeout(R.current??void 0),[]);let K=(0,S.useCallback)(e=>{F.current={x:e.clientX,y:e.clientY},I.current=e.pointerType,L.current=!1},[]),q=(0,S.useCallback)(e=>{let t=F.current;if(!t)return;let n=Math.abs(e.clientX-t.x),r=Math.abs(e.clientY-t.y);(n>8||r>8)&&(L.current=!0)},[]),J=(0,S.useCallback)(e=>{if(L.current){e.preventDefault(),L.current=!1,F.current=null,I.current=null;return}R.current&&window.clearTimeout(R.current);let n=()=>{k(!0),O(t),F.current=null,I.current=null,R.current=null};if(I.current!==`touch`){n();return}R.current=window.setTimeout(n,45)},[t,O,k]);return(0,C.jsxs)(p.div,{initial:!1,whileTap:P?void 0:{scale:d.pressScale},transition:u.Responsive,onClick:J,onPointerDown:K,onPointerMove:q,onPointerCancel:()=>{F.current=null,I.current=null,L.current=!1},className:`schedule-lesson-card
      ${t.isNow?`current`:``}
      ${t.is_cancelled?`cancelled`:``}`,children:[(0,C.jsx)(f,{className:`schedule-lesson-card__open`,"aria-label":`${N}, ${g(t,v)}`}),(0,C.jsxs)(`div`,{className:`schedule-lesson-card__header`,children:[(0,C.jsxs)(`div`,{className:`schedule-lesson-card__time-block`,children:[t.lesson_num?(0,C.jsx)(`span`,{className:`schedule-chip schedule-chip--number`,children:t.lesson_num}):null,(0,C.jsx)(`span`,{className:`schedule-lesson-card__time`,children:g(t,v)})]}),(0,C.jsxs)(`div`,{className:`schedule-lesson-card__tags`,children:[z.map(e=>(0,C.jsx)(`span`,{className:`schedule-chip schedule-chip--kind`,children:e},e)),t.is_cancelled&&(0,C.jsx)(`span`,{className:`schedule-chip schedule-chip--cancelled`,children:A(`lesson.cancelled`)})]})]}),(0,C.jsxs)(`div`,{className:`schedule-lesson-card__body`,children:[(0,C.jsx)(`h3`,{className:`schedule-lesson-card__title`,children:N}),n?(0,C.jsx)(h,{size:`caption`,tone:`soft`,children:n}):null,W||G?(0,C.jsxs)(`div`,{className:`schedule-lesson-card__location`,children:[(0,C.jsx)(`span`,{className:`schedule-lesson-card__location-icon`,children:U||!W?(0,C.jsx)(o,{size:15}):(0,C.jsx)(a,{size:15})}),(0,C.jsxs)(C.Fragment,{children:[W?U?(0,C.jsx)(`span`,{className:`schedule-lesson-card__value`,children:W}):y(t.building)?(0,C.jsxs)(b,{room:t.auditorium,className:`schedule-auditorium-map-link`,children:[(0,C.jsx)(`span`,{className:`auditorium`,children:t.auditorium}),(0,C.jsx)(`span`,{className:`schedule-auditorium-map-link__hint`,children:A(`common.onMap`)})]}):(0,C.jsx)(`span`,{className:`auditorium`,children:t.auditorium}):null,G?(0,C.jsx)(w,{showSeparator:!!W,children:(0,C.jsx)(`div`,{className:`schedule-lesson-card__row ${H?``:`schedule-lesson-card__teacher-row`}`,children:H?(0,C.jsx)(`span`,{className:`schedule-lesson-card__value`,children:G}):(0,C.jsx)(x,{name:G,email:t.lecturer_email})})}):null]})]}):null,B&&(0,C.jsx)(`div`,{className:`schedule-lesson-card__subgroups-list`,children:t.variants.map((e,n)=>(0,C.jsxs)(`div`,{className:`schedule-card-row ${e.is_cancelled?`cancelled`:``}`,children:[e.is_cancelled&&(0,C.jsx)(`div`,{className:`schedule-sublesson-card__header`,children:(0,C.jsx)(`span`,{className:`schedule-sublesson-card__cancelled`,children:A(`lesson.cancelled`)})}),(0,C.jsxs)(`div`,{className:`schedule-sublesson-card__location`,children:[(0,C.jsx)(`span`,{className:`schedule-sublesson-card__icon`,children:U?(0,C.jsx)(o,{size:14}):(0,C.jsx)(a,{size:14})}),U?(0,C.jsx)(`span`,{className:`schedule-sublesson-card__value`,children:e.group}):y(e.building)?(0,C.jsxs)(b,{room:e.auditorium,className:`schedule-auditorium-map-link`,children:[(0,C.jsx)(`span`,{className:`auditorium`,children:e.auditorium}),(0,C.jsx)(`span`,{className:`schedule-auditorium-map-link__hint`,children:A(`common.onMap`)})]}):(0,C.jsx)(`span`,{className:`auditorium`,children:e.auditorium})]}),(0,C.jsx)(w,{showSeparator:!!(U?e.group:e.auditorium),children:(0,C.jsx)(`div`,{className:`schedule-sublesson-card__row ${H?``:`schedule-lesson-card__teacher-row`}`,children:H?(0,C.jsx)(`span`,{className:`schedule-sublesson-card__value`,children:e.group}):(0,C.jsx)(x,{name:_(e.lecturer,t.source),email:e.lecturer_email})})})]},`${e.lesson_id}-${n}`))}),(0,C.jsx)(c,{links:V,compact:!0})]})]})});D.displayName=`LessonCard`,D.__docgenInfo={description:``,methods:[],displayName:`LessonCard`,props:{notice:{required:!1,tsType:{name:`string`},description:``},lesson:{required:!0,tsType:{name:`intersection`,raw:`GroupedLesson & { isNow: boolean }`,elements:[{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,elements:[{name:`Omit`,elements:[{name:`Lesson`},{name:`union`,raw:`"kind_of_work" | "lesson_id"`,elements:[{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_id"`}]}],raw:`Omit<Lesson, "kind_of_work" | "lesson_id">`},{name:`signature`,type:`object`,raw:`{
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,signature:{properties:[{key:`source`,value:{name:`literal`,value:`"xlsx"`,required:!1}},{key:`lesson_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`kind_of_work`,value:{name:`Array`,elements:[{name:`TypesOfPair`}],raw:`TypesOfPair[]`,required:!0}},{key:`variants`,value:{name:`Array`,elements:[{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},{name:`signature`,type:`object`,raw:`{ isNow: boolean }`,signature:{properties:[{key:`isNow`,value:{name:`boolean`,required:!0}}]}}]},description:``},scheduleType:{required:!1,tsType:{name:`RuzType`},description:``},studyPlace:{required:!1,tsType:{name:`union`,raw:`"fin" | "kip" | "lyceum" | "mfk" | string`,elements:[{name:`literal`,value:`"fin"`},{name:`literal`,value:`"kip"`},{name:`literal`,value:`"lyceum"`},{name:`literal`,value:`"mfk"`},{name:`string`}]},description:``},scheduleGroupName:{required:!1,tsType:{name:`string`},description:``},setChooseLesson:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(lesson: GroupedLesson) => void`,signature:{arguments:[{type:{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,elements:[{name:`Omit`,elements:[{name:`Lesson`},{name:`union`,raw:`"kind_of_work" | "lesson_id"`,elements:[{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_id"`}]}],raw:`Omit<Lesson, "kind_of_work" | "lesson_id">`},{name:`signature`,type:`object`,raw:`{
  source?: "xlsx";
  lesson_ids: string[];
  kind_of_work: TypesOfPair[];
  variants: GroupedLessonVariant[];
}`,signature:{properties:[{key:`source`,value:{name:`literal`,value:`"xlsx"`,required:!1}},{key:`lesson_ids`,value:{name:`Array`,elements:[{name:`string`}],raw:`string[]`,required:!0}},{key:`kind_of_work`,value:{name:`Array`,elements:[{name:`TypesOfPair`}],raw:`TypesOfPair[]`,required:!0}},{key:`variants`,value:{name:`Array`,elements:[{name:`Pick`,elements:[{name:`Lesson`},{name:`union`,raw:`| "lesson_id"
| "lecturer"
| "lecturer_full_name"
| "lecturerFullName"
| "lecturer_email"
| "group"
| "auditorium"
| "building"
| "url1"
| "url2"
| "is_cancelled"
| "kind_of_work"
| "lesson_num"`,elements:[{name:`literal`,value:`"lesson_id"`},{name:`literal`,value:`"lecturer"`},{name:`literal`,value:`"lecturer_full_name"`},{name:`literal`,value:`"lecturerFullName"`},{name:`literal`,value:`"lecturer_email"`},{name:`literal`,value:`"group"`},{name:`literal`,value:`"auditorium"`},{name:`literal`,value:`"building"`},{name:`literal`,value:`"url1"`},{name:`literal`,value:`"url2"`},{name:`literal`,value:`"is_cancelled"`},{name:`literal`,value:`"kind_of_work"`},{name:`literal`,value:`"lesson_num"`}]}],raw:`Pick<
  Lesson,
  | "lesson_id"
  | "lecturer"
  | "lecturer_full_name"
  | "lecturerFullName"
  | "lecturer_email"
  | "group"
  | "auditorium"
  | "building"
  | "url1"
  | "url2"
  | "is_cancelled"
  | "kind_of_work"
  | "lesson_num"
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},name:`lesson`}],return:{name:`void`}}},description:``},setOpenLessonInformationClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(isOpen: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`isOpen`}],return:{name:`void`}}},description:``}}};export{D as t};