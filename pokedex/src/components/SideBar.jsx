import { NavLink } from 'react-router';
import { RxHome, RxFilePlus, RxStar } from "react-icons/rx";
const SideBar = ()=>{
    return(
        <section className="sidebar">
            <nav>
                <ul>
                    <li>
                        <NavLink to="/" end title="Inicio"><RxHome size={28}/><span>Inicio</span></NavLink>
                    </li>
                    <li>
                        <NavLink to="/new" title="Nuevo prompt"><RxFilePlus size={28}/><span>Nuevo</span></NavLink>
                    </li>
                    <li>
                        <a href="#" onClick={(e)=>e.preventDefault()} title="Favoritos"><RxStar size={28}/><span>Favs</span></a>
                    </li>
                </ul>
                <div className="sidebar-grill" aria-hidden="true">
                    <i></i><i></i><i></i><i></i>
                </div>
            </nav>
        </section>
    )
}

export default SideBar;
