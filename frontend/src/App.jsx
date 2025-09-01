import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Выпадающий список
function Dropdown({ options, onChange }) {
  return (
    <select onChange={(e) => onChange(e.target.value)} className="dropdown">
      <option value="">Все</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

// Таблица сотрудников
function EmployeeTable({ employees }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Отдел</th>
          <th>Роль</th>
          <th>Зарплата</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(emp => (
          <tr key={emp.id}>
            <td>{emp.name}</td>
            <td>{emp.department}</td>
            <td>{emp.role}</td>
            <td>{emp.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Главный компонент
function App() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/employees/")
      .then(res => setEmployees(res.data));
  }, []);

  const filtered = department ? employees.filter(e => e.department === department) : employees;
  const departments = [...new Set(employees.map(e => e.department))];

  return (
    <div className="container">
      <h1>Сотрудники</h1>
      <Dropdown options={departments} onChange={setDepartment} />
      <EmployeeTable employees={filtered} />
    </div>
  );
}

export default App;
