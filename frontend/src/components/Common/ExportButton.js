import React from "react";

const ExportButton = ({ onClick, loading = false, label = "Export to Excel" }) => {
  return (
    <button
      className="btn btn-success"
      onClick={onClick}
      disabled={loading}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
          Exporting...
        </>
      ) : (
        <>
          <i className="bi bi-file-earmark-excel me-2"></i>
          {label}
        </>
      )}
    </button>
  );
};

export default ExportButton;