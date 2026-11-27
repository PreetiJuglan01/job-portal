import React from "react";
import "./ActionButton.css";

const ActionButton = ({
  onUpdate,
  onDelete,
  onViewDetails,
  onApply,
  onApplications,
  isApplied,
}) => {
  return (
    <div
      className="d-flex gap-2"
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      {onViewDetails && (
        <button
          className="btn btn-outline-primary btn w-100 text-center"
          onClick={onViewDetails}
        >
          View Details
        </button>
      )}

      {onApply && (
        <button
          className={
            isApplied
              ? "btn applied-btn apply-btn btn w-100 text-center"
              : "btn btn-primary apply-btn btn w-100 text-center"
          }
          onClick={onApply}
          disabled={isApplied}
        >
          {isApplied ? "Applied" : "Apply"}
        </button>
      )}

      {onUpdate && (
        <button className="btn btn-secondary" onClick={onUpdate}>
          Edit
        </button>
      )}

      {onDelete && (
        <button className="btn btn-secondary" onClick={onDelete}>
          Delete
        </button>
      )}

      {onApplications && (
        <button className="btn btn-secondary" onClick={onApplications}>
          Applications
        </button>
      )}
    </div>
  );
};

export default ActionButton;
