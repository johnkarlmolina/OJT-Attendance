import React, { useState } from 'react';

interface AttendanceRecord {
  id: number;
  date: string;
  timeIn: string;
  timeOut: string;
  status: 'Present' | 'Absent' | 'Late';
}

interface AttendanceHistoryProps {
  theme: 'light' | 'dark';
}

const AttendanceHistory: React.FC<AttendanceHistoryProps> = ({ theme }) => {
  const [records] = useState<AttendanceRecord[]>([
    // Sample data - replace with actual data
  ]);

  const getStatusBadgeClass = (status: string) => {
    const baseClass = "px-3 py-1 rounded-full text-xs font-semibold";
    switch (status) {
      case 'Present':
        return `${baseClass} bg-green-100 text-green-800`;
      case 'Absent':
        return `${baseClass} bg-red-100 text-red-800`;
      case 'Late':
        return `${baseClass} bg-yellow-100 text-yellow-800`;
      default:
        return baseClass;
    }
  };

  return (
    <div className="h-full w-full overflow-auto">
      <div className="p-4">
      <h1 className={`text-3xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Attendance History</h1>
      <div className="flex gap-3 mb-6">
        <input 
          type="date" 
          className={`px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
        />
        <input 
          type="date" 
          className={`px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
        />
        <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
          Filter
        </button>
      </div>
      <div className={`rounded-lg shadow-md overflow-x-auto ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <table className="w-full">
          <thead className={theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Time In</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Time Out</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan={4} className={`px-6 py-8 text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  No attendance records found
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr key={record.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4">{record.date}</td>
                  <td className="px-6 py-4">{record.timeIn}</td>
                  <td className="px-6 py-4">{record.timeOut}</td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadgeClass(record.status)}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      </div>
    </div>
  );
};

export default AttendanceHistory;
