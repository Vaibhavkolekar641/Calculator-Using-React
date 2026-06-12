import { useState, useEffect } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(0);

  const [history, setHistory] = useState(() => {
    return JSON.parse(
      localStorage.getItem("history")
    ) || [];
  });

  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => res.json())
      .then((data) => setQuote(data.title));
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );
  }, [history]);

  const calculate = (operator) => {
    let answer;

    const n1 = Number(num1);
    const n2 = Number(num2);

    switch (operator) {
      case "+":
        answer = n1 + n2;
        break;

      case "-":
        answer = n1 - n2;
        break;

      case "*":
        answer = n1 * n2;
        break;

      case "/":
        answer = n2 !== 0
          ? n1 / n2
          : "Cannot divide by zero";
        break;

      case "%":
        answer = n1 % n2;
        break;

      default:
        return;
    }

    setResult(answer);

    setHistory([
      ...history,
      `${n1} ${operator} ${n2} = ${answer}`,
    ]);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("history");
  };

  return (
    <div className="container">
      <h1>Calculator</h1>

      <input
        type="number"
        placeholder="Enter First Number"
        value={num1}
        onChange={(e) =>
          setNum1(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Enter Second Number"
        value={num2}
        onChange={(e) =>
          setNum2(e.target.value)
        }
      />

      <h2 className="result">
        Result: {result}
      </h2>

      <div className="buttons">
        <button
          onClick={() => calculate("+")}
        >
          Add
        </button>

        <button
          onClick={() => calculate("-")}
        >
          Subtract
        </button>

        <button
          onClick={() => calculate("*")}
        >
          Multiply
        </button>

        <button
          onClick={() => calculate("/")}
        >
          Divide
        </button>

        <button
          onClick={() => calculate("%")}
        >
          Modulo
        </button>
      </div>

      <h3>History</h3>

      {history.length === 0 ? (
        <p>No History Available</p>
      ) : (
        <ul className="history">
          {history.map((item, index) => (
            <li key={index}>
              {item}
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={clearHistory}
        style={{ marginTop: "10px" }}
      >
        Clear History
      </button>

      <h3>API Data</h3>

      <p>{quote}</p>
    </div>
  );
}

export default Calculator;