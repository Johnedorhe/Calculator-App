function App() {
  return(
    /* Main Div */
    <div className="min-h-screen flex flex-col items-center justify-center">
      {/*z Container Div */}
      <div className=" cursor-pointer bg-blue-100 border text-center h-75 w-70 text-2xl flex flex-col">
      <div className="h-21 border-b">
        <div className=""></div>
        <div className=""></div>
      </div>

    {/* buttons */}
    <div className="flex flex-col justify-evenly h-full gap-0">
      <div className="border-b flex justify-between h-full">
      <button className="flex-1 hover:bg-blue-50 font-semibold">AC</button>
      <button className="flex-1 text-red-700 font-semibold hover:bg-blue-50">DEL</button>
      <button className="flex-1 hover:bg-blue-50">&divide;</button>
      </div>

      <div className="border-b flex justify-between h-full">
      <button className="flex-1 hover:bg-blue-50">1</button>
      <button className="flex-1 hover:bg-blue-50">2</button>
      <button className="flex-1 hover:bg-blue-50">3</button>
      <button className="flex-1 hover:bg-blue-50">*</button>
      </div>

      <div className="border-b flex justify-between h-full">
      <button className="flex-1 hover:bg-blue-50">4</button>
      <button className="flex-1 hover:bg-blue-50">5</button>
      <button className="flex-1 hover:bg-blue-50">6</button>
      <button className="flex-1 hover:bg-blue-50">+</button>
      </div>

      <div className="border-b flex justify-between h-full">
      <button className="flex-1 hover:bg-blue-50">7</button>
      <button className="flex-1 hover:bg-blue-50">8</button>
      <button className="flex-1 hover:bg-blue-50">9</button>
      <button className="flex-1 hover:bg-blue-50">-</button>
      </div>

      <div className="flex justify-between h-full">
      <button className="flex-1 hover:bg-blue-50">.</button>
      <button className="flex-1 hover:bg-blue-50">0</button>
      <button className="flex-1 hover:bg-blue-50">=</button>
      </div>
    </div>

      </div>
    </div>
  )
}

export default App