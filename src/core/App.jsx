import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import router from "./route";

function App() {
  // document.documentElement.classList.add("dark")

  return (
    <>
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

      <div></div>
    </>
  );
}

export default App;
