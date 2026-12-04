import{t as e}from"./useTranslation-CUDOm5rb.js";import{n as t,t as n,y as r}from"./iframe-D7yNJNn8.js";import{t as i}from"./Badge-IrHwfk2m.js";import{t as a}from"./Card-CD88lchh.js";import{n as o,t as s}from"./Typography-BcNvPU-W.js";import{t as c}from"./Inline-Bxg0OCVW.js";import{t as l}from"./useApiText-BtoVoMvL.js";const u={new:`statuses.new`,open:`statuses.open`,opened:`statuses.open`,pending:`statuses.pending`,processing:`statuses.processing`,in_progress:`statuses.processing`,inprogress:`statuses.processing`,work:`statuses.work`,in_work:`statuses.work`,active:`statuses.active`,confirmed:`statuses.confirmed`,approved:`statuses.approved`,ready:`statuses.ready`,completed:`statuses.completed`,complete:`statuses.completed`,closed:`statuses.closed`,closed_successful:`statuses.closedSuccessful`,closed_unsuccessful:`statuses.closedUnsuccessful`,done:`statuses.done`,cancelled:`statuses.cancelled`,canceled:`statuses.cancelled`,rejected:`statuses.rejected`,refused:`statuses.rejected`,expired:`statuses.expired`,paid:`statuses.paid`,unpaid:`statuses.unpaid`,wait:`statuses.waiting`,waiting:`statuses.waiting`,waiting_for_signing:`statuses.waitingForSigning`},d={phone:`fields.phone`,phone_number:`fields.phone`,email:`fields.email`,territory:`fields.address`,department:`fields.faculty`,faculty:`fields.faculty`,form_of_study:`fields.studyForm`,document_type:`fields.documentType`,organization_name:`fields.organization`,delivery_method:`fields.deliveryMethod`,delivery_place:`fields.deliveryPlace`,comment:`fields.comment`,note:`fields.note`,first_name:`fields.firstName`,last_name:`fields.lastName`,middle_name:`fields.middleName`,student_card_number:`fields.studentCardNumber`},f={commercial:`serviceTypes.commercial`,free:`serviceTypes.free`,event:`serviceTypes.event`,event_ticket:`serviceTypes.eventTicket`},p={paid:`paymentStatuses.paid`,unpaid:`paymentStatuses.unpaid`,pending:`paymentStatuses.pending`,canceled:`paymentStatuses.cancelled`,cancelled:`paymentStatuses.cancelled`,refunded:`paymentStatuses.refunded`};function m(e){return e?.trim().toLowerCase().replace(/[\s-]+/g,`_`)??``}function h(e){return e.trim().replace(/[_-]+/g,` `).replace(/\s+/g,` `).replace(/^./,e=>e.toUpperCase())}function g(e,t){if(typeof e==`string`&&e.trim())return e.trim();if(!e||typeof e!=`object`)return null;let n=e;for(let e of t){let t=n[e];if(typeof t==`string`&&t.trim())return t.trim()}return null}function _(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function v(e){return e==null?!1:typeof e==`string`?e.trim().length>0:Array.isArray(e)?e.length>0:!0}function y(e){return e.replace(/\s+/g,` `).trim()}function b(e){return e?.trim()&&y(e.replace(/<br\s*\/?>/gi,`
`).replace(/<\/p>/gi,`
`).replace(/<[^>]*>/g,` `).replace(/&nbsp;/g,` `).replace(/&amp;/g,`&`).replace(/&quot;/g,`"`).replace(/&#39;/g,`'`).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`))||null}function x(e,n=t.getFixedT(null,`profileRequests`)){let r=d[e.trim().toLowerCase()];return r?{label:n(r)}:{label:e.replace(/[_-]+/g,` `).replace(/\s+/g,` `).trim().replace(/^./,e=>e.toUpperCase()),translateLabel:!0}}function S(e,n,r=t.getFixedT(null,`profileRequests`)){let i=n[m(e)];return i?r(i):e}function C(e,n=t.getFixedT(null,`profileRequests`)){if(!v(e))return null;if(typeof e==`boolean`)return n(e?`common.yes`:`common.no`);if(typeof e==`number`)return String(e);if(typeof e==`string`)return y(e);if(Array.isArray(e)){let t=e.map(e=>C(e,n)).filter(e=>!!e);return t.length>0?t.join(`, `):null}return _(e)?g(e,[`title`,`name`,`value`,`label`]):null}function w(e,n,r,i=t.getFixedT(null,`profileRequests`),a){let o=a?a(r):C(r,i);o&&e.push({label:n,value:o})}function T(e){let t=e.ticket?.statuses;if(!Array.isArray(t)||t.length===0)return null;for(let e of t.slice().reverse()){let t=g(e,[`state`,`status`,`name`,`title`]);if(t)return t;if(e&&typeof e==`object`){let t=g(e.ticketState,[`name`,`title`,`state`]);if(t)return t}}return null}function E(e){return T(e)||g(e.ticket?.state,[`title`,`name`,`state`])||g(e.ticket?.stateType,[`title`,`name`,`stateType`])||e.status?.trim()||e.ticket?.status?.trim()||null}function D(e){return e.title?.trim()||M(e)||e.ticket?.title?.trim()||null}function O(e,n=t.getFixedT(null,`profileRequests`)){return D(e)??n(`ticket.titleFallback`,{number:e.id})}function k(e,n=t.getFixedT(null,`profileRequests`)){let r=E(e);if(!r)return{text:n(`ticket.statusFallback`),translate:!1};let i=u[m(r)];return i?{text:n(i),translate:!1}:{text:h(r),translate:!0}}function A(e,n=t.getFixedT(null,`profileRequests`)){return k(e,n).text}function j(e){return e.ticket?.ticketNumber?.trim()||e.ticket?.number?.trim()||e.extId?.trim()||String(e.id)}function M(e){return e.service?.title?.trim()||e.service?.name?.trim()||null}function N(e,n=t.getFixedT(null,`profileRequests`)){return M(e)??n(`ticket.serviceFallback`)}function P(e){let t=E(e);if(!t)return`neutral`;let n=m(t);return new Set([`ready`,`completed`,`complete`,`closed`,`closed_successful`,`done`,`paid`]).has(n)?`done`:new Set([`new`,`open`,`opened`,`pending`,`processing`,`in_progress`,`inprogress`,`work`,`in_work`,`active`,`confirmed`,`approved`,`wait`,`waiting`,`waiting_for_signing`]).has(n)?`progress`:`neutral`}function F(t){let{t:n}=e(`profileRequests`),r=t?k(t,n):null,i=l(t?D(t):null),a=l(t?M(t):null),o=l(r?.translate?r.text:null);return{title:i||(t?O(t,n):``),serviceName:a||(t?N(t,n):``),status:o||r?.text||``}}function I(e,n=r(t.resolvedLanguage??t.language),i=t.getFixedT(null,`profileRequests`)){if(!e)return i(`common.notSpecified`);let a=e<1e10?e*1e3:e,o=new Date(a);return Number.isNaN(o.getTime())?i(`common.notSpecified`):new Intl.DateTimeFormat(n,{day:`2-digit`,month:`long`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(o)}function L(e,n=r(t.resolvedLanguage??t.language)){return e==null?null:new Intl.NumberFormat(n,{style:`currency`,currency:`RUB`,maximumFractionDigits:0}).format(e)}function R(e,n=r(t.resolvedLanguage??t.language)){if(!e)return null;let i=e<1e10?e*1e3:e,a=new Date(i);return Number.isNaN(a.getTime())?null:new Intl.DateTimeFormat(n,{day:`2-digit`,month:`long`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}).format(a)}var z=new Set([`first_name`,`last_name`,`middle_name`,`full_name`,`name`,`фио`,`имя`,`фамилия`,`отчество`,`phone`,`phone_number`,`email`,`student_card_number`]);function B(e,n=r(t.resolvedLanguage??t.language)){return typeof e==`number`?R(e,n):null}function V(e){return typeof e==`number`&&e>0}function H(e){return/^pe-\d+$/i.test(e.trim())||/^\d+$/.test(e.trim())}function U(e){if(typeof e!=`string`)return null;let t=e.trim();return!t||H(t)?null:t}function W(e,n=t.getFixedT(null,`profileRequests`)){if(typeof e!=`string`)return null;let r=f[m(e)];return r?n(r):null}function G(e,n=t.getFixedT(null,`profileRequests`),i=r(t.resolvedLanguage??t.language)){let a=[],o=e.ticket?.serviceType||e.service?.type;w(a,n(`detail.fields.createdAt`),e.createdAt,n,e=>B(e,i)),w(a,n(`detail.fields.requestNumber`),j(e),n);let s=M(e);return a.push({label:n(`detail.fields.service`),value:s??n(`ticket.serviceFallback`),translateValue:s!==null}),w(a,n(`detail.fields.type`),o,n,e=>W(e,n)),w(a,n(`detail.fields.readyAt`),e.readyTime,n,e=>B(e,i)),w(a,n(`detail.fields.closedAt`),e.closedAt,n,e=>B(e,i)),w(a,n(`detail.fields.confirmedAt`),e.confirmedAt,n,e=>B(e,i)),a}function K(e,n=t.getFixedT(null,`profileRequests`),i=r(t.resolvedLanguage??t.language)){let a=[];w(a,n(`detail.fields.paymentRequired`),e.paymentRequired===!0?n(`detail.values.required`):null,n),w(a,n(`detail.fields.freeOfCharge`),e.freeOfCharge===!0?n(`detail.values.free`):null,n),w(a,n(`detail.fields.amount`),V(e.totalPrice)?e.totalPrice:null,n,e=>typeof e==`number`?L(e,i):null),w(a,n(`detail.fields.amountRemaining`),V(e.remainingToPay)?e.remainingToPay:null,n,e=>typeof e==`number`?L(e,i):null);let o=e.paymentStatus?.trim();o&&a.push({label:n(`detail.fields.paymentStatus`),value:S(o,p,n),translateValue:!p[m(o)]});let s=C(e.paymentType,n);return s&&a.push({label:n(`detail.fields.paymentMethod`),value:s,translateValue:!0}),w(a,n(`detail.fields.payer`),e.payer,n,U),a}function q(e,n=t.getFixedT(null,`profileRequests`)){return Array.isArray(e.dynamicFields)?e.dynamicFields.reduce((e,t,r)=>{let i=_(t)?g(t.name,[`name`,`title`,`label`]):null,a=i?x(i,n):{label:n(`detail.fields.field`,{number:r+1})},o=_(t)?t.value??t.values:t,s=C(o,n);return s&&e.push({...a,value:s,translateValue:(typeof o==`string`||Array.isArray(o)||_(o))&&!z.has(m(i))}),e},[]):[]}function J(e){let t=b(e.service?.description);return!t||/^(описание|description)$/i.test(t)?null:t}var Y=n();function X({ticket:e,onClick:t}){let{title:n,serviceName:r,status:l}=F(e),u=P(e);return(0,Y.jsxs)(a,{interactive:!0,className:`service-ticket-card`,onClick:t,children:[(0,Y.jsx)(a.Header,{children:(0,Y.jsx)(i,{tone:u===`done`?`success`:u===`progress`?`warning`:`neutral`,children:l})}),(0,Y.jsxs)(a.Content,{children:[(0,Y.jsx)(s,{level:3,children:n}),(0,Y.jsx)(o,{size:`sm`,tone:`muted`,children:r})]}),(0,Y.jsxs)(c,{gap:`2`,justify:`between`,wrap:!0,children:[(0,Y.jsxs)(o,{as:`span`,size:`caption`,tone:`muted`,children:[`#`,j(e)]}),(0,Y.jsx)(o,{as:`span`,size:`caption`,tone:`muted`,children:I(e.createdAt)})]})]})}X.__docgenInfo={description:``,methods:[],displayName:`ProfileRequestCard`,props:{ticket:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{
  id: number;
  createdAt?: number | null;
  extId?: string | null;
  title?: string | null;
  ticket?: ServiceTicketInnerTicket | null;
  serviceId?: number | null;
  service?: ServiceTicketService | null;
  status?: string | null;
  confirmedAt?: number | null;
  paymentStatus?: string | null;
  paymentType?: string | null;
  payer?: string | null;
  freeOfCharge?: boolean | null;
  comment?: string | null;
  userId?: number | null;
  readyTime?: number | null;
  totalPrice?: number | null;
  expireAt?: number | null;
  dynamicFields?: unknown[] | null;
  metadata?: unknown | null;
  paymentRequired?: boolean | null;
  remainingToPay?: number | null;
  closedAt?: number | null;
  parentId?: number | null;
  customer?: ServiceTicketCustomer | null;
}`,signature:{properties:[{key:`id`,value:{name:`number`,required:!0}},{key:`createdAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`extId`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`ticket`,value:{name:`union`,raw:`ServiceTicketInnerTicket | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  createdAt?: number | null;
  ticketNumber?: string | null;
  number?: string | null;
  title?: string | null;
  status?: string | null;
  state?:
    | string
    | {
        id?: number | null;
        name?: string | null;
        title?: string | null;
        type?: string | null;
      }
    | null;
  stateType?:
    | string
    | {
        id?: number | null;
        name?: string | null;
        title?: string | null;
        comments?: string | null;
      }
    | null;
  statuses?: Array<Record<string, unknown>> | null;
  serviceType?: string | null;
  serviceId?: number | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`createdAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`ticketNumber`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`number`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`state`,value:{name:`union`,raw:`| string
| {
    id?: number | null;
    name?: string | null;
    title?: string | null;
    type?: string | null;
  }
| null`,elements:[{name:`string`},{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  name?: string | null;
  title?: string | null;
  type?: string | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`type`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`stateType`,value:{name:`union`,raw:`| string
| {
    id?: number | null;
    name?: string | null;
    title?: string | null;
    comments?: string | null;
  }
| null`,elements:[{name:`string`},{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  name?: string | null;
  title?: string | null;
  comments?: string | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`comments`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`statuses`,value:{name:`union`,raw:`Array<Record<string, unknown>> | null`,elements:[{name:`Array`,elements:[{name:`Record`,elements:[{name:`string`},{name:`unknown`}],raw:`Record<string, unknown>`}],raw:`Array<Record<string, unknown>>`},{name:`null`}],required:!1}},{key:`serviceType`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`serviceId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`serviceId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`service`,value:{name:`union`,raw:`ServiceTicketService | null`,elements:[{name:`signature`,type:`object`,raw:`{
  id?: number | null;
  name?: string | null;
  title?: string | null;
  type?: string | null;
  description?: string | null;
  images?: string[] | null;
  freeOfCharge?: boolean | null;
  available?: boolean | null;
}`,signature:{properties:[{key:`id`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`title`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`type`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`description`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`images`,value:{name:`union`,raw:`string[] | null`,elements:[{name:`Array`,elements:[{name:`string`}],raw:`string[]`},{name:`null`}],required:!1}},{key:`freeOfCharge`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`available`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}},{key:`status`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`confirmedAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`paymentStatus`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`paymentType`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`payer`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`freeOfCharge`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`comment`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`userId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`readyTime`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`totalPrice`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`expireAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`dynamicFields`,value:{name:`union`,raw:`unknown[] | null`,elements:[{name:`Array`,elements:[{name:`unknown`}],raw:`unknown[]`},{name:`null`}],required:!1}},{key:`metadata`,value:{name:`union`,raw:`unknown | null`,elements:[{name:`unknown`},{name:`null`}],required:!1}},{key:`paymentRequired`,value:{name:`union`,raw:`boolean | null`,elements:[{name:`boolean`},{name:`null`}],required:!1}},{key:`remainingToPay`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`closedAt`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`parentId`,value:{name:`union`,raw:`number | null`,elements:[{name:`number`},{name:`null`}],required:!1}},{key:`customer`,value:{name:`union`,raw:`ServiceTicketCustomer | null`,elements:[{name:`signature`,type:`object`,raw:`{
  name?: string | null;
  phone?: string | null;
  email?: string | null;
}`,signature:{properties:[{key:`name`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`phone`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}},{key:`email`,value:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}],required:!1}}]}},{name:`null`}],required:!1}}]}},description:``},onClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}};export{J as a,N as c,O as d,K as i,A as l,q as n,F as o,G as r,j as s,X as t,P as u};