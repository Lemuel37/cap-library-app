namespace library;
using { cuid } from '@sap/cds/common';

entity Books : cuid { title : String; author : String; copies : Integer; }
entity Loans : cuid { book : Association to Books; borrower : String; }
