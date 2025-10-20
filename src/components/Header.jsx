import Clock from "./Clock";
import Counter from "./Counter";

const Header = () => {
  return (
    <div className="header-container">
      <h1>My React App</h1>
      <Counter />
      <Clock />
    </div>
  );
};

export default Header;
