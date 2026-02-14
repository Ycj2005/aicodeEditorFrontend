export function wrapToComponent(raw: string) {
  if (!raw) return "";

  let clean = raw.trim();

  // remove markdown
  clean = clean.replace(/```[\s\S]*?```/g, "");
  clean = clean.replace(/```jsx|```javascript|```/g, "");

  // remove imports
  clean = clean.replace(/import .*?;/g, "");

  // if already full component → return
  if (
    clean.includes("export default") ||
    clean.includes("function App") ||
    clean.includes("const App")
  ) {
    return clean;
  }

  // wrap into React component
  return `
import React from "react";

export default function App(){
  return (
    <>
      ${clean}
    </>
  )
}
`;
}
