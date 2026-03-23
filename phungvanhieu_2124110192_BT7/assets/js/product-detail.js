import { getProductById } from '../services/apiServices.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Lấy ID từ URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    const loader = document.getElementById('loader');
    const content = document.getElementById('detail-content');

    if (!productId) {
        loader.style.display = 'none';
        content.innerHTML = `
            <div style="text-align:center; padding: 50px; width: 100%;">
                <h2 style="color:var(--secondary-color); font-size: 2rem;">Thất bại</h2>
                <p>Không tìm thấy mã sản phẩm trong đường dẫn bài viết.</p>
                <a href="product.html" class="btn btn-primary mt-4">Quay về Sản phẩm</a>
            </div>`;
        content.style.display = 'block';
        return;
    }

    try {
        const product = await getProductById(productId);
        
        if (!product) {
            loader.style.display = 'none';
            content.innerHTML = `
                <div style="text-align:center; padding: 50px; width: 100%;">
                    <h2 style="color:var(--text-color); font-size: 2rem;">Không thấy sản phẩm</h2>
                    <p>Sản phẩm này có thể không tồn tại hoặc đã bị xóa.</p>
                    <a href="product.html" class="btn btn-primary mt-4">Quay về Sản phẩm</a>
                </div>`;
            content.style.display = 'block';
            return;
        }

        // Cập nhật thông tin UI
        document.title = `${product.name} - ShopNexus`;
        document.getElementById('breadcrumb-title').textContent = product.name;
        document.getElementById('detail-title').textContent = product.name;
        document.getElementById('detail-category').textContent = product.category_name || 'Sản phẩm chung';
        document.getElementById('detail-description').innerHTML = product.detail || product.description || 'Sản phẩm này chưa có mô tả chi tiết.';
        document.getElementById('detail-stock').textContent = product.qty || Math.floor(Math.random() * 50) + 10;

        // Xử lý hình ảnh
        let imageUrl = product.image || 'https://via.placeholder.com/600x600?text=S%E1%BA%A3n+Ph%E1%BA%A9m';
        if (imageUrl && !imageUrl.startsWith('http')) {
             imageUrl = `http://localhost:5000/uploads/images/product/${imageUrl}`;
        }
        document.getElementById('detail-image').src = imageUrl;

        // Xử lý giá tiền (Có giá khuyến mãi / Không)
        const price = product.price ? parseInt(product.price) : 0;
        const pricesale = product.pricesale ? parseInt(product.pricesale) : price;
        
        if (pricesale < price && pricesale > 0) {
            document.getElementById('detail-price').textContent = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(pricesale);
            document.getElementById('detail-old-price').textContent = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
        } else if (price > 0) {
            document.getElementById('detail-price').textContent = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
            document.getElementById('detail-old-price').style.display = 'none';
        } else {
            document.getElementById('detail-price').textContent = 'Liên hệ';
            document.getElementById('detail-old-price').style.display = 'none';
        }

        // Tắt loader, Hiện giao diện
        loader.style.display = 'none';
        content.style.display = 'flex';

        // Gắn chức năng nút Tăng/Giảm biến số lượng
        const qtyInput = document.getElementById('qty-input');
        document.getElementById('btn-minus').addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val > 1) qtyInput.value = val - 1;
        });
        document.getElementById('btn-plus').addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            const max = parseInt(document.getElementById('detail-stock').textContent);
            if (val < max) {
                 qtyInput.value = val + 1;
            } else {
                 alert('Đã đạt số lượng tối đa trong kho!');
            }
        });

    } catch (e) {
        console.error("Lỗi getProductById trong chi tiết:", e);
        loader.style.display = 'none';
        content.innerHTML = `<h2 style="color:red; text-align:center;">Đã xảy ra lỗi khi tải dữ liệu sản phẩm.</h2>`;
        content.style.display = 'block';
    }
});
