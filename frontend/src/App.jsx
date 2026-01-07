import React, { useState } from 'react';
import UploadReport from './components/UploadReport';
import Dashboard from './components/Dashboard';

function App() {
    const [activeTab, setActiveTab] = useState('upload');

    return (
        <>
            <header className="header">
                <div className="container header-content">
                    <div className="logo">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2v20M2 12h20" />
                        </svg>
                        Medico AI
                    </div>
                    <nav className="nav-tabs">
                        <button
                            className={`nav-tab ${activeTab === 'upload' ? 'active' : ''}`}
                            onClick={() => setActiveTab('upload')}
                        >
                            Analyze New Report
                        </button>
                        <button
                            className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setActiveTab('dashboard')}
                        >
                            Charts Dashboard
                        </button>
                    </nav>
                </div>
            </header>

            <main className="container">
                {activeTab === 'upload' ? <UploadReport /> : <Dashboard />}
            </main>
        </>
    );
}

export default App;
