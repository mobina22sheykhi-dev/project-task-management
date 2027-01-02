import { useOutletContext } from "react-router-dom";
import Projects from "./ProjectsCard";
import type { project } from "../../Types/Type.projects";
import type { projectcontexttype } from "./Project";

const ProjectList=()=>{
    const {projects}=useOutletContext<projectcontexttype>()

    return(
        <div>
            {projects.map((item)=>(
                <Projects key={item.id} project={item}/>
            )
            )}
        </div>
    )
}

export default ProjectList