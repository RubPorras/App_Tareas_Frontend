import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Tasks from './pages/Tasks'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Admin from './pages/Admin'
import Register from './pages/Register'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tasks" element={ <ProtectedRoute> <Tasks /> </ProtectedRoute> } />
        <Route path="/admin" element={ <ProtectedRoute requiredRole="Admin"> <Admin /> </ProtectedRoute> } />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Layout>
  )
}

export default App