import { useNavigate } from "react-router-dom";

function ResultCard({ isAffected }) {
  const navigate = useNavigate();

  const handleTryAnother = () => {
    navigate("/");
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-2xl">
      {/* Privacy-first badge and avatar */}
      <div className="flex items-center justify-between mb-8">
        <div className="bg-gray-200 rounded-full px-4 py-2 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-gray-800 font-medium">Privacy-first</span>
        </div>
        {/* Avatar */}
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gray-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-5xl font-bold text-center mb-8">Result</h1>

      {/* Result ready text */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gray-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <p className="text-2xl font-medium">Your result is ready</p>
      </div>

      {isAffected ? (
        /* AFFECTED STATE */
        <>
          {/* Red gradient box */}
          <div className="relative mb-6">
            <div className="bg-gradient-to-br from-red-400 to-red-500 rounded-3xl p-12 mb-4">
              <p className="text-white text-6xl font-bold text-center">
                affected
              </p>
            </div>
            {/* Green checkmark overlay */}
            <div className="absolute bottom-0 left-8 transform translate-y-1/2 bg-white rounded-2xl p-4 shadow-lg">
              <svg
                className="w-12 h-12 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6 mt-12">
            <p className="text-xl font-bold mb-4">
              We found that you are affected.
            </p>
            <p className="text-gray-700 mb-4">
              This means that you are at risk of being affected by [specific
              condition]. We recommend taking the following steps to protect
              your privacy:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Step 1: [Action]</li>
              <li>Step 2: [Action]</li>
            </ul>
          </div>

          {/* View Details button */}
          <button className="w-full bg-gray-200 text-gray-800 py-4 px-8 rounded-2xl text-xl font-semibold hover:bg-gray-300 transition-colors">
            View Details
          </button>
        </>
      ) : (
        /* NOT AFFECTED STATE */
        <>
          {/* Green circle with checkmark */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>

            <p className="text-3xl font-bold mb-4">You are not affected</p>

            {/* Not affected badge */}
            <div className="bg-green-100 rounded-full px-6 py-2 flex items-center gap-2 mb-8">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-semibold">Not affected</span>
            </div>
          </div>

          {/* Try another button */}
          <button
            onClick={handleTryAnother}
            className="w-full bg-gray-200 text-gray-800 py-4 px-8 rounded-2xl text-xl font-semibold hover:bg-gray-300 transition-colors"
          >
            Try another voice file
          </button>
        </>
      )}
    </div>
  );
}

export default ResultCard;
