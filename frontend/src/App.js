import './App.css';
import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddUser from './pages/Admin/AddUser';
import EditUser from './pages/Admin/EditUser';
import Divisi from './pages/Admin/Spesialist';
import AddSpesialist from './pages/Admin/AddSpesialist';
import EditDivisi from './pages/Admin/EditSpesialist';
import RegisterUser from './components/User/RegisterUser';
import MenuUser from './pages/User/MenuUser';
import KonsultasiChat from './components/User/KonsultasiChat';
import Spesialist from './pages/Admin/Spesialist';
import Dokter from './pages/Admin/Dokter';
import AddDokter from './pages/Admin/AddDokter';
import EditSpesialist from './pages/Admin/EditSpesialist';
import EditDokter from './pages/Admin/EditDokter';
import ChatKonsultasi from './components/Dokter/ChatKonsultasi';
import Chat from './pages/Dokter/Chat';
import KonsultasiUser from './pages/User/KonsultasiUser';
import EditProfile from './pages/User/EditProfile';
import FormEditProfileDokter from './components/Dokter/FormEditProfileDokter';
import FormEditProfileAdmin from './components/Admin/FormEditProfileAdmin';
const Login = React.lazy(() => import('./components/Admin/Login'));
const Dashboard = React.lazy(() => import('./pages/Admin/Dashboard'));
const User = React.lazy(() => import('./pages/Admin/User'));

function App() {
  useEffect(() => {
    const snapScript = "https://app.sandbox.midtrans.com/snap/snap.js";
    const clientKey = process.env.REACT_APP_MIDTRANSCLIENT;

    const script = document.createElement("script");
    script.src = snapScript;
    script.setAttribute('data-client-key', clientKey);
    script.async = true;

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    }
  }, [])
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Login />
            </Suspense>
          }
        />
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Dashboard />
            </Suspense>
          }
        />
        <Route
          path="/pasien"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <User />
            </Suspense>
          }
        />
        <Route
          path="/users/add"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <AddUser />
            </Suspense>
          }
        />
        <Route
          path="/users/edit/:id"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EditUser />
            </Suspense>
          }
        />
        <Route
          path="/dokter"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Dokter />
            </Suspense>
          }
        />
        <Route
          path="/dokter/add"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <AddDokter />
            </Suspense>
          }
        />
        <Route
          path="/dokter/edit/:id"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EditDokter />
            </Suspense>
          }
        />
        <Route
          path="/spesialist"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Spesialist />
            </Suspense>
          }
        />
        <Route
          path="/spesialist/add"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <AddSpesialist />
            </Suspense>
          }
        />
        <Route
          path="/spesialist/edit/:id"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EditSpesialist />
            </Suspense>
          }
        />
        <Route
          path="/register"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <RegisterUser />
            </Suspense>
          }
        />
        <Route
          path="/menu-utama"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <MenuUser />
            </Suspense>
          }
        />
        <Route
          path="/chat/dokter/:dokterId"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <KonsultasiUser />
            </Suspense>
          }
        />
        <Route
          path="/dokter/chat"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Chat />
            </Suspense>
          }
        />
        <Route
          path="/edit/:userId"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EditProfile />
            </Suspense>
          }
        />
        <Route
          path="/edit/dokter/:dokterId"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <FormEditProfileDokter />
            </Suspense>
          }
        />
        <Route
          path="/edit/admin/:adminId"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <FormEditProfileAdmin />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
