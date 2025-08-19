import { Navigate } from "react-router-dom";

const adminRoute = ({ children }) => {
  if (localStorage.getItem("role") !== "Admin") {
    return <Navigate to="/home" replace />;
  }
  return children;
};
export default adminRoute;
