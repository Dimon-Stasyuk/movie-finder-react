import NavigationLink from "../NavLink/NavigationLink";
import s from "./Navigation.module.css";

const options = [
  { text: "Home", path: "/", id: 1 },
  { text: "Movies", path: "/movies", id: 2 },
];

export default function Navigation() {
  return (
    <nav className={s.container}>
      <ul className={s.list}>
        {options.map(({ text, path, id }) => {
          return (
            <li key={id}>
              <NavigationLink path={path}>{text}</NavigationLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
