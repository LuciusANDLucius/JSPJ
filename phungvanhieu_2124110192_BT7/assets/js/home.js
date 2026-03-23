import { getProducts, getBanners } from '../services/apiServices.js';

document.addEventListener('DOMContentLoaded', async () => {
    const loader = document.getElementById('loader');
    const productList = document.getElementById('product-list');

    try {
        // Tải 8 sản phẩm nổi bật
        const products = await getProducts(8);
        renderProducts(products, productList);
    } catch (error) {
        console.error("Lỗi khởi tạo trang chủ:", error);
        productList.innerHTML = `<p style="text-align:center; grid-column: 1 / -1; color: red;">Không thể tải sản phẩm. Vui lòng thử lại sau.</p>`;
    } finally {
        if(loader) loader.style.display = 'none';
    }

    // Tải banner (tuỳ chọn)
    try {
        const banners = await getBanners();
        if(banners && banners.length > 0) {
            const heroTitle = document.getElementById('hero-title');
            const heroDesc = document.getElementById('hero-desc');
            const heroSection = document.getElementById('hero-section');
            
            // Lấy banner đầu tiên có status = 1 (active)
            const activeBanner = banners.find(b => b.status === 1) || banners[0];
            
            if(activeBanner) {
                heroTitle.textContent = activeBanner.name || 'Khám phá bộ sưu tập mới nhất';
                heroDesc.textContent = activeBanner.description || 'Sản phẩm chất lượng cao với giá tốt nhất thị trường.';
                if(activeBanner.image) {
                     // Nếu API có ảnh banner, sử dụng background image
                     let imageUrl = activeBanner.image;
                     if(!imageUrl.startsWith('http')) {
                         imageUrl = `http://localhost:5000/uploads/images/banner/${imageUrl}`;
                     }
                     heroSection.style.background = `linear-gradient(rgba(67, 97, 238, 0.8), rgba(63, 55, 201, 0.8)), url('${imageUrl}') center/cover`;
                }
            }
        }
    } catch (e) {
        console.log("Không thể tải banner:", e);
    }
});

function renderProducts(products, container) {
    if (!products || products.length === 0) {
        container.innerHTML = `<p style="text-align:center; grid-column: 1 / -1;">Chưa có sản phẩm nào.</p>`;
        return;
    }

    const html = products.map(product => {
        // Lấy đường dẫn ảnh, xử lý url nội bộ
        let imageUrl = product.image || 'https://via.placeholder.com/300x250?text=S%E1%BA%A3n+Ph%E1%BA%A9m';
        if (imageUrl && !imageUrl.startsWith('http')) {
            imageUrl = `http://localhost:5000/uploads/images/product/${imageUrl}`;
        }
        
        // Format tiền tệ
        const price = product.price ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price) : 'Liên hệ';
        const salePrice = product.pricesale ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.pricesale) : price;
        
        let badge = '';
        if (product.pricesale && product.pricesale < product.price) {
             badge = `<span class="badge">Sale</span>`;
        } else if (product.status === 2 || product.type === 'new') {
             badge = `<span class="badge" style="background:var(--primary-color)">Mới</span>`;
        }

        return `
            <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'" style="cursor: pointer;">
                ${badge}
                <img src="${imageUrl}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x250?text=Image+Not+Found'">
                <div class="product-info">
                    <div class="product-category">${product.category_name || 'Danh mục chung'}</div>
                    <div class="product-title">${product.name}</div>
                    <div class="product-price">${salePrice}</div>
                    <button class="btn btn-primary"><i class="fa-solid fa-cart-plus"></i> Thêm vào giỏ</button>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = html;
}
