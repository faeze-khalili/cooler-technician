import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiCheckCircle, FiXCircle } from "react-icons/fi";

const SimpleMathCaptcha = ({ onCaptchaChange, reset }) => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operator, setOperator] = useState("+");
  const [userAnswer, setUserAnswer] = useState("");
  const [isValid, setIsValid] = useState(false);

  const generateNewQuestion = () => {
    const operators = ["+", "-", "×"];
    const selectedOperator =
      operators[Math.floor(Math.random() * operators.length)];

    let newNum1, newNum2;

    if (selectedOperator === "+") {
      newNum1 = Math.floor(Math.random() * 10) + 1;
      newNum2 = Math.floor(Math.random() * 10) + 1;
    } else if (selectedOperator === "-") {
      newNum1 = Math.floor(Math.random() * 15) + 5;
      newNum2 = Math.floor(Math.random() * newNum1) + 1;
    } else {
      newNum1 = Math.floor(Math.random() * 9) + 2;
      newNum2 = Math.floor(Math.random() * 9) + 2;
    }

    setNum1(newNum1);
    setNum2(newNum2);
    setOperator(selectedOperator);
    setUserAnswer("");
    setIsValid(false);
  };

  const getCorrectAnswer = () => {
    switch (operator) {
      case "+":
        return num1 + num2;
      case "-":
        return num1 - num2;
      case "×":
        return num1 * num2;
      default:
        return 0;
    }
  };

  const checkAnswer = (answer) => {
    const correctAnswer = getCorrectAnswer();
    const isCorrect = parseInt(answer) === correctAnswer;
    setIsValid(isCorrect);
    onCaptchaChange(isCorrect);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserAnswer(value);

    if (value.trim() !== "") {
      checkAnswer(value);
    } else {
      setIsValid(false);
      onCaptchaChange(false);
    }
  };

  useEffect(() => {
    generateNewQuestion();
  }, [reset]);

  return (
    <div className="w-full">
      <label className="block text-xs font-medium text-gray-700 mb-1">
        تأیید هویت
      </label>

      <div className="flex items-center justify-between gap-2 p-2 bg-gray-50 border rounded-md" dir="ltr"   style={{ direction: "ltr !important", unicodeBidi: "plaintext" }}
>
        {/* سوال */}
        <div className="flex items-center gap-1 text-sm font-medium" dir="ltr">
          <span>{num1}</span>
          <span>{operator}</span>
          <span>{num2}</span>
          {/* <span>=</span> */}
        </div>

        {/* ورودی و دکمه */}
        <div className="flex items-center gap-1">
          <div className="relative">
            <input
              type="number"
              value={userAnswer}
              onChange={handleInputChange}
              placeholder="؟"
              className={`w-14 h-8 text-center text-sm border rounded-md focus:outline-none focus:ring-1 transition-all ${
                userAnswer === ""
                  ? "border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                  : isValid
                  ? "border-green-400 bg-green-50"
                  : "border-red-400 bg-red-50"
              }`}
              dir="ltr"
            />
            {userAnswer !== "" && (
              <div className="absolute -top-1 -right-1 bg-white rounded-full">
                {isValid ? (
                  <FiCheckCircle className="w-3 h-3 text-green-500" />
                ) : (
                  <FiXCircle className="w-3 h-3 text-red-500" />
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={generateNewQuestion}
            className="w-8 h-8 flex items-center justify-center border rounded-md text-gray-500 hover:text-blue-600 hover:border-blue-400 transition-colors"
          >
            <FiRefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SimpleMathCaptcha;
