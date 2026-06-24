
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Landing from "./Landing"
import Create from "./Create"
import Discover from "./Discover"
import RecipeDetails from "./RecipeDetails"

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
    },
    {
      
    path: "/recipe/:id",
    element: <RecipeDetails />

    }
  ])

  return <RouterProvider router={appRouter} />
}

export default Body