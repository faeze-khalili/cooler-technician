import { useEffect } from 'react';
import { useLoading } from '../context/LoadingContext';
import NProgress from 'nprogress';
import './nprogress.css';

const NProgressLoader = () => {
  const { loading } = useLoading();

  useEffect(() => {
    if (loading) {
      NProgress.start();
    } else {
      NProgress.done();
    }
  }, [loading]);

  return null; 
};

export default NProgressLoader;
