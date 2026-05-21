import React from 'react'
import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
const Search = () => {
	const pageResults = useSelector((state) => state.search.pageResults)
	return (
		<div>
			<h1 className='text-3xl font-bold text-center my-4'>Search Page</h1>
			{pageResults.length > 0 ? (
				<div className='container mx-auto px-4'>
					<h2 className='text-2xl font-semibold text-center my-4'>Search Results</h2>
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
						{pageResults.map((product) => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				</div>
			) : (
				<p className='text-center text-gray-500'>No results found.</p>
			)}
		</div>
	)
}

export default Search