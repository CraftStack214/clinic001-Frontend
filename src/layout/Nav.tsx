import { NavLink, useLocation, useNavigate } from "react-router-dom"
import { MdFormatListBulleted  } from "react-icons/md";
import { GoHomeFill } from "react-icons/go";
import { IoPersonAdd,IoPersonCircleSharp } from "react-icons/io5";
import { HiUsers } from "react-icons/hi";
import { FaClipboardList,FaChartLine,FaWhatsapp,FaSms,FaFileMedicalAlt} from "react-icons/fa";
import { FaBoxOpen,FaFile } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { IoIosNotifications } from "react-icons/io";
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import { FcLock } from "react-icons/fc";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { CiInboxIn } from "react-icons/ci";

const Nav = () => {
  const [open,setOpen]= useState<string | null>(null);
  const navigate=useNavigate();
  const loc=useLocation();
  const [role,setRole]=useState<string | null>(null)
  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    navigate('/',)
};
useEffect(()=>{
  const token:string= sessionStorage.getItem('role') || ''
  setRole(token);
},[loc.pathname])

const toggle=(name:string)=>{
  setOpen( open === name ? null : name)
}
  return (
    <>
   {role==='doctor' && <div>
        <NavLink to='/home'><GoHomeFill className="icon"/>Home</NavLink>
        <div className="dropdown">
          <div className="dropdown-title" onClick={()=>toggle("patient")}>
            <span><FaFileMedicalAlt className="icon"/>Patient{open==="patient"? <FaChevronUp className="icon arrow"/> : <FaChevronDown className="icon arrow"/>} </span>
          </div>
            {
              open === 'patient' && (
                <div className="dropdown-menu">
                <NavLink to='/patientform'><IoPersonAdd className="icon"/>Patient Form</NavLink>
                <NavLink to='/patientList'><MdFormatListBulleted  className="icon"/>Patient List</NavLink>
                <NavLink to='/prescriptions'><FaFile  className="icon"/>Prescriptions</NavLink>
                </div>
              )
            }
        </div>
        <div className="dropdown">
          <div className="dropdown-title" onClick={()=>toggle("MR")}>
            <span><IoPersonCircleSharp className="icon"/>MR{open==="MR" ? <FaChevronUp className="icon arrow"/> :<FaChevronDown className="icon arrow"/>} </span>
            
          </div>
            {
              open === 'MR' && (
                <div className="dropdown-menu">
                  <NavLink to='/mrform'><FaClipboardList className="icon"/>MR Form</NavLink>
                  <NavLink to='/mr'><MdFormatListBulleted className="icon"/>MR List</NavLink>
                  <NavLink to='/mr-payment'><MdFormatListBulleted className="icon"/>MR Payment</NavLink>
                </div>
              )
            }
        </div>
        <div className="dropdown">
          <div className="dropdown-title" onClick={()=>toggle("medicine")}>
            <span><CiInboxIn className="icon"/>Inventory{open==="medicine"? <FaChevronUp className="icon arrow"/> :<FaChevronDown className="icon arrow"/>}</span>
            
          </div>
            {
              open === 'medicine' && (
                <div className="dropdown-menu">
                  <NavLink to='/inventory'><MdFormatListBulleted className="icon"/>Inventory</NavLink>
                  <NavLink to='/products'>< FaFile className="icon"/>Products</NavLink>
                  <NavLink to='/stock'><FaBoxOpen className="icon"/>Stock Update</NavLink>
                </div>
              )
            }
        </div>
        <div className="dropdown">
          <div className="dropdown-title" onClick={()=>toggle("reminder")}>
            <span><IoIosNotifications className="icon"/>Reminders{open==="reminder"? <FaChevronUp className="icon arrow"/> :<FaChevronDown className="icon arrow"/>}</span>
            
            </div>
            {
              open === 'reminder' && (
                <div className="dropdown-menu">
                  <NavLink to='/reminders'><IoIosNotifications className="icon"/>Patients</NavLink>
                  <NavLink to='/mr-reminders'><IoIosNotifications className="icon"/>MR Payment</NavLink>
                </div>
              )
            }
        </div>
        <div className="dropdown">
          <div className="dropdown-title" onClick={()=>toggle("marketing")}>
            <span><FcLock className="icon"/>Marketing{open==="marketing"? <FaChevronUp className="icon arrow"/> :<FaChevronDown className="icon arrow"/>}</span>
            </div>
            {
              open === 'marketing' && (
                <div className="dropdown-menu">
                  <NavLink to='/sms'><FaSms  className="icon"/>SMS</NavLink>
                  <NavLink to='/whatsapp'><FaWhatsapp className="icon"/>Whatsapp</NavLink>
                </div>
              )
            }
        </div>
        <NavLink to="/other_expenses"><FaMoneyBillTrendUp className="icon"/>Other Expenses</NavLink>
        <NavLink to='/sales'><FaChartLine className="icon"/>Sales Report</NavLink>
        <NavLink to='/users'><HiUsers  className="icon"/>Accounts</NavLink>
        <NavLink to='/staff'><HiUsers  className="icon"/>Staff</NavLink>
        <NavLink to='/payment'>
        {/* <HiUsers  className="icon"/> */}
        ₹ Payment</NavLink>
        <button onClick={logout} >Logout</button>
    </div>}

    {
      role != 'doctor' &&  <div>
        <NavLink to='/home'><IoPersonAdd className="icon"/>Home</NavLink>
        <NavLink to='/patientList'><MdFormatListBulleted  className="icon"/>Patient List</NavLink>
        <NavLink to='/reminders'><IoIosNotifications  className="icon"/>Patient Reminders</NavLink>
        <NavLink to='/payment'><IoIosNotifications  className="icon"/>₹ Payment</NavLink>
        <button onClick={logout} >Logout</button>
    </div>
    }
    </>
  )
}

export default Nav
