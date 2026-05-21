import Navbar from './Navbar';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faRightToBracket, faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { setPageResults, setSearchTerm } from '../redux/reducers/SearchSlice';
import { useEffect, useRef, useState } from 'react';
import logo from '../images/logo.png';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../redux/reducers/AuthSlice';
import { toggleMessage } from '../redux/reducers/MessagesSlice';

const Header = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const searchTerm = useSelector((state) => state.search.searchTerm);
	const products = useSelector((state) => state.product.products);
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
	const currentUser = useSelector((state) => state.auth.currentUser);
	const [isOpen, setIsOpen] = useState(false);
	const searchRef = useRef(null);
	const searchPanelRef = useRef(null);
	const searchResults = products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()));

	useEffect(() => {
		function handleClickOutside(event) {
			const clickedOutsideInput = searchRef.current && !searchRef.current.contains(event.target);
			const clickedOutsidePanel = searchPanelRef.current && !searchPanelRef.current.contains(event.target);

			if (clickedOutsideInput && clickedOutsidePanel) {
				setIsOpen(false);
				dispatch(setSearchTerm(''));
				dispatch(setPageResults([]));
			}
		}

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [dispatch]);

	const handleSearch = () => {
		dispatch(setPageResults(searchResults));
		navigate('/search');
		setIsOpen(false);
	};

	return (
		<div className='sticky  z-50'>
			<div className='flex flex-wrap gap-3 items-center w-full justify-between py-2 px-4 '>
				<img className='w-24 sm:w-32 cursor-pointer' src={logo} alt='' onClick={() => navigate('/')} />


				<div className='flex w-full sm:w-[70%] justify-center items-center relative'>
					<input
						className='outline-none bg-gray-200 w-[85%] sm:w-1/2 rounded-s-lg p-2 focus:w-full sm:focus:w-[80%] transition-all duration-500'
						type='text'
						placeholder='Search...'
						value={searchTerm}
						onChange={(e) => dispatch(setSearchTerm(e.target.value))}
						onFocus={() => setIsOpen(true)}
						ref={searchRef}
						onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
					/>
					<FontAwesomeIcon onClick={handleSearch} className='cursor-pointer bg-red-500 text-white rounded-e-lg p-[13px]' icon={faSearch} />{
						(searchTerm && isOpen) && (
							<div ref={searchPanelRef} className='absolute top-14 sm:top-16 left-0 sm:left-auto bg-gray-200 w-full sm:w-[80%] rounded-md shadow-lg p-2 z-[100] max-h-72 overflow-y-auto'>
								{
									searchResults.length === 0 ? (
										<div className='p-2'>No results found</div>
									) : (
										searchResults.map((product) => (
											<div onClick={() => (dispatch(setPageResults([product])), navigate('/search'), setIsOpen(false))} key={product.id} className='border-b-2 border-white  flex items-center gap-2 p-2 hover:bg-gray-300 rounded-md cursor-pointer'>
												<img className='w-10 h-10 object-cover' src={product.image} alt={product.name} />
												<span>{product.name}</span>
												
											</div>
										)))}
							</div>
						)
					}
				</div>




				<div className='flex items-center gap-2 cursor-pointer text-sm sm:text-base'>
					{isLoggedIn ? (
						<>
							<span className='font-semibold'>{currentUser?.name}</span>
							<FontAwesomeIcon icon={faArrowRightFromBracket} onClick={() => (dispatch(logoutUser()), dispatch(toggleMessage('Logged out successfully.')))} />
						</>
					) : (
						<>
							<FontAwesomeIcon icon={faRightToBracket} onClick={() => navigate('/login')} />
							<h4 onClick={() => navigate('/login')}>Login</h4>
						</>
					)}
				</div>
			</div>
			<Navbar />
		</div>
	);
};

export default Header;
