import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormEditUser from '../../components/Admin/FormEditUser';
import { GetMe, GetMeAdmin } from '../../features/authSlice';
import Layout from './Layout';

const EditUser = () => {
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
      <FormEditUser />
    </Layout>
  );
};

export default EditUser;
