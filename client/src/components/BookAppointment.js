import React from "react";
import { fetchJSON, postJSON } from "../api";
import { lang } from "../i18n";

export default function BookAppointment() {
  const [doctors, setDoctors] = React.useState([]);
  const [nameEn, setNameEn] = React.useState("");
  const [nameKn, setNameKn] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const L = lang();

  React.useEffect(() => { fetchJSON("/doctors").then(setDoctors); }, []);

  const handleBook = async () => {
    if (!nameEn || !nameKn) { setMessage(L==="kn" ? "ದಯವಿಟ್ಟು ಹೆಸರು ಭರ್ತಿ ಮಾಡಿ" : "Please enter name"); return; }
    const doc = doctors[0];
    const body = {
      patient_name_en: nameEn,
      patient_name_kn: nameKn,
      phone,
      doctorId: doc ? doc._id : undefined
    };
    const res = await postJSON("/appointments/book", body);
    if (res.error) setMessage(L==="kn" ? "ಬುಕಿಂಗ್ ವಿಫಲವಾಗಿದೆ" : "Booking failed");
    else setMessage((L==="kn" ? "ಬುಕ್ ಆಗಿದೆ: " : "Booked: ") + res.auto_date);
  };

  return (
    <div>
      <h2>{L==="kn" ? "ನಿಯೋಜನೆ ಬುಕಿಂಗ್" : "Book Appointment"}</h2>
      <div style={{marginBottom:8}}>
        <label>{L==="kn" ? "ಹೆಸರು (English)" : "Name (English)"}<br/>
          <input value={nameEn} onChange={e=>setNameEn(e.target.value)} />
        </label>
      </div>
      <div style={{marginBottom:8}}>
        <label>{L==="kn" ? "ಹೆಸರು (ಕನ್ನಡ)" : "Name (Kannada)"}<br/>
          <input value={nameKn} onChange={e=>setNameKn(e.target.value)} />
        </label>
      </div>
      <div style={{marginBottom:8}}>
        <label>Phone<br/>
          <input value={phone} onChange={e=>setPhone(e.target.value)} />
        </label>
      </div>
      <button onClick={handleBook}>{L==="kn" ? "ಬುಕ್ ಮಾಡಿ" : "Book"}</button>
      <div style={{marginTop:12}}>{message}</div>
    </div>
  );
}
