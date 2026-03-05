import React, { useEffect, useState } from "react";
import { getAllEmployees, deleteEmployee } from "../services/EmpService";

function EmployeeList() {

  const [emp, setEmp] = useState([]);

  const loadEmp = () => {
    getAllEmployees()
      .then(res => {
        console.log(res.data);
        setEmp(res.data);
      })
      .catch(error => console.error(error));
  };

  useEffect(() => {
    loadEmp();
  }, []);

  const handleDelete = (id) => {
    deleteEmployee(id)
      .then(() => loadEmp())
      .catch(error => console.error(error));
  };

  return (
    <div>
      <h3>Employee List</h3>

      {emp.length === 0 ? (
        <p>No employees found</p>
      ) : (
        emp.map(e => (
          <div key={e.id}>
            {e.name} - {e.desg} - {e.salary}

            <button onClick={() => handleDelete(e.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default EmployeeList;