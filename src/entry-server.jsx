import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import ExtensionPage from './ExtensionPage.jsx';
import LibraryPage from './LibraryPage.jsx';

// "page" is the address of a page, such as the name of a library. Without one this is the home page.
export const render = (page) => renderToString(<StrictMode>{page === 'ferry/extension' ? <ExtensionPage /> : page ? <LibraryPage id={page} /> : <App />}</StrictMode>);
