import React from "react";
import { fetchJSON } from "../api";
import { lang } from "../i18n";

export default function HospitalList() {
  const [hosp, setHosp] = React.useState([]);
  React.useEffect(() => { fetchJSON("/hospitals").then(setHosp); }, []);
  const L = lang();
  return (
    <div>
      <h2>{L==="kn" ? "ಆಸ್ಪತ್ರೆಗಳು" : "Hospitals"}</h2>
      <ul>
        {hosp.map(h => (
          <li key={h._id} style={{marginBottom:10}}>
            <strong>{L==="kn" ? h.name_kn : h.name_en}</strong><br/>
            {L==="kn" ? h.location_kn : h.location_en} — {h.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}
