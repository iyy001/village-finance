import { createContext, useContext, useState } from "react";

export const LABELS = {
  en: {
    appName: "Village Finance Records",
    records: "Records", paybacks: "Pay Back", insights: "Insights",
    addRecord: "Add Record", save: "Save", cancel: "Cancel",
    place: "Place", name: "Donor Name", amount: "Amount (₹)",
    ceremony: "Ceremony", date: "Date", payNow: "Pay Now",
    totalReceived: "Total Received", totalPaidBack: "Total Paid Back",
    pending: "Pending", paid: "Paid", partial: "Partial",
    switchLang: "தமிழ்",
  },
  ta: {
    appName: "ஊர் நிதி பதிவேடு",
    records: "பதிவுகள்", paybacks: "திருப்பிக் கொடு", insights: "தகவல்கள்",
    addRecord: "பதிவு சேர்", save: "சேமி", cancel: "ரத்து",
    place: "இடம்", name: "கொடையாளர் பெயர்", amount: "தொகை (₹)",
    ceremony: "விழா", date: "தேதி", payNow: "கொடு",
    totalReceived: "மொத்தம் பெற்றது", totalPaidBack: "திருப்பிக் கொடுத்தது",
    pending: "நிலுவை", paid: "கொடுத்தாச்சு", partial: "பகுதி",
    switchLang: "English",
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");
  const toggle = () => setLang((l) => (l === "en" ? "ta" : "en"));
  const t = LABELS[lang];
  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
