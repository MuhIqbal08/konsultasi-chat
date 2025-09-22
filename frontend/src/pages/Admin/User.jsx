import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { GetMe, GetMeAdmin } from "../../features/authSlice";
import Layout from "./Layout";
import UserList from "../../components/Admin/UserList";

const User = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isError } = useSelector((state) => state.auth);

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
      <UserList />
    </Layout>
  );
};

export default User;
