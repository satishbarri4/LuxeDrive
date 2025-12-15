import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CarForm from './CarForm';

const API_URL = 'http://localhost:9090/api/cars';

const AddCarPage = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const addCar = async (car) => {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(car),
            });
            if (response.ok) {
                alert('Car added successfully!');
                // Optional: navigate to showroom automatically?
                // navigate('/'); 
                // User asked for a button to navigate, so maybe just stay here or let them click.
            }
        } catch (error) {
            console.error('Error saving car:', error);
        }
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ margin: 0, fontSize: '2.5rem' }}>Add New Car</h1>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Link to="/">
                        <button className="secondary" style={{ width: 'auto' }}>Go to Showroom</button>
                    </Link>
                    <button onClick={logout} className="secondary" style={{ width: 'auto', marginTop: 0 }}>Logout</button>
                </div>
            </header>

            <CarForm onAddCar={addCar} />
        </div>
    );
};

export default AddCarPage;
