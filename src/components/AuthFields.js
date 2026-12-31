"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

// A labelled text field with an icon. Extra props go to the <input>.
export function Field({ label, icon: Icon, children, ...input }) {
  return (
    <div>
      <label className="cr-auth-label" htmlFor={input.name}>{label}</label>
      <div className="cr-auth-field">
        <Icon aria-hidden="true" />
        <input id={input.name} className="cr-auth-input" {...input} />
        {children}
      </div>
    </div>
  );
}

// A password field with its own show and hide button.
export function PasswordField(props) {
  const [show, setShow] = useState(false);
  return (
    <Field icon={LockKeyhole} {...props} type={show ? "text" : "password"} style={{ paddingRight: "3.2rem" }}>
      <button type="button" className="cr-auth-eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
        {show ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
      </button>
    </Field>
  );
}
