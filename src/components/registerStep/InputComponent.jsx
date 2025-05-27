import React from "react";
import styles from "./form.module.css";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { useEffect } from "react";
import { toast } from "react-toastify";

const InputComponent = React.forwardRef(
  ({ label, isTextarea = false, error, touched, ...props }, ref) => {
    const isInvalid = touched && !!error;

    const isValid =
  touched &&
  !error &&
  props.value?.trim() !== "" &&
  props.value !== "آدرس یافت نشد" &&
  props.value !== "در حال دریافت آدرس...";


    const inputClassNames = `
      ${styles.styledInput}
      ${isValid ? styles.validInput : ""}
      ${isInvalid ? styles.invalidInput : ""}
      ${isTextarea ? styles.textarea : ""}
    `;

    useEffect(() => {
      if (isInvalid && error) {
        toast.error(error, {
          toastId: `${props.name}-error`, 
        });
      }
    }, [isInvalid, error, props.name]);

    return (
      <div className={styles.inputContainer}>
        <div className={styles.inputWrapper}>
          {isTextarea ? (
            <textarea
              {...props}
              ref={ref}
              className={inputClassNames}
              placeholder=" "
            />
          ) : (
            <input
              {...props}
              ref={ref}
              className={inputClassNames}
              placeholder=" "
            />
          )}
          <label className={styles.inputLabel}>{label}</label>
          <span className={styles.underline}></span>

          {/* Icon for valid or invalid */}
          {isValid && <FaCheckCircle className={styles.validIcon} />}
          {isInvalid && <FaExclamationCircle className={styles.errorIcon} />}
        </div>
        {isInvalid && <p className={styles.errorText}>{error}</p>}
      </div>
    );
  }
);

InputComponent.displayName = "InputComponent";

export default InputComponent;

//  import React from "react";
//  import styles from "./form.module.css";
//  import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
//  import { useEffect } from "react";
//  import { toast } from "react-toastify";
//  const InputComponent = ({
//   label,
//   error,
//   isTextarea = false,
//   ...props
// }) => {
//   const InputTag = isTextarea ? "textarea" : "input";
//   const hasValue = props.value?.toString().trim().length > 0;

//   return (
//     <div className="mb-4">
//       {label && (
//         <label className="block mb-1 text-sm font-medium text-gray-700">
//           {label}
//         </label>
//       )}
//       <InputTag
//         {...props}
//         className={`w-full px-3 py-2 border rounded focus:outline-none transition duration-300
//           ${error ? "border-red-500 focus:ring-red-200"
//                  : hasValue
//                  ? "border-green-500 focus:ring-green-200"
//                  : "border-gray-300 focus:ring-blue-200"
//           }`}
//       />
//       {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
//     </div>
//   );
// };

// export default InputComponent