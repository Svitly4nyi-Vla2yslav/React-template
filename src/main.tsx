import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// import { ThemeProvider } from 'styled-components';
import { GlobalStyle } from './GlobalStyle.ts';
import { App} from './App.tsx';
import { Global } from '@emotion/react';
import React from 'react';
import './i18n';
import 'modern-normalize/modern-normalize.css';
import { LanguageProvider } from './components/LanguageSwitcher/LanguageContext';

// Створює єдиний React-root, підключає глобальні стилі й BrowserRouter із кореневим basename,
// а LanguageProvider надає вибрану локаль усьому дереву шаблону.
// StrictMode у development може повторно викликати lifecycle/effect-перевірки; production-рендер від цього не дублюється.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Global styles={GlobalStyle} />
    <BrowserRouter basename="/">
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
