import { ru } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button, Calendar, Popover, PopoverContent, PopoverTrigger } from '@/shared/ui';

// The grid uses UTC to preserve date-only labels. The server resolves the actual boundaries.
const parseDay = (day: string) => new Date(`${day}T00:00:00Z`);
const toDay = (date: Date) =>
  `${String(date.getFullYear()).padStart(4, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function DateRangePicker({
  from,
  to,
  describedBy,
  today,
  onChange,
}: {
  from?: string;
  to?: string;
  describedBy: string;
  today: string;
  onChange: (from: string, to: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState<Date>();
  const todayDate = parseDay(today);
  const start = from && from < today ? from : undefined;
  const end = to && to < today ? to : undefined;
  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          const selectedDay = end ?? start;
          setMonth(selectedDay ? parseDay(selectedDay) : undefined);
        }
        setOpen(nextOpen);
      }}
    >
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Выбрать даты в календаре"
            aria-describedby={describedBy}
          />
        }
      >
        <CalendarIcon />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto">
        <Calendar
          locale={ru}
          timeZone="UTC"
          today={todayDate}
          disabled={{ after: new Date(+todayDate - 86_400_000) }}
          mode="range"
          month={month ?? todayDate}
          onMonthChange={setMonth}
          selected={
            start
              ? { from: parseDay(start), to: end && end >= start ? parseDay(end) : undefined }
              : undefined
          }
          onSelect={(range) => {
            // A click before the current start restarts the range; the wire pair is always ordered.
            const [start, end] =
              range?.from && range.to && range.from > range.to
                ? [range.to, range.from]
                : [range?.from, range?.to];
            onChange(start ? toDay(start) : '', end ? toDay(end) : '');
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
