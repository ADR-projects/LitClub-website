import { Link, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Magazine from './components/Magazine';
import Featured from './components/Featured';
import Events from './components/Events';
import Links from './components/Links';
import Footer from './components/Footer';
import Showcase from './components/Showcase';
import Announcements from './components/Announcements';
import People from './components/People';
import './index.css';

// Wrapper for secondary pages reachable from book cards
function SubPageLayout({ children }) {
  return (
    <div className="min-h-screen bg-primary text-subtext flex flex-col">
      <header className="sticky top-0 z-20 border-b border-ternary bg-statusbars/95 backdrop-blur-md px-4 py-3.5 sm:px-6 sm:py-5 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded border border-ternary/80 bg-primary/50 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm md:text-base uppercase tracking-wider text-textcolor hover:bg-ternary/60 hover:text-[#f5ebd6] transition-colors shrink-0"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Shelf</span>
          </Link>
          <span className="font-serif text-base sm:text-xl md:text-2xl text-textcolor truncate">
            Literary Club - GNIT
          </span>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-16">{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/magazine" element={<SubPageLayout><Magazine /></SubPageLayout>} />
      <Route path="/featured" element={<SubPageLayout><Featured /></SubPageLayout>} />
      <Route path="/showcase" element={<SubPageLayout><Showcase /></SubPageLayout>} />
      <Route path="/announcements" element={<SubPageLayout><Announcements /></SubPageLayout>} />
      <Route path="/people" element={<SubPageLayout><People /></SubPageLayout>} />
      <Route path="/events" element={<SubPageLayout><Events /></SubPageLayout>} />
      <Route path="/links" element={<SubPageLayout><Links /></SubPageLayout>} />
    </Routes>
  );
}

export default App;
