import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from './pages/Homepage'
import ContentPage from './pages/ContentPage'
import FrontOffice from './components/layouts/FrontOffice'
import ChristmasLay from './components/layouts/ChristmasLay';
import ErrorPage from './pages/ErrorPage'
import CoursesList from './pages/CoursesList'
import CourseDetail from './pages/CourseDetail'
import ChristmasNames from './pages/ChristmasList/ChristmasNames';
import DetalhesPrenda from './pages/ChristmasList/DetalhesPrenda';




const routes = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: '/', element: <Homepage /> },
      { path: '/content', element: <ContentPage /> },
      { path: '/courses', element: <CoursesList /> },
      { path: '/course-detail/:name', element: <CourseDetail /> },
    ]
  },
  {
    path: '/christmas',
    element: <ChristmasLay/>,
    children: [
      { path: '/christmas', element: <ChristmasNames /> },      
      { path: '/christmas/ch-details/:id', element: <DetalhesPrenda /> }
    ]
  },
])

function App() {


  return <RouterProvider router={routes} />


}

export default App
