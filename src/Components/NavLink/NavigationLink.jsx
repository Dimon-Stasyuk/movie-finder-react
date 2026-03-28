import { NavLink } from "react-router-dom";
import s from "./NavigationLink.module.css";

export default function NavigationLink({ children, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        isActive ? `${s.link} ${s.activeLink}` : s.link
      }>
      {children}
    </NavLink>
  );
}
