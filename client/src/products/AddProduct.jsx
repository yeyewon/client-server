import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import api from '../api/api';

const AddProduct = () => {

    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    });
    
    const {productName, price} = formData;

    const navigate = useNavigate(); // 페이지 이동을 위한 navigate 함수

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    // 폼 제출 처리 함수
    const handleSubmit = (e) => {
        e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지
        // API 호출하여 상품 등록
        api.post('/products', {
            productName,
            price
        })
        .then(response => {
            console.log('상품 등록 성공:', response.data);
            // 등록 성공 시 처리 (예: 메시지 표시, 페이지 이동)
            navigate('/products'); // 상품 목록 페이지로 이동
        })
        .catch(error => {
            console.error('상품 등록 실패:', error);
            // 등록 실패 시 처리 (예: 에러 메시지 표시)
        });
    };

    return (
        <div className="add-product">
            <h2>상품 등록</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="productName">상품명:</label>
                    <input 
                        type="text" 
                        name="productName" 
                        value={productName}
                        onChange={handleInputChange}
                    />
                </div>
                <div>
                    <label htmlFor="price">가격:</label>
                    <input 
                        type="number" 
                        name="price" 
                        value={price}
                        onChange={handleInputChange}
                    />
                </div>
                <button type="submit">등록</button>
            </form>
        </div>
    )
}

export default AddProduct;