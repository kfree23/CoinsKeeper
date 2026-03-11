import { MdOutlineHome } from "react-icons/md"
import { MdOutlineFlightTakeoff } from "react-icons/md"
import { MdOutlineLaptopMac } from "react-icons/md"
import { MdOutlineSchool } from "react-icons/md"

export default [
    {
        id: 1,
        name: "Emergency Fund",
        status: "In Progress",
        current: 8500,
        target: 10000,
        color: "#10B981",
        logo: MdOutlineHome
    },
    {
        id: 2,
        name: "Japan Trip",
        status: "In Progress",
        current: 2400,
        target: 4000,
        color: "#5049E5",
        logo: MdOutlineFlightTakeoff
    },
    {
        id: 3,
        name: "New Macbook",
        status: "In Progress",
        current: 1200,
        target: 2000,
        color: "#06B6D4",
        logo: MdOutlineLaptopMac
    },
    {
        id: 4,
        name: "College Course",
        status: "In Progress",
        current: 300,
        target: 1500,
        color: "#E63757",
        logo: MdOutlineSchool
    }
]

