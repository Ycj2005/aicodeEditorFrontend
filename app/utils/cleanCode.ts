export const cleanPreviewCode = (raw: string) => {
  if (!raw) return "";

  let code = raw.trim();

  // remove markdown
  code = code.replace(/```[\s\S]*?```/g, "");
  code = code.replace(/```jsx|```javascript|```/g, "");

  // remove imports
  code = code.replace(/import .*?;/g, "");

  // remove exports
  code = code.replace(/export default/g, "");

  // if already has App → return
  if (code.includes("function App") || code.includes("const App")) {
    return code;
  }

  // if only JSX → wrap inside App
  return `
function App(){
  return (
    <>
      ${code}
    </>
  )
}
`;
};
export function buildPreviewCode(aiCode: string) {
  if (!aiCode) return "";

  let clean = aiCode.trim();

  // remove markdown
  clean = clean.replace(/```[\s\S]*?```/g, "");
  clean = clean.replace(/```jsx|```javascript|```/g, "");

  // remove imports
  clean = clean.replace(/import .*?;/g, "");

  // remove export default
  clean = clean.replace(/export default/g, "");

  // if already App component
  if (clean.includes("function App")) {
    return clean;
  }

  // wrap JSX into App
  return `
function App(){
  return (
    <div style={{padding:20}}>
      ${clean}
    </div>
  )
}
`;
}
