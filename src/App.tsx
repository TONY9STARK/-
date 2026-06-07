import {lazy, Suspense} from 'react';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import {LanguageProvider} from './context/LanguageContext';
import {AuthProvider} from './context/AuthContext';
import Layout from './components/Layout';

// Lazily load multi-page routes for performance
const Home = lazy(() => import('./pages/Home'));
const Library = lazy(() => import('./pages/Library'));
const PromptDetail = lazy(() => import('./pages/PromptDetail'));
const CategoryDetail = lazy(() => import('./pages/CategoryDetail'));
const IQTest = lazy(() => import('./pages/IQTest'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Profile = lazy(() => import('./pages/Profile'));

// On-brand Neo-Brutalist fallback component
function LoadingFallback() {
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[350px] text-center">
      <div className="brutal-card-static bg-accent py-4 px-6 flex items-center gap-3 animate-bounce">
        <div className="w-5 h-5 border-3 border-ink rounded-full border-t-transparent animate-spin shrink-0" />
        <span className="font-mono text-xs font-black uppercase tracking-widest text-ink">
          FETCHING BLUEPRINTS SECURELY...
        </span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Layout />}>
              {/* Main Index */}
              <Route index element={<Home />} />
              
              {/* Curated Prompt Library */}
              <Route path="prompts" element={<Library />} />
              <Route path="prompt/:slug" element={<PromptDetail />} />
              <Route path="category/:slug" element={<CategoryDetail />} />
              
              {/* Entertainment IQ Test Panel (Handles state and sub-result layouts resiliently) */}
              <Route path="iq-test" element={<IQTest />} />
              <Route path="iq-test/result" element={<IQTest />} />
              
              {/* Editorial Tutorials & Blog Guides */}
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogDetail />} />
              
              {/* Profile / Saved Prompts Dashboard */}
              <Route path="profile" element={<Profile />} />

              {/* AdSense Standard Legal Mandates */}
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              
              {/* Wildcard Fallback redirection */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
