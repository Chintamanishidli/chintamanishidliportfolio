import Artwork from "./Artwork";
import { NavLink } from "./SiteNav";

export default function Footer() {
  return (
    <footer className="end-panel">
      <div className="wrap">
        <Artwork footer />
        <div className="signature">
          <span>© {new Date().getFullYear()} Chintamani Shidli</span>
          <NavLink className="return-top" section="top">Back to top ↑</NavLink>
        </div>
      </div>
    </footer>
  );
}
