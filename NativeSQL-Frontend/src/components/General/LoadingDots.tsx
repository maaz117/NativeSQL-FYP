import React from 'react';

interface LoadingDotsProps {
  color?: string;
}

const LoadingDots: React.FC<LoadingDotsProps> = ({ color = '#ffffff' }) => {
  return (
    <span className='inline-flex space-x-1.5'>
      <span
        className='inline-block size-2 animate-bounce rounded-full'
        style={{ backgroundColor: color }}
      />
      <span
        className='inline-block size-2 animate-bounce rounded-full'
        style={{ backgroundColor: color, animationDelay: '75ms' }}
      />
      <span
        className='inline-block size-2 animate-bounce rounded-full'
        style={{ backgroundColor: color, animationDelay: '150ms' }}
      />
    </span>
  );
};

export default LoadingDots;
