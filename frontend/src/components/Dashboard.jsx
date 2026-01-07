import React, { useEffect, useState } from 'react';

const Dashboard = () => {
    const [charts, setCharts] = useState([]);

    useEffect(() => {
        // Mock API call
        fetch('http://localhost:8000/charts')
            .then(res => res.json())
            .then(data => setCharts(data))
            .catch(console.error);
    }, []);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2>Patient Charts</h2>
                <button className="btn" style={{ background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0' }}>Filter</button>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <tr>
                            <th style={{ padding: '1rem', fontWeight: 600, color: '#64748b' }}>ID</th>
                            <th style={{ padding: '1rem', fontWeight: 600, color: '#64748b' }}>Patient Name</th>
                            <th style={{ padding: '1rem', fontWeight: 600, color: '#64748b' }}>Date</th>
                            <th style={{ padding: '1rem', fontWeight: 600, color: '#64748b' }}>Status</th>
                            <th style={{ padding: '1rem', fontWeight: 600, color: '#64748b' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {charts.map(chart => (
                            <tr key={chart.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '1rem' }}>#{chart.id}</td>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{chart.patient}</td>
                                <td style={{ padding: '1rem', color: '#64748b' }}>{chart.date}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '1rem',
                                        fontSize: '0.85rem',
                                        background: chart.status === 'Completed' ? '#dcfce7' : '#fef9c3',
                                        color: chart.status === 'Completed' ? '#166534' : '#854d0e'
                                    }}>
                                        {chart.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button style={{ background: 'none', border: 'none', color: '#0ea5e9', cursor: 'pointer', fontWeight: 500 }}>
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
