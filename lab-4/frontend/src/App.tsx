import "./App.css";

import HomePage from "./Components/HomePage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./Components/LoginPage";
import RegisterPage from "./Components/RegisterPage";
import NotAuthorizedPage from "./Components/NotAuthorizedPage";
import PrivatePage from "./Components/PrivatePage";
import PageNotFound from "./Components/PageNotFound";
import PrivateRoute from "./Components/PrivateRoute";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route element={<PrivateRoute />}>
            <Route path="/private" element={<PrivatePage />} />
          </Route>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/register" element={<RegisterPage />}></Route>
          <Route path="/not-authorized" element={<NotAuthorizedPage />}></Route>
          <Route path="/private" element={<PrivatePage />}></Route>
          <Route path="*" element={<PageNotFound />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
