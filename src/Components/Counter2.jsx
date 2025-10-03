import { useState } from "react";

const Counter2 = () => {

      
    let [val,setVal]=useState(10);
    let [name,setName]=useState("Azraa");
    let[bool,setBool]=useState(true);
    return (
<>

        <p>Component with hooks Usestate</p>


    <div>
        <p>Counter</p>
       {val}
        <button onClick={() => {
                setVal(val+1);
                console.log(val);
            }
        }
        >+</button>
    </div>
       
    <div>
         <p>Name</p>
         {name}
       <button onClick={()=>{
        setName("Aisyah")
       }
    }
         >Change Name</button>
    </div>

    <div>
        <p>Boolean</p>
        {bool? "True":"False"}
        <button onClick={()=>{  
            setBool(!bool)
        }
    }
        >Toggle</button>
            
    </div>

</>
    )
}

export default Counter2

