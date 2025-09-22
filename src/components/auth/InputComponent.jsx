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

