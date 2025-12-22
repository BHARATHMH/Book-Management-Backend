package com.mh.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.mh.models.Book;
import com.mh.repository.Bookrepository;

@Service
public class BookServices {

	@Autowired
	Bookrepository br;

	public List<Book> getAllBooks() {
		return (List<Book>)br.findAll();
	}

	public Book getBook(int bid) {
		Book b = br.findById(bid);
		return b;
	}

	public String insertBook(Book b) {
	if(br.save(b) != null) {
		return 	"Book Saved";
	}
		return "Book not Saved";
	}
	
	public String updateBook(int bid, Book b) {
		if(br.findById(bid) != null) {
			br.save(b);
			return "Book Updated";
		}	
		return "Book not Updated";
	}
	
	public String delete(int bid) {
		br.deleteById(bid);
		return "Book Deleted";
	}
}
