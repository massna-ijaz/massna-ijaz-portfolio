const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">{children}</svg>
);
export const Moon = () => <Icon><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></Icon>;
export const Sun = () => <Icon><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400" /></Icon>;
export const Pause = () => <Icon><path d="M8.500 5v14M15.500 5v14" /></Icon>;
export const Play = () => <Icon><path d="M7.500 5l11 7-11 7Z" /></Icon>;
export const Cross = () => <Icon><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const Search = () => <Icon><circle cx="10.5" cy="10.5" r="6.2" /><path d="M15.2 15.2L20.500 20.500" /></Icon>;
export const Chevron = () => <Icon><path d="M5.500 9l6.500 6.500L18.500 9" /></Icon>;
