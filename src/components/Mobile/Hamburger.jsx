import { useState } from 'react';
import Hamburger from 'hamburger-react';

export default function HamburgerComponent() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Hamburger 
            size={24}
            toggled={isOpen}
            toggle={setOpen}
            />
        </div>
    )
}