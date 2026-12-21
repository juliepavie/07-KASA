import { useState } from "react";
import "./collapse.scss";

function Collapse(props) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section>
            <button
            className="collapse-button"
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            >
             {props.title} <span className="collapse-arrow" aria-hidden="true">&#8963;</span>
           </button>
         
           <div className="collapse-content" data-open={isOpen} aria-hidden={!isOpen}>
            <div>{props.content}</div>
              </div>
        </section>
    );
}

export default Collapse;
