import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { getLegacyRedirects } from '@/content';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { PodcastPage } from '@/pages/PodcastPage';
import { EpisodePage } from '@/pages/EpisodePage';
import { BookPage } from '@/pages/BookPage';
import { EbooksPage } from '@/pages/EbooksPage';
import { BookingPage } from '@/pages/BookingPage';
import { SpeakingRequestPage } from '@/pages/SpeakingRequestPage';
import { CircleStarterPage } from '@/pages/CircleStarterPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

/** Old kit links: /circle-starter/3?t=… keeps its page number and token. */
function RedirectReset() {
  const { page } = useParams();
  return <Navigate to={{ pathname: `/golden-handcuffs-reset/${page}`, search: window.location.search }} replace />;
}

function RedirectEpisode() {
  const { slug } = useParams();
  return <Navigate to={`/podcast/${slug}`} replace />;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="podcast" element={<PodcastPage />} />
          <Route path="podcast/:slug" element={<EpisodePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="book" element={<BookPage />} />
          <Route path="ebooks" element={<EbooksPage />} />
          <Route path="book-a-consultation" element={<BookingPage />} />
          <Route path="book-a-consultation/speaking" element={<SpeakingRequestPage />} />
          <Route path="golden-handcuffs-reset" element={<Navigate to="/golden-handcuffs-reset/1" replace />} />
          <Route path="golden-handcuffs-reset/:page" element={<CircleStarterPage />} />

          {/* The free kit was renamed from the Circle Starter (change list
              line 4); links she has already sent out keep working. */}
          <Route path="circle-starter" element={<Navigate to="/golden-handcuffs-reset/1" replace />} />
          <Route path="circle-starter/:page" element={<RedirectReset />} />

          {/* The Circle page is gone (change list Amendment 3); its offer
              content lives in the homepage's Work With Me section. */}
          <Route path="circle" element={<Navigate to="/#work-with-me" replace />} />

          {/* The Articles page and its quote series are gone (change list
              Amendment 4); anything under /articles goes to the homepage. */}
          <Route path="articles/*" element={<Navigate to="/" replace />} />
          <Route path="articles" element={<Navigate to="/" replace />} />

          {/* Pages folded into the four main sections */}
          <Route path="stories" element={<Navigate to="/podcast" replace />} />
          <Route path="stories/:slug" element={<RedirectEpisode />} />
          <Route path="newsletter" element={<Navigate to="/about#newsletter" replace />} />
          <Route path="resources" element={<Navigate to="/#work-with-me" replace />} />

          {/* Keep old links working, e.g. the Canva-era /episode01 */}
          {getLegacyRedirects().map(({ from, to }) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
