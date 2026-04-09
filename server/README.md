## 웹 서버 만들기
### server
- 비동기 처리: cors (npm i cors)
app.use(cors({
    origin: 'http://localhost:5173', // 허용할 출처(도메인) 설정
})); // CORS 미들웨어 사용

### client
- 비동기처리: axios (npm i axios)
// baseURL 설정: API 서버의 기본 url 지정
const api = axios.create({
    baseURL: 'http://localhost:8000'
});
- 시간 포맷 변경: dayjs
npm i dayjs