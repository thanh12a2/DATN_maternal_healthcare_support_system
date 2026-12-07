> Tài liệu trước khi gộp, giữ để đối chiếu lịch sử. Mã UC trong tệp này thuộc phiên bản cũ.

# Đối chiếu UC-10 – Thu tiền mặt

Nhánh `mvp`, commit `2144b7a`. Bảng giới hạn tác nhân ở lễ tân và đường thao tác trên bàn tiếp đón.

- [Thông tin và nút thu tiền mặt](../../../../../../../frontend/src/modules/receptionist/components/InvoiceSection.tsx#L25), [xử lý thu tiền](../../../../../../../frontend/src/modules/receptionist/pages/ReceptionistWorkspacePage.tsx#L676), [request thanh toán](../../../../../../../frontend/src/services/receptionDesk.ts#L978).
- [Nút thu tiền và check-in, thu tiền phát sinh](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L1860) · [nhánh thu tiền và tiếp nhận](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L285) · [hàm thu tiền phát sinh](../../../../../../../frontend/src/modules/receptionist/components/PatientCard.tsx#L384).
- [Billing controller](../../../../../../../services/apps/billing-service/src/billing/billing.controller.ts#L119) · [ghi nhận thanh toán](../../../../../../../services/apps/billing-service/src/billing/billing.service.ts#L172). Backend yêu cầu hóa đơn `OPEN`, phiên bản khớp, không có giao dịch VNPAY đang hoạt động và số tiền bằng tổng. Phương thức `CASH` tạo thanh toán `VERIFIED` và hóa đơn `PAID`.
- Cần phân biệt: biểu mẫu phí phát sinh có lựa chọn chuyển khoản nhưng `handleConfirmSuppPayment` hiện gọi `collectCash` bất kể lựa chọn. Không diễn giải nhánh đó là ghi nhận chuyển khoản trong bảng.

## Kiểm thử

Chưa kiểm thử thu tiền mặt đầu cuối trên trình duyệt với dữ liệu thử riêng. Không có chứng cứ khoản tiền và trạng thái hóa đơn sau thao tác. Chi tiết môi trường trong báo cáo kiểm thử chung.

[Báo cáo kiểm thử chung](../../BAO-CAO-KIEM-THU.md)
