
(function() {
  const headingEl = document.getElementById('heading');
  const cardContainer = document.getElementById('card');

  // helper to safely get rating
  function getRating(product) {
    if (product.rating && typeof product.rating === 'object') {
      return {
        rate: product.rating.rate ?? '—',
        count: product.rating.count ?? 0
      };
    }
    return { rate: '—', count: 0 };
  }

  fetch('https://fakestoreapi.com/products')
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return res.json();
    })
    .then(products => {
      
      if (products.length) {
        const firstCategory = products[0].category || 'products';
        headingEl.innerHTML = `
          <h1 class="text-center my-4">
            <i class="fas fa-tag me-2" style="color: #f7c948;"></i>
            ${firstCategory.toUpperCase()}
            <span style="font-size: 1rem; font-weight: 400; color: #6c757d; margin-left: 8px;">
              <i class="fas fa-arrow-right"></i> ${products.length} items
            </span>
          </h1>
        `;
      } else {
        headingEl.innerHTML = `<h1 class="text-center my-4 text-muted">No products found</h1>`;
      }

      cardContainer.innerHTML = ''; 

      products.forEach(product => {
        const { rate, count } = getRating(product);
        const category = product.category || 'general';
        const price = product.price !== undefined ? product.price.toFixed(2) : '0.00';

        // build card HTML
        const cardHtml = `
          <div class="col-12 col-sm-6 col-md-4 col-lg-3 d-flex align-items-stretch">
            <div class="card product-card w-100">
              <img src="${product.image}" class="card-img-top" alt="${product.title}" loading="lazy" />
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-1">
                  <span class="category-badge"><i class="fas fa-tag me-1"></i>${category}</span>
                  <span class="text-warning"><i class="fas fa-star"></i> ${rate}</span>
                </div>
                <h6 class="card-title">${product.title}</h6>
                <div class="mt-auto">
                  <p class="text-secondary small mb-1"><i class="fas fa-shopping-bag me-1"></i> ${count} sold</p>
                  <p class="text-success fw-bold fs-5">$${price}</p>
                  <button class="btn btn-primary w-100 add-to-cart-btn" data-id="${product.id}">
                    <i class="fas fa-cart-plus me-2"></i>Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
        cardContainer.innerHTML += cardHtml;
      });


      document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          const originalHtml = this.innerHTML;
          this.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
          this.classList.remove('btn-primary');
          this.classList.add('btn-success');
          setTimeout(() => {
            this.innerHTML = originalHtml;
            this.classList.remove('btn-success');
            this.classList.add('btn-primary');
          }, 1200);
        });
      });
    })
    .catch(error => {
      console.warn('Fetch error:', error);
      cardContainer.innerHTML = `
        <div class="col-12 text-center text-danger">
          <i class="fas fa-exclamation-triangle fa-2x"></i>
          <p class="mt-2">Could not load products. Please try again later.</p>
        </div>
      `;
      headingEl.innerHTML = `<h1 class="text-center my-4 text-danger">⚠️ Something went wrong</h1>`;
    });
})();