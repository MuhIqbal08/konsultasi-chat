import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { GetMe } from '../../features/authSlice';
import MenuUtamaUser from '../../components/User/MenuUtamaUser';
import Layout from './Layout';
import Navbar from '../../components/User/Navbar';

const MenuUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isError, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(GetMe());
  }, [dispatch]);

  useEffect(() => {
    console.log("User:", user);
      console.log("isError:", isError);
    if (isError) {
      navigate('/');
    }
    if(user && user.role !== 'User'){
      navigate('/')
    }
  }, [isError, user, navigate]);
  return (
    <Layout>
      <Navbar />
      <MenuUtamaUser />
    </Layout>
  )
}

export default MenuUser