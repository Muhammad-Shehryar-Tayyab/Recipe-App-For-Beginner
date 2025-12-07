import React from 'react'
import RecipeSlider from './RecipeSlider'
import TreandingRecipe from './TreandingRecipe'
import CatagorySelection from './CatagorySelection'
import { API_URL } from './useFetch'
const HomeView = ({FilterByCatagory}) => {
  return (
    <>
      <main className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-4 '>

        <RecipeSlider title='Staff Curated Picks' fetchUrl={`${API_URL}search.php?f=c`} />

        <TreandingRecipe title='Quick & Easy Meal' fetchUrl={`${API_URL}filter.php?a=Canadian`} />

        <CatagorySelection FilterByCatagory={FilterByCatagory}  />

      </main>
    </>
  )
}

export default HomeView
