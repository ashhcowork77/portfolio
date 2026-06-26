'use client';

import { useState } from 'react';
import styles from './Prediction.module.css';

export default function HousePrediction() {
  const [formData, setFormData] = useState({
    location: 'Whitefield',
    area: 1500,
    bedrooms: 3,
    bathrooms: 2,
    age: 5,
    parking: true,
  });

  const [prediction, setPrediction] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    const basePrice = 6000; // per sq ft
    const locationMultiplier = formData.location === 'Indiranagar' ? 1.4 :
      formData.location === 'Whitefield' ? 1.2 :
      formData.location === 'Koramangala' ? 1.3 : 1;
    const bedroomMultiplier = 1 + (formData.bedrooms - 2) * 0.15;
    const ageMultiplier = formData.age < 3 ? 1.1 : formData.age > 10 ? 0.9 : 1;
    const parkingMultiplier = formData.parking ? 1.05 : 1;

    const predicted = Math.round(
      formData.area * basePrice * locationMultiplier * bedroomMultiplier *
      ageMultiplier * parkingMultiplier * (0.9 + Math.random() * 0.2)
    );

    setPrediction(predicted);
    setIsLoading(false);
  };

  return (
    <div className={styles.prediction}>
      <div className={styles.header}>
        <div className={styles.icon} style={{ background: 'color-mix(in srgb, #3b82f6 15%, transparent)', color: '#3b82f6' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </div>
        <div>
          <h3 className={styles.title}>House Price Prediction</h3>
          <p className={styles.accuracy}>85% Accuracy</p>
        </div>
      </div>

      <div className={styles.form}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Location</label>
            <select
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            >
              <option>Whitefield</option>
              <option>Indiranagar</option>
              <option>Koramangala</option>
              <option>HSR Layout</option>
              <option>JP Nagar</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Area (sq ft)</label>
            <select
              value={formData.area}
              onChange={(e) => setFormData({...formData, area: parseInt(e.target.value)})}
            >
              <option value="800">800 sq ft</option>
              <option value="1000">1000 sq ft</option>
              <option value="1200">1200 sq ft</option>
              <option value="1500">1500 sq ft</option>
              <option value="2000">2000 sq ft</option>
              <option value="2500">2500 sq ft</option>
            </select>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label>Bedrooms</label>
            <select
              value={formData.bedrooms}
              onChange={(e) => setFormData({...formData, bedrooms: parseInt(e.target.value)})}
            >
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Bathrooms</label>
            <select
              value={formData.bathrooms}
              onChange={(e) => setFormData({...formData, bathrooms: parseInt(e.target.value)})}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>
        </div>

        <div className={styles.sliderRow}>
          <div className={styles.sliderField}>
            <label>Property Age (years): {formData.age}</label>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})}
            />
          </div>
          <div className={styles.checkboxField}>
            <input
              type="checkbox"
              id="parking"
              checked={formData.parking}
              onChange={(e) => setFormData({...formData, parking: e.target.checked})}
            />
            <label htmlFor="parking">Parking Available</label>
          </div>
        </div>

        <button
          className={styles.predictBtn}
          onClick={handlePredict}
          disabled={isLoading}
          style={{ '--btn-color': '#3b82f6' } as React.CSSProperties}
        >
          {isLoading ? (
            <>
              <span className={styles.spinner} />
              Predicting...
            </>
          ) : (
            <>
              Predict Price
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      </div>

      {prediction !== null && (
        <div className={styles.result}>
          <span className={styles.resultLabel}>Predicted Price</span>
          <span className={styles.resultValue}>₹{prediction.toLocaleString()}</span>
          <span className={styles.resultRange}>
            Range: ₹{(prediction * 0.9).toLocaleString()} - ₹{(prediction * 1.1).toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}
