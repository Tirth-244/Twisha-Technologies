import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Infrastructure } from './pages/Infrastructure';
import { About } from './pages/About';
import { CaseStudies } from './pages/CaseStudies';
import { Contact } from './pages/Contact';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'infrastructure', element: <Infrastructure /> },
      { path: 'about', element: <About /> },
      { path: 'case-studies', element: <CaseStudies /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
