import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h2>Trang không tồn tại!</h2>
      <p>Rất tiếc, chúng tôi không tìm thấy nội dung bạn yêu cầu.</p>
      <Link href="/">Quay lại trang chủ</Link>
    </div>
  )
}