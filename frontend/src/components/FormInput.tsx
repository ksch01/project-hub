import {CircleQuestionMark, Moon} from "lucide-react";

import { useState } from "react";

interface FormInputProps {
    id: string;
    label: string;
    type?: React.HTMLInputTypeAttribute;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    required?: boolean;
    autoComplete?: string;
    showPasswordToggle?: boolean;
    className?: string;
    inputClassName?: string;
}

export default function FormInput({
                                      id,
                                      label,
                                      type = "text",
                                      value,
                                      onChange,
                                      placeholder = "",
                                      required = false,
                                      autoComplete,
                                      showPasswordToggle = false,
                                      className = "",
                                      inputClassName = "",
                                  }: FormInputProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    const isPassword = type === "password";

    const inputType =
        isPassword && showPassword ? "text" : type;

    return (
        <div className={className}>
            {/* Label and optional info */}
            <div className="mb-2 flex items-center justify-between gap-2">
                <label
                    htmlFor={id}
                    className="text-sm font-medium"
                >
                    {label}
                </label>
            </div>

            {/* Input */}
            <div className="relative">
                <input
                    id={id}
                    type={inputType}
                    required={required}
                    autoComplete={autoComplete}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                        isPassword && showPasswordToggle
                            ? "pr-20"
                            : ""
                    } ${inputClassName}`}
                />

                {/* Password visibility toggle */}
                {isPassword && showPasswordToggle && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground hover:text-foreground"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                )}
            </div>
        </div>
    );
}
