import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";
import useFetch from "../useFetch/useFetch";
import { useState, useEffect } from "react";

const Home = () => {
  const { data, loading, error } = useFetch("https://job-posting-backend-teal.vercel.app/v1/jobs");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (data) {
      setJobs(data);
    }
  }, [data]);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`https://job-posting-backend-teal.vercel.app/v1/jobs/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete job");
      }

      setJobs((prev) => prev.filter((job) => job._id !== id));
    } catch (error) {
      console.error("Error deleting job:", error);
    }
  };

  const searchHandler = (e) => {
    const query = e.target.value.toLowerCase();
    if (query === "") {
      setJobs(data);
    } else {
      const filteredJobs = data.filter((job) =>
        job.title.toLowerCase().includes(query),
      );
      setJobs(filteredJobs);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mb-4">
        <input
          type="text"
          placeholder="Search by job title..."
          className="form-control my-3"
          onChange={searchHandler}
        />
        <h2 className="mb-3">All Jobs</h2>

        {loading && <p>Loading jobs...</p>}
        {error && <p className="text-danger">Something went wrong!</p>}

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} onDelete={handleDelete} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
