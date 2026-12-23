import { useState } from 'react';
import './App.css';
import Button from './component/button';
import Input from './component/input';
import * as math from 'mathjs';
const App = () => {

  const [text, setText] = useState(["0"]);
  const [result, setResult] = useState("");

  const addToText = (val) => {
    // Add text in a array form.
    setText((text) => (
      text.length === 1 && text[0] === "0" && /^\d+$/.test(val)
        ? [val]
        : [...text, val + ""]
    ));
  }

  // Reset the input and result to the initial state.
  const resetInput = () => {
    setText(["0"]);
    setResult("");
  }

  const calculateResult = () => {
    console.log(text.join(""));
    const input = text.join("");
    try {
      // Evaluate the input expression using the mathjs library and set the result state to the evaluated value.
      setResult((math.evaluate(input)).toFixed(2));
    }
    catch (err) {
      alert("Invalid Expression");
    }
  }

  // Remove the last character from the input text. If input text length is 0 then set the input text to "0"
  const backslace = () => {
    setText((currentText) =>
      currentText.length > 1 ? currentText.slice(0, -1) : ["0"]
    );
  }

  return (
    <div className="App">
      <div className="calc-wrapper">
        <Input text={text} result={result} placeholder="0" />
        <div className="row">
          <Button symbol="AC" hadleClick={resetInput} color="#e0e0e0" />
          <Button symbol="⌫" hadleClick={backslace} color="#e0e0e0" />
          <Button symbol="%" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="/" hadleClick={addToText} color="#f5923e" />
        </div>
        <div className="row">
          <Button symbol="7" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="8" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="9" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="*" hadleClick={addToText} color="#f5923e" />
        </div>
        <div className="row">
          <Button symbol="4" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="5" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="6" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="-" hadleClick={addToText} color="#f5923e" />
        </div>
        <div className="row">
          <Button symbol="1" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="2" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="3" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="+" hadleClick={addToText} color="#f5923e" />
        </div>
        <div className="row">
          <Button symbol="0" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="00" hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="." hadleClick={addToText} color="#e0e0e0" />
          <Button symbol="=" hadleClick={calculateResult} color="#f5923e" />
        </div>
      </div>
    </div>
  );
}

export default App;

