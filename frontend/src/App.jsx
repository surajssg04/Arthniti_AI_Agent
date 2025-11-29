import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Score from './pages/Score';
import Loan from './pages/Loan';
import Help from './pages/Help';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/home" element={<Home />} />
      <Route path="/score" element={<Score />} />
      <Route path="/loan" element={<Loan />} />
      <Route path="/help" element={<Help />} />
    </Routes>
  );
}

export default App;