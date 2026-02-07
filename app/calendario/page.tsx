"use client";

import * as React from "react";
import { AppShell } from "@/components/AppShell";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Avatar } from "@heroui/avatar";

const agenda = [
  {
    id: "1",
    title: "Conferencia de Design",
    time: "Hoje, 07:19",
    place: "Mission Suite 157",
    city: "Meaghanberg",
    avatars: ["A", "B", "C"],
    color: "bg-indigo-500"
  },
  {
    id: "2",
    title: "Festival de fim de semana",
    time: "16 Outubro 2019, 17:00",
    place: "Moore Flats Suite 158",
    city: "Sweden",
    avatars: ["M", "R"],
    color: "bg-pink-500"
  },
  {
    id: "3",
    title: "Glastonbury Festival",
    time: "20-22 Outubro 2019, 20:00",
    place: "Walter Road Apt. 571",
    city: "Turks and Caicos",
    avatars: ["T", "S", "P", "L"],
    color: "bg-orange-400"
  },
  {
    id: "4",
    title: "Ultra Europe 2019",
    time: "25 Outubro 2019, 22:00",
    place: "Satterfield Tunnel",
    city: "San Marino",
    avatars: ["D", "E", "F"],
    color: "bg-blue-500"
  }
];

const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Marco",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro"
];

const days = ["SEG", "TER", "QUA", "QUI", "SEX", "SAB", "DOM"];

type CalendarEvent = {
  id: string;
  title: string;
  startDay: number;
  endDay: number;
  color: string;
};

function dateValue(date: Date) {
  return (
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  );
}

function buildCalendar(cursor: Date) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - startOffset);
  const weeks: Date[][] = [];

  for (let week = 0; week < 6; week += 1) {
    const daysOfWeek: Date[] = [];
    for (let day = 0; day < 7; day += 1) {
      const current = new Date(start);
      current.setDate(start.getDate() + week * 7 + day);
      daysOfWeek.push(current);
    }
    weeks.push(daysOfWeek);
  }

  return weeks;
}

function IconChevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      {direction === "left" ? (
        <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
      ) : (
        <path d="M9 18l6-6-6-6" strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function CalendarioPage() {
  const today = React.useMemo(() => new Date(), []);
  const [cursor, setCursor] = React.useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [view, setView] = React.useState("Mes");

  const calendarWeeks = React.useMemo(() => buildCalendar(cursor), [cursor]);

  const monthEvents = React.useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const events: CalendarEvent[] = [
      {
        id: "design",
        title: "Conferencia de Design",
        startDay: 8,
        endDay: 8,
        color: "bg-violet-100 text-violet-700"
      },
      {
        id: "weekend",
        title: "Festival de fim de semana",
        startDay: 16,
        endDay: 16,
        color: "bg-pink-100 text-pink-600"
      },
      {
        id: "glasto",
        title: "Glastonbury Festival",
        startDay: 20,
        endDay: 22,
        color: "bg-orange-100 text-orange-600"
      },
      {
        id: "ultra",
        title: "Ultra Europe",
        startDay: 25,
        endDay: 25,
        color: "bg-blue-100 text-blue-600"
      }
    ];

    return events.map((event) => {
      const start = new Date(year, month, event.startDay);
      const end = new Date(year, month, event.endDay);
      return {
        ...event,
        start,
        end,
        startValue: dateValue(start),
        endValue: dateValue(end)
      };
    });
  }, [cursor]);

  const monthLabel = `${monthNames[cursor.getMonth()]} ${cursor.getFullYear()}`;
  const todayValue = dateValue(today);

  return (
    <AppShell
      title="Calendario"
      subtitle="Agenda e eventos"
      activeLabel="Calendario"
      searchPlaceholder="Buscar eventos"
    >
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <Card className="border border-slate-200 shadow-none rounded-sm">
          <CardBody className="gap-4">
            <Button color="primary" radius="md" className="w-full">
              + Adicionar novo evento
            </Button>

            <div>
              <p className="text-sm font-semibold">Voce vai participar</p>
              <div className="mt-4 space-y-4">
                {agenda.map((event) => (
                  <div
                    key={event.id}
                    className="flex gap-3 border-b border-slate-100 pb-4"
                  >
                    <div className={`h-12 w-12 rounded-sm ${event.color}`} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{event.title}</p>
                      <p className="text-xs text-muted">{event.time}</p>
                      <p className="text-xs text-muted">{event.place}</p>
                      <p className="text-xs text-muted">{event.city}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {event.avatars.map((letter) => (
                            <Avatar
                              key={letter}
                              name={letter}
                              className="h-6 w-6 border-2 border-white bg-slate-800 text-[10px] text-white"
                            />
                          ))}
                        </div>
                        <Chip size="sm" variant="flat">
                          {event.avatars.length}+
                        </Chip>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button radius="md" variant="flat">
              Ver mais
            </Button>
          </CardBody>
        </Card>

        <Card className="border border-slate-200 shadow-none rounded-sm">
          <CardBody className="gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-muted">Hoje</p>
                <div className="mt-1 flex items-center gap-2">
                  <Button
                    isIconOnly
                    size="sm"
                    radius="md"
                    variant="light"
                    onPress={() =>
                      setCursor(
                        (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                      )
                    }
                  >
                    <IconChevron direction="left" />
                  </Button>
                  <p className="text-lg font-semibold">{monthLabel}</p>
                  <Button
                    isIconOnly
                    size="sm"
                    radius="md"
                    variant="light"
                    onPress={() =>
                      setCursor(
                        (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                      )
                    }
                  >
                    <IconChevron direction="right" />
                  </Button>
                  <Button
                    size="sm"
                    radius="md"
                    variant="flat"
                    onPress={() =>
                      setCursor(new Date(today.getFullYear(), today.getMonth(), 1))
                    }
                  >
                    Hoje
                  </Button>
                </div>
              </div>
              <div className="flex items-center overflow-hidden rounded-sm border border-slate-200">
                {["Dia", "Semana", "Mes"].map((label) => (
                  <Button
                    key={label}
                    size="sm"
                    radius="none"
                    variant={view === label ? "solid" : "light"}
                    color={view === label ? "primary" : "default"}
                    className="rounded-none"
                    onPress={() => setView(label)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-sm border border-slate-200">
              <div className="grid grid-cols-7 bg-slate-50 text-xs font-semibold text-muted">
                {days.map((day) => (
                  <div key={day} className="px-4 py-3 text-center">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-rows-6">
                {calendarWeeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="grid grid-cols-7">
                    {week.map((date, index) => {
                      const dayValue = dateValue(date);
                      const isCurrentMonth = date.getMonth() === cursor.getMonth();
                      const isToday = dayValue === todayValue;
                      const dayEvents = isCurrentMonth
                        ? monthEvents.filter(
                            (event) =>
                              dayValue >= event.startValue && dayValue <= event.endValue
                          )
                        : [];

                      return (
                        <div
                          key={`${weekIndex}-${index}`}
                          className={`relative h-24 border-b border-r border-slate-200 p-3 text-sm ${
                            isCurrentMonth ? "text-slate-700" : "text-slate-300"
                          }`}
                        >
                          <span
                            className={
                              isToday
                                ? "inline-flex h-6 w-6 items-center justify-center rounded-sm bg-slate-900 text-xs text-white"
                                : ""
                            }
                          >
                            {date.getDate()}
                          </span>
                          <div className="mt-2 space-y-1">
                            {dayEvents.slice(0, 2).map((event) => (
                              <div
                                key={event.id}
                                className={`truncate rounded-sm px-1.5 py-0.5 text-[10px] font-semibold ${event.color}`}
                              >
                                {event.title}
                              </div>
                            ))}
                            {dayEvents.length > 2 ? (
                              <span className="text-[10px] text-muted">
                                +{dayEvents.length - 2} eventos
                              </span>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </AppShell>
  );
}
