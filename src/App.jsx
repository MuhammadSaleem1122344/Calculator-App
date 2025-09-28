import React, { useState } from "react";
import { FaPlus, FaMinus, FaTimes, FaDivide, FaEquals } from "react-icons/fa";
import { MdOutlineBackspace } from "react-icons/md";
import { AiOutlineClear } from "react-icons/ai";

import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleBackspace = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const handleEqual = () => {
    try {
      let expression = input.replace(/%/g, "/100"); // % ko percentage banaya
      // eslint-disable-next-line no-eval
      setInput(String(eval(expression)));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className={`${theme} app`}>
      {/* Header */}
      <div className="header">
        <h2 className="title">React Calculator</h2>
        <button
          className="toggle-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Screen */}
      <input
        type="text"
        className="calculator-screen"
        value={input}
        readOnly
      />

      {/* Keys */}
      <div className="calculator-keys">
        {/* First row */}
        <button className="all-clear" onClick={handleClear}>
          <AiOutlineClear size={20} />
        </button>
        <button className="backspace" onClick={handleBackspace}>
          <MdOutlineBackspace size={20} />
        </button>
        <button onClick={() => handleClick("%")}>%</button>
        <button className="operator" onClick={() => handleClick("/")}>
          <FaDivide size={18} />
        </button>

        {/* Second row */}
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button className="operator" onClick={() => handleClick("*")}>
          <FaTimes size={18} />
        </button>

        {/* Third row */}
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button className="operator" onClick={() => handleClick("-")}>
          <FaMinus size={18} />
        </button>

        {/* Fourth row */}
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button className="operator" onClick={() => handleClick("+")}>
          <FaPlus size={18} />
        </button>

        {/* Fifth row */}
        <button className="zero" onClick={() => handleClick("0")}>
          0
        </button>
        <button onClick={() => handleClick(".")}>.</button>
        <button className="equal" onClick={handleEqual}>
          <FaEquals size={20} />
        </button>
      </div>
    </div>
  );
}

export default App;
