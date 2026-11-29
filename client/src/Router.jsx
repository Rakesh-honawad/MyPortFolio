import { Navigate, Route, Routes } from "react-router-dom";
import { portfolio } from "./data/portfolio";
import PortfolioHome from "./components/PortfolioHome";
import ProjectArchive from "./components/ProjectArchive";

const [homeRoute, archiveRoute] = portfolio.routes;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={homeRoute.path} element={<PortfolioHome />} />
      <Route path={archiveRoute.path} element={<ProjectArchive />} />
      <Route path="*" element={<Navigate to={homeRoute.path} replace />} />
    </Routes>
  );
}
