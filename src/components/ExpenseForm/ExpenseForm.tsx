import React, { useState } from 'react';
import './ExpenseForm.css';

// Form data interface
interface ExpenseFormData {
  description: string;
  amount: string;
  category: string;
  date: string;
}

/**
 * Form component for creating new expense entries with validation
 * @param {Object} props - Component props
 * @param {function} props.onSubmit - Callback function when form is submitted, receives expense data
 */
interface ExpenseFormProps {
  onSubmit: (expenseData: {
    description: string;
    amount: number;
    category: string;
    date: string;
  }) => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onSubmit }) => {
   // Form state using controlled components pattern
  const [formData, setFormData] = useState<ExpenseFormData>({
    description: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0] // Today's date as default
  });

  /**
   * Handles input changes for all form fields using computed property names
   * @param {React.ChangeEvent<HTMLInputElement | HTMLSelectElement>} e - Change event from form inputs
   */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  /**
   * Handles form submission with validation and data processing
   * @param {React.FormEvent<HTMLFormElement>} e - Form submission event
   */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.description.trim() || !formData.amount || !formData.date) {
      alert('Please fill in all required fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (amount <= 0) {
      alert('Amount must be greater than 0');
      return;
    }

    // Submit processed data
    onSubmit({
      description: formData.description.trim(),
      amount: amount,
      category: formData.category,
      date: formData.date
    });

    // Reset form after successful submission
    setFormData({
      description: '',
      amount: '',
      category: 'Food',
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <form 
  onSubmit={handleSubmit}
  className="
    bg-white rounded-lg p-6 mb-8 shadow border border-gray-200
  "
>
  <h3 className="text-xl font-bold text-gray-800 mb-5">
    Add New Expense
  </h3>

  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="description">
      Description *
    </label>
    <input
      type="text"
      id="description"
      name="description"
      value={formData.description}
      onChange={handleInputChange}
      placeholder="What did you spend money on?"
      required
      className="
        w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 
        focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
      "
    />
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="amount">
        Amount *
      </label>
      <input
        type="number"
        id="amount"
        name="amount"
        value={formData.amount}
        onChange={handleInputChange}
        placeholder="0.00"
        step="0.01"
        min="0"
        required
        className="
          w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
        "
      />
    </div>

    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="category">
        Category
      </label>
      <select
        id="category"
        name="category"
        value={formData.category}
        onChange={handleInputChange}
        className="
          w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 
          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
        "
      >
        <option value="Food">Food</option>
        <option value="Transportation">Transportation</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Shopping">Shopping</option>
        <option value="Other">Other</option>
      </select>
    </div>
  </div>

  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="date">
      Date
    </label>
    <input
      type="date"
      id="date"
      name="date"
      value={formData.date}
      onChange={handleInputChange}
      required
      className="
        w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 
        focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
      "
    />
  </div>

  <button
    type="submit"
    className="
      bg-indigo-600 text-white px-4 py-2 rounded-md 
      hover:bg-indigo-700 transition font-medium w-full md:w-auto
    "
  >
    Add Expense
  </button>
</form>
  );
};

export default ExpenseForm;