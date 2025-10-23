import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const AppHeader = () => {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate("/"); // Redirect to home page
  };

  return (
    <div className="flex justify-end p-4">
      <Button type="primary" onClick={goToHome}>
        Go to Home
      </Button>
    </div>
  );
};

export default AppHeader;
