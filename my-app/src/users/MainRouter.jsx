import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../user1/login";
import App from "../App";

function MainRouter() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/app" element={<App />} />
    </Routes>
  );
}

export default MainRouter;
