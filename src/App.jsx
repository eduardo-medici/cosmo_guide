import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Details from './pages/Details';
import Simulator from './pages/Simulator';
import NotFound from './pages/NotFound';
import AudioController from './components/AudioController';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/astro/:id" element={<Details />} />
        <Route path="/simulador" element={<Simulator />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <AudioController />
    </BrowserRouter>
  );
}