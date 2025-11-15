export function lang() {
  return localStorage.getItem("lang") || "kn";
}
export function setLang(l) {
  localStorage.setItem("lang", l);
  window.dispatchEvent(new Event("languagechange"));
}
