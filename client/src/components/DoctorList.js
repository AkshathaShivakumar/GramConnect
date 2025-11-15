import React from "react";
import { fetchJSON } from "../api";
import { lang } from "../i18n";

export default function DoctorList() {
  const [doctors, setDoctors] = React.useState([]);
  React.useEffect(() => { fetchJSON("/doctors").then(setDoctors); }, []);
  const L = lang();
  return (
    <div>
      <h2>{L==="kn" ? "ವೈದ್ಯರು" : "Doctors"}</h2>
      <ul>
        {doctors.map(d => (
          <li key={d._id} style={{marginBottom:10}}>
            <strong>{L==="kn" ? d.name_kn : d.name_en}</strong> — {L==="kn" ? d.specialization_kn : d.specialization_en}<br/>
            {L==="kn" ? d.hospital_kn : d.hospital_en} — {d.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}
