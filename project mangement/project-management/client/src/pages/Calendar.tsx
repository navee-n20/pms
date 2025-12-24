import { useState } from "react";
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  format, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/lib/mockData";

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const firstDayOfMonth = startOfMonth(currentMonth);
  const lastDayOfMonth = endOfMonth(currentMonth);
  const startDate = startOfWeek(firstDayOfMonth);
  const endDate = endOfWeek(lastDayOfMonth);

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const today = () => setCurrentMonth(new Date());

  // Collect all events from tasks and milestones
  const events = PROJECTS.flatMap(p => [
    ...p.milestones.map(m => ({
      id: m.id,
      title: m.title,
      date: new Date(m.dueDate), // In a real app, parse this properly if it's string
      type: 'milestone',
      project: p.title
    })),
    ...p.milestones.flatMap(m => m.taskLists.flatMap(tl => tl.tasks.map(t => ({
      id: t.id,
      title: t.title,
      date: new Date(t.dueDate),
      type: 'task',
      project: p.title
    }))))
  ]);

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-foreground">Calendar</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-md border bg-card shadow-sm">
            <Button variant="ghost" size="icon" onClick={prevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="px-4 font-semibold w-32 text-center">
              {format(currentMonth, "MMMM yyyy")}
            </div>
            <Button variant="ghost" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="outline" onClick={today}>Today</Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Event
          </Button>
        </div>
      </div>

      <div className="flex-1 rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col">
        <div className="grid grid-cols-7 border-b bg-muted/30">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="py-3 text-center text-sm font-semibold text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-7 grid-rows-5 lg:grid-rows-5">
          {days.map((day, dayIdx) => {
             // Mock filtering: In a real app, ensure date parsing matches
             // For mockup, let's randomly assign some events if date matches or just visually show structure
             // Since mock data dates are "YYYY-MM-DD" strings, we'll try to match vaguely for demo
             const dayEvents = events.filter(e => isSameDay(day, new Date(2025, 0, 15)) || isSameDay(day, new Date(2025, 0, 20))); 
             
             // Actually let's just create some dummy events for the visuals since mock data is static dates
             const visualEvents = [
                 isSameDay(day, new Date(2025, 1, 15)) ? { title: "Phase 1 Deadline", type: "milestone" } : null,
                 isSameDay(day, new Date(2025, 1, 10)) ? { title: "Homepage Hero", type: "task" } : null,
                 isSameDay(day, new Date(2025, 1, 28)) ? { title: "Phase 2 Review", type: "milestone" } : null,
                 isSameDay(day, new Date(2025, 1, 20)) ? { title: "Auth API", type: "task" } : null,
             ].filter(Boolean);

            return (
              <div
                key={day.toString()}
                className={`min-h-[100px] border-b border-r p-2 transition-colors hover:bg-muted/20 ${
                  !isSameMonth(day, currentMonth) ? "bg-muted/10 text-muted-foreground" : ""
                } ${isSameDay(day, new Date()) ? "bg-primary/5" : ""}`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-sm font-medium h-7 w-7 flex items-center justify-center rounded-full ${
                    isSameDay(day, new Date()) ? "bg-primary text-primary-foreground" : ""
                  }`}>
                    {format(day, "d")}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                   {visualEvents.map((event: any, idx) => (
                      <div key={idx} className={`text-xs px-2 py-1 rounded truncate cursor-pointer ${
                          event.type === 'milestone' 
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-l-2 border-purple-500' 
                          : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-l-2 border-blue-500'
                      }`}>
                          {event.title}
                      </div>
                   ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
