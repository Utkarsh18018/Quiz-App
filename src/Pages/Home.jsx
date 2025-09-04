import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');
        .font-sans { font-family: 'Inter', sans-serif; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        @keyframes fadeInDown { from {opacity: 0;transform: translateY(-25px);} to {opacity: 1;transform: translateY(0);} }
        .animate-fade-in-down { animation: fadeInDown 0.8s ease-out forwards; }

        /* Button enhancements */
        .btn-3d {
          background: linear-gradient(145deg, #7f5af0, #9d70ff);
          border: none;
          border-radius: 24px;
          color: white;
          font-weight: 700;
          font-size: 1.125rem;
          padding: 16px 36px;
          box-shadow: 0 8px 15px rgba(0,0,0,0.15);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .btn-3d:hover {
          transform: translateY(-4px) scale(1.05);
          box-shadow: 0 12px 20px rgba(0,0,0,0.25);
          background: linear-gradient(145deg, #9d70ff, #7f5af0);
        }

        .btn-3d:active {
          transform: translateY(0px) scale(0.98);
          box-shadow: 0 6px 10px rgba(0,0,0,0.2);
        }
      `}</style>

      <div className="min-h-screen bg-white flex items-center justify-center p-6 font-sans">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Text Section */}
          <div className="text-center lg:text-left space-y-6 order-2 lg:order-1">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-800 animate-fade-in-down">
              Welcome
            </h1>
            <p className="text-lg md:text-xl text-gray-600 animate-fade-in-down">
              Ready to challenge your mind? Dive into a world of fun quizzes and trivia!
            </p>
            <button
              className="btn-3d animate-fade-in-down"
              onClick={() => navigate('/quiz')}
            >
              Start Quiz
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* SVG Illustration Section */}
          <div className="flex justify-center items-center order-1 lg:order-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="400" height="400">
              <defs>
                <linearGradient id="gradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#4facfe"/>
                  <stop offset="100%" stop-color="#00f2fe"/>
                </linearGradient>
                <linearGradient id="gradPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#9d50bb"/>
                  <stop offset="100%" stop-color="#6e48aa"/>
                </linearGradient>
              </defs>

              <circle cx="100" cy="100" r="80" fill="url(#gradBlue)" opacity="0.25">
                <animate attributeName="cx" values="100;130;100" dur="10s" repeatCount="indefinite"/>
                <animate attributeName="cy" values="100;140;100" dur="10s" repeatCount="indefinite"/>
              </circle>
              <circle cx="700" cy="500" r="120" fill="url(#gradPurple)" opacity="0.2">
                <animate attributeName="cx" values="700;670;700" dur="12s" repeatCount="indefinite"/>
                <animate attributeName="cy" values="500;470;500" dur="12s" repeatCount="indefinite"/>
              </circle>

              <g transform="translate(400,300)">
                <rect x="-60" y="-60" width="120" height="120" fill="url(#gradBlue)" rx="16" ry="16">
                  <animateTransform attributeName="transform" type="rotate" values="0 0 0; 360 0 0" dur="20s" repeatCount="indefinite"/>
                </rect>
                <rect x="-100" y="80" width="60" height="60" fill="url(#gradPurple)" rx="12" ry="12">
                  <animateTransform attributeName="transform" type="rotate" values="0 0 0; 360 0 0" dur="15s" repeatCount="indefinite"/>
                  <animate attributeName="y" values="80;60;80" dur="5s" repeatCount="indefinite"/>
                </rect>
                <rect x="60" y="100" width="50" height="50" fill="url(#gradBlue)" rx="10" ry="10">
                  <animateTransform attributeName="transform" type="rotate" values="0 0 0; -360 0 0" dur="18s" repeatCount="indefinite"/>
                  <animate attributeName="y" values="100;120;100" dur="6s" repeatCount="indefinite"/>
                </rect>
                <text x="0" y="10" text-anchor="middle" font-size="48" font-weight="700" fill="#fff" font-family="Inter, sans-serif">?</text>
              </g>

              <circle cx="250" cy="400" r="10" fill="#00f2fe">
                <animate attributeName="cy" values="400;420;400" dur="4s" repeatCount="indefinite"/>
              </circle>
              <circle cx="550" cy="150" r="12" fill="#9d50bb">
                <animate attributeName="cy" values="150;130;150" dur="5s" repeatCount="indefinite"/>
              </circle>
            </svg>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
