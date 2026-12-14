import { RouterProvider } from "react-router-dom"
import router from "./route"


function App() {
  // document.documentElement.classList.add("dark")

  return (
    <>
      <RouterProvider router={router}/>
      <div></div>
    </>
  )
}

export default App
