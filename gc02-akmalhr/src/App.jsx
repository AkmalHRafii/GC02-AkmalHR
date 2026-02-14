import Pubsite from './component/PubSite'
import Login from './component/Login'
import { BrowserRouter, Routes, Route } from "react-router";
import BaseLayout from './component/BaseLayout';
import Product from './component/ProductList';
import AddProduct from './component/AddProduct';
import Detail from './component/PubDetail';
import EditProduct from './component/EditProduct';
import AddStaff from './component/addStaff';
import Category from './component/CategoryList';
import ProductImage from './component/UploadImage';


function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route element={<BaseLayout />} />
            <Route path='/' element={<Pubsite />} />
            <Route path='/:id' element={<Detail />} />
            <Route path='/product' element={<Product />} />
            <Route path='/category' element={<Category />} />
            <Route path='/product/add' element={<AddProduct />} />
            <Route path='/product/edit/:id' element={<EditProduct />} />
            <Route path='/product/:id/upload' element={<ProductImage />} />
            <Route path='/user/add' element={<AddStaff />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
