import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import router from "./route";
import { AuthProvider } from "../context/AuthContext";
import ChatWidget from "../components/common/ChatWidget";

function App() {
  // document.documentElement.classList.add("dark")

  return (
    <AuthProvider>
      <RouterProvider router={router} />

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: "DanaNumber",
            direction: "rtl",
            borderRadius: "8px",
          },
        }}
      />

      <ChatWidget />

      <div></div>
    </AuthProvider>
  );
}

export default App;
