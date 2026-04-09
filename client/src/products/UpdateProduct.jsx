import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from '../api/api';


const UpdateProduct = () => {

    const { id } = useParams() // URL에서 상품 ID 추출
    const navigate = useNavigate();
    const [formdata, setFormdata] = useState({
        productName: '',
        price: ''
    });

    const {productName, price} = formdata;

    useEffect(() => {
        // API 호출하여 상품 정보 가져오기
        api.get(`/products/${id}`)  
            .then(response => setFormdata({
                productName: response.data.product_name,
                price: response.data.price
            }))
            .catch(error => console.error('Error fetching product info:', error));
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormdata((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지
        // API 호출하여 상품 수정
        api.put(`/products/${id}`, {
            productName,        
            price
        })
        .then(response => {
            console.log('상품 수정 성공:', response.data);      
            navigate('/products'); // 수정 후 상품 목록 페이지로 이동
        })
        .catch(error => {
            console.error('상품 수정 실패:', error);
        });
    };

    return (
        <div className="">   
            <h2>상품 수정</h2>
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
                <button type="submit">수정</button>
            </form>
        </div>
    )
}   

export default UpdateProduct;