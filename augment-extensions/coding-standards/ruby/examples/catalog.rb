# frozen_string_literal: true

class Book
  attr_reader :id, :title, :available

  def initialize(id:, title:, available: true)
    raise ArgumentError, "id must be a String" unless id.is_a?(String)
    raise ArgumentError, "title must be a String" unless title.is_a?(String)
    raise ArgumentError, "available must be true or false" unless [true, false].include?(available)

    normalized_id = id.strip
    normalized_title = title.strip
    raise ArgumentError, "id must not be empty" if normalized_id.empty?
    raise ArgumentError, "title must not be empty" if normalized_title.empty?

    @id = normalized_id.freeze
    @title = normalized_title.freeze
    @available = available
    freeze
  end
end

class Catalog
  def initialize(books: [])
    @books = {}
    books.each { |book| add(book) }
  end

  def add(book)
    raise ArgumentError, "book must be a Book" unless book.is_a?(Book)
    raise ArgumentError, "duplicate book id: #{book.id}" if @books.key?(book.id)

    @books[book.id] = book
    self
  end

  def available
    @books.values.select(&:available)
  end

  def find(id)
    @books[id.to_s.strip]
  end

  def size
    @books.size
  end
end

if $PROGRAM_NAME == __FILE__
  catalog = Catalog.new(books: [
    Book.new(id: "bk-1", title: "Ruby Design", available: true),
    Book.new(id: "bk-2", title: "Reliable Systems", available: false)
  ])

  raise "unexpected available books" unless catalog.available.map(&:id) == ["bk-1"]
  raise "unexpected lookup" unless catalog.find(" bk-2 ").title == "Reliable Systems"

  puts "Catalog checks passed for #{catalog.size} books."
end
