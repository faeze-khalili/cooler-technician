const CoolerBackground = () => {
    return (
      <svg
        viewBox="0 0 1200 1000"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="
            M 300,0
            H 1200
            V 1000
            H 300
            A 300 300 0 0 1 300 0
            Z
          "
          fill="#2c7ec1"
        />
      </svg>
    );
  };
  
  export default CoolerBackground;
  