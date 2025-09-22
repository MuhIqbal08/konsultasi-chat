import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';
import KonsultasiChat from '../../components/User/KonsultasiChat';
import { GetMeDokter } from '../../features/authSlice';
import ChatKonsultasi from '../../components/Dokter/ChatKonsultasi';

const Chat = () => {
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
        <ChatKonsultasi /> 
    </Layout>
  )
}

export default Chat