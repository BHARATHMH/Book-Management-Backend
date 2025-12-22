package com.mh.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.mh.models.Book;
import com.mh.services.BookServices;

@CrossOrigin(origins = "*")
@RestController
public class Bookcontroller {
	@Autowired
	BookServices bs;

	@GetMapping("book")
	public List<Book> getAllBooks() {
		return bs.getAllBooks();
	}
	@GetMapping("book/{id}")
	public Book getBook(@PathVariable("id") int bid) {
		return bs.getBook(bid);
	}
	
	@PostMapping("book")
	public String  insertBook(@RequestBody Book b){
		 return bs.insertBook(b);	
	}
	
	@PutMapping("book/{id}")
	public String updateBook(@PathVariable("id") int bid, @RequestBody Book b) {
		return bs.updateBook(bid, b);
	}
	@DeleteMapping("book/{id}")
	public String delete(@PathVariable("id") int bid) {
		return bs.delete(bid);
	}
	
}