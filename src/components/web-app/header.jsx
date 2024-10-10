import { Link, Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@nextui-org/react";

export default function Header() {
  return (
    <Navbar shouldHideOnScroll className="navbar">
      <NavbarBrand className="text-xl font-bold text-white cursor-pointer hover:text-blue-400 transition duration-300">
        Novel
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-5" justify="center">
        <NavbarItem className="navbar-item" >
          <Link href="#" className="navbar-link">
            Bookmarks
          </Link>
        </NavbarItem>
        <NavbarItem className="navbar-item" >
          <Link href="#" className="navbar-link">
            Forum
          </Link>
        </NavbarItem>
        <NavbarItem className="navbar-item" >
          <Link href="#" className="navbar-link">
            Novel List
          </Link>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}