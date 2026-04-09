import { use, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import dayjs from 'dayjs';

const ProductList = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        // API 호출하여 상품 데이터 가져오기    
        api.get('/products')
            .then(response => setProducts(response.data))
            .catch(error => console.error('Error fetching products:', error));                  
    }, []);

    return (
        <div className="product-list">
            <h2>상품 목록</h2>
            <table>
                <thead>
                    <tr>
                        <th>번호</th>   
                        <th>상품명</th>
                        <th>가격</th>
                        <th>등록일</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>   
                            <td>
                                <Link to={`/products/${product.id}`}>
                                    {product.product_name}
                                </Link>
                            </td>
                            <td>{product.price}</td>
                            <td>{dayjs(product.created_at).format('YYYY-MM-DD HH:mm:ss')}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProductList;