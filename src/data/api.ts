const API_BASE_URL = 'http://localhost:8081/api';

export const fetchStats = async () => {
    const response = await fetch(`${API_BASE_URL}/stats`);
    return response.json();
};

export const fetchAppointments = async () => {
    const response = await fetch(`${API_BASE_URL}/appointments`);
    return response.json();
};

export const fetchClients = async () => {
    const response = await fetch(`${API_BASE_URL}/clients`);
    return response.json();
};

export const fetchServices = async () => {
    const response = await fetch(`${API_BASE_URL}/services`);
    return response.json();
};

export const fetchBarbers = async () => {
    const response = await fetch(`${API_BASE_URL}/barbers`);
    return response.json();
};
