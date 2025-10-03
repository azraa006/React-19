import React from "react"
import ReactDOM from "react-dom/client"
import "./style.css"
import Headder from "./Components/Headder"
import Hero from "./Components/Hero"
import ProductLayout from "./Components/ProductLayout"
import Footer from "./Components/Footer"
import Counter1 from "./Components/Counter1"
import Counter2 from "./Components/Counter2"
import Comment from "./Components/Comment"
import ProductOverview from "./Components/ProductOverview"
import {createBrowserRouter,Outlet,RouterProvider} from "react-router-dom"
import ErrorPage from "./Components/Errorpage"
import DynamicRouting from "./Components/DynamicRouting"




const AppLayout=()=>{



  return(
    <>     
   
   <Headder/>
   
  <Hero/>
   <Outlet/>
   <Footer/>
    </> 
  )
}    

const router =createBrowserRouter([
{
  path:"/",
  element:<AppLayout/>,

  children : [
    {
        path:"/",
        element:<ProductLayout/>
    },
  
     {
         path :"/productOverview",
         element:<ProductOverview/>
    },
    {
      path:"/productOverview/:id",
      element:<DynamicRouting/>
    }
  ],
   errorElement:<ErrorPage/>
  
}
])


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router}/>);


