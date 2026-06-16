// Button — Demo
import React from "react";

// Generic button. Renders children or a label, with onPress + disabled.
export default function Button({ children, label, onPress, disabled }) {
  return (
    <button className="btn" onClick={onPress} disabled={disabled}>
      {children || label}
    </button>
  );
}
