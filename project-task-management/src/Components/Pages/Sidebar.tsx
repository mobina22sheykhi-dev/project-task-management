import  Drawer  from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import  IconButton  from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu"
import { NavLink } from "react-router-dom";
import { useState } from "react";




const Sidebar=()=>{
    const [open,setopen]=useState(false)
    return(
        <>
       <IconButton onClick={()=>setopen(true)} sx={{position:"fixed"}} >
<MenuIcon/>
        </IconButton>
<Drawer variant="temporary"  open={open} onClose={()=>setopen(false)} anchor="left" sx={{width:300,}}>
<List>
<ListItem  disablePadding >
     
    <ListItemButton component={NavLink} to="/">
        <ListItemText primary="صفحه اصلی"/>
    </ListItemButton>
</ListItem>
<ListItem disablePadding>
    <ListItemButton component={NavLink} to="/team">
        <ListItemText primary="اعضای تیم"/>
    </ListItemButton>
</ListItem>
<ListItem disablePadding>
    <ListItemButton component={NavLink} to="/create-project">
        <ListItemText primary="افزودن پروژه"/>
    </ListItemButton>
</ListItem>
</List>
</Drawer>
</>
    )
}
export default Sidebar