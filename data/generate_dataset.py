import pandas as pd
import numpy as np

# Set random seed for reproducibility
np.random.seed(42)

# Generate synthetic dataset for educational purposes
# Features: pH (0-14), TDS (ppm), Turbidity (NTU)
# Target: Potability (0 = UNSAFE, 1 = SAFE)

n_samples = 2000

# Generate Safe samples (around 1200)
# Safe criteria generally: pH 6.5-8.5, TDS < 500, Turbidity < 5
n_safe = 1200
safe_ph = np.random.normal(loc=7.2, scale=0.5, size=n_safe)
safe_ph = np.clip(safe_ph, 6.5, 8.5)

safe_tds = np.random.normal(loc=250, scale=100, size=n_safe)
safe_tds = np.clip(safe_tds, 50, 480)

safe_turbidity = np.random.normal(loc=2.0, scale=1.0, size=n_safe)
safe_turbidity = np.clip(safe_turbidity, 0.1, 4.8)

safe_labels = np.ones(n_safe, dtype=int)

# Generate Unsafe samples (around 800)
# Unsafe due to low/high pH, high TDS, high Turbidity
n_unsafe = 800

# Mix of reasons for being unsafe
unsafe_reasons = np.random.choice([1, 2, 3], size=n_unsafe)

unsafe_ph = np.zeros(n_unsafe)
unsafe_tds = np.zeros(n_unsafe)
unsafe_turbidity = np.zeros(n_unsafe)

for i, reason in enumerate(unsafe_reasons):
    if reason == 1: # Extreme pH
        unsafe_ph[i] = np.random.choice([np.random.uniform(2, 5.5), np.random.uniform(9.5, 12)])
        unsafe_tds[i] = np.random.uniform(100, 400)
        unsafe_turbidity[i] = np.random.uniform(1, 4)
    elif reason == 2: # High TDS
        unsafe_ph[i] = np.random.uniform(6.5, 8.5)
        unsafe_tds[i] = np.random.uniform(600, 1500)
        unsafe_turbidity[i] = np.random.uniform(1, 4)
    else: # High Turbidity
        unsafe_ph[i] = np.random.uniform(6.5, 8.5)
        unsafe_tds[i] = np.random.uniform(100, 400)
        unsafe_turbidity[i] = np.random.uniform(6, 15)

unsafe_labels = np.zeros(n_unsafe, dtype=int)

# Combine
ph = np.concatenate([safe_ph, unsafe_ph])
tds = np.concatenate([safe_tds, unsafe_tds])
turbidity = np.concatenate([safe_turbidity, unsafe_turbidity])
labels = np.concatenate([safe_labels, unsafe_labels])

# Create DataFrame
df = pd.DataFrame({
    'ph': ph,
    'tds': tds,
    'turbidity': turbidity,
    'potability': labels
})

# Shuffle the dataset
df = df.sample(frac=1, random_state=42).reset_index(drop=True)

# Save to CSV
df.to_csv('water_quality.csv', index=False)
print("Synthetic dataset generated: data/water_quality.csv")
print(f"Total samples: {len(df)}")
print(f"Class balance:\n{df['potability'].value_counts()}")
