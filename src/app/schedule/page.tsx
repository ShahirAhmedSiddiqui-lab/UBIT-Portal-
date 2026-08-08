'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Calendar, Clock, MapPin, User, ChevronRight } from 'lucide-react';

const DAYS = [
  { id: 1, name: 'Monday' },
  { id: 2, name: 'Tuesday' },
  { id: 3, name: 'Wednesday' },
  { id: 4, name: 'Thursday' },
  { id: 5, name: 'Friday' },
];

export default function SchedulePage() {
  const { schedule } = useAuth();
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const daySchedule = schedule.filter(s => s.day_of_week === selectedDay);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-600" />
          Class Schedule & Timetable
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          BS CS 6th Semester • Timings and Lecture Rooms
        </p>
      </div>

      {/* Day Selector Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {DAYS.map(day => (
          <button
            key={day.id}
            onClick={() => setSelectedDay(day.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedDay === day.id
                ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            {day.name}
          </button>
        ))}
      </div>

      {/* Daily Chronological Cards */}
      <div className="space-y-3">
        {daySchedule.length > 0 ? (
          daySchedule.map((item) => (
            <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs flex items-start gap-4">
              <div className="bg-blue-50 text-blue-900 rounded-xl p-3 text-center shrink-0 min-w-[80px]">
                <div className="text-xs font-black">{item.start_time}</div>
                <div className="text-[10px] text-blue-700 font-medium">to {item.end_time}</div>
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                  {item.course_code}
                </span>
                <h3 className="text-xs font-bold text-gray-900 mt-1">{item.course_name}</h3>
                
                <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-gray-600">
                  <span className="flex items-center gap-1 font-medium">
                    <User className="w-3.5 h-3.5 text-gray-400" /> {item.teacher_name}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-rose-700">
                    <MapPin className="w-3.5 h-3.5" /> {item.room}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs font-semibold text-gray-500">
            No lectures scheduled for {DAYS.find(d => d.id === selectedDay)?.name}.
          </div>
        )}
      </div>
    </div>
  );
}
