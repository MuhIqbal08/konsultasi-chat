import React from "react";
import Navbar from "../../components/User/Navbar";

const Layout = ({ children }) => {
  return (
    <React.Fragment>
      <div>
        <main>{children}</main>
      </div>
    </React.Fragment>
  );
};

export default Layout;
