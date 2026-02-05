import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';

interface DashboardProps {
  theme: 'light' | 'dark';
}

const Dashboard: React.FC<DashboardProps> = ({ theme }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showTimeInModal, setShowTimeInModal] = useState(false);
  const [showTimeOutModal, setShowTimeOutModal] = useState(false);
  const [timeInData, setTimeInData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: ''
  });
  const [timeOutData, setTimeOutData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: ''
  });
  const [timeRecords, setTimeRecords] = useState<Array<{
    id: number;
    date: string;
    timeIn: string;
    timeOut: string;
    type: 'Time In' | 'Time Out';
    timestamp: string;
  }>>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
  };

  const handleClockIn = () => {
    setShowTimeInModal(true);
  };

  const handleClockOut = () => {
    setShowTimeOutModal(true);
  };

  const handleTimeInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord = {
      id: Date.now(),
      date: timeInData.date,
      timeIn: timeInData.time,
      timeOut: '',
      type: 'Time In' as const,
      timestamp: new Date().toLocaleString()
    };
    setTimeRecords([newRecord, ...timeRecords]);
    console.log('Time In:', timeInData);
    // TODO: Send to backend
    setShowTimeInModal(false);
    setTimeInData({ date: new Date().toISOString().split('T')[0], time: '' });
    
    Swal.fire({
      icon: 'success',
      title: 'Time In Recorded!',
      text: `Successfully recorded at ${timeInData.time}`,
      timer: 2000,
      showConfirmButton: false
    });
  };

  const handleTimeOutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord = {
      id: Date.now(),
      date: timeOutData.date,
      timeIn: '',
      timeOut: timeOutData.time,
      type: 'Time Out' as const,
      timestamp: new Date().toLocaleString()
    };
    setTimeRecords([newRecord, ...timeRecords]);
    console.log('Time Out:', timeOutData);
    // TODO: Send to backend
    setShowTimeOutModal(false);
    setTimeOutData({ date: new Date().toISOString().split('T')[0], time: '' });
    
    Swal.fire({
      icon: 'success',
      title: 'Time Out Recorded!',
      text: `Successfully recorded at ${timeOutData.time}`,
      timer: 2000,
      showConfirmButton: false
    });
  };

  const recentAttendance = [
    { date: 'Feb 5, 2026', clockIn: 'Not clocked in', clockOut: 'Pending', hours: '—', status: 'Incomplete' },
    { date: 'Feb 4, 2026', clockIn: '09:15 AM', clockOut: '06:00 PM', hours: '8.75 hrs', status: 'Late' },
    { date: 'Feb 3, 2026', clockIn: '08:45 AM', clockOut: '05:30 PM', hours: '8.75 hrs', status: 'Present' },
    { date: 'Feb 2, 2026', clockIn: '08:30 AM', clockOut: '05:00 PM', hours: '8.5 hrs', status: 'Present' },
    { date: 'Jan 31, 2026', clockIn: '09:30 AM', clockOut: '06:15 PM', hours: '8.75 hrs', status: 'Late' },
  ];

  return (
    <div className="h-full w-full overflow-auto">
      <div className="p-4">
        {/* Date and Time Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className={`p-6 rounded-xl shadow-md border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center mb-3">
            <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className={`text-base font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Today's Date</h3>
          </div>
          <p className={`text-2xl md:text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{formatDate(currentTime)}</p>
        </div>
        
        <div className={`p-6 rounded-xl shadow-md border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center mb-3">
            <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className={`text-base font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Current Time</h3>
          </div>
          <p className={`text-2xl md:text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{formatTime(currentTime)}</p>
        </div>
      </div>

      {/* Time Recording */}
      <div className={`p-6 rounded-xl shadow-md border mb-6 ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Time Recording</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={handleClockIn}
            className="flex items-center justify-center px-6 py-4 rounded-lg font-semibold text-lg transition bg-gray-900 text-white hover:bg-gray-800"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Time In
          </button>
          
          <button
            onClick={handleClockOut}
            className="flex items-center justify-center px-6 py-4 rounded-lg font-semibold text-lg transition bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Time Out
          </button>
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="bg-blue-50 p-6 rounded-xl shadow-md border border-blue-100 mb-6">
        <h3 className="text-base font-medium text-gray-700 mb-2">Weekly Summary</h3>
        <p className="text-4xl md:text-5xl font-bold text-blue-600 mb-1">34.75 hours</p>
        <p className="text-sm text-gray-600">Total hours worked this week</p>
      </div>

      {/* Attendance Records */}
      <div className={`p-6 rounded-xl shadow-md border ${theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Attendance Records</h3>
        {timeRecords.length === 0 && recentAttendance.length === 0 ? (
          <p className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            No attendance records yet. Click Time In or Time Out to add entries.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <th className={`text-left py-3 px-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Date</th>
                  <th className={`text-left py-3 px-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Type</th>
                  <th className={`text-left py-3 px-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Time In</th>
                  <th className={`text-left py-3 px-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Time Out</th>
                  <th className={`text-left py-3 px-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Status</th>
                  <th className={`text-left py-3 px-2 text-sm font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Recorded At</th>
                </tr>
              </thead>
              <tbody>
                {timeRecords.map((record) => (
                  <tr key={record.id} className={`border-b ${theme === 'dark' ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-100 hover:bg-gray-50'}`}>
                    <td className={`py-3 px-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>{record.date}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        record.type === 'Time In' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {record.type}
                      </span>
                    </td>
                    <td className={`py-3 px-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {record.timeIn || '—'}
                    </td>
                    <td className={`py-3 px-2 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-900'}`}>
                      {record.timeOut || '—'}
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        record.timeIn && record.timeOut 
                          ? 'bg-green-100 text-green-800' 
                          : record.timeIn 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {record.timeIn && record.timeOut ? 'Present' : record.timeIn ? 'In Progress' : 'Pending'}
                      </span>
                    </td>
                    <td className={`py-3 px-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {record.timestamp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Time In Modal */}
      {showTimeInModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`rounded-lg p-6 w-full max-w-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Time In</h2>
              <button
                onClick={() => setShowTimeInModal(false)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleTimeInSubmit}>
              <div className="mb-4">
                <label className={`block mb-2 font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Date
                </label>
                <input
                  type="date"
                  value={timeInData.date}
                  onChange={(e) => setTimeInData({ ...timeInData, date: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  required
                />
              </div>
              <div className="mb-6">
                <label className={`block mb-2 font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Time In
                </label>
                <input
                  type="time"
                  value={timeInData.time}
                  onChange={(e) => setTimeInData({ ...timeInData, time: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowTimeInModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Time Out Modal */}
      {showTimeOutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`rounded-lg p-6 w-full max-w-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Time Out</h2>
              <button
                onClick={() => setShowTimeOutModal(false)}
                className={`text-2xl ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-700'}`}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleTimeOutSubmit}>
              <div className="mb-4">
                <label className={`block mb-2 font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Date
                </label>
                <input
                  type="date"
                  value={timeOutData.date}
                  onChange={(e) => setTimeOutData({ ...timeOutData, date: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  required
                />
              </div>
              <div className="mb-6">
                <label className={`block mb-2 font-semibold ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Time Out
                </label>
                <input
                  type="time"
                  value={timeOutData.time}
                  onChange={(e) => setTimeOutData({ ...timeOutData, time: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowTimeOutModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default Dashboard;
