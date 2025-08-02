import React from "react";
import pizza from '../pages/burger.webp'; // Image path updated
import { FaHeart } from "react-icons/fa6";

import { useLoaderData } from "react-router-dom";
import { BsStopwatchFill } from "react-icons/bs";

export default function RecipeItem (){
    const allrecipes =useLoaderData()
    console.log(allrecipes);
    
    return(
<>
<div className="card-container">
{
    allrecipes?.map((item,index)=>{
        return(
            <div key={index} className="card">
<img src={pizza}width='120px' height='100px'></img>
<div className="card-body">
<div className="title">{item.title}</div>
<div className="icons">
    <div className="timer"><BsStopwatchFill />30 min</div>
    <FaHeart />
</div>
</div>
            </div>
        )
    })
}
</div>
</>

    )
}