import { useEffect } from "react";

export function NavLink({ section, children, className = "nav-link", ...props }) {
  const href = section === "top" ? "/" : `/${section}`;

  function handleClick(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (location.pathname !== href) window.history.pushState({}, "", href);
    document.getElementById(section)?.scrollIntoView({ behavior: "auto" });
  }

  return (
    <a className={className} href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

export default function SiteNav() {
  useEffect(() => {
    function scrollToCurrentPath() {
      const legacy = location.hash.slice(1);
      const section = document.getElementById(legacy)?.tagName === "SECTION"
        ? legacy : location.pathname.split("/")[1] || "top";
      if (legacy && document.getElementById(legacy)?.tagName === "SECTION") {
        history.replaceState({}, "", (section === "top" ? "/" : "/" + section) + location.search);
      }
      document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
    }

    scrollToCurrentPath();
    window.addEventListener("popstate", scrollToCurrentPath);

    window.addEventListener("hashchange", scrollToCurrentPath);
    return () => {
      window.removeEventListener("popstate", scrollToCurrentPath);
      window.removeEventListener("hashchange", scrollToCurrentPath);
    };
  }, []);

  return (
    <nav>
      <div className="wrap nav-inner">
        <NavLink section="top" className="nav-id mono" aria-label="Back to the top of the portfolio">
          chintamani shidli
        </NavLink>
        <div className="nav-links">
          <NavLink section="experience">experience</NavLink>
          <NavLink section="projects">projects</NavLink>
          <NavLink section="skills">skills</NavLink>
          <NavLink section="contact">contact</NavLink>
        </div>
      </div>
    </nav>
  );
}
