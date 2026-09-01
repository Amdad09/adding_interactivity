import { useState } from 'react';
import { sculptureList } from '../data/gallery.js';

export default function Gallery() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    let sculpture = sculptureList[count];
    return (
        <>
            <button onClick={handleClick}>Next</button>
            <h2>
                <i>{sculpture.name} </i>
                by {sculpture.artist}
            </h2>
            <h3>
                ({count + 1} of {sculptureList.length})
            </h3>
            <img src={sculpture.url} alt={sculpture.alt} />
            <p>{sculpture.description}</p>
        </>
    );
}
