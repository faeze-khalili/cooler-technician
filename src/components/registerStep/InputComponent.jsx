import React from "react";
import styles from "./form.module.css";

const InputComponent = React.forwardRef(({ label, isTextarea = false, ...props }, ref) => {
  return (
    <div className={styles.inputContainer}>
      {isTextarea ? (
        <textarea
          {...props}
          ref={ref}
          className={`${styles.styledInput} ${styles.textarea}`} // استایل اختصاصی برای textarea
          placeholder=" " 
        />
      ) : (
        <input
          {...props}
          ref={ref}
          className={styles.styledInput}
          placeholder=" " 
        />
      )}
      <label className={styles.inputLabel}>{label}</label>
      <span className={styles.underline}></span>
    </div>
  );
});

InputComponent.displayName = "InputComponent";

export default InputComponent;
