export const getDefaultContent = (type: string) => {
  switch (type) {
    case "Navbar":
      return "Navbar";
    case "Card":
      return "Card Content";
    case "Sidebar":
      return "Sidebar Menu";
    case "Button":
      return "Click Me";
    case "Footer":
      return "Footer";
    case "Table":
      return "Table";
    case "Input":
      return "Enter your value";
    case "Modal":
      return "This is modal";
    case "Chart":
      return "This is Chart";
    default:
      return "Component";
  }
};
