import { useEffect } from "react";
import { useLoading } from "../../context/LoadingContext";
import { useLocation } from "react-router-dom";

const PageLoader = () => {
  const { setLoading } = useLoading();
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 1000); // نمایش لودینگ برای 1 ثانیه
    return () => clearTimeout(timeout);
  }, [location]);

  return null;
};

export default PageLoader;
