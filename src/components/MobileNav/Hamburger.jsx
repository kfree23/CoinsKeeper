import { useState } from 'react';
import Hamburger from 'hamburger-react';
import MobileNav from './MobileNav';

export default function HamburgerComponent() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Hamburger 
            size={24}
            toggled={open}
            toggle={setOpen}
            />

            {open && 
            <div className='mobile-dropdown'>
                <MobileNav />
                </div>}
        </div>
    )
}