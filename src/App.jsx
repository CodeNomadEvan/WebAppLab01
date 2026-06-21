import { useState } from "react";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [technology, setTechnology] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !studentId ||
      !studentName ||
      !projectName ||
      !technology
    ) {
      alert("Please fill all fields");
      return;
    }

    const newProject = {
      studentId,
      studentName,
      projectName,
      technology,
      status: "Active",
    };

    setProjects([...projects, newProject]);

    setStudentId("");
    setStudentName("");
    setProjectName("");
    setTechnology("");
  };

  const deleteProject = (index) => {
    const updatedProjects = projects.filter(
      (_, i) => i !== index
    );
    setProjects(updatedProjects);
  };

  return (
    <>
      <header>
        <h1>Student Project Management System</h1>
        <p>
          Software Engineering Project Submission &
          Tracking Portal
        </p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>Add New Project</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Student ID</label>
              <input
                type="text"
                placeholder="221-35-XXXX"
                value={studentId}
                onChange={(e) =>
                  setStudentId(e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                placeholder="Enter Name"
                value={studentName}
                onChange={(e) =>
                  setStudentName(e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Project Title</label>
              <input
                type="text"
                placeholder="Project Name"
                value={projectName}
                onChange={(e) =>
                  setProjectName(e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Technology</label>

              <select
                value={technology}
                onChange={(e) =>
                  setTechnology(e.target.value)
                }
              >
                <option value="">
                  Select Technology
                </option>
                <option value="React">React</option>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="NodeJS">NodeJS</option>
                <option value="PHP">PHP</option>
              </select>
            </div>

            <button type="submit">
              Add Project
            </button>
          </form>
        </section>

        <section className="table-section">
          <h2>Submitted Projects</h2>

          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Project Title</th>
                <th>Technology</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {projects.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    No Projects Added Yet
                  </td>
                </tr>
              ) : (
                projects.map((project, index) => (
                  <tr key={index}>
                    <td>{project.studentId}</td>
                    <td>{project.studentName}</td>
                    <td>{project.projectName}</td>
                    <td>{project.technology}</td>
                    <td>
                      <span className="status-badge">
                        Active
                      </span>
                    </td>
                    <td>
                      <button
                        className="action-btn"
                        onClick={() =>
                          deleteProject(index)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </main>
    </>
  );
}

export default App;