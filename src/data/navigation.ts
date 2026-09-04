export interface NavLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Interests", href: "#interests" },
  { label: "Projects", href: "#projects" },
  { label: "Tools", href: "#tools" },
  { label: "Creative", href: "#creative" },
  { label: "Writing", href: "#writing" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];
