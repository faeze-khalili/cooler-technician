import React, { useState, useEffect } from "react";
import { FiRefreshCw, FiCheckCircle, FiXCircle } from "react-icons/fi";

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
    <div className="w-full mb-6" dir="rtl">
      <label className="block text-sm font-semibold text-gray-800 mb-3 text-right">
        <span className="inline-flex items-center gap-2">
          <span>تأیید هویت (کپچا)</span>
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
        </span>
      </label>

      <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4" dir="ltr">
          {/* سوال ریاضی */}
          <div className="flex items-center justify-center gap-2 bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-200 min-w-0 flex-1">
            <div className="flex items-center gap-2 text-lg font-semibold">
              <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded min-w-[2.5rem] text-center">
                {num1}
              </span>
              <span className="text-gray-700">
                {operator}
              </span>
              <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded min-w-[2.5rem] text-center">
                {num2}
              </span>
              <span className="text-gray-700">=</span>
              <div className="min-w-[3rem] text-center">
                {userAnswer === "" ? (
                  <span className="text-gray-400">؟</span>
                ) : (
                  <span className={`font-bold ${
                    isValid ? "text-green-600" : "text-red-600"
                  }`}>
                    {userAnswer}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* فیلد ورودی و دکمه‌ها */}
          <div className="flex items-center gap-3">
            {/* فیلد ورودی جواب */}
            <div className="relative">
              <input
                type="number"
                value={userAnswer}
                onChange={handleInputChange}
                placeholder="جواب"
                className={`w-20 h-10 px-2 text-center text-base font-medium border-2 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                  userAnswer === ""
                    ? "border-gray-300 bg-white focus:border-blue-500 focus:ring-blue-100"
                    : isValid
                    ? "border-green-500 bg-green-50 focus:ring-green-100"
                    : "border-red-500 bg-red-50 focus:ring-red-100"
                }`}
              />
              
              {/* آیکون وضعیت */}
              {userAnswer !== "" && (
                <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                  {isValid ? (
                    <FiCheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <FiXCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
              )}
            </div>

            {/* دکمه تولید سوال جدید */}
            <button
              type="button"
              onClick={generateNewQuestion}
              className="h-10 px-3 bg-white border-2 border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 shadow-sm hover:shadow group"
              title="سوال جدید"
            >
              <FiRefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            </button>
          </div>
        </div>

        {/* نوار پیشرفت */}
        {/* <div className="mt-4 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              userAnswer === ""
                ? "w-0 bg-gray-400"
                : isValid
                ? "w-full bg-gradient-to-r from-green-400 to-green-600"
                : "w-full bg-gradient-to-r from-red-400 to-red-600"
            }`}
          />
        </div> */}

        {/* پیام راهنما */}
        {/* <div className="mt-3 text-center">
          <p className="text-sm text-gray-600">
            {userAnswer === "" 
              ? "لطفا نتیجه محاسبه بالا را وارد کنید" 
              : isValid 
              ? "✓ عالی! تأیید هویت انجام شد"
              : "✗ جواب اشتباه است، دوباره تلاش کنید"
            }
          </p>
        </div> */}
      </div>

      {/* نمایشگر وضعیت */}
      {userAnswer !== "" && (
        <div className={`mt-3 p-3 rounded-lg text-center transition-all duration-300 ${
          isValid 
            ? "bg-green-100 border border-green-300 text-green-800"
            : "bg-red-100 border border-red-300 text-red-800"
        }`}>
          <div className="flex items-center justify-center gap-2">
            {isValid ? (
              <>
                <FiCheckCircle className="w-5 h-5" />
                <span className="font-medium">تأیید هویت موفقیت‌آمیز بود</span>
              </>
            ) : (
              <>
                <FiXCircle className="w-5 h-5" />
                <span className="font-medium">لطفا جواب صحیح را وارد کنید</span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SimpleMathCaptcha;