import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { GetMe, GetMeAdmin } from '../../features/authSlice';
import Layout from './Layout';
import FormEditDokter from '../../components/Admin/FormEditDokter';

const EditDokter = () => {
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
  });
  return (
    <Layout>
      <FormEditDokter />
    </Layout>
  );
};

export default EditDokter;
