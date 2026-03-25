// Reusable Custom Button Component
// Ensures consistent button styling across the app

// import { Button } from "react-bootstrap";

// const CustomButton = ({
//   children,
//   variant = "primary",
//   size = "md",
//   className = "",
//   ...props
// }) => {
//   return (
//     <Button
//       variant={variant}
//       size={size}
//       className={`custom-btn ${className}`}
//       {...props}
//     >
//       {children}
//     </Button>
//   );
// };

// export default CustomButton;

// Reusable Custom Button Component
// Ensures consistent button styling across the app
// Supports loading state and custom loading text

import { Button, Spinner } from "react-bootstrap";

const CustomButton = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  loadingText = "Loading...",
  disabled = false,
  ...props
}) => {
  return (
    <Button
      variant={variant}
      size={size}
      className={`custom-btn ${className}`}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? (
        <>
          <Spinner
            animation="border"
            size="sm"
            className="me-2"
          />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  );
};

export default CustomButton;