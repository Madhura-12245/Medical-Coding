import React, { useState } from 'react';

const UploadReport = () => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
            setResults(null);
            setError(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("http://localhost:8000/predict", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || "Upload failed");
            }

            const data = await response.json();
            setResults(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
            <div className="card" style={{ marginBottom: '2rem' }}>
                <h2 style={{ marginTop: 0 }}>Upload Medical Report</h2>
                <div
                    className="upload-zone"
                    onClick={() => document.getElementById('file-input').click()}
                >
                    <input
                        type="file"
                        id="file-input"
                        accept=".pdf"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                    />
                    {file ? (
                        <div>
                            <p style={{ fontWeight: 600 }}>{file.name}</p>
                            <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Click to change file</p>
                        </div>
                    ) : (
                        <div>
                            <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Drop your PDF report here</p>
                            <p style={{ color: '#64748b' }}>or click to browse</p>
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                        className="btn"
                        onClick={handleUpload}
                        disabled={!file || loading}
                    >
                        {loading ? 'Analyzing...' : 'Analyze Report'}
                    </button>
                </div>

                {error && <div style={{ color: 'red', marginTop: '1rem' }}>Error: {error}</div>}
            </div>

            {loading && <div className="loader"></div>}

            {results && (
                <div className="card">
                    <h2 style={{ marginTop: 0, borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                        Prediction Results
                    </h2>
                    {results.length === 0 && <p>No diagnoses found.</p>}
                    {results.map((item, index) => (
                        <div key={index} className="result-item">
                            <span className="diagnosis-tag">Diagnosis: {item.diagnosis}</span>
                            <div className="icd-code-display">
                                <span className="code-badge">{item.icd_code}</span>
                                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{item.description}</span>
                            </div>

                            {item.verification && (
                                <div className="verification-badge">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                    {item.verification.verified ? "Verified by Agent" : "Unverified"}
                                </div>
                            )}

                            {item.reasoning && (
                                <div className="reasoning-box">
                                    <strong>Reasoning:</strong> {item.reasoning}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UploadReport;
