import React, { useEffect, useState } from 'react';
import { useHttpClient } from "../hooks/http-hook";
import DisplayContributors from '../Component/DisplayContributors';
import { BASE_API_URL } from '../api/api';

const Contributors = () => {

    const { sendRequest } = useHttpClient();
    const [contributors, setContributors] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchContributors = async () => {
            try {
                const url = BASE_API_URL + '/contributors';
                console.log('📡 Fetching contributors from:', url);
                setIsLoading(true);

                const responseData = await sendRequest(url);

                console.log('✅ Response received:', responseData);
                console.log('Don array:', responseData?.Don);
                console.log('Rec array:', responseData?.Rec);

                setContributors(responseData);
            } catch (err) {
                console.error('❌ Fetch error:', err.message);
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };
        fetchContributors();
    }, [sendRequest]);

    // Show loading spinner
    if (isLoading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Fetching contributors...</p>
            </div>
        );
    }

    // Show error message
    if (error) {
        return (
            <div className="text-center mt-5">
                <div className="alert alert-danger mx-auto" style={{ maxWidth: 500 }}>
                    <h5>⚠️ Failed to load contributors</h5>
                    <p>{error}</p>
                    <p>Make sure your backend server is running on the correct port.</p>
                    <p><strong>API URL:</strong> {BASE_API_URL}/contributors</p>
                </div>
            </div>
        );
    }

    // Show message if not enough data
    if (
        !contributors ||
        !contributors.Don || contributors.Don.length < 3 ||
        !contributors.Rec || contributors.Rec.length < 3
    ) {
        return (
            <div className="text-center mt-5">
                <div className="alert alert-warning mx-auto" style={{ maxWidth: 500 }}>
                    <h5>⚠️ Not enough contributor data</h5>
                    <p>At least 3 donors and 3 recipients are needed to display the leaderboard.</p>
                    <p><strong>Donors found:</strong> {contributors?.Don?.length ?? 0}</p>
                    <p><strong>Recipients found:</strong> {contributors?.Rec?.length ?? 0}</p>
                </div>
            </div>
        );
    }

    return (
        <React.Fragment>
            <DisplayContributors items={contributors} />
        </React.Fragment>
    );
};

export default Contributors;