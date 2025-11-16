import React from 'react';
import { SocialIcon } from './types';

export const GAME_DURATION_S = 30;
export const GO_SIGNAL_VISIBLE_MS = 900;
export const NO_GO_SIGNAL_VISIBLE_MS = 1300;
export const SIGNAL_GAP_MS = 200;
export const SIGNAL_GAP_VARIANCE_MS = 200; // Adds a +/- 100ms variance
export const GO_SIGNAL_PROBABILITY = 0.7; // 70%

// FIX: Changed JSX.Element to React.ReactElement to resolve JSX namespace error.
export const SOCIAL_ICONS: { [key in SocialIcon]: React.ReactElement } = {
  [SocialIcon.Instagram]: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="20" x="2" y="2" rx="6" stroke="#1e293b" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="#1e293b" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="#1e293b" />
    </svg>
  ),
  [SocialIcon.YouTube]: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.582,6.186a2.685,2.685,0,0,0-1.884-1.884C18.1,4,12,4,12,4s-6.1,0-7.698.302a2.685,2.685,0,0,0-1.884,1.884C2,7.785,2,12,2,12s0,4.215.302,5.814a2.685,2.685,0,0,0,1.884,1.884C5.9,20,12,20,12,20s6.1,0,7.698-.302a2.685,2.685,0,0,0,1.884-1.884C22,16.215,22,12,22,12s0-4.215-.418-5.814Z" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <polygon points="9.555 8.602 15.863 12 9.555 15.398 9.555 8.602" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#1e293b"/>
    </svg>
  ),
  [SocialIcon.Twitter]: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* FIX: Replaced kebab-case SVG attributes with camelCase for JSX compatibility. */}
        <path d="M22,4c-1,0.5-2,0.8-3,1c1.1-0.6,1.9-1.6,2.3-2.8c-1,0.6-2.2,1-3.3,1.3C17,2.5,15.6,2,14.1,2 c-2.8,0-5.1,2.3-5.1,5.1c0,0.4,0,0.8,0.1,1.2C5.5,8.1,2.9,6.6,1.2,4.2C0.7,5,0.5,6,0.5,7c0,1.8,0.9,3.3,2.3,4.2 c-0.8,0-1.6-0.2-2.3-0.6v0.1c0,2.5,1.8,4.5,4.1,5c-0.4,0.1-0.9,0.2-1.3,0.2c-0.3,0-0.7,0-1-0.1c0.6,2,2.5,3.5,4.8,3.5 c-1.8,1.4-4,2.2-6.4,2.2c-0.4,0-0.8,0-1.2-0.1c2.3,1.5,5,2.3,7.9,2.3c9.5,0,14.7-7.8,14.7-14.7c0-0.2,0-0.4,0-0.7 C20.4,5.9,21.3,5,22,4z" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  [SocialIcon.TikTok]: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* FIX: Replaced kebab-case SVG attributes with camelCase for JSX compatibility. */}
        <path d="M16.6,6.4 C16.6,6.4 16.6,10.3 14.9,12.5 C13.2,14.7 10.3,15.6 7.9,15.6 L7.9,12.3 C9.1,12.3 10.1,12 10.9,11.2 C11.7,10.4 12,9.4 12,8.2 L12,2 L15.6,2 C15.6,3.6 15.9,5.2 16.6,6.4 Z" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {/* FIX: Replaced kebab-case SVG attributes with camelCase for JSX compatibility. */}
        <path d="M8,15.5 A5.5,5.5 0 1,1 8,21 A5.5,5.5 0 0,1 8,15.5 Z" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  [SocialIcon.Facebook]: (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* FIX: Replaced kebab-case SVG attributes with camelCase for JSX compatibility. */}
        <path d="M18,2H15a5,5,0,0,0-5,5v3H7v4h3v8h4V14h3l1-4H14V7a1,1,0,0,1,1-1h3Z" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
};