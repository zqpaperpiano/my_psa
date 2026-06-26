import { Routes, Route } from 'react-router-dom';
import TimelinePage from './pages/TimelinePage';
import FeatureDetailPage from './pages/FeatureDetailPage';
import NotesPage from './pages/NotesPage';
import ProcessesPage from './pages/ProcessesPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TimelinePage />} />
      <Route path="/feature/:id" element={<FeatureDetailPage />} />
      <Route path="/notes/:id" element={<NotesPage />} />
      <Route path="/processes" element={<ProcessesPage />} />
    </Routes>
  );
}