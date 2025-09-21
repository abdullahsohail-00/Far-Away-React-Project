# Far Away - Packing List App

A simple and interactive React application to help you organize your packing list for trips. Add, sort, check off, and clear items as you prepare for your next adventure!

---

## Features

- **Add Items:** Enter an item description and quantity to add it to your packing list.
- **Mark as Packed:** Check off items as you pack them.
- **Sort Items:** Sort your list by input order, description, or packed status.
- **Delete Items:** Remove individual items from your list.
- **Clear List:** Remove all items from your packing list with a single click.
- **Statistics:** See how many items you have and your packing progress.

---

## Components Overview

### 1. `App.js`

- **State:**
  - `items` (array): Holds all packing list items.
- **Functions:**
  - `handleAddItems(item)`: Adds a new item to the list.
  - `handleDeleteItem(id)`: Deletes an item by its ID.
  - `handleToggleItem(id)`: Toggles the packed status of an item.
  - `onClearList()`: Clears the entire list after confirmation.
- **Props Passed:**
  - To `Form`: `onAddItems`
  - To `PackingList`: `item`, `onDeleteItem`, `onToggleItem`, `onClearList`
  - To `Stats`: `item`

### 2. `Form.js`

- **State:**
  - `description` (string): The description of the item to add.
  - `quantity` (number): The quantity of the item.
- **Props:**
  - `onAddItems`: Function to add a new item to the list.
- **Functionality:**
  - Handles form submission, validates input, and resets fields after adding.

### 3. `PackingList.js`

- **Props:**
  - `item` (array): The list of items.
  - `onDeleteItem`: Function to delete an item.
  - `onToggleItem`: Function to toggle packed status.
  - `onClearList`: Function to clear the list.
- **State:**
  - `SortBy` (string): Determines the sorting method (`input`, `description`, `packed`).
- **Functionality:**
  - Sorts items based on selected criteria.
  - Renders each item with a checkbox and delete button.
  - Allows sorting and clearing the list.

#### `Item` Subcomponent

- **Props:**
  - `item`: The item object.
  - `onDeleteItem1`: Function to delete the item.
  - `onToggleItem1`: Function to toggle packed status.
- **Functionality:**
  - Checkbox to mark as packed.
  - Delete button to remove the item.
  - Strikethrough style for packed items.

### 4. `Stats.js`

- **Props:**
  - `item` (array): The list of items.
- **Functionality:**
  - Displays a message if the list is empty.
  - Shows the total number of items, number packed, and packing percentage.
  - Special message when all items are packed.

### 5. `Logo.js`

- Simple header component displaying the app title.

---

## State & Props Flow

- **App** holds the main state (`items`) and passes it down to child components.
- **Form** updates the list via `onAddItems`.
- **PackingList** displays and manages the list, sorting, and item actions.
- **Stats** computes and displays packing statistics.

---

## How to Use

1. **Add an Item:**  
   Enter the item description and select the quantity, then click "Add".
2. **Mark as Packed:**  
   Check the box next to an item to mark it as packed.
3. **Sort Items:**  
   Use the dropdown to sort by input order, description, or packed status.
4. **Delete an Item:**  
   Click the ❌ button to remove an item.
5. **Clear List:**  
   Click "Clear List" to remove all items (confirmation required).
6. **View Stats:**  
   See your packing progress at the bottom of the app.

---

## Getting Started

1. **Clone the repository:**
   ```sh
   git clone https://github.com/yourusername/far-away-packing-list.git
   cd far-away-packing-list
   ```

Install dependencies:
npm install

Run the app:
npm start

Open http://localhost:3000 in your browser.

Project Structure

src/
├── Components/
│ ├── Form.js
│ ├── PackingList.js
│ ├── Stats.js
│ └── Logo.js
├── App.js
├── index.js
└── index.css

Technologies Used
React (Functional Components & Hooks)
JavaScript (ES6+)
CSS (Custom styling)

Customization
You can easily extend this app by adding features like persistent storage (localStorage), editing items, or user authentication.

License
This project is open source and available under the MIT License.

Author
Made with ❤️ by Abdullah Suhayl
