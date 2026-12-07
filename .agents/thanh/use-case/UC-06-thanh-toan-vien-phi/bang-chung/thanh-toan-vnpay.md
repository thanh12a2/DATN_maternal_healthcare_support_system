> Tài liệu trước khi gộp, giữ để đối chiếu lịch sử. Mã UC trong tệp này thuộc phiên bản cũ.

# Đối chiếu UC-11 – Thanh toán VNPAY

Nhánh `mvp`, commit `2144b7a`. Bảng mô tả thanh toán do lễ tân khởi tạo.

- [Nút thanh toán hóa đơn](../../../../../../../frontend/src/modules/receptionist/components/InvoiceSection.tsx#L160), [khởi tạo và chuyển trang](../../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L688), [lựa chọn VNPAY trong thu tiền/check-in](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L285).
- [Tạo giao dịch](../../../../../../../frontend/src/services/receptionDesk.ts#L1020) · [Trang quay về](../../../../../../../frontend/src/modules/receptionist/pages/VnpayReturnPage.tsx#L13) · [kiểm tra hóa đơn và check-in sau khi quay về](../../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L548).
- [Billing callback](../../../../../../../services/apps/billing-service/src/billing/vnpay-ipn.service.ts#L25) kiểm chữ ký, mã đơn vị, số tiền và trạng thái hóa đơn; trạng thái xung đột có thể là `RECONCILIATION_REQUIRED`. Trang quay về không tự chứng minh hóa đơn đã thanh toán.
- [Hình tuần tự cũ](../../../../output/sequence/4-5-11-thanh-toan-vnpay.svg) và [hình đối soát](../../../../output/sequence/4-5-11-thanh-toan-vnpay--doi-soat-ipn.svg) chưa được cập nhật trong lần này.

## Kiểm thử

Chưa thực hiện giao dịch VNPAY sandbox, callback có chữ ký hợp lệ hoặc kiểm tra kết quả trên trình duyệt. Cấu hình mặc định của dự án để trống mã và khóa VNPAY; tình trạng cấu hình thực tế chưa được xác nhận. Không có bằng chứng giao dịch thành công. Chi tiết môi trường trong báo cáo kiểm thử chung.

[Báo cáo kiểm thử chung](../../BAO-CAO-KIEM-THU.md)
