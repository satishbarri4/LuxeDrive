import React from 'react';

const CarList = ({ cars, onDeleteCar, onEditCar }) => {
    if (!cars.length) {
        return (
            <div className="card" style={{ textAlign: 'center', color: '#94a3b8' }}>
                <p>No cars in the showroom yet.</p>
            </div>
        );
    }

    return (
        <div className="car-list">
            {cars.map((car) => (
                <div key={car.id} className="car-item">
                    <div className="car-info">
                        <h3>{car.carType}</h3>
                        <div className="car-details">
                            <span>Seats: {car.seats}</span>
                            <span>Color: <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: car.color, border: '1px solid white', marginLeft: '5px' }}></span> {car.color}</span>
                            <span>Mileage: {car.mileage} km/l</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => onEditCar(car)}>
                            Edit
                        </button>
                        <button className="delete-btn" onClick={() => onDeleteCar(car.id)}>
                            Remove
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CarList;
