import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {
  applyDocumentLocale,
  buildLocalizedPath,
  CanonicalView,
  loadLocaleMessages,
  parseLocalizedRoute,
  SupportedLang,
} from './i18n';

async function bootstrap() {
  const parsed = parseLocalizedRoute(window.location.pathname);
  const view = parsed.view as CanonicalView;
  const lang = parsed.lang as SupportedLang;

  if (parsed.wasEnPrefix) {
    window.history.replaceState({}, '', buildLocalizedPath(view, 'en'));
  }

  applyDocumentLocale(lang);
  const initialMessages = await loadLocaleMessages(lang);

  createRoot(document.getElementById('root')!).render(
    <App
      initialView={view}
      initialLang={lang}
      initialMessages={initialMessages}
    />
  );
}

bootstrap();
