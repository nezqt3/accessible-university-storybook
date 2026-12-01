import"./useTranslation-CNMXC5h_.js";import"./react-dom-CRav_-zZ.js";import"./createLucideIcon-C1gk6-9G.js";import"./external-link-Crzm6oDc.js";import"./globe-SkOuuvVT.js";import{t as e}from"./InformationPomoshnik-DK_MlDlQ.js";import"./message-circle-DeyIPRPt.js";import"./send-DQynM7wf.js";import"./users-CWk0cLsK.js";import"./x-CFnRVEe2.js";import"./motion-CUAkxiV4.js";import"./InlineSpinner-ChJfBOt0.js";import"./InlineSpinner-DZ2BVKhf.js";import"./IconButton-ByphKmsc.js";import"./IconButton-dOmNmDyf.js";import"./ModalCloseContext-rJsg05Ii.js";import"./CloseButton-BKRT3gfU.js";import"./CloseButton-CgBuquwl.js";import"./Pressable-T-CG4Vti.js";import"./Pressable-GJ5pmu3j.js";import"./use-reduced-motion-BKsSq6mL.js";import"./ModalOverlay-B9qhsB2f.js";import"./LoaderTransitionContext-DPOcY9bO.js";import"./Typography-DA7JywAd.js";import"./Typography-C0F16iO1.js";import"./Modal-DvIKePVY.js";import"./ModalHeader-DeN_9_J-.js";import"./ModalHeader-DQ_FlQd8.js";import"./ListRow-DPk_ZqGF.js";import"./ListRow-CSU0dj2i.js";import"./projectLinks-BBNHz3Ld.js";var{expect:t,waitFor:n,within:r}=__STORYBOOK_MODULE_TEST__,i={sectionTitles:{subscriptions:`Подписки на расписание`,contact:`Связь с командой сервиса`,official:`Официальные университетские ресурсы`},resources:{telegram:{title:`Telegram для расписания`,description:`Бот для расписания и уведомлений об изменениях`},max:{title:`MAX для расписания`,description:`Бот для расписания и уведомлений об изменениях`},support:{title:`Техническая поддержка сервиса`,description:`Сообщить об ошибке или предложить улучшение`},community:{title:`ИТ-Сообщество университета`,description:`Канал профессионального сообщества`},official:{title:`Финансовый университет при Правительстве Российской Федерации`,description:`Официальный источник расписания занятий`}}},a={title:`Screens/About`,component:e,parameters:{layout:`fullscreen`},args:{isOpen:!0,onClose:()=>{}}};const o={},s={parameters:{viewport:{defaultViewport:`smallMobile`}}},c={parameters:{viewport:{defaultViewport:`mobile`}}},l={args:{copy:i},parameters:{viewport:{defaultViewport:`smallMobile`}},globals:{textScale:`large`}},u={globals:{theme:`dark`}},d={globals:{theme:`light`}},f={globals:{theme:`dark`,palette:`pink`}},p={play:async({canvasElement:e})=>{let i=await r(e.ownerDocument.body).findByRole(`link`,{name:/telegram/i});i.focus(),await n(()=>t(i).toHaveFocus())}},m={args:{reducedMotion:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "smallMobile"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    viewport: {
      defaultViewport: "mobile"
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    copy: longTranslatedCopy
  },
  parameters: {
    viewport: {
      defaultViewport: "smallMobile"
    }
  },
  globals: {
    textScale: "large"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: "dark"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: "light"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: "dark",
    palette: "pink"
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    const telegramLink = await body.findByRole("link", {
      name: /telegram/i
    });
    telegramLink.focus();
    await waitFor(() => expect(telegramLink).toHaveFocus());
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    reducedMotion: true
  }
}`,...m.parameters?.docs?.source}}};const h=[`Default`,`SmallMobile320`,`StandardMobile390`,`LongTranslatedLabels`,`DarkMode`,`LightMode`,`PinkAccents`,`KeyboardFocus`,`ReducedMotion`];export{u as DarkMode,o as Default,p as KeyboardFocus,d as LightMode,l as LongTranslatedLabels,f as PinkAccents,m as ReducedMotion,s as SmallMobile320,c as StandardMobile390,h as __namedExportsOrder,a as default};