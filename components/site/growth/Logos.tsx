// The channels' own logos in their own colours. Always sits next to the channel's name, so it is hidden from readers.
import { useId } from 'react';

export function ChannelLogo({ name }: { name: string }) {
  const id = useId();
  const svg = { className: 'chlogo', 'aria-hidden': true, focusable: false } as const;
  switch (name) {
    case 'Instagram':
      return (
        <svg {...svg} viewBox="0 0 24 24">
          <defs>
            <radialGradient id={`${id}a`} cx="0.27" cy="1.08" r="1"><stop offset="0" stopColor="#fd5" /><stop offset="0.1" stopColor="#fd5" /><stop offset="0.5" stopColor="#ff543e" /><stop offset="1" stopColor="#c837ab" /></radialGradient>
            <radialGradient id={`${id}b`} cx="-0.17" cy="0.07" r="1.1"><stop offset="0" stopColor="#3771c8" /><stop offset="0.13" stopColor="#3771c8" /><stop offset="1" stopColor="#60f" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="24" height="24" rx="5.6" fill={`url(#${id}a)`} /><rect width="24" height="24" rx="5.6" fill={`url(#${id}b)`} />
          <rect x="4.200" y="4.200" width="15.600" height="15.600" rx="4.500" fill="none" stroke="#fff" strokeWidth="1.800" /><circle cx="12" cy="12" r="3.700" fill="none" stroke="#fff" strokeWidth="1.800" /><circle cx="16.500" cy="7.500" r="1.100" fill="#fff" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg {...svg} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="11.500" fill="#fff" />
          <path fill="#1877f2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.990 4.388 10.954 10.125 11.854v-8.385H7.078v-3.470h3.047V9.430c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.830c-1.491 0-1.956.925-1.956 1.874v2.250h3.328l-.532 3.470h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg {...svg} viewBox="0 0 24 24">
          <path fill="#f00" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.070 0 12 0 12s0 3.930.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.930 24 12 24 12s0-3.930-.502-5.814z" />
          <path fill="#fff" d="M9.545 15.568V8.432L15.818 12z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg {...svg} viewBox="0 0 24 24">
          <rect x="1" y="1" width="22" height="22" fill="#fff" />
          <path fill="#0a66c2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-2.130 0-2.456 1.664-2.456 2.938v4.483h-3.556V9h3.413v1.561h.048c.476-.9 1.615-1.850 3.369-1.850 3.605 0 4.270 2.371 4.270 5.456v6.285zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.920-2.063 2.063-2.063s2.064.925 2.064 2.063c0 1.139-.920 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.454C23.200 24 24 23.227 24 22.271V1.729C24 .774 23.200 0 22.225 0z" />
        </svg>
      );
    default:
      return (
        <svg {...svg} viewBox="0 0 48 48">
          <path fill="#ea4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z" />
          <path fill="#4285f4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z" />
          <path fill="#fbbc05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z" />
          <path fill="#34a853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z" />
        </svg>
      );
  }
}
