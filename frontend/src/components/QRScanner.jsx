import React, { useRef, useEffect, useState } from "react";
import jsQR from "jsqr";
import { FaQrcode } from "react-icons/fa";

export default function QRScanner({ onScan }) {
  const videoRef = useRef();
  const canvasRef = useRef();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    let rafId;
    const video = videoRef.current;
    const beepAudio = new Audio("/beep.mp3");

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        video.srcObject = stream;
        await video.play();

        const tick = () => {
          const canvas = canvasRef.current;
          if (video && canvas) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imgData.data, canvas.width, canvas.height);

            if (code && !scanned) {
              let payload;
              try { payload = JSON.parse(code.data); } catch { payload = code.data; }
              onScan(payload);
              setScanned(true);
              beepAudio.play();
              ctx.strokeStyle = "#34D399";
              ctx.lineWidth = 6;
              ctx.strokeRect(0, 0, canvas.width, canvas.height);
            }
          }
          rafId = requestAnimationFrame(tick);
        };
        tick();
      } catch (err) { console.error(err); }
    }

    startCamera();
    return () => {
      cancelAnimationFrame(rafId);
      if (video?.srcObject) video.srcObject.getTracks().forEach(track => track.stop());
    };
  }, [onScan, scanned]);

  return (
    <div className="flex flex-col items-center bg-gradient-to-r from-indigo-100 to-purple-100 p-4 rounded-2xl shadow-xl w-full max-w-md mx-auto animate-fadeIn">
      <div className="relative w-full h-64 rounded-xl overflow-hidden border-4 border-gray-300">
        <video ref={videoRef} className="w-full h-full object-cover" />
        <canvas ref={canvasRef} style={{ display: "none" }} />
        <div className="absolute top-2 left-2 text-white text-lg font-bold flex items-center gap-2">
          <FaQrcode /> Scan QR
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-2 text-center">
        Point your camera at a QR code
      </p>
      {scanned && <p className="text-green-600 mt-2 font-semibold">QR Code Scanned!</p>}
    </div>
  );
}
