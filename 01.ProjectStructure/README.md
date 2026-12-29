# Lesson 01
# BACKEND

## các thành phần chính và chức năng của chúng

**- Controller**: Tiếp nhận HTTP Request trả về HTTP Response
**- Service**: Sử lý logic nghiệp vụ
**- Repository**: giao tiếp với database
**- Entity**: Ánh xạ dữ liệu trong database
**- Dto**: Định nghĩa dữ liệu giữa client và server
**- Exception**: Định nghĩ lỗi
**- Config**: Chứa các cấu hình của ứng dụng

### _Chú ý_

- Controller không nên chứa Business Logic.
- Service không nên phụ thuộc trực tiếp vào HTTP Request.
- Repository chỉ tập trung vào Data Access.
- DTO không phải Entity.

## Luồng xử lý

```mermaid
flowchart TD
    A["React Native<br/>Gửi HTTP Request"]
    B["TaskController<br/>Nhận Request"]
    C["TaskService<br/>Xử lý nghiệp vụ"]
    D["TaskRepository<br/>Truy vấn dữ liệu"]
    E[("Database<br/>Lưu trữ dữ liệu")]

    A --> B
    B --> C
    C --> D
    D --> E

    E -.-> D
    D -.-> C
    C -.-> B
    B -.-> A
```
# Frontend

## các thành phần chính và chức năng của chúng

**- Assets**: Hình ảnh, fonts, tài nguyên
**- Components**: 	UI Components tái sử dụng
**- Screens**: Các màn hình của ứng dụng
**- Services**: Gọi API và xử lý giao tiếp
**- Hooks**: Custom React Hooks
**- Types**: TypeScript Interfaces / Types
**- Constants**: Các giá trị cố định
**- Utils**: Helper Functions

# Lesson02
# Backend
## Những kiến thức cần nắm chắc:
- IoC: Nguyên lý chuyển quyền kiểm soát ra bên ngoài class.
- Spring IoC Container: Thành phần quản lý Bean và Dependency.
- Spring Bean: Object được Spring quản lý.
- DI: Kỹ thuật cung cấp Dependency từ bên ngoài.
- Constructor Injection: Inject Dependency thông qua constructor.
- @Service: Đánh dấu Service Layer.
- @Component: Đánh dấu component để Spring quản lý.
