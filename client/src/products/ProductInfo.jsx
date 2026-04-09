import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../api/api';

const ProductInfo = () => {

   const { id } = useParams(); // URL에서 상품 ID 추출
   const [product, setProduct] = useState(null); // 상품 정보 상태
   const navigate = useNavigate(); // 페이지 이동을 위한 navigate 함수

    useEffect(() => {
        // API 호출하여 상품 정보 가져오기
        api.get(`/products/${id}`)
            .then(response => setProduct(response.data))
            .catch(error => console.error('Error fetching product info:', error));
    }, [id]);
    
    return (
        <div>   
            <h2>상품 상세 정보</h2>
            {product ? (
                <div>
                    <p>상품명: {product.product_name}</p>       
                    <p>가격: {product.price}</p>
                    <p>등록일: {product.created_at}</p>
                </div>  
            ) : (   
                <p>상품 정보를 불러오는 중입니다...</p>
            )}

            <div>
                <button onClick={() => navigate('/products')}>목록</button>
                <button onClick={() => {
                    if(window.confirm('상품을 삭제하시겠습니까?')) {
                        api.delete(`/products/${id}`)
                            .then(response => {
                                console.log('상품 삭제 성공:', response.data);
                                navigate('/products'); // 삭제 후 상품 목록 페이지로 이동
                            })
                            .catch(error => console.error('상품 삭제 실패:', error));
                    }
                }}>삭제</button>
                <button onClick={() => navigate(`/products/update/${id}`)}>수정</button>
            </div>
        </div>
    )
}

export default ProductInfo;