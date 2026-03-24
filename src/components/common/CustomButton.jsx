// Reusable Custom Button Component
// Ensures consistent button styling across the app

import { Button } from "react-bootstrap";

const CustomButton = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  return (
    <Button
      variant={variant}
      size={size}
      className={`custom-btn ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
};

export default CustomButton;