import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/hero.css';
import './styles/research.css';
import './styles/sections.css';

const root = document.getElementById('root'), app = <StrictMode><App /></StrictMode>;

// The built page already holds the finished HTML, so React only has to wake it up.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
