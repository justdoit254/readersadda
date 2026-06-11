## CSS Features
1. Sticky header
2. Parallex scroll
3. Pulse effect

## Search API
https://openlibrary.org/search.json?q=habits&sort=relevance
### Must use this but since above one is not working so use below for now
https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&sort=rating
Fields :- author_key, author_name, first_publish_year, key, number_of_pages_median, title, id_amazon, id_goodreads, subject, cover_i, ratings_average
### Book to author's other books api
https://openlibrary.org/authors/${author_key}/works.json
### Book cover image
https://covers.openlibrary.org/b/id/${cover_i}-{S/M/L}.jpg
### Author's image
https://covers.openlibrary.org/b/id/${author_key}-{S/M/L}.jpg
### Author's info
https://openlibrary.org/authors/${author_key}.json
### Click on book and its complete info
https://openlibrary.org/${key}.json


## Week top picks
https://openlibrary.org/trending/weekly.json

## All time top picks [but currently error]
https://openlibrary.org/trending/forever.json
### so going with yearly top picks for now
https://openlibrary.org/trending/yearly.json
### or get all time best picks
https://openlibrary.org/trending/all_time.json

## Top genre
1. Fantacy
2. Romance
3. Mystery
4. Self-help
5. Biography
6. History


