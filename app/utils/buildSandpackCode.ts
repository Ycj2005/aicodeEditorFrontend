export function buildSandpackCode(aiCode: string) {
  if (!aiCode) return "";

  // remove markdown if exists
  let clean = aiCode
    .replace(/```jsx/g, "")
    .replace(/```/g, "")
    .trim();

  // detect components used
  const components = [
    "Navbar",
    "Sidebar",
    "Card",
    "Button",
    "Input",
    "Table",
    "Modal",
    "Chart",
    "Footer",
  ];

  let imports = "";

  components.forEach((comp) => {
    if (clean.includes(`<${comp}`)) {
      imports += `import ${comp} from "/${comp}.js";\n`;
    }
  });

  return `
${imports}

export default function App(){
  return (
    <>
      ${clean}
    </>
  )
}
`;
}
