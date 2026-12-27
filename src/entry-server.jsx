import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import KasautiPage from './KasautiPage.jsx';

const pages = { home: App, kasauti: KasautiPage };

export const render = (name) => {
  const Page = pages[name];
  return renderToString(<StrictMode><Page /></StrictMode>);
};
