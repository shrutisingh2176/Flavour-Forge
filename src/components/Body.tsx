
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Landing from "./Landing"
import Create from "./Create"
import Discover from "./Discover"

const Body = () => {

  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Landing />
    },
    {
      path:"/create",
      element: <Create />
    },
    {
      path:"/discover",
      element: <Discover />
    }
  ])

  return <RouterProvider router={appRouter} />
}

export default Body