import React from "react";
import { toast } from "react-toastify";
import { MdErrorOutline } from "react-icons/md"; // آیکن ارور
import { FaRedoAlt, FaHome } from "react-icons/fa"; // آیکن رفرش و خانه
import { useNavigate } from "react-router-dom";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, redirectCountdown: 5 };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("🚨 Unhandled error:", error, errorInfo);
    toast.error("خطای غیرمنتظره‌ای رخ داده است.");
  }

  componentDidMount() {
    if (this.state.hasError) {
      this.startCountdown();
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (!prevState.hasError && this.state.hasError) {
      this.startCountdown();
    }
  }

  startCountdown = () => {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        redirectCountdown: prev.redirectCountdown - 1,
      }), () => {
        if (this.state.redirectCountdown <= 0) {
          window.location.href = "/";
        }
      });
    }, 1000);
  };

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  handleRefresh = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 text-red-700 animate-fadeIn p-6">
          <MdErrorOutline size={80} className="mb-6 text-red-600" />
          <h1 className="text-2xl font-bold mb-2">مشکلی پیش آمده 😓</h1>
          <p className="text-lg mb-6">
            تا {this.state.redirectCountdown} ثانیه دیگر به صفحه اصلی هدایت می‌شوید...
          </p>

          <div className="flex gap-4">
            <button
              onClick={this.handleRefresh}
              className="flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
            >
              <FaRedoAlt />
              رفرش صفحه
            </button>

            <button
              onClick={this.handleGoHome}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-700 transition"
            >
              <FaHome />
              بازگشت به خانه
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
