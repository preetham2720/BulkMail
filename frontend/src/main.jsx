import { StrictMode } from "react";
import reactDom from "react-dom/client";
import { BrowserRouter,Routes,Route} from "react-router-dom"
import "./index.css"
import App from "./App";
import Dashboard from "./Pages/Dashboard";
import History from "./Pages/History";
import { Provider } from "react-redux"
import store from "./Store/store";
import ProtectedRoute from "./ProtectedRoute";

reactDom.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/compose" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
        </Routes>
      </Provider>
    </BrowserRouter>
  </StrictMode>
)