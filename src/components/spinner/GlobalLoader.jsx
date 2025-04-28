

import React from 'react';
import { useLoading } from '../../context/LoadingContext';

const GlobalLoader = () => {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <div style={styles.loader}>
      <div style={styles.spinner}></div>
    </div>
  );
};

const styles = {
  loader: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    backgroundColor: '#3498db',
    zIndex: 9999,
    animation: 'loadingAnimation 2s infinite'
  },
  spinner: {
    width: '100%',
    height: '100%',
    backgroundColor: '#3498db',
  }
};

export default GlobalLoader;
