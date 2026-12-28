import cds from '@sap/cds'

export default class LibraryService extends cds.ApplicationService {
  init() {
    const { Books, Loans } = this.entities
    this.on('borrow', Books, async req => {
      const book = await SELECT.one.from(req.subject)
      if (!book) return req.reject(404, 'Book not found')
      if (book.copies < 1) return req.reject(409, 'No copies left')
      await UPDATE(Books, book.ID).with({ copies: book.copies - 1 })
      await INSERT.into(Loans).entries({ book_ID: book.ID, borrower: req.data.borrower })
    })
    return super.init()
  }
}
