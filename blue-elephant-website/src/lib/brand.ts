/* The only door into the brand's shared wording. Components import from here, never from the JSON directly,
   and never type shared wording themselves (scripts/check-brand.mjs enforces this). */
import copyJson from '@brand/copy.json';

export const copy = copyJson;
export const brand = copyJson.brand;
export const actions = copyJson.actions;
export const legal = copyJson.legal;
export const siteCopy = copyJson.site;
export const contact = copyJson.contact;
export const promises = copyJson.promises;
export const promiseDetails = copyJson['promise-details'];
export const capability = copyJson.capability;
/** The figures cleared for publication. A figure still waiting on confirmation carries a status other than "ok" and is not shown. */
export const stats = copyJson.capability.stats.filter(({ status }) => status === 'ok');
export const primaryNav = copyJson.navigation.primary;
export const footerNav = copyJson.navigation.footer;

/** The menu wording for a page address, e.g. '/work' -> "Work". Empty if the address is in neither menu. */
export const pageLabel = (href: string) => [...primaryNav, ...footerNav].find((item) => item.href === href)?.label ?? '';

/** 182000 -> "182,000". Format set in brand/copy.json > formats.big-number. */
export const bigNumber = (value: number) => new Intl.NumberFormat('en-GB').format(value);

/** "SHEET {n} / {TITLE}" -> "SHEET 01 / SHOWREEL". */
export const sheetLabel = (n: number, title: string) =>
  copyJson.labels.sheet.replace('{n}', String(n).padStart(2, '0')).replace('{TITLE}', title.toUpperCase());

export const copyrightLine = (year: number) => legal.copyright.replace('{YEAR}', String(year));
