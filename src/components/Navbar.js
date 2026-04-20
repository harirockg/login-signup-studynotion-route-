import React from 'react';
import logo from "../assets/Logo.svg";
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';


const Navbar = (props) => {

    let isLoggedIn = props.isLoggedIn;
    let setIsLoggedIn = props.setIsLoggedIn;

    return(
        <div className="flex justify-between items-center w-11/12 max-w-[1160px] mx-auto py-4">
            
            <Link to="/">
                <img src={logo} alt="test" width={160} height={32} loading="lazy" />
            </Link>

            <nav>
                <ul className="flex gap-x-6 text-white">
                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <Link to="/">About</Link>
                    </li>

                    <li>
                        <Link to="/">Contact</Link>
                    </li>
                </ul>
            </nav>

            {/* button of login-signup-dashboard-logout */}

            <div className="flex items-center gap-x-4 text-white">
                { !isLoggedIn && 
                    <Link to="/login">
                        <button className="bg-slate-900 py-[8px] px-[12px] rounded-[8px] border bg-slate-800">Login</button>
                    </Link>

                }
                { !isLoggedIn &&
                    <Link to="/signup">
                        <button className="bg-slate-900 py-[8px] px-[12px] rounded-[8px] border bg-slate-800"
                        >Sign up</button>
                    </Link>

                }
                { isLoggedIn &&
                    <Link to="/">
                        <button className="bg-slate-900 py-[8px] px-[12px] rounded-[8px] border bg-slate-800"
                        onClick={()=>{
                            setIsLoggedIn(false);
                            toast.success("Logged Out");
                        }}>
                        Logout</button>
                    </Link>

                }
                { isLoggedIn &&
                    <Link to="/dashboard">
                        <button className="bg-slate-900 py-[8px] px-[12px] rounded-[8px] border bg-slate-800"
                        >Dashboard</button>
                    </Link>

                }
            </div>
        </div>
    )
}
export default Navbar;