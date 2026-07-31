import { useExpenses } from '../../context/ExpensesContext';
import { ReportCard } from './ReportCard';


export const TotalSpendingCard = () => {

    const{expenses}=useExpenses()

    const total = expenses.reduce(
        (sum, r) => sum + (Number(r.amount) || 0),0
    );
    return (
        <ReportCard
        title="Total Spending"
        value={`₹ ${total.toFixed(2)}`}
        // change={"+5.2%"}
        changeType="up"
        subText={`${expenses.length} transactions`}
        />
    )
}
