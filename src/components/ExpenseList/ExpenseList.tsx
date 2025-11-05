// src/components/ExpenseList/ExpenseList.tsx
import React, { useState } from 'react';
import ExpenseCard from '../ExpenseCard/ExpenseCard';
import type { ExpenseCardProps } from '../ExpenseCard/ExpenseCard';


// Type for expense data (reusing interface from ExpenseCard)
type Expense = ExpenseCardProps;

type ExpenseCategory = 'Food' | 'Transportation' | 'Utilities' | 'Entertainment' | 'Other';
type sortOption = 'date' | 'amount' | 'category';
type FilterOption = 'All' | ExpenseCategory;
/**
 * Props interface for ExpenseList component
 * FIXED: expenses is now required (not optional initialExpenses)
 * @interface ExpenseListProps
 * @property {Expense[]} expenses - Current expense data from parent component (App.tsx)
 */
interface ExpenseListProps {
  expenses: Expense[];  // FIXED: Required prop, receives current state from App
}

/**
 * ExpenseList Component - FIXED VERSION
 * 
 * IMPORTANT CHANGE: This component no longer manages expense data in local state.
 * It receives expenses as props from App.tsx and only manages UI state (filtering).
 * 
 * This fixes the "duplicate state" bug where:
 * - App.tsx had expense state (updated by form)
 * - ExpenseList had separate expense state (never updated)
 * 
 * Now there's a SINGLE SOURCE OF TRUTH in App.tsx
 * 
 * @param {ExpenseListProps} props - Component props
 * @returns {JSX.Element} Rendered expense list with filtering controls
 */
  const ExpenseList: React.FC<ExpenseListProps> = ({ expenses }) => {
  
  // ONLY manage UI state (filtering) - NOT expense data
  const [filterCategory, setFilterCategory] = useState<FilterOption>('All');

  // Filter expenses from props (not local state)
  const filteredExpenses = filterCategory === 'All' 
    ? expenses  // Use expenses from props
    : expenses.filter(expense => expense.category === filterCategory);

  // Calculate total for the currently filtered expenses
  const filteredTotal = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  /**
   * Handles category filter change from select dropdown
   * @param {React.ChangeEvent<HTMLSelectElement>} event - Select change event
   */
  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterCategory(event.target.value as FilterOption);
  };

  return (
    <div className="
  bg-white rounded-lg p-6 mb-8 shadow border border-gray-200
">

  {/* Header + Filter Controls */}
  <div className="
    flex justify-between items-center mb-6 
    flex-col md:flex-row gap-4
  ">
    <h2 className="text-2xl font-bold text-gray-800">
      Your Expenses
    </h2>

    <div className="flex items-center gap-2">
      <label htmlFor="category-filter" className="text-sm font-medium text-gray-700">
        Filter by category:
      </label>

      <select
        id="category-filter"
        value={filterCategory}
        onChange={handleCategoryChange}
        className="
          border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
          cursor-pointer
        "
      >
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transportation">Transportation</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Other">Other</option>
      </select>
    </div>
  </div>

  {/* Summary */}
  <div className="
    flex justify-between items-center 
    bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6
    flex-col md:flex-row gap-2 text-center md:text-left
  ">
    <p className="text-gray-700 font-medium">
      Total: ${filteredTotal.toFixed(2)} ({filteredExpenses.length} expenses)
    </p>
  </div>

  {/* Expense List / Empty State */}
  <div>
    {filteredExpenses.length === 0 ? (
      <p className="text-center py-10 text-gray-500">
        No expenses found. Add some expenses to get started!
      </p>
    ) : (
      filteredExpenses.map(expense => (
        <ExpenseCard key={expense.id} {...expense} />
      ))
    )}
  </div>
</div>
  );
};

export default ExpenseList;