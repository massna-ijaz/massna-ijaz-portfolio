import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import LibraryPage from './LibraryPage.jsx';
import './styles/base.css';
import './styles/hero.css';
import './styles/research.css';
import './styles/sections.css';
import './styles/library.css';

const root = document.getElementById('root'), app = <StrictMode><LibraryPage id={location.pathname.split('/')[1]} /></StrictMode>;

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
