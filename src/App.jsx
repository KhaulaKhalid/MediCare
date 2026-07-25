import React from 'react'
import PatientDashboard from './Pages/PatientDashboard'
import Home from './Pages/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AuthContextWrapper from '../context/AuthContext'
import PhysioDashboard from './Pages/PhysioDashboard';
import ServicesPage from './Pages/ServicesPage';
import BookAppointment from "./pages/BookAppointment";
import About from "./Pages/About";
import Contact from './Pages/Contact';


const App = () => {
      
  const router = createBrowserRouter ([
     {
      path: '/',
      element: <Home></Home>
     },
     {
      path: '/about',
      element: <About></About>
     },
     {
      path: '/services',
      element: <ServicesPage></ServicesPage>
     },
     {
      path: '/contact',
      element: <Contact></Contact>
     },
     {
      path: '/book-appointment',
      element: <BookAppointment></BookAppointment>
     },
     {
      path: '/login',
      element: <Login></Login>
     },
     {
      path: '/register',
      element: <Register></Register>
     },
     {
      path: '/Patientdashboard',
      element: <PatientDashboard></PatientDashboard>
     },
     {
      path: '/Physiodashboard',
      element: <PhysioDashboard></PhysioDashboard>
     }

  ])

  return (
    <AuthContextWrapper>
      <RouterProvider  router={router} />
    </AuthContextWrapper>
  )
}

export default App;