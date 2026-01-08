import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Loading from './components/Loading';

// Lazy Loading (Requisito Item 5)
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const User = lazy(() => import('./pages/User'));     // A rota com parâmetro
const NotFound = lazy(() => import('./pages/NotFound')); // Rota 404

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          
          {/* Requisito Item 6: Parâmetro de URL */}
          <Route path="user/:id" element={<User />} />
          
          {/* Requisito Item 6: Rota Inválida */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App;