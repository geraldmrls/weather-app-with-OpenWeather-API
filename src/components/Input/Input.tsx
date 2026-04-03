// import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import "./Input.css"

// type
type InputProps = {
  setCityName: (value: string)=>void
}

function Input({setCityName}: InputProps) {
  const [input, setInput] = useState<string>("")

  function getCityName(event: React.ChangeEvent<HTMLInputElement>){
    const input = event.target.value;
    setInput(input)
  }

  function searchButton(){
    setCityName(input)
  }

  function handleEnterKey(event: React.KeyboardEvent<HTMLInputElement>){
    if(event.key==="Enter"){
      searchButton()
    }
  }

  return (
    <>
      <div className="app-title">Weather</div>

      <div className="search-row">
        <input
          value={input}
          className="search-input"
          type="text"
          placeholder="Search city..."
          onChange={getCityName}
          onKeyDown={handleEnterKey}
        />
        <button className="search-btn" onClick={searchButton}>Search</button>
      </div>
    </>
  );
}

export default Input