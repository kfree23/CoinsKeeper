import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { areaData } from "../../data/chartData"
import "./Chart.css"

export default function Chart() {
    return (
        <div className="area-chart">
            <h3>Spending Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={areaData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="income" stroke="#5049E5" fill="#EAEAFB" />
                    <Area type="monotone" dataKey="expenses" stroke="#009966" fill="#E2F6F0" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}