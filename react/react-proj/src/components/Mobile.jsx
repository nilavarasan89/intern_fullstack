import React from 'react';
import { MobileContext } from './MobileContext';

function Mobile() {
    const mobile = useContext(MobileContext);
    console.log(mobile);

    return (
        <>
            <h2>Mobile Page</h2>
            <h2>Mobile = {mobile}</h2>
        </>
    )
}

export default Mobile;
