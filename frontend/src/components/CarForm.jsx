import React, { useState, useEffect } from 'react';

const CarForm = ({ onAddCar, selectedCar, onCancelEdit }) => {
    const [formData, setFormData] = useState({
        carType: '',
        seats: '',
        color: '',
        mileage: '',
        fuelType: ''
    });

    useEffect(() => {
        if (selectedCar) {
            setFormData(selectedCar);
        } else {
            setFormData({ carType: '', seats: '', color: '', mileage: '', fuelType: '' });
        }
    }, [selectedCar]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.carType || !formData.seats || !formData.color || !formData.mileage) return;
        onAddCar(formData);
        if (!selectedCar) {
            setFormData({ carType: '', seats: '', color: '', mileage: '', fuelType: '' });
        }
    };

    return (
        <div className="card">
            <h2>{selectedCar ? 'Edit Car' : 'Add New Car'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Car Type</label>
                    <input
                        type="text"
                        name="carType"
                        value={formData.carType}
                        onChange={handleChange}
                        placeholder="e.g. Sedan, SUV"
                    />
                </div>
                <div className="form-group">
                    <label>Seats</label>
                    <input
                        type="number"
                        name="seats"
                        value={formData.seats}
                        onChange={handleChange}
                        placeholder="e.g. 4"
                    />
                </div>
                <div className="form-group">
                    <label>Color</label>
                    <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        placeholder="e.g. Red, Black"
                    />
                </div>
                <div className="form-group">
                    <label>Mileage (km/l)</label>
                    <input
                        type="number"
                        step="0.1"
                        name="mileage"
                        value={formData.mileage}
                        onChange={handleChange}
                        placeholder="e.g. 15.5"
                    />
                </div>
                <div className="form-group">
                    <label>Fuel Type</label>
                    <select
                        name="fuelType"
                        value={formData.fuelType}
                        onChange={handleChange}
                    >
                        <option value="">Select Fuel Type</option>
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                        <option value="Hybrid">Hybrid</option>
                    </select>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button type="submit">{selectedCar ? 'Update Car' : 'Add to Showroom'}</button>
                    {selectedCar && (
                        <button type="button" className="secondary" onClick={onCancelEdit}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default CarForm;
