import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {
  applyDocumentLocale,
  buildBlogArticlePath,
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
  const blogSlug = parsed.blogSlug ?? null;

  if (parsed.wasEnPrefix) {
    const cleanPath =
      view === 'blog' && blogSlug
        ? buildBlogArticlePath(blogSlug, 'en')
        : buildLocalizedPath(view, 'en');
    window.history.replaceState({}, '', cleanPath);
  }

  applyDocumentLocale(lang);
  const initialMessages = await loadLocaleMessages(lang);

  createRoot(document.getElementById('root')!).render(
    <App
      initialView={view}
      initialLang={lang}
      initialBlogSlug={blogSlug}
      initialMessages={initialMessages}
    />
  );
}

bootstrap();
