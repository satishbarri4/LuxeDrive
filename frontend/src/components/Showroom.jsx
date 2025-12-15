import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CarForm from './CarForm';
import PaymentModal from './PaymentModal';
import ExternalMarket from './ExternalMarket';

const API_URL = 'http://localhost:9090/api/cars';

const Showroom = () => {
    const [cars, setCars] = useState([]);
    const [selectedCar, setSelectedCar] = useState(null);
    const [buyingCar, setBuyingCar] = useState(null);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCars();
    }, [user]); // Re-fetch when user changes

    const fetchCars = async () => {
        try {
            const headers = {};
            if (user && user.token) {
                headers['Authorization'] = `Bearer ${user.token}`;
            }

            const response = await fetch(API_URL, { headers });
            const data = await response.json();
            setCars(data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        }
    };

    const deleteCar = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${user.token}`
                }
            });
            if (response.ok) {
                fetchCars();
            }
        } catch (error) {
            console.error('Error deleting car:', error);
        }
    };

    const addOrUpdateCar = async (car) => {
        try {
            // Preserve userId if editing existing car
            const carToSave = { ...car };
            if (selectedCar && selectedCar.userId) {
                carToSave.userId = selectedCar.userId;
            }

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(carToSave),
            });
            if (response.ok) {
                fetchCars();
                setSelectedCar(null);
            }
        } catch (error) {
            console.error('Error saving car:', error);
        }
    };

    const handlePaymentSuccess = () => {
        setBuyingCar(null);
        alert('Payment Successful! Thank you for your purchase.');
    };

    const handleLogout = () => {
        logout();
        navigate('/register');
    };

    const canEdit = (car) => {
        if (!user) return false;
        if (user.role === 'ADMIN') return true;
        return car.userId && String(user.id) === String(car.userId);
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ margin: 0, fontSize: '2.5rem' }}>LuxeDrive</h1>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {user ? (
                        <>
                            <span style={{ color: '#94a3b8' }}>Welcome, {user.username} ({user.role})</span>
                            <button onClick={handleLogout} className="secondary" style={{ width: 'auto', marginTop: 0 }}>Logout</button>
                        </>
                    ) : (
                        <Link to="/login">
                            <button style={{ width: 'auto' }}>Login</button>
                        </Link>
                    )}
                </div>
            </header>

            <div className="download-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                    onClick={async () => {
                        try {
                            const headers = {};
                            if (user && user.token) {
                                headers['Authorization'] = `Bearer ${user.token}`;
                            }

                            const response = await fetch(`${API_URL}/pdf`, { headers });
                            if (!response.ok) {
                                throw new Error('Download failed');
                            }

                            const blob = await response.blob();
                            const url = window.URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.setAttribute('download', 'cars.pdf');
                            document.body.appendChild(link);
                            link.click();
                            link.parentNode.removeChild(link);
                        } catch (error) {
                            console.error('Error downloading PDF:', error);
                            alert('Failed to download PDF. Please try again.');
                        }
                    }}
                    className="download-btn"
                    style={{ cursor: 'pointer' }}
                >
                    Download Inventory PDF
                </button>
            </div>

            {/* Edit Form (Inline) - Styled as overlay */}
            {selectedCar && canEdit(selectedCar) && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' }}>
                    <div className="card" style={{ width: '500px', maxWidth: '90%' }}>
                        <CarForm
                            onAddCar={addOrUpdateCar}
                            selectedCar={selectedCar}
                            onCancelEdit={() => setSelectedCar(null)}
                        />
                    </div>
                </div>
            )}

            {(user?.role === 'ADMIN' || cars.length > 0) && (
                <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h2 style={{ margin: 0 }}>Current Inventory</h2>
                            {user && user.role === 'ADMIN' && (
                                <Link to="/add">
                                    <button style={{ width: 'auto' }}>+ Add New Car</button>
                                </Link>
                            )}
                        </div>

                        <div className="car-list">
                            {cars.map((car) => (
                                <div key={car.id} className="car-item" style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', flex: 1, flexWrap: 'wrap', gap: '1.5rem' }}>
                                        <img
                                            src={`https://loremflickr.com/320/240/${car.carType.split(' ')[0]},car?lock=${car.id}`}
                                            alt={car.carType}
                                            style={{ width: '160px', height: '100px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
                                            onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=Car'; }}
                                        />
                                        <div className="car-info" style={{ flex: 1, minWidth: '200px' }}>
                                            <h3>{car.carType}</h3>
                                            <div className="car-details" style={{ margin: '0.5rem 0 0 0', display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                                <span>
                                                    <i style={{ marginRight: '6px' }}>💺</i> {car.seats} Seats
                                                </span>
                                                <span>
                                                    <span style={{ width: 12, height: 12, borderRadius: '50%', background: car.color, display: 'inline-block', marginRight: '8px', border: '1px solid rgba(255,255,255,0.2)' }}></span>
                                                    {car.color}
                                                </span>
                                                <span>
                                                    <i style={{ marginRight: '6px' }}>🛣️</i> {car.mileage} km/l
                                                </span>
                                                <span>
                                                    <i style={{ marginRight: '6px' }}>⛽</i> {car.fuelType || 'N/A'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="car-actions" style={{ display: 'flex', gap: '0.8rem', marginLeft: '1rem' }}>
                                        {canEdit(car) && (
                                            <>
                                                <button className="delete-btn" onClick={() => deleteCar(car.id)} style={{ padding: '0.6rem 1rem' }}>Remove</button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {cars.length === 0 && (
                                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    <p style={{ fontSize: '1.2rem' }}>Your showroom is empty.</p>
                                    <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Visit the Global Market below to add cars.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <ExternalMarket onCarAdded={fetchCars} />

            {buyingCar && (
                <PaymentModal
                    car={buyingCar}
                    onClose={() => setBuyingCar(null)}
                    onPaymentSuccess={handlePaymentSuccess}
                />
            )}
        </div>
    );
};

export default Showroom;
