"use client";

import { useEffect, useState } from "react";

export default function FluidBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 blur-3xl">
        <div className="md:hidden">
          <div
            className="absolute w-80 h-80 bg-sky-300 rounded-full opacity-70"
            style={{
              animation: "float-1 8s ease-in-out infinite",
              top: "-10%",
              left: "-20%",
            }}
          />
          <div
            className="absolute w-64 h-64 bg-gray-900 rounded-full opacity-80"
            style={{
              animation: "float-2 10s ease-in-out infinite",
              top: "70%",
              right: "-15%",
            }}
          />
          <div
            className="absolute w-72 h-72 bg-sky-300 rounded-full opacity-75"
            style={{
              animation: "float-3 9s ease-in-out infinite",
              bottom: "-10%",
              left: "70%",
            }}
          />
          <div
            className="absolute w-68 h-68 bg-black rounded-full opacity-85"
            style={{
              animation: "float-4 7s ease-in-out infinite",
              top: "20%",
              right: "-10%",
            }}
          />
        </div>

        <div className="hidden md:block">
          <div
            className="absolute w-96 h-96 bg-sky-300 rounded-full opacity-75"
            style={{
              animation: "float-1 8s ease-in-out infinite",
              animationDelay: "0s",
              top: "-8%",
              left: "-12%",
            }}
          />

          <div
            className="absolute w-64 h-64 bg-sky-300 rounded-full opacity-80"
            style={{
              animation: "float-2 10s ease-in-out infinite",
              animationDelay: "2s",
              top: "15%",
              right: "-5%",
            }}
          />

          <div
            className="absolute w-80 h-80 bg-sky-300 rounded-full opacity-70"
            style={{
              animation: "float-3 9s ease-in-out infinite",
              animationDelay: "4s",
              bottom: "-3%",
              left: "25%",
            }}
          />

          <div
            className="absolute w-72 h-72 bg-sky-300 rounded-full opacity-85"
            style={{
              animation: "float-4 7s ease-in-out infinite",
              animationDelay: "1s",
              top: "35%",
              left: "70%",
            }}
          />

          <div
            className="absolute w-88 h-88 bg-sky-300 rounded-full opacity-75"
            style={{
              animation: "float-5 11s ease-in-out infinite",
              animationDelay: "6s",
              top: "75%",
              right: "20%",
            }}
          />

          <div
            className="absolute w-76 h-76 bg-sky-300 rounded-full opacity-80"
            style={{
              animation: "float-6 9s ease-in-out infinite",
              animationDelay: "3s",
              top: "15%",
              left: "10%",
            }}
          />

          <div
            className="absolute w-84 h-84 bg-sky-300 rounded-full opacity-75"
            style={{
              animation: "float-7 8s ease-in-out infinite",
              animationDelay: "5s",
              bottom: "10%",
              right: "70%",
            }}
          />

          <div
            className="absolute w-68 h-68 bg-sky-300 rounded-full opacity-85"
            style={{
              animation: "float-8 10s ease-in-out infinite",
              animationDelay: "7s",
              top: "80%",
              left: "20%",
            }}
          />

          <div
            className="absolute w-92 h-92 bg-gray-900 rounded-full opacity-90"
            style={{
              animation: "float-9 12s ease-in-out infinite",
              animationDelay: "2s",
              top: "10%",
              left: "-15%",
            }}
          />

          <div
            className="absolute w-84 h-84 bg-black rounded-full opacity-85"
            style={{
              animation: "float-10 9s ease-in-out infinite",
              animationDelay: "8s",
              top: "5%",
              left: "60%",
            }}
          />

          <div
            className="absolute w-78 h-78 bg-gray-800 rounded-full opacity-80"
            style={{
              animation: "float-11 11s ease-in-out infinite",
              animationDelay: "4s",
              bottom: "15%",
              right: "-15%",
            }}
          />

          <div
            className="absolute w-70 h-70 bg-gray-900 rounded-full opacity-75"
            style={{
              animation: "float-12 8s ease-in-out infinite",
              animationDelay: "6s",
              top: "70%",
              left: "80%",
            }}
          />

          <div
            className="absolute w-86 h-86 bg-black rounded-full opacity-85"
            style={{
              animation: "float-13 10s ease-in-out infinite",
              animationDelay: "1s",
              bottom: "-5%",
              left: "5%",
            }}
          />

          <div
            className="absolute w-74 h-74 bg-sky-300 rounded-full opacity-70"
            style={{
              animation: "float-14 7s ease-in-out infinite",
              animationDelay: "3s",
              top: "85%",
              left: "75%",
            }}
          />

          <div
            className="absolute w-82 h-82 bg-sky-300 rounded-full opacity-80"
            style={{
              animation: "float-15 9s ease-in-out infinite",
              animationDelay: "5s",
              top: "-5%",
              right: "15%",
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes float-1 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(80px, -60px) scale(1.2) rotate(45deg);
          }
          50% {
            transform: translate(-50px, -140px) scale(0.8) rotate(90deg);
          }
          75% {
            transform: translate(-120px, -30px) scale(1.1) rotate(180deg);
          }
        }

        @keyframes float-2 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-90px, 70px) scale(0.9) rotate(-30deg);
          }
          50% {
            transform: translate(-170px, -40px) scale(1.3) rotate(120deg);
          }
          75% {
            transform: translate(-30px, 110px) scale(0.85) rotate(270deg);
          }
        }

        @keyframes float-3 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(110px, -50px) scale(1.15) rotate(60deg);
          }
          50% {
            transform: translate(30px, -130px) scale(0.75) rotate(180deg);
          }
          75% {
            transform: translate(-80px, -90px) scale(1.25) rotate(300deg);
          }
        }

        @keyframes float-4 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-60px, 90px) scale(0.95) rotate(-60deg);
          }
          50% {
            transform: translate(-140px, 180px) scale(1.1) rotate(150deg);
          }
          75% {
            transform: translate(-200px, 50px) scale(0.9) rotate(240deg);
          }
        }

        @keyframes float-5 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(70px, -80px) scale(1.3) rotate(90deg);
          }
          50% {
            transform: translate(-90px, -160px) scale(0.7) rotate(180deg);
          }
          75% {
            transform: translate(-160px, -40px) scale(1.05) rotate(270deg);
          }
        }

        @keyframes float-6 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(100px, 120px) scale(0.85) rotate(-45deg);
          }
          50% {
            transform: translate(180px, 30px) scale(1.2) rotate(135deg);
          }
          75% {
            transform: translate(60px, 150px) scale(0.8) rotate(225deg);
          }
        }

        @keyframes float-7 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-40px, -90px) scale(1.1) rotate(75deg);
          }
          50% {
            transform: translate(90px, -120px) scale(0.9) rotate(150deg);
          }
          75% {
            transform: translate(50px, -40px) scale(1.15) rotate(315deg);
          }
        }

        @keyframes float-8 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-110px, 60px) scale(0.95) rotate(-90deg);
          }
          50% {
            transform: translate(-20px, 140px) scale(1.25) rotate(180deg);
          }
          75% {
            transform: translate(-150px, 80px) scale(0.75) rotate(270deg);
          }
        }

        @keyframes float-9 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(85px, -70px) scale(1.05) rotate(45deg);
          }
          50% {
            transform: translate(-65px, 40px) scale(0.9) rotate(135deg);
          }
          75% {
            transform: translate(-35px, -100px) scale(1.2) rotate(225deg);
          }
        }

        @keyframes float-10 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-75px, 100px) scale(1.1) rotate(-120deg);
          }
          50% {
            transform: translate(-150px, 190px) scale(0.8) rotate(120deg);
          }
          75% {
            transform: translate(-100px, 60px) scale(1.05) rotate(240deg);
          }
        }

        @keyframes float-11 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(95px, -45px) scale(0.9) rotate(60deg);
          }
          50% {
            transform: translate(40px, -110px) scale(1.3) rotate(180deg);
          }
          75% {
            transform: translate(130px, -70px) scale(0.85) rotate(300deg);
          }
        }

        @keyframes float-12 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-55px, 50px) scale(1.15) rotate(-75deg);
          }
          50% {
            transform: translate(-120px, -25px) scale(0.75) rotate(150deg);
          }
          75% {
            transform: translate(-80px, 90px) scale(1.1) rotate(285deg);
          }
        }

        @keyframes float-13 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(-130px, 85px) scale(0.95) rotate(105deg);
          }
          50% {
            transform: translate(-70px, 170px) scale(1.2) rotate(210deg);
          }
          75% {
            transform: translate(-180px, 40px) scale(0.8) rotate(315deg);
          }
        }

        @keyframes float-14 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(65px, -95px) scale(1.05) rotate(-150deg);
          }
          50% {
            transform: translate(-45px, -180px) scale(0.85) rotate(90deg);
          }
          75% {
            transform: translate(-110px, -60px) scale(1.25) rotate(195deg);
          }
        }

        @keyframes float-15 {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(120px, 45px) scale(0.9) rotate(30deg);
          }
          50% {
            transform: translate(200px, -80px) scale(1.1) rotate(165deg);
          }
          75% {
            transform: translate(80px, 120px) scale(0.95) rotate(255deg);
          }
        }
      `}</style>
    </div>
  );
}
