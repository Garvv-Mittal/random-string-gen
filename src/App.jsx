import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Generator from './pages/Generator';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Generator />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;
