import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';
import { GetMe, GetMeDokter } from '../../features/authSlice';
import Navbar from '../../components/User/Navbar';
import FormEditProfileDokter from '../../components/Dokter/FormEditProfileDokter';

const EditProfile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isError, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(GetMeDokter());
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      navigate("/");
    }
    if (user && user.role !== "Dokter") {
      navigate("/");
    }
  }, );
  return (
    <Layout>
        <Navbar />
        <FormEditProfileDokter />
    </Layout>
  )
}

export default EditProfile