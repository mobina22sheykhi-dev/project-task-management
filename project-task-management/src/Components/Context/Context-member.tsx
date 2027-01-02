import React, {  createContext,useState } from "react";
import type { Member } from "../../Types/type.member";



interface MemberContexttype{
    members:Member[];
     setMembers:React.Dispatch<React.SetStateAction<Member[]>>
    teamMember:Member[];
 setteamMember :React.Dispatch<React.SetStateAction<Member[]>>
   
   
}
const member:Member[]=[
    {id:1,name:"مبینا شیخی",rol:"admin"},
    {id:2,name:"فرشته ذاکری", rol:"member"},
]
export const MemberContext=
createContext <MemberContexttype|null>(null)

export const MemberProvider=({children}:{children:React.ReactNode})=>{
    const [members,setMembers]=useState<Member[]>(member)
    const [teamMember,setteamMember]=useState<Member[]>([])
    return(
        <MemberContext.Provider
        value={{members,setMembers,teamMember,setteamMember}}>
            {children}
        </MemberContext.Provider>
    )
}