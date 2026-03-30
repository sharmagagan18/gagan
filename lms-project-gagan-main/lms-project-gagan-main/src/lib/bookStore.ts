// Simple localStorage-based data store for library management

export interface Book {
  bookId: string;
  name: string;
  author: string;
  status: "Available" | "Issued";
  issuedTo?: string;
  issueDate?: string;
  dueDate?: string;
}

const FINE_PER_DAY = 5; // ₹5 per day overdue
const LOAN_DAYS = 7; // 7-day loan period

export function calculateFine(dueDate?: string): { overdueDays: number; fine: number } {
  if (!dueDate) return { overdueDays: 0, fine: 0 };
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  const diff = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  if (diff <= 0) return { overdueDays: 0, fine: 0 };
  return { overdueDays: diff, fine: diff * FINE_PER_DAY };
}

const BOOKS_KEY = "library_books";

export function getBooks(): Book[] {
  const data = localStorage.getItem(BOOKS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveBooks(books: Book[]) {
  localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
}

export function addBook(book: Omit<Book, "status">): { success: boolean; message: string } {
  const books = getBooks();
  if (books.find((b) => b.bookId === book.bookId)) {
    return { success: false, message: "A book with this ID already exists." };
  }
  books.push({ ...book, status: "Available" });
  saveBooks(books);
  return { success: true, message: "Book added successfully!" };
}

export function issueBook(bookId: string, studentName: string): { success: boolean; message: string } {
  const books = getBooks();
  const book = books.find((b) => b.bookId === bookId);
  if (!book) return { success: false, message: "Book not found." };
  if (book.status === "Issued") return { success: false, message: "Book is already issued." };
  book.status = "Issued";
  book.issuedTo = studentName;
  book.issueDate = new Date().toISOString().split("T")[0];
  const due = new Date();
  due.setDate(due.getDate() + 7); // 7-day loan period
  book.dueDate = due.toISOString().split("T")[0];
  saveBooks(books);
  return { success: true, message: `Book "${book.name}" issued to ${studentName}.` };
}

export function returnBook(bookId: string): { success: boolean; message: string } {
  const books = getBooks();
  const book = books.find((b) => b.bookId === bookId);
  if (!book) return { success: false, message: "Book not found." };
  if (book.status === "Available") return { success: false, message: "Book is already available." };
  const { fine } = calculateFine(book.dueDate);
  book.status = "Available";
  book.issuedTo = undefined;
  book.issueDate = undefined;
  book.dueDate = undefined;
  saveBooks(books);
  const fineMsg = fine > 0 ? ` Fine: ₹${fine} (${fine / FINE_PER_DAY} days overdue).` : "";
  return { success: true, message: `Book "${book.name}" returned successfully.${fineMsg}` };
}

export function deleteBook(bookId: string): { success: boolean; message: string } {
  const books = getBooks();
  const index = books.findIndex((b) => b.bookId === bookId);
  if (index === -1) return { success: false, message: "Book not found." };
  if (books[index].status === "Issued") return { success: false, message: "Cannot delete an issued book. Return it first." };
  const name = books[index].name;
  books.splice(index, 1);
  saveBooks(books);
  return { success: true, message: `Book "${name}" deleted successfully.` };
}

export function getStats() {
  const books = getBooks();
  return {
    total: books.length,
    available: books.filter((b) => b.status === "Available").length,
    issued: books.filter((b) => b.status === "Issued").length,
  };
}
