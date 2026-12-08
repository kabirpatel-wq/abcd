document.addEventListener('DOMContentLoaded', () => {
  // Toast container
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.position = 'fixed';
    toastContainer.style.top = '1rem';
    toastContainer.style.right = '1rem';
    toastContainer.style.zIndex = '1000';
    document.body.appendChild(toastContainer);
  }

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.minWidth = '200px';
    toast.style.marginBottom = '0.5rem';
    toast.style.padding = '0.75rem 1rem';
    toast.style.borderRadius = '0.375rem';
    toast.style.color = '#fff';
    toast.style.backgroundColor = type === 'success' ? '#48bb78' : '#f56565';
    toast.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // Category filter tabs
  const tabButtons = document.querySelectorAll('[data-category]');
  const cards = document.querySelectorAll('.product-card');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      cards.forEach(card => {
        const cardCat = card.dataset.category;
        if (category === 'all' || cardCat === category) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Live search
  const searchInput = document.querySelector('input[type="search"]');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.toLowerCase();
      cards.forEach(card => {
        const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const desc = card.querySelector('.card-description')?.textContent.toLowerCase() || '';
        if (title.includes(term) || desc.includes(term)) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Modal / drawer
  const modal = document.querySelector('.modal');
  const modalContent = modal?.querySelector('.modal-content');
  const closeModalBtn = modal?.querySelector('.close-modal');

  function openModal() {
    if (modal) modal.classList.add('active');
  }
  function closeModal() {
    if (modal) modal.classList.remove('active');
  }

  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target === modalContent) return;
      closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });
  }

  const modalOpenButtons = document.querySelectorAll('[data-action="view-details"], [data-action="quick-view"], #cart-button, [data-action="add-to-cart"]');
  modalOpenButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      openModal();
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  // Action feedback
  const ctaButtons = document.querySelectorAll('button');
  ctaButtons.forEach(btn => {
    const text = btn.textContent.trim().toLowerCase();
    if (text.includes('order now') || text.includes('add to cart') || text.includes('subscribe')) {
      btn.addEventListener('click', () => {
        showToast('Action completed', 'success');
      });
    }
  });

  // Mobile navigation toggle
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('hidden');
    });
  }
});