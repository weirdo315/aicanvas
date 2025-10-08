'use client';

import { useState, useRef, useEffect } from 'react';
import Canvas from '@/components/Canvas';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Handle window resize to adjust canvas size
  useEffect(() => {
    const handleResize = () => {
      // For mobile, use full available width with aspect ratio
      if (window.innerWidth < 768) {
        setCanvasSize({
          width: window.innerWidth - 20,
          height: (window.innerWidth - 20) * 0.75, // 4:3 aspect ratio
        });
      } else {
        // For desktop, use a reasonable size that leaves room for sidebar
        setCanvasSize({
          width: Math.min(800, window.innerWidth * 0.7),
          height: Math.min(600, window.innerHeight * 0.7),
        });
      }
    };

    // Initial call
    handleResize();
    
    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Clean up
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="container-fluid">
      {/* Mobile Top Bar */}
      <header className="mobile-menu row">
        <div className="col-12">
          <div className="flex justify-between items-center p-2">
            <h1 className="text-xl font-bold">AI Canvas</h1>
            <button className="btn btn-primary" onClick={toggleMenu}>
              {isMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-row min-h-screen">
        {/* Sidebar for PC - Hidden on mobile */}
        <aside className="sidebar w-64 bg-gray-100 p-4 md:block hidden">
          <h2 className="text-lg font-semibold mb-4">Tools & Options</h2>
          
          <div className="mb-6">
            <label className="label">Brush Size</label>
            <input 
              type="range" 
              min="1" 
              max="50" 
              defaultValue="5" 
              className="w-full"
              id="brushSize"
            />
            <span id="brushSizeValue">5px</span>
          </div>
          
          <div className="mb-6">
            <label className="label">Brush Color</label>
            <input 
              type="color" 
              defaultValue="#000000" 
              className="w-full h-10"
              id="brushColor"
            />
          </div>
          
          <div className="mb-6">
            <label className="label">Background Color</label>
            <input 
              type="color" 
              defaultValue="#FFFFFF" 
              className="w-full h-10"
              id="bgColor"
            />
          </div>
          
          <div className="mb-6">
            <label className="label">Canvas Size</label>
            <div className="flex gap-2">
              <input 
                type="number" 
                placeholder="Width" 
                defaultValue={canvasSize.width} 
                className="input w-full"
                id="canvasWidth"
              />
              <input 
                type="number" 
                placeholder="Height" 
                defaultValue={canvasSize.height} 
                className="input w-full"
                id="canvasHeight"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <button className="btn btn-secondary w-full" id="clearCanvas">
              Clear Canvas
            </button>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Export Options</h3>
            <div className="flex flex-col gap-2">
              <button className="btn btn-success w-full" id="exportPNG">
                Export as PNG
              </button>
              <button className="btn btn-success w-full" id="exportJPG">
                Export as JPEG
              </button>
              <button className="btn btn-success w-full" id="exportWEBP">
                Export as WEBP
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Menu - Hidden on PC */}
        {isMenuOpen && (
          <aside className="mobile-menu fixed top-16 left-0 right-0 bg-white z-10 shadow-lg p-4 md:hidden">
            <div className="mb-4">
              <label className="label">Brush Size</label>
              <input 
                type="range" 
                min="1" 
                max="50" 
                defaultValue="5" 
                className="w-full"
                id="mobileBrushSize"
              />
              <span id="mobileBrushSizeValue">5px</span>
            </div>
            
            <div className="mb-4">
              <label className="label">Brush Color</label>
              <input 
                type="color" 
                defaultValue="#000000" 
                className="w-full h-10"
                id="mobileBrushColor"
              />
            </div>
            
            <div className="mb-4">
              <button className="btn btn-secondary w-full" id="mobileClearCanvas">
                Clear Canvas
              </button>
            </div>
            
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Export Options</h3>
              <div className="flex flex-col gap-2">
                <button className="btn btn-success w-full" id="mobileExportPNG">
                  Export as PNG
                </button>
                <button className="btn btn-success w-full" id="mobileExportJPG">
                  Export as JPEG
                </button>
                <button className="btn btn-success w-full" id="mobileExportWEBP">
                  Export as WEBP
                </button>
              </div>
            </div>
          </aside>
        )}

        {/* Main Content Area */}
        <main className="main-content flex-1 p-4">
          <div className="canvas-wrapper bg-gray-200 rounded-lg p-4 flex justify-center items-center">
            <Canvas width={canvasSize.width} height={canvasSize.height} />
          </div>
        </main>
      </div>
    </div>
  );
}