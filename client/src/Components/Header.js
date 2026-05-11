import { Navbar, Nav, NavItem, NavLink } from "reactstrap";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../Features/UserSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    dispatch(logout());
    await new Promise((resolve) => setTimeout(resolve, 100));
    navigate("/login");
  };

  return (
    <>
      <Navbar className="header">
        <Nav>
          <NavItem>
            {/* create the links to the routes.           */}
            <Link to="/student">Student Form</Link>
          </NavItem>
          <NavItem>
            {/* create the links to the routes.           */}
            <Link to="/list">List Students</Link>
          </NavItem>
          <NavItem>
            {/* create the links to the routes.           */}
            <Link to="/location">Location</Link>
          </NavItem>
          <NavItem>
            {/* create the links to the routes.           */}
            <Link onClick={handleLogout}>Logout</Link>
          </NavItem>
          <NavItem>
            {/* create the links to the routes.           */}
            <Link to="/about">About</Link>
          </NavItem>
        </Nav>
      </Navbar>
    </>
  );
};

export default Header;
