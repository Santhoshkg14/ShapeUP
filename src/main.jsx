import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router-dom';
import './index.css';
import { AppProvider } from './context/AppContext.jsx';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import Fitness from './pages/Fitness.jsx';
import Tools from './pages/Tools.jsx';
import Nutrition from './pages/Nutrition.jsx';
import Transform from './pages/Transform.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Login from './pages/Login.jsx';
import { Privacy, Terms } from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

// Vite sets BASE_URL automatically from vite.config.js ('/' in dev, '/ShapeUP/' in prod)
const basename = import.meta.env.BASE_URL;

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="fitness" element={<Fitness />} />
      <Route path="tools" element={<Tools />} />
      <Route path="nutrition" element={<Nutrition />} />
      <Route path="transform" element={<Transform />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="login" element={<Login />} />
      <Route path="privacy" element={<Privacy />} />
      <Route path="terms" element={<Terms />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  ),
  { basename }
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </React.StrictMode>
);
