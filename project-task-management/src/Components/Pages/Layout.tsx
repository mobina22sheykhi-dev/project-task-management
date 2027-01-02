import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react"
import  ProjectsCard from "../Pages/ProjectsCard"
import ProjectList from "./Project.List";
import type { project,projectcardprops } from "../../Types/Type.projects"

import Sidebar from "./Sidebar";


const Layout=()=>{
    const navigate=useNavigate()
   
    const [projects,setprojects]=useState<project[]>([])
   
    


    return(<>
       

        <Sidebar/>
        
            
  
 
        <Outlet context={{projects,setprojects}}/>
        
      
        </>
)
}

export default Layout