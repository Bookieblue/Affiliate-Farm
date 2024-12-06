import React from "react";

interface VerifiedIconProps {
  color?: string;
}

const VerifiedIcon: React.FC<VerifiedIconProps> = ({ color ="#FFC701"}) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.10058 14.4225L3.84808 12.312L1.46608 11.7983L1.70008 9.3405L0.0928345 7.5L1.70083 5.6595L1.46608 3.2025L3.84883 2.68875L5.10058 0.577502L7.33333 1.52025L9.56608 0.576752L10.8186 2.68875L13.2006 3.20175L12.9666 5.6595L14.5746 7.5L12.9681 9.3405L13.2013 11.7983L10.8186 12.3113L9.56683 14.4233L7.33333 13.4798L5.10058 14.4225ZM6.54583 9.6435L10.2643 5.925L9.73333 5.385L6.54583 8.5725L4.93333 6.969L4.40233 7.5L6.54583 9.6435Z"
      fill={color}
    />
  </svg>
);

export default VerifiedIcon;
