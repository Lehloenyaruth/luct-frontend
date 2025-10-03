import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";  // ✅ add provider

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>   {/* ✅ wrap app with AuthProvider */}
      <App />
    </AuthProvider>
  </React.StrictMode>
);
