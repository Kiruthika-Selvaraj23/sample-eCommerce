import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Login from './components/Login';
import About from './components/About';
import Cart from './components/Cart';
import ProductsDetail from './components/ProductsDetail';
import ProtectedRoute from './components/ProtectedRoute';
import NotFound from './components/NotFound';

export default function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/home' element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path='/about' element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path='/itemDetails/:id' element={<ProtectedRoute><ProductsDetail /></ProtectedRoute>} />
        <Route path='*' element={<NotFound/>} />
      </Routes>
    </>
  )
}
