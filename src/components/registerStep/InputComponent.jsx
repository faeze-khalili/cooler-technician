import React from "react";
import styles from "./form.module.css";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { useEffect } from "react";
import { toast } from "react-toastify";




// const InputComponent = React.forwardRef(
//   ({ label, isTextarea = false, error, touched, ...props }, ref) => {
//     const isValid = touched && !error;
//     const isInvalid = touched && !!error;

//     const inputClassNames = `
//       ${styles.styledInput}
//       ${isValid ? styles.validInput : ""}
//       ${isInvalid ? styles.invalidInput : ""}
//       ${isTextarea ? styles.textarea : ""}
//     `;
//     useEffect(() => {
//       if (isInvalid && error) {
//         toast.error(error, {
//           toastId: `${props.name}-error`, // برای جلوگیری از تکرار پیام
//         });
//       }
//     }, [isInvalid, error, props.name]);

//     return (
//       <div className={styles.inputContainer}>
//         <div className={styles.inputWrapper}>
//           {isTextarea ? (
//             <textarea
//               {...props}
//               ref={ref}
//               className={inputClassNames}
//               placeholder=" "
//             />
//           ) : (
//             <input
//               {...props}
//               ref={ref}
//               className={inputClassNames}
//               placeholder=" "
//             />
//           )}
//           <label className={styles.inputLabel}>{label}</label>
//           <span className={styles.underline}></span>

//           {/* Icon for valid or invalid */}
//           {isValid && <FaCheckCircle className={styles.validIcon} />}
//           {isInvalid && <FaExclamationCircle className={styles.errorIcon} />}
//         </div>
//         {/* Error text */}
//         {isInvalid && <p className={styles.errorText}>{error}</p>}
//       </div>
//     );
//   }
// );

// InputComponent.displayName = "InputComponent";

// export default InputComponent;

const InputComponent = React.forwardRef(
  ({ label, isTextarea = false, error, touched, ...props }, ref) => {
    const isInvalid = !!error;
    const isValid = !error && props.value?.length > 0;

    const inputClassNames = `
      ${styles.styledInput}
      ${isValid ? styles.validInput : ""}
      ${isInvalid ? styles.invalidInput : ""}
      ${isTextarea ? styles.textarea : ""}
    `;

    useEffect(() => {
      if (isInvalid && error) {
        toast.error(error, {
          toastId: `${props.name}-error`, // برای جلوگیری از تکرار پیام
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
