import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import { CgProfile } from "react-icons/cg";


const Navbar = () => {
    const navigate = useNavigate();
const handelChange = (e) => {
    const selectedurl = e.target.value;
    if (selectedurl) {
        navigate(selectedurl);
    }
};

    return (
        <>
        <div className="nav-items">
            <img src="../images/eventino-logo.png" alt="eventino-logo" />
            <select className="categories" name="" id="" onChange={handelChange}>
                <option value="">Event</option>
                <option value="">Party</option>
                <option value="">Training camp</option>
            </select>
            <button className="create-btn">Create</button>
            <button className="register-btn">Register</button>
            <button className="login-btn">Login</button>
            <CgProfile className="profile-icon" />


        </div>
        </>
    )
}
export default Navbar;