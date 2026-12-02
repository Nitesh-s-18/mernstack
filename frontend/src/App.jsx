import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/login'
import Register from './pages/register'
import Task from './pages/task'
import Project from './pages/project'
import Calender from './pages/calender'
import Clients from './pages/clients'
import Dashboard from './pages/dashboard'
import Teams from './pages/teams'
import Settings from './pages/settings'
import Adminlayout from './pages/Admin/adminlayout'
import Admindashboard from './pages/Admin/admindashboard'
import Admindetails from './pages/Admin/admindetails'
import Adminsettings from './pages/Admin/adminsettings'
import Details from './pages/Admin/userdetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/project" element={<Project />} />
        <Route path="/task" element={<Task />} />
        <Route path="/calender" element={<Calender />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin" element={<Adminlayout />}>
          <Route path="dashboard" element={<Admindashboard />} />
          <Route path="details" element={<Admindetails />} />
          <Route path="settings" element={<Adminsettings />} />
          <Route path="userdetails" element={<Details />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App