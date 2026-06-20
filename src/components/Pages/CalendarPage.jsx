import React, { useState } from 'react';
import MainLayout from '../Layout/MainLayout';
import Calendar from '../Dashboard/Calendar';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  return (
    <MainLayout>
      <div className="space-y-4 sm:space-y-6 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-oric-navy flex items-center gap-2">
              <CalendarIcon size={24} className="text-oric-royal" />
              Calendar
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Manage your deadlines, events, and important dates
            </p>
          </div>
          <button className="px-4 py-2 bg-oric-royal text-white rounded-xl hover:bg-oric-blue transition text-sm font-medium flex items-center gap-1 shadow-oric-hover">
            <Plus size={16} />
            Add Event
          </button>
        </div>

        {/* Calendar */}
        <Calendar onDateSelect={handleDateSelect} />
      </div>
    </MainLayout>
  );
};

export default CalendarPage;