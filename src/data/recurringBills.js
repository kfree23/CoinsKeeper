import { LuPopcorn } from "react-icons/lu";
import { FaWrench } from "react-icons/fa";
import { FaHouseChimney } from "react-icons/fa6";
import { GiHealthNormal } from "react-icons/gi";

export default [
    {
        id: 1,
        name: "Monthly Rent",
        amount: 1200.00,
        category: "Housing",
        categoryLogo: FaHouseChimney,
        billingDay: 1
    },
    {
        id: 2,
        name: "Netflix",
        amount: 15.99,
        category: "Entertainment",
        categoryLogo: LuPopcorn,
        billingDay: 12
    },
    {
        id: 3,
        name: "Spotify",
        amount: 9.99,
        category: "Music",
        categoryLogo: LuPopcorn,
        billingDay: 15
    },
    {
        id: 4,
        name: "Internet",
        amount: 60.00,
        category: "Utilities",
        categoryLogo: FaWrench,
        billingDay: 20
    },
    {
        id: 5,
        name: "Gym Membership",
        amount: 45.00,
        category: "Health",
        categoryLogo: GiHealthNormal,
        billingDay: 8
    },
    {
        id: 6,
        name: "Electric Bill",
        amount: 85.00,
        category: "Utilities",
        categoryLogo: FaWrench,
        billingDay: 18
    }
]