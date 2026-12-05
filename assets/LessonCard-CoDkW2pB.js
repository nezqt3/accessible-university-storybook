import{t as e}from"./useTranslation-DTjveCaD.js";import{A as t,t as n,x as r}from"./iframe-UmJssgno.js";import{r as i}from"./Schedule-ZdJy3SJg.js";import{t as a}from"./map-pin-zpXLeU1S.js";import{t as o}from"./users-BQkcVC2t.js";import{n as s,r as c,t as l}from"./lessonWebinarLinks-el7C-mOA.js";import{s as u,t as d}from"./motion-CRZH9WoR.js";import{t as f}from"./Pressable-DDBrNO-L.js";import{n as p,t as m}from"./use-reduced-motion-FUhoBjip.js";import{n as h}from"./Typography-CsIjcA6y.js";import{t as g}from"./useApiText-BAeQSkjX.js";import{n as _}from"./lessonTime-BCdjbhVE.js";import{t as v}from"./lessonLecturers-CQd9MB92.js";import{t as y}from"./normalize-Ciq-7kTl.js";import{n as b,t as x}from"./AuditoriumMapLink-DJsXOgsa.js";import{t as S}from"./TeacherContact-BwhHtWCg.js";var C=t(),w=n();function T({children:e,showSeparator:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(!1);return(0,C.useLayoutEffect)(()=>{let e=n.current,r=e?.parentElement;if(!e||!r)return;if(!t){i(!1);return}let a=!0,o=()=>{let t=e.dataset.stacked;delete e.dataset.stacked;let n=e.previousElementSibling,r=e.getBoundingClientRect(),a=n?.getBoundingClientRect(),o=!!(a&&Math.abs(r.top+r.height/2-(a.top+a.height/2))>1);t&&(e.dataset.stacked=t),i(e=>e===o?e:o)};o();let s=typeof ResizeObserver>`u`?null:new ResizeObserver(o);return s?.observe(r),s?.observe(e),document.fonts?.ready.then(()=>{a&&o()}),()=>{a=!1,s?.disconnect()}},[t]),(0,w.jsxs)(`div`,{ref:n,className:`schedule-lesson-card__teacher-segment ${t?`schedule-lesson-card__teacher-segment--separated`:``}`,"data-stacked":r?`true`:void 0,children:[t?(0,w.jsx)(`span`,{className:`schedule-lesson-card__teacher-separator`,"aria-hidden":`true`,children:`•`}):null,e]})}T.__docgenInfo={description:``,methods:[],displayName:`LessonCardTeacherSegment`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:``},showSeparator:{required:!0,tsType:{name:`boolean`},description:``}}};function E(e,t){let n=Array.isArray(e)?e:[e];return Array.from(new Set(n.map(e=>y(e,t)).filter(Boolean)))}function D(e,t){let n=(0,C.useMemo)(()=>Array.from(new Set([e.lecturer,...e.variants.map(e=>e.lecturer)].map(t=>v(t,e.source)).filter(Boolean))),[e]),r=(0,C.useMemo)(()=>Array.from(new Set([e.group,...e.variants.map(e=>e.group)].map(e=>e?.trim()).filter(Boolean))),[e]),a=(0,C.useMemo)(()=>Array.from(new Set([e,...e.variants].map(e=>[e.auditorium,e.building].filter(Boolean).join(` • `)).filter(Boolean))),[e]),o=t===i.PERSON,s=t===i.AUDITORIUM,c=s?r:a,l=o?r:n;return{isTeacherSchedule:o,isAuditoriumSchedule:s,primaryValue:c.length===1?c[0]:``,secondaryValue:o?r.join(`, `):l.length===1?l[0]:``}}const O=(0,C.memo)(function({lesson:t,notice:n,scheduleType:i,studyPlace:y,scheduleGroupName:O,setChooseLesson:k,setOpenLessonInformationClose:A}){let{t:j,i18n:M}=e(`schedule`),N=r(M.resolvedLanguage??M.language),P=g(s({...t,scheduleGroupName:O,studyPlace:y})),F=m(),I=(0,C.useRef)(null),L=(0,C.useRef)(null),R=(0,C.useRef)(!1),z=(0,C.useRef)(null),B=E(t.kind_of_work,N),V=t.variants.length>1,H=(0,C.useMemo)(()=>l(t),[t]),{isTeacherSchedule:U,isAuditoriumSchedule:W,primaryValue:G,secondaryValue:K}=D(t,i);(0,C.useEffect)(()=>()=>window.clearTimeout(z.current??void 0),[]);let q=(0,C.useCallback)(e=>{I.current={x:e.clientX,y:e.clientY},L.current=e.pointerType,R.current=!1},[]),J=(0,C.useCallback)(e=>{let t=I.current;if(!t)return;let n=Math.abs(e.clientX-t.x),r=Math.abs(e.clientY-t.y);(n>8||r>8)&&(R.current=!0)},[]),Y=(0,C.useCallback)(e=>{if(R.current){e.preventDefault(),R.current=!1,I.current=null,L.current=null;return}z.current&&window.clearTimeout(z.current);let n=()=>{A(!0),k(t),I.current=null,L.current=null,z.current=null};if(L.current!==`touch`){n();return}z.current=window.setTimeout(n,45)},[t,k,A]);return(0,w.jsxs)(p.div,{initial:!1,whileTap:F?void 0:{scale:d.pressScale},transition:u.Responsive,onClick:Y,onPointerDown:q,onPointerMove:J,onPointerCancel:()=>{I.current=null,L.current=null,R.current=!1},className:`schedule-lesson-card
      ${t.isNow?`current`:``}
      ${t.is_cancelled?`cancelled`:``}`,children:[(0,w.jsx)(f,{className:`schedule-lesson-card__open`,"aria-label":`${P}, ${_(t,y)}`}),(0,w.jsxs)(`div`,{className:`schedule-lesson-card__header`,children:[(0,w.jsxs)(`div`,{className:`schedule-lesson-card__time-block`,children:[t.lesson_num?(0,w.jsx)(`span`,{className:`schedule-chip schedule-chip--number`,children:t.lesson_num}):null,(0,w.jsx)(`span`,{className:`schedule-lesson-card__time`,children:_(t,y)})]}),(0,w.jsxs)(`div`,{className:`schedule-lesson-card__tags`,children:[B.map(e=>(0,w.jsx)(`span`,{className:`schedule-chip schedule-chip--kind`,children:e},e)),t.is_cancelled&&(0,w.jsx)(`span`,{className:`schedule-chip schedule-chip--cancelled`,children:j(`lesson.cancelled`)})]})]}),(0,w.jsxs)(`div`,{className:`schedule-lesson-card__body`,children:[(0,w.jsx)(`h3`,{className:`schedule-lesson-card__title`,children:P}),n?(0,w.jsx)(h,{size:`caption`,tone:`soft`,children:n}):null,G||K?(0,w.jsxs)(`div`,{className:`schedule-lesson-card__location`,children:[(0,w.jsx)(`span`,{className:`schedule-lesson-card__location-icon`,children:W||!G?(0,w.jsx)(o,{size:15}):(0,w.jsx)(a,{size:15})}),(0,w.jsxs)(w.Fragment,{children:[G?W?(0,w.jsx)(`span`,{className:`schedule-lesson-card__value`,children:G}):b(t.building)?(0,w.jsxs)(x,{room:t.auditorium,className:`schedule-auditorium-map-link`,children:[(0,w.jsx)(`span`,{className:`auditorium`,children:t.auditorium}),(0,w.jsx)(`span`,{className:`schedule-auditorium-map-link__hint`,children:j(`common.onMap`)})]}):(0,w.jsx)(`span`,{className:`auditorium`,children:t.auditorium}):null,K?(0,w.jsx)(T,{showSeparator:!!G,children:(0,w.jsx)(`div`,{className:`schedule-lesson-card__row ${U?``:`schedule-lesson-card__teacher-row`}`,children:U?(0,w.jsx)(`span`,{className:`schedule-lesson-card__value`,children:K}):(0,w.jsx)(S,{name:K,email:t.lecturer_email})})}):null]})]}):null,V&&(0,w.jsx)(`div`,{className:`schedule-lesson-card__subgroups-list`,children:t.variants.map((e,n)=>(0,w.jsxs)(`div`,{className:`schedule-card-row ${e.is_cancelled?`cancelled`:``}`,children:[e.is_cancelled&&(0,w.jsx)(`div`,{className:`schedule-sublesson-card__header`,children:(0,w.jsx)(`span`,{className:`schedule-sublesson-card__cancelled`,children:j(`lesson.cancelled`)})}),(0,w.jsxs)(`div`,{className:`schedule-sublesson-card__location`,children:[(0,w.jsx)(`span`,{className:`schedule-sublesson-card__icon`,children:W?(0,w.jsx)(o,{size:14}):(0,w.jsx)(a,{size:14})}),W?(0,w.jsx)(`span`,{className:`schedule-sublesson-card__value`,children:e.group}):b(e.building)?(0,w.jsxs)(x,{room:e.auditorium,className:`schedule-auditorium-map-link`,children:[(0,w.jsx)(`span`,{className:`auditorium`,children:e.auditorium}),(0,w.jsx)(`span`,{className:`schedule-auditorium-map-link__hint`,children:j(`common.onMap`)})]}):(0,w.jsx)(`span`,{className:`auditorium`,children:e.auditorium})]}),(0,w.jsx)(T,{showSeparator:!!(W?e.group:e.auditorium),children:(0,w.jsx)(`div`,{className:`schedule-sublesson-card__row ${U?``:`schedule-lesson-card__teacher-row`}`,children:U?(0,w.jsx)(`span`,{className:`schedule-sublesson-card__value`,children:e.group}):(0,w.jsx)(S,{name:v(e.lecturer,t.source),email:e.lecturer_email})})})]},`${e.lesson_id}-${n}`))}),(0,w.jsx)(c,{links:H,compact:!0})]})]})});O.displayName=`LessonCard`,O.__docgenInfo={description:``,methods:[],displayName:`LessonCard`,props:{notice:{required:!1,tsType:{name:`string`},description:``},lesson:{required:!0,tsType:{name:`intersection`,raw:`GroupedLesson & { isNow: boolean }`,elements:[{name:`intersection`,raw:`Omit<Lesson, "kind_of_work" | "lesson_id"> & {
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
>`}],raw:`GroupedLessonVariant[]`,required:!0}}]}}]},name:`lesson`}],return:{name:`void`}}},description:``},setOpenLessonInformationClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(isOpen: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`isOpen`}],return:{name:`void`}}},description:``}}};export{O as t};