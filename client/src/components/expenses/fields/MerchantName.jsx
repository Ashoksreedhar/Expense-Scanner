import React from 'react'

const MerchantName = ({ value, onChange }) => {
    return (
        <div>
            <label className="block text-sm  text-white mb-2 uppercase">
                Merchant Name
            </label>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Expense Name"
                className='w-full h-12 rounded-lg bg-input-bg border border-[#1f2937] px-4 text-white focus:ring-2 focus:ring-primary'
            />
        </div>
    )
}

export default MerchantName