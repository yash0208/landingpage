export const fontFamily = {
  sans: 'var(--font-sans), "SF Pro Display", system-ui, sans-serif',
} as const;

export const typography = {
  displayXl: {
    fontSize: '48px',
    fontWeight: 300,
    lineHeight: '55.2px',
    letterSpacing: '-0.96px',
  },
  headingLg: {
    fontSize: '32px',
    fontWeight: 300,
    lineHeight: '35.2px',
    letterSpacing: '-0.64px',
  },
  headingMd: {
    fontSize: '26px',
    fontWeight: 400,
    lineHeight: '29.9px',
    letterSpacing: '-0.78px',
  },
  headingSm: {
    fontSize: '24px',
    fontWeight: 400,
    lineHeight: '24px',
    letterSpacing: 'normal',
  },
  bodyLg: {
    fontSize: '16px',
    fontWeight: 400,
    lineHeight: 'normal',
    letterSpacing: 'normal',
  },
  bodyMd: {
    fontSize: '14px',
    fontWeight: 300,
    lineHeight: 'normal',
    letterSpacing: '-0.42px',
  },
  bodySm: {
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '14px',
    letterSpacing: 'normal',
  },
  captionLg: {
    fontSize: '10px',
    fontWeight: 400,
    lineHeight: '11.5px',
    letterSpacing: '0.1px',
  },
} as const;

export const typographyClasses = {
  displayXl: 'text-[48px] font-light leading-[55.2px] tracking-[-0.96px]',
  headingLg: 'text-[32px] font-light leading-[35.2px] tracking-[-0.64px]',
  headingMd: 'text-[26px] font-normal leading-[29.9px] tracking-[-0.78px]',
  headingSm: 'text-2xl font-normal leading-6',
  bodyLg: 'text-base font-normal',
  bodyMd: 'text-sm font-light tracking-[-0.42px]',
  bodySm: 'text-sm font-normal leading-[14px]',
  captionLg: 'text-[10px] font-normal leading-[11.5px] tracking-[0.1px] uppercase',
} as const;
