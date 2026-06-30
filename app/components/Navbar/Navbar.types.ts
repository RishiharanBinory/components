export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  logo: string;
  links: NavLink[];
}