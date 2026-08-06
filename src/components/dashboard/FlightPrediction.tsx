'use client';

import { useState } from 'react';
import styles from './Prediction.module.css';

export default function FlightPrediction() {
  const [formData, setFormData] = useState({
    airline: 'Air India',
    source: 'Delhi',
    destination: 'Mumbai',
    stops: '1',
    duration: 2.5,
    daysLeft: 7,
  });

  const [prediction, setPrediction] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);

    // Simulate ML model prediction
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock prediction based on input
    const basePrice = 3500;
    const airlineMultiplier = formData.airline === 'SpiceJet' ? 1.2 : formData.airline === 'Air India' ? 1.1 : 1;
    const stopsMultiplier = formData.stops === '0' ? 1.3 : formData.stops === '1' ? 1 : 0.85;
    const durationMultiplier = 1 + (formData.duration - 2) * 0.1;
    const urgencyMultiplier = formData.daysLeft < 7 ? 1.4 : formData.daysLeft < 14 ? 1.2 : 1;

    const predicted = Math.round(
      basePrice * airlineMultiplier * stopsMultiplier * durationMultiplier * urgencyMultiplier *
      (0.9 + Math.random() * 0.2)
    );

    setPrediction(predicted);
    setIsLoading(false);
  };

  return (
    <div className={styles.prediction}>
      <div className={styles.header}>
        <div className={styles.icon}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <path d="M3 16h18"/>
            <path d="M12 2v8"/>
            <path d="M8 6l4-4 4 4"/>
          </svg>
        </div>
        <div>
          <h3 className={styles.title}>Flight Fare Prediction</h3>
          <p className={styles.accuracy}>89% Accuracy</p>
        </div>
      </div>

      <div className={styles.form}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Airline</label>
            <select
              value={formData.airline}
              onChange={(e) => setFormData({...formData, airline: e.target.value})}
            >
              <option>Air India</option>
              <option>SpiceJet</option>
              <option>IndiGo</option>
              <option>GoAir</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Stops</label>
            <select
              value={formData.stops}
              onChange={(e) => setFormData({...formData, stops: e.target.value})}
            >
              <option value="0">Non-stop</option>
              <option value="1">1 Stop</option>
              <option value="2">2+ Stops</option>
            </select>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label>Source</label>
            <select
              value={formData.source}
              onChange={(e) => setFormData({...formData, source: e.target.value})}
            >
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
              <option>Chennai</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Destination</label>
            <select
              value={formData.destination}
              onChange={(e) => setFormData({...formData, destination: e.target.value})}
            >
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Bangalore</option>
              <option>Kolkata</option>
            </select>
          </div>
        </div>

        <div className={styles.sliderRow}>
          <div className={styles.sliderField}>
            <label>Duration (hours): {formData.duration}</label>
            <input
              type="range"
              min="1"
              max="8"
              step="0.5"
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: parseFloat(e.target.value)})}
            />
          </div>
          <div className={styles.sliderField}>
            <label>Days until travel: {formData.daysLeft}</label>
            <input
              type="range"
              min="1"
              max="60"
              step="1"
              value={formData.daysLeft}
              onChange={(e) => setFormData({...formData, daysLeft: parseInt(e.target.value)})}
            />
          </div>
        </div>

        <button
          className={styles.predictBtn}
          onClick={handlePredict}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className={styles.spinner} />
              Predicting...
            </>
          ) : (
            <>
              Predict Fare
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      </div>

      {prediction !== null && (
        <div className={styles.result}>
          <span className={styles.resultLabel}>Predicted Fare</span>
          <span className={styles.resultValue}>₹{prediction.toLocaleString()}</span>
          <span className={styles.resultRange}>
            Range: ₹{(prediction * 0.85).toLocaleString()} - ₹{(prediction * 1.15).toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}
