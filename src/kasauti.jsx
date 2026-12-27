import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import KasautiPage from './KasautiPage.jsx';
import './styles/base.css';
import './styles/hero.css';
import './styles/research.css';
import './styles/sections.css';
import './styles/kasauti.css';

const root = document.getElementById('root'), app = <StrictMode><KasautiPage /></StrictMode>;

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
