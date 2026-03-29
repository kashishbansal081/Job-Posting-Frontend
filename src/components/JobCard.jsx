import { Link } from "react-router-dom";

const JobCard = ({ job, onDelete }) => {
  return (
    <div className="col">
      <div className="card h-100 p-1">
        <div className="card-body d-flex flex-column">
          <h5 className="card-title mb-3">{job.title}</h5>
          <p className="card-text mb-2">
            <span className="fw-bold">Company name: </span>{job.company}
          </p>
          <p className="card-text mb-2">
            <span className="fw-bold">Location: </span>{job.location}
          </p>
          <p className="card-text mb-4">
            <span className="fw-bold">Job Type: </span>{job.jobType}
          </p>
          <div className="d-flex gap-2 mt-auto">
            <Link className="btn btn-primary" to={`/jobs/${job._id}`}>
              See Details
            </Link>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(job._id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;