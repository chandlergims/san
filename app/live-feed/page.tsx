import Clock from "../components/Clock";
import Navbar from "../components/Navbar";

export default function LiveFeed() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#2c001e' }}>
      <Clock />
      <Navbar />
    </div>
  );
}
