import React, { useState } from 'react';

const PaymentModal = ({ car, onClose, onPaymentSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });
    const [upiId, setUpiId] = useState('');

    const handlePayment = () => {
        if (paymentMethod === 'card') {
            if (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvc) {
                alert('Please fill in all card details.');
                return;
            }
        } else if (paymentMethod === 'upi') {
            if (!upiId) {
                alert('Please enter your UPI ID.');
                return;
            }
        }

        setLoading(true);
        // Simulate payment processing
        setTimeout(() => {
            setLoading(false);
            onPaymentSuccess();
        }, 2000);
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }}>
            <div className="card" style={{ width: '500px', maxWidth: '95%', maxHeight: '90vh', overflowY: 'auto' }}>
                <h2 style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                    Complete Purchase
                </h2>

                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: '#c084fc' }}>{car.carType}</h3>
                    <div style={{ display: 'flex', gap: '1rem', color: '#94a3b8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        <span>Color: <span style={{ color: '#fff' }}>{car.color}</span></span>
                        <span>Mileage: <span style={{ color: '#fff' }}>{car.mileage} km/l</span></span>
                    </div>
                    <p style={{ margin: 0, color: '#94a3b8' }}>Total to pay: <strong style={{ color: '#fff' }}>${car.price ? car.price.toLocaleString() : '50,000'}</strong></p>
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>Payment Method</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
                        {['card', 'cash', 'upi'].map(method => (
                            <button
                                key={method}
                                onClick={() => setPaymentMethod(method)}
                                style={{
                                    background: paymentMethod === method ? '#c084fc' : 'rgba(255,255,255,0.05)',
                                    color: paymentMethod === method ? '#fff' : '#94a3b8',
                                    border: paymentMethod === method ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    textTransform: 'capitalize',
                                    padding: '0.8rem'
                                }}
                            >
                                {method === 'upi' ? 'UPI / PhonePe' : method}
                            </button>
                        ))}
                    </div>
                </div>

                {paymentMethod === 'card' && (
                    <>
                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>Card Number</label>
                            <input
                                type="text"
                                placeholder="**** **** **** ****"
                                value={cardDetails.number}
                                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <div className="form-group" style={{ flex: '1 1 120px' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>Expiry</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    value={cardDetails.expiry}
                                    onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                                    style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                                />
                            </div>
                            <div className="form-group" style={{ flex: '1 1 120px' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cbd5e1' }}>CVC</label>
                                <input
                                    type="text"
                                    placeholder="123"
                                    value={cardDetails.cvc}
                                    onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                                    style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#0f172a', border: '1px solid #334155', color: 'white' }}
                                />
                            </div>
                        </div>
                    </>
                )}

                {paymentMethod === 'upi' && (
                    <div className="form-group" style={{ marginBottom: '1.5rem', textAlign: 'center', padding: '2rem', background: '#0f172a', borderRadius: '8px' }}>
                        <p style={{ margin: 0 }}>Scan QR Code or enter VPA</p>
                        <input
                            type="text"
                            placeholder="username@upi"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            style={{ marginTop: '1rem', width: '100%', padding: '10px', borderRadius: '6px', background: '#1e293b', border: '1px solid #334155', color: 'white' }}
                        />
                    </div>
                )}

                {paymentMethod === 'cash' && (
                    <div className="form-group" style={{ marginBottom: '1.5rem', textAlign: 'center', padding: '2rem', background: '#0f172a', borderRadius: '8px' }}>
                        <p style={{ margin: 0 }}>Pay at the showroom counter.</p>
                        <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Order will be reserved for 24 hours.</p>
                    </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button onClick={handlePayment} disabled={loading} style={{ flex: 2, padding: '12px' }}>
                        {loading ? 'Processing...' : `Pay $${car.price ? car.price.toLocaleString() : '50,000'}`}
                    </button>
                    <button className="secondary" onClick={onClose} disabled={loading} style={{ flex: 1 }}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
