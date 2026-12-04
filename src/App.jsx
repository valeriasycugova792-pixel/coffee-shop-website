import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import MenuPage from './pages/MenuPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import NotFound from './pages/NotFound.jsx';

// Админка подгружается отдельным файлом и только на адресах /admin — посетителям сайта она ничего не весит
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

// Карта страниц сайта: адрес → какая страница открывается
export default function App() {
  return (
    <Routes>
      {/* админка живёт вне общего каркаса сайта (без шапки и подвала) */}
      <Route
        path="admin/*"
        element={
          <Suspense fallback={null}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
