'use client';

import { useRef, useEffect, useState } from 'react';

interface CanvasProps {
  width: number;
  height: number;
}

const Canvas = ({ width, height }: CanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState<'pen' | 'eraser'>('pen');
  const [brushSize, setBrushSize] = useState(5);
  const [brushColor, setBrushColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = width;
    canvas.height = height;

    // Set initial background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update brush settings
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [width, height, bgColor]);

  useEffect(() => {
    // Update brush settings when they change
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineWidth = brushSize;
    ctx.strokeStyle = currentTool === 'pen' ? brushColor : bgColor;
  }, [brushSize, brushColor, currentTool, bgColor]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);

    // Get position relative to canvas
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.nativeEvent.offsetX;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.nativeEvent.offsetY;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get position relative to canvas
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.nativeEvent.offsetX;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.nativeEvent.offsetY;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear and reset background
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  // Set up event listeners for brush size updates
  useEffect(() => {
    const brushSizeInput = document.getElementById('brushSize') as HTMLInputElement;
    const mobileBrushSizeInput = document.getElementById('mobileBrushSize') as HTMLInputElement;
    const brushSizeValue = document.getElementById('brushSizeValue');
    const mobileBrushSizeValue = document.getElementById('mobileBrushSizeValue');

    const updateBrushSize = (e: Event) => {
      const size = parseInt((e.target as HTMLInputElement).value);
      setBrushSize(size);
      if (brushSizeValue) brushSizeValue.textContent = `${size}px`;
      if (mobileBrushSizeValue) mobileBrushSizeValue.textContent = `${size}px`;
    };

    if (brushSizeInput) {
      brushSizeInput.addEventListener('input', updateBrushSize);
      brushSizeInput.value = brushSize.toString();
    }
    if (mobileBrushSizeInput) {
      mobileBrushSizeInput.addEventListener('input', updateBrushSize);
      mobileBrushSizeInput.value = brushSize.toString();
    }

    // Set initial values
    if (brushSizeValue) brushSizeValue.textContent = `${brushSize}px`;
    if (mobileBrushSizeValue) mobileBrushSizeValue.textContent = `${brushSize}px`;

    return () => {
      if (brushSizeInput) brushSizeInput.removeEventListener('input', updateBrushSize);
      if (mobileBrushSizeInput) mobileBrushSizeInput.removeEventListener('input', updateBrushSize);
    };
  }, [brushSize]);

  // Set up event listeners for brush color updates
  useEffect(() => {
    const brushColorInput = document.getElementById('brushColor') as HTMLInputElement;
    const mobileBrushColorInput = document.getElementById('mobileBrushColor') as HTMLInputElement;

    const updateBrushColor = (e: Event) => {
      const color = (e.target as HTMLInputElement).value;
      setBrushColor(color);
    };

    if (brushColorInput) {
      brushColorInput.addEventListener('input', updateBrushColor);
      brushColorInput.value = brushColor;
    }
    if (mobileBrushColorInput) {
      mobileBrushColorInput.addEventListener('input', updateBrushColor);
      mobileBrushColorInput.value = brushColor;
    }

    return () => {
      if (brushColorInput) brushColorInput.removeEventListener('input', updateBrushColor);
      if (mobileBrushColorInput) mobileBrushColorInput.removeEventListener('input', updateBrushColor);
    };
  }, [brushColor]);

  // Set up event listeners for background color updates
  useEffect(() => {
    const bgColorInput = document.getElementById('bgColor') as HTMLInputElement;

    const updateBgColor = (e: Event) => {
      const color = (e.target as HTMLInputElement).value;
      setBgColor(color);
    };

    if (bgColorInput) {
      bgColorInput.addEventListener('input', updateBgColor);
      bgColorInput.value = bgColor;
    }

    return () => {
      if (bgColorInput) bgColorInput.removeEventListener('input', updateBgColor);
    };
  }, [bgColor]);

  // Set up event listeners for clear button
  useEffect(() => {
    const clearBtn = document.getElementById('clearCanvas') as HTMLButtonElement;
    const mobileClearBtn = document.getElementById('mobileClearCanvas') as HTMLButtonElement;

    const handleClear = () => {
      clearCanvas();
    };

    if (clearBtn) {
      clearBtn.addEventListener('click', handleClear);
    }
    if (mobileClearBtn) {
      mobileClearBtn.addEventListener('click', handleClear);
    }

    return () => {
      if (clearBtn) clearBtn.removeEventListener('click', handleClear);
      if (mobileClearBtn) mobileClearBtn.removeEventListener('click', handleClear);
    };
  }, [bgColor]);

  // Function to export canvas as different formats
  const exportCanvas = (format: 'png' | 'jpeg' | 'webp') => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Create a temporary canvas to ensure proper background
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');

    if (tempCtx) {
      // Fill with background color
      tempCtx.fillStyle = bgColor;
      tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
      
      // Draw the original canvas content on top
      tempCtx.drawImage(canvas, 0, 0);
      
      // Determine MIME type and extension
      let mimeType = '';
      let extension = '';
      
      switch (format) {
        case 'png':
          mimeType = 'image/png';
          extension = 'png';
          break;
        case 'jpeg':
          mimeType = 'image/jpeg';
          extension = 'jpeg';
          break;
        case 'webp':
          mimeType = 'image/webp';
          extension = 'webp';
          break;
        default:
          mimeType = 'image/png';
          extension = 'png';
      }
      
      // Get the data URL and create download link
      const dataURL = tempCanvas.toDataURL(mimeType, format === 'jpeg' ? 0.9 : undefined);
      
      // Create a link element and trigger download
      const link = document.createElement('a');
      link.download = `canvas-export.${extension}`;
      link.href = dataURL;
      link.click();
    }
  };

  // Set up event listeners for export buttons
  useEffect(() => {
    const exportPNG = document.getElementById('exportPNG') as HTMLButtonElement;
    const exportJPG = document.getElementById('exportJPG') as HTMLButtonElement;
    const exportWEBP = document.getElementById('exportWEBP') as HTMLButtonElement;
    const mobileExportPNG = document.getElementById('mobileExportPNG') as HTMLButtonElement;
    const mobileExportJPG = document.getElementById('mobileExportJPG') as HTMLButtonElement;
    const mobileExportWEBP = document.getElementById('mobileExportWEBP') as HTMLButtonElement;

    const handleExportPNG = () => exportCanvas('png');
    const handleExportJPG = () => exportCanvas('jpeg');
    const handleExportWEBP = () => exportCanvas('webp');

    if (exportPNG) exportPNG.addEventListener('click', handleExportPNG);
    if (exportJPG) exportJPG.addEventListener('click', handleExportJPG);
    if (exportWEBP) exportWEBP.addEventListener('click', handleExportWEBP);
    if (mobileExportPNG) mobileExportPNG.addEventListener('click', handleExportPNG);
    if (mobileExportJPG) mobileExportJPG.addEventListener('click', handleExportJPG);
    if (mobileExportWEBP) mobileExportWEBP.addEventListener('click', handleExportWEBP);

    return () => {
      if (exportPNG) exportPNG.removeEventListener('click', handleExportPNG);
      if (exportJPG) exportJPG.removeEventListener('click', handleExportJPG);
      if (exportWEBP) exportWEBP.removeEventListener('click', handleExportWEBP);
      if (mobileExportPNG) mobileExportPNG.removeEventListener('click', handleExportPNG);
      if (mobileExportJPG) mobileExportJPG.removeEventListener('click', handleExportJPG);
      if (mobileExportWEBP) mobileExportWEBP.removeEventListener('click', handleExportWEBP);
    };
  }, [bgColor]);

  return (
    <canvas
      ref={canvasRef}
      className="canvas"
      width={width}
      height={height}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={stopDrawing}
    />
  );
};

export default Canvas;