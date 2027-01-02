
import type {  projectcardprops } from "../../Types/Type.projects"
import "../Styles/Project.List.css"
const Projects=({project}:projectcardprops)=>{
    
    
    return(
        <div className="project-countent-div">
            <div className="project-border">
<div className="projectlist-div">
    <h3>{project.title}</h3>
    <p>{project.description}</p>
    <span>{project.date}:تاریخ ایجاد</span>
    <div>
    <button className="Button-projects">مشاهده پروژه</button>
    </div>
</div>
</div>
</div>

    )
}





export default Projects
