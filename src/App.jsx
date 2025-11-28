function App() {
  return(
    /* Main Div */
    <div className="min-h-screen flex flex-col items-center justify-center">
      {/*z Container Div */}
      <div className="bg-blue-100 text-center h-95 w-90 text-2xl flex flex-col gap-4">
      <div className="h-20 border-b">
        <div className=""></div>
        <div className=""></div>
      </div>

      <div className="border-b">
      <button className="">AC</button>
      <button className="">DEL</button>
      <button className="">&divide;</button>
      </div>

      <div className="border-b">
      <button className="">1</button>
      <button className="">2</button>
      <button className="">3</button>
      <button className="">*</button>
      </div>

      <div className="border-b">
      <button className="">4</button>
      <button className="">5</button>
      <button className="">6</button>
      <button className="">+</button>
      </div>

      <div className="border-b">
      <button className="">7</button>
      <button className="">8</button>
      <button className="">9</button>
      <button className="">-</button>
      </div>

      <div className="border-b">
      <button className="">.</button>
      <button className="">0</button>
      <button className="">=</button>
      </div>
      
      </div>
    </div>
  )
}

export default App