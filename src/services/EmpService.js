import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/emp";

// Add employee
export const addEmp = (employee) => {
    return axios.post(`${API_BASE_URL}/add`, employee);
};

// Get all employees
export const getAllEmployees = () => {
    return axios.get(API_BASE_URL);
};

// Get employee by ID
export const getEmployeeById = (id) => {
    return axios.get(`${API_BASE_URL}/${id}`);
};

// Update employee
export const updateEmployee = (id, employee) => {
    return axios.put(`${API_BASE_URL}/${id}`, employee);
};

// Delete employee
export const deleteEmployee = (id) => {
    return axios.delete(`${API_BASE_URL}/${id}`);
};