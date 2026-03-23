import { getProducts, getCategories } from '../services/apiServices.js';

let allProducts = [];
let currentCategory = 'all';
let currentPriceFilter = 'all';

document.addEventListener('DOMContentLoaded', async () => {
    const loader = document.getElementById('loader');
    const productList = document.getElementById('product-list');
    const categoryList = document.getElementById('category-list');
    const productCount = document.getElementById('product-count');

    try {
        // Tải danh mục
        const categories = await getCategories();
        renderCategories(categories, categoryList);

        // Tải tất cả sản phẩm
        let products = await getProducts();
        
        // Cần đảm bảo products là array hợp lệ
        if (!Array.isArray(products)) {
           products = [];
        }
        allProducts = products;
        
        applyFiltersAndRender(productList, productCount);
    } catch (error) {
        console.error("Lỗi khởi tạo trang sản phẩm:", error);
        productList.innerHTML = `<p style="text-align:center; grid-column: 1 / -1; color: red;">Xin lỗi, không thể tải sản phẩm. Vui lòng kiểm tra lại kết nối.</p>`;
    } finally {
        if(loader) loader.style.display = 'none';
        const sidebarLoader = document.querySelector('#category-list .loader');
        if (sidebarLoader && (!categoryList.children.length || categoryList.children[0] === sidebarLoader.parentElement)) {
            categoryList.innerHTML = `<li><a href="#" data-id="all" style="color: var(--primary-color)">Tất cả (0)</a></li>`;
        }
    }

    // Xử lý sự kiện Lọc danh mục
    categoryList.addEventListener('click', (e) => {
        if (e.target.tagName === 'A' || e.target.closest('a')) {
            e.preventDefault();
            const link = e.target.tagName === 'A' ? e.target : e.target.closest('a');
            
            // Xóa trạng thái active của danh mục cũ
            document.querySelectorAll('.category-list a').forEach(el => el.style.color = 'var(--text-color)');
            link.style.color = 'var(--primary-color)';

            currentCategory = link.dataset.id;
            applyFiltersAndRender(productList, productCount);
        }
    });

    // Xử lý sự kiện Sắp xếp
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            applyFiltersAndRender(productList, productCount);
        });
    }

    // Lọc theo khoảng giá
    const priceRadios = document.querySelectorAll('input[name="price"]');
    priceRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentPriceFilter = e.target.value;
            applyFiltersAndRender(productList, productCount);
        });
    });
});

function renderCategories(categories, container) {
    if (!categories || categories.length === 0) {
        container.innerHTML = `<li><a href="#" data-id="all" style="color: var(--primary-color)">Tất cả sản phẩm</a></li>`;
        return;
    }

    let html = `<li><a href="#" data-id="all" style="color: var(--primary-color)">Tất cả sản phẩm</a></li>`;
    html += categories.map(cat => {
        return `<li><a href="#" data-id="${cat.id}">${cat.name}</a></li>`;
    }).join('');

    container.innerHTML = html;
}

function applyFiltersAndRender(container, countElem) {
    let filtered = [...allProducts];

    // Lọc danh mục
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category_id == currentCategory);
    }

    // Lọc khoảng giá
    if (currentPriceFilter !== 'all') {
        filtered = filtered.filter(p => {
             const price = p.pricesale || p.price || 0;
             if (currentPriceFilter === 'under5') return price < 5000000;
             if (currentPriceFilter === '5to15') return price >= 5000000 && price <= 15000000;
             if (currentPriceFilter === 'over15') return price > 15000000;
             return true;
        });
    }

    // Sắp xếp
    const sortVal = document.getElementById('sort-select') ? document.getElementById('sort-select').value : 'newest';
    if(sortVal === 'price-asc') {
        filtered.sort((a,b) => (a.pricesale || a.price || 0) - (b.pricesale || b.price || 0));
    } else if (sortVal === 'price-desc') {
        filtered.sort((a,b) => (b.pricesale || b.price || 0) - (a.pricesale || a.price || 0));
    } else {
        // newest - mặc định nếu có id thì id giảm dần, hoặc ngày
        filtered.sort((a,b) => (b.id || 0) - (a.id || 0));
    }

    // Render HTML
    if (countElem) countElem.textContent = filtered.length;
    renderProducts(filtered, container);
}

function renderProducts(products, container) {
    if (!products || products.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; background: var(--card-bg); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);">
                <i class="fa-solid fa-box-open" style="font-size: 3rem; color: var(--border-color); margin-bottom: 15px;"></i>
                <h3 style="color: var(--text-color); margin-bottom: 10px;">Không tìm thấy sản phẩm nào!</h3>
                <p style="color: var(--text-muted);">Vui lòng thử bộ lọc khác.</p>
            </div>
        `;
        return;
    }

    const html = products.map(product => {
        let imageUrl = product.image || 'https://via.placeholder.com/300x250?text=S%E1%BA%A3n+Ph%E1%BA%A9m';
        if (imageUrl && !imageUrl.startsWith('http')) {
             imageUrl = `http://localhost:5000/uploads/images/product/${imageUrl}`;
        }
        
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
                <img src="${imageUrl}" alt="${product.name || 'Sản phẩm'}" class="product-image" onerror="this.src='https://via.placeholder.com/300x250?text=Image+Not+Found'">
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
