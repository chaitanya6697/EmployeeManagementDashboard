import React, { useState } from "react";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [fltrEmployees, setFltrEmployees] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    gender: "",
    dob: "",
    state: "",
    status: "",
    profileImage: "",
  });
  const [editIndex, setEditIndex] = useState(-1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "profileImage") {
      let file = e.target.files[0];
      setFormData((prev) => ({ ...prev, [name]: URL.createObjectURL(file) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEmployee = {
      EmployeeID:
        editIndex === -1
          ? employees.length + 1
          : employees[editIndex].EmployeeID,
      ...formData,
      profileImage: formData.profileImage || "https://via.placeholder.com/50",
    };

    if (editIndex === -1) {
      setEmployees([...employees, newEmployee]);
    } else {
      const updatedEmployees = [...employees];
      updatedEmployees[editIndex] = newEmployee;
      setEmployees(updatedEmployees);
      setEditIndex(-1);
    }

    setFormData({
      fullName: "",
      gender: "",
      dob: "",
      state: "",
      status: "",
      profileImage: "",
    });
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setFormData(employees[index]);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updatedEmployees = employees.filter((_, i) => i !== index);
      setEmployees(updatedEmployees);
    }
  };

  // const handleSearch = (val) => {
  //   let searchKeys = ["fullName", "gender", "state", "status"];
  //   if (val) {
  //     searchKeys.forEach((element) => {
  //       let filteredEmpList = employees.filter((emp) => {
  //         return emp[element].includes(val);
  //       });

  //       if (filteredEmpList.length) {
  //         setFltrEmployees(filteredEmpList);
  //       }
  //     });
  //   } else {
  //     setFltrEmployees([]);
  //   }
  // };
  const handleSearch = (val) => {
    if (!val) {
      setFltrEmployees([]);
      return;
    }

    const searchKeys = ["fullName", "gender", "state", "status"];
    const searchTerm = val.toLowerCase(); // Case-insensitive search

    const filteredList = employees.filter((emp) => {
      // Check if ANY of the keys contain the search value
      return searchKeys.some((key) => {
        const fieldValue = emp[key]?.toString().toLowerCase();
        return fieldValue?.includes(searchTerm);
      });
    });

    setFltrEmployees(filteredList);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee List</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <label className={"label"}>Name:</label>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <label className={"label"}>Gender:</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <label className={"label"}>Date of Birth:</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required
        />
        <label className={"label"}>State:</label>
        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          required
        />
        <label className={"label"}>Status:</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="">Select Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <label className={"label"}>Profile image:</label>
        <input
          type="file"
          name="profileImage"
          accept="image/*"
          // placeholder="Profile Image URL"
          // value={formData.profileImage}
          onChange={handleChange}
        />
        <button type="submit">{editIndex === -1 ? "Add" : "Update"}</button>
      </form>

      {/* Employee Table */}
      <div
        style={{
          margin: "5px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <label className={"label"}>Search:</label>
          <input onChange={(e) => handleSearch(e.target.value)} />
        </div>
        <div>
          <button
            onClick={(e) => {
              let tabId = document.getElementById("employeeTableId");
              let newWin = window.open("");

              newWin.document.write(tabId.outerHTML);

              newWin.document.close();
              newWin.print();

              newWin.close();
            }}
          >
            Print
          </button>
        </div>
      </div>
      <table
        border="1"
        cellPadding="10"
        cellSpacing="0"
        id="employeeTableId"
        width={"100%"}
      >
        <thead>
          <tr>
            <th>EmployeeID</th>
            <th>ProfileImage</th>
            <th>Full Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="8">No employees added yet.</td>
            </tr>
          ) : fltrEmployees.length !== 0 ? (
            fltrEmployees.map((emp, index) => (
              <tr key={emp.EmployeeID}>
                <td>{emp.EmployeeID}</td>
                <td>
                  <img
                    src={emp.profileImage}
                    alt="Profile"
                    width="50"
                    height="50"
                  />
                </td>
                <td>{emp.fullName}</td>
                <td>{emp.gender}</td>
                <td>{emp.dob}</td>
                <td>{emp.state}</td>
                <td>{emp.status}</td>
                <td>
                  <button
                    onClick={() => handleEdit(index)}
                    style={{ marginRight: "2px" }}
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            employees.map((emp, index) => (
              <tr key={emp.EmployeeID}>
                <td>{emp.EmployeeID}</td>
                <td>
                  <img
                    src={emp.profileImage}
                    alt="Profile"
                    width="50"
                    height="50"
                  />
                </td>
                <td>{emp.fullName}</td>
                <td>{emp.gender}</td>
                <td>{emp.dob}</td>
                <td>{emp.state}</td>
                <td>{emp.status}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;
