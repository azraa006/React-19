import React from "react"
import ReactDOM from "react-dom/client"
import "./style.css"


//JSX
const ButtonElement = <p>HI  React</p>

//functional  compoent
const HeaderComponent = () => {

   return(
    <>
    <p className="Normalcss">Heading</p>
    <p className="text-red-500">Paragraph</p>
    </>
         
    );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeaderComponent/>);


