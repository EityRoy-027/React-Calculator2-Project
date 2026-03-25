import { useState } from "react"


function App() {
  
  const [digits, setDigits] = useState('');
  
  function sevenBtn(){
     setDigits((digits) => digits+'7');
  }

   function eightBtn(){
     setDigits((digits) => digits+'8');
  }

   function nineBtn(){
    setDigits((digits) => digits+'9');
  }

   function devisionBtn(){
      setDigits((digits) => digits+'/')
  }
   function fourBtn(){
     setDigits((digits) => digits+'4')
  }
   function fiveBtn(){
      setDigits((digits) => digits+'5')
  }
   function sixBtn(){
      setDigits((digits) => digits+'6')
  }
 
   function multipleBtn(){
      setDigits((digits) => digits+'*')
  }
   function oneBtn(){
      setDigits((digits) => digits+'1')
  }
   function twoBtn(){
      setDigits((digits) => digits+'2')
  }
   function threeBtn(){
      setDigits((digits) => digits+'3')
  }
   function minusBtn(){
     setDigits((digits) => digits+'-')
  }
   function zeroBtn(){
     setDigits((digits) => digits+'0')
  }
   function fullstopBtn(){
      setDigits((digits) => digits+'.')
  }
   function equalBtn(){
     setDigits (eval(digits));
  }
   function plusBtn(){
      setDigits((digits) => digits+'+')
  }
 function clearBtn(){
  setDigits('');
  }

  return (
    <>
      
    <div className="h-screen flex justify-center justify-center  items-center">

   <div className="w-[520px] h-[780px] rounded-xl bg-gray-800 flex flex-col justify-center  gap-10 items-center p-10 ">

    <div className="w-[440px] h-[180px] border-1 border-white rounded-md flex justify-center text-white items-center text-4xl font-bold">{digits}</div>
    
    <div className="w-[440px] h-[380px] flex flex-col gap-5">

    <div className="w-[full]  flex flex-col">

   <div className="w-[full] flex justify-around items-center gap-5">
    <div><button onClick={sevenBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">7</button></div>
        <div><button onClick={eightBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">8</button></div>
            <div><button onClick={nineBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">9</button></div>
                <div><button onClick={devisionBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">/</button></div>
  
   </div>

    </div>

     <div className="w-[full] flex flex-col justify-center items-center">

   <div className="w-[full] flex justify-around items-center gap-5">
    <div><button onClick={fourBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">4</button></div>
        <div><button onClick={fiveBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">5</button></div>
            <div><button onClick={sixBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">6</button></div>
                <div><button onClick={multipleBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">*</button></div>
  
   </div>

    </div>

     <div className="w-[full] flex flex-col">

   <div className="w-[full] flex justify-around items-center gap-5">
    <div><button onClick={oneBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">1</button></div>
        <div><button onClick={twoBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">2</button></div>
            <div><button onClick={threeBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">3</button></div>
                <div><button onClick={minusBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">-</button></div>
  
   </div>

    </div>

     <div className="w-[full]  flex flex-col">

   <div className="w-[full] flex justify-around items-center gap-5">
    <div><button onClick={zeroBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">0</button></div>
    <div><button onClick={fullstopBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">.</button></div>
    <div><button onClick={equalBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">=</button></div>
    <div><button onClick={plusBtn} className="h-[95px] w-[95px] bg-gray-300 rounded-md font-bold text-xl">+</button></div>
  
   </div>

    </div>

    </div>

    <div ><button onClick={clearBtn} className="w-[440px] h-[70px] bg-red-700 rounded-md mt-[40px] text-white font-bold">Clear</button></div>

   </div>

    </div>      

    </>
  )
}

export default App
