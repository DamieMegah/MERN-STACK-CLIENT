import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
    } else {
      setUsername(user);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="vh-100 position-relative overflow-hidden bg-dark">

      {/* Neon grid background */}
      <canvas id="neonGrid" className="position-absolute w-100 h-100"></canvas>

      {/* Floating particle stars */}
      <canvas id="stars" className="position-absolute w-100 h-100"></canvas>

      {/* Glassmorphism dashboard card */}
      <div className="glass-card text-center shadow-lg animate position-relative mx-auto">
        <h1 className="display-4 fw-bold mb-3 text-white">
          Welcome, {username}
        </h1>
        <p className="lead mb-4 text-light">
          Your futuristic dashboard awaits
        </p>
        <div className="d-flex justify-content-center gap-3">
          <button className="btn btn-outline-info btn-futuristic px-4">
            Dashboard
          </button>
          <button
            className="btn btn-outline-danger btn-futuristic px-4"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        /* Glass card */
        .glass-card {
          position: relative;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.05);
          border-radius: 20px;
          padding: 3rem 2rem;
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255,255,255,0.2);
          z-index: 10;
          max-width: 450px;
        }

        /* Floating animation */
        .animate {
          animation: float 5s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(-50%) translateY(0px); }
          50% { transform: translateY(-50%) translateY(-15px); }
          100% { transform: translateY(-50%) translateY(0px); }
        }

        /* Futuristic buttons */
        .btn-futuristic {
          transition: all 0.3s ease;
          color: #fff;
          border: 2px solid #0d6efd;
          background: rgba(13,110,253,0.2);
        }
        .btn-futuristic:hover {
          color: #0d6efd;
          background: rgba(13,110,253,0.7);
          box-shadow: 0 0 20px #0d6efd;
          transform: translateY(-3px);
        }

        /* Neon glow text */
        .glass-card h1, .glass-card p {
          text-shadow: 0 0 15px rgba(13,110,253,0.7);
        }

        canvas {
          display: block;
          position: absolute;
          top: 0;
          left: 0;
          z-index: 1;
        }
      `}</style>

      {/* Particle and grid animation scripts */}
      <script>{`
        // Stars Particle System
        const starCanvas = document.getElementById('stars');
        const starCtx = starCanvas.getContext('2d');
        starCanvas.width = window.innerWidth;
        starCanvas.height = window.innerHeight;

        const stars = [];
        const STAR_COUNT = 120;

        for(let i=0;i<STAR_COUNT;i++){
          stars.push({
            x: Math.random()*starCanvas.width,
            y: Math.random()*starCanvas.height,
            radius: Math.random()*1.5,
            speed: Math.random()*0.5
          });
        }

        function drawStars(){
          starCtx.clearRect(0,0,starCanvas.width,starCanvas.height);
          starCtx.fillStyle='white';
          stars.forEach(s=>{
            starCtx.beginPath();
            starCtx.arc(s.x, s.y, s.radius, 0, Math.PI*2);
            starCtx.fill();
            s.y -= s.speed;
            if(s.y<0) s.y=starCanvas.height;
          });
          requestAnimationFrame(drawStars);
        }
        drawStars();

        // Neon Grid
        const gridCanvas = document.getElementById('neonGrid');
        const gridCtx = gridCanvas.getContext('2d');
        gridCanvas.width = window.innerWidth;
        gridCanvas.height = window.innerHeight;

        function drawGrid(){
          gridCtx.clearRect(0,0,gridCanvas.width,gridCanvas.height);
          gridCtx.strokeStyle = 'rgba(13,110,253,0.2)';
          gridCtx.lineWidth = 1;

          const spacing = 50;
          for(let x=0; x<gridCanvas.width; x+=spacing){
            gridCtx.beginPath();
            gridCtx.moveTo(x,0);
            gridCtx.lineTo(x,gridCanvas.height);
            gridCtx.stroke();
          }
          for(let y=0; y<gridCanvas.height; y+=spacing){
            gridCtx.beginPath();
            gridCtx.moveTo(0,y);
            gridCtx.lineTo(gridCanvas.width,y);
            gridCtx.stroke();
          }

          requestAnimationFrame(drawGrid);
        }
        drawGrid();

        window.addEventListener('resize', ()=>{
          starCanvas.width = gridCanvas.width = window.innerWidth;
          starCanvas.height = gridCanvas.height = window.innerHeight;
        });
      `}</script>

    </div>
  );
}

export default Home;
