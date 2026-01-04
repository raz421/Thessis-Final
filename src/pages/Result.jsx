import { useEffect, useState } from "react";
import ResultCard from "../components/ResultCard";

function Result() {
  const [isAffected, setIsAffected] = useState(null);

  useEffect(() => {
    // Generate random result each time the page loads
    setIsAffected(Math.random() > 0.5);
  }, []);

  if (isAffected === null) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-8">
      <ResultCard isAffected={isAffected} />
    </div>
  );
}

export default Result;
