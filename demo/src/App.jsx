import { useState } from 'react';
import './App.css';

function App() {
 const[input,setInput]=useState('');
 const[result,setResult]=useState('');
  const handleButtonclick=(value)=>{
    setInput(input + value);}

  const handleCalculate=(value)=>{
    try {
      if (input) {
        setResult(eval(input));
        setInput('');}

    } catch (error) {"error"}}

  const handleClear=(value)=>{
    setInput('');
    setResult('');}   
  return (
    <>
  <h1 className="text-3xl font-bold text-center text-white mb-6">Calculator</h1>

  <div className="maindiv max-w-sm mx-auto bg-black p-6 rounded-xl shadow-lg">
    <div className="display bg-gray-900 text-white p-4 mb-4 rounded-lg">
      <div className="input text-right text-xl font-medium min-h-[2rem] text-white">{input}</div>
      <div className="result text-right text-xl font-medium min-h-[2rem] text-white">{result}</div>
    </div>

    <div className="buttons grid grid-cols-4 gap-3">
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('1')}>1</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('2')}>2</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('3')}>3</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('4')}>4</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('5')}>5</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('6')}>6</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('7')}>7</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('8')}>8</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('9')}>9</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('0')}>0</button>
      <button className="btn bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('+')}>+</button>
      <button className="btn bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('-')}>-</button>
      <button className="btn bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('*')}>X</button>
      <button className="btn bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('/')}>/</button>
      <button className="btn bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('%')}>%</button>
      <button className="btn bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg text-lg font-semibold" onClick={() => handleButtonclick('.')}>.</button>
      <button className="btn bg-orange-600 hover:bg-orange-500 text-white py-4 rounded-lg text-lg font-bold col-span-2" onClick={() => handleCalculate('=')}>=</button>
      <button className="btn bg-red-700 hover:bg-red-600 text-white py-3 rounded-lg text-lg font-bold col-span-2" onClick={() => handleClear('C')}>C</button>
    </div>
  </div>
</>

  );
}

export default App;

