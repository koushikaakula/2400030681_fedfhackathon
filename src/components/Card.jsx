export default function Card({ title, value, color }) {
  return (
    <div className={`card ${color}`}>
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}
