import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Networks from "./pages/networks";
import Admin from "./pages/admin";
import Login from "./pages/Login";
import Private from "./routes/Private";
import ErrorPage from "./pages/error";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      {/* <Layout /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Private><Admin /></Private>} />
        <Route path="/admin/social" element={<Private><Networks /></Private>} />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
