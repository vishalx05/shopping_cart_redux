import CartPage from './components/CartPage'
import Home from './components/Home'
import ProductDetail from './components/ProductDetail'
import {Routes,Route} from 'react-router-dom'

const App = () => {

    return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/product-detail/:id' element={<ProductDetail/>} />
      <Route path='/cart' element={<CartPage/>} />
    </Routes>
  )
}

export default App