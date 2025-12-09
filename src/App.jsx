import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  console.log("App rendered, page =", page);

  if (page === "login") {
    return (
      <LoginPage
        onLoginSuccess={() => setPage("dashboard")}
        goToRegister={() => setPage("register")}
      />
    );
  }

  if (page === "register") {
    return <RegisterPage goToLogin={() => setPage("login")} />;
  }

  if (page === "dashboard") {
    return <Dashboard onLogout={() => setPage("login")} />;
  }

  // ✅ fallback – PREVENTS empty page
  return <div>Loading...</div>;
}

export default App;
