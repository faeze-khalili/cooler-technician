// TechnicianRating.jsx
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  rateTechnician,
  fetchRatingsByRequestId,
} from "../../redux/customer/ratingSlice";
import { toast } from "react-toastify";
import {
  FaStar,
  FaPaperPlane,
  FaCommentDots,
  FaUser,
  FaAward,
  FaCheckCircle,
  FaExclamationCircle,
  FaTimes,
} from "react-icons/fa";

const TechnicianRating = ({ requestId, onClose }) => {
  const dispatch = useDispatch();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [technicianName, setTechnicianName] = useState("");
  const [reviewDate, setReviewDate] = useState(null);

  const ratingLabels = {
    1: "بسیار ضعیف",
    2: "ضعیف",
    3: "متوسط",
    4: "خوب",
    5: "عالی",
  };
  const currentRating = hoveredRating || rating;

 useEffect(() => {
  const fetchInitialRating = async () => {
    try {
      const result = await dispatch(fetchRatingsByRequestId(requestId)).unwrap();
      console.log("Fetched rating:", result.ratings);

      const previous = result?.ratings;
      if (previous) {
        setRating(previous.rating ?? previous.Rating);
        setComment(previous.comment ?? previous.Comment ?? "");
        setTechnicianName(previous.technicianName ?? previous.TechnicianName ?? "");
        setReviewDate(previous.reviewDate ?? previous.ReviewDate ?? "");
        setSubmitted(true); // 👈 جلوگیری از ارسال مجدد
      }
    } catch (err) {
      console.error("Error fetching rating:", err);
    }
  };
  fetchInitialRating();
}, [dispatch, requestId]);


  const handleStarClick = (starRating) => {
    if (submitted) return;
    setRating(starRating);
    if (starRating >= 3) setShowCommentBox(true);
  };

  const handleStarMouseEnter = (star) => {
    if (!submitted) {
      setHoveredRating(star);
    }
  };

  const handleStarMouseLeave = () => {
    if (!submitted) {
      setHoveredRating(0);
    }
  };

  const handleSubmit = async () => {
    if (rating === 0 || submitted) return;
    setLocalLoading(true);
    try {
      await dispatch(
        rateTechnician({ requestId, rating, comment: comment.trim() })
      ).unwrap();
      toast.success("امتیاز با موفقیت ثبت شد", { onClose: onClose });
      setSubmitted(true);
    } catch (err) {
      const serverMessage = err?.message || "خطا در ثبت امتیاز";
      toast.error(serverMessage); // پیام دقیق از سرور
    } finally {
      setLocalLoading(false);
    }
  };

  
  if (submitted) {
  return (
    <div className="w-full bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-2xl border border-green-200 h-[600px] flex items-center justify-center">
      <div className="text-center max-w-xl">
        <div className="mx-auto w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
          <FaCheckCircle className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">امتیاز شما ثبت شده است</h3>
        <p className="text-gray-600 mb-4">
          از نظر شما درباره خدمات <span className="font-bold text-green-800">{technicianName}</span> متشکریم
        </p>

        <div className="flex justify-center mb-4">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={`w-6 h-6 ${
                  star <= rating ? "text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {comment && (
          <div className="bg-white p-4 rounded-lg border border-green-200 shadow-sm max-w-md mx-auto mb-4">
            <p className="text-gray-700 italic">"{comment}"</p>
          </div>
        )}

        {reviewDate && (
          <p className="text-sm text-gray-500">
            ثبت‌شده در تاریخ:{" "}
            {new Date(reviewDate).toLocaleDateString("fa-IR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}
      </div>
    </div>
  );
}


  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rating-header"
      className="w-full bg-white rounded-2xl shadow-2xl border overflow-hidden h-[600px]"
    >
      {/* Header */}
      <div className="bg-gradient-to-l from-blue-600 via-secondary to-indigo-700 px-4 py-2 text-white relative">
        <button
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-4 left-4 text-white hover:text-gray-200 p-2 rounded-full hover:bg-white/20"
        >
          <FaTimes className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
            <FaAward className="w-7 h-7" />
          </div>
          <div>
            <h3 id="rating-header" className="text-base font-bold">
              امتیازدهی به خدمات
            </h3>
            <span className="text-sm">کیفیت خدمات دریافتی را ارزیابی کنید</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Rating Section */}
        <div className="text-center">
          <p className="text-gray-700 mb-6 font-medium text-lg">
            تجربه شما از خدمات ما چگونه بود؟
          </p>

          {/* Stars Container */}
          <div className="mb-6">
            <div
              className="flex justify-center gap-2"
              dir="rtl"
              onMouseLeave={handleStarMouseLeave}
            >
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="relative">
                  <button
                    onClick={() => handleStarClick(star)}
                    onMouseEnter={() => handleStarMouseEnter(star)}
                    disabled={localLoading || submitted}
                    aria-pressed={rating === star}
                    aria-label={`${star} ستاره`}
                    className={`
                      p-3 rounded-full
                      ${
                        currentRating >= star
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                      focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2
                    `}
                  >
                    <FaStar className="w-10 h-10" />
                  </button>
                </div>
              ))}
            </div>

            {/* Fixed height area for tooltip */}
            <div className="h-8 flex items-center justify-center">
              {hoveredRating > 0 && (
                <div className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  {ratingLabels[hoveredRating]}
                </div>
              )}
            </div>
          </div>

          {/* Rating Display - Fixed height area */}
          {/* <div className="h-20 flex flex-col items-center justify-center">
            {currentRating > 0 && (
              <div>
                <p className={`text-xl font-bold mb-2 ${
                  currentRating <= 2 ? "text-red-500" : 
                  currentRating <= 3 ? "text-yellow-500" : 
                  "text-green-500"
                }`}>
                  {ratingLabels[currentRating]}
                </p>
                <div className="flex justify-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar 
                      key={star} 
                      className={`w-5 h-5 ${
                        star <= currentRating ? "text-yellow-400" : "text-gray-300"
                      }`} 
                    />
                  ))}
                </div>
              </div>
            )}
          </div> */}
        </div>

        {/* Comment Section - Fixed height */}
        <div className="mb-8 h-40">
          {(showCommentBox || rating > 0) && !submitted && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaCommentDots className="text-blue-600 w-4 h-4" />
                </div>
                <label className="text-gray-700 font-semibold text-lg">
                  نظر شما (اختیاری)
                </label>
              </div>

              <div className="relative">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="لطفاً تجربه خود را با ما به اشتراک بگذارید..."
                  className="w-full p-4 border-2 border-gray-200 rounded-xl resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-right text-gray-700 bg-gray-50 focus:bg-white"
                  rows="4"
                  maxLength="500"
                  disabled={localLoading}
                />
                <div className="absolute bottom-3 left-3 text-xs text-gray-400">
                  {comment.length}/500
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit Button - Fixed height */}
        <div className="h-16 flex items-center">
          {rating > 0 && !submitted ? (
            <button
              onClick={handleSubmit}
              disabled={localLoading}
              className={`
                w-full py-4 rounded-xl font-bold text-white 
                flex items-center justify-center gap-3 text-lg
                ${
                  localLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-l from-blue-600 via-secondary to-indigo-700 hover:opacity-90"
                }
              `}
            >
              {localLoading ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>در حال ارسال...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane className="w-5 h-5" />
                  <span>ثبت امتیاز</span>
                </>
              )}
            </button>
          ) : (
            <div className="w-full text-center py-4 text-gray-500 flex items-center justify-center gap-2 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <FaExclamationCircle className="w-5 h-5" />
              <span className="text-lg">لطفاً امتیاز خود را انتخاب کنید</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechnicianRating;
