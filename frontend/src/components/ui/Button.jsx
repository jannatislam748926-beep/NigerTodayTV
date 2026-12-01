// src/components/ui/Button.jsx
export default function Button({ children, type = "button", className = "", ...props }) {
  return (
    <button
      type={type}
      className={`w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition duration-200 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}