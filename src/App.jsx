import React, { useState } from "react";

// ===== Base Class =====
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

// ===== Student Subclass =====
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}

// ===== Teacher Subclass =====
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}

// ===== React Component =====
function PersonApp() {
  const [people, setPeople] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [extra, setExtra] = useState("");
  const [role, setRole] = useState("student");

  const addPerson = () => {
    if (!name || !age || !extra) return;

    let newPerson;
    if (role === "student") {
      newPerson = new Student(name, age, extra);
    } else {
      newPerson = new Teacher(name, age, extra);
    }

    setPeople([...people, newPerson]);
    setName("");
    setAge("");
    setExtra("");
  };

  return (
    <div style={{ padding: "20px", border: "1px solid black", width: "400px" }}>
      <h2>Person Class Hierarchy</h2>

      <div style={{ marginBottom: "10px" }}>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
      </div>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        type="text"
        placeholder={role === "student" ? "Enter course" : "Enter subject"}
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
      />
      <button onClick={addPerson}>Add</button>

      <h3>People List</h3>
      <ul>
        {people.map((p, index) => (
          <li key={index}>{p.displayInfo()}</li>
        ))}
      </ul>
    </div>
  );
}

export default PersonApp;
