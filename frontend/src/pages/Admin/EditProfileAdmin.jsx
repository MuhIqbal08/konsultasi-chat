import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';
import { GetMe, GetMeAdmin, GetMeDokter } from '../../features/authSlice';
import Navbar from '../../components/User/Navbar';
import FormEditProfileDokter from '../../components/Dokter/FormEditProfileDokter';
import FormEditProfileAdmin from '../../components/Admin/FormEditProfileAdmin';

const EditProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isError, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(GetMeAdmin());
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      navigate("/");
    }
    if (user && user.role !== "admin") {
      navigate("/");
    }
  }, );
  return (
    <Layout>
        <Navbar />
        <FormEditProfileAdmin />
    </Layout>
  )
}

export default EditProfile