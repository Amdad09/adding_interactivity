const Button = ({ children, onSmash }) => {
    return <button onClick={onSmash}> {children} </button>;
};
export default Button;
