import React, { useCallback, useState } from 'react'
import Navbar from './components/Navbar'
import RecipeDetailView from './components/RecipeDetailView'
import SearchView from './components/SearchView'
import CusisanBar from './components/Cusisan'
import HomeView from './components/HomeView'



import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'


const API_URL = "https://www.themealdb.com/api/json/v1/1/" 


const App = () => {
  const [searchResult, setSearchResult] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)

  const filerRecipe = useCallback(async (query,filterType) => {
    
    setSearchResult([]);
    setSearchLoading(true);

    try {
      
      const res = await fetch(`${API_URL}filter.php?${filterType}=${query}`);
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const result = await res.json();
      setSearchResult(result?.meals || []);

    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setSearchLoading(false);
    }


  }, [])

  // Filter by Catagory
  
  const FilterByCatagory = useCallback((catagory)=>{
    filerRecipe(catagory,"c")
  },[filerRecipe])

  //Filter by Area

  const FilterByArea = useCallback((area)=>{
    filerRecipe(area,"a")
  },[filerRecipe])


  const handleSearch = useCallback(async (query) => {
    
    setSearchResult([]);
    setSearchLoading(true);

    try {
      
      const res = await fetch(`${API_URL}search.php?s=${query}`);
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const result = await res.json();
      setSearchResult(result?.meals || []);

    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setSearchLoading(false);
    }


  }, [])

  return (
    <>
      <Router>
        <div className='min-h-screen bg-gray-950 font-sans text-gray-100'>
          <Navbar handleSearch={handleSearch} />
          <CusisanBar FilterByArea={FilterByArea} />
          <Routes>
            <Route path='/' element={<HomeView FilterByCatagory={FilterByCatagory} />} />
            <Route path='/recipe/:id' element={<RecipeDetailView />} />
            <Route path='search/:query' element={<SearchView meals ={searchResult} Loading={searchLoading} />} />
          </Routes>
        </div>

      </Router>
    </>
  )
}

export default App
