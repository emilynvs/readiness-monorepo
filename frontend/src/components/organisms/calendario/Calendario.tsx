import FullCalendar from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch"; // YOUR THEME
import dayGridPlugin from "@fullcalendar/react/daygrid";

// stylesheets
import "@fullcalendar/react/skeleton.css"; // ALWAYS NEED SKELETON
import "@fullcalendar/react/themes/monarch/theme.css"; // YOUR THEME
import "@fullcalendar/react/themes/monarch/palettes/purple.css"; // YOUR THEME'S PALETTE
import { useState } from "react";
import Button from "@/components/atoms/button/button";

export default function Calendar(event: any) {
  const [weekends, setWeekends] = useState(false);

  const handleDateClick = (info: any) => {
    alert(info.dateStr);
  };

  return (
    <>
      <Button
        onClick={() => setWeekends(!weekends)}
        label={weekends ? "Remover fim de semana" : "Adicionar fim de semana"}
      />
      <button></button>
      <FullCalendar
        plugins={[themePlugin, dayGridPlugin]}
        initialView="dayGridMonth"
        events={[{ title: "É MESMO É?", date: "2026-11-10" }]}
        dateClick={handleDateClick}
        weekends={weekends}
      />
    </>
  );
}
