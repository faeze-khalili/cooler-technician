import React, { useState, useEffect } from "react";
import { FiRefreshCw } from "react-icons/fi";

const SimpleMathCaptcha = ({ onCaptchaChange, reset }) => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operator, setOperator] = useState("+");
  const [userAnswer, setUserAnswer] = useState("");
  const [isValid, setIsValid] = useState(false);

  // تولید سوال جدید
  const generateNewQuestion = () => {
    const operators = ["+", "-", "×"];
    const selectedOperator =
      operators[Math.floor(Math.random() * operators.length)];

    let newNum1, newNum2;

    if (selectedOperator === "+") {
      newNum1 = Math.floor(Math.random() * 20) + 1; // 1-20
      newNum2 = Math.floor(Math.random() * 20) + 1; // 1-20
    } else if (selectedOperator === "-") {
      newNum1 = Math.floor(Math.random() * 30) + 10; // 10-39
      newNum2 = Math.floor(Math.random() * newNum1) + 1; // 1 تا num1 (تا منفی نشود)
    } else {
      // ضرب
      newNum1 = Math.floor(Math.random() * 10) + 1; // 1-10
      newNum2 = Math.floor(Math.random() * 10) + 1; // 1-10
    }

    setNum1(newNum1);
    setNum2(newNum2);
    setOperator(selectedOperator);
    setUserAnswer("");
    setIsValid(false);
  };

  // محاسبه جواب صحیح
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

  // بررسی جواب کاربر
  const checkAnswer = (answer) => {
    const correctAnswer = getCorrectAnswer();
    const isCorrect = parseInt(answer) === correctAnswer;
    setIsValid(isCorrect);
    onCaptchaChange(isCorrect);
    return isCorrect;
  };

  // هندل تغییر ورودی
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

  // تولید سوال اولیه و هنگام reset
  useEffect(() => {
    generateNewQuestion();
  }, [reset]);

  return (
    <div className="w-full mb-4" dir="ltr">
      <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
        تأیید هویت (کپچا)
      </label>

      <div className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg bg-gray-50 !direction-ltr">
        {/* سوال ریاضی */}
        <div className="flex items-center gap-2 text-lg font-mono bg-white px-3 py-2 rounded border">
          <span className="font-bold text-blue-600">{num1}</span>
          <span className="text-gray-600">{operator}</span>
          <span className="font-bold text-blue-600">{num2}</span>
          <span className="text-gray-600">=</span>
          <span className="text-gray-400">؟</span>
        </div>

        {/* فیلد ورودی جواب */}
        <input
          type="number"
          value={userAnswer}
          onChange={handleInputChange}
          placeholder="جواب"
          className={`w-20 px-2 py-2 text-center border rounded focus:outline-none focus:ring-2 ${
            userAnswer === ""
              ? "border-gray-300 focus:ring-blue-500"
              : isValid
              ? "border-green-500 bg-green-50 focus:ring-green-500"
              : "border-red-500 bg-red-50 focus:ring-red-500"
          }`}
        />

        {/* دکمه تولید سوال جدید */}
        <button
          type="button"
          onClick={generateNewQuestion}
          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
          title="سوال جدید"
        >
          <FiRefreshCw size={18} />
        </button>

        {/* نمایش وضعیت */}
        {userAnswer !== "" && (
          <div className="flex items-center">
            {isValid ? (
              <span className="text-green-600 text-sm">✓</span>
            ) : (
              <span className="text-red-600 text-sm">✗</span>
            )}
          </div>
        )}
      </div>

      {/* پیام راهنما */}
      <p className="text-xs text-gray-500 mt-1">
        لطفا نتیجه محاسبه بالا را وارد کنید
      </p>
    </div>
  );
};

export default SimpleMathCaptcha;
