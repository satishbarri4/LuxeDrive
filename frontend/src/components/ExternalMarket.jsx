import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import PaymentModal from './PaymentModal';

const ExternalMarket = ({ onCarAdded }) => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [buyingCar, setBuyingCar] = useState(null);
    const [customizingCar, setCustomizingCar] = useState(null);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        // Simulating an external API call
        const fetchExternalCars = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 800));

                const mockCars = [
                    { id: 'ext_1', make: 'Toyota', model: 'Camry', year: 2024, price: 28000, fuel: 'Hybrid', image: 'https://loremflickr.com/320/240/toyota,camry' },
                    { id: 'ext_2', make: 'Honda', model: 'Civic', year: 2024, price: 25000, fuel: 'Petrol', image: 'https://loremflickr.com/320/240/honda,civic' },
                    { id: 'ext_3', make: 'Ford', model: 'Mustang', year: 2023, price: 45000, fuel: 'Petrol', image: 'https://loremflickr.com/320/240/ford,mustang' },
                    { id: 'ext_4', make: 'Chevrolet', model: 'Tahoe', year: 2023, price: 60000, fuel: 'Diesel', image: 'https://loremflickr.com/320/240/chevrolet,tahoe' },
                    { id: 'ext_5', make: 'Nissan', model: 'Altima', year: 2024, price: 26000, fuel: 'Petrol', image: 'https://loremflickr.com/320/240/nissan,altima' },
                    { id: 'ext_6', make: 'BMW', model: '3 Series', year: 2023, price: 48000, fuel: 'Diesel', image: 'https://loremflickr.com/320/240/bmw,3series' },
                    { id: 'ext_7', make: 'Mercedes', model: 'C-Class', year: 2023, price: 50000, fuel: 'Hybrid', image: 'https://loremflickr.com/320/240/mercedes,cclass' },
                    { id: 'ext_8', make: 'Audi', model: 'Q5', year: 2024, price: 55000, fuel: 'Petrol', image: 'https://loremflickr.com/320/240/audi,q5' },
                ];
                setCars(mockCars);
            } catch (error) {
                console.error("Failed to fetch external cars", error);
            } finally {
                setLoading(false);
            }
        };

        fetchExternalCars();
    }, []);

    const getRandomColor = () => {
        const colors = ['Red', 'Blue', 'Black', 'White', 'Silver', 'Grey', 'Green', 'Yellow'];
        return colors[Math.floor(Math.random() * colors.length)];
    };

    const getRandomMileage = () => {
        return Math.floor(Math.random() * 50) + 10; // 10 to 60 km/l (hybrid/efficient)
    };

    const saveCarToInventory = async (car) => {
        try {
            const newCar = {
                carType: car.carType || `${car.make} ${car.model}`,
                seats: car.seats || 5,
                color: car.color || getRandomColor(),
                mileage: car.mileage || getRandomMileage(),
                fuelType: car.fuel || car.fuelType
            };

            const response = await fetch('http://localhost:9090/api/cars', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(newCar),
            });

            return response.ok;
        } catch (error) {
            console.error('Error saving car:', error);
            return false;
        }
    };

    const importCar = async (car) => {
        const success = await saveCarToInventory(car);
        if (success) {
            alert(`Successfully imported ${car.make} ${car.model} to Showroom!`);
            if (onCarAdded) onCarAdded();
        } else {
            alert('Failed to import car.');
        }
    };

    const handleCustomize = (car) => {
        setCustomizingCar({
            ...car,
            carType: `${car.make} ${car.model}`,
            color: getRandomColor(),
            mileage: getRandomMileage(),
            fuelType: car.fuel
        });
    };

    const handleSaveCustomization = () => {
        setBuyingCar(customizingCar);
        setCustomizingCar(null);
    };

    const handlePaymentSuccess = async () => {
        if (buyingCar) {
            const success = await saveCarToInventory(buyingCar);
            setBuyingCar(null);
            if (success) {
                alert('Payment Successful! You have purchased the car from the Global Market.');
                if (onCarAdded) onCarAdded();
            } else {
                alert('Payment processed, but failed to add car to inventory. Please contact support.');
            }
        }
    };

    if (loading) {
        return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading Global Market...</div>;
    }

    return (
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #334155' }}>
            <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1rem' }}>Global Car Market</h2>
            <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#94a3b8' }}>
                Explore cars from our global partners.
                {user?.role === 'ADMIN' ? ' Import them to your showroom.' : ' Purchase directly.'}
            </p>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                {cars.map(car => (
                    <div key={car.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <img
                            src={car.image}
                            alt={`${car.make} ${car.model}`}
                            style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Car'; }}
                        />
                        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ marginTop: 0 }}>{car.make} {car.model}</h3>
                            <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                <p>Year: {car.year}</p>
                                <p>Fuel: {car.fuel}</p>
                                <p style={{ color: '#10b981', fontWeight: 'bold', fontSize: '1.1rem' }}>${car.price.toLocaleString()}</p>
                            </div>

                            <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {user && user.role === 'ADMIN' && (
                                    <button onClick={() => importCar(car)} style={{ flex: 1 }}>Import</button>
                                )}
                                {user && user.role === 'USER' && (
                                    <>
                                        <button onClick={() => setBuyingCar({ ...car, carType: `${car.make} ${car.model}` })} style={{ flex: 1 }}>Buy Now</button>
                                        <button
                                            className="secondary"
                                            onClick={() => handleCustomize(car)}
                                            style={{ flex: 1, padding: '0.6rem', fontSize: '0.9rem' }}
                                        >
                                            Customize
                                        </button>
                                    </>
                                )}
                                {!user && (
                                    <p style={{ width: '100%', textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>Login to interact</p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Customization Modal */}
            {customizingCar && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
                    backdropFilter: 'blur(5px)'
                }}>
                    <div className="card" style={{ width: '500px', maxWidth: '95%' }}>
                        <h2>Customize Your Car</h2>
                        <div className="form-group">
                            <label>Car Name</label>
                            <select
                                value={customizingCar.carType}
                                onChange={(e) => setCustomizingCar({ ...customizingCar, carType: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                            >
                                <option value="Toyota Camry">Toyota Camry</option>
                                <option value="Honda Civic">Honda Civic</option>
                                <option value="Ford Mustang">Ford Mustang</option>
                                <option value="Chevrolet Tahoe">Chevrolet Tahoe</option>
                                <option value="Nissan Altima">Nissan Altima</option>
                                <option value="BMW 3 Series">BMW 3 Series</option>
                                <option value="Mercedes C-Class">Mercedes C-Class</option>
                                <option value="Audi Q5">Audi Q5</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Color</label>
                            <select
                                value={customizingCar.color}
                                onChange={(e) => setCustomizingCar({ ...customizingCar, color: e.target.value })}
                                style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                            >
                                <option value="Red">Red</option>
                                <option value="Blue">Blue</option>
                                <option value="Black">Black</option>
                                <option value="White">White</option>
                                <option value="Silver">Silver</option>
                                <option value="Grey">Grey</option>
                                <option value="Green">Green</option>
                                <option value="Yellow">Yellow</option>
                                <option value="Orange">Orange</option>
                                <option value="Purple">Purple</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div className="form-group" style={{ flex: 1 }}>
                                <label>Fuel Type</label>
                                <select
                                    value={customizingCar.fuelType}
                                    onChange={(e) => setCustomizingCar({ ...customizingCar, fuelType: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                                >
                                    <option value="Petrol">Petrol</option>
                                    <option value="Diesel">Diesel</option>
                                    <option value="Electric">Electric</option>
                                    <option value="Hybrid">Hybrid</option>
                                </select>
                            </div>
                            <div className="form-group" style={{ flex: 1 }}>
                                <label>Mileage (km/l)</label>
                                <select
                                    value={customizingCar.mileage}
                                    onChange={(e) => setCustomizingCar({ ...customizingCar, mileage: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                                >
                                    <option value="10">10 km/l</option>
                                    <option value="15">15 km/l</option>
                                    <option value="20">20 km/l</option>
                                    <option value="25">25 km/l</option>
                                    <option value="30">30 km/l</option>
                                    <option value="35">35 km/l</option>
                                    <option value="40">40 km/l</option>
                                    <option value="45">45 km/l</option>
                                    <option value="50">50 km/l</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <button onClick={handleSaveCustomization}>Proceed to Buy</button>
                            <button className="secondary" onClick={() => setCustomizingCar(null)}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}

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

export default ExternalMarket;
