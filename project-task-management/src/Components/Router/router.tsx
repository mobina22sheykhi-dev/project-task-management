import { createBrowserRouter } from "react-router-dom";
import Layout from "../Pages/Layout";
import TeamMemberManagement from "../Team Members Management";
import App from "../../App";
import Project from "../Pages/Project";
import ProjectList from "../Pages/Project.List";


const router=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
   children:[{
    index:true,
        element:<ProjectList/>},
{path:"team",
        element:<TeamMemberManagement/>},
  
 
  {path:"create-project",
        element:<Project/>},
    
    ]}
])   
export default router
