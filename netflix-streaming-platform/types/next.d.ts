import { NextRequest } from 'next/server';

// Extend NextRequest to include geo property
declare module 'next/server' {
  interface NextRequest {
    geo?: {
      continent?: string;
      country?: string;
      region?: string;
      city?: string;
      latitude?: string | number;
      longitude?: string | number;
      timezone?: string;    };
  }
}