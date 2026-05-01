import React from 'react';
import { cn } from '../../lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  showText?: boolean;
}

export default function Logo({ className, variant = 'dark' }: LogoProps) {
  const isLight = variant === 'light';
  
  // Entire logo as a single coordinated SVG recreation
  return (
    <div className={cn("flex items-center", className)}>
      <svg 
        viewBox="0 0 540 220" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-48 md:w-56 h-auto overflow-visible"
      >
        {/* GRAPHIC TOP PART */}
        <g transform="translate(45, 10)">
          {/* Swooshes (Left Decorative Elements) */}
          <g transform="translate(0, 48)">
            <path 
              d="M110 0C50 -5 5 25 5 50C5 65 25 75 50 73C30 65 20 50 20 35C20 20 40 10 70 13L110 0Z" 
              fill="#064e3b" 
            />
            <path 
              d="M100 28C55 23 25 38 25 58C25 73 45 83 70 81C45 78 35 63 35 48C35 38 50 31 85 35L100 28Z" 
              fill="#dc2626" 
            />
          </g>

          {/* House Silhouette */}
          <g transform="translate(135, 5)">
            {/* Main Roof Structure */}
            <path d="M0 65L110 0L220 65H0Z" fill="#14532d" />
            
            {/* White Interior Triangle */}
            <path d="M18 65L110 12L202 65H18Z" fill="white" />
            
            {/* Red Inner Roof Border */}
            <path d="M18 65L110 12L202 65" stroke="#dc2626" strokeWidth="5" fill="none" />
            
            {/* Red Chimney */}
            <path d="M168 18V45H185V18H168Z" fill="#dc2626" />
            
            {/* Yellow Window with Cross Pane */}
            <g transform="translate(85, 45)">
              <rect width="44" height="40" transform="scale(0.5)" fill="#fbbf24" />
              <path d="M11 0V20M0 10H22" stroke="#d97706" strokeWidth="1.5" />
            </g>
          </g>
        </g>

        {/* TEXT BOTTOM PART */}
        <g transform="translate(20, 115)">
          {/* Main Brand Name */}
          <text 
            x="250" 
            y="35" 
            textAnchor="middle" 
            style={{ 
              fontSize: '68px', 
              fontWeight: 900, 
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '-0.02em' 
            }}
          >
            <tspan fill="#dc2626">AG</tspan>
            <tspan dx="15" fill={isLight ? "#ffffff" : "#064e3b"}>CHIDISON</tspan>
          </text>
          
          {/* Tagline: ROOFING SERVICES */}
          <g transform="translate(0, 80)">
             {/* Horizontal Separator Lines */}
            <line x1="85" y1="-10" x2="135" y2="-10" stroke={isLight ? "rgba(255,255,255,0.4)" : "#64748b"} strokeWidth="1.5" />
            <text 
              x="250" 
              y="0" 
              textAnchor="middle" 
              fill="#dc2626" 
              style={{ 
                fontSize: '32px', 
                fontWeight: 800, 
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.04em' 
              }}
            >
              ROOFING SERVICES
            </text>
            <line x1="365" y1="-10" x2="415" y2="-10" stroke={isLight ? "rgba(255,255,255,0.4)" : "#64748b"} strokeWidth="1.5" />
          </g>

          {/* Detailed Services Subtext */}
          <text 
            x="250" 
            y="110" 
            textAnchor="middle" 
            fill={isLight ? "rgba(255,255,255,0.7)" : "#475569"} 
            style={{ 
              fontSize: '13px', 
              fontWeight: 700, 
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.15em' 
            }}
          >
            ROOFING - CONTRACTS - GENERAL MERCHANDISE
          </text>
        </g>
      </svg>
    </div>
  );
}
