/** 内部组件透传清单。 */
export const internals = {
  dropdown: {
    component: 'UDropdown',
    events: ['update:open'],
    slots: [],
    protectedProps: [
      'open',
      'manual',
      'block',
      'matchWidth',
      'contentRole',
      'ariaMultiselectable',
      'panelId',
      'placement',
    ],
    protectedSlots: ['default', 'content'],
  },
} as const;
