import React, { useState } from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface ImageProps extends BaseRNProps {
  source: string | { uri: string };
  alt?: string;
  width?: number | string;
  height?: number | string;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
  loading?: 'lazy' | 'eager';
  fallbackSource?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export const Image: React.FC<ImageProps> = ({
  source,
  alt = 'Architectural project visual',
  width,
  height,
  resizeMode = 'cover',
  loading = 'lazy',
  fallbackSource,
  style,
  accessibilityLabel,
  onLoad,
  onError,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const imageUri = typeof source === 'string' ? source : source?.uri;
  const currentSrc = hasError && fallbackSource ? fallbackSource : imageUri;

  const getObjectFit = (): React.CSSProperties['objectFit'] => {
    switch (resizeMode) {
      case 'contain':
        return 'contain';
      case 'stretch':
        return 'fill';
      case 'center':
        return 'none';
      case 'cover':
      default:
        return 'cover';
    }
  };

  const defaultStyle: React.CSSProperties = {
    display: 'block',
    width: width || '100%',
    height: height || '100%',
    objectFit: getObjectFit(),
    backgroundColor: '#dae3f4',
    transition: 'opacity 0.3s ease',
    opacity: isLoaded ? 1 : 0.6,
    ...flattenStyle(style),
  };

  return (
    <img
      src={currentSrc}
      alt={alt || accessibilityLabel || 'Paul Design Builders image'}
      aria-label={accessibilityLabel}
      loading={loading}
      style={defaultStyle}
      onLoad={() => {
        setIsLoaded(true);
        onLoad?.();
      }}
      onError={() => {
        setHasError(true);
        onError?.();
      }}
    />
  );
};
