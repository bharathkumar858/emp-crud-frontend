import { useState } from "react";
import { addEmp } from "../services/EmpService";

function AddEmp() {

    const [name, setName] = useState("");
    const [desg, setDesg] = useState("");
    const [salary, setSalary] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        // Convert salary to number (important)
        const employee = {
            name,
            desg,
            salary: Number(salary)
        };

        addEmp(employee)
            .then(() => {
                alert("Employee Added Successfully...");
                setName("");
                setDesg("");
                setSalary("");
            })
            .catch(error => console.error(error));
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Employee</h2>

            <label htmlFor="name">Enter Emp Name: </label>
            <input
                id="name"
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <br />

            <label htmlFor="desg">Enter Emp Designation: </label>
            <input
                id="desg"
                type="text"
                placeholder="Enter Designation"
                value={desg}
                onChange={(e) => setDesg(e.target.value)}
                required
            />
            <br />

            <label htmlFor="salary">Enter Emp Salary: </label>
            <input
                id="salary"
                type="number"
                placeholder="Enter Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                required
            />
            <br />

            <button type="submit">Add Emp</button>
        </form>
    );
}

export default AddEmp;