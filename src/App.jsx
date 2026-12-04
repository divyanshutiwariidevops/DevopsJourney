import { Navigate, Route, Routes } from "react-router-dom";
import { awsPage, gcpPage } from "./catalog";
import SyllabusPage from "./components/SyllabusPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SyllabusPage key="aws" page={awsPage} />} />
      <Route path="/gcp" element={<SyllabusPage key="gcp" page={gcpPage} />} />
      <Route path="/gcp/" element={<SyllabusPage key="gcp" page={gcpPage} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
