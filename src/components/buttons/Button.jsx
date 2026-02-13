const Button = ({ className, children, handleOnClick }) => {
  // props object

  return (
    <button className={className} onClick={handleOnClick}>
      {children}
    </button>
  );
};

export default Button;
