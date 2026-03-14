"use client";

import { useEffect, useRef, useState } from "react";

export function CuteRobo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const roboX = canvas.width / 2;
    const roboY = canvas.height / 2;

    // Calculate angle to mouse for head tilt
    const angle = Math.atan2(mousePos.y - roboY, mousePos.x - roboX);
    const headTilt = angle * 0.2;

    // Clear canvas
    ctx.fillStyle = "rgba(13, 13, 26, 0)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw shadow on ground
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.beginPath();
    ctx.ellipse(roboX, roboY + 110, 40, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(roboX, roboY);

    // Legs
    ctx.fillStyle = "#d8d8e0";
    ctx.fillRect(-15, 75, 10, 30);
    ctx.fillRect(5, 75, 10, 30);

    // Body - rounded rectangle
    ctx.fillStyle = "#e0e0ea";
    const bodyWidth = 50;
    const bodyHeight = 55;
    ctx.beginPath();
    ctx.moveTo(-bodyWidth / 2 + 8, -bodyHeight / 2);
    ctx.lineTo(bodyWidth / 2 - 8, -bodyHeight / 2);
    ctx.quadraticCurveTo(bodyWidth / 2, -bodyHeight / 2, bodyWidth / 2, -bodyHeight / 2 + 8);
    ctx.lineTo(bodyWidth / 2, bodyHeight / 2 - 8);
    ctx.quadraticCurveTo(bodyWidth / 2, bodyHeight / 2, bodyWidth / 2 - 8, bodyHeight / 2);
    ctx.lineTo(-bodyWidth / 2 + 8, bodyHeight / 2);
    ctx.quadraticCurveTo(-bodyWidth / 2, bodyHeight / 2, -bodyWidth / 2, bodyHeight / 2 - 8);
    ctx.lineTo(-bodyWidth / 2, -bodyHeight / 2 + 8);
    ctx.quadraticCurveTo(-bodyWidth / 2, -bodyHeight / 2, -bodyWidth / 2 + 8, -bodyHeight / 2);
    ctx.fill();

    // Body shine
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(-18, -20, 12, 35);

    // Left arm
    ctx.fillStyle = "#d8d8e0";
    ctx.fillRect(-30, 5, 12, 40);

    // Right arm
    ctx.fillStyle = "#d8d8e0";
    ctx.fillRect(18, 5, 12, 40);

    // Head - save and rotate for mouse tracking
    ctx.save();
    ctx.rotate(headTilt);

    ctx.fillStyle = "#f0f0f8";
    const headWidth = 60;
    const headHeight = 55;
    ctx.beginPath();
    ctx.moveTo(-headWidth / 2 + 12, -headHeight / 2);
    ctx.lineTo(headWidth / 2 - 12, -headHeight / 2);
    ctx.quadraticCurveTo(headWidth / 2, -headHeight / 2, headWidth / 2, -headHeight / 2 + 12);
    ctx.lineTo(headWidth / 2, headHeight / 2 - 8);
    ctx.quadraticCurveTo(headWidth / 2, headHeight / 2, headWidth / 2 - 8, headHeight / 2);
    ctx.lineTo(-headWidth / 2 + 8, headHeight / 2);
    ctx.quadraticCurveTo(-headWidth / 2, headHeight / 2, -headWidth / 2, headHeight / 2 - 8);
    ctx.lineTo(-headWidth / 2, -headHeight / 2 + 12);
    ctx.quadraticCurveTo(-headWidth / 2, -headHeight / 2, -headWidth / 2 + 12, -headHeight / 2);
    ctx.fill();

    // Head shine/highlight
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    ctx.fillRect(-20, -18, 16, 22);

    // Eyes container
    const eyeY = -8;
    const eyeGap = 16;

    // Left eye background (white)
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(-eyeGap, eyeY, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Right eye background (white)
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(eyeGap, eyeY, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Calculate pupil position based on mouse
    const canvas_rect = canvas.getBoundingClientRect();
    const canvasCenterX = canvas_rect.left + canvas_rect.width / 2;
    const canvasCenterY = canvas_rect.top + canvas_rect.height / 2;
    const dx = mousePos.x - canvasCenterX;
    const dy = mousePos.y - canvasCenterY;
    const pupilAngle = Math.atan2(dy, dx);
    const pupilDistance = 4;

    // Left pupil
    const leftPupilX = -eyeGap + Math.cos(pupilAngle) * pupilDistance;
    const leftPupilY = eyeY + Math.sin(pupilAngle) * pupilDistance;
    ctx.fillStyle = "#2d2d3d";
    ctx.beginPath();
    ctx.ellipse(leftPupilX, leftPupilY, 6, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Right pupil
    const rightPupilX = eyeGap + Math.cos(pupilAngle) * pupilDistance;
    const rightPupilY = eyeY + Math.sin(pupilAngle) * pupilDistance;
    ctx.fillStyle = "#2d2d3d";
    ctx.beginPath();
    ctx.ellipse(rightPupilX, rightPupilY, 6, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eye shine/reflection
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.beginPath();
    ctx.arc(leftPupilX - 2, leftPupilY - 2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.beginPath();
    ctx.arc(rightPupilX - 2, rightPupilY - 2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // Restore after head rotation

    // Antenna left
    ctx.strokeStyle = "#c8c8d0";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-15, -35);
    ctx.quadraticCurveTo(-20, -55, -18, -70);
    ctx.stroke();

    // Antenna right
    ctx.strokeStyle = "#c8c8d0";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(15, -35);
    ctx.quadraticCurveTo(20, -55, 18, -70);
    ctx.stroke();

    // Antenna balls
    ctx.fillStyle = "#e8a0e8";
    ctx.beginPath();
    ctx.arc(-18, -72, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e8a0e8";
    ctx.beginPath();
    ctx.arc(18, -72, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }, [mousePos]);

  return (
    <canvas
      ref={canvasRef}
      width={140}
      height={160}
      className="fixed z-50"
      style={{
        pointerEvents: "none",
        left: "30px",
        top: "50%",
        transform: "translateY(-50%)",
      }}
    />
  );
}
