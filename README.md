# Website CEO TerraNova

Website cá nhân cao cấp cho Nguyễn Mạnh Hưng - CEO TerraNova, xây dựng bằng Next.js, TypeScript, Tailwind CSS, Framer Motion, React Hook Form và Zod.

## Tính năng chính

- Trang Home với hero editorial, trust indicators, form thu lead nhanh và CTA chuyển đổi.
- Trang About CEO, Immigration Advisory, Investment Immigration, Success Stories, Insights/Blog và Contact.
- Component hóa rõ ràng: Header, Footer, CTASection, LeadForm, ServiceCard, BlogCard, CaseStudyCard.
- Form có validation bằng Zod và mock submit hiển thị thông báo thành công.
- SEO metadata đầy đủ: title, description, Open Graph, canonical.
- Cấu hình sẵn để deploy lên Netlify.

## Cài đặt

```bash
npm install
```

## Chạy local

```bash
npm run dev
```

Mở trình duyệt tại:

```text
http://localhost:3000
```

## Build production

```bash
npm run build
```

## Deploy Netlify

1. Đẩy source code lên GitHub/GitLab/Bitbucket.
2. Tạo site mới trên Netlify và kết nối repository.
3. Netlify sẽ dùng cấu hình trong `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Plugin: `@netlify/plugin-nextjs`
4. Deploy.

## Ghi chú nội dung

Website dùng dữ liệu form giả lập, chưa kết nối backend hoặc CRM. Khi cần thu lead thật, có thể tích hợp Netlify Forms, webhook, Google Sheets, HubSpot hoặc API riêng.
