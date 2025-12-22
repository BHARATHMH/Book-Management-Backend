package com.mh.repository;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.mh.models.Book;

@Repository
public interface Bookrepository extends CrudRepository<Book ,Integer >{	
	public Book findById(int id);
}
						