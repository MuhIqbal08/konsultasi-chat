import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Welcome from "../../components/Admin/Welcome";
import { GetMe, GetMeAdmin } from "../../features/authSlice";
import Layout from "./Layout";

const Dashboard = () => {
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
      <Welcome />
    </Layout>
  );
};

export default Dashboard;
