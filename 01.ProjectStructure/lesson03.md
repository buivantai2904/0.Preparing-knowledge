# Lesson 03 -- HTTP REST API & React Native Navigation

## 1. Thông tin tổng quan

**Project xuyên suốt:** Task Management App\
**Backend:** Java 21, Spring Boot\
**Frontend:** React Native, Expo, TypeScript\
**Mục tiêu:** Hiểu cách xây dựng REST API cơ bản với Spring Boot và tổ
chức điều hướng nhiều màn hình trong React Native; biết áp dụng
StyleSheet để xây dựng giao diện nhất quán.

## 2. Backend -- Spring Boot

### 2.1. HTTP Fundamentals

HTTP là giao thức giao tiếp giữa Client và Server.

Một HTTP Request thường gồm: - Method: hành động muốn thực hiện. - URL:
địa chỉ tài nguyên. - Headers: metadata của request. - Body: dữ liệu gửi
lên, nếu có.

Một HTTP Response thường gồm: - Status Code: kết quả xử lý. - Headers:
metadata của response. - Body: dữ liệu trả về, nếu có.

### 2.2. HTTP Methods cơ bản

  Method   Mục đích thường dùng trong REST API
  -------- --------------------------------------
  GET      Đọc tài nguyên
  POST     Tạo tài nguyên
  PUT      Thay thế/cập nhật toàn bộ tài nguyên
  PATCH    Cập nhật một phần tài nguyên
  DELETE   Xóa tài nguyên

### 2.3. HTTP Status Codes cơ bản

  -----------------------------------------------------------------------
  Status                  Ý nghĩa                 Ví dụ
  ----------------------- ----------------------- -----------------------
  200 OK                  Request thành công      Lấy danh sách Task

  201 Created             Tạo tài nguyên thành    Tạo Task mới
                          công                    

  204 No Content          Thành công, không có    Xóa thành công
                          response body           

  400 Bad Request         Request không hợp lệ    Dữ liệu đầu vào sai

  404 Not Found           Không tìm thấy tài      Không có Task với ID
                          nguyên                  yêu cầu

  500 Internal Server     Lỗi phía Server         Lỗi xử lý ngoài dự kiến
  Error                                           
  -----------------------------------------------------------------------

### 2.4. REST API và Controller-Service

REST API tổ chức endpoint quanh tài nguyên và sử dụng HTTP Methods để
thể hiện hành động.

Luồng xử lý cơ bản:

``` text
Client
  |
  | HTTP Request
  v
Controller
  |
  | gọi method
  v
Service
  |
  | kết quả xử lý
  v
Controller
  |
  | HTTP Response
  v
Client
```

**Controller** - Tiếp nhận HTTP Request. - Đọc dữ liệu từ URL, query
parameter hoặc request body. - Gọi Service. - Chuyển kết quả thành HTTP
Response. - Không nên chứa business logic phức tạp.

**Service** - Chứa business logic. - Xử lý dữ liệu theo yêu cầu nghiệp
vụ. - Không phụ thuộc vào chi tiết giao diện hoặc navigation của
Frontend.

### 2.5. Các Annotation quan trọng

  -----------------------------------------------------------------------
  Annotation                          Vai trò
  ----------------------------------- -----------------------------------
  `@RestController`                   Khai báo REST Controller; method
                                      thường trả dữ liệu response trực
                                      tiếp

  `@RequestMapping`                   Khai báo mapping chung cho class
                                      hoặc method

  `@GetMapping`                       Mapping HTTP GET

  `@PostMapping`                      Mapping HTTP POST

  `@PathVariable`                     Lấy giá trị từ path variable

  `@RequestParam`                     Lấy giá trị từ query parameter

  `@RequestBody`                      Đọc dữ liệu request body, thường là
                                      JSON
  -----------------------------------------------------------------------

Ví dụ phân biệt:

``` http
GET /api/tasks/10
```

`10` là path variable, có thể nhận bằng `@PathVariable`.

``` http
GET /api/tasks/filter?status=TODO
```

`status` là query parameter, có thể nhận bằng `@RequestParam`.

POST thường gửi dữ liệu JSON trong request body:

``` http
POST /api/tasks
Content-Type: application/json
```

``` json
{
  "title": "Learn REST API",
  "description": "Practice Spring Boot",
  "status": "TODO",
  "priority": "HIGH"
}
```

### 2.6. Các API đã thực hành

  Endpoint                              Chức năng
  ------------------------------------- ----------------------
  `GET /api/tasks`                      Lấy danh sách Task
  `GET /api/tasks/{id}`                 Lấy Task theo ID
  `POST /api/tasks`                     Tạo Task
  `GET /api/tasks/filter?status=TODO`   Lọc Task theo Status

Trong Lesson 03, dữ liệu được lưu trong bộ nhớ bằng collection
(in-memory), chưa sử dụng Database hoặc Repository.

### 2.7. Kiểm thử bằng Postman

Với mỗi API, cần kiểm tra: 1. HTTP Method và URL. 2. Query Parameter,
Path Variable hoặc JSON Body tương ứng. 3. HTTP Status Code. 4. Response
Body. 5. Trường hợp dữ liệu không tồn tại hoặc không có kết quả.

Ví dụ kiểm thử lọc:

``` http
GET http://localhost:8080/api/tasks/filter?status=TODO
```

Nếu không có Task phù hợp, API có thể trả về HTTP 200 cùng danh sách
rỗng `[]`, vì request lọc vẫn được xử lý thành công.

## 3. Frontend -- React Native Navigation

### 3.1. Navigation là gì?

Navigation quản lý việc chuyển đổi giữa các Screen trong ứng dụng. Nó
giúp ứng dụng quản lý navigation state, lịch sử màn hình và hành vi Back
Navigation thay vì tự điều khiển việc hiển thị từng màn hình thủ công.

**Screen** là một màn hình/giao diện trong ứng dụng.\
**Navigator** quản lý cách các Screen được tổ chức và chuyển đổi.

### 3.2. NavigationContainer và Native Stack

-   `NavigationContainer`: bao bọc navigation tree, cung cấp navigation
    context và quản lý navigation state cấp ứng dụng.
-   `createNativeStackNavigator`: tạo Native Stack Navigator.
-   `Stack.Navigator`: định nghĩa stack và cấu hình navigator.
-   `Stack.Screen`: đăng ký một Screen với navigator.

Ví dụ cấu trúc:

``` tsx
const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

### 3.3. Stack Navigation và Actions

Stack hoạt động theo nguyên tắc Last In, First Out (LIFO).

Các action phổ biến:

  -----------------------------------------------------------------------
  Action                              Ý nghĩa
  ----------------------------------- -----------------------------------
  `navigate()`                        Điều hướng đến một route; hành vi
                                      tái sử dụng route phụ thuộc
                                      navigator

  `push()`                            Đẩy một route instance mới lên
                                      stack

  `goBack()`                          Quay lại màn hình trước

  `popToTop()`                        Quay về màn hình đầu stack
  -----------------------------------------------------------------------

Lưu ý: `Stack.Screen` dùng để đăng ký Screen. `push()` không phải thao
tác đăng ký Screen; nó tạo route instance mới trên stack.

### 3.4. Truyền Params và TypeScript

Định nghĩa danh sách route và params bằng `RootStackParamList`:

``` tsx
export type RootStackParamList = {
  Home: undefined;
  TaskDetail: { taskId: number };
  TaskOverview: undefined;
};
```

-   `Home: undefined`: Screen không yêu cầu params.
-   `TaskDetail: { taskId: number }`: Screen yêu cầu params có `taskId`
    kiểu number.

Điều hướng:

``` tsx
navigation.navigate("TaskDetail", {
  taskId: task.id,
});
```

Đọc params trong Screen đích:

``` tsx
const taskId = route.params.taskId;
```

Nên ưu tiên truyền identifier như `taskId` thay vì truyền toàn bộ object
Task khi Screen đích có thể lấy dữ liệu từ nguồn dữ liệu phù hợp.

### 3.5. Cấu trúc Frontend đã sử dụng

``` text
frontend/
├── App.tsx
├── index.ts
└── src/
    ├── components/
    │   └── TaskCard.tsx
    ├── data/
    │   └── tasks.ts
    ├── navigation/
    │   ├── AppNavigation.tsx
    │   └── types.ts
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── TaskDetailScreen.tsx
    │   └── TaskOverviewScreen.tsx
    ├── styles/
    │   └── theme.ts
    └── types/
        ├── Task.ts
        └── TaskCardProps.ts
```

## 4. React Native StyleSheet

### 4.1. StyleSheet.create()

`StyleSheet.create()` tổ chức các style thành một object có cấu trúc,
giúp style dễ đọc, tái sử dụng và bảo trì.

``` tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F3F4F6",
  },
});
```

### 4.2. Flexbox

  Property           Vai trò
  ------------------ --------------------------------------
  `flexDirection`    Chọn trục chính: `row` hoặc `column`
  `justifyContent`   Căn chỉnh theo main axis
  `alignItems`       Căn chỉnh theo cross axis
  `flex`             Điều khiển khả năng chiếm không gian
  `flexWrap`         Cho phép phần tử xuống dòng khi cần

Trục main/cross phụ thuộc vào `flexDirection`.

### 4.3. Spacing và giao diện

Các thuộc tính thường dùng: - `padding`: khoảng cách bên trong. -
`margin`: khoảng cách bên ngoài. - `gap`: khoảng cách giữa các phần tử
con. - `width`, `height`, `flex`: kích thước và phân bổ không gian. -
`backgroundColor`, `borderColor`, `borderWidth`, `borderRadius`: nền và
đường viền. - `fontSize`, `fontWeight`, `lineHeight`, `color`:
typography.

### 4.4. Design Tokens

Project sử dụng `src/styles/theme.ts` để tập trung các giá trị thiết kế:

``` tsx
export const COLORS = {
  background: "#F3F4F6",
  surface: "#FFFFFF",
  primary: "#2563EB",
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  success: "#16A34A",
  danger: "#DC2626",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const FONT_SIZE = {
  caption: 12,
  body: 14,
  subtitle: 16,
  title: 20,
  heading: 24,
};
```

Sử dụng Design Tokens giúp giao diện nhất quán và giảm việc lặp lại các
giá trị style.

## 5. Kết quả thực hành Lesson 03

### Backend

-   Xây dựng REST API lấy danh sách Task.
-   Xây dựng REST API lấy Task theo ID.
-   Xây dựng REST API tạo Task.
-   Xây dựng API lọc Task theo Status bằng `@RequestParam`.
-   Phân tách trách nhiệm Controller và Service.
-   Kiểm thử API bằng Postman.
-   Sử dụng in-memory data, chưa tích hợp Database.

### Frontend

-   Cấu hình React Navigation với NavigationContainer và Native Stack.
-   Điều hướng giữa Home, Task Overview và Task Detail.
-   Truyền `taskId` qua navigation params.
-   Tạo reusable `TaskCard`.
-   Tạo Task Overview và tính thống kê từ dữ liệu bằng `reduce()`.
-   Tổ chức style với `StyleSheet.create()` và Design Tokens.

## 6. Kiểm tra và Best Practices

### Kiểm tra TypeScript

``` bash
npx tsc --noEmit
```

Lệnh này kiểm tra TypeScript mà không tạo output JavaScript.

### Chạy Expo

``` bash
npx expo start
```

### Best Practices rút ra

1.  Controller tiếp nhận request và điều phối; Service xử lý business
    logic.
2.  Dùng đúng HTTP Method và Status Code theo mục đích API.
3.  Phân biệt Path Variable, Query Parameter và Request Body.
4.  Không đặt business logic trong Controller hoặc UI Component.
5.  Định nghĩa route params bằng TypeScript để hạn chế truyền sai dữ
    liệu.
6.  Ưu tiên truyền identifier qua Navigation Params thay vì object lớn.
7.  Tách reusable Component và Design Tokens.
8.  Giữ style nhất quán, tránh hard-code cùng một giá trị ở nhiều nơi.
9.  Kiểm thử cả response thành công và tình huống không tìm thấy dữ
    liệu.

## 7. Phạm vi chưa học trong Lesson 03

Các nội dung sau được để dành cho Lesson tiếp theo: - PostgreSQL và
Database Connection. - JPA/Hibernate, Entity Mapping và Spring Data JPA
Repository. - DTO và Request Validation chuyên sâu. - `useState` và
State Management. - Form Handling. - CRUD Screens. - API Integration
giữa React Native và Spring Boot.

## 8. Trạng thái nghiệm thu

  Giai đoạn                   Trạng thái
  --------------------------- -----------------------------------------------
  I. Theory                   Completed
  II\. Guided Practice        Completed
  III\. StyleSheet Practice   Completed
  IV\. Independent Practice   Completed
  V. Code Review              Passed -- 9.2/10
  VI\. Knowledge Check        Chưa có kết quả nộp bài trong cuộc trò chuyện

**Kết luận:** Các phần thực hành và Code Review của Lesson 03 đã đạt.
Theo tiêu chí hoàn thành khóa học đã thống nhất, Lesson 03 chỉ được đánh
dấu **Completed chính thức** sau khi Knowledge Check đạt yêu cầu (tối
thiểu 8/10). Vì vậy, trạng thái hiện tại là **Pending Knowledge Check**,
không phải đã nghiệm thu toàn bộ Lesson.
