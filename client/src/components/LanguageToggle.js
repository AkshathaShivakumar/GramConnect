import React from "react";
import { setLang, lang } from "../i18n";

export default function LanguageToggle() {
  const [l, setL] = React.useState(lang());
  React.useEffect(() => {
    const onChange = () => setL(lang());
    window.addEventListener("languagechange", onChange);
    return () => window.removeEventListener("languagechange", onChange);
  }, []);
  return (
    <div style={{ position: "absolute", right: 16, top: 8 }}>
      <button onClick={() => setLang("kn")} disabled={l==="kn"}>ಕನ್ನಡ</button>
      <button onClick={() => setLang("en")} disabled={l==="en"} style={{marginLeft:8}}>English</button>
    </div>
  );
}
