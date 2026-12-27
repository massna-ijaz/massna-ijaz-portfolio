import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import LibraryPage from './LibraryPage.jsx';

// "library" is the name of a library in the address of its page. Without one this is the home page.
export const render = (library) => renderToString(<StrictMode>{library ? <LibraryPage id={library} /> : <App />}</StrictMode>);
