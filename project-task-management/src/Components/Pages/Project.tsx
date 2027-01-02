import React, { useState } from "react"
import "../Styles/Project.css"
import type { project } from "../../Types/Type.projects"
import { useOutletContext } from "react-router-dom"

 export type projectcontexttype={
    projects:project[]
    setprojects:React.Dispatch<React.SetStateAction<project[]>>}
const Project=()=>{
const{projects,setprojects}=useOutletContext<projectcontexttype>()

    const submitprojects=(e:React.FormEvent)=>{
        e.preventDefault()
        const newproject:project={
            id:Date.now(),
            title:title,
            description:description,
            date:date
        }
        setprojects((prev)=>[...prev,newproject])
    }

    const [title,settitle]=useState<string>("")
    const [description,setdescription]=useState<string>("")
    const [date,setdate]=useState<string>("")
    return(
        <div className="Divform1">
<div  className="Divform2">
   <form className="Formproject">
    
<label className="fontproject" htmlFor="title">عنوان پروژه
    <div>
    <input  value={title}id="title" onChange={(e)=>settitle(e.target.value)}/>
    </div>
</label>
<label className="fontproject" htmlFor="description">
   توضیحات پروژه
   <textarea id="description" value={description} onChange={(e)=>setdescription(e.target.value)}/>
</label>

<label className="fontproject" htmlFor="date">تاریخ ایجاد
    <div>
<input  value={date}id="date" type="date" onChange={(e)=>setdate(e.target.value)}/>
</div>
</label>

<button onClick={submitprojects}
 className="button-project" type="submit">ثبت پروژه</button>

   </form>
</div>
</div>
    )
}



export default Project