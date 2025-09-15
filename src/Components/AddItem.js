import React, { useState, useEffect, useRef } from "react";

const AddItem = () => {

    const [inputValue, setInputValue] = useState("");
    const [dataValue, setDataValue] = useState([]);

    useEffect(() => {}, [dataValue]);

    let newData = dataValue.map((datas, index) => <li key={index}><input type="checkbox" className="checkedItem"></input><p>{datas}</p></li>)

    const handleChange = (event) => {
        setInputValue(event.target.value);
    };

    function getValue() {
        if (inputValue.length > 0) {
            setDataValue(prev => [...prev, inputValue]);
            setInputValue('');
        }
        else {
            alert("Please Enter item")
        }
    }


    return (
        <div>
            <div className="addItemToList">
                <input type="text" className="inputValue" value={inputValue} onChange={handleChange}></input>
                <button className="addItem" onClick={getValue}>Add to the List</button>
            </div>
            <div className="addedItem">
                <ul>
                    {newData}
                </ul>
            </div>
        </div>
    )
}

export default AddItem