import { GiWallet } from "react-icons/gi";
import { FaRegCreditCard } from "react-icons/fa6";
import { HiArrowTrendingUp } from "react-icons/hi2";
import { MdArrowOutward } from "react-icons/md";

export default [{
    id: 1,
    logo: GiWallet,
    text: "Total Balance",
    balance: "$8,432.50",
    trendIcon: MdArrowOutward,
    trendValue: "+2.5%"
}, {
    id: 2,
    logo: FaRegCreditCard,
    text: "Monthly Spending",
    balance: "$2,145.00",
    trendIcon: MdArrowOutward,
    trendValue: "-4.1%"
}, {
    id: 3,
    logo: HiArrowTrendingUp,
    text: "Total Savings",
    balance: "$6,287.50",
    trendIcon: MdArrowOutward,
    trendValue: "+12.3%"
}]