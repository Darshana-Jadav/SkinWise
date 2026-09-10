import { useEffect, useRef } from "react";

const LENGTH = 6;

/*
  Six single digit boxes that behave like one field.

  Supports typing, backspace, arrow keys and pasting the
  whole code at once. `value` is always a string of digits.
*/
function OtpInput({ value, onChange, disabled = false, autoFocus = true }) {
  const inputsRef = useRef([]);

  const digits = Array.from(
    { length: LENGTH },
    (_, i) => value[i] || ""
  );

  useEffect(() => {
    if (autoFocus) {
      inputsRef.current[0]?.focus();
    }
  }, [autoFocus]);

  const setDigit = (index, digit) => {
    const next = digits.slice();
    next[index] = digit;

    onChange(next.join("").slice(0, LENGTH));
  };

  const focusAt = (index) => {
    const target = inputsRef.current[index];

    if (target) {
      target.focus();
      target.select();
    }
  };

  const handleChange = (index, event) => {
    const raw = event.target.value.replace(/\D/g, "");

    if (!raw) {
      setDigit(index, "");
      return;
    }

    /* More than one digit means the user pasted or typed fast. */
    if (raw.length > 1) {
      const merged = (
        value.slice(0, index) + raw
      ).slice(0, LENGTH);

      onChange(merged);
      focusAt(Math.min(merged.length, LENGTH - 1));
      return;
    }

    setDigit(index, raw);

    if (index < LENGTH - 1) {
      focusAt(index + 1);
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      event.preventDefault();

      if (digits[index]) {
        setDigit(index, "");
        return;
      }

      if (index > 0) {
        setDigit(index - 1, "");
        focusAt(index - 1);
      }

      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusAt(index - 1);
    }

    if (event.key === "ArrowRight" && index < LENGTH - 1) {
      event.preventDefault();
      focusAt(index + 1);
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();

    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, LENGTH);

    if (!pasted) return;

    onChange(pasted);
    focusAt(Math.min(pasted.length, LENGTH - 1));
  };

  return (
    <div className="otp-input" onPaste={handlePaste}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={LENGTH}
          value={digit}
          disabled={disabled}
          aria-label={`Digit ${index + 1} of ${LENGTH}`}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}

export default OtpInput;
