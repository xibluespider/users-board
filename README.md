# Users Board

A users board app built with React, TypeScript, and Vite. Includes a comprehensive interface for managing user records with full CRUD operations, search functionality, and data export feature.

## Features

- **User Management**: Add, edit, and delete user records
- **Bulk Operations**: Select multiple users for batch delete or export
- **Search Functionality**: Real-time search across user names, professions, companies, and locations
- **Data Export**: Export selected users to Excel format
- **Form Validation**: Robust client-side validation using Zod schema
- **Responsive UI**: Modern interface built with shadcn/ui components
- **Toast Notifications**: User-friendly feedback for all operations
- **Loading States**: Proper loading indicators during data operations

## Technologies Used

- **React 18** with TypeScript
- **Vite** for build tooling and development server
- **shadcn/ui** for UI components
- **Zod** for schema validation
- **Tailwind CSS** for styling
- **Sonner** for toast notifications

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

- `src/App.tsx` - Main application component with user management logic
- `src/api/` - API functions for user CRUD operations
- `src/components/` - Reusable UI components
- `src/types/` - TypeScript type definitions
- `src/form.schema.ts` - Zod validation schemas
- `src/exportExcel.ts` - Excel export functionality
