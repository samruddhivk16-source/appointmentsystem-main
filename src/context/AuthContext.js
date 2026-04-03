import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem('users');
    return stored ? JSON.parse(stored) : [];
  });
  const [doctors, setDoctors] = useState(() => {
    const defaultDoctors = [
      { id: 1, name: 'Dr. John Doe', specialty: 'Cardiology', experience: 10, fees: 500, availability: ['Mon-Fri 9-5'], image: '/doctor1.png' },
      { id: 2, name: 'Dr. Jane Smith', specialty: 'Dermatology', experience: 8, fees: 400, availability: ['Tue-Thu 10-4'], image: '/doctor2.png' },
      { id: 3, name: 'Dr. Neha Mehta', specialty: 'Neurology', experience: 12, fees: 600, availability: ['Mon-Wed 9-3'], image: '/doctor3.png' },
      // Add more mock doctors
    ];

    const stored = localStorage.getItem('doctors');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // merge defaults, avoid duplicates
        defaultDoctors.forEach(def => {
          if (!parsed.find(d => d.id === def.id)) {
            parsed.push(def);
          }
        });
        return parsed;
      } catch (err) {
        console.error('Failed to parse stored doctors', err);
        return defaultDoctors;
      }
    }
    return defaultDoctors;
  });
  const [appointments, setAppointments] = useState(() => {
    const stored = localStorage.getItem('appointments');
    return stored ? JSON.parse(stored) : [];
  });
  const [bookingMode, setBookingMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  const register = (userData) => {
    const newUser = { ...userData, id: Date.now() };
    setUsers([...users, newUser]);
    setUser(newUser);
  };

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setBookingMode(false);
  };

  const bookAppointment = (appointmentData) => {
    const newAppointment = { ...appointmentData, id: Date.now(), status: 'booked' };
    setAppointments([...appointments, newAppointment]);
  };

  const updateAppointment = (id, updates) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, ...updates } : app));
  };

  return (
    <AuthContext.Provider value={{
      user,
      users,
      doctors,
      appointments,
      bookingMode,
      register,
      login,
      logout,
      bookAppointment,
      updateAppointment,
      setDoctors,
      setBookingMode
    }}>
      {children}
    </AuthContext.Provider>
  );
};