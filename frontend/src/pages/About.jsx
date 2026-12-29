export default function About() {
  return (
    <div>
      <h1>About &amp; Methodology</h1>
      <p>CampusCycle analyses and predicts hourly bike-sharing demand.</p>

      <h3>Dataset</h3>
      <p>
        <a href="https://www.kaggle.com/c/bike-sharing-demand">Kaggle Bike Sharing Demand</a>,
        training file: 10,886 hourly records, January 2011 to December 2012.
      </p>

      <h3>Cleaning and features</h3>
      <ul>
        <li>Hour, month, year and day of week taken from the timestamp.</li>
        <li>Humidity values of 0 replaced with the training median.</li>
        <li>The single "weather 4" record merged into category 3.</li>
        <li>casual and registered excluded because they add up to the target (leakage).</li>
      </ul>

      <h3>Model</h3>
      <p>Linear Regression with one-hot encoding. Time-based split: first 80% for training, last 20% for testing.</p>
      <table>
        <thead><tr><th>Model</th><th>MAE</th><th>RMSE</th><th>R²</th></tr></thead>
        <tbody>
          <tr><td>Naive (training mean)</td><td>176.58</td><td>233.93</td><td>-0.156</td></tr>
          <tr><td>Linear Regression</td><td>98.09</td><td>131.01</td><td>0.637</td></tr>
        </tbody>
      </table>

      <h3>AI assistant</h3>
      <p>Retrieval-augmented generation: FastEmbed embeddings, a FAISS index and an LLM served by Groq.</p>

      <h3>Limitations</h3>
      <ul>
        <li>Data covers one city and only two years.</li>
        <li>The training file contains only days 1 to 19 of each month, so totals are not full-year totals.</li>
        <li>Errors are largest at rush hours (8:00, 17:00, 18:00).</li>
        <li>A linear model cannot fully capture how hour and working day interact.</li>
        <li>The assistant only knows a small set of documents and can make mistakes.</li>
      </ul>
    </div>
  );
}
