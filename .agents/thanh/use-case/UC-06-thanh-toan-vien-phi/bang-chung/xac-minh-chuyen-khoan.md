> Tài liệu trước khi gộp, giữ để đối chiếu lịch sử. Mã UC trong tệp này thuộc phiên bản cũ.

# Đối chiếu UC-57 – Xác minh hoặc từ chối chuyển khoản

Nhánh `mvp`, commit `2144b7a`. UC-57 là mã tạm mới. Bảng tập trung giao diện lễ tân phụ trách case, trong khi backend có quy tắc vai trò rộng hơn.

- [Mở case đang phụ trách](../../../../../../../frontend/src/modules/receptionist/components/ReceptionCaseWork.tsx#L20) · [thông tin và thao tác xác minh/từ chối](../../../../../../../frontend/src/modules/receptionist/components/WorkTransferActions.tsx#L10). Frontend yêu cầu case thuộc người dùng, giao dịch `RECORDED`, hóa đơn `PAYMENT_PENDING_VERIFICATION` và phương thức chuyển khoản thủ công.
- [Kiểm tra và cập nhật thanh toán](../../../../../../../services/apps/billing-service/src/billing/billing.service.ts#L390). Xác nhận chuyển payment `VERIFIED`, invoice `PAID`; từ chối chuyển `REJECTED`, invoice `OUTSTANDING`. [Controller](../../../../../../../services/apps/billing-service/src/billing/billing.controller.ts#L138) kiểm tra quyền sử dụng hóa đơn/case.
- Sau khi xác minh, `WorkTransferActions` thử gọi `admitReceptionCase`. Nếu bước này thất bại, giao diện cảnh báo đã xác nhận chuyển khoản và cần kiểm tra check-in. Nhánh từ chối không tự tiếp nhận.
- [Phân quyền danh sách công việc](../../../../../../../services/apps/receptionist-service/src/admission/reception-work.controller.ts#L9) gồm `RECEPTIONIST` và `ADMIN`; [backend billing](../../../../../../../services/apps/billing-service/src/billing/billing.service.ts#L29) có danh sách nhân viên rộng hơn, cùng kiểm tra truy cập hóa đơn.

## Kiểm thử

Chưa chạy hai nhánh xác nhận/từ chối trên trình duyệt với giao dịch giả lập hoặc xác nhận trạng thái sau thao tác. Chi tiết môi trường trong báo cáo kiểm thử chung.

[Báo cáo kiểm thử chung](../../BAO-CAO-KIEM-THU.md)
