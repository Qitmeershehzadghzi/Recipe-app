import React from "react";

export default function Modal({ children, onclose }) {
    const handleBackdropClick = (e) => {
        if (e.target.className === "backdrop") {
            onclose();
        }
    };

    return (
        <><div className="backdrop" onClick={handleBackdropClick}></div><dialog className="modal" open>
            {children}
        </dialog></>
    );
}
