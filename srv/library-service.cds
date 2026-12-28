using { library } from '../db/schema';

service LibraryService {
  entity Books as projection on library.Books actions {
    action borrow(borrower : String);
  };
  @readonly entity Loans as projection on library.Loans;
}
