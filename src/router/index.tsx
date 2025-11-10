import { useRoutes } from "react-router-dom";
import { constantRoutes } from "./config";

const Router = () => {
  const routes = useRoutes(constantRoutes);
  return routes;
};

export default Router;
