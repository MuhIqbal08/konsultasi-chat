import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';
import KonsultasiChat from '../../components/User/KonsultasiChat';
import { GetMe } from '../../features/authSlice';

const KonsultasiUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isError, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(GetMe());
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      navigate("/");
    }
    if (user && user.role !== "User") {
      navigate("/");
    }
  }, );
  return (
    <Layout>
        <KonsultasiChat /> 
    </Layout>
  )
}

export default KonsultasiUser