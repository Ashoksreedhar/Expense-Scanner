import { use } from 'react';
import { useExpenses } from '../../context/ExpensesContext';
import { ReportCard } from './ReportCard';

export const AvgMonthlyCard = () => {

    const { expenses } = useExpenses()

    const total = expenses.reduce(
        (sum, r) => sum + (Number(r.amount) || 0),
        0
    );

    const avg = total / 12;
    return (
        <ReportCard
            title="Average Monthly Spend"
            value={`₹ ${avg.toFixed(2)}`}
            change="-2.1%"
            changeType="down"
        />

    )
}
