document.addEventListener('DOMContentLoaded', () => { 

  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const heroButtons = document.querySelectorAll('.hero-buttons button, .hero-buttons .btn');
  heroButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.05)';
    });
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'scale(1)';
    });
  });

  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('selected-card');
    });
  });

  const tipsCards = document.querySelectorAll('.tips-card');
  tipsCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-12px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0px)';
    });
  });

  const navbar = document.querySelector('nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.15)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    });
  }

  const dashboardReportForm = document.getElementById('dashboardReportForm');
  const reportListContainer = document.getElementById('report-list-container');
  const noReportText = document.getElementById('no-report-text');
  const successAlert = document.getElementById('report-success-alert');
  const btnClearAll = document.getElementById('btnClearHistory'); 

  if (reportListContainer) {
    const loadReports = () => {
      const storedReports = localStorage.getItem('safeherReports');
      reportListContainer.innerHTML = ''; 

      if (storedReports && JSON.parse(storedReports).length > 0) {
        const reportsArray = JSON.parse(storedReports);
        if (btnClearAll) btnClearAll.style.display = 'inline-block';
        if (noReportText) noReportText.style.display = 'none';

        reportsArray.forEach((report) => {
          const card = document.createElement('div');
          card.className = 'reported-item-card';
          card.style.background = '#ffffff';
          card.style.padding = '20px';
          card.style.borderRadius = '15px';
          card.style.boxShadow = '0 4px 15px rgba(0,0,0,0.05)';
          card.style.borderLeft = '5px solid #ff4f81';
          card.style.fontSize = '14px';
          card.style.fontFamily = "'Poppins', sans-serif";

          card.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; align-items: center;">
              <strong style="color: #333; font-size: 16px;">${report.name}</strong> 
              <span style="font-size:12px; color:#aaa; font-weight: 500;">${report.date}</span>
            </div>
            <div style="color:#666; font-size:13px; margin-bottom:10px;">Email: ${report.email}</div>
            <p style="background:#fff5f7; padding:12px 15px; border-radius:10px; color:#444; margin: 5px 0 0 0; line-height: 1.6;">${report.message}</p>
          `;
          reportListContainer.appendChild(card);
        });
      } else {
        if (btnClearAll) btnClearAll.style.display = 'none';
        const emptyMessage = document.createElement('p');
        emptyMessage.id = 'no-report-text';
        emptyMessage.style.cssText = "color: #888; text-align: center; font-style: italic; background: white; padding: 20px; border-radius: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.02); margin: 0;";
        emptyMessage.textContent = 'Belum ada laporan yang dikirim.';
        reportListContainer.appendChild(emptyMessage);
      }
    };

    loadReports();

    if (btnClearAll) {
      btnClearAll.onclick = () => {
        if (confirm('Apakah Anda yakin ingin menghapus semua riwayat laporan?')) {
          localStorage.removeItem('safeherReports');
          loadReports();
        }
      };
    }

    if (dashboardReportForm) {
      dashboardReportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputName = document.getElementById('report-name').value.trim();
        const inputEmail = document.getElementById('report-email').value.trim();
        const inputMsg = document.getElementById('report-msg').value.trim();
        
        if(!inputName || !inputMsg) {
          alert('Mohon isi nama dan isi laporan Anda.');
          return;
        }

        const currentTimestamp = new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });
        const newReport = {
          name: inputName,
          email: inputEmail || 'Tidak ada email',
          message: inputMsg,
          date: currentTimestamp
        };

        const existingReports = localStorage.getItem('safeherReports') ? JSON.parse(localStorage.getItem('safeherReports')) : [];
        existingReports.unshift(newReport);
        localStorage.setItem('safeherReports', JSON.stringify(existingReports));
        dashboardReportForm.reset();

        if (successAlert) {
          successAlert.style.display = 'block';
          successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' }); 
          setTimeout(() => { successAlert.style.display = 'none'; }, 4000);
        }
        loadReports();
      });
    }
  }

  const profileForm = document.getElementById('profileForm');
  const formSection = document.getElementById('form-section'); 
  const dataSection = document.getElementById('data-section'); 
  const btnLogout = document.getElementById('btnLogout'); 

  if (formSection && dataSection) {
    
    const loadProfile = () => {
      const storageData = localStorage.getItem('userProfile');

      if (storageData) {
        const savedData = JSON.parse(storageData);

        if(document.getElementById('lbl-name')) document.getElementById('lbl-name').textContent = savedData.name || '-';
        if(document.getElementById('lbl-phone')) document.getElementById('lbl-phone').textContent = savedData.phone || '-';
        if(document.getElementById('lbl-email')) document.getElementById('lbl-email').textContent = savedData.email || '-';
        
        const cityStr = savedData.city || '-';
        const genderStr = savedData.gender || '-';
        if(document.getElementById('lbl-meta')) document.getElementById('lbl-meta').textContent = `${cityStr} | ${genderStr}`;
        if(document.getElementById('lbl-info')) document.getElementById('lbl-info').textContent = savedData.info || '-';

        const firstLetter = savedData.name ? savedData.name.charAt(0).toUpperCase() : 'U';
        if(document.getElementById('avatar-initial')) document.getElementById('avatar-initial').textContent = firstLetter;

        formSection.style.display = 'none';
        dataSection.style.display = 'block';
      } else {
        if (profileForm) profileForm.reset(); 
        formSection.style.display = 'block';
        dataSection.style.display = 'none';
      }
    };

    loadProfile();

    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const profileData = {
          name: document.getElementById('fullname').value.trim(),
          phone: document.getElementById('phone').value.trim(),
          email: document.getElementById('email').value.trim(),
          city: document.getElementById('city').value.trim(),
          gender: document.getElementById('gender').value,
          info: document.getElementById('emergency_info').value.trim()
        };
        localStorage.setItem('userProfile', JSON.stringify(profileData));
        loadProfile(); 
      });
    }

    const btnEdit = document.getElementById('btnEdit');
    if (btnEdit) {
      btnEdit.addEventListener('click', () => {
        const storageData = localStorage.getItem('userProfile');
        if (storageData) {
          const savedData = JSON.parse(storageData);
          if(document.getElementById('fullname')) document.getElementById('fullname').value = savedData.name || '';
          if(document.getElementById('phone')) document.getElementById('phone').value = savedData.phone || '';
          if(document.getElementById('email')) document.getElementById('email').value = savedData.email || '';
          if(document.getElementById('city')) document.getElementById('city').value = savedData.city || '';
          if(document.getElementById('gender')) document.getElementById('gender').value = savedData.gender || '';
          if(document.getElementById('emergency_info')) document.getElementById('emergency_info').value = savedData.info || '';
        }
        formSection.style.display = 'block';
        dataSection.style.display = 'none';
      });
    }

    if (btnLogout) {
      btnLogout.onclick = () => {
        if (confirm('Apakah Anda yakin ingin logout dan menghapus data profil dari perangkat ini?')) {
          localStorage.removeItem('userProfile'); 
          loadProfile(); 
        }
      };
    }
  }
});

function joinCommunity() {
  const popup = document.getElementById('popup');
  const overlay = document.getElementById('modalOverlay');
  if (popup) popup.style.display = 'block';
  if (overlay) overlay.style.display = 'block';
}

function closePopup() {
  const popup = document.getElementById('popup');
  const overlay = document.getElementById('modalOverlay');
  if (popup) popup.style.display = 'none';
  if (overlay) overlay.style.display = 'none';
}