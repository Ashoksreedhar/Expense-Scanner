import SumaryCard from './SumaryCard'
import { useExpenses } from '../../context/ExpensesContext'

const SumarySection = () => {

    const { expenses = [] } = useExpenses()

    const totalExpense = expenses.reduce(
        (sum, r) => sum + (Number(r.amount) || 0), 0
    )



    const scannedReceipts = expenses.filter(
        r => r.source === "scan"
    );

    const totalReceipts = scannedReceipts.length;

    const categoryTotals = {};
    expenses.forEach((item) => {
        if (item.category) {
            categoryTotals[item.category] =
                (categoryTotals[item.category] || 0) +
                Number(item.amount || 0);
        }
    })

    let highestCategory = '-';
    let highestAmount = 0
    for (let cat in categoryTotals) {
        if (categoryTotals[cat] > highestAmount) {
            highestAmount = categoryTotals[cat];
            highestCategory = cat;
        }
    }

    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            <SumaryCard title="TOTAL EXPENSES" value={`₹ ${totalExpense.toFixed(2)}`} />
            <SumaryCard title="TODAYS EXPENSE" value={`₹ ${totalExpense.toFixed(2)}`} />
            <SumaryCard title="HIGHEST CATEGORY" value={highestCategory} />
            <SumaryCard title="TOTAL RECEIPITS" value={totalReceipts} />
        </div>
    )
}

export default SumarySection;
