> Tài liệu trước khi gộp, giữ để đối chiếu lịch sử. Mã UC trong tệp này thuộc phiên bản cũ.

# Đối chiếu UC-56 – Ghi nhận chuyển khoản thủ công

Nhánh `mvp`, commit `2144b7a`. UC-56 là mã tạm mới tiếp theo UC-55.

- [Nút thu tiền và check-in](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L1890), [lựa chọn và mã giao dịch](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L2226), [xử lý và thông báo chờ xác minh](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L285).
- [Ghi nhận chuyển khoản](../../../../../../../frontend/src/services/receptionDesk.ts#L982) kiểm tra mã sau khi trim có ít nhất ba ký tự, dùng phương thức `MANUAL_BANK_TRANSFER`, số dư và phiên bản hóa đơn, gọi `POST /api/billing/invoices/:id/payments`. Nếu thiếu hóa đơn, hàm có thể khởi tạo tiếp nhận để lấy hóa đơn trước.
- [Billing xử lý](../../../../../../../services/apps/billing-service/src/billing/billing.service.ts#L172) đặt giao dịch `RECORDED`, hóa đơn `PAYMENT_PENDING_VERIFICATION`; chưa đánh dấu đã thanh toán.
- [Kiểm tra frontend](../../../../../../../frontend/src/services/receptionDesk.payment.test.ts) dùng request giả lập để kiểm tra method, số tiền, mã tham chiếu và phiên bản được gửi.

## Kiểm thử

Vitest hỗ trợ đã chạy thành công nhưng dùng request giả lập. Chưa chạy giao dịch chuyển khoản qua trình duyệt với dữ liệu thử riêng hoặc xác nhận trạng thái trên backend thực. Chi tiết môi trường trong báo cáo kiểm thử chung.

[Báo cáo kiểm thử chung](../../BAO-CAO-KIEM-THU.md)
