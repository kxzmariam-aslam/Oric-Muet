import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Activity } from 'lucide-react';

const Calendar = ({ onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Events with proper colors
  const events = [
    { 
      id: 1, 
      title: 'Research Grant Deadline', 
      date: 15, 
      type: 'deadline', 
      color: '#EF4444',
      bgColor: '#FEE2E2',
      time: '11:59 PM',
      location: 'Online'
    },
    { 
      id: 2, 
      title: 'Career Development Webinar', 
      date: 20, 
      type: 'webinar', 
      color: '#2563EB',
      bgColor: '#DBEAFE',
      time: '2:00 PM',
      location: 'Zoom Meeting'
    },
    { 
      id: 3, 
      title: 'Scholarship Application Due', 
      date: 25, 
      type: 'deadline', 
      color: '#EF4444',
      bgColor: '#FEE2E2',
      time: '11:59 PM',
      location: 'Online'
    },
    { 
      id: 4, 
      title: 'Internship Interview', 
      date: 28, 
      type: 'interview', 
      color: '#10B981',
      bgColor: '#D1FAE5',
      time: '10:00 AM',
      location: 'Systems Limited Office'
    },
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(date);
    if (onDateSelect) onDateSelect(date);
  };

  const getEventsForDay = (day) => {
    return events.filter(event => event.date === day);
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const today = new Date();

  const isToday = (day) => {
    return today.getDate() === day &&
           today.getMonth() === currentDate.getMonth() &&
           today.getFullYear() === currentDate.getFullYear();
  };

  const isSelected = (day) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day &&
           selectedDate.getMonth() === currentDate.getMonth() &&
           selectedDate.getFullYear() === currentDate.getFullYear();
  };

  const selectedDayEvents = selectedDate ? events.filter(e => e.date === selectedDate.getDate()) : [];

  return (
    <div className="bg-white rounded-2xl shadow-oric border border-gray-100 overflow-hidden max-w-3xl mx-auto">
      {/* ===== HEADER ===== */}
      <div className="p-3 sm:p-4 bg-gradient-to-r from-oric-navy via-oric-blue to-oric-royal">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <CalendarIcon size={16} className="sm:text-[20px] text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm sm:text-base">Calendar</h3>
              <p className="text-oric-light-blue text-[10px] sm:text-xs">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</p>
            </div>
          </div>
          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-white/20 transition-colors text-white"
            >
              <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
            </button>
            <span className="text-xs sm:text-sm font-semibold text-white min-w-[70px] sm:min-w-[100px] text-center">
              {monthNames[currentDate.getMonth()]}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-1.5 sm:p-2 rounded-xl hover:bg-white/20 transition-colors text-white"
            >
              <ChevronRight size={16} className="sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ===== CALENDAR GRID ===== */}
      <div className="p-3 sm:p-4">
        {/* Day Names */}
        <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1 sm:mb-2">
          {dayNames.map((day, index) => (
            <div
              key={index}
              className="text-center text-[10px] sm:text-xs font-semibold text-gray-400 py-1 sm:py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
          {Array.from({ length: firstDay }).map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square rounded-lg sm:rounded-xl bg-gray-50/50" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const dayEvents = getEventsForDay(day);
            const isTodayDay = isToday(day);
            const isSelectedDay = isSelected(day);

            return (
              <button
                key={day}
                onClick={() => handleDateClick(day)}
                className={`
                  aspect-square rounded-lg sm:rounded-xl flex flex-col items-center justify-center
                  transition-all duration-200 relative text-xs sm:text-sm
                  ${isSelectedDay 
                    ? 'bg-oric-royal text-white shadow-oric-lg scale-95' 
                    : isTodayDay
                    ? 'bg-oric-light-blue text-oric-navy border-2 border-oric-royal'
                    : 'hover:bg-oric-light-blue/50 text-gray-700'
                  }
                `}
              >
                <span className={`font-medium ${isSelectedDay ? 'text-white' : ''}`}>
                  {day}
                </span>
                {dayEvents.length > 0 && !isSelectedDay && (
                  <div className="flex gap-0.5 mt-0.5">
                    {dayEvents.slice(0, 2).map((event, idx) => (
                      <div
                        key={idx}
                        className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full"
                        style={{ backgroundColor: event.color }}
                      />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== SELECTED DAY EVENTS ===== */}
      {selectedDate && (
        <div className="border-t border-gray-100 bg-gray-50/50">
          <div className="p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-2 sm:mb-3">
              <Clock size={14} className="sm:w-4 sm:h-4 text-oric-royal" />
              <h4 className="font-semibold text-gray-800 text-xs sm:text-sm">
                {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric'
                })}
              </h4>
            </div>

            {selectedDayEvents.length > 0 ? (
              <div className="space-y-1.5 sm:space-y-2">
                {selectedDayEvents.map((event, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-lg sm:rounded-xl p-2 sm:p-3 shadow-sm border-l-4 hover:shadow-md transition"
                    style={{ borderLeftColor: event.color }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-800 text-xs sm:text-sm">{event.title}</h5>
                        <div className="flex flex-wrap gap-2 sm:gap-3 mt-0.5 sm:mt-1">
                          <span className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-1">
                            <Clock size={10} className="sm:w-3 sm:h-3" />
                            {event.time}
                          </span>
                          <span className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-1">
                            <MapPin size={10} className="sm:w-3 sm:h-3" />
                            {event.location}
                          </span>
                          <span 
                            className="text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: event.color }}
                          >
                            {event.type}
                          </span>
                        </div>
                      </div>
                      <button className="text-oric-royal text-[10px] sm:text-xs hover:text-oric-navy font-medium">
                        View →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3 sm:py-4">
                <div className="text-2xl sm:text-3xl mb-1">📭</div>
                <p className="text-gray-400 text-xs sm:text-sm">No events on this day</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== UPCOMING EVENTS TICKER ===== */}
      <div className="border-t border-gray-100 bg-gradient-to-r from-oric-light-blue/30 to-white p-2 sm:p-3">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto">
          <div className="flex items-center gap-1 flex-shrink-0">
            <Activity size={12} className="sm:w-3.5 sm:h-3.5 text-oric-royal" />
            <span className="text-[10px] sm:text-xs font-medium text-oric-navy">Upcoming:</span>
          </div>
          <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-1">
            {events.slice(0, 4).map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-1.5 sm:gap-2 bg-white px-2 sm:px-3 py-1 rounded-full shadow-sm flex-shrink-0 border border-gray-100"
              >
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: event.color }} />
                <span className="text-[9px] sm:text-xs text-gray-700 whitespace-nowrap">{event.title}</span>
                <span className="text-[8px] sm:text-[10px] text-gray-400">{event.date} {monthNames[currentDate.getMonth()].slice(0,3)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;