import Navbar from "../components/Navbar";
import useFetch from "../useFetch/useFetch";
import { useParams } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();
  const {
    data: job,
    loading,
    error,
  } = useFetch(`https://job-posting-backend-teal.vercel.app/v1/jobs/${id}`);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        {loading && <p>Loading job details...</p>}
        {error && <p className="text-danger">Something went wrong!</p>}

        {job && (
          <>
            <h2 className="mb-4">{job.title}</h2>
            <div className="card p-4 ">
              <p>
                <span className="fw-bold">Company Name: </span>
                {job.company}
              </p>
              <p>
                <span className="fw-bold">Location: </span>
                {job.location}
              </p>
              <p>
                <span className="fw-bold">Salary: </span>
                {job.salary}
              </p>
              <p>
                <span className="fw-bold">Job Type: </span>
                {job.jobType}
              </p>
              <p>
                <span className="fw-bold">Description: </span>
                {job.description}
              </p>
              <div>
                <p className="fw-bold mb-1">Qualifications:</p>
                <ol>
                  {job.qualifications.map((q, index) => (
                    <li key={index}>{q}</li>
                  ))}
                </ol>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default JobDetails;
