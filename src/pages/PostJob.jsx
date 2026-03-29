import Navbar from "../components/Navbar";
import { useState } from "react";
import { toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";


const PostJob = () => {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    jobType: "",
    description: "",
    qualifications: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      company: "",
      location: "",
      salary: "",
      jobType: "",
      description: "",
      qualifications: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://job-posting-backend-teal.vercel.app/v1/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          qualifications: formData.qualifications
            .split(",")
            .map((q) => q.trim()),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to post job");
      }

      await response.json();
      toast.success("Job posted successfully! 🎉");
      resetForm();

    } catch (error) {
      console.error("Error posting job:", error);
      toast.error("Something went wrong. Please try again!");
    }
  };

  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000}  transition={Bounce}/>
      <div className="container mt-4">
        <h2 className="mb-3">Post a Job</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Job Title:</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Company Name:</label>
            <input
              type="text"
              name="company"
              className="form-control"
              value={formData.company}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Location:</label>
            <input
              type="text"
              name="location"
              className="form-control"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Salary:</label>
            <input
              type="number"
              name="salary"
              className="form-control"
              value={formData.salary}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Job Type:</label>
            <select
              name="jobType"
              className="form-select"
              value={formData.jobType}
              onChange={handleChange}
              required
            >
              <option value="">Select Job Type</option>
              <option value="Full-time(On-site)">Full-time (On-site)</option>
              <option value="Part-time(On-site)">Part-time (On-site)</option>
              <option value="Full-time(Remote)">Full-time (Remote)</option>
              <option value="Part-time(Remote)">Part-time (Remote)</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Job Description:</label>
            <textarea
              name="description"
              className="form-control"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Job Qualifications:</label>
            <textarea
              name="qualifications"
              className="form-control"
              rows="4"
              value={formData.qualifications}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary mb-4">
            Post Job
          </button>
        </form>
      </div>
    </>
  );
};

export default PostJob;