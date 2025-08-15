'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mail, Loader2, XCircle, CheckCircle2, Circle } from 'lucide-react';
import HomeNavbar from '../components/HomeNavbar'; // Assuming a common navbar component
import Footer from '../components/Footer'; // Assuming a common footer component

/**
 * A Next.js client component for displaying a user's notifications.
 * It fetches notifications from the backend, displays them, and provides
 * functionality to mark them as read.
 */
const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetches the notifications from the backend API.
   * This is a memoized callback to prevent unnecessary re-creations.
   */
  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    if (!token) {
      setError("User not authenticated.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://customer-behaviour-app.onrender.com/notifications", {
        headers: {
          "Authorization": `Bearer ${token}`
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch notifications.");
      }

      const data = await response.json();
      setNotifications(data.notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
      setError(null);
    } catch (err) {
      console.error("Error fetching notifications:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Marks a specific notification as read by sending a PATCH request.
   * It also optimistically updates the local state for a faster UI response.
   */
  const handleMarkAsRead = async (notificationId) => {
    // Optimistic update: mark the notification as read locally
    setNotifications(prevNotifications =>
      prevNotifications.map(note =>
        note.id === notificationId ? { ...note, read: true } : note
      )
    );

    const token = localStorage.getItem('token');
    if (!token) {
      return;
    }

    try {
      const response = await fetch(
        `https://customer-behaviour-app.onrender.com/notifications/read/${notificationId}`,
        {
          method: 'PATCH',
          headers: {
            "Authorization": `Bearer ${token}`
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to mark notification as read.");
      }
      // If the backend call succeeds, no further action is needed since state was already updated
      console.log(`Notification ${notificationId} marked as read.`);
    } catch (err) {
      console.error("Error marking notification as read:", err);
      // Revert the optimistic update if the API call fails
      setNotifications(prevNotifications =>
        prevNotifications.map(note =>
          note.id === notificationId ? { ...note, read: false } : note
        )
      );
    }
  };

  /**
   * Trigger the initial fetch on component mount.
   */
  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  /**
   * Helper function to format the timestamp
   */
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <>
      <HomeNavbar />
      <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center space-x-4">
            <Mail className="text-purple-600" size={48} />
            <h1 className="text-4xl font-extrabold text-gray-800">Your Notifications</h1>
          </div>
          
          {/* Main Content */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10">
              <Loader2 className="animate-spin text-purple-500" size={48} />
              <p className="mt-4 text-gray-600 font-semibold">Loading notifications...</p>
            </div>
          ) : error ? (
            <div className="text-center p-6 bg-red-100 border border-red-300 rounded-lg shadow-inner">
              <XCircle className="text-red-500 mx-auto mb-4" size={48} />
              <h2 className="text-2xl font-semibold text-red-700">Error</h2>
              <p className="mt-2 text-gray-700">{error}</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center p-6 bg-gray-100 border border-gray-300 rounded-lg shadow-inner">
              <CheckCircle2 className="text-gray-500 mx-auto mb-4" size={48} />
              <h2 className="text-2xl font-semibold text-gray-700">No New Notifications</h2>
              <p className="mt-2 text-gray-500">You're all caught up!</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {notifications.map((note) => (
                <li
                  key={note.id}
                  className={`p-5 rounded-xl shadow-md transition-all duration-200 ${
                    note.read ? 'bg-gray-200 opacity-70' : 'bg-white hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className={`font-bold text-lg ${note.read ? 'text-gray-600' : 'text-gray-900'}`}>
                        {note.message}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {formatTimestamp(note.timestamp)}
                      </p>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {note.read ? (
                        <span className="text-green-500">
                          <CheckCircle2 size={20} />
                        </span>
                      ) : (
                        <button
                          onClick={() => handleMarkAsRead(note.id)}
                          className="flex items-center text-purple-600 hover:text-purple-800 transition-colors duration-200"
                        >
                          <Mail size={20} className="mr-1" />
                          Mark as Read
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotificationPage;
