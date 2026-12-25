# Dataset Info

**Dataset:** Bike Sharing Demand (Kaggle competition)
**Link:** https://www.kaggle.com/c/bike-sharing-demand
**Terms:** Competition rules accepted on Kaggle before downloading.

## Files used
- train.csv (only this one is used for modelling, test.csv has no target)

## Columns
- datetime: hourly timestamp
- season: 1 = spring, 2 = summer, 3 = fall, 4 = winter
- holiday: whether the day is a holiday
- workingday: whether the day is neither weekend nor holiday
- weather: weather category (1 = clear to 4 = heavy rain/snow)
- temp: temperature in Celsius
- atemp: "feels like" temperature in Celsius
- humidity: relative humidity
- windspeed: wind speed
- casual: rentals by non-registered users
- registered: rentals by registered users
- count: total rentals (target). count = casual + registered

## Note
casual and registered are excluded from model inputs (leakage).
The raw data is not uploaded to GitHub (see .gitignore).