import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './componets/home/hero';
import About from './componets/pages/about';
import ResultsPage from './componets/pages/results';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/results/positive" element={<ResultsPage filter="POSITIVE" />} />
        <Route path="/results/negative" element={<ResultsPage filter="NEGATIVE" />} />
        <Route path="/results/neutral" element={<ResultsPage filter="NEUTRAL" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
