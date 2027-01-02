import { useContext, useState } from "react";
import { MemberContext } from "./Context/Context-member";
import { member } from "../Member/member";

import "./Styles/Team-management-members.css"
import type  { Rol } from "../Types/type.member";

const roles:{value:Rol;lable:string}[]=[
   { value:"admin", lable:"مدیر"},
{value:"member",lable:"عضو عادی"}];
const TeamMemberManagement=()=>{


const context=useContext(MemberContext);
if(!context) return null;
const{members,setMembers}=context
const{teamMember,setteamMember}=context
const[selectmember,setselectmember]=useState("")
const[rolselect,setrolselect]=useState <Rol | "">("")



const handclick=()=>{
    const select=member.find((item)=>item.id===(Number(selectmember)))
    if(!select) return
    const Add=teamMember.some((item)=>item.id=== select.id)
    if (Add) return
   setteamMember((prev)=>[...prev,select])
   setselectmember("")
}
return(
  <>
        <h2>مدیریت اعضای تیم</h2>
      
<div className="Div-management">

      <div className="Countent-member">
<div>
  
    <label >عضو</label>
    <select value={selectmember} onChange={(e)=>setselectmember(e.target.value)}>
        <option value="">انتخاب عضو</option>
         {member.map((member)=>(
            <option  value ={member.id} key ={member.id}>
 {member.name}
            </option>
         )
          )}
                  
    </select>
    </div>
    <div>
    <label>نقش</label>
    <select value={rolselect} onChange={(e)=>setrolselect(e.target.value as Rol)}>
        <option value="">
            انتخاب نقش
        </option>
        {roles.map((role)=>
        <option value={role.value} key={role.value}> {role.lable}</option>

        )}
    </select>
    </div>
 
    <div>
    <button onClick={handclick} className="Button"
     type="button"> + افزودن عضو</button>
    </div>
    </div>
    <div className="Divmembers">
     
        <h3>لیست اعضای تیم</h3>
           <div className="Member-rol">
        {members.map((member)=>
           
        <div key={member.id}>
           
           {member.name}-
      {member.rol==="admin"?"مدیر":"عضو عادی"}
    
        </div>
        
            )}
           
            {teamMember.map((item)=>(
                <div key={item.id}>
           {item.name}-
                  
                        {member.rol==="member"?"عضو عادی":"مدیر"}
                  
                    </div>
            ))}
        </div>
    </div>
</div>
</>
)
}

export default TeamMemberManagement