const BASE_URL = 'https://openlibrary.org';

//Utility to fetch data
const fetchData = async (endpoint, fullUri = false) => {
  try {
    const response = await fetch(fullUri ? endpoint : `${BASE_URL}${endpoint}`);
    console.log({ response });
    if (!response.ok) {
      throw new Error('Network request was not ok');
    }
    return await response.json();
  } catch (error) {
    console.log(`Error fetching data: ${error}`);
    throw error;
  }
}

//Book title search data
export const titleSearch = async (input) => {
  const LIMIT = 10;
  const requiredFields = "title,key,author_name,author_key"
  const endpoint = `/search.json?title=${input}&limit=${LIMIT}&fields=${requiredFields}`;
  const data = await fetchData(endpoint);
  return data?.docs;
}

//Weekly top picks
export const fetchWeeklyTopPicks = async () => {
  const endpoint = `/trending/weekly.json?limit=20`;
  const data = await fetchData(endpoint);
  const weeklyData = data?.works.map(each => {
    if (each?.cover_i) {
      const cover = `https://covers.openlibrary.org/b/id/${each.cover_i}-M.jpg` ?? null;
      return { bookCover: cover, key: each.key, authorKey: each.author_key }
    } else {
      return { bookCover: null, key: each.key, authorKey: each.author_key }   //give some dummy book cover here (may be api handle this automatically)
    }
  });
  return weeklyData;
}

//All time best picks
export const fetchAllTimeBestPicks = async () => {
  const endpoint = `/trending/yearly.json?limit=20`;
  const data = await fetchData(endpoint);
  const yearlyData = data?.works.map(each => {
    if (each?.cover_i) {
      const cover = `https://covers.openlibrary.org/b/id/${each.cover_i}-M.jpg` ?? null;
      return { bookCover: cover, key: each.key, authorKey: each.author_key }
    } else {
      return { bookCover: null, key: each.key, authorKey: each.author_key }   //give some dummy book cover here (may be api handle this automatically)
    }
  });
  return yearlyData;
}

//Single book data
export const fetchBookData = async (id) => {
  const endpoint = `${id}.json`
  const data = await fetchData(endpoint);
  const { title, key, authors, covers, description, subjects } = data || {}
  const author = await fetchData(`${authors[0].author.key}.json`)   //currently handling only one author due to api speed
  const bookCover = covers?.length ? `https://covers.openlibrary.org/b/id/${covers[0]}-L.jpg` : "https://openlibrary.org/images/icons/avatar_book-sm.png"
  const bookData = { title, key, authorName: author?.name || "Unknown", description: description?.value || description, bookCover, subjects }
  return bookData;
}

//Authors data
// export const fetchAuthorData = async() => {

// }