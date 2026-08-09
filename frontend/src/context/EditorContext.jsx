import { createContext, useContext, useState } from "react";

const EditorContext = createContext();

export const EditorProvider = ({ children }) => {
  const [language, setLanguage] = useState("cpp");
  const [theme, setTheme] = useState("vs-dark");
  const [code, setCode] = useState("// Start coding...");
  const [output, setOutput] = useState("No output yet...");
  const [input, setInput] = useState("");
  const [running, setRunning] = useState(false);

  return (
    <EditorContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        code,
        setCode,
        output,
        setOutput,
        input,
        setInput,
        running,
        setRunning,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => useContext(EditorContext);
