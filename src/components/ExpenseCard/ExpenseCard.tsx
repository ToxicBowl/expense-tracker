/*
TYPESCRIPT FEATURE INVENTORY:
Interfaces Found:
1. ExpenseCardProps - defines component contract
2. [Add your findings]

Type Annotations Found:
1. amount: number - ensures currency values are numeric
2. [Add your findings]

Autocomplete Helped:
1. [Your example]

Error I Fixed:
1. [Your example and how you fixed it]
*/



import React from 'react';
import './ExpenseCard.css';



type ExpenseCategory = 'Food' | 'Transportation' | 'Utilities' | 'Entertainment' | 'Other';
type sortOption = 'date' | 'amount' | 'category';
type FilterOption = 'All' | ExpenseCategory;


// TypeScript interface defines the structure of props this component expects
// This acts like a contract - any parent component must provide these exact properties
export interface ExpenseCardProps {
  id: number;              // Unique identifier for each expense
  description: string;     // What the expense was for (e.g., "Lunch at Joe's Pizza")
  amount: number;         // Cost in dollars (will be formatted to show currency)
  category: ExpenseCategory; // Type of expense (e.g., "Food", "Transportation"), Only allows valid categories
  date: string;          // When the expense occurred (formatted as string)

  //Optional Props
  onDelete?: (id: number) => void; //The ? makes it optional
  highlighted?: boolean; //Show that the component might be highlighted
  showCategory?: boolean; //Display of category might be hidden
}

/**
 * Displays a single expense item with formatted currency and professional styling
 * @param {Object} props - Component props
 * @param {number} props.id - Unique identifier for the expense entry
 * @param {string} props.description - Human-readable description of the expense
 * @param {number} props.amount - Expense amount in dollars (will be formatted as currency)
 * @param {string} props.category - Expense category for organization and filtering
 * @param {string} props.date - Date when expense occurred (ISO string format)
 */
const ExpenseCard: React.FC<ExpenseCardProps> = ({ 
  id, 
  description, 
  amount, 
  category, 
  date,
  highlighted = false,  // Default to false if not provided
  showCategory = true,  // Default to true if it's not provided
  onDelete              // Might be undefined
}) => {
  // Format currency for professional display
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);

  // Format date for user-friendly display
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <article className={`expense-card ${highlighted ? "highlighted" : ""}`}>
      <div className="expense-header">
        
        {/* Only show category if enabled */}
        {showCategory && (
          <span className="expense-category">{category}</span>
        )}

        <time className="expense-date" dateTime={date}>
          {formattedDate}
        </time>
      </div>
      
      <div className="expense-body">
        <h3 className="expense-description">{description}</h3>
        <p className="expense-amount">{formattedAmount}</p>

        {/* Show delete button only if onDelete was passed */}
        {onDelete && (
          <button 
            className="expense-delete-button"
            onClick={() => onDelete(id)}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
};
export default ExpenseCard;